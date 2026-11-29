import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { verifyRazorpaySignature, getRazorpayClient } from "@/lib/razorpay";
import { calculateNewExpiry, PlanType } from "@/lib/membership";

export async function POST(req: Request) {
  try {
    const session = await getCurrentUser();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const {
      membershipOrderId,
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    } = await req.json();

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
      return NextResponse.json(
        { error: "Missing required payment verification details." },
        { status: 400 }
      );
    }

    const membershipOrder = await prisma.membershipOrder.findFirst({
      where: {
        OR: [
          membershipOrderId ? { id: membershipOrderId } : {},
          { razorpayOrderId },
        ],
        userId: session.id,
      },
    });

    if (!membershipOrder) {
      return NextResponse.json(
        { error: "Membership order record not found." },
        { status: 404 }
      );
    }

    // Idempotency: if already completed, return immediately
    if (membershipOrder.status === "COMPLETED") {
      const user = await prisma.user.findUnique({
        where: { id: session.id },
        select: {
          membershipType: true,
          membershipPlan: true,
          membershipExpiresAt: true,
        },
      });
      return NextResponse.json({
        success: true,
        message: "Membership already activated.",
        membership: user,
      });
    }

    // Verify cryptographic signature
    const isValid = verifyRazorpaySignature({
      orderId: razorpayOrderId,
      paymentId: razorpayPaymentId,
      signature: razorpaySignature,
    });

    if (!isValid) {
      await prisma.membershipOrder.update({
        where: { id: membershipOrder.id },
        data: { status: "FAILED", razorpayPaymentId, razorpaySignature },
      });
      return NextResponse.json(
        { error: "Invalid payment signature." },
        { status: 400 }
      );
    }

    // Ground-truth verification against live Razorpay API
    const rzpClient = await getRazorpayClient();
    if (!rzpClient) {
      return NextResponse.json(
        { error: "Payment gateway configuration is missing or inactive. Payment verification cannot proceed." },
        { status: 500 }
      );
    }

    try {
      const payment = await rzpClient.payments.fetch(razorpayPaymentId);
      const expectedPaise = Math.round(membershipOrder.amount * 100);
      const actualAmount = Number(payment.amount);
      const actualCurrency = payment.currency || "INR";
      const actualOrderId = payment.order_id;
      const actualStatus = payment.status;

      // Fail if payment parameters don't match the order
      if (
        actualOrderId !== razorpayOrderId ||
        actualAmount !== expectedPaise ||
        actualCurrency !== (membershipOrder.currency || "INR")
      ) {
        console.error(
          `Razorpay payment mismatch: order=${actualOrderId} vs ${razorpayOrderId}, status=${actualStatus}, amount=${actualAmount} vs ${expectedPaise}`
        );
        await prisma.membershipOrder.update({
          where: { id: membershipOrder.id },
          data: { status: "FAILED", razorpayPaymentId, razorpaySignature },
        });
        return NextResponse.json(
          { error: "Payment verification failed: payment details mismatch." },
          { status: 400 }
        );
      }

      // Ensure pending or authorized payments are not incorrectly marked as failed
      if (actualStatus === "authorized") {
        try {
          const captured = await rzpClient.payments.capture(
            razorpayPaymentId,
            expectedPaise,
            actualCurrency
          );
          if (captured.status !== "captured") {
            return NextResponse.json(
              { error: "Payment is authorized and pending capture. Please wait a moment." },
              { status: 202 }
            );
          }
        } catch (capErr: any) {
          console.warn("Payment capture pending:", capErr?.message || capErr);
          return NextResponse.json(
            { error: "Payment is authorized and being processed. Please refresh shortly." },
            { status: 202 }
          );
        }
      } else if (actualStatus === "created") {
        return NextResponse.json(
          { error: "Payment transaction is pending completion. Please complete the bank verification." },
          { status: 202 }
        );
      } else if (actualStatus !== "captured") {
        // Explicitly failed
        await prisma.membershipOrder.update({
          where: { id: membershipOrder.id },
          data: { status: "FAILED", razorpayPaymentId, razorpaySignature },
        });
        return NextResponse.json(
          { error: `Payment verification failed. Payment was not captured (status: ${actualStatus}).` },
          { status: 400 }
        );
      }
    } catch (rzpErr: any) {
      console.error("Razorpay API fetch payment error:", rzpErr?.message || rzpErr);
      await prisma.membershipOrder.update({
        where: { id: membershipOrder.id },
        data: { status: "FAILED", razorpayPaymentId, razorpaySignature },
      });
      return NextResponse.json(
        { error: "Failed to verify genuine payment status with Razorpay API." },
        { status: 400 }
      );
    }

    // Fetch existing user to calculate renewal/extension accurately
    const user = await prisma.user.findUnique({
      where: { id: session.id },
      select: {
        membershipType: true,
        membershipPlan: true,
        membershipStartedAt: true,
        membershipExpiresAt: true,
      },
    });

    const now = new Date();
    const newExpiresAt = calculateNewExpiry(
      user?.membershipExpiresAt,
      membershipOrder.plan as PlanType
    );
    const startsAt =
      user?.membershipStartedAt &&
      user.membershipType === "PLUS" &&
      user.membershipExpiresAt &&
      user.membershipExpiresAt > now
        ? user.membershipStartedAt
        : now;

    // Execute atomic update
    const [, updatedUser] = await prisma.$transaction([
      prisma.membershipOrder.update({
        where: { id: membershipOrder.id },
        data: {
          status: "COMPLETED",
          razorpayPaymentId,
          razorpaySignature,
          startsAt,
          expiresAt: newExpiresAt,
        },
      }),
      prisma.user.update({
        where: { id: session.id },
        data: {
          membershipType: "PLUS",
          membershipPlan: membershipOrder.plan,
          membershipStartedAt: startsAt,
          membershipExpiresAt: newExpiresAt,
        },
        select: {
          id: true,
          name: true,
          email: true,
          membershipType: true,
          membershipPlan: true,
          membershipStartedAt: true,
          membershipExpiresAt: true,
        },
      }),
      prisma.paymentTransaction.create({
        data: {
          razorpayPaymentId,
          amount: membershipOrder.amount,
          status: "captured_via_client_verify",
          payload: {
            membershipOrderId: membershipOrder.id,
            orderId: razorpayOrderId,
            plan: membershipOrder.plan,
            verifiedAt: now.toISOString(),
          },
        },
      }),
    ]);

    return NextResponse.json({
      success: true,
      message: "Membership activated successfully!",
      membership: {
        type: updatedUser.membershipType,
        plan: updatedUser.membershipPlan,
        expiresAt: updatedUser.membershipExpiresAt,
        isActivePlus: true,
      },
    });
  } catch (error) {
    console.error("Membership verification error:", error);
    return NextResponse.json(
      { error: "Failed to verify membership payment." },
      { status: 500 }
    );
  }
}
