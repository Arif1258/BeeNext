import { cache } from "react";
import { unstable_cache } from "next/cache";
import prisma from "@/lib/prisma";

const getCachedProblemBySlug = unstable_cache(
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
          orderBy: { approachType: "desc" }, // OPTIMAL, then BRUTE_FORCE
        },
      },
    });

    if (!problem || !problem.isPublished) {
      return null;
    }
    return problem;
  },
  ["public-problem-by-slug"],
  { revalidate: 3600, tags: ["problems"] }
);

const getCachedProblemForCodePage = unstable_cache(
  async (slug: string) => {
    const problem = await prisma.problem.findUnique({
      where: { slug },
      select: {
        id: true,
        title: true,
        slug: true,
        difficulty: true,
        isPublished: true,
        description: true,
        inputFormat: true,
        outputFormat: true,
        constraints: true,
        examples: true,
        category: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    });

    if (!problem || !problem.isPublished) {
      return null;
    }
    return problem;
  },
  ["public-problem-code-page-by-slug"],
  { revalidate: 3600, tags: ["problems"] }
);

export const getProblemForCodePage = cache(async (slug: string) => {
  return getCachedProblemForCodePage(slug);
});

// React.cache deduplicates generateMetadata() and page render within the same request
export const getProblemWithAccess = cache(
  async (slug: string, mode?: "BRUTE_FORCE" | "OPTIMAL" | "HANDWRITTEN") => {
    const problem = await getCachedProblemBySlug(slug);

    if (!problem) {
      return null;
    }

    let filteredCodes = problem.codes;
    if (mode === "BRUTE_FORCE") {
      filteredCodes = problem.codes.filter((c) => c.approachType === "BRUTE_FORCE");
    } else if (mode === "OPTIMAL") {
      filteredCodes = problem.codes.filter((c) => c.approachType === "OPTIMAL");
    }

    const sanitizedProblem = {
      id: problem.id,
      title: problem.title,
      slug: problem.slug,
      difficulty: problem.difficulty,
      description: problem.description,
      inputFormat: problem.inputFormat,
      outputFormat: problem.outputFormat,
      constraints: problem.constraints,
      examples: problem.examples,
      explanation: problem.explanation,
      youtubeUrl: problem.youtubeUrl,
      leetcodeUrl: problem.leetcodeUrl,
      category: problem.category,
      codes: filteredCodes.map((c) => ({
        id: c.id,
        approachType: c.approachType,
        javaCode: c.javaCode,
        timeComplexity: c.timeComplexity,
        spaceComplexity: c.spaceComplexity,
        isLocked: false,
      })),
    };

    return {
      problem: sanitizedProblem,
      access: {
        hasAccess: true,
        reason: "FREE" as const,
        price: 0,
        categoryPrice: 0,
      },
    };
  }
);
