import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { isUserActivePlus } from "@/lib/membership";
import { getSqlServerSpec } from "@/data/sqlPracticeServer";
import { evaluateSqlSuite } from "@/lib/sqlEngine";

export async function POST(req: Request) {
  try {
    const session = await getCurrentUser(req);
    if (!session) {
      return NextResponse.json(
        { error: "Please sign in to run SQL queries." },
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
          error: "BEENEXT> Plus membership is required to run SQL queries in the playground.",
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

    const sampleCases = spec.testCases.filter((tc) => tc.isSample);
    const evalResult = await evaluateSqlSuite({
      ddl: spec.ddl,
      testCases: sampleCases,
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

    return NextResponse.json({
      success: true,
      isSubmission: false,
      verdict: evalResult.verdict,
      overallStatus: evalResult.overallStatus,
      executionTime: evalResult.executionTime,
      passedTests: evalResult.passedTests,
      totalTests: evalResult.totalTests,
      errorOutput: evalResult.errorOutput,
      testResults: evalResult.testResults,
    });
  } catch (err: any) {
    console.error("SQL execute error:", err);
    return NextResponse.json(
      { error: err?.message || "SQL execution failed unexpectedly." },
      { status: 500 }
    );
  }
}
