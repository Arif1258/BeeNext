import crypto from "crypto";

export interface CreateOrderParams {
  amountInRupees: number;
  receipt: string;
  notes?: Record<string, string>;
}

export interface OrderResult {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
  isMock: boolean;
}

export function getRazorpayKeys() {
  const keyId = process.env.RAZORPAY_KEY_ID || "";
  const keySecret = process.env.RAZORPAY_KEY_SECRET || "";
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || "";
  return { keyId, keySecret, webhookSecret };
}

/**
 * Creates a genuine Razorpay order. Fails securely if gateway configuration is missing.
 */
export async function createRazorpayOrder({
  amountInRupees,
  receipt,
  notes = {},
}: CreateOrderParams): Promise<OrderResult> {
  const { keyId, keySecret } = getRazorpayKeys();
  const amountInPaise = Math.round(amountInRupees * 100);

  const isConfigured = Boolean(
    keyId &&
    keySecret &&
    !keyId.includes("your_key_id") &&
    !keyId.includes("rzp_test_beenext12345")
  );

  if (!isConfigured) {
    throw new Error(
      "Payment processing failed: Razorpay payment gateway credentials are not configured or invalid."
    );
  }

  const Razorpay = (await import("razorpay")).default;
  const instance = new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });

  const order = await instance.orders.create({
    amount: amountInPaise,
    currency: "INR",
    receipt: receipt.slice(0, 40),
    notes,
  });

  return {
    orderId: order.id,
    amount: amountInRupees,
    currency: "INR",
    keyId,
    isMock: false,
  };
}

export async function getRazorpayClient() {
  const { keyId, keySecret } = getRazorpayKeys();
  const isRealKey = Boolean(
    keyId &&
    keySecret &&
    !keyId.includes("your_key_id") &&
    !keyId.includes("rzp_test_beenext12345")
  );

  if (!isRealKey) return null;

  const Razorpay = (await import("razorpay")).default;
  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
}

/**
 * Verifies Razorpay payment signature cryptographically using HMAC SHA256.
 * Completely disables mock bypasses in production.
 */
export function verifyRazorpaySignature({
  orderId,
  paymentId,
  signature,
}: {
  orderId: string;
  paymentId: string;
  signature: string;
}): boolean {
  if (!orderId || !paymentId || !signature) return false;
  const { keySecret } = getRazorpayKeys();
  if (!keySecret) return false;

  // Official Razorpay cryptographic signature verification
  const generatedSignature = crypto
    .createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  return generatedSignature === signature;
}
