import React from "react";
import prisma from "@/lib/prisma";
import TopicsClient from "@/components/TopicsClient";
import { unstable_cache } from "next/cache";
import {
  getOrCreateDailyChallenge,
  getTodayISTDateString,
  getNextMidnightIST,
} from "@/lib/dailyChallenge";

export const revalidate = 60;

const getCachedCategories = unstable_cache(
  async () => {
    const [categories, problems, noteCounts] = await Promise.all([
      prisma.category.findMany({
        where: { isPublished: true },
        orderBy: { order: "asc" },
        select: {
          id: true,
          title: true,
          slug: true,
          description: true,
          isFree: true,
          price: true,
          order: true,
        },
      }),
      prisma.problem.findMany({
        where: { isPublished: true },
        orderBy: { order: "asc" },
        select: {
          id: true,
          title: true,
          slug: true,
          difficulty: true,
          order: true,
          isFree: true,
          price: true,
          leetcodeUrl: true,
          categoryId: true,
        },
      }),
      prisma.handwrittenNote.groupBy({
        by: ["problemId"],
        _count: { _all: true },
      }),
    ]);

    const notesCountMap = new Map<string, number>();
    for (const row of noteCounts) {
      notesCountMap.set(row.problemId, row._count._all);
    }

    const problemsByCategory = new Map<string, any[]>();
    for (const p of problems) {
      const list = problemsByCategory.get(p.categoryId) || [];
      list.push({
        id: p.id,
        title: p.title,
        slug: p.slug,
        difficulty: p.difficulty,
        order: p.order,
        isFree: p.isFree,
        price: p.price,
        leetcodeUrl: p.leetcodeUrl,
        _count: { notes: notesCountMap.get(p.id) ?? 0 },
      });
      problemsByCategory.set(p.categoryId, list);
    }

    return categories.map((cat) => {
      const catProblems = problemsByCategory.get(cat.id) || [];
      return {
        ...cat,
        _count: { problems: catProblems.length },
        problems: catProblems,
      };
    });
  },
  ["dsa-topics-categories-lean"],
  { revalidate: 3600, tags: ["categories", "problems"] }
);

function getCurrentISTHour(): number {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      hour12: false,
    });
    const parts = formatter.formatToParts(new Date());
    const hp = parts.find((p) => p.type === "hour");
    return hp ? parseInt(hp.value, 10) % 24 : new Date(Date.now() + 330 * 60 * 1000).getUTCHours();
  } catch {
    return new Date(Date.now() + 330 * 60 * 1000).getUTCHours();
  }
}

export default async function TopicsPage() {
  const todayStr = getTodayISTDateString();
  const currentHour = getCurrentISTHour();
  const [categories, dailyProblem] = await Promise.all([
    getCachedCategories(),
    getOrCreateDailyChallenge(todayStr).catch(() => null),
  ]);

  return (
    <TopicsClient
      initialCategories={categories as any}
      initialDailyProblem={dailyProblem}
      initialTodayDate={todayStr}
      initialMidnightIST={getNextMidnightIST().toISOString()}
      initialHourIST={currentHour}
    />
  );
}
