import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized. Admin privileges required." }, { status: 403 });
    }

    const membershipOrders = await prisma.membershipOrder.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
      },
    });

    const printedOrders = await prisma.printedOrder.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: { id: true, name: true, email: true },
        },
      },
    });

    const formattedMembershipOrders = membershipOrders.map((m) => {
      let paymentStatus: "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED" = "PENDING";
      if (m.status === "COMPLETED") paymentStatus = "COMPLETED";
      else if (m.status === "FAILED") paymentStatus = "FAILED";
      else if (m.status === "REFUNDED") paymentStatus = "REFUNDED";

      return {
        id: m.id,
        orderNumber: m.razorpayOrderId || `BN-MEM-${m.id.slice(-6).toUpperCase()}`,
        customerName: m.user?.name || "Subscriber",
        customerEmail: m.user?.email || "N/A",
        membershipPlan: m.plan, // "YEARLY" | "MONTHLY"
        productTitle: m.plan === "YEARLY" ? "BeeNext Plus (Yearly Plan)" : "BeeNext Plus (Monthly Plan)",
        totalAmount: m.amount,
        paymentStatus,
        paymentMethod: (m.razorpayOrderId || m.razorpayPaymentId) ? "Razorpay" : "Admin Granted",
        razorpayOrderId: m.razorpayOrderId || null,
        razorpayPaymentId: m.razorpayPaymentId || null,
        isManualGrant: !m.razorpayOrderId && !m.razorpayPaymentId,
        createdAt: m.createdAt.toISOString(),
        user: m.user,
      };
    });

    const formattedPrintedOrders = printedOrders.map((p) => {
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
        user: p.user,
      };
    });

    const orders = [...formattedMembershipOrders, ...formattedPrintedOrders];

    return NextResponse.json({ orders });
  } catch (err) {
    console.error("Admin fetch printed orders error:", err);
    return NextResponse.json({ error: "Failed to fetch printed orders" }, { status: 500 });
  }
}
