"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { formatDate } from "@/lib/utils";
import {
  AVATAR_ACCEPT_ATTR,
  AVATAR_ALLOWED_MIME_TYPES,
  AVATAR_MAX_BYTES,
  getDisplayAvatarUrl,
} from "@/lib/avatar";
import UserAvatar from "@/components/UserAvatar";
import AvatarCropModal from "@/components/AvatarCropModal";
import {
  User as UserIcon,
  Mail,
  Calendar,
  Shield,
  LogOut,
  KeyRound,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  Camera,
  Trash2,
  Pencil,
  Save,
  X,
  Lock,
  Code2,
  Flame,
  Trophy,
  BookOpen,
  Award,
  ArrowRight,
  ExternalLink,
  CreditCard,
  Clock,
  Receipt,
  Download,
  Globe,
} from "lucide-react";

interface ProfilePayload {
  profile: {
    id: string;
    name: string;
    email: string;
    username?: string | null;
    isProfilePublic?: boolean;
    role: "USER" | "ADMIN";
    avatar: string | null;
    hasCustomAvatar: boolean;
    hasGoogleConnected: boolean;
    createdAt: string;
  };
  progress: {
    totalProblems: number;
    totalSolved: number;
    easySolved: number;
    easyTotal: number;
    mediumSolved: number;
    mediumTotal: number;
    hardSolved: number;
    hardTotal: number;
    completionPercentage: number;
    currentStreak: number;
    longestStreak: number;
    isDailyChallengeCompletedToday: boolean;
    learningScore: number;
  };
  membership: {
    tier: "NORMAL" | "PLUS";
    currentPlan: "NORMAL" | "MONTHLY" | "YEARLY" | "LIFETIME_PLUS" | null;
    membershipPlan: string | null;
    isActivePlus: boolean;
    isLifetimePlus: boolean;
    startedAt: string | null;
    expiresAt: string | null;
    daysRemaining: number | null;
  };
  certificate: {
    status: "CLAIMED" | "ELIGIBLE" | "IN_PROGRESS";
    isEligible: boolean;
    is85Completed: boolean;
    hasActivePlus: boolean;
    requiredPercentage: number;
    requiredProblems: number;
    remainingProblems: number;
    completionPercentage: number;
    claimedAt: string | null;
    orderNumber: string | null;
  };
}

function formatPlanLabel(plan: string | null | undefined): string {
  if (plan === "LIFETIME_PLUS") return "Lifetime Plus";
  if (plan === "YEARLY") return "Yearly Plan";
  if (plan === "MONTHLY") return "Monthly Plan";
  return "Normal (Free)";
}

