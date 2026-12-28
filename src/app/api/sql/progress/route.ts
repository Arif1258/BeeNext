import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { getSqlProblemBySlug } from "@/data/sqlPracticeProblems";

export const dynamic = "force-dynamic";

const NO_CACHE = {
  "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0",
};

export async function GET(req: Request) {
  try {
    const user = await getCurrentUser(req);
    if (!user) {
      return NextResponse.json({ completedSlugs: [] }, { headers: NO_CACHE });
    }

    const rows = await prisma.sqlProgress.findMany({
      where: { userId: user.id },
      select: { problemSlug: true, completedAt: true },
    });

    return NextResponse.json(
      {
        completedSlugs: rows.map((r) => r.problemSlug),
        items: rows,
      },
      { headers: NO_CACHE }
    );
  } catch (err) {
    console.error("SQL progress GET error:", err);
    return NextResponse.json({ error: "Failed to load SQL progress." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser(req);
    if (!user) {
      return NextResponse.json({ error: "Please sign in to track SQL progress." }, { status: 401 });
    }

    const { problemSlug, completed } = await req.json();
    if (!problemSlug || !getSqlProblemBySlug(problemSlug)) {
      return NextResponse.json({ error: "Valid SQL problem slug is required." }, { status: 400 });
    }

    if (completed) {
      await prisma.sqlProgress.upsert({
        where: { userId_problemSlug: { userId: user.id, problemSlug } },
        update: { completedAt: new Date() },
        create: { userId: user.id, problemSlug, completedAt: new Date() },
      });
    } else {
      await prisma.sqlProgress.deleteMany({
        where: { userId: user.id, problemSlug },
      });
    }

    return NextResponse.json({ success: true, problemSlug, completed: Boolean(completed) }, { headers: NO_CACHE });
  } catch (err) {
    console.error("SQL progress POST error:", err);
    return NextResponse.json({ error: "Failed to update SQL progress." }, { status: 500 });
  }
}
