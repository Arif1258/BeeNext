import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getTokenSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const session = getTokenSession(req);
    if (!session || session.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized. Admin privileges required." }, { status: 403 });
    }

    const [dbUser, users, printedOrders, completedPurchases, allPurchaseCounts, progressCounts] =
      await Promise.all([
        prisma.user.findUnique({
          where: { id: session.id },
          select: { role: true },
        }),
        prisma.user.findMany({
          orderBy: { createdAt: "desc" },
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            membershipType: true,
            membershipPlan: true,
            membershipStartedAt: true,
            membershipExpiresAt: true,
            avatar: true,
            createdAt: true,
            updatedAt: true,
          },
        }),
        prisma.printedOrder.findMany({
          where: { userId: { not: null } },
          select: {
            id: true,
            userId: true,
            orderNumber: true,
            totalAmount: true,
            paymentStatus: true,
            orderStatus: true,
            createdAt: true,
          },
        }),
        prisma.purchase.findMany({
          where: { status: "COMPLETED" },
          select: {
            id: true,
            userId: true,
            purchaseType: true,
            amount: true,
            createdAt: true,
          },
        }),
        prisma.purchase.groupBy({
          by: ["userId"],
          _count: { _all: true },
        }),
        prisma.userProgress.groupBy({
          by: ["userId"],
          _count: { _all: true },
        }),
      ]);

    if (!dbUser || dbUser.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized. Admin privileges required." }, { status: 403 });
    }

    const printedByUser = new Map<string, typeof printedOrders>();
    for (const order of printedOrders) {
      if (!order.userId) continue;
      const list = printedByUser.get(order.userId) || [];
      list.push(order);
      printedByUser.set(order.userId, list);
    }

    const purchasesByUser = new Map<string, typeof completedPurchases>();
    for (const purchase of completedPurchases) {
      const list = purchasesByUser.get(purchase.userId) || [];
      list.push(purchase);
      purchasesByUser.set(purchase.userId, list);
    }

    const purchaseCountByUser = new Map(
      allPurchaseCounts.map((row) => [row.userId, row._count._all])
    );
    const progressCountByUser = new Map(
      progressCounts.map((row) => [row.userId, row._count._all])
    );

    const enrichedUsers = users.map((u) => {
      const userPrintedOrders = printedByUser.get(u.id) || [];
      const userPurchases = purchasesByUser.get(u.id) || [];
      return {
        ...u,
        printedOrders: userPrintedOrders,
        purchases: userPurchases,
        _count: {
          printedOrders: userPrintedOrders.length,
          purchases: purchaseCountByUser.get(u.id) ?? 0,
          progress: progressCountByUser.get(u.id) ?? 0,
        },
      };
    });

    return NextResponse.json(
      { users: enrichedUsers },
      { headers: { "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0" } }
    );
  } catch (err) {
    console.error("Admin users list error:", err);
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 });
  }
}
