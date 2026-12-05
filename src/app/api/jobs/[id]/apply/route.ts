import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getJobById } from "@/lib/jobStorage";
import prisma from "@/lib/prisma";
import { isUserActivePlus } from "@/lib/membership";

export const dynamic = "force-dynamic";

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
        { status: 401 }
      );
    }

    // 2. Enforce fresh BeeNext Plus membership check from database (expired Plus = Normal)
    const dbUser = await prisma.user.findUnique({
      where: { id: sessionUser.id },
      select: {
        id: true,
        role: true,
        membershipType: true,
        membershipExpiresAt: true,
      },
    });

    if (!dbUser) {
      return NextResponse.json(
        {
          success: false,
          error: "Please log in to apply for this job.",
          requiresAuth: true,
        },
        { status: 401 }
      );
    }

    if (!isUserActivePlus(dbUser)) {
      return NextResponse.json(
        {
          success: false,
          error: "Active BeeNext Plus membership is required to access job application links.",
          code: "PLUS_REQUIRED",
          requiresUpgrade: true,
        },
        { status: 403 }
      );
    }

    // 3. Validate job ID and retrieve listing
    const jobId = params.id;
    if (!jobId) {
      return NextResponse.json(
        { success: false, error: "Invalid job identifier." },
        { status: 400 }
      );
    }

    const job = await getJobById(jobId);
    if (!job || !job.isPublished) {
      return NextResponse.json(
        { success: false, error: "This job listing is no longer available." },
        { status: 404 }
      );
    }

    // 4. Check expiration if deadline was explicitly configured
    if (job.deadline) {
      const deadlineMs = new Date(job.deadline).getTime();
      if (!isNaN(deadlineMs) && deadlineMs < Date.now()) {
        return NextResponse.json(
          { success: false, error: "The application deadline for this job has expired." },
          { status: 410 }
        );
      }
    }

    // 5. Return official application URL for authorized Plus user
    return NextResponse.json({
      success: true,
      applyUrl: job.applyUrl,
      role: job.role,
      companyName: job.companyName,
    });
  } catch (err: any) {
    console.error("Apply job authorization failed:", err);
    return NextResponse.json(
      { success: false, error: "Unable to process job application request." },
      { status: 500 }
    );
  }
}
