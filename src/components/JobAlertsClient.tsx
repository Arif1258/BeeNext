"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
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

function formatDeadline(deadline?: string | null): string | null {
  if (!deadline) return null;
  const d = new Date(deadline);
  if (isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

interface JobAlertsClientProps {
  initialJobs?: PublicJob[];
}

export default function JobAlertsClient({ initialJobs }: JobAlertsClientProps) {
  const { user, loading: authLoading, isPlusMember, refreshUser } = useAuth();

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

  // Applying state per job
  const [applyingJobId, setApplyingJobId] = useState<string | null>(null);
  const [applyError, setApplyError] = useState<string | null>(null);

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
        setDeleteError(
          data.error || "Failed to delete job alert. Please try again."
        );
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

  // Fetch jobs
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
    } catch (err: any) {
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

  // Handle Apply Now click
  const handleApplyClick = async (job: PublicJob) => {
    setApplyError(null);

    // 1. Client-side quick checks once auth state is resolved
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

    // 2. Call server endpoint to verify authentication, free quota / Plus membership, and fetch official URL
    setApplyingJobId(job.id);
    try {
      const res = await fetch(`/api/jobs/${job.id}/apply`);
      const data = await res.json();

      if (res.status === 401 || data.requiresAuth) {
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
        if (data.freeJobAppliedId) {
          setUnlockedFreeJobId(data.freeJobAppliedId);
        }
        setTargetJobForModal(job);
        setShowUpgradeModal(true);
        void refreshUser();
        return;
      }

      if (!res.ok) {
        setApplyError(data.error || "Unable to proceed with application.");
        return;
      }

      if (data.freeJobAppliedId) {
        setUnlockedFreeJobId(data.freeJobAppliedId);
      }
      if (data.freeApplicationUnlockedNow) {
        void refreshUser();
      }

      if (data.applyUrl) {
        window.open(data.applyUrl, "_blank", "noopener,noreferrer");
      } else {
        setApplyError("Application link is currently unavailable.");
      }
    } catch (err) {
      console.error("Apply error:", err);
      setApplyError("Network error. Please try clicking Apply again.");
    } finally {
      setApplyingJobId(null);
    }
  };

  return (
    <div className="min-h-screen bg-brand-black text-white py-6 sm:py-8 px-4 sm:px-6 lg:px-8 selection:bg-brand-red selection:text-white">
      <div className="mx-auto w-full max-w-[1440px] space-y-5">
        {/* Hero Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Job <span className="text-brand-red">Alerts</span>
            </h1>
            <p className="text-neutral-400 text-xs sm:text-sm max-w-2xl leading-relaxed">
              Verified software engineering openings, internships, and off-campus drives. Normal users get 1 free job application; Plus unlocks unlimited applications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start sm:self-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-neutral-950 border border-white/[0.08]">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-mono text-neutral-400">Openings:</span>
              <span className="text-xs font-mono font-bold text-white">
                {jobs.length} Active
              </span>
            </div>

            {!authLoading && user && !isPlusMember && (
              <>
                <div
                  data-testid="free-job-status-badge"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono ${
                    unlockedFreeJobId
                      ? "bg-neutral-950 border-white/[0.1] text-neutral-300"
                      : "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  }`}
                >
                  {unlockedFreeJobId ? (
                    <span>Free Application Used</span>
                  ) : (
                    <span>1 Free Application Available</span>
                  )}
                </div>

                <Link
                  href="/membership"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs font-mono font-bold shadow-brand transition-colors"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Upgrade to Plus</span>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Global Toast for Apply Error */}
        {applyError && (
          <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-brand-red/40 bg-brand-red/10 text-red-200 text-xs sm:text-sm">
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
          <div className="flex flex-col items-center justify-center py-20 space-y-3 rounded-2xl border border-white/[0.07] bg-brand-card/40">
            <Loader2 className="h-7 w-7 text-brand-red animate-spin" />
            <p className="text-xs font-mono text-neutral-400">Loading opportunities...</p>
          </div>
        ) : error ? (
          <div className="text-center py-14 space-y-3 rounded-2xl border border-brand-red/30 bg-brand-red/5 p-6">
            <AlertCircle className="h-8 w-8 text-brand-red mx-auto" />
            <h3 className="text-base font-bold text-white">Failed to Load Opportunities</h3>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-md mx-auto">{error}</p>
            <button
              type="button"
              onClick={fetchJobs}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-red hover:bg-brand-redHover text-white text-xs font-bold font-mono rounded-xl transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Try Again</span>
            </button>
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-14 space-y-3 rounded-2xl border border-white/[0.08] bg-brand-card/50 p-6">
            <Briefcase className="h-10 w-10 text-neutral-600 mx-auto" />
            <h3 className="text-base font-bold text-white">No Active Opportunities</h3>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-sm mx-auto">
              There are currently no active job alerts posted.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 items-stretch">
            {jobs.map((job) => {
              const isApplying = applyingJobId === job.id;
              const deadlineLabel = formatDeadline(job.deadline);

              return (
                <article
                  key={job.id}
                  className="flex flex-col justify-between h-full rounded-xl border border-white/[0.08] bg-brand-card/75 hover:border-white/[0.16] transition-colors duration-150 p-4 sm:p-5 space-y-3.5 group"
                >
                  {/* Top: Company Name + Job Title (+ Admin Delete Icon) */}
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="min-w-0 space-y-1 flex-1">
                        <h2 className="text-[18px] sm:text-[20px] font-bold text-white tracking-tight leading-snug line-clamp-2 group-hover:text-brand-red transition-colors">
                          {job.companyName}
                        </h2>
                        <p className="text-[13px] sm:text-[14px] font-medium text-neutral-300 leading-snug line-clamp-2">
                          {job.role}
                        </p>
                      </div>
                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() => handleOpenDeleteModal(job)}
                          disabled={isDeleting && deletingJob?.id === job.id}
                          data-testid="admin-delete-job-btn"
                          title="Delete job alert"
                          aria-label={`Delete ${job.role} at ${job.companyName}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-red-500/30 bg-red-500/10 text-red-500 hover:bg-red-500/20 hover:border-red-500/50 hover:text-red-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Optional short description */}
                    {job.description && (
                      <p className="text-xs text-neutral-400 leading-relaxed line-clamp-2">
                        {job.description}
                      </p>
                    )}

                    {/* Organized Details */}
                    <div className="space-y-2 pt-2 border-t border-white/[0.06] text-xs font-mono">
                      <div className="flex items-center gap-2 text-neutral-300">
                        <MapPin className="h-3.5 w-3.5 text-neutral-500 shrink-0" />
                        <span className="truncate">{job.location}</span>
                      </div>

                      <div className="flex items-center gap-2 text-neutral-300">
                        <GraduationCap className="h-3.5 w-3.5 text-neutral-500 shrink-0" />
                        <span className="truncate">
                          Batch: <strong className="text-white font-medium">{job.batches}</strong>
                        </span>
                      </div>

                      {(job.qualifications || job.experience) && (
                        <div className="flex items-center gap-2 text-neutral-300">
                          <Briefcase className="h-3.5 w-3.5 text-neutral-500 shrink-0" />
                          <span className="truncate">
                            {[job.experience, job.qualifications].filter(Boolean).join(" • ")}
                          </span>
                        </div>
                      )}

                      {deadlineLabel && (
                        <div className="flex items-center gap-2 text-neutral-400">
                          <Calendar className="h-3.5 w-3.5 text-neutral-500 shrink-0" />
                          <span>Apply by {deadlineLabel}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Footer: Compact Apply Now Button */}
                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      {!authLoading && user && !isPlusMember && unlockedFreeJobId === job.id && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                          <CheckCircle2 className="h-3 w-3 shrink-0" />
                          <span>Free Unlock Used</span>
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleApplyClick(job)}
                      disabled={isApplying}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-brand-red hover:bg-brand-redHover text-white text-[11px] font-mono font-semibold tracking-wide transition-colors disabled:opacity-70 disabled:cursor-not-allowed shrink-0"
                    >
                      {isApplying ? (
                        <>
                          <Loader2 className="h-3 w-3 animate-spin" />
                          <span>Connecting...</span>
                        </>
                      ) : (
                        <>
                          {!authLoading &&
                            user &&
                            !isPlusMember &&
                            Boolean(unlockedFreeJobId) &&
                            unlockedFreeJobId !== job.id && (
                              <Lock className="h-3 w-3 opacity-90" />
                            )}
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

        {/* ========================================================= */}
        {/* LOGIN REQUIRED MODAL POPUP                                */}
        {/* ========================================================= */}
        {showLoginModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-150">
            <div className="relative w-full max-w-md rounded-2xl border border-brand-border bg-brand-card p-6 shadow-2xl space-y-4">
              <button
                type="button"
                onClick={() => {
                  setShowLoginModal(false);
                  setTargetJobForModal(null);
                }}
                className="absolute top-4 right-4 p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-red/15 border border-brand-red/30 text-brand-red shrink-0">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white tracking-tight">
                    Login Required
                  </h3>
                  <span className="text-xs font-mono text-neutral-400">
                    BeeNext Account Verification
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-brand-border/60 bg-neutral-900/80 p-3.5 space-y-1.5 text-xs">
                <p className="text-neutral-200 font-semibold text-sm">
                  Please log in to apply for this job.
                </p>
                {targetJobForModal && (
                  <p className="text-neutral-400 font-mono">
                    Target: <strong className="text-white">{targetJobForModal.role}</strong> at{" "}
                    <strong className="text-white">{targetJobForModal.companyName}</strong>
                  </p>
                )}
                <p className="text-neutral-400 leading-relaxed pt-1">
                  Log in to verify your BeeNext account and access direct application links. Normal accounts include 1 free job application, and Plus unlocks unlimited applications.
                </p>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setShowLoginModal(false);
                    setTargetJobForModal(null);
                  }}
                  className="px-3.5 py-2 rounded-lg border border-brand-border bg-neutral-900 text-neutral-300 hover:text-white text-xs font-mono uppercase tracking-wider transition-colors"
                >
                  Cancel
                </button>
                <Link
                  href="/login?redirect=/job-alerts"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-brand-red hover:bg-brand-redHover text-white text-xs font-bold font-mono uppercase tracking-wider transition-colors shadow-brand"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Login to Apply</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* UPGRADE TO PLUS MODAL POPUP AFTER FREE APPLICATION USED   */}
        {/* ========================================================= */}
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
              className="bg-brand-card border border-brand-border rounded-2xl max-w-sm w-full p-5 space-y-4 shadow-2xl relative text-left"
            >
              <button
                type="button"
                onClick={() => {
                  setShowUpgradeModal(false);
                  setTargetJobForModal(null);
                }}
                className="absolute top-3.5 right-3.5 rounded-lg p-1 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3 pr-7">
                <div className="h-9 w-9 rounded-xl bg-brand-red/15 border border-brand-red/30 flex items-center justify-center text-brand-red shrink-0">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-white tracking-tight leading-snug">
                    Upgrade to BeeNext Plus
                  </h3>
                  {targetJobForModal && (
                    <p className="text-[11px] text-neutral-400 font-mono truncate">
                      {targetJobForModal.role} &bull; {targetJobForModal.companyName}
                    </p>
                  )}
                </div>
              </div>

              <p className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed">
                You have used your free job application. Upgrade to BeeNext Plus to unlock unlimited job applications.
              </p>

              <div className="space-y-2 rounded-xl bg-neutral-900/90 border border-neutral-800 p-3 text-xs">
                <div className="flex items-start gap-2 text-neutral-400">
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
                  className="flex-1 py-2 px-3 rounded-xl border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white text-xs font-mono font-medium transition-colors text-center"
                >
                  Maybe Later
                </button>
                <Link
                  href="/membership"
                  onClick={() => {
                    setShowUpgradeModal(false);
                    setTargetJobForModal(null);
                  }}
                  className="flex-1 py-2 px-3 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-xs font-mono font-bold transition-colors flex items-center justify-center gap-1.5 text-center"
                >
                  <span>Upgrade to Plus</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* ADMIN DELETE CONFIRMATION DIALOG                          */}
        {/* ========================================================= */}
        {isAdmin && deletingJob && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-job-dialog-title"
            data-testid="delete-job-modal"
            onClick={handleCloseDeleteModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm rounded-2xl border border-red-500/40 bg-brand-card p-5 shadow-2xl space-y-4 text-left"
            >
              <button
                type="button"
                onClick={handleCloseDeleteModal}
                disabled={isDeleting}
                className="absolute top-3.5 right-3.5 rounded-lg p-1 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Close dialog"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3 pr-7">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-950/60 border border-red-500/40 text-brand-red shrink-0">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    id="delete-job-dialog-title"
                    className="text-base font-bold text-white tracking-tight"
                  >
                    Delete Job Alert
                  </h3>
                  <span className="text-xs font-mono text-neutral-400">
                    Confirmation Required
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-brand-border bg-neutral-900 p-3 space-y-1.5 text-xs">
                <p className="text-neutral-200 leading-relaxed">
                  Are you sure you want to delete this job alert? This action cannot be undone.
                </p>
                <p className="text-white font-semibold font-mono truncate pt-0.5">
                  {deletingJob.role} &bull; {deletingJob.companyName}
                </p>
              </div>

              {deleteError && (
                <div
                  role="alert"
                  data-testid="delete-job-error"
                  className="flex items-start gap-2 rounded-xl border border-brand-red/40 bg-brand-red/10 p-3 text-xs text-red-200"
                >
                  <AlertCircle className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                  <span>{deleteError}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleCloseDeleteModal}
                  disabled={isDeleting}
                  className="px-3.5 py-2 rounded-lg border border-brand-border bg-neutral-900 text-neutral-300 hover:text-white text-xs font-mono uppercase tracking-wider transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  disabled={isDeleting}
                  data-testid="confirm-delete-job-btn"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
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

        {/* ========================================================= */}
        {/* SUCCESS TOAST                                             */}
        {/* ========================================================= */}
        {successToast && (
          <div
            role="status"
            aria-live="polite"
            data-testid="job-delete-toast"
            className="fixed bottom-5 left-4 right-4 sm:left-auto sm:right-5 z-[60] flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-neutral-950/95 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-300 shadow-2xl backdrop-blur-md"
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
