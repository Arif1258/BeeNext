import { NextResponse } from "next/server";
import { unstable_cache } from "next/cache";
import prisma from "@/lib/prisma";
import { getCurrentUser, getTokenSession } from "@/lib/auth";
import { isUserActivePlus } from "@/lib/membership";
import { ProgressStatus } from "@prisma/client";

export const dynamic = "force-dynamic";

const PRIVATE_NO_CACHE_HEADERS = {
  "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0",
};

const getCachedPublishedCounts = unstable_cache(
  async () => {
    const [totalProblems, totalCategories] = await Promise.all([
      prisma.problem.count({ where: { isPublished: true } }),
      prisma.category.count({ where: { isPublished: true } }),
    ]);
    return {
      totalProblems: totalProblems || 500,
      totalCategories: totalCategories || 21,
    };
  },
  ["certificate-published-dsa-counts"],
  { revalidate: 300, tags: ["problems", "categories"] }
);

export async function GET() {
  try {
    const session = getTokenSession();

    if (!session) {
      const { totalProblems, totalCategories } = await getCachedPublishedCounts();
      return NextResponse.json(
        {
          isLoggedIn: false,
          user: null,
          totalProblems,
          totalCategories,
          completedProblems: 0,
          completionPercentage: 0,
          is85Completed: false,
          isActivePlus: false,
          certificateClaimedAt: null,
          hasOrderedCertificate: false,
          certificateOrder: null,
          isEligible: false,
        },
        { headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    const [{ totalProblems, totalCategories }, user, completedProblems, existingCertOrder] = await Promise.all([
      getCachedPublishedCounts(),
      prisma.user.findUnique({
        where: { id: session.id },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          membershipType: true,
          membershipExpiresAt: true,
          dsaQualifiedAt: true,
          certificateClaimedAt: true,
        },
      }),
      prisma.userProgress.count({
        where: {
          userId: session.id,
          status: ProgressStatus.COMPLETED,
          problem: { isPublished: true },
        },
      }),
      prisma.certificateOrder.findFirst({
        where: {
          userId: session.id,
          status: "CONFIRMED",
        },
        orderBy: { createdAt: "desc" },
      }),
    ]);

    if (!user) {
      return NextResponse.json(
        {
          isLoggedIn: false,
          user: null,
          totalProblems,
          totalCategories,
          completedProblems: 0,
          completionPercentage: 0,
          is85Completed: false,
          isActivePlus: false,
          certificateClaimedAt: null,
          hasOrderedCertificate: false,
          certificateOrder: null,
          isEligible: false,
        },
        { headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    const completionPercentage =
      totalProblems > 0
        ? Math.round((completedProblems / totalProblems) * 100)
        : 0;

    // Strict requirements:
    // 1. >= 85% DSA sheet completed (for 500 problems, >= 425)
    // 2. Active Plus membership (valid PLUS type and membershipExpiresAt > now)
    const is85Completed =
      totalProblems > 0 && completedProblems / totalProblems >= 0.85;

    const isActivePlus = isUserActivePlus(user);

    let dsaQualifiedAt = user.dsaQualifiedAt;
    if (is85Completed && !dsaQualifiedAt) {
      dsaQualifiedAt = new Date();
      await prisma.user.update({
        where: { id: user.id },
        data: { dsaQualifiedAt },
      });
    }

    const hasOrderedCertificate = Boolean(
      user.certificateClaimedAt || existingCertOrder
    );

    // Eligible when BOTH conditions are satisfied OR if already claimed/ordered
    const isEligible = hasOrderedCertificate || (is85Completed && isActivePlus);

    return NextResponse.json(
      {
        isLoggedIn: true,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
        totalProblems,
        totalCategories,
        completedProblems,
        completionPercentage,
        is85Completed,
        isActivePlus,
        dsaQualifiedAt,
        certificateClaimedAt: user.certificateClaimedAt,
        hasOrderedCertificate,
        certificateOrder: existingCertOrder
          ? {
              id: existingCertOrder.id,
              orderNumber: existingCertOrder.orderNumber,
              deliveryStatus: existingCertOrder.deliveryStatus,
              trackingNumber: existingCertOrder.trackingNumber,
              carrier: existingCertOrder.carrier,
              isReplacement: existingCertOrder.isReplacement,
              createdAt: existingCertOrder.createdAt,
            }
          : null,
        isEligible,
      },
      { headers: PRIVATE_NO_CACHE_HEADERS }
    );
  } catch (err) {
    console.error("Certificate status API error:", err);
    return NextResponse.json(
      { error: "Failed to determine certificate status" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await getCurrentUser();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        membershipType: true,
        membershipExpiresAt: true,
        certificateClaimedAt: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const totalProblems =
      (await prisma.problem.count({ where: { isPublished: true } })) || 500;
    const completedProblems = await prisma.userProgress.count({
      where: {
        userId: user.id,
        status: ProgressStatus.COMPLETED,
        problem: { isPublished: true },
      },
    });

    const is85Completed =
      totalProblems > 0 && completedProblems / totalProblems >= 0.85;
    const isActivePlus = user.role === "ADMIN" || isUserActivePlus(user);

    if (!is85Completed) {
      return NextResponse.json(
        {
          error: `Criterion 1 not met: You have completed ${completedProblems}/${totalProblems} problems. 85% completion is required.`,
        },
        { status: 400 }
      );
    }

    if (!isActivePlus) {
      return NextResponse.json(
        {
          error:
            "Criterion 2 not met: Active BEENEXT> Plus membership is required to claim your completion certificate.",
        },
        { status: 400 }
      );
    }

    // Check duplicate
    const existingCertOrder = await prisma.certificateOrder.findFirst({
      where: {
        userId: user.id,
        status: "CONFIRMED",
      },
    });

    if (user.certificateClaimedAt || existingCertOrder) {
      return NextResponse.json(
        { error: "You have already claimed your completion certificate." },
        { status: 400 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const customerName = body.fullName?.trim() || user.name || "BEENEXT> Scholar";

    const orderNumber = `BN-CERT-${Date.now().toString().slice(-6)}-${Math.floor(
      100 + Math.random() * 900
    )}`;

    const [certOrder] = await prisma.$transaction([
      prisma.certificateOrder.create({
        data: {
          userId: user.id,
          certificateUserKey: user.id,
          orderNumber,
          customerName,
          customerEmail: user.email,
          status: "CONFIRMED",
          deliveryStatus: "PENDING",
        },
      }),
      prisma.user.update({
        where: { id: user.id },
        data: {
          certificateClaimedAt: new Date(),
        },
      }),
    ]);

    return NextResponse.json({
      success: true,
      message: "Certificate claimed successfully at no cost!",
      certificateOrder: certOrder,
    });
  } catch (error) {
    console.error("Certificate claim error:", error);
    return NextResponse.json(
      { error: "Failed to process certificate claim." },
      { status: 500 }
    );
  }
}
