"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { getDisplayAvatarUrl, getUserInitials } from "@/lib/avatar";
import { buildShareMessage, getPublicProfileUrl } from "@/lib/publicProfileUtils";
import {
  Check,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  Loader2,
  Pencil,
  Share2,
  X,
} from "lucide-react";

interface ShareProfileModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Lightweight inline SVG decorative chip.
 * - Silver Edition (Plus): brushed metallic silver gradient chip.
 * - Standard Edition (Normal): simple matte dark grey chip.
 */
function DecorativeCardChip({ isSilver }: { isSilver: boolean }) {
  const gradId = isSilver ? "bnChipSilverPremium" : "bnChipStandardGrey";
  const lineColor = isSilver ? "#475569" : "#18181B";

  return (
    <svg
      viewBox="0 0 54 40"
      className="h-7 w-9 sm:h-9 sm:w-12 shrink-0 rounded-[5px] sm:rounded-[6px]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          {isSilver ? (
            <>
              <stop offset="0%" stopColor="#F1F5F9" />
              <stop offset="38%" stopColor="#94A3B8" />
              <stop offset="68%" stopColor="#DCE3EC" />
              <stop offset="100%" stopColor="#64748B" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#3F3F46" />
              <stop offset="100%" stopColor="#27272A" />
            </>
          )}
        </linearGradient>
      </defs>
      <rect
        x="0.5"
        y="0.5"
        width="53"
        height="39"
        rx="6"
        fill={`url(#${gradId})`}
        stroke={lineColor}
        strokeOpacity={isSilver ? "0.45" : "0.7"}
      />
      <path
        d="M18 0.5V39.5M36 0.5V39.5M0.5 13.5H18M0.5 26.5H18M36 13.5H53.5M36 26.5H53.5"
        stroke={lineColor}
        strokeWidth="1.05"
        strokeOpacity={isSilver ? "0.5" : "0.65"}
        fill="none"
      />
      <rect
        x="18"
        y="12"
        width="18"
        height="16"
        rx="2.5"
        fill="none"
        stroke={lineColor}
        strokeWidth="1.05"
        strokeOpacity={isSilver ? "0.5" : "0.65"}
      />
    </svg>
  );
}

