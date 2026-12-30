import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { createRazorpayOrder } from "@/lib/razorpay";
import {
  getPlanEffectivePrice,
  PlanType,
  REGULAR_MEMBERSHIP_PRICES,
} from "@/lib/membership";
import { MembershipPlan } from "@prisma/client";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const session = await getCurrentUser();
    if (!session) {
      return NextResponse.json(
        { error: "Please sign in to choose a membership plan." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const plan = (body.plan as PlanType)?.toUpperCase() as MembershipPlan;

    if (!plan || !["MONTHLY", "YEARLY"].includes(plan)) {
      return NextResponse.json(
        { error: "Invalid membership plan selected." },
        { status: 400 }
      );
    }

    // Server-authoritative standard pricing (never trusts client-provided amounts)
    const amount = getPlanEffectivePrice(plan as PlanType);
    const regularPrice = REGULAR_MEMBERSHIP_PRICES[plan as PlanType];

    const receipt = `mem_${session.id.slice(0, 8)}_${Date.now()}`.slice(0, 40);

    const orderResult = await createRazorpayOrder({
      amountInRupees: amount,
      receipt,
      notes: {
        userId: session.id,
        userEmail: session.email,
        plan,
        type: "MEMBERSHIP",
      },
    });

    const membershipOrder = await prisma.membershipOrder.create({
      data: {
        userId: session.id,
        plan,
        amount,
        currency: "INR",
        status: "PENDING",
        razorpayOrderId: orderResult.orderId,
      },
    });

    return NextResponse.json({
      success: true,
      orderId: orderResult.orderId,
      membershipOrderId: membershipOrder.id,
      amount: orderResult.amount,
      regularPrice,
      offerActive: false,
      currency: orderResult.currency,
      keyId: orderResult.keyId,
      isMock: orderResult.isMock,
      plan,
    });
  } catch (error) {
    console.error("Membership create-order error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create membership order." },
      { status: 500 }
    );
  }
}
