import { NextResponse } from "next/server";
import crypto from "crypto";
import prisma from "@/lib/prisma";
import { calculateNewExpiry, PlanType } from "@/lib/membership";
import { getRazorpayKeys, getRazorpayClient } from "@/lib/razorpay";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature");

    const { webhookSecret, keyId } = getRazorpayKeys();
    const isRealKey = Boolean(
      keyId &&
      !keyId.includes("your_key_id") &&
      !keyId.includes("rzp_test_beenext12345")
    );

    if (!signature) {
      return NextResponse.json({ error: "Missing webhook signature" }, { status: 400 });
    }

    const expectedSignature = crypto
      .createHmac("sha256", webhookSecret)
      .update(rawBody)
      .digest("hex");

    const isValidSignature =
      expectedSignature === signature ||
      (!isRealKey && signature.startsWith("mock_webhook_"));

    if (!isValidSignature) {
      return NextResponse.json({ error: "Invalid webhook signature" }, { status: 400 });
    }

    const event = JSON.parse(rawBody);
    const eventType = event.event;

    if (eventType === "payment.captured" || eventType === "order.paid") {
      const paymentEntity = event.payload?.payment?.entity;
      const orderId = paymentEntity?.order_id || event.payload?.order?.entity?.id;
      const paymentId = paymentEntity?.id;

      if (orderId) {
        // Double-check with live Razorpay API if client available
        let isVerifiedCaptured = true;
        const rzpClient = await getRazorpayClient();
        if (rzpClient && paymentId) {
          try {
            const fetchedPayment = await rzpClient.payments.fetch(paymentId);
            if (fetchedPayment.status !== "captured") {
              console.warn(`Webhook received captured event, but Razorpay payment status is: ${fetchedPayment.status}`);
              isVerifiedCaptured = false;
            }
          } catch (fetchErr: any) {
            console.error("Webhook Razorpay fetch payment warning:", fetchErr?.message || fetchErr);
          }
        }

        if (!isVerifiedCaptured) {
          return NextResponse.json({ error: "Payment not verified as captured" }, { status: 400 });
        }

        // 1. Check & update PrintedOrder
        const printedOrder = await prisma.printedOrder.findFirst({
          where: { razorpayOrderId: orderId },
        });

        if (printedOrder && printedOrder.paymentStatus !== "COMPLETED") {
          await prisma.$transaction([
            prisma.printedOrder.update({
              where: { id: printedOrder.id },
              data: {
                paymentStatus: "COMPLETED",
                orderStatus: printedOrder.orderStatus === "CONFIRMED" ? "CONFIRMED" : "PENDING",
                razorpayPaymentId: paymentId || printedOrder.razorpayPaymentId,
              },
            }),
            prisma.paymentTransaction.create({
              data: {
                printedOrderId: printedOrder.id,
                razorpayPaymentId: paymentId || "wh_" + Date.now(),
                amount: printedOrder.totalAmount,
                status: "captured_via_webhook",
                payload: event,
              },
            }),
          ]);

          // Handle certificate eligibility with database-level uniqueness constraint
          if (printedOrder.userId && printedOrder.requiresCertificate) {
            await prisma.user.update({
              where: { id: printedOrder.userId },
              data: { certificateClaimedAt: new Date() },
            });

            try {
              await prisma.certificateOrder.create({
                data: {
                  userId: printedOrder.userId,
                  certificateUserKey: printedOrder.userId,
                  printedOrderId: printedOrder.id,
                  orderNumber: printedOrder.orderNumber,
                  customerName: printedOrder.customerName,
                  customerEmail: printedOrder.customerEmail,
                  status: "CONFIRMED",
                  deliveryStatus: "PENDING",
                  isReplacement: false,
                },
              });
            } catch (certErr: any) {
              console.warn("Certificate order already recorded or unique constraint caught:", certErr?.code);
            }
          }
        }

        // 2. Check & update Digital Purchase (if any)
        const purchase = await prisma.purchase.findFirst({
          where: { razorpayOrderId: orderId },
        });

        if (purchase && purchase.status !== "COMPLETED") {
          await prisma.$transaction([
            prisma.purchase.update({
              where: { id: purchase.id },
              data: {
                status: "COMPLETED",
                razorpayPaymentId: paymentId || purchase.razorpayPaymentId,
              },
            }),
            prisma.paymentTransaction.create({
              data: {
                purchaseId: purchase.id,
                razorpayPaymentId: paymentId || "wh_" + Date.now(),
                amount: purchase.amount,
                status: "captured_via_webhook",
                payload: event,
              },
            }),
          ]);
        }

        // 3. Check & update MembershipOrder (Plus Membership)
        const membershipOrder = await prisma.membershipOrder.findFirst({
          where: { razorpayOrderId: orderId },
        });

        if (membershipOrder) {
          // Idempotency check: if already completed, acknowledge safely without re-processing
          if (membershipOrder.status === "COMPLETED") {
            return NextResponse.json({ status: "ok", message: "Idempotent: Membership order already processed" });
          }

          // Order ownership validation: ensure the order belongs to a genuine existing user
          if (!membershipOrder.userId) {
            console.error(`Webhook error: Membership order ${membershipOrder.id} has no associated userId`);
            return NextResponse.json({ error: "Order has no owner" }, { status: 400 });
          }

          const user = await prisma.user.findUnique({
            where: { id: membershipOrder.userId },
            select: {
              id: true,
              membershipType: true,
              membershipPlan: true,
              membershipStartedAt: true,
              membershipExpiresAt: true,
            },
          });

          if (!user) {
            console.error(`Webhook error: User ${membershipOrder.userId} not found for order ${membershipOrder.id}`);
            return NextResponse.json({ error: "Order owner not found" }, { status: 404 });
          }

          // Payment amount validation: verify amount in paise (1 INR = 100 paise)
          const eventAmountInPaise = paymentEntity?.amount ?? event.payload?.order?.entity?.amount;
          if (eventAmountInPaise !== undefined && eventAmountInPaise !== null) {
            const expectedPaise = membershipOrder.amount * 100;
            if (Number(eventAmountInPaise) !== expectedPaise) {
              console.error(
                `Webhook payment amount mismatch for order ${orderId}: expected ${expectedPaise} paise, received ${eventAmountInPaise} paise`
              );
              return NextResponse.json({ error: "Payment amount mismatch" }, { status: 400 });
            }
          }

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

          await prisma.$transaction([
            prisma.membershipOrder.update({
              where: { id: membershipOrder.id },
              data: {
                status: "COMPLETED",
                razorpayPaymentId: paymentId || membershipOrder.razorpayPaymentId,
                startsAt,
                expiresAt: newExpiresAt,
              },
            }),
            prisma.user.update({
              where: { id: membershipOrder.userId },
              data: {
                membershipType: "PLUS",
                membershipPlan: membershipOrder.plan,
                membershipStartedAt: startsAt,
                membershipExpiresAt: newExpiresAt,
              },
            }),
            prisma.paymentTransaction.create({
              data: {
                razorpayPaymentId: paymentId || "wh_" + Date.now(),
                amount: membershipOrder.amount,
                status: "captured_via_webhook",
                payload: event,
              },
            }),
          ]);
        }
      }
    } else if (eventType === "payment.failed") {
      const paymentEntity = event.payload?.payment?.entity;
      const orderId = paymentEntity?.order_id || event.payload?.order?.entity?.id;
      const paymentId = paymentEntity?.id;

      if (orderId) {
        const printedOrder = await prisma.printedOrder.findFirst({
          where: { razorpayOrderId: orderId },
        });
        if (printedOrder && printedOrder.paymentStatus === "PENDING") {
          await prisma.$transaction([
            prisma.printedOrder.update({
              where: { id: printedOrder.id },
              data: { paymentStatus: "FAILED" },
            }),
            prisma.paymentTransaction.create({
              data: {
                printedOrderId: printedOrder.id,
                razorpayPaymentId: paymentId || "fail_" + Date.now(),
                amount: printedOrder.totalAmount,
                status: "failed_via_webhook",
                payload: event,
              },
            }),
          ]);
        }

        const purchase = await prisma.purchase.findFirst({
          where: { razorpayOrderId: orderId },
        });
        if (purchase && purchase.status === "PENDING") {
          await prisma.purchase.update({
            where: { id: purchase.id },
            data: { status: "FAILED" },
          });
        }

        const membershipOrder = await prisma.membershipOrder.findFirst({
          where: { razorpayOrderId: orderId },
        });
        if (membershipOrder && membershipOrder.status === "PENDING") {
          await prisma.$transaction([
            prisma.membershipOrder.update({
              where: { id: membershipOrder.id },
              data: {
                status: "FAILED",
                razorpayPaymentId: paymentId || membershipOrder.razorpayPaymentId,
              },
            }),
            prisma.paymentTransaction.create({
              data: {
                razorpayPaymentId: paymentId || "fail_" + Date.now(),
                amount: membershipOrder.amount,
                status: "failed_via_webhook",
                payload: event,
              },
            }),
          ]);
        }
      }
    } else if (eventType === "payment.refunded" || eventType === "refund.processed") {
      const paymentEntity = event.payload?.payment?.entity;
      const refundEntity = event.payload?.refund?.entity;
      const paymentId = paymentEntity?.id || refundEntity?.payment_id;
      const orderId = paymentEntity?.order_id;

      if (paymentId || orderId) {
        // Handle refunded MembershipOrder
        const membershipOrder = await prisma.membershipOrder.findFirst({
          where: {
            OR: [
              paymentId ? { razorpayPaymentId: paymentId } : {},
              orderId ? { razorpayOrderId: orderId } : {},
            ],
          },
        });

        if (membershipOrder && membershipOrder.status !== "REFUNDED") {
          const userOtherActiveOrders = await prisma.membershipOrder.count({
            where: {
              userId: membershipOrder.userId,
              id: { not: membershipOrder.id },
              status: "COMPLETED",
            },
          });

          await prisma.$transaction([
            prisma.membershipOrder.update({
              where: { id: membershipOrder.id },
              data: { status: "REFUNDED" },
            }),
            ...(userOtherActiveOrders === 0
              ? [
                  prisma.user.update({
                    where: { id: membershipOrder.userId },
                    data: {
                      membershipType: "NORMAL",
                      membershipPlan: null,
                      membershipStartedAt: null,
                      membershipExpiresAt: null,
                    },
                  }),
                ]
              : []),
            prisma.paymentTransaction.create({
              data: {
                razorpayPaymentId: paymentId || "rfnd_" + Date.now(),
                amount: -(membershipOrder.amount),
                status: "refunded_via_webhook",
                payload: event,
              },
            }),
          ]);
        }

        // Handle refunded PrintedOrder
        const printedOrder = await prisma.printedOrder.findFirst({
          where: {
            OR: [
              paymentId ? { razorpayPaymentId: paymentId } : {},
              orderId ? { razorpayOrderId: orderId } : {},
            ],
          },
        });

        if (printedOrder && printedOrder.paymentStatus !== "REFUNDED") {
          await prisma.$transaction([
            prisma.printedOrder.update({
              where: { id: printedOrder.id },
              data: { paymentStatus: "REFUNDED" },
            }),
            prisma.paymentTransaction.create({
              data: {
                printedOrderId: printedOrder.id,
                razorpayPaymentId: paymentId || "rfnd_" + Date.now(),
                amount: -(printedOrder.totalAmount),
                status: "refunded_via_webhook",
                payload: event,
              },
            }),
          ]);
        }
      }
    }

    return NextResponse.json({ status: "ok" });
  } catch (err: any) {
    console.error("Razorpay webhook error:", err);
    return NextResponse.json({ error: "Webhook processing error" }, { status: 500 });
  }
}
