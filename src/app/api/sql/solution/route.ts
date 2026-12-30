import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { isUserActivePlus } from "@/lib/membership";
import { getSqlServerSpec } from "@/data/sqlPracticeServer";

export const dynamic = "force-dynamic";

const NO_CACHE = {
  "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0",
};

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug") || "";
    const spec = getSqlServerSpec(slug);
    if (!spec) {
      return NextResponse.json({ error: "SQL problem not found." }, { status: 404 });
    }

    const session = await getCurrentUser(req);
    if (!session) {
      return NextResponse.json({ error: "Please sign in to view the solution." }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.id },
      select: { role: true, membershipType: true, membershipExpiresAt: true },
    });

    if (!user || (user.role !== "ADMIN" && !isUserActivePlus(user))) {
      return NextResponse.json(
        {
          error: "BEENEXT> Plus membership is required to view verified SQL solutions.",
          code: "PLUS_REQUIRED",
          requiresUpgrade: true,
        },
        { status: 403 }
      );
    }

    return NextResponse.json(
      {
        solution: spec.verifiedSolution,
        explanation: spec.solutionExplanation,
      },
      { headers: NO_CACHE }
    );
  } catch (err) {
    console.error("SQL solution GET error:", err);
    return NextResponse.json({ error: "Failed to load solution." }, { status: 500 });
  }
}
