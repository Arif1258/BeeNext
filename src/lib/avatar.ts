export const AVATAR_MAX_BYTES = 5 * 1024 * 1024; // 5 MB
export const AVATAR_MAX_DIMENSION = 4096;
export const AVATAR_OUTPUT_SIZE = 400;

export const AVATAR_ALLOWED_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export type AvatarMimeType = (typeof AVATAR_ALLOWED_MIME_TYPES)[number];

export const AVATAR_ACCEPT_ATTR = "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp";

/**
 * Generates 1-2 character uppercase initials from a user's name.
 */
export function getUserInitials(name?: string | null): string {
  if (!name) return "U";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Returns a displayable avatar URL, or null when the user should show initials.
 * Filters out legacy DiceBear placeholder bot URLs while preserving Google photos
 * and BeeNext R2-backed `/api/user/avatar/...` URLs.
 */
export function getDisplayAvatarUrl(avatar?: string | null): string | null {
  if (!avatar || typeof avatar !== "string") return null;
  const trimmed = avatar.trim();
  if (!trimmed) return null;

  // Hide legacy DiceBear bot placeholder avatars in favor of clean initials
  if (trimmed.includes("api.dicebear.com/7.x/bottts")) {
    return null;
  }

  // Allow our authenticated R2 avatar proxy path
  if (/^\/api\/user\/avatar\/[a-zA-Z0-9_-]+\/[a-zA-Z0-9_-]+\.(?:jpg|jpeg|png|webp)$/.test(trimmed)) {
    return trimmed;
  }

  // Allow verified external HTTPS URLs (e.g., Google profile photos)
  if (/^https:\/\//i.test(trimmed)) {
    return trimmed;
  }

  return null;
}

/**
 * Returns true if the avatar URL points to a custom BeeNext R2-uploaded image.
 */
export function isCustomUploadedAvatar(avatar?: string | null): boolean {
  if (!avatar || typeof avatar !== "string") return false;
  return /^\/api\/user\/avatar\/[a-zA-Z0-9_-]+\/[a-zA-Z0-9_-]+\.(?:jpg|jpeg|png|webp)$/.test(
    avatar.trim()
  );
}

/**
 * Extracts the private R2 storage key ONLY if the avatar belongs to the given userId.
 * Returns null for Google URLs, DiceBear URLs, invalid paths, or another user's key.
 */
export function extractOwnedAvatarKey(
  avatar: string | null | undefined,
  ownerUserId: string
): string | null {
  if (!avatar || !ownerUserId) return null;
  const match = avatar
    .trim()
    .match(/^\/api\/user\/avatar\/([a-zA-Z0-9_-]+)\/([a-zA-Z0-9_-]+\.(?:jpg|jpeg|png|webp))$/);
  if (!match) return null;
  const [, urlUserId, fileName] = match;
  if (urlUserId !== ownerUserId) return null;
  return `avatars/${urlUserId}/${fileName}`;
}
