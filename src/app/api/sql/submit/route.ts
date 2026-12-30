import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { isUserActivePlus } from "@/lib/membership";
import { getSqlServerSpec } from "@/data/sqlPracticeServer";
import { evaluateSqlSuite } from "@/lib/sqlEngine";
import { SubmissionStatus } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const session = await getCurrentUser(req);
    if (!session) {
      return NextResponse.json(
        { error: "Please sign in to submit SQL solutions." },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: session.id },
      select: { id: true, role: true, membershipType: true, membershipExpiresAt: true },
    });

    if (!user) {
      return NextResponse.json({ error: "User account not found." }, { status: 401 });
    }

    const isPlus = user.role === "ADMIN" || isUserActivePlus(user);
    if (!isPlus) {
      return NextResponse.json(
        {
          error: "BEENEXT> Plus membership is required to submit SQL solutions.",
          code: "PLUS_REQUIRED",
          requiresUpgrade: true,
        },
        { status: 403 }
      );
    }

    const { problemSlug, sqlCode } = await req.json();
    const spec = typeof problemSlug === "string" ? getSqlServerSpec(problemSlug) : null;
    if (!spec) {
      return NextResponse.json({ error: "SQL problem not found." }, { status: 404 });
    }

    const evalResult = await evaluateSqlSuite({
      ddl: spec.ddl,
      testCases: spec.testCases,
      ordered: spec.ordered,
      rawSql: sqlCode,
      revealSampleData: true,
    });

    if (evalResult.overallStatus === "SERVICE_UNAVAILABLE") {
      return NextResponse.json(
        {
          success: false,
          verdict: evalResult.verdict,
          error: evalResult.errorOutput || "SQL execution service is temporarily unavailable.",
        },
        { status: 503 }
      );
    }

    const prismaStatus: SubmissionStatus =
      evalResult.overallStatus === "ACCEPTED"
        ? "ACCEPTED"
        : evalResult.overallStatus === "COMPILATION_ERROR"
        ? "COMPILATION_ERROR"
        : evalResult.overallStatus === "RUNTIME_ERROR"
        ? "RUNTIME_ERROR"
        : evalResult.overallStatus === "TIME_LIMIT_EXCEEDED"
        ? "TIME_LIMIT_EXCEEDED"
        : "WRONG_ANSWER";

    // Persist SQL submission & progress strictly in isolated SQL tables
    await prisma.sqlSubmission.create({
      data: {
        userId: user.id,
        problemSlug,
        sqlCode: typeof sqlCode === "string" ? sqlCode : "",
        status: prismaStatus,
        executionTime: parseFloat(evalResult.executionTime) || 0,
        passedTests: evalResult.passedTests,
        totalTests: evalResult.totalTests,
        errorOutput: evalResult.errorOutput,
      },
    });

    if (prismaStatus === "ACCEPTED") {
      await prisma.sqlProgress.upsert({
        where: { userId_problemSlug: { userId: user.id, problemSlug } },
        update: { completedAt: new Date() },
        create: { userId: user.id, problemSlug, completedAt: new Date() },
      });
    }

    // Sanitize hidden test labels & ensure NO hidden inputs/expected outputs leak to browser
    const safeResults = evalResult.testResults.map((r, idx) =>
      r.isSample
        ? r
        : {
            testIndex: r.testIndex,
            label: `Hidden Test ${idx}`,
            isSample: false,
            passed: r.passed,
            status: r.status,
            time: r.time,
            error: r.passed ? null : "Hidden test case did not match expected output.",
          }
    );

    return NextResponse.json({
      success: true,
      isSubmission: true,
      status: prismaStatus,
      verdict: evalResult.verdict,
      overallStatus: evalResult.overallStatus,
      executionTime: evalResult.executionTime,
      passedTests: evalResult.passedTests,
      totalTests: evalResult.totalTests,
      errorOutput: prismaStatus === "WRONG_ANSWER" ? "One or more test cases failed." : evalResult.errorOutput,
      testResults: safeResults,
    });
  } catch (err: any) {
    console.error("SQL submit error:", err);
    return NextResponse.json(
      { error: err?.message || "SQL submission failed unexpectedly." },
      { status: 500 }
    );
  }
}
