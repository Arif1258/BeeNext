import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getTokenSession } from "@/lib/auth";
import { getTodayISTDateString } from "@/lib/dailyChallenge";
import { SQL_PRACTICE_PROBLEMS } from "@/data/sqlPracticeProblems";

export const dynamic = "force-dynamic";

const NO_CACHE_HEADERS = {
  "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0",
};

export async function GET(req: Request) {
  try {
    const session = getTokenSession(req);
    if (!session || session.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized. Admin privileges required." },
        { status: 403, headers: NO_CACHE_HEADERS }
      );
    }

    const dbUser = await prisma.user.findUnique({
      where: { id: session.id },
      select: { role: true },
    });
    if (!dbUser || dbUser.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized. Admin privileges required." },
        { status: 403, headers: NO_CACHE_HEADERS }
      );
    }

    const todayStr = getTodayISTDateString();

    const [
      totalPublishedDsa,
      codeSubTotal,
      sqlSubTotal,
      todayStreakCompletions,
      userAggRows,
      topLearners,
      certificateOrdersRaw,
      jobsAggRows,
    ] = await Promise.all([
      prisma.problem.count({ where: { isPublished: true } }),
      prisma.codeSubmission.count(),
      prisma.sqlSubmission.count(),
      prisma.userDailyStreak.count({ where: { date: todayStr } }),
      prisma.$queryRaw<
        Array<{
          activeStreakUsers: bigint;
          eligibleUnclaimedCount: bigint;
          learnersWithScore: bigint;
          totalScore: bigint;
          avgScore: number | null;
        }>
      >`
        SELECT
          COUNT(*) FILTER (WHERE "currentStreak" > 0)::bigint AS "activeStreakUsers",
          COUNT(*) FILTER (WHERE "dsaQualifiedAt" IS NOT NULL AND "certificateClaimedAt" IS NULL)::bigint AS "eligibleUnclaimedCount",
          COUNT(*) FILTER (WHERE "learningScore" > 0)::bigint AS "learnersWithScore",
          COALESCE(SUM("learningScore"), 0)::bigint AS "totalScore",
          AVG("learningScore") FILTER (WHERE "learningScore" > 0)::float AS "avgScore"
        FROM users
      `,
      prisma.user.findMany({
        where: { learningScore: { gt: 0 } },
        take: 8,
        orderBy: [{ learningScore: "desc" }, { currentStreak: "desc" }],
        select: {
          id: true,
          name: true,
          email: true,
          learningScore: true,
          currentStreak: true,
          longestStreak: true,
        },
      }),
      prisma.certificateOrder.findMany({
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          userId: true,
          orderNumber: true,
          customerName: true,
          customerEmail: true,
          status: true,
          deliveryStatus: true,
          certificateUserKey: true,
          createdAt: true,
          user: { select: { name: true } },
        },
      }),
      prisma.$queryRaw<Array<{ published: bigint; draft: bigint }>>`
        SELECT
          COUNT(*) FILTER (WHERE "isPublished" = true)::bigint AS published,
          COUNT(*) FILTER (WHERE "isPublished" = false)::bigint AS draft
        FROM job_listings
      `,
    ]);

    const userAgg = userAggRows[0];
    const jobsPublishedCount = Number(jobsAggRows[0]?.published ?? 0);
    const jobsDraftCount = Number(jobsAggRows[0]?.draft ?? 0);

    const certificates = certificateOrdersRaw.map((c) => ({
      id: c.id,
      orderNumber: c.orderNumber,
      customerName: c.customerName,
      liveUserName: c.user?.name || c.customerName,
      customerEmail: c.customerEmail,
      status: c.status,
      deliveryStatus: c.deliveryStatus,
      hasUserKey: Boolean(c.certificateUserKey),
      createdAt: c.createdAt.toISOString(),
    }));

    return NextResponse.json(
      {
        todayDate: todayStr,
        dsa: {
          totalProblems: totalPublishedDsa,
          codeSubmissionsTotal: codeSubTotal,
        },
        sql: {
          totalProblems: SQL_PRACTICE_PROBLEMS.length,
          submissionsTotal: sqlSubTotal,
        },
        dailyChallenge: {
          todayCompletions: todayStreakCompletions,
          activeStreakUsers: Number(userAgg?.activeStreakUsers ?? 0),
        },
        learning: {
          learnersWithScore: Number(userAgg?.learnersWithScore ?? 0),
          totalScore: Number(userAgg?.totalScore ?? 0),
          avgScore: userAgg?.avgScore ? Math.round(userAgg.avgScore * 10) / 10 : 0,
          topLearners,
        },
        certificates: {
          totalIssued: certificates.filter((c) => c.status === "CONFIRMED").length,
          withUserKeyCount: certificates.filter((c) => c.hasUserKey).length,
          eligibleUnclaimedCount: Number(userAgg?.eligibleUnclaimedCount ?? 0),
          records: certificates,
        },
        jobs: {
          publishedCount: jobsPublishedCount,
          draftCount: jobsDraftCount,
          totalCount: jobsPublishedCount + jobsDraftCount,
        },
      },
      { headers: NO_CACHE_HEADERS }
    );
  } catch (err) {
    console.error("GET /api/admin/insights error:", err);
    return NextResponse.json(
      { error: "Failed to fetch admin insights" },
      { status: 500, headers: NO_CACHE_HEADERS }
    );
  }
}
