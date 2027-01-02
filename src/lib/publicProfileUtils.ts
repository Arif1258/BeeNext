/**
 * Pure, client-safe utilities for BEENEXT> Share Profile & public profile URLs.
 * Contains zero Node, Prisma, or server-only imports so it can be safely used
 * in both client components and server routes.
 */

export const PUBLIC_SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://beenext.runs-on.dev"
).replace(/\/+$/, "");

export const USERNAME_REGEX = /^[a-z0-9](?:[a-z0-9-]{1,28}[a-z0-9])?$/;

export const RESERVED_USERNAMES = new Set([
  "admin",
  "api",
  "about",
  "auth",
  "certificate",
  "checkout",
  "company-preparation",
  "dashboard",
  "dsa",
  "help",
  "job-alerts",
  "jobs",
  "learn",
  "login",
  "logout",
  "membership",
  "my-orders",
  "notes",
  "null",
  "orders",
  "playground",
  "pricing",
  "privacy",
  "problem",
  "profile",
  "quiz",
  "register",
  "settings",
  "share",
  "signup",
  "sql",
  "support",
  "terms",
  "topics",
  "undefined",
  "user",
  "users",
  "verify",
  "www",
]);

export function slugifyUsernameBase(name?: string | null): string {
  const base = (name || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 22);

  if (base.length >= 3 && !RESERVED_USERNAMES.has(base)) {
    return base;
  }
  return "coder";
}

export function normalizeUsername(raw?: string | null): string {
  return (raw || "").trim().toLowerCase();
}

export function validateUsername(raw: string): {
  valid: boolean;
  normalized?: string;
  error?: string;
} {
  const normalized = normalizeUsername(raw);
  if (!normalized) {
    return { valid: false, error: "Username is required." };
  }
  if (normalized.length < 3 || normalized.length > 30) {
    return { valid: false, error: "Username must be between 3 and 30 characters." };
  }
  if (!USERNAME_REGEX.test(normalized)) {
    return {
      valid: false,
      error: "Use only lowercase letters, numbers, and hyphens (cannot start or end with a hyphen).",
    };
  }
  if (normalized.includes("--")) {
    return { valid: false, error: "Username cannot contain consecutive hyphens." };
  }
  if (RESERVED_USERNAMES.has(normalized)) {
    return { valid: false, error: "This username is reserved. Please choose another." };
  }
  return { valid: true, normalized };
}

export function getPublicProfileUrl(username: string): string {
  return `${PUBLIC_SITE_URL}/u/${encodeURIComponent(username)}`;
}

export function buildShareMessage({
  solved,
  streak,
  learningScore,
  profileUrl,
}: {
  solved: number;
  streak: number;
  learningScore: number;
  profileUrl: string;
}): string {
  return [
    "🚀 Check out my coding journey on BeeNext!",
    "",
    `💻 Problems Solved: ${solved}`,
    `🔥 Coding Streak: ${streak}`,
    `📚 Learning Score: ${learningScore}`,
    "",
    "Learning, coding and growing every day with BeeNext!",
    "",
    `🔗 ${profileUrl}`,
    "",
    "#BeeNext #DSA #CodingJourney",
  ].join("\n");
}
