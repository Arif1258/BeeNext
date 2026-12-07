import { NextResponse } from "next/server";
import { getTokenSession } from "@/lib/auth";
import { getDailyLearningForUser } from "@/lib/dailyLearning";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const session = getTokenSession(req);
    const payload = await getDailyLearningForUser(session?.id);
    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "private, no-store, no-cache, must-revalidate, max-age=0",
      },
    });
  } catch (error) {
    console.error("GET /api/daily-learning error:", error);
    return NextResponse.json(
      { error: "Failed to load daily learning question." },
      { status: 500 }
    );
  }
}
