import { NextResponse } from "next/server";
import { unstable_cache } from "next/cache";
import prisma from "@/lib/prisma";

const getCachedFullProblem = unstable_cache(
  async (slug: string) => {
    const problem = await prisma.problem.findUnique({
      where: { slug },
      include: {
        category: {
          select: {
            id: true,
            title: true,
            slug: true,
            isFree: true,
            price: true,
          },
        },
        codes: {
          orderBy: { approachType: "desc" }, // OPTIMAL first, then BRUTE_FORCE
        },
        notes: {
          orderBy: { order: "asc" },
        },
      },
    });
    if (!problem || !problem.isPublished) return null;
    return problem;
  },
  ["public-api-problem-by-slug"],
  { revalidate: 300, tags: ["problems"] }
);

export async function GET(req: Request, { params }: { params: { slug: string } }) {
  try {
    const problem = await getCachedFullProblem(params.slug);

    if (!problem) {
      return NextResponse.json({ error: "Problem not found" }, { status: 404 });
    }

    return NextResponse.json(
      {
        problem: {
          ...problem,
          codes: problem.codes.map((c) => ({ ...c, isLocked: false })),
          notes: problem.notes.map((n) => ({ ...n, isLocked: false })),
        },
        access: {
          hasAccess: true,
          reason: "FREE",
        },
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  } catch (err) {
    console.error("Get problem error:", err);
    return NextResponse.json({ error: "Failed to fetch problem" }, { status: 500 });
  }
}
