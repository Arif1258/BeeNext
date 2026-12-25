import { NextResponse } from "next/server";
import crypto from "crypto";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import {
  AVATAR_ALLOWED_MIME_TYPES,
  AVATAR_MAX_BYTES,
  extractOwnedAvatarKey,
} from "@/lib/avatar";
import { validateUploadedImageBuffer } from "@/lib/imageValidation";
import {
  isCloudStorageConfigured,
  uploadPrivateCloudObject,
  deletePrivateCloudObject,
} from "@/lib/cloudStorage";

export const dynamic = "force-dynamic";

const PRIVATE_NO_CACHE_HEADERS = {
  "Cache-Control": "private, no-cache, no-store, must-revalidate, max-age=0",
  Pragma: "no-cache",
};

export async function POST(req: Request) {
  try {
    const session = await getCurrentUser(req);
    if (!session) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    if (!isCloudStorageConfigured()) {
      return NextResponse.json(
        { error: "Avatar storage is currently unavailable." },
        { status: 503, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    const contentType = req.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("multipart/form-data")) {
      return NextResponse.json(
        { error: "Invalid request format. Expected multipart/form-data." },
        { status: 400, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    const formData = await req.formData();
    const file = formData.get("avatar");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Please select an image file to upload." },
        { status: 400, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    if (file.size === 0) {
      return NextResponse.json(
        { error: "Selected image file is empty." },
        { status: 400, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    if (file.size > AVATAR_MAX_BYTES) {
      return NextResponse.json(
        { error: "Image exceeds the 5 MB maximum upload size." },
        { status: 413, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    if (
      file.type &&
      !(AVATAR_ALLOWED_MIME_TYPES as readonly string[]).includes(file.type.toLowerCase())
    ) {
      return NextResponse.json(
        { error: "Only JPG, JPEG, PNG, and WebP images are supported." },
        { status: 400, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Strictly verify actual binary magic bytes and image dimensions
    const validation = validateUploadedImageBuffer(buffer);
    if (!validation.ok) {
      return NextResponse.json(
        { error: validation.error },
        { status: validation.status, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    const previousUser = await prisma.user.findUnique({
      where: { id: session.id },
      select: { avatar: true },
    });

    if (!previousUser) {
      return NextResponse.json(
        { error: "User account not found." },
        { status: 404, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    const fileId = crypto.randomUUID();
    const fileName = `${fileId}.${validation.data.ext}`;
    const storageKey = `avatars/${session.id}/${fileName}`;
    const publicProxyUrl = `/api/user/avatar/${session.id}/${fileName}`;

    await uploadPrivateCloudObject(
      storageKey,
      buffer,
      validation.data.mimeType,
      "private, max-age=86400, immutable"
    );

    try {
      await prisma.user.update({
        where: { id: session.id },
        data: { avatar: publicProxyUrl },
      });
    } catch (dbErr) {
      // Roll back the uploaded R2 object so no orphan remains
      await deletePrivateCloudObject(storageKey);
      throw dbErr;
    }

    // Remove the previous R2-uploaded image owned by this user (never external URLs)
    const oldKey = extractOwnedAvatarKey(previousUser.avatar, session.id);
    if (oldKey && oldKey !== storageKey) {
      await deletePrivateCloudObject(oldKey);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Profile photo updated successfully.",
        avatar: publicProxyUrl,
        sizeBytes: buffer.length,
        mimeType: validation.data.mimeType,
        width: validation.data.width,
        height: validation.data.height,
      },
      { headers: PRIVATE_NO_CACHE_HEADERS }
    );
  } catch (err) {
    console.error("POST /api/user/avatar error:", err);
    return NextResponse.json(
      { error: "Failed to upload profile photo. Please try again." },
      { status: 500, headers: PRIVATE_NO_CACHE_HEADERS }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const session = await getCurrentUser(req);
    if (!session) {
      return NextResponse.json(
        { error: "Authentication required." },
        { status: 401, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    const existing = await prisma.user.findUnique({
      where: { id: session.id },
      select: { avatar: true },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "User account not found." },
        { status: 404, headers: PRIVATE_NO_CACHE_HEADERS }
      );
    }

    await prisma.user.update({
      where: { id: session.id },
      data: { avatar: null },
    });

    const oldKey = extractOwnedAvatarKey(existing.avatar, session.id);
    if (oldKey) {
      await deletePrivateCloudObject(oldKey);
    }

    return NextResponse.json(
      {
        success: true,
        message: "Profile photo removed successfully.",
        avatar: null,
      },
      { headers: PRIVATE_NO_CACHE_HEADERS }
    );
  } catch (err) {
    console.error("DELETE /api/user/avatar error:", err);
    return NextResponse.json(
      { error: "Failed to remove profile photo." },
      { status: 500, headers: PRIVATE_NO_CACHE_HEADERS }
    );
  }
}
