import crypto from "crypto";
import { unstable_cache } from "next/cache";
import { ProgressStatus } from "@prisma/client";
import prisma from "@/lib/prisma";
import { getDisplayAvatarUrl } from "@/lib/avatar";
import { calculateEffectiveStreak, getTodayISTDateString } from "@/lib/dailyChallenge";
import { isUserActivePlus } from "@/lib/membership";
import {
  PUBLIC_SITE_URL,
  USERNAME_REGEX,
  RESERVED_USERNAMES,
  slugifyUsernameBase,
  normalizeUsername,
  validateUsername,
  getPublicProfileUrl,
  buildShareMessage,
} from "@/lib/publicProfileUtils";

export {
  PUBLIC_SITE_URL,
  USERNAME_REGEX,
  RESERVED_USERNAMES,
  slugifyUsernameBase,
  normalizeUsername,
  validateUsername,
  getPublicProfileUrl,
  buildShareMessage,
};

export interface PublicAchievementBadge {
  id: string;
  label: string;
  description: string;
  tone: "red" | "emerald" | "amber" | "blue" | "purple";
}

export interface PublicProfileData {
  username: string;
  name: string;
  avatar: string | null;
  isPlusMember: boolean;
  joinedAt: string;
  stats: {
    totalSolved: number;
    totalProblems: number;
    completionPercentage: number;
    easySolved: number;
    easyTotal: number;
    mediumSolved: number;
    mediumTotal: number;
    hardSolved: number;
    hardTotal: number;
    currentStreak: number;
    longestStreak: number;
    learningScore: number;
  };
  activity: {
    byDate: Record<string, number>;
    totalActiveDays: number;
    maxStreak: number;
  };
  badges: PublicAchievementBadge[];
}

/** Generates a guaranteed-unique username from the user's full name (never email). */
export async function generateUniqueUsername(
  name?: string | null,
  excludeUserId?: string
): Promise<string> {
  const base = slugifyUsernameBase(name);

  for (let attempt = 0; attempt < 8; attempt++) {
    const candidate =
      attempt === 0
        ? base
        : `${base.slice(0, 23)}-${crypto.randomBytes(2).toString("hex")}`;

    if (!USERNAME_REGEX.test(candidate) || RESERVED_USERNAMES.has(candidate)) {
      continue;
    }

    const existing = await prisma.user.findUnique({
      where: { username: candidate },
      select: { id: true },
    });

    if (!existing || (excludeUserId && existing.id === excludeUserId)) {
      return candidate;
    }
  }

  return `coder-${crypto.randomBytes(4).toString("hex")}`;
}

function toISTDateString(d: Date | string): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(d));
}

function calculateMaxActivityStreak(dates: string[]): number {
  if (dates.length === 0) return 0;
  let maxStreak = 1;
  let running = 1;
  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(`${dates[i - 1]}T00:00:00Z`).getTime();
    const curr = new Date(`${dates[i]}T00:00:00Z`).getTime();
    const diffDays = Math.round((curr - prev) / 86_400_000);
    if (diffDays === 1) {
      running++;
      if (running > maxStreak) maxStreak = running;
    } else if (diffDays > 1) {
      running = 1;
    }
  }
  return maxStreak;
}

export const getCachedTotalPublishedProblems = unstable_cache(
  async () => {
    return prisma.problem.count({ where: { isPublished: true } });
  },
  ["total-published-problems-count"],
  { revalidate: 3600, tags: ["problems"] }
);

const getCachedPublishedProblemTotals = unstable_cache(
  async () => {
    const problems = await prisma.problem.findMany({
      where: { isPublished: true },
      select: { id: true, difficulty: true },
    });
    let easyTotal = 0;
    let mediumTotal = 0;
    let hardTotal = 0;
    for (const p of problems) {
      if (p.difficulty === "EASY") easyTotal++;
      else if (p.difficulty === "MEDIUM") mediumTotal++;
      else if (p.difficulty === "HARD") hardTotal++;
    }
    return {
      totalProblems: problems.length,
      easyTotal,
      mediumTotal,
      hardTotal,
    };
  },
  ["public-profile-problem-totals"],
  { revalidate: 3600, tags: ["problems"] }
);

function computeAchievementBadges({
  totalSolved,
  completionPercentage,
  longestStreak,
  learningScore,
  hasCertificate,
}: {
  totalSolved: number;
  completionPercentage: number;
  longestStreak: number;
  learningScore: number;
  hasCertificate: boolean;
}): PublicAchievementBadge[] {
  const badges: PublicAchievementBadge[] = [];

  if (totalSolved >= 1) {
    badges.push({
      id: "first-solve",
      label: "First Solve",
      description: "Solved their first DSA problem",
      tone: "emerald",
    });
  }
  if (totalSolved >= 50) {
    badges.push({
      id: "rising-coder",
      label: "50+ Solved",
      description: "Solved 50 or more DSA problems",
      tone: "blue",
    });
  }
  if (totalSolved >= 100) {
    badges.push({
      id: "dsa-centurion",
      label: "Centurion",
      description: "Solved 100+ DSA problems",
      tone: "purple",
    });
  }
  if (totalSolved >= 250) {
    badges.push({
      id: "dsa-master",
      label: "250+ Club",
      description: "Solved over 250 DSA problems",
      tone: "amber",
    });
  }
  if (completionPercentage >= 85) {
    badges.push({
      id: "sheet-finisher",
      label: "85% Complete",
      description: "Completed at least 85% of the DSA sheet",
      tone: "red",
    });
  }
  if (longestStreak >= 7) {
    badges.push({
      id: "streak-7",
      label: "7-Day Streak",
      description: "Maintained a 7-day coding streak",
      tone: "amber",
    });
  }
  if (longestStreak >= 30) {
    badges.push({
      id: "streak-30",
      label: "30-Day Streak",
      description: "Maintained a 30-day coding streak",
      tone: "red",
    });
  }
  if (learningScore >= 10) {
    badges.push({
      id: "active-learner",
      label: "Active Learner",
      description: "Earned 10+ Learning Score points",
      tone: "emerald",
    });
  }
  if (hasCertificate) {
    badges.push({
      id: "certified",
      label: "Verified Certificate",
      description: "Holds a confirmed BEENEXT> achievement certificate",
      tone: "emerald",
    });
  }

  return badges;
}

