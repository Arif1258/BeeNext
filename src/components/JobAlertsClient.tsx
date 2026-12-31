"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import CompanyLogoBadge from "@/components/CompanyLogoBadge";
import {
  Briefcase,
  MapPin,
  GraduationCap,
  ExternalLink,
  Lock,
  LogIn,
  X,
  AlertCircle,
  AlertTriangle,
  Loader2,
  RefreshCw,
  CheckCircle2,
  ArrowRight,
  Calendar,
  Sparkles,
  Trash2,
} from "lucide-react";

export interface PublicJob {
  id: string;
  companyName: string;
  companyLogo?: string | null;
  role: string;
  jobType?: string | null;
  batches: string;
  qualifications?: string | null;
  experience?: string | null;
  location: string;
  description?: string | null;
  deadline?: string | null;
  createdAt?: string | null;
}

function getDeadlineInfo(deadline?: string | null): {
  label: string;
  isUrgent: boolean;
  isExpired: boolean;
} | null {
  if (!deadline) return null;
  const d = new Date(deadline);
  if (isNaN(d.getTime())) return null;
  const label = d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const diffDays = (d.getTime() - Date.now()) / (1000 * 60 * 60 * 24);
  return {
    label,
    isUrgent: diffDays >= 0 && diffDays <= 7,
    isExpired: diffDays < 0,
  };
}

interface JobAlertsClientProps {
  initialJobs?: PublicJob[];
}

