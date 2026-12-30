/**
 * Public Certificate Verification Helper
 * - Strict certificate ID normalization & validation
 * - Lightweight sliding-window IP rate limiter (zero external dependencies)
 * - Strictly public DB projection (never exposes email, userId, or private info)
 */
import prisma from "@/lib/prisma";

const CERT_ID_RE = /^[A-Z0-9-]{4,40}$/;

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 30;
const ipBuckets = new Map<string, number[]>();

export function extractClientIp(headersObj: { get(name: string): string | null }): string {
  const fwd = headersObj.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim() || "unknown";
  return headersObj.get("x-real-ip")?.trim() || "unknown";
}

export function checkVerifyRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  // Periodic cleanup if map grows
  if (ipBuckets.size > 2000) {
    ipBuckets.forEach((timestamps, key) => {
      const kept = timestamps.filter((t) => now - t < RATE_WINDOW_MS);
      if (kept.length === 0) ipBuckets.delete(key);
      else ipBuckets.set(key, kept);
    });
  }

  const hits = (ipBuckets.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (hits.length >= RATE_MAX_REQUESTS) {
    const oldest = hits[0];
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    ipBuckets.set(ip, hits);
    return { allowed: false, retryAfterSec };
  }
  hits.push(now);
  ipBuckets.set(ip, hits);
  return { allowed: true, retryAfterSec: 0 };
}

export function normalizeCertificateId(raw: string): string {
  return decodeURIComponent(raw || "")
    .trim()
    .replace(/^#+/, "")
    .trim()
    .toUpperCase();
}

export interface PublicCertificateRecord {
  verified: true;
  certificateId: string;
  recipientName: string;
  achievementTitle: string;
  issuedAt: string; // ISO string from original CertificateOrder.createdAt
  issuer: string;
  status: "VERIFIED";
}

export async function lookupPublicCertificate(
  rawId: string
): Promise<PublicCertificateRecord | null> {
  const normalized = normalizeCertificateId(rawId);
  if (!CERT_ID_RE.test(normalized)) {
    return null;
  }

  const record = await prisma.certificateOrder.findFirst({
    where: {
      orderNumber: normalized,
      status: "CONFIRMED",
    },
    select: {
      orderNumber: true,
      customerName: true,
      createdAt: true,
      user: {
        select: {
          name: true,
        },
      },
    },
  });

  if (!record) return null;

  return {
    verified: true,
    certificateId: record.orderNumber,
    recipientName: (record.customerName || record.user?.name || "BEENEXT> Scholar").trim(),
    achievementTitle: "Certificate of Achievement — Infinity DSA Sheet (85%+ Completed)",
    issuedAt: record.createdAt.toISOString(),
    issuer: "BEENEXT>",
    status: "VERIFIED",
  };
}
