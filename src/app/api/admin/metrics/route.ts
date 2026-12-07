import { NextResponse } from "next/server";
import { unstable_cache } from "next/cache";
import prisma from "@/lib/prisma";
import { getTokenSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

const getCachedTotalProblemsCount = unstable_cache(
  async () => prisma.problem.count({ where: { isPublished: true } }),
  ["admin-total-problems-count"],
  { revalidate: 300, tags: ["problems"] }
);

export async function GET(req: Request) {
  try {
    const session = getTokenSession(req);
    if (!session || session.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized. Admin privileges required." },
        { status: 403 }
      );
    }

    const now = new Date();

    const [
      dbUser,
      userCountsRows,
      membershipRevenueRows,
      printedStatsRows,
      digitalPurchaseAggregate,
      recentMembershipOrdersRaw,
      totalProblems,
      recentPrintedOrders,
      recentUsers,
    ] = await Promise.all([
      prisma.user.findUnique({
        where: { id: session.id },
        select: { role: true },
      }),

      prisma.$queryRaw<
        Array<{
          totalUsers: bigint;
          normalUsersCount: bigint;
          activePlusCount: bigint;
          expiredPlusCount: bigint;
          monthlyPlansCount: bigint;
          yearlyPlansCount: bigint;
        }>
      >`
        SELECT
          COUNT(*)::bigint AS "totalUsers",
          COUNT(*) FILTER (WHERE "membershipType" = 'NORMAL')::bigint AS "normalUsersCount",
          COUNT(*) FILTER (WHERE "membershipType" = 'PLUS' AND ("membershipExpiresAt" IS NULL OR "membershipExpiresAt" > ${now}))::bigint AS "activePlusCount",
          COUNT(*) FILTER (WHERE "membershipType" = 'PLUS' AND "membershipExpiresAt" <= ${now})::bigint AS "expiredPlusCount",
          COUNT(*) FILTER (WHERE "membershipType" = 'PLUS' AND "membershipPlan" = 'MONTHLY' AND ("membershipExpiresAt" IS NULL OR "membershipExpiresAt" > ${now}))::bigint AS "monthlyPlansCount",
          COUNT(*) FILTER (WHERE "membershipType" = 'PLUS' AND "membershipPlan" = 'YEARLY' AND ("membershipExpiresAt" IS NULL OR "membershipExpiresAt" > ${now}))::bigint AS "yearlyPlansCount"
        FROM "users"
      `,

      prisma.$queryRaw<
        Array<{
          membershipRevenue: bigint | null;
          monthlyRevenue: bigint | null;
          yearlyRevenue: bigint | null;
        }>
      >`
        SELECT
          COALESCE(SUM("amount"), 0)::bigint AS "membershipRevenue",
          COALESCE(SUM("amount") FILTER (WHERE "plan" = 'MONTHLY'), 0)::bigint AS "monthlyRevenue",
          COALESCE(SUM("amount") FILTER (WHERE "plan" = 'YEARLY'), 0)::bigint AS "yearlyRevenue"
        FROM "membership_orders"
        WHERE "status" = 'COMPLETED'
          AND ("razorpayPaymentId" IS NULL OR ("razorpayPaymentId" NOT LIKE '%test%' AND "razorpayPaymentId" NOT LIKE '%mock%'))
      `,

      prisma.$queryRaw<
        Array<{
          actualPrintedOrdersCount: bigint;
          testPrintedOrdersCount: bigint;
          printedRevenue: bigint | null;
        }>
      >`
        SELECT
          COUNT(*) FILTER (WHERE "orderNumber" NOT LIKE '%TEST%')::bigint AS "actualPrintedOrdersCount",
          COUNT(*) FILTER (WHERE "orderNumber" LIKE '%TEST%')::bigint AS "testPrintedOrdersCount",
          COALESCE(SUM("totalAmount") FILTER (WHERE "paymentStatus" = 'COMPLETED' AND "orderNumber" NOT LIKE '%TEST%'), 0)::bigint AS "printedRevenue"
        FROM "printed_orders"
      `,

      prisma.purchase.aggregate({
        where: { status: "COMPLETED" },
        _count: { _all: true },
        _sum: { amount: true },
      }),

      // Recent Membership Transactions (flat select to avoid nested Prisma join RTT)
      prisma.membershipOrder.findMany({
        where: {
          status: "COMPLETED",
          NOT: [
            { razorpayPaymentId: { contains: "test" } },
            { razorpayPaymentId: { contains: "mock" } },
          ],
        },
        take: 8,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          userId: true,
          plan: true,
          amount: true,
          currency: true,
          status: true,
          razorpayOrderId: true,
          razorpayPaymentId: true,
          createdAt: true,
        },
      }),

      getCachedTotalProblemsCount(),

      prisma.printedOrder.findMany({
        take: 8,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          orderNumber: true,
          customerName: true,
          customerEmail: true,
          productTitle: true,
          totalAmount: true,
          paymentStatus: true,
          orderStatus: true,
          createdAt: true,
        },
      }),

      prisma.user.findMany({
        take: 8,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          membershipType: true,
          membershipPlan: true,
          membershipExpiresAt: true,
          createdAt: true,
          updatedAt: true,
        },
      }),
    ]);

    if (!dbUser || dbUser.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Unauthorized. Admin privileges required." },
        { status: 403 }
      );
    }

    const memberUserIds = Array.from(
      new Set(recentMembershipOrdersRaw.map((o) => o.userId).filter(Boolean))
    );
    const recentOrderUsers = memberUserIds.length
      ? await prisma.user.findMany({
          where: { id: { in: memberUserIds } },
          select: { id: true, name: true, email: true },
        })
      : [];
    const orderUserMap = new Map(recentOrderUsers.map((u) => [u.id, u]));
    const recentMembershipOrders = recentMembershipOrdersRaw.map((o) => ({
      ...o,
      user: orderUserMap.get(o.userId) ?? null,
    }));

    const userCounts = userCountsRows[0];
    const membershipRev = membershipRevenueRows[0];
    const printedStats = printedStatsRows[0];

    const totalUsers = Number(userCounts?.totalUsers ?? 0);
    const normalUsersCount = Number(userCounts?.normalUsersCount ?? 0);
    const activePlusCount = Number(userCounts?.activePlusCount ?? 0);
    const expiredPlusCount = Number(userCounts?.expiredPlusCount ?? 0);
    const monthlyPlansCount = Number(userCounts?.monthlyPlansCount ?? 0);
    const yearlyPlansCount = Number(userCounts?.yearlyPlansCount ?? 0);

    const membershipRevenue = Number(membershipRev?.membershipRevenue ?? 0);
    const monthlyRevenue = Number(membershipRev?.monthlyRevenue ?? 0);
    const yearlyRevenue = Number(membershipRev?.yearlyRevenue ?? 0);

    const actualPrintedOrdersCount = Number(printedStats?.actualPrintedOrdersCount ?? 0);
    const testPrintedOrdersCount = Number(printedStats?.testPrintedOrdersCount ?? 0);
    const digitalPurchasesCount = digitalPurchaseAggregate._count._all;
    const printedRevenue = Number(printedStats?.printedRevenue ?? 0);
    const digitalRevenue = digitalPurchaseAggregate._sum.amount || 0;
    const totalRevenue = membershipRevenue + printedRevenue + digitalRevenue;
    const totalOrders =
      actualPrintedOrdersCount +
      digitalPurchasesCount +
      monthlyPlansCount +
      yearlyPlansCount;

    return NextResponse.json(
      {
        totalUsers,
        normalUsersCount,
        activePlusCount,
        expiredPlusCount,
        monthlyPlansCount,
        yearlyPlansCount,
        membershipRevenue,
        monthlyRevenue,
        yearlyRevenue,
        recentMembershipOrders,
        totalProblemsCount: totalProblems,
        totalOrders,
        actualOrdersCount: actualPrintedOrdersCount,
        testOrdersCount: testPrintedOrdersCount,
        totalRevenue,
        metrics: {
          totalUsers,
          normalUsersCount,
          activePlusCount,
          expiredPlusCount,
          monthlyPlansCount,
          yearlyPlansCount,
          membershipRevenue,
          totalProblems,
          totalOrders,
          actualOrdersCount: actualPrintedOrdersCount,
          testOrdersCount: testPrintedOrdersCount,
          totalRevenue,
          printedOrdersCount: actualPrintedOrdersCount,
          digitalPurchasesCount,
        },
        recentOrders: recentPrintedOrders,
        recentUsers,
      },
      { headers: { "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0" } }
    );
  } catch (err) {
    console.error("Admin metrics error:", err);
    return NextResponse.json(
      { error: "Failed to fetch admin metrics" },
      { status: 500 }
    );
  }
}