export default function ShareProfileModal({ open, onClose }: ShareProfileModalProps) {
  const { user, isPlusMember, updateUserLocal } = useAuth();
  const cardRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const [username, setUsername] = useState<string>(user?.username || "");
  const [initializing, setInitializing] = useState(false);
  const [editingUsername, setEditingUsername] = useState(false);
  const [usernameDraft, setUsernameDraft] = useState("");
  const [savingUsername, setSavingUsername] = useState(false);

  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [exportInitialsOnly, setExportInitialsOnly] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [privacyNotice, setPrivacyNotice] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isPublic = Boolean(user?.isProfilePublic);

  // Sync from AuthContext whenever modal opens (zero extra DB queries if username already exists)
  useEffect(() => {
    if (!open || !user) return;
    setErrorMsg(null);
    setShareFeedback(null);
    setPrivacyNotice(false);
    setCopied(false);
    setDownloadSuccess(false);
    setEditingUsername(false);

    if (user.username) {
      setUsername(user.username);
      setUsernameDraft(user.username);
      setInitializing(false);
      return;
    }

    let cancelled = false;
    setInitializing(true);
    fetch("/api/user/profile/share", { method: "POST" })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (cancelled) return;
        if (!ok) {
          setErrorMsg(data.error || "Could not prepare your shareable username.");
          return;
        }
        if (data.username) {
          setUsername(data.username);
          setUsernameDraft(data.username);
          updateUserLocal({
            username: data.username,
            isProfilePublic: Boolean(data.isProfilePublic),
          });
        }
      })
      .catch(() => {
        if (!cancelled) setErrorMsg("Network error while preparing profile link.");
      })
      .finally(() => {
        if (!cancelled) setInitializing(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, user, updateUserLocal]);

  // Escape-to-close, layout-shift-free body scroll lock, and focus management
  useEffect(() => {
    if (!open || !mounted) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusFrame = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [open, mounted, onClose]);

  // Authoritative stats derived straight from already-loaded AuthContext (0 DB queries)
  const stats = useMemo(() => {
    const solved =
      user?.progress?.filter((p) => p.status === "COMPLETED").length ?? 0;
    const totalProblems = user?.totalPublishedProblems || 500;
    const pct =
      totalProblems > 0
        ? Math.min(100, Math.round((solved / totalProblems) * 100))
        : 0;
    return {
      solved,
      totalProblems,
      pct,
      streak: user?.currentStreak ?? 0,
      learningScore: user?.learningScore ?? 0,
    };
  }, [user]);

  const memberSinceYear = useMemo(() => {
    if (!user?.createdAt) return null;
    const d = new Date(user.createdAt);
    return Number.isNaN(d.getTime()) ? null : d.getFullYear();
  }, [user?.createdAt]);

  const effectiveUsername = username || user?.username || "";
  const profileUrl = effectiveUsername ? getPublicProfileUrl(effectiveUsername) : "";
  const shareMessage = useMemo(
    () =>
      buildShareMessage({
        solved: stats.solved,
        streak: stats.streak,
        learningScore: stats.learningScore,
        profileUrl,
      }),
    [stats, profileUrl]
  );

  const avatarUrl = getDisplayAvatarUrl(user?.avatar);
  const initials = getUserInitials(user?.name);
  const showPhoto = Boolean(avatarUrl && !exportInitialsOnly);

  if (!open || !user || !mounted) return null;

  // Plus (Monthly & Yearly & Admin) -> Premium Silver Edition
  // Normal -> Simple Matte Black Standard Edition
  const isSilverEdition = isPlusMember;
  const editionLabel = isSilverEdition ? "SILVER EDITION" : "STANDARD EDITION";
  const membershipLine = isSilverEdition ? "USER: PLUS" : "USER: NORMAL";

  const accentText = isSilverEdition ? "#CBD5E1" : "#A1A1AA";
  const accentMuted = isSilverEdition ? "rgba(203, 213, 225, 0.58)" : "#71717A";
  const borderColor = isSilverEdition
    ? "rgba(203, 213, 225, 0.32)"
    : "rgba(255, 255, 255, 0.12)";
  const dividerColor = isSilverEdition
    ? "rgba(203, 213, 225, 0.16)"
    : "rgba(255, 255, 255, 0.08)";
  const cardBackground = isSilverEdition
    ? "radial-gradient(ellipse 65% 60% at 96% 6%, rgba(226,232,240,0.16) 0%, rgba(226,232,240,0) 64%), radial-gradient(ellipse 52% 48% at 4% 96%, rgba(229,37,50,0.10) 0%, rgba(229,37,50,0) 66%), linear-gradient(135deg, #25282E 0%, #14161A 50%, #1E2127 100%)"
    : "#141416";
  const progressGradient = isSilverEdition
    ? "linear-gradient(90deg, #E52532 0%, #94A3B8 68%, #E2E8F0 100%)"
    : "#E52532";
  const avatarRingStyle = isSilverEdition
    ? { background: "linear-gradient(135deg, #F1F5F9 0%, #64748B 52%, #E52532 100%)" }
    : { background: "rgba(255, 255, 255, 0.14)" };

  const handleSaveUsername = async (e: React.FormEvent) => {
    e.preventDefault();
    if (savingUsername) return;
    setErrorMsg(null);
    setSavingUsername(true);

    try {
      const res = await fetch("/api/user/profile/share", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: usernameDraft }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || "Failed to update username.");
        return;
      }
      setUsername(data.username);
      setUsernameDraft(data.username);
      setEditingUsername(false);
      updateUserLocal({ username: data.username });
      setShareFeedback("Username updated.");
    } catch {
      setErrorMsg("Network error while saving username.");
    } finally {
      setSavingUsername(false);
    }
  };

  const handleCopyLink = async () => {
    if (!profileUrl) return;
    setPrivacyNotice(false);
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      setShareFeedback(
        isPublic
          ? "Profile link copied to clipboard."
          : "Link copied. Enable public visibility in My Profile so others can view it."
      );
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setErrorMsg("Could not copy automatically. Copy the link above manually.");
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current || downloading) return;
    setErrorMsg(null);
    setPrivacyNotice(false);
    setDownloadSuccess(false);
    setDownloading(true);

    const fileSlug = (effectiveUsername || "user")
      .replace(/[^a-z0-9-]/gi, "-")
      .toLowerCase();
    const filename = `beenext-developer-card-${fileSlug}.png`;

    try {
      const { toPng } = await import("html-to-image");
      const exportOpts = {
        cacheBust: true,
        pixelRatio: 3,
        backgroundColor: "transparent",
      };

      let dataUrl: string;
      try {
        dataUrl = await toPng(cardRef.current, exportOpts);
      } catch {
        // Fallback to clean initials if an external avatar blocks CORS canvas export
        setExportInitialsOnly(true);
        await new Promise((r) => setTimeout(r, 80));
        dataUrl = await toPng(cardRef.current, exportOpts);
      }

      const link = document.createElement("a");
      link.download = filename;
      link.href = dataUrl;
      link.click();

      setDownloadSuccess(true);
      setShareFeedback(`Downloaded ${filename}`);
      setTimeout(() => setDownloadSuccess(false), 3000);
    } catch (err) {
      console.error("Developer card export error:", err);
      setErrorMsg("Could not generate PNG image. Please try again.");
    } finally {
      setExportInitialsOnly(false);
      setDownloading(false);
    }
  };

  const handleNativeShare = async () => {
    if (!profileUrl) return;
    setErrorMsg(null);
    setShareFeedback(null);

    if (!isPublic) {
      setPrivacyNotice(true);
      return;
    }

    setPrivacyNotice(false);
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `${user.name} — BEENEXT> Developer Card`,
          text: shareMessage,
          url: profileUrl,
        });
        setShareFeedback("Developer card shared.");
        return;
      } catch (err: any) {
        if (err?.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareMessage);
      setShareFeedback("Share message & link copied to clipboard.");
    } catch {
      setErrorMsg("Sharing is not supported on this browser. Use Copy Link.");
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-profile-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/82 backdrop-blur-sm p-3 sm:p-5 overflow-y-auto overscroll-contain"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-[540px] max-h-[92vh] overflow-y-auto overscroll-contain rounded-2xl border border-white/[0.1] bg-[#141416] shadow-[0_24px_80px_rgba(0,0,0,0.78)] p-4 sm:p-5 space-y-4 my-auto">
        {/* 1. Modal Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-brand-red/30 bg-brand-red/10 text-brand-red">
              <CreditCard className="h-3.5 w-3.5" />
            </span>
            <h2
              id="share-profile-title"
              className="text-sm sm:text-base font-bold text-white tracking-tight truncate"
            >
              Developer Card
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close Developer Card modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-neutral-400 hover:text-white hover:border-white/[0.2] transition-colors shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 2. === EXPORTABLE 1.586:1 DEVELOPER CARD === */}
        <div
          ref={cardRef}
          data-testid="share-achievement-card"
          data-edition={isSilverEdition ? "silver" : "standard"}
          className="relative w-full aspect-[1.586/1] overflow-hidden rounded-[16px] sm:rounded-[18px] p-4 sm:p-6 flex flex-col justify-between select-none"
          style={{
            background: cardBackground,
            border: `1px solid ${borderColor}`,
            boxShadow: isSilverEdition
              ? "inset 0 1px 0 rgba(241,245,249,0.18), 0 18px 40px -16px rgba(0,0,0,0.75)"
              : "none",
          }}
        >
          {/* Premium metallic textures exclusively for Silver Edition (Plus users) */}
          {isSilverEdition && (
            <>
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.35]"
                aria-hidden="true"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(125deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 4px)",
                }}
              />
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px]"
                aria-hidden="true"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(203,213,225,0.08) 0%, rgba(226,232,240,0.75) 38%, #E52532 50%, rgba(226,232,240,0.75) 62%, rgba(203,213,225,0.08) 100%)",
                }}
              />
              <svg
                viewBox="0 0 480 302"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
                aria-hidden="true"
              >
                <circle cx="420" cy="40" r="170" fill="none" stroke="#CBD5E1" strokeWidth="1" />
                <circle cx="420" cy="40" r="220" fill="none" stroke="#CBD5E1" strokeWidth="0.7" />
              </svg>
            </>
          )}

          {/* Top Bar: Brand Left + Edition Right */}
          <div className="relative flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-[6px] sm:rounded-[7px] bg-[#E52532] text-white font-mono text-[10px] sm:text-[11px] font-extrabold tracking-tight shrink-0">
                B&gt;
              </span>
              <span className="text-[14px] sm:text-[17px] font-extrabold tracking-tight text-white leading-none">
                BEE<span className="text-[#E52532]">NEXT&gt;</span>
              </span>
            </div>

            <div className="text-right leading-none shrink-0">
              <div className="text-[8px] sm:text-[9.5px] font-mono font-bold uppercase tracking-[0.22em] text-neutral-300">
                DEVELOPER CARD
              </div>
              <div
                className="text-[7.5px] sm:text-[9px] font-mono font-bold uppercase tracking-[0.2em] mt-1"
                style={{ color: accentText }}
              >
                {editionLabel}
              </div>
            </div>
          </div>

          {/* Middle Band: Decorative Chip + Identity & Membership Info */}
          <div className="relative flex items-center gap-2.5 sm:gap-4 my-auto py-0.5">
            <DecorativeCardChip isSilver={isSilverEdition} />

            <div
              className="relative flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full p-[1.5px] shrink-0"
              style={avatarRingStyle}
            >
              <div className="relative flex h-full w-full items-center justify-center rounded-full bg-[#18181B] overflow-hidden">
                <span className="text-xs sm:text-sm font-mono font-extrabold text-white tracking-tight">
                  {initials}
                </span>
                {showPhoto && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarUrl as string}
                    alt={user.name}
                    crossOrigin="anonymous"
                    referrerPolicy="no-referrer"
                    onError={() => setExportInitialsOnly(true)}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
              </div>
            </div>

            <div className="min-w-0 flex-1 space-y-0.5">
              <h3 className="text-[12.5px] sm:text-[17px] font-extrabold uppercase tracking-[0.07em] text-white leading-tight truncate">
                {user.name}
              </h3>
              <p
                className="text-[9.5px] sm:text-[11px] font-mono tracking-[0.05em] truncate leading-tight"
                style={{ color: accentMuted }}
              >
                @{effectiveUsername || "loading"}
              </p>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0 text-[7px] sm:text-[8.5px] font-mono font-semibold uppercase tracking-[0.14em] leading-tight pt-0.5">
                <span style={{ color: accentText }}>{membershipLine}</span>
                {memberSinceYear && (
                  <span className="text-neutral-400">
                    MEMBER SINCE: {memberSinceYear}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Band: Stats + Sleek Progress + Footer */}
          <div className="relative space-y-2 sm:space-y-2.5">
            <div
              className="grid grid-cols-3 pt-2 sm:pt-2.5"
              style={{ borderTop: `1px solid ${dividerColor}` }}
            >
              <div className="pr-2">
                <div
                  className="text-[6.5px] sm:text-[8px] font-mono font-semibold uppercase tracking-[0.13em]"
                  style={{ color: accentMuted }}
                >
                  Problems Solved
                </div>
                <div className="text-[14px] sm:text-[20px] font-extrabold text-white tabular-nums leading-none mt-1">
                  {stats.solved}
                </div>
              </div>

              <div
                className="px-2 sm:px-3"
                style={{ borderLeft: `1px solid ${dividerColor}` }}
              >
                <div
                  className="text-[6.5px] sm:text-[8px] font-mono font-semibold uppercase tracking-[0.13em]"
                  style={{ color: accentMuted }}
                >
                  Coding Streak
                </div>
                <div className="text-[14px] sm:text-[20px] font-extrabold text-white tabular-nums leading-none mt-1">
                  {stats.streak}
                  <span className="text-[8.5px] sm:text-[10.5px] font-mono font-medium text-neutral-400 ml-1">
                    {stats.streak === 1 ? "DAY" : "DAYS"}
                  </span>
                </div>
              </div>

              <div
                className="pl-2 sm:pl-3"
                style={{ borderLeft: `1px solid ${dividerColor}` }}
              >
                <div
                  className="text-[6.5px] sm:text-[8px] font-mono font-semibold uppercase tracking-[0.13em]"
                  style={{ color: accentMuted }}
                >
                  Learning Score
                </div>
                <div className="text-[14px] sm:text-[20px] font-extrabold text-white tabular-nums leading-none mt-1">
                  {stats.learningScore}
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-[7px] sm:text-[8.5px] font-mono uppercase tracking-[0.14em]">
                <span className="text-neutral-400">DSA Progress</span>
                <span className="tabular-nums text-neutral-200 font-semibold">
                  {stats.solved}/{stats.totalProblems}{" "}
                  <span style={{ color: accentText }} className="ml-1">
                    {stats.pct}%
                  </span>
                </span>
              </div>
              <div className="h-[3px] sm:h-[4px] w-full rounded-full bg-white/[0.1] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${stats.pct}%`,
                    background: progressGradient,
                  }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-0.5 text-[7px] sm:text-[9px] font-mono">
              <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.2em] text-neutral-200">
                <span
                  className="h-1 w-1 sm:h-1.5 sm:w-1.5 rounded-full bg-[#E52532] shrink-0"
                  aria-hidden="true"
                />
                <span>LEARN. CODE. GROW.</span>
              </span>
              <span className="tracking-wide text-neutral-400 truncate">
                beenext.runs-on.dev
              </span>
            </div>
          </div>
        </div>
        {/* === END EXPORTABLE DEVELOPER CARD === */}

        {/* 3. Compact Standalone Profile URL Row */}
        {!editingUsername ? (
          <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0E0E10] px-3 py-2.5">
            <input
              type="text"
              readOnly
              value={initializing ? "Preparing link..." : profileUrl || "Unavailable"}
              aria-label="Public profile URL"
              className="flex-1 bg-transparent text-xs font-mono text-neutral-300 truncate focus:outline-none select-all"
            />
            {effectiveUsername && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setUsernameDraft(effectiveUsername);
                    setEditingUsername(true);
                    setErrorMsg(null);
                  }}
                  title="Edit username"
                  aria-label="Edit username"
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.06] transition-colors shrink-0"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                {isPublic && (
                  <Link
                    href={`/u/${effectiveUsername}`}
                    target="_blank"
                    title="Open public profile"
                    aria-label="Open public profile"
                    className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.06] transition-colors shrink-0"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                )}
              </>
            )}
          </div>
        ) : (
          <form onSubmit={handleSaveUsername} className="flex items-center gap-2">
            <div className="flex items-center flex-1 rounded-xl border border-white/[0.15] bg-[#0E0E10] px-3 py-2 min-w-0">
              <span className="text-xs font-mono text-neutral-500 shrink-0">/u/</span>
              <input
                type="text"
                value={usernameDraft}
                onChange={(e) => setUsernameDraft(e.target.value.toLowerCase())}
                placeholder="your-username"
                maxLength={30}
                className="w-full bg-transparent text-xs font-mono text-white focus:outline-none ml-0.5"
              />
            </div>
            <button
              type="submit"
              disabled={savingUsername}
              className="rounded-xl bg-brand-red hover:bg-brand-redHover px-3.5 py-2 text-xs font-semibold text-white transition-colors disabled:opacity-60"
            >
              {savingUsername ? "..." : "Save"}
            </button>
            <button
              type="button"
              onClick={() => setEditingUsername(false)}
              className="rounded-xl border border-white/[0.1] px-3 py-2 text-xs text-neutral-400 hover:text-white"
            >
              Cancel
            </button>
          </form>
        )}

        {/* Inline Feedback / Privacy Notice */}
        {errorMsg && (
          <div className="rounded-lg border border-brand-red/40 bg-brand-red/10 px-3 py-2 text-xs text-red-200">
            {errorMsg}
          </div>
        )}
        {privacyNotice && !errorMsg && (
          <div className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
            Your profile is currently private. Enable public visibility in{" "}
            <Link
              href="/profile"
              onClick={onClose}
              className="font-semibold text-white underline underline-offset-2 hover:text-brand-redLight"
            >
              My Profile
            </Link>{" "}
            to share your link.
          </div>
        )}
        {shareFeedback && !errorMsg && !privacyNotice && (
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300 flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 shrink-0" />
            <span>{shareFeedback}</span>
          </div>
        )}

        {/* 4. Three Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-0.5">
          <button
            type="button"
            onClick={handleCopyLink}
            disabled={!profileUrl}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#0E0E10] hover:border-white/[0.25] hover:bg-white/[0.04] px-3 text-xs font-semibold text-white transition-colors disabled:opacity-50"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
            ) : (
              <Copy className="h-3.5 w-3.5 shrink-0" />
            )}
            <span>{copied ? "Copied" : "Copy Link"}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadCard}
            disabled={downloading}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#0E0E10] hover:border-white/[0.25] hover:bg-white/[0.04] px-3 text-xs font-semibold text-white transition-colors disabled:opacity-60"
          >
            {downloading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
            ) : downloadSuccess ? (
              <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
            ) : (
              <Download className="h-3.5 w-3.5 shrink-0" />
            )}
            <span>
              {downloading ? "Saving..." : downloadSuccess ? "Downloaded" : "Download Card"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleNativeShare}
            disabled={!profileUrl}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-brand-red hover:bg-brand-redHover px-3 text-xs font-semibold text-white shadow-brand transition-colors disabled:opacity-50"
          >
            <Share2 className="h-3.5 w-3.5 shrink-0" />
            <span>Share Profile</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
