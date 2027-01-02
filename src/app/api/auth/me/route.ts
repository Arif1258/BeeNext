import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { isUserActivePlus, isUserLifetimePlus, determineUserCurrentPlan } from "@/lib/membership";
import { calculateEffectiveStreak, getTodayISTDateString } from "@/lib/dailyChallenge";
import { getCachedTotalPublishedProblems } from "@/lib/publicProfile";

export const dynamic = "force-dynamic";

const COOKIE_NAME = process.env.SESSION_COOKIE_NAME || "beenext_token";

const PRIVATE_NO_CACHE_HEADERS = {
  "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0",
  Pragma: "no-cache",
};

export async function GET() {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) {
      return NextResponse.json({ user: null }, { headers: PRIVATE_NO_CACHE_HEADERS });
    }

    const session = verifyToken(token);
    if (!session?.id) {
      return NextResponse.json({ user: null }, { headers: PRIVATE_NO_CACHE_HEADERS });
    }

    // Run user row and related collections in parallel instead of sequential Prisma nested queries
    const [user, latestMembershipOrder, purchases, bookmarks, progress, totalPublishedProblems] = await Promise.all([
      prisma.user.findUnique({
        where: { id: session.id },
        select: {
          id: true,
          name: true,
          email: true,
          username: true,
          isProfilePublic: true,
          role: true,
          avatar: true,
          dsaQualifiedAt: true,
          certificateClaimedAt: true,
          membershipType: true,
          membershipPlan: true,
          membershipStartedAt: true,
          membershipExpiresAt: true,
          freeJobAppliedId: true,
          freeJobAppliedAt: true,
          currentStreak: true,
          longestStreak: true,
          lastStreakDate: true,
          learningScore: true,
          lastLearnDate: true,
          createdAt: true,
        },
      }),
      prisma.membershipOrder.findFirst({
        where: { userId: session.id, status: "COMPLETED" },
        orderBy: { createdAt: "desc" },
        select: { plan: true },
      }),
      prisma.purchase.findMany({
        where: { userId: session.id, status: "COMPLETED" },
        select: {
          id: true,
          purchaseType: true,
          categoryId: true,
          problemId: true,
          amount: true,
          status: true,
          createdAt: true,
        },
      }),
      prisma.bookmark.findMany({
        where: { userId: session.id },
        select: { problemId: true },
      }),
      prisma.userProgress.findMany({
        where: { userId: session.id },
        select: { problemId: true, status: true },
      }),
      getCachedTotalPublishedProblems().catch(() => 500),
    ]);

    const membershipOrders = latestMembershipOrder ? [latestMembershipOrder] : [];
    const isLifetimePlus = isUserLifetimePlus(user);
    const effectivePlan = isLifetimePlus
      ? "LIFETIME_PLUS"
      : user?.membershipPlan || membershipOrders[0]?.plan || null;
    const isActivePlus = isUserActivePlus(user);
    const currentPlan = user
      ? determineUserCurrentPlan({
          ...user,
          membershipPlan: effectivePlan,
        })
      : null;

    const todayIST = getTodayISTDateString();
    const streakInfo = user
      ? calculateEffectiveStreak(
          {
            currentStreak: user.currentStreak,
            longestStreak: user.longestStreak,
            lastStreakDate: user.lastStreakDate,
          },
          todayIST
        )
      : { currentStreak: 0, longestStreak: 0, isCompletedToday: false };

    return NextResponse.json(
      {
        user: user
          ? {
              ...user,
              membershipOrders,
              purchases,
              bookmarks,
              progress,
              membershipPlan: effectivePlan,
              isActivePlus,
              currentPlan,
              currentStreak: streakInfo.currentStreak,
              longestStreak: streakInfo.longestStreak,
              isDailyChallengeCompletedToday: streakInfo.isCompletedToday,
              learningScore: user.learningScore ?? 0,
              isDailyLearningReadToday: Boolean(
                user.lastLearnDate && user.lastLearnDate === todayIST
              ),
              dailyLearningDate: todayIST,
              totalPublishedProblems,
            }
          : null,
      },
      { headers: PRIVATE_NO_CACHE_HEADERS }
    );
  } catch (err) {
    console.error("Auth me error:", err);
    return NextResponse.json({ user: null }, { headers: PRIVATE_NO_CACHE_HEADERS });
  }
}