export default function ProfilePage() {
  const { user, loading: authLoading, logout, refreshUser, updateUserLocal } = useAuth();

  const [data, setData] = useState<ProfilePayload | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileFetchError, setProfileFetchError] = useState<string | null>(null);

  // Toast / status banner
  const [statusNotice, setStatusNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const noticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Avatar state
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [cropFile, setCropFile] = useState<File | null>(null);
  const [removingAvatar, setRemovingAvatar] = useState(false);
  const [visibilityLoading, setVisibilityLoading] = useState(false);

  const handleTogglePublicProfile = async () => {
    if (!data || visibilityLoading) return;
    setVisibilityLoading(true);
    const nextValue = !Boolean(data.profile.isProfilePublic);
    try {
      const res = await fetch("/api/user/profile/share", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isProfilePublic: nextValue }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload.error || "Failed to update profile visibility.");
      }
      setData((prev) =>
        prev
          ? {
              ...prev,
              profile: {
                ...prev.profile,
                username: payload.username ?? prev.profile.username,
                isProfilePublic: Boolean(payload.isProfilePublic),
              },
            }
          : prev
      );
      updateUserLocal({
        username: payload.username ?? data.profile.username,
        isProfilePublic: Boolean(payload.isProfilePublic),
      });
      showNotice(
        "success",
        payload.isProfilePublic
          ? "Public profile enabled. Your email address remains private."
          : "Public profile disabled. Your profile is now private."
      );
    } catch (err: any) {
      showNotice("error", err?.message || "Failed to update profile visibility.");
    } finally {
      setVisibilityLoading(false);
    }
  };

  // Personal info edit state
  const personalSectionRef = useRef<HTMLElement | null>(null);
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState("");
  const [savingName, setSavingName] = useState(false);
  const [nameError, setNameError] = useState<string | null>(null);

  // Password change state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const showNotice = useCallback((type: "success" | "error", text: string) => {
    setStatusNotice({ type, text });
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = setTimeout(() => {
      setStatusNotice(null);
      noticeTimerRef.current = null;
    }, 4500);
  }, []);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    };
  }, []);

  const fetchProfile = useCallback(async () => {
    setProfileLoading(true);
    setProfileFetchError(null);
    try {
      const res = await fetch("/api/user/profile", { cache: "no-store" });
      if (res.status === 401) {
        setData(null);
        return;
      }
      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload.error || "Failed to load profile.");
      }
      setData(payload);
      setNameDraft(payload.profile.name);
      setVisibilityLoading(false);
    } catch (err: any) {
      console.error("Failed to fetch profile:", err);
      setProfileFetchError(err?.message || "Unable to load profile details.");
    } finally {
      setProfileLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setData(null);
      setProfileLoading(false);
      return;
    }
    void fetchProfile();
  }, [authLoading, user?.id, fetchProfile]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleOpenFilePicker = () => {
    if (removingAvatar) return;
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      fileInputRef.current.click();
    }
  };

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!(AVATAR_ALLOWED_MIME_TYPES as readonly string[]).includes(file.type.toLowerCase())) {
      showNotice("error", "Please select a JPG, JPEG, PNG, or WebP image.");
      return;
    }

    if (file.size > AVATAR_MAX_BYTES) {
      showNotice("error", "Image size must not exceed 5 MB.");
      return;
    }

    setCropFile(file);
  };

  const handleAvatarUploaded = (avatarUrl: string) => {
    setCropFile(null);
    setData((prev) =>
      prev
        ? {
            ...prev,
            profile: {
              ...prev.profile,
              avatar: avatarUrl,
              hasCustomAvatar: true,
            },
          }
        : prev
    );
    updateUserLocal({ avatar: avatarUrl });
    void refreshUser();
    showNotice("success", "Profile photo updated successfully.");
  };

  const handleRemoveAvatar = async () => {
    if (removingAvatar) return;
    setRemovingAvatar(true);
    try {
      const res = await fetch("/api/user/avatar", { method: "DELETE" });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload.error || "Failed to remove profile photo.");
      }
      setData((prev) =>
        prev
          ? {
              ...prev,
              profile: {
                ...prev.profile,
                avatar: null,
                hasCustomAvatar: false,
              },
            }
          : prev
      );
      updateUserLocal({ avatar: null });
      void refreshUser();
      showNotice("success", "Profile photo removed.");
    } catch (err: any) {
      showNotice("error", err?.message || "Could not remove profile photo.");
    } finally {
      setRemovingAvatar(false);
    }
  };

  const handleEditProfileClick = () => {
    if (data?.profile.name) setNameDraft(data.profile.name);
    setNameError(null);
    setIsEditingName(true);
    personalSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    if (savingName) return;
    setNameError(null);

    const trimmed = nameDraft.trim();
    if (trimmed.length < 2) {
      setNameError("Full name must be at least 2 characters long.");
      return;
    }
    if (trimmed.length > 80) {
      setNameError("Full name must not exceed 80 characters.");
      return;
    }

    setSavingName(true);
    try {
      const res = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload.error || "Failed to update profile.");
      }
      const updatedName = payload.user?.name || trimmed;
      setData((prev) =>
        prev ? { ...prev, profile: { ...prev.profile, name: updatedName } } : prev
      );
      updateUserLocal({ name: updatedName });
      void refreshUser();
      setIsEditingName(false);
      showNotice("success", "Personal information updated successfully.");
    } catch (err: any) {
      setNameError(err?.message || "Could not save changes.");
    } finally {
      setSavingName(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMessage(null);
    setPasswordError(null);

    if (newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters long.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    setPasswordLoading(true);
    try {
      const res = await fetch("/api/user/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const payload = await res.json();
      if (!res.ok) {
        throw new Error(payload.error || "Failed to update password.");
      }
      setPasswordMessage("Password updated successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      setPasswordError(err?.message || "Could not update password.");
    } finally {
      setPasswordLoading(false);
    }
  };

  if (authLoading || (user && profileLoading && !data)) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 border-2 border-brand-red border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-mono text-neutral-400">Loading profile...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center text-white p-4">
        <div className="max-w-md w-full rounded-2xl bg-brand-card border border-brand-border p-8 text-center space-y-4">
          <UserIcon className="h-12 w-12 text-brand-red mx-auto" />
          <h2 className="text-2xl font-bold">Please Log In</h2>
          <p className="text-xs sm:text-sm text-brand-muted">
            Sign in to view your profile, progress, membership, and account settings.
          </p>
          <div className="pt-2">
            <Link
              href="/login?redirect=/profile"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs font-mono font-bold shadow-brand transition-colors"
            >
              <span>Sign In</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const profile = data?.profile ?? {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: getDisplayAvatarUrl(user.avatar),
    hasCustomAvatar: false,
    hasGoogleConnected: false,
    createdAt: user.createdAt || new Date().toISOString(),
  };

  const progress = data?.progress;
  const membership = data?.membership;
  const certificate = data?.certificate;
  const hasVisiblePhoto = Boolean(getDisplayAvatarUrl(profile.avatar));

  const isPlusActive = membership ? membership.isActivePlus : user.role === "ADMIN" || user.membershipType === "PLUS";
  const isLifetimePlus = membership ? membership.isLifetimePlus : user.role === "ADMIN";

  const progressCards = progress
    ? [
        {
          label: "Total Solved",
          value: `${progress.totalSolved}`,
          sub: `of ${progress.totalProblems}`,
          icon: Code2,
          accent: "text-brand-red bg-brand-red/10 border-brand-red/25",
        },
        {
          label: "Easy Solved",
          value: `${progress.easySolved}`,
          sub: `of ${progress.easyTotal}`,
          icon: CheckCircle2,
          accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/25",
        },
        {
          label: "Medium Solved",
          value: `${progress.mediumSolved}`,
          sub: `of ${progress.mediumTotal}`,
          icon: CheckCircle2,
          accent: "text-amber-400 bg-amber-500/10 border-amber-500/25",
        },
        {
          label: "Hard Solved",
          value: `${progress.hardSolved}`,
          sub: `of ${progress.hardTotal}`,
          icon: CheckCircle2,
          accent: "text-red-400 bg-red-500/10 border-red-500/25",
        },
        {
          label: "DSA Completion",
          value: `${progress.completionPercentage}%`,
          sub: "overall progress",
          icon: Trophy,
          accent: "text-brand-red bg-brand-red/10 border-brand-red/25",
        },
        {
          label: "Current Streak",
          value: `${progress.currentStreak}`,
          sub: progress.currentStreak === 1 ? "day" : "days",
          icon: Flame,
          accent: "text-orange-400 bg-orange-500/10 border-orange-500/25",
        },
        {
          label: "Longest Streak",
          value: `${progress.longestStreak}`,
          sub: progress.longestStreak === 1 ? "day" : "days",
          icon: Flame,
          accent: "text-brand-red bg-brand-red/10 border-brand-red/25",
        },
        {
          label: "Learning Score",
          value: `${progress.learningScore}`,
          sub: "Daily Learning",
          icon: BookOpen,
          accent: "text-sky-400 bg-sky-500/10 border-sky-500/25",
        },
      ]
    : [];

  return (
    <div className="min-h-screen bg-brand-black text-white py-6 sm:py-10 px-4 sm:px-6 lg:px-8 selection:bg-brand-red selection:text-white">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Hidden file input for avatar upload */}
        <input
          ref={fileInputRef}
          type="file"
          accept={AVATAR_ACCEPT_ATTR}
          onChange={handleFileSelected}
          className="hidden"
          aria-hidden="true"
          data-testid="avatar-file-input"
        />

        {/* Global Notification Toast / Banner */}
        {statusNotice && (
          <div
            role="status"
            aria-live="polite"
            data-testid="profile-status-notice"
            className={`fixed bottom-5 left-4 right-4 sm:left-auto sm:right-5 z-[60] flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs sm:text-sm font-medium shadow-2xl backdrop-blur-md ${
              statusNotice.type === "success"
                ? "border-emerald-500/40 bg-neutral-950/95 text-emerald-300"
                : "border-brand-red/50 bg-neutral-950/95 text-red-200"
            }`}
          >
            {statusNotice.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 text-brand-red shrink-0" />
            )}
            <span>{statusNotice.text}</span>
            <button
              type="button"
              onClick={() => setStatusNotice(null)}
              aria-label="Dismiss notification"
              className="ml-1 text-neutral-400 hover:text-white transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Fetch Error Alert */}
        {profileFetchError && (
          <div className="rounded-xl border border-brand-red/40 bg-brand-red/10 px-4 py-3 text-xs sm:text-sm text-red-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-brand-red shrink-0" />
              <span>{profileFetchError}</span>
            </div>
            <button
              type="button"
              onClick={() => void fetchProfile()}
              className="text-xs font-mono font-semibold text-white underline shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        {/* ===================================================== */}
        {/* 1. PROFILE HEADER                                     */}
        {/* ===================================================== */}
        <section className="rounded-2xl border border-brand-border bg-brand-card p-5 sm:p-7 shadow-card">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 min-w-0">
              {/* Circular Avatar with Quick Camera Edit Button */}
              <div className="relative w-fit shrink-0">
                <UserAvatar
                  name={profile.name}
                  avatar={profile.avatar}
                  className={`h-20 w-20 sm:h-24 sm:w-24 border-2 ${
                    isPlusActive
                      ? "border-brand-red/70 bg-brand-red/15 text-brand-red"
                      : "border-brand-border bg-brand-black text-white"
                  }`}
                  textClassName="text-2xl sm:text-3xl font-mono font-bold"
                />
                <button
                  type="button"
                  onClick={handleOpenFilePicker}
                  disabled={removingAvatar}
                  data-testid="avatar-camera-btn"
                  title="Upload or change profile photo"
                  aria-label="Upload or change profile photo"
                  className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-brand-card bg-brand-red hover:bg-brand-redHover text-white shadow-brand transition-colors disabled:opacity-50"
                >
                  <Camera className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight break-words">
                    {profile.name}
                  </h1>
                  {profile.role === "ADMIN" && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase bg-brand-black border border-brand-border text-neutral-200">
                      <Shield className="h-3 w-3 text-brand-red" />
                      <span>Admin</span>
                    </span>
                  )}
                  {isPlusActive ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase bg-brand-red/15 text-brand-redLight border border-brand-red/40">
                      <Sparkles className="h-3 w-3 text-brand-red" />
                      <span>{isLifetimePlus ? "Lifetime Plus" : "Plus"}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium uppercase bg-neutral-900 text-neutral-300 border border-neutral-700">
                      Normal
                    </span>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-1.5 sm:gap-x-4 text-xs font-mono text-neutral-400">
                  <span className="inline-flex items-center gap-1.5 min-w-0">
                    <Mail className="h-3.5 w-3.5 text-brand-red shrink-0" />
                    <span className="truncate">{profile.email}</span>
                  </span>
                  {profile.createdAt && (
                    <span className="inline-flex items-center gap-1.5 shrink-0">
                      <Calendar className="h-3.5 w-3.5 text-brand-red shrink-0" />
                      <span>Member since {formatDate(profile.createdAt)}</span>
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-mono">
                  <button
                    type="button"
                    onClick={handleOpenFilePicker}
                    className="text-neutral-300 hover:text-white underline underline-offset-2 transition-colors"
                  >
                    {hasVisiblePhoto ? "Change photo" : "Upload photo"}
                  </button>
                  {hasVisiblePhoto && (
                    <>
                      <span className="text-neutral-600">&bull;</span>
                      <button
                        type="button"
                        onClick={handleRemoveAvatar}
                        disabled={removingAvatar}
                        data-testid="remove-avatar-btn"
                        className="inline-flex items-center gap-1 text-red-400 hover:text-red-300 transition-colors disabled:opacity-50"
                      >
                        {removingAvatar ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          <Trash2 className="h-3 w-3" />
                        )}
                        <span>Remove photo</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Right Header Actions */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleEditProfileClick}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-brand-border bg-brand-black hover:border-brand-borderHover hover:bg-brand-cardHover text-xs font-mono font-semibold text-white transition-colors"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit Profile</span>
              </button>
              {profile.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-brand-red/50 bg-brand-red/10 hover:bg-brand-red/20 text-brand-redLight text-xs font-mono font-semibold transition-colors"
                >
                  <Shield className="h-3.5 w-3.5" />
                  <span>Admin Panel</span>
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* ===================================================== */}
        {/* 2. CODING PROGRESS                                    */}
        {/* ===================================================== */}
        <section className="rounded-2xl border border-brand-border bg-brand-card p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3.5">
            <div className="flex items-center gap-2.5">
              <Code2 className="h-5 w-5 text-brand-red shrink-0" />
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Coding Progress
              </h2>
            </div>
            <Link
              href="/topics"
              className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-brand-redLight hover:text-brand-red transition-colors"
            >
              <span>Open DSA Sheet</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {progress ? (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {progressCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.label}
                      className="rounded-xl border border-brand-border bg-brand-black/60 p-3.5 sm:p-4 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[11px] font-mono text-neutral-400 leading-tight">
                          {card.label}
                        </span>
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${card.accent}`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-xl sm:text-2xl font-extrabold font-mono tabular-nums text-white leading-none">
                          {card.value}
                        </span>
                        <span className="text-[11px] font-mono text-neutral-500">
                          {card.sub}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Overall DSA Sheet Progress Bar */}
              <div className="rounded-xl border border-brand-border bg-brand-black/50 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-neutral-200 font-semibold">
                    DSA Sheet Completion
                  </span>
                  <span className="text-neutral-400">
                    <strong className="text-white">{progress.totalSolved}</strong> /{" "}
                    {progress.totalProblems} solved ({progress.completionPercentage}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-neutral-800">
                  <div
                    className="h-full rounded-full bg-brand-red transition-all duration-300"
                    style={{ width: `${Math.min(100, progress.completionPercentage)}%` }}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-[11px] font-mono">
                  <div className="space-y-1">
                    <div className="flex justify-between text-neutral-400">
                      <span>Easy</span>
                      <span className="text-emerald-400">
                        {progress.easySolved}/{progress.easyTotal}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-neutral-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{
                          width: `${
                            progress.easyTotal > 0
                              ? Math.min(100, (progress.easySolved / progress.easyTotal) * 100)
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-neutral-400">
                      <span>Medium</span>
                      <span className="text-amber-400">
                        {progress.mediumSolved}/{progress.mediumTotal}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-neutral-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-amber-500"
                        style={{
                          width: `${
                            progress.mediumTotal > 0
                              ? Math.min(100, (progress.mediumSolved / progress.mediumTotal) * 100)
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-neutral-400">
                      <span>Hard</span>
                      <span className="text-red-400">
                        {progress.hardSolved}/{progress.hardTotal}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-neutral-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-red-500"
                        style={{
                          width: `${
                            progress.hardTotal > 0
                              ? Math.min(100, (progress.hardSolved / progress.hardTotal) * 100)
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="py-6 text-center text-xs font-mono text-neutral-400">
              Progress data is temporarily unavailable.
            </div>
          )}
        </section>

        {/* ===================================================== */}
        {/* 3. MEMBERSHIP & 4. CERTIFICATE (SIDE-BY-SIDE)         */}
        {/* ===================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Membership Information */}
          <section className="rounded-2xl border border-brand-border bg-brand-card p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <CreditCard className="h-5 w-5 text-brand-red shrink-0" />
                  <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                    Membership Information
                  </h2>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase border ${
                    isPlusActive
                      ? "bg-brand-red/15 text-brand-redLight border-brand-red/40"
                      : "bg-neutral-900 text-neutral-300 border-neutral-700"
                  }`}
                >
                  {isPlusActive ? "Plus" : "Normal"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="rounded-xl border border-brand-border bg-brand-black/60 p-3 space-y-1">
                  <span className="text-[10.5px] uppercase tracking-wider text-neutral-500 block">
                    Current Plan
                  </span>
                  <span className="text-white font-semibold block truncate">
                    {formatPlanLabel(membership?.currentPlan)}
                  </span>
                </div>

                <div className="rounded-xl border border-brand-border bg-brand-black/60 p-3 space-y-1">
                  <span className="text-[10.5px] uppercase tracking-wider text-neutral-500 block">
                    Remaining
                  </span>
                  <span className="text-white font-semibold flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-brand-red shrink-0" />
                    <span>
                      {isLifetimePlus
                        ? "Lifetime"
                        : membership?.daysRemaining !== null && membership?.daysRemaining !== undefined
                          ? `${membership.daysRemaining} ${membership.daysRemaining === 1 ? "day" : "days"}`
                          : "—"}
                    </span>
                  </span>
                </div>

                <div className="rounded-xl border border-brand-border bg-brand-black/60 p-3 space-y-1">
                  <span className="text-[10.5px] uppercase tracking-wider text-neutral-500 block">
                    Activated On
                  </span>
                  <span className="text-neutral-200 font-medium block">
                    {membership?.startedAt ? formatDate(membership.startedAt) : "—"}
                  </span>
                </div>

                <div className="rounded-xl border border-brand-border bg-brand-black/60 p-3 space-y-1">
                  <span className="text-[10.5px] uppercase tracking-wider text-neutral-500 block">
                    Expires On
                  </span>
                  <span className="text-neutral-200 font-medium block">
                    {isLifetimePlus
                      ? "Never"
                      : membership?.expiresAt
                        ? formatDate(membership.expiresAt)
                        : "—"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/[0.06]">
              <Link
                href="/orders"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white transition-colors"
              >
                <Receipt className="h-3.5 w-3.5 text-brand-red" />
                <span>View Order History</span>
              </Link>
              {!isLifetimePlus && (
                <Link
                  href="/membership"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs font-mono font-bold shadow-brand transition-colors"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{isPlusActive ? "Renew Membership" : "Upgrade to Plus"}</span>
                </Link>
              )}
            </div>
          </section>

          {/* Certificate Status */}
          <section className="rounded-2xl border border-brand-border bg-brand-card p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <Award className="h-5 w-5 text-brand-red shrink-0" />
                  <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                    Certificate Status
                  </h2>
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase border ${
                    certificate?.status === "CLAIMED" || certificate?.status === "ELIGIBLE"
                      ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/35"
                      : "bg-neutral-900 text-neutral-300 border-neutral-700"
                  }`}
                >
                  {certificate?.status === "CLAIMED"
                    ? "Issued"
                    : certificate?.status === "ELIGIBLE"
                      ? "Eligible"
                      : "In Progress"}
                </span>
              </div>

              {certificate ? (
                <div className="space-y-3.5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-neutral-400">
                        Progress toward {certificate.requiredPercentage}% requirement
                      </span>
                      <span className="text-white font-semibold">
                        {certificate.completionPercentage}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-neutral-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          certificate.is85Completed ? "bg-emerald-500" : "bg-brand-red"
                        }`}
                        style={{
                          width: `${Math.min(
                            100,
                            (certificate.completionPercentage / certificate.requiredPercentage) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                    <div className="rounded-xl border border-brand-border bg-brand-black/60 p-3 space-y-1">
                      <span className="text-[10.5px] uppercase tracking-wider text-neutral-500 block">
                        Remaining Problems
                      </span>
                      <span className="text-white font-semibold block">
                        {certificate.remainingProblems === 0
                          ? "Requirement met"
                          : `${certificate.remainingProblems} to go`}
                      </span>
                    </div>
                    <div className="rounded-xl border border-brand-border bg-brand-black/60 p-3 space-y-1">
                      <span className="text-[10.5px] uppercase tracking-wider text-neutral-500 block">
                        Plus Requirement
                      </span>
                      <span
                        className={`font-semibold block ${
                          certificate.hasActivePlus ? "text-emerald-400" : "text-neutral-300"
                        }`}
                      >
                        {certificate.hasActivePlus ? "Active" : "Required"}
                      </span>
                    </div>
                  </div>

                  {certificate.orderNumber && (
                    <p className="text-[11px] font-mono text-neutral-400">
                      Credential ID: <strong className="text-white">#{certificate.orderNumber}</strong>
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-xs font-mono text-neutral-400">
                  Certificate status is temporarily unavailable.
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-white/[0.06]">
              <Link
                href="/certificate"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-brand-redLight hover:text-brand-red transition-colors"
              >
                <span>View Certificate Page</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
              {certificate?.status === "CLAIMED" ? (
                <a
                  href="/api/certificate/download"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-bold transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>
              ) : certificate?.isEligible ? (
                <Link
                  href="/certificate"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs font-mono font-bold shadow-brand transition-colors"
                >
                  <Award className="h-3.5 w-3.5" />
                  <span>Claim Certificate</span>
                </Link>
              ) : null}
            </div>
          </section>
        </div>

        {/* ===================================================== */}
        {/* 5. PERSONAL INFORMATION                               */}
        {/* ===================================================== */}
        <section
          ref={personalSectionRef}
          className="rounded-2xl border border-brand-border bg-brand-card p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3.5">
            <div className="flex items-center gap-2.5">
              <UserIcon className="h-5 w-5 text-brand-red shrink-0" />
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Personal Information
              </h2>
            </div>
            {!isEditingName && (
              <button
                type="button"
                onClick={() => {
                  setNameDraft(profile.name);
                  setNameError(null);
                  setIsEditingName(true);
                }}
                data-testid="edit-personal-info-btn"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-brand-border bg-brand-black hover:border-brand-borderHover text-xs font-mono font-semibold text-neutral-200 hover:text-white transition-colors"
              >
                <Pencil className="h-3 w-3" />
                <span>Edit</span>
              </button>
            )}
          </div>

          <form onSubmit={handleSaveName} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="space-y-1.5">
                <label htmlFor="profile-full-name" className="block text-neutral-400">
                  Full Name
                </label>
                {isEditingName ? (
                  <input
                    id="profile-full-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    data-testid="profile-name-input"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-brand-black border border-brand-border text-white text-sm font-sans focus:outline-none focus:border-brand-red"
                    placeholder="Enter your full name"
                  />
                ) : (
                  <div className="px-3.5 py-2.5 rounded-xl bg-brand-black/60 border border-brand-border text-sm font-sans text-white">
                    {profile.name}
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="flex items-center gap-1.5 text-neutral-400">
                  <span>Email Address</span>
                  <Lock className="h-3 w-3 text-neutral-500" />
                </label>
                <div className="px-3.5 py-2.5 rounded-xl bg-brand-black/60 border border-brand-border text-sm font-sans text-neutral-300 truncate">
                  {profile.email}
                </div>
                <p className="text-[11px] text-neutral-500 font-sans">
                  Email cannot be modified to preserve account security and linked sign-in methods.
                </p>
              </div>
            </div>

            {nameError && (
              <div
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-brand-red/40 bg-brand-red/10 p-3 text-xs text-red-200"
              >
                <AlertCircle className="h-4 w-4 text-brand-red shrink-0" />
                <span>{nameError}</span>
              </div>
            )}

            {isEditingName && (
              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditingName(false);
                    setNameDraft(profile.name);
                    setNameError(null);
                  }}
                  disabled={savingName}
                  className="px-4 py-2 rounded-xl border border-brand-border bg-brand-black text-xs font-mono text-neutral-300 hover:text-white transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingName}
                  data-testid="save-personal-info-btn"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs font-mono font-bold shadow-brand transition-colors disabled:opacity-60"
                >
                  {savingName ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-3.5 w-3.5" />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </form>

          {/* Compact Photo Note */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.06] text-xs">
            <div className="text-neutral-400">
              Profile photo supports JPG, JPEG, PNG, and WebP up to 5 MB. Images are cropped and
              compressed before saving.
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleOpenFilePicker}
                disabled={removingAvatar}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-brand-border bg-brand-black hover:border-brand-red/60 text-xs font-mono text-white transition-colors disabled:opacity-50"
              >
                <Camera className="h-3.5 w-3.5 text-brand-red" />
                <span>{hasVisiblePhoto ? "Change Photo" : "Upload Photo"}</span>
              </button>
              {hasVisiblePhoto && (
                <button
                  type="button"
                  onClick={handleRemoveAvatar}
                  disabled={removingAvatar}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-xs font-mono text-red-400 transition-colors disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* ===================================================== */}
        {/* 6. ACCOUNT SETTINGS                                   */}
        {/* ===================================================== */}
        <section className="rounded-2xl border border-brand-border bg-brand-card p-5 sm:p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3.5">
            <div className="flex items-center gap-2.5">
              <KeyRound className="h-5 w-5 text-brand-red shrink-0" />
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Account Settings
              </h2>
            </div>
            <span className="text-xs font-mono text-neutral-500">
              Security &amp; Sign-In Methods
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Change Password */}
            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-white">Change Password</h3>
                {profile.hasGoogleConnected && (
                  <p className="text-xs text-neutral-400">
                    Google sign-in is connected to this account. If you signed up with Google, you
                    do not need a password to sign in.
                  </p>
                )}
              </div>

              {passwordMessage && (
                <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800 text-xs font-mono text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>{passwordMessage}</span>
                </div>
              )}

              {passwordError && (
                <div className="p-3 rounded-xl bg-brand-redMuted border border-brand-red text-xs font-mono text-white flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-brand-red shrink-0" />
                  <span>{passwordError}</span>
                </div>
              )}

              <form onSubmit={handlePasswordChange} className="space-y-3.5 text-xs font-mono">
                <div>
                  <label htmlFor="current-password" className="block text-neutral-400 mb-1">
                    Current Password
                  </label>
                  <input
                    id="current-password"
                    type="password"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-brand-black border border-brand-border text-white focus:outline-none focus:border-brand-red"
                    placeholder="Enter current password"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="new-password" className="block text-neutral-400 mb-1">
                      New Password (min 6 chars)
                    </label>
                    <input
                      id="new-password"
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-brand-black border border-brand-border text-white focus:outline-none focus:border-brand-red"
                      placeholder="Enter new password"
                    />
                  </div>
                  <div>
                    <label htmlFor="confirm-password" className="block text-neutral-400 mb-1">
                      Confirm New Password
                    </label>
                    <input
                      id="confirm-password"
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-brand-black border border-brand-border text-white focus:outline-none focus:border-brand-red"
                      placeholder="Repeat new password"
                    />
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={passwordLoading}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs font-mono font-bold shadow-brand transition-colors disabled:opacity-50"
                  >
                    {passwordLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Updating...</span>
                      </>
                    ) : (
                      <span>Update Password</span>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Connected Authentication Methods & Session */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl border border-brand-border bg-brand-black/60 p-4 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                        profile.isProfilePublic
                          ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-400"
                          : "border-neutral-700 bg-neutral-900 text-neutral-400"
                      }`}
                    >
                      {profile.isProfilePublic ? (
                        <Globe className="h-3.5 w-3.5" />
                      ) : (
                        <Lock className="h-3.5 w-3.5" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-white leading-tight">
                        Public Profile Privacy
                      </h3>
                      <p className="text-xs text-neutral-400 mt-0.5">
                        {profile.isProfilePublic
                          ? "Anyone with your profile link can view your stats. Email is never exposed."
                          : "Private by default. Enable to share your public developer profile link."}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={Boolean(profile.isProfilePublic)}
                    aria-label="Toggle public profile visibility"
                    disabled={visibilityLoading}
                    onClick={handleTogglePublicProfile}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors focus:outline-none disabled:opacity-50 ${
                      profile.isProfilePublic
                        ? "border-emerald-500/60 bg-emerald-600"
                        : "border-white/[0.15] bg-neutral-800"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                        profile.isProfilePublic ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                {profile.isProfilePublic && profile.username && (
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06] text-xs font-mono">
                    <span className="text-neutral-400 truncate">/u/{profile.username}</span>
                    <Link
                      href={`/u/${profile.username}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 text-brand-redLight hover:text-brand-red shrink-0 transition-colors"
                    >
                      <span>View</span>
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-brand-border bg-brand-black/60 p-4 space-y-3">
                <h3 className="text-sm font-bold text-white">Connected Sign-In Methods</h3>

                <div className="flex items-center justify-between gap-2 text-xs font-mono py-2 border-b border-white/[0.06]">
                  <div className="flex items-center gap-2.5 text-neutral-200">
                    <Mail className="h-4 w-4 text-brand-red shrink-0" />
                    <span>Email &amp; Password</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-neutral-900 border border-neutral-700 text-[10px] text-neutral-300">
                    {profile.hasGoogleConnected ? "Available" : "Active"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 text-xs font-mono py-2">
                  <div className="flex items-center gap-2.5 text-neutral-200">
                    <Shield className="h-4 w-4 text-neutral-400 shrink-0" />
                    <span>Google Account</span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-md border text-[10px] ${
                      profile.hasGoogleConnected
                        ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-400"
                        : "bg-neutral-900 border-neutral-700 text-neutral-400"
                    }`}
                  >
                    {profile.hasGoogleConnected ? "Connected" : "Not Connected"}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-brand-border bg-brand-black/60 p-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-white">Sign Out</h3>
                  <p className="text-xs text-neutral-400">
                    End your current BEENEXT<span className="text-brand-red">&gt;</span> session on this device.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-brand-red/40 bg-brand-red/10 hover:bg-brand-red text-brand-redLight hover:text-white text-xs font-mono font-bold transition-colors shrink-0"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Interactive Crop & Compress Modal */}
      {cropFile && (
        <AvatarCropModal
          file={cropFile}
          onClose={() => setCropFile(null)}
          onUploaded={handleAvatarUploaded}
        />
      )}
    </div>
  );
}
