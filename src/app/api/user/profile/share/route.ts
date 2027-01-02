import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import prisma from "@/lib/prisma";
import { getTokenSession } from "@/lib/auth";
import {
  generateUniqueUsername,
  getPublicProfileUrl,
  validateUsername,
} from "@/lib/publicProfile";

export const dynamic = "force-dynamic";

const PRIVATE_NO_CACHE_HEADERS = {
  "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0",
  Pragma: "no-cache",
};

function invalidatePublicProfileCache(...usernames: Array<string | null | undefined>) {
  revalidateTag("public-profiles");
  for (const raw of usernames) {
    if (!raw) continue;
    const slug = raw.trim().toLowerCase();
    if (!slug) continue;
    revalidateTag(`public-profile-${slug}`);
    revalidatePath(`/u/${slug}`);
  }
}

/**
 * POST /api/user/profile/share
 * Ensures the logged-in user has a unique username (lazy-generated from name, never email).
 * Does NOT make the profile public — visibility stays false until explicitly enabled.
 */
export async function POST(req: Request) {
  try {
    const session = getTokenSession(req);
    if (!session?.id) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: session.id },
      select: { id: true, name: true, username: true, isProfilePublic: true },
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found." },
        { status: 404, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    let username = user.username;
    if (!username) {
      username = await generateUniqueUsername(user.name, user.id);
      const updated = await prisma.user.update({
        where: { id: user.id },
        data: { username },
        select: { username: true, isProfilePublic: true },
      });
      return NextResponse.json(
        {
          success: true,
          username: updated.username,
          isProfilePublic: updated.isProfilePublic,
          profileUrl: updated.username ? getPublicProfileUrl(updated.username) : null,
        },
        { headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        success: true,
        username,
        isProfilePublic: user.isProfilePublic,
        profileUrl: getPublicProfileUrl(username),
      },
      { headers: PRIVATE_NO_CACHE_HEADERS }
    );
  } catch (err: any) {
    if (err?.code === "P2002") {
      return NextResponse.json(
        { error: "Could not allocate a unique username. Please try again." },
        { status: 409, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }
    console.error("POST /api/user/profile/share error:", err);
    return NextResponse.json(
      { error: "Failed to initialize shareable profile." },
      { status: 500, headers: PRIVATE_NO_CACHE_HEADERS }
    );
  }
}

/**
 * PATCH /api/user/profile/share
 * Updates public profile visibility (`isProfilePublic`) and/or custom `username`.
 * Immediately invalidates cached public profile data whenever visibility or username changes.
 */
export async function PATCH(req: Request) {
  try {
    const session = getTokenSession(req);
    if (!session?.id) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || (typeof body.isProfilePublic !== "boolean" && typeof body.username !== "string")) {
      return NextResponse.json(
        { error: "Provide a valid visibility setting or username." },
        { status: 400, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    const current = await prisma.user.findUnique({
      where: { id: session.id },
      select: { id: true, name: true, username: true, isProfilePublic: true },
    });

    if (!current) {
      return NextResponse.json(
        { error: "User not found." },
        { status: 404, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    const updateData: { isProfilePublic?: boolean; username?: string } = {};

    if (typeof body.username === "string") {
      const check = validateUsername(body.username);
      if (!check.valid || !check.normalized) {
        return NextResponse.json(
          { error: check.error || "Invalid username." },
          { status: 400, headers: PRIVATE_NO_CACHE_HEADERS }
        );
      }

      if (check.normalized !== current.username) {
        const existing = await prisma.user.findUnique({
          where: { username: check.normalized },
          select: { id: true },
        });
        if (existing && existing.id !== current.id) {
          return NextResponse.json(
            { error: "That username is already taken. Please try another." },
            { status: 409, headers: PRIVATE_NO_CACHE_HEADERS }
          );
        }
        updateData.username = check.normalized;
      }
    }

    if (typeof body.isProfilePublic === "boolean") {
      updateData.isProfilePublic = body.isProfilePublic;
      // Guarantee user has a valid username before enabling public sharing
      if (body.isProfilePublic && !updateData.username && !current.username) {
        updateData.username = await generateUniqueUsername(current.name, current.id);
      }
    }

    const updated =
      Object.keys(updateData).length > 0
        ? await prisma.user.update({
            where: { id: current.id },
            data: updateData,
            select: { username: true, isProfilePublic: true },
          })
        : { username: current.username, isProfilePublic: current.isProfilePublic };

    // Always invalidate old & new usernames on visibility or username changes
    invalidatePublicProfileCache(current.username, updated.username);

    return NextResponse.json(
      {
        success: true,
        username: updated.username,
        isProfilePublic: updated.isProfilePublic,
        profileUrl: updated.username ? getPublicProfileUrl(updated.username) : null,
      },
      { headers: PRIVATE_NO_CACHE_HEADERS }
    );
  } catch (err: any) {
    if (err?.code === "P2002") {
      return NextResponse.json(
        { error: "That username is already taken. Please try another." },
        { status: 409, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }
    console.error("PATCH /api/user/profile/share error:", err);
    return NextResponse.json(
      { error: "Failed to update share profile settings." },
      { status: 500, headers: PRIVATE_NO_CACHE_HEADERS }
    );
  }
}
