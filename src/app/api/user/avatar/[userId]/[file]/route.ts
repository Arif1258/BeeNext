import { NextResponse } from "next/server";
import { getTokenSession } from "@/lib/auth";
import { getPrivateCloudObject } from "@/lib/cloudStorage";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

const USER_ID_RE = /^[a-zA-Z0-9_-]{4,64}$/;
const FILE_RE = /^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/;

const CONTENT_TYPE_BY_EXT: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export async function GET(
  req: Request,
  { params }: { params: { userId: string; file: string } }
) {
  try {
    const { userId, file } = params;
    if (!USER_ID_RE.test(userId) || !FILE_RE.test(file)) {
      return NextResponse.json({ error: "Invalid avatar path." }, { status: 400 });
    }

    const session = getTokenSession(req);
    const isOwnerOrAdmin = Boolean(session && (session.id === userId || session.role === "ADMIN"));
    let isPublicCurrentAvatar = false;

    if (!isOwnerOrAdmin) {
      // Allow anonymous viewing ONLY for the active avatar of a user who explicitly enabled public profile visibility
      const owner = await prisma.user.findUnique({
        where: { id: userId },
        select: { isProfilePublic: true, avatar: true },
      });
      const requestedPath = `/api/user/avatar/${userId}/${file}`;
      if (!owner || !owner.isProfilePublic || owner.avatar !== requestedPath) {
        return NextResponse.json(
          { error: session ? "Forbidden." : "Authentication required." },
          { status: session ? 403 : 401 }
        );
      }
      isPublicCurrentAvatar = true;
    }

    const storageKey = `avatars/${userId}/${file}`;
    const obj = await getPrivateCloudObject(storageKey);
    if (!obj) {
      return NextResponse.json({ error: "Profile photo not found." }, { status: 404 });
    }

    const ext = file.split(".").pop()?.toLowerCase() || "webp";
    const headers: Record<string, string> = {
      "Content-Type": CONTENT_TYPE_BY_EXT[ext] || obj.contentType || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": isPublicCurrentAvatar
        ? "public, max-age=300, s-maxage=300"
        : "private, max-age=86400, immutable",
    };
    if (obj.contentLength !== undefined) {
      headers["Content-Length"] = String(obj.contentLength);
    }

    return new NextResponse(obj.stream as BodyInit, {
      status: 200,
      headers,
    });
  } catch (err) {
    console.error("GET /api/user/avatar/[userId]/[file] error:", err);
    return NextResponse.json({ error: "Failed to fetch profile photo." }, { status: 500 });
  }
}