/**
 * Fetches strictly non-PII public profile data for a username.
 * Returns null if the user does not exist OR has public visibility disabled.
 * Cached with tag `public-profile-${username}` and invalidated immediately on toggle/rename.
 */
export async function getPublicProfileByUsername(
  rawUsername: string
): Promise<PublicProfileData | null> {
  const normalized = normalizeUsername(rawUsername);
  if (!USERNAME_REGEX.test(normalized) || RESERVED_USERNAMES.has(normalized)) {
    return null;
  }

  const fetchCached = unstable_cache(
    async (username: string): Promise<PublicProfileData | null> => {
      const user = await prisma.user.findUnique({
        where: { username },
        select: {
          id: true,
          username: true,
          name: true,
          avatar: true,
          role: true,
          isProfilePublic: true,
          membershipType: true,
          membershipExpiresAt: true,
          currentStreak: true,
          longestStreak: true,
          lastStreakDate: true,
          learningScore: true,
          createdAt: true,
        },
      });

      // Enforce privacy strictly on the server
      if (!user || !user.isProfilePublic || !user.username) {
        return null;
      }

      const [totals, completedRows, dailyStreaks, certCount] = await Promise.all([
        getCachedPublishedProblemTotals(),
        prisma.userProgress.findMany({
          where: {
            userId: user.id,
            status: ProgressStatus.COMPLETED,
            problem: { isPublished: true },
          },
          select: {
            problemId: true,
            completedAt: true,
            updatedAt: true,
            problem: { select: { difficulty: true } },
          },
        }),
        prisma.userDailyStreak.findMany({
          where: { userId: user.id },
          select: { date: true, problemId: true },
        }),
        prisma.certificateOrder.count({
          where: { userId: user.id, status: "CONFIRMED" },
        }),
      ]);

      let easySolved = 0;
      let mediumSolved = 0;
      let hardSolved = 0;
      const dailyProblemMap = new Map<string, Set<string>>();

      for (const row of completedRows) {
        if (row.problem.difficulty === "EASY") easySolved++;
        else if (row.problem.difficulty === "MEDIUM") mediumSolved++;
        else if (row.problem.difficulty === "HARD") hardSolved++;

        const dateRef = row.completedAt || row.updatedAt;
        if (dateRef) {
          const dayKey = toISTDateString(dateRef);
          if (!dailyProblemMap.has(dayKey)) {
            dailyProblemMap.set(dayKey, new Set());
          }
          dailyProblemMap.get(dayKey)!.add(row.problemId);
        }
      }

      for (const s of dailyStreaks) {
        if (!dailyProblemMap.has(s.date)) {
          dailyProblemMap.set(s.date, new Set());
        }
        dailyProblemMap.get(s.date)!.add(s.problemId);
      }

      const byDate: Record<string, number> = {};
      const sortedDates = Array.from(dailyProblemMap.keys()).sort();
      for (const d of sortedDates) {
        byDate[d] = dailyProblemMap.get(d)!.size;
      }

      const totalSolved = completedRows.length;
      const completionPercentage =
        totals.totalProblems > 0
          ? Math.min(100, Math.round((totalSolved / totals.totalProblems) * 100))
          : 0;

      const streakInfo = calculateEffectiveStreak(
        {
          currentStreak: user.currentStreak,
          longestStreak: user.longestStreak,
          lastStreakDate: user.lastStreakDate,
        },
        getTodayISTDateString()
      );

      const maxActivityStreak = calculateMaxActivityStreak(sortedDates);

      return {
        username: user.username,
        name: user.name,
        avatar: getDisplayAvatarUrl(user.avatar),
        isPlusMember: isUserActivePlus(user),
        joinedAt: user.createdAt.toISOString(),
        stats: {
          totalSolved,
          totalProblems: totals.totalProblems,
          completionPercentage,
          easySolved,
          easyTotal: totals.easyTotal,
          mediumSolved,
          mediumTotal: totals.mediumTotal,
          hardSolved,
          hardTotal: totals.hardTotal,
          currentStreak: streakInfo.currentStreak,
          longestStreak: streakInfo.longestStreak,
          learningScore: user.learningScore ?? 0,
        },
        activity: {
          byDate,
          totalActiveDays: sortedDates.length,
          maxStreak: Math.max(streakInfo.longestStreak, maxActivityStreak),
        },
        badges: computeAchievementBadges({
          totalSolved,
          completionPercentage,
          longestStreak: streakInfo.longestStreak,
          learningScore: user.learningScore ?? 0,
          hasCertificate: certCount > 0,
        }),
      };
    },
    ["public-profile", normalized],
    {
      revalidate: 300,
      tags: ["public-profiles", `public-profile-${normalized}`],
    }
  );

  return fetchCached(normalized);
}
