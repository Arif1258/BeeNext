import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { isUserActivePlus, isUserLifetimePlus, determineUserCurrentPlan } from "@/lib/membership";
import { calculateEffectiveStreak, getTodayISTDateString } from "@/lib/dailyChallenge";
import { getDisplayAvatarUrl, isCustomUploadedAvatar } from "@/lib/avatar";
import { ProgressStatus } from "@prisma/client";

export const dynamic = "force-dynamic";

const PRIVATE_NO_CACHE_HEADERS = {
  "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0",
  Pragma: "no-cache",
};

const CERTIFICATE_COMPLETION_RATIO = 0.85;

export async function GET(req: Request) {
  try {
    const session = await getCurrentUser(req);
    if (!session) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    const [user, publishedProblems, completedRows, latestCertOrder, latestMembershipOrder] =
      await Promise.all([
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
            googleId: true,
            createdAt: true,
            membershipType: true,
            membershipPlan: true,
            membershipStartedAt: true,
            membershipExpiresAt: true,
            currentStreak: true,
            longestStreak: true,
            lastStreakDate: true,
            learningScore: true,
            dsaQualifiedAt: true,
            certificateClaimedAt: true,
          },
        }),
        prisma.problem.findMany({
          where: { isPublished: true },
          select: { id: true, difficulty: true },
        }),
        prisma.userProgress.findMany({
          where: {
            userId: session.id,
            status: ProgressStatus.COMPLETED,
            problem: { isPublished: true },
          },
          select: {
            problem: {
              select: { difficulty: true },
            },
          },
        }),
        prisma.certificateOrder.findFirst({
          where: { userId: session.id, status: "CONFIRMED" },
          orderBy: { createdAt: "desc" },
          select: {
            id: true,
            orderNumber: true,
            deliveryStatus: true,
            createdAt: true,
          },
        }),
        prisma.membershipOrder.findFirst({
          where: { userId: session.id, status: "COMPLETED" },
          orderBy: { createdAt: "desc" },
          select: { plan: true },
        }),
      ]);

    if (!user) {
      return NextResponse.json(
        { error: "User account not found." },
        { status: 404, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    // Difficulty totals across all published problems
    let easyTotal = 0;
    let mediumTotal = 0;
    let hardTotal = 0;
    for (const p of publishedProblems) {
      if (p.difficulty === "EASY") easyTotal++;
      else if (p.difficulty === "MEDIUM") mediumTotal++;
      else if (p.difficulty === "HARD") hardTotal++;
    }
    const totalProblems = publishedProblems.length;

    // Difficulty solved counts for this user
    let easySolved = 0;
    let mediumSolved = 0;
    let hardSolved = 0;
    for (const row of completedRows) {
      const diff = row.problem.difficulty;
      if (diff === "EASY") easySolved++;
      else if (diff === "MEDIUM") mediumSolved++;
      else if (diff === "HARD") hardSolved++;
    }
    const totalSolved = completedRows.length;
    const completionPercentage =
      totalProblems > 0 ? Math.round((totalSolved / totalProblems) * 100) : 0;

    // Membership details
    const isLifetimePlus = isUserLifetimePlus(user);
    const effectivePlan = isLifetimePlus
      ? "LIFETIME_PLUS"
      : user.membershipPlan || latestMembershipOrder?.plan || null;
    const isActivePlus = isUserActivePlus(user);
    const currentPlan = determineUserCurrentPlan({
      ...user,
      membershipPlan: effectivePlan,
    });

    let membershipDaysRemaining: number | null = null;
    if (!isLifetimePlus && isActivePlus && user.membershipExpiresAt) {
      const diffMs = user.membershipExpiresAt.getTime() - Date.now();
      membershipDaysRemaining = diffMs > 0 ? Math.ceil(diffMs / 86_400_000) : 0;
    }

    // Streaks
    const streakInfo = calculateEffectiveStreak(
      {
        currentStreak: user.currentStreak,
        longestStreak: user.longestStreak,
        lastStreakDate: user.lastStreakDate,
      },
      getTodayISTDateString()
    );

    // Certificate status (exact same 85% + active Plus rule)
    const requiredForCertificate = Math.ceil(totalProblems * CERTIFICATE_COMPLETION_RATIO);
    const remainingForCertificate = Math.max(0, requiredForCertificate - totalSolved);
    const is85Completed =
      totalProblems > 0 && totalSolved / totalProblems >= CERTIFICATE_COMPLETION_RATIO;
    const hasOrderedCertificate = Boolean(user.certificateClaimedAt || latestCertOrder);
    const isCertificateEligible = hasOrderedCertificate || (is85Completed && isActivePlus);

    const certificateStatus: "CLAIMED" | "ELIGIBLE" | "IN_PROGRESS" = hasOrderedCertificate
      ? "CLAIMED"
      : is85Completed && isActivePlus
        ? "ELIGIBLE"
        : "IN_PROGRESS";

    return NextResponse.json(
      {
        profile: {
          id: user.id,
          name: user.name,
          email: user.email,
          username: user.username,
          isProfilePublic: user.isProfilePublic,
          role: user.role,
          avatar: getDisplayAvatarUrl(user.avatar),
          hasCustomAvatar: isCustomUploadedAvatar(user.avatar),
          hasGoogleConnected: Boolean(user.googleId),
          createdAt: user.createdAt.toISOString(),
        },
        progress: {
          totalProblems,
          totalSolved,
          easySolved,
          easyTotal,
          mediumSolved,
          mediumTotal,
          hardSolved,
          hardTotal,
          completionPercentage,
          currentStreak: streakInfo.currentStreak,
          longestStreak: streakInfo.longestStreak,
          isDailyChallengeCompletedToday: streakInfo.isCompletedToday,
          learningScore: user.learningScore,
        },
        membership: {
          tier: isActivePlus ? "PLUS" : "NORMAL",
          currentPlan,
          membershipPlan: effectivePlan,
          isActivePlus,
          isLifetimePlus,
          startedAt: user.membershipStartedAt ? user.membershipStartedAt.toISOString() : null,
          expiresAt: user.membershipExpiresAt ? user.membershipExpiresAt.toISOString() : null,
          daysRemaining: membershipDaysRemaining,
        },
        certificate: {
          status: certificateStatus,
          isEligible: isCertificateEligible,
          is85Completed,
          hasActivePlus: isActivePlus,
          requiredPercentage: Math.round(CERTIFICATE_COMPLETION_RATIO * 100),
          requiredProblems: requiredForCertificate,
          remainingProblems: remainingForCertificate,
          completionPercentage,
          claimedAt: user.certificateClaimedAt ? user.certificateClaimedAt.toISOString() : null,
          orderNumber: latestCertOrder?.orderNumber ?? null,
        },
      },
      { headers: PRIVATE_NO_CACHE_HEADERS }
    );
  } catch (err) {
    console.error("GET /api/user/profile error:", err);
    return NextResponse.json(
      { error: "Failed to load profile data." },
      { status: 500, headers: PRIVATE_NO_CACHE_HEADERS }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await getCurrentUser(req);
    if (!session) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body.name !== "string") {
      return NextResponse.json(
        { error: "A valid full name is required." },
        { status: 400, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    // Explicitly disallow email changes via this endpoint to preserve account security
    const trimmedName = body.name.replace(/[\u0000-\u001F\u007F]/g, "").trim();
    if (trimmedName.length < 2) {
      return NextResponse.json(
        { error: "Full name must be at least 2 characters long." },
        { status: 400, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }
    if (trimmedName.length > 80) {
      return NextResponse.json(
        { error: "Full name must not exceed 80 characters." },
        { status: 400, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    const updated = await prisma.user.update({
      where: { id: session.id },
      data: { name: trimmedName },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        avatar: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Profile updated successfully.",
        user: {
          ...updated,
          avatar: getDisplayAvatarUrl(updated.avatar),
        },
      },
      { headers: PRIVATE_NO_CACHE_HEADERS }
    );
  } catch (err) {
    console.error("PATCH /api/user/profile error:", err);
    return NextResponse.json(
      { error: "Failed to update profile." },
      { status: 500, headers: PRIVATE_NO_CACHE_HEADERS }
    );
  }
}
