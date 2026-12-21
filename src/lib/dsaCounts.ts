import { unstable_cache } from "next/cache";
import prisma from "@/lib/prisma";

export const FALLBACK_TOTAL_PROBLEMS = 500;
export const FALLBACK_TOTAL_CATEGORIES = 21;

export const getPublishedDsaCounts = unstable_cache(
  async (): Promise<{ totalProblems: number; totalCategories: number }> => {
    const [totalProblems, totalCategories] = await Promise.all([
      prisma.problem.count({ where: { isPublished: true } }),
      prisma.category.count({ where: { isPublished: true } }),
    ]);
    return {
      totalProblems: totalProblems || FALLBACK_TOTAL_PROBLEMS,
      totalCategories: totalCategories || FALLBACK_TOTAL_CATEGORIES,
    };
  },
  ["published-dsa-counts"],
  { revalidate: 300, tags: ["problems", "categories"] }
);
