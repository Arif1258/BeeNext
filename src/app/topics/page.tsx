import React from "react";
import prisma from "@/lib/prisma";
import TopicsClient from "@/components/TopicsClient";
import { unstable_cache } from "next/cache";
import {
  getOrCreateDailyChallenge,
  getTodayISTDateString,
  getNextMidnightIST,
} from "@/lib/dailyChallenge";

export const dynamic = "force-dynamic";

const getCachedCategories = unstable_cache(
  async () => {
    return prisma.category.findMany({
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
        _count: { select: { problems: true } },
        problems: {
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
            youtubeUrl: true,
            _count: { select: { notes: true } },
          },
        },
      },
    });
  },
  ["dsa-topics-categories-lean"],
  { revalidate: 60, tags: ["categories"] }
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
