import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getJobById } from "@/lib/jobStorage";
import prisma from "@/lib/prisma";
import { isUserActivePlus } from "@/lib/membership";

export const dynamic = "force-dynamic";

const PRIVATE_NO_CACHE_HEADERS = {
  "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0",
  Pragma: "no-cache",
};

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    // 1. Enforce server-side authentication
    const sessionUser = await getCurrentUser(req);
    if (!sessionUser) {
      return NextResponse.json(
        {
          success: false,
          error: "Please log in to apply for this job.",
          requiresAuth: true,
        },
        { status: 401, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    // 2. Fetch fresh user membership & free job application state from database
    const dbUser = await prisma.user.findUnique({
      where: { id: sessionUser.id },
      select: {
        id: true,
        role: true,
        membershipType: true,
        membershipExpiresAt: true,
        freeJobAppliedId: true,
      },
    });

    if (!dbUser) {
      return NextResponse.json(
        {
          success: false,
          error: "Please log in to apply for this job.",
          requiresAuth: true,
        },
        { status: 401, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    // 3. Validate job ID and retrieve listing BEFORE claiming any free slot
    const jobId = params.id;
    if (!jobId) {
      return NextResponse.json(
        { success: false, error: "Invalid job identifier." },
        { status: 400, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    const job = await getJobById(jobId);
    if (!job || !job.isPublished) {
      return NextResponse.json(
        { success: false, error: "This job listing is no longer available." },
        { status: 404, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    // 4. Check expiration if deadline was explicitly configured
    if (job.deadline) {
      const deadlineMs = new Date(job.deadline).getTime();
      if (!isNaN(deadlineMs) && deadlineMs < Date.now()) {
        return NextResponse.json(
          { success: false, error: "The application deadline for this job has expired." },
          { status: 410, headers: PRIVATE_NO_CACHE_HEADERS }
        );
      }
    }

    // 5. Plus members and Admins have unlimited access with no restrictions
    if (isUserActivePlus(dbUser)) {
      return NextResponse.json(
        {
          success: true,
          applyUrl: job.applyUrl,
          role: job.role,
          companyName: job.companyName,
          isPlusMember: true,
          freeJobAppliedId: dbUser.freeJobAppliedId,
        },
        { headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    // 6. Normal user: reopening previously unlocked free job does not consume another unlock
    if (dbUser.freeJobAppliedId === job.id) {
      return NextResponse.json(
        {
          success: true,
          applyUrl: job.applyUrl,
          role: job.role,
          companyName: job.companyName,
          isFreeApplication: true,
          freeApplicationAlreadyUnlocked: true,
          freeJobAppliedId: job.id,
        },
        { headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    // Normal user has already used their 1 free job application on another job
    if (dbUser.freeJobAppliedId) {
      return NextResponse.json(
        {
          success: false,
          error:
            "You have used your free job application. Upgrade to BEENEXT> Plus to unlock unlimited job applications.",
          code: "FREE_JOB_LIMIT_REACHED",
          requiresUpgrade: true,
          freeJobAppliedId: dbUser.freeJobAppliedId,
        },
        { status: 403, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    // 7. Atomically claim the single free job application slot at PostgreSQL row level
    const claimResult = await prisma.user.updateMany({
      where: {
        id: dbUser.id,
        freeJobAppliedId: null,
      },
      data: {
        freeJobAppliedId: job.id,
        freeJobAppliedAt: new Date(),
      },
    });

    if (claimResult.count === 1) {
      return NextResponse.json(
        {
          success: true,
          applyUrl: job.applyUrl,
          role: job.role,
          companyName: job.companyName,
          isFreeApplication: true,
          freeApplicationUnlockedNow: true,
          freeJobAppliedId: job.id,
        },
        { headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    // Concurrent request race fallback: check whether this same job won the atomic claim
    const freshUser = await prisma.user.findUnique({
      where: { id: dbUser.id },
      select: { freeJobAppliedId: true },
    });

    if (freshUser?.freeJobAppliedId === job.id) {
      return NextResponse.json(
        {
          success: true,
          applyUrl: job.applyUrl,
          role: job.role,
          companyName: job.companyName,
          isFreeApplication: true,
          freeApplicationAlreadyUnlocked: true,
          freeJobAppliedId: job.id,
        },
        { headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error:
          "You have used your free job application. Upgrade to BEENEXT> Plus to unlock unlimited job applications.",
        code: "FREE_JOB_LIMIT_REACHED",
        requiresUpgrade: true,
        freeJobAppliedId: freshUser?.freeJobAppliedId ?? null,
      },
      { status: 403, headers: PRIVATE_NO_CACHE_HEADERS }
    );
  } catch (err: any) {
    console.error("Apply job authorization failed:", err);
    return NextResponse.json(
      { success: false, error: "Unable to process job application request." },
      { status: 500, headers: PRIVATE_NO_CACHE_HEADERS }
    );
  }
}
