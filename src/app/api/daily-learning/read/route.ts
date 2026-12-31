import { NextResponse } from "next/server";
import { getTokenSession } from "@/lib/auth";
import { markDailyLearningAsRead } from "@/lib/dailyLearning";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    // Pure JWT check eliminates an extra DB round-trip; the atomic SQL CTE verifies user existence
    const session = getTokenSession(req);
    if (!session?.id) {
      return NextResponse.json(
        { error: "Please sign in to save your learning progress." },
        { status: 401 }
      );
    }

    const result = await markDailyLearningAsRead(session.id);
    if (!result) {
      return NextResponse.json(
        { error: "Please sign in to save your learning progress." },
        { status: 401 }
      );
    }

    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      },
    });
  } catch (error) {
    console.error("POST /api/daily-learning/read error:", error);
    return NextResponse.json(
      { error: "Failed to mark daily question as read." },
      { status: 500 }
    );
  }
}
