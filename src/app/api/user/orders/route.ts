import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getTokenSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const session = getTokenSession(req);
    if (!session) {
      return NextResponse.json(
        { error: "Authentication required to view orders." },
        { status: 401 }
      );
    }

    // Verify user existence and fetch both printed orders and membership orders in a single parallel roundtrip
    const [dbUser, orders, membershipOrders] = await Promise.all([
      prisma.user.findUnique({
        where: { id: session.id },
        select: { id: true, email: true },
      }),
      prisma.printedOrder.findMany({
        where: {
          OR: [
            { userId: session.id },
            { customerEmail: session.email.toLowerCase() },
          ],
        },
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          orderNumber: true,
          productTitle: true,
          quantity: true,
          unitPrice: true,
          totalAmount: true,
          currency: true,
          paymentStatus: true,
          orderStatus: true,
          customerName: true,
          customerEmail: true,
          customerPhone: true,
          addressLine1: true,
          addressLine2: true,
          city: true,
          state: true,
          postalCode: true,
          country: true,
          language: true,
          items: true,
          trackingNumber: true,
          carrier: true,
          createdAt: true,
        },
      }),
      prisma.membershipOrder.findMany({
        where: { userId: session.id },
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          plan: true,
          amount: true,
          currency: true,
          status: true,
          razorpayOrderId: true,
          razorpayPaymentId: true,
          startsAt: true,
          expiresAt: true,
          createdAt: true,
        },
      }),
    ]);

    if (!dbUser) {
      return NextResponse.json(
        { error: "Authentication required to view orders." },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { orders, membershipOrders },
      { headers: { "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0" } }
    );
  } catch (err) {
    console.error("Fetch user orders error:", err);
    return NextResponse.json(
      { error: "Failed to retrieve orders." },
      { status: 500 }
    );
  }
}
