import { NextResponse } from "next/server";
import {
  checkVerifyRateLimit,
  extractClientIp,
  lookupPublicCertificate,
} from "@/lib/certificateVerify";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const ip = extractClientIp(req.headers);
  const limit = checkVerifyRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      { verified: false, error: "Too many verification requests. Please try again shortly." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSec) },
      }
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const rawId = searchParams.get("id") || "";
    const result = await lookupPublicCertificate(rawId);

    if (!result) {
      return NextResponse.json(
        { verified: false, error: "Certificate Not Found" },
        {
          status: 404,
          headers: { "Cache-Control": "no-store" },
        }
      );
    }

    return NextResponse.json(result, {
      status: 200,
      headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60" },
    });
  } catch (err) {
    console.error("Certificate verify API error:", err);
    return NextResponse.json(
      { verified: false, error: "Unable to verify certificate right now." },
      { status: 500 }
    );
  }
}
