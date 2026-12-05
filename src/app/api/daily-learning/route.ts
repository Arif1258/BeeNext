import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDailyLearningForUser } from "@/lib/dailyLearning";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const user = await getCurrentUser(req);
    const payload = await getDailyLearningForUser(user?.id);
    return NextResponse.json(payload);
  } catch (error) {
    console.error("GET /api/daily-learning error:", error);
    return NextResponse.json(
      { error: "Failed to load daily learning question." },
      { status: 500 }
    );
  }
}
