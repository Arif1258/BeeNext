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

    const [dbUser, membershipOrders, printedOrders, users] = await Promise.all([
      prisma.user.findUnique({
        where: { id: session.id },
        select: { role: true },
      }),
      prisma.membershipOrder.findMany({
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          userId: true,
          plan: true,
          amount: true,
          status: true,
          razorpayOrderId: true,
          razorpayPaymentId: true,
          createdAt: true,
        },
      }),
      prisma.printedOrder.findMany({
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          userId: true,
          orderNumber: true,
          customerName: true,
          customerEmail: true,
          productTitle: true,
          totalAmount: true,
          paymentStatus: true,
          paymentMethod: true,
          razorpayOrderId: true,
          razorpayPaymentId: true,
          createdAt: true,
        },
      }),
      prisma.user.findMany({
        select: { id: true, name: true, email: true },
      }),
    ]);

    if (!dbUser || dbUser.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized. Admin privileges required." }, { status: 403 });
    }

    const userMap = new Map(users.map((u) => [u.id, u]));

    const formattedMembershipOrders = membershipOrders.map((m) => {
      const mUser = m.userId ? userMap.get(m.userId) ?? null : null;
      let paymentStatus: "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED" = "PENDING";
      if (m.status === "COMPLETED") paymentStatus = "COMPLETED";
      else if (m.status === "FAILED") paymentStatus = "FAILED";
      else if (m.status === "REFUNDED") paymentStatus = "REFUNDED";

      return {
        id: m.id,
        orderNumber: m.razorpayOrderId || `BN-MEM-${m.id.slice(-6).toUpperCase()}`,
        customerName: mUser?.name || "Subscriber",
        customerEmail: mUser?.email || "N/A",
        membershipPlan: m.plan, // "YEARLY" | "MONTHLY"
        productTitle: m.plan === "YEARLY" ? "BEENEXT> Plus (Yearly Plan)" : "BEENEXT> Plus (Monthly Plan)",
        totalAmount: m.amount,
        paymentStatus,
        paymentMethod: (m.razorpayOrderId || m.razorpayPaymentId) ? "Razorpay" : "Admin Granted",
        razorpayOrderId: m.razorpayOrderId || null,
        razorpayPaymentId: m.razorpayPaymentId || null,
        isManualGrant: !m.razorpayOrderId && !m.razorpayPaymentId,
        createdAt: m.createdAt.toISOString(),
        user: mUser,
      };
    });

    const formattedPrintedOrders = printedOrders.map((p) => {
      const pUser = p.userId ? userMap.get(p.userId) ?? null : null;
      let paymentStatus: "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED" = "PENDING";
      if (p.paymentStatus === "COMPLETED") paymentStatus = "COMPLETED";
      else if (p.paymentStatus === "FAILED") paymentStatus = "FAILED";
      else if (p.paymentStatus === "REFUNDED") paymentStatus = "REFUNDED";

      return {
        id: p.id,
        orderNumber: p.orderNumber,
        customerName: p.customerName,
        customerEmail: p.customerEmail,
        membershipPlan: "YEARLY",
        productTitle: p.productTitle,
        totalAmount: p.totalAmount,
        paymentStatus,
        paymentMethod: p.paymentMethod || "Razorpay",
        razorpayOrderId: p.razorpayOrderId || null,
        razorpayPaymentId: p.razorpayPaymentId || null,
        isManualGrant: !p.razorpayOrderId && !p.razorpayPaymentId,
        createdAt: p.createdAt.toISOString(),
        user: pUser,
      };
    });

    const orders = [...formattedMembershipOrders, ...formattedPrintedOrders];

    return NextResponse.json(
      { orders },
      { headers: { "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0" } }
    );
  } catch (err) {
    console.error("Admin fetch printed orders error:", err);
    return NextResponse.json({ error: "Failed to fetch printed orders" }, { status: 500 });
  }
}