export default function JobAlertsClient({ initialJobs }: JobAlertsClientProps) {
  const { user, loading: authLoading, isPlusMember, updateUserLocal } = useAuth();

  const [jobs, setJobs] = useState<PublicJob[]>(initialJobs ?? []);
  const [loading, setLoading] = useState(initialJobs === undefined);
  const [error, setError] = useState<string | null>(null);
  const [unlockedFreeJobId, setUnlockedFreeJobId] = useState<string | null>(
    user?.freeJobAppliedId ?? null
  );

  useEffect(() => {
    setUnlockedFreeJobId(user?.freeJobAppliedId ?? null);
  }, [user?.freeJobAppliedId]);

  // Login Required & Upgrade Required Modal state
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [targetJobForModal, setTargetJobForModal] = useState<PublicJob | null>(null);

  // Applying state per job (ref guard prevents duplicate rapid clicks before re-render)
  const [applyingJobId, setApplyingJobId] = useState<string | null>(null);
  const [applyError, setApplyError] = useState<string | null>(null);
  const isApplyingRef = useRef(false);

  // Admin-only delete state
  const isAdmin = !authLoading && user?.role === "ADMIN";
  const [deletingJob, setDeletingJob] = useState<PublicJob | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const isDeletingRef = useRef(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showSuccessToast = (message: string) => {
    setSuccessToast(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setSuccessToast(null);
      toastTimerRef.current = null;
    }, 4000);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!deletingJob) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isDeletingRef.current) {
        setDeletingJob(null);
        setDeleteError(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [deletingJob]);

  const handleOpenDeleteModal = (job: PublicJob) => {
    if (!isAdmin || isDeletingRef.current) return;
    setDeleteError(null);
    setDeletingJob(job);
  };

  const handleCloseDeleteModal = () => {
    if (isDeletingRef.current) return;
    setDeletingJob(null);
    setDeleteError(null);
  };

  const handleConfirmDelete = async () => {
    if (!deletingJob || !isAdmin || isDeletingRef.current) return;
    const targetId = deletingJob.id;
    isDeletingRef.current = true;
    setIsDeleting(true);
    setDeleteError(null);

    try {
      const res = await fetch(`/api/admin/jobs/${encodeURIComponent(targetId)}`, {
        method: "DELETE",
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setDeleteError(data.error || "Failed to delete job alert. Please try again.");
        return;
      }

      setJobs((prev) => prev.filter((item) => item.id !== targetId));
      setDeletingJob(null);
      setDeleteError(null);
      showSuccessToast("Job alert deleted successfully.");
    } catch (err) {
      console.error("Delete job alert error:", err);
      setDeleteError("Network error while deleting job alert. Please try again.");
    } finally {
      isDeletingRef.current = false;
      setIsDeleting(false);
    }
  };

  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/jobs");
      if (!res.ok) {
        throw new Error("Failed to retrieve job listings.");
      }
      const data = await res.json();
      setJobs(data.jobs || []);
    } catch (err) {
      console.error("Error fetching jobs:", err);
      setError("Unable to load job opportunities. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialJobs !== undefined) return;
    fetchJobs();
  }, [initialJobs]);

  const isSafeHttpUrl = (raw?: string | null): boolean => {
    if (!raw) return false;
    try {
      const parsed = new URL(raw.trim());
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
      return false;
    }
  };

  const handleApplyClick = async (job: PublicJob) => {
    if (isApplyingRef.current) return;
    setApplyError(null);

    if (!authLoading) {
      if (!user) {
        setTargetJobForModal(job);
        setShowLoginModal(true);
        return;
      }

      if (!isPlusMember && unlockedFreeJobId && unlockedFreeJobId !== job.id) {
        setTargetJobForModal(job);
        setShowUpgradeModal(true);
        return;
      }
    }

    // Reserve a blank tab synchronously inside the click gesture so Safari/Chrome
    // popup blockers do not block the redirect after server-side authorisation completes.
    let pendingPopup: Window | null = null;
    try {
      pendingPopup = window.open("about:blank", "_blank");
      if (pendingPopup) {
        pendingPopup.opener = null;
        pendingPopup.document.title = `Opening ${job.companyName}...`;
        pendingPopup.document.body.innerHTML =
          '<div style="font-family:-apple-system,BlinkMacSystemFont,sans-serif;background:#111;color:#e5e7eb;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;font-size:14px;">Verifying access and redirecting to official application portal...</div>';
      }
    } catch {
      pendingPopup = null;
    }

    const closePendingPopup = () => {
      if (pendingPopup && !pendingPopup.closed) {
        try {
          pendingPopup.close();
        } catch {
          // ignore cross-origin close errors
        }
      }
      pendingPopup = null;
    };

    isApplyingRef.current = true;
    setApplyingJobId(job.id);
    try {
      const res = await fetch(`/api/jobs/${encodeURIComponent(job.id)}/apply`, {
        cache: "no-store",
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 401 || data.requiresAuth) {
        closePendingPopup();
        setTargetJobForModal(job);
        setShowLoginModal(true);
        return;
      }

      if (
        res.status === 403 ||
        data.requiresUpgrade ||
        data.code === "FREE_JOB_LIMIT_REACHED" ||
        data.code === "PLUS_REQUIRED"
      ) {
        closePendingPopup();
        if (data.freeJobAppliedId) {
          setUnlockedFreeJobId(data.freeJobAppliedId);
          updateUserLocal({ freeJobAppliedId: data.freeJobAppliedId });
        }
        setTargetJobForModal(job);
        setShowUpgradeModal(true);
        return;
      }

      if (!res.ok) {
        closePendingPopup();
        setApplyError(data.error || "Unable to proceed with application.");
        return;
      }

      if (data.freeJobAppliedId) {
        setUnlockedFreeJobId(data.freeJobAppliedId);
        if (data.freeApplicationUnlockedNow) {
          updateUserLocal({ freeJobAppliedId: data.freeJobAppliedId });
        }
      }

      if (isSafeHttpUrl(data.applyUrl)) {
        const targetUrl = data.applyUrl.trim();
        if (pendingPopup && !pendingPopup.closed) {
          pendingPopup.location.replace(targetUrl);
        } else {
          window.open(targetUrl, "_blank", "noopener,noreferrer");
        }
      } else {
        closePendingPopup();
        setApplyError("Application link is currently unavailable or invalid.");
      }
    } catch (err) {
      closePendingPopup();
      console.error("Apply error:", err);
      setApplyError("Network error. Please try clicking Apply again.");
    } finally {
      isApplyingRef.current = false;
      setApplyingJobId(null);
    }
  };

  return (
    <div className="min-h-screen bg-brand-black text-white py-6 sm:py-8 px-4 sm:px-6 lg:px-8 selection:bg-brand-red selection:text-white">
      <div className="mx-auto w-full max-w-[1440px] space-y-5">
        {/* Compact Header */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Job <span className="text-brand-red">Alerts</span>
            </h1>
            <p className="text-xs sm:text-sm text-brand-muted max-w-xl">
              Curated engineering openings and off-campus drives. Apply directly on official company portals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 self-start sm:self-auto">
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-brand-card px-3 py-1.5 text-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="font-semibold text-white tabular-nums">{jobs.length}</span>
              <span className="text-brand-muted">Active</span>
            </div>

            {!authLoading && user && !isPlusMember && (
              <>
                <div
                  data-testid="free-job-status-badge"
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium ${
                    unlockedFreeJobId
                      ? "border-white/[0.1] bg-brand-card text-neutral-300"
                      : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                  }`}
                >
                  {unlockedFreeJobId ? "Free Apply Used" : "1 Free Apply Left"}
                </div>

                <Link
                  href="/membership"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-red hover:bg-brand-redHover px-3.5 py-1.5 text-xs font-semibold text-white shadow-brand transition-colors"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Upgrade</span>
                </Link>
              </>
            )}
          </div>
        </header>

        {/* Apply Error Toast */}
        {applyError && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-brand-red/40 bg-brand-red/10 px-4 py-3 text-xs sm:text-sm text-red-200">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-brand-red shrink-0" />
              <span>{applyError}</span>
            </div>
            <button
              type="button"
              onClick={() => setApplyError(null)}
              className="text-neutral-400 hover:text-white transition-colors"
              aria-label="Dismiss error"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Job Cards Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3 rounded-2xl border border-white/[0.08] bg-brand-card/40">
            <Loader2 className="h-7 w-7 text-brand-red animate-spin" />
            <p className="text-xs text-brand-muted">Loading opportunities...</p>
          </div>
        ) : error ? (
          <div className="text-center py-14 space-y-3 rounded-2xl border border-brand-red/30 bg-brand-red/5 p-6">
            <AlertCircle className="h-8 w-8 text-brand-red mx-auto" />
            <h3 className="text-base font-bold text-white">Failed to Load Opportunities</h3>
            <p className="text-xs sm:text-sm text-brand-muted max-w-md mx-auto">{error}</p>
            <button
              type="button"
              onClick={fetchJobs}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-red hover:bg-brand-redHover px-4 py-2 text-xs font-semibold text-white transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Try Again</span>
            </button>
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-16 space-y-3 rounded-2xl border border-white/[0.08] bg-brand-card/50 p-6">
            <Briefcase className="h-9 w-9 text-neutral-600 mx-auto" />
            <h3 className="text-base font-semibold text-white">No Active Opportunities</h3>
            <p className="text-xs sm:text-sm text-brand-muted max-w-sm mx-auto">
              There are currently no active job alerts posted. Check back soon.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch">
            {jobs.map((job) => {
              const isApplying = applyingJobId === job.id;
              const deadline = getDeadlineInfo(job.deadline);
              const isLockedByQuota =
                !authLoading &&
                user &&
                !isPlusMember &&
                Boolean(unlockedFreeJobId) &&
                unlockedFreeJobId !== job.id;
              const isUnlockedFree =
                !authLoading && user && !isPlusMember && unlockedFreeJobId === job.id;

              return (
                <article
                  key={job.id}
                  className="group flex flex-col justify-between h-full rounded-2xl border border-white/[0.08] bg-brand-card p-4 sm:p-5 hover:border-white/[0.18] transition-colors duration-150"
                >
                  <div className="space-y-3">
                    {/* Card Header: Logo + Company + Role (+ Admin Delete) */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <CompanyLogoBadge
                          companyName={job.companyName}
                          logo={job.companyLogo}
                          size="md"
                          className="mt-0.5"
                        />
                        <div className="min-w-0 flex-1 space-y-1">
                          <p className="text-xs font-semibold text-brand-red truncate">
                            {job.companyName}
                          </p>
                          <h2 className="text-[15px] sm:text-base font-bold text-white leading-snug line-clamp-2">
                            {job.role}
                          </h2>
                        </div>
                      </div>

                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => handleOpenDeleteModal(job)}
                          disabled={isDeleting && deletingJob?.id === job.id}
                          data-testid="admin-delete-job-btn"
                          title="Delete job alert"
                          aria-label={`Delete ${job.role} at ${job.companyName}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:border-red-500/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Optional short description */}
                    {job.description && (
                      <p className="text-xs text-brand-muted leading-relaxed line-clamp-2">
                        {job.description}
                      </p>
                    )}

                    {/* Clean Scannable Metadata */}
                    <div className="space-y-2 pt-3 border-t border-white/[0.06] text-xs">
                      <div className="flex items-center gap-2 text-neutral-300">
                        <MapPin className="h-3.5 w-3.5 text-brand-subtle shrink-0" />
                        <span className="truncate">{job.location}</span>
                      </div>

                      <div className="flex items-center gap-2 text-neutral-300">
                        <GraduationCap className="h-3.5 w-3.5 text-brand-subtle shrink-0" />
                        <span className="truncate">
                          Batch: <span className="font-semibold text-white">{job.batches}</span>
                        </span>
                      </div>

                      {(job.qualifications || job.experience) && (
                        <div className="flex items-center gap-2 text-neutral-300">
                          <Briefcase className="h-3.5 w-3.5 text-brand-subtle shrink-0" />
                          <span className="truncate">
                            {[job.experience, job.qualifications].filter(Boolean).join(" • ")}
                          </span>
                        </div>
                      )}

                      {deadline && (
                        <div
                          className={`flex items-center gap-2 ${
                            deadline.isExpired
                              ? "text-neutral-500 line-through"
                              : deadline.isUrgent
                                ? "text-amber-300 font-medium"
                                : "text-neutral-400"
                          }`}
                        >
                          <Calendar
                            className={`h-3.5 w-3.5 shrink-0 ${
                              deadline.isUrgent && !deadline.isExpired
                                ? "text-amber-400"
                                : "text-brand-subtle"
                            }`}
                          />
                          <span>
                            {deadline.isExpired
                              ? `Closed ${deadline.label}`
                              : `Apply by ${deadline.label}`}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-4 pt-3.5 border-t border-white/[0.06] flex items-center justify-between gap-2.5">
                    <div className="min-w-0">
                      {isUnlockedFree && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10.5px] font-medium text-emerald-300">
                          <CheckCircle2 className="h-3 w-3 shrink-0" />
                          <span>Free Unlock</span>
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleApplyClick(job)}
                      disabled={isApplying}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-red hover:bg-brand-redHover px-4 py-2 text-xs font-semibold text-white transition-colors disabled:opacity-70 disabled:cursor-not-allowed shrink-0"
                    >
                      {isApplying ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>Opening...</span>
                        </>
                      ) : (
                        <>
                          {isLockedByQuota && <Lock className="h-3 w-3 opacity-90" />}
                          <span>Apply Now</span>
                          <ExternalLink className="h-3 w-3" />
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* LOGIN REQUIRED MODAL */}
        {showLoginModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
            <div className="relative w-full max-w-md rounded-2xl border border-white/[0.1] bg-brand-card p-6 shadow-2xl space-y-4">
              <button
                type="button"
                onClick={() => {
                  setShowLoginModal(false);
                  setTargetJobForModal(null);
                }}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3 pr-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-red/15 border border-brand-red/30 text-brand-red shrink-0">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-tight">
                    Login Required
                  </h3>
                  <p className="text-xs text-brand-muted">BEENEXT<span className="text-brand-red">&gt;</span> account verification</p>
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-brand-black p-3.5 space-y-1.5 text-xs">
                <p className="text-sm font-semibold text-neutral-100">
                  Please log in to apply for this job.
                </p>
                {targetJobForModal && (
                  <p className="text-neutral-400">
                    {targetJobForModal.role} &bull;{" "}
                    <span className="font-medium text-white">{targetJobForModal.companyName}</span>
                  </p>
                )}
                <p className="text-brand-muted leading-relaxed pt-1">
                  Normal accounts include 1 free job application; Plus unlocks unlimited applications.
                </p>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setShowLoginModal(false);
                    setTargetJobForModal(null);
                  }}
                  className="rounded-xl border border-white/[0.1] bg-brand-black px-4 py-2 text-xs font-medium text-neutral-300 hover:text-white hover:border-white/[0.2] transition-colors"
                >
                  Cancel
                </button>
                <Link
                  href="/login?redirect=/job-alerts"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-red hover:bg-brand-redHover px-4 py-2 text-xs font-semibold text-white transition-colors shadow-brand"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Login to Apply</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* UPGRADE TO PLUS MODAL */}
        {showUpgradeModal && (
          <div
            role="dialog"
            aria-modal="true"
            data-testid="job-upgrade-modal"
            onClick={() => {
              setShowUpgradeModal(false);
              setTargetJobForModal(null);
            }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-2xl border border-white/[0.1] bg-brand-card p-5 space-y-4 shadow-2xl text-left"
            >
              <button
                type="button"
                onClick={() => {
                  setShowUpgradeModal(false);
                  setTargetJobForModal(null);
                }}
                className="absolute top-3.5 right-3.5 rounded-lg p-1.5 text-neutral-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3 pr-8">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-red/15 border border-brand-red/30 text-brand-red shrink-0">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-white tracking-tight leading-snug">
                    Upgrade to BEENEXT<span className="text-brand-red">&gt;</span> Plus
                  </h3>
                  {targetJobForModal && (
                    <p className="text-[11px] text-brand-muted truncate">
                      {targetJobForModal.role} &bull; {targetJobForModal.companyName}
                    </p>
                  )}
                </div>
              </div>

              <p className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed">
                You have used your free job application. Upgrade to BEENEXT<span className="text-brand-red">&gt;</span> Plus to unlock unlimited job applications.
              </p>

              <div className="space-y-2 rounded-xl border border-white/[0.08] bg-brand-black p-3.5 text-xs">
                <div className="flex items-start gap-2 text-brand-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-neutral-500 mt-1.5 shrink-0" />
                  <span>
                    <strong className="text-neutral-200 font-semibold">Normal:</strong> One free job application.
                  </span>
                </div>
                <div className="flex items-start gap-2 text-neutral-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand-red shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white font-semibold">Plus:</strong> Unlimited job applications.
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setShowUpgradeModal(false);
                    setTargetJobForModal(null);
                  }}
                  className="flex-1 rounded-xl border border-white/[0.1] bg-brand-black hover:border-white/[0.2] py-2 px-3 text-xs font-medium text-neutral-300 hover:text-white transition-colors text-center"
                >
                  Maybe Later
                </button>
                <Link
                  href="/membership"
                  onClick={() => {
                    setShowUpgradeModal(false);
                    setTargetJobForModal(null);
                  }}
                  className="flex-1 rounded-xl bg-brand-red hover:bg-brand-redHover py-2 px-3 text-xs font-semibold text-white transition-colors flex items-center justify-center gap-1.5 text-center"
                >
                  <span>Upgrade to Plus</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ADMIN DELETE CONFIRMATION DIALOG */}
        {isAdmin && deletingJob && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-job-dialog-title"
            data-testid="delete-job-modal"
            onClick={handleCloseDeleteModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-2xl border border-red-500/35 bg-brand-card p-5 shadow-2xl space-y-4 text-left"
            >
              <button
                type="button"
                onClick={handleCloseDeleteModal}
                disabled={isDeleting}
                className="absolute top-3.5 right-3.5 rounded-lg p-1.5 text-neutral-400 hover:text-white hover:bg-white/[0.06] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Close dialog"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3 pr-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/15 border border-red-500/30 text-red-400 shrink-0">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    id="delete-job-dialog-title"
                    className="text-base font-bold text-white tracking-tight"
                  >
                    Delete Job Alert
                  </h3>
                  <p className="text-xs text-brand-muted">Confirmation required</p>
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-brand-black p-3.5 space-y-1.5 text-xs">
                <p className="text-neutral-200 leading-relaxed">
                  Are you sure you want to delete this job alert? This action cannot be undone.
                </p>
                <p className="text-white font-semibold truncate pt-0.5">
                  {deletingJob.role} &bull; {deletingJob.companyName}
                </p>
              </div>

              {deleteError && (
                <div
                  role="alert"
                  data-testid="delete-job-error"
                  className="flex items-start gap-2 rounded-xl border border-red-500/35 bg-red-500/10 p-3 text-xs text-red-200"
                >
                  <AlertCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                  <span>{deleteError}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleCloseDeleteModal}
                  disabled={isDeleting}
                  className="rounded-xl border border-white/[0.1] bg-brand-black hover:border-white/[0.2] px-4 py-2 text-xs font-medium text-neutral-300 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  disabled={isDeleting}
                  data-testid="confirm-delete-job-btn"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 hover:bg-red-700 px-4 py-2 text-xs font-semibold text-white transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isDeleting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Deleting...</span>
                    </>
                  ) : (
                    <>
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SUCCESS TOAST */}
        {successToast && (
          <div
            role="status"
            aria-live="polite"
            data-testid="job-delete-toast"
            className="fixed bottom-5 left-4 right-4 sm:left-auto sm:right-5 z-[60] flex items-center gap-2.5 rounded-xl border border-emerald-500/35 bg-neutral-950/95 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-300 shadow-2xl backdrop-blur-md"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>{successToast}</span>
            <button
              type="button"
              onClick={() => {
                setSuccessToast(null);
                if (toastTimerRef.current) {
                  clearTimeout(toastTimerRef.current);
                  toastTimerRef.current = null;
                }
              }}
              className="ml-1 text-neutral-400 hover:text-white transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
