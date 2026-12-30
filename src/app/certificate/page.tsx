"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Lock,
  ArrowRight,
  Award,
  Sparkles,
  AlertCircle,
  Download,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getPlanEffectivePrice } from "@/lib/membership";

interface CertificateStatusData {
  isLoggedIn: boolean;
  totalProblems: number;
  totalCategories?: number;
  completedProblems: number;
  completionPercentage: number;
  is85Completed: boolean;
  isActivePlus: boolean;
  dsaQualifiedAt: string | null;
  certificateClaimedAt: string | null;
  hasOrderedCertificate?: boolean;
  certificateOrder?: {
    id: string;
    orderNumber: string;
    deliveryStatus: string;
    trackingNumber?: string | null;
    carrier?: string | null;
    isReplacement?: boolean;
    createdAt: string;
  } | null;
  isEligible: boolean;
}

export default function CertificatePage() {
  const { user, loading: authLoading } = useAuth();
  const [downloading, setDownloading] = useState(false);
  const [claimError, setClaimError] = useState<string | null>(null);
  const [claimSuccess, setClaimSuccess] = useState<string | null>(null);

  const [data, setData] = useState<CertificateStatusData>({
    isLoggedIn: false,
    totalProblems: 500,
    totalCategories: 21,
    completedProblems: 0,
    completionPercentage: 0,
    is85Completed: false,
    isActivePlus: false,
    dsaQualifiedAt: null,
    certificateClaimedAt: null,
    hasOrderedCertificate: false,
    certificateOrder: null,
    isEligible: false,
  });

  const fetchStatus = async () => {
    try {
      const res = await fetch("/api/certificate/status", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (e) {
      console.error("Failed to fetch certificate status", e);
    }
  };

  useEffect(() => {
    if (authLoading) return;
    fetchStatus();
  }, [authLoading, user?.id]);

  const {
    completedProblems,
    totalProblems,
    completionPercentage,
    is85Completed,
    isActivePlus,
  } = data;

  const safeTotal = totalProblems || 500;
  const requiredProblems = Math.ceil(safeTotal * 0.85);
  const remainingProblems = Math.max(0, requiredProblems - completedProblems);
  const clampedPct = Math.min(100, Math.max(0, completionPercentage));
  const metCount = (is85Completed ? 1 : 0) + (isActivePlus ? 1 : 0);
  const isFullyEligible = Boolean(user && is85Completed && isActivePlus);

  const handleDownload = async () => {
    setClaimError(null);
    setDownloading(true);

    try {
      const res = await fetch("/api/certificate/download");
      if (!res.ok) {
        const resData = await res.json().catch(() => ({}));
        throw new Error(resData.error || "Failed to download certificate.");
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `BeeNext-Certificate-${(user?.name || "achievement").replace(
        /[^a-zA-Z0-9_-]/g,
        "_"
      )}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      setClaimSuccess(
        "Your official certificate PDF has been generated and downloaded."
      );
      import("canvas-confetti")
        .then((mod) => {
          mod.default({
            particleCount: 120,
            spread: 80,
            origin: { y: 0.6 },
          });
        })
        .catch(() => { });
      await fetchStatus();
    } catch (err: unknown) {
      setClaimError(
        err instanceof Error ? err.message : "Error downloading certificate."
      );
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-black text-white pt-6 sm:pt-8 pb-12 px-4 sm:px-6 lg:px-8 selection:bg-brand-red selection:text-white">
      <div className="mx-auto w-full max-w-[1440px] space-y-6">
        {/* Page Header */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-red">
              <Award className="h-3.5 w-3.5" />
              <span>Certification</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              CERTIFICATE OF ACHIEVEMENT
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-2xl leading-relaxed">
              Complete at least 85% of the DSA Sheet ({requiredProblems} of {safeTotal} problems) with an active BEENEXT<span className="text-brand-red">&gt;</span> Plus membership to unlock your verified certificate PDF.
            </p>
          </div>

          <div
            className={`inline-flex items-center gap-2 self-start sm:self-auto rounded-lg border px-3 py-2 text-xs font-semibold shrink-0 ${isFullyEligible
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
              : "border-amber-500/30 bg-amber-500/10 text-amber-300"
              }`}
          >
            {isFullyEligible ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>2 of 2 Requirements Met</span>
              </>
            ) : (
              <>
                <Clock className="h-4 w-4 text-amber-400" />
                <span>{user ? `${metCount} of 2 Requirements Met` : "Sign In to Check Status"}</span>
              </>
            )}
          </div>
        </header>

        {/* Feedback Banners */}
        {claimSuccess && (
          <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-300">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>{claimSuccess}</span>
          </div>
        )}
        {claimError && (
          <div className="flex items-center gap-2.5 rounded-xl border border-brand-red/40 bg-brand-red/10 px-4 py-3 text-sm font-medium text-red-300">
            <AlertCircle className="h-4 w-4 text-brand-red shrink-0" />
            <span>{claimError}</span>
          </div>
        )}

        {/* Eligibility Requirements */}
        <section className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-300">
            Eligibility Requirements
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {/* Requirement 1: 85% DSA Completion */}
            <div
              className={`flex flex-col justify-between rounded-2xl border p-5 sm:p-6 transition-colors ${is85Completed
                ? "border-emerald-500/35 bg-brand-card/85"
                : "border-amber-500/25 bg-brand-card/75"
                }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Requirement 1
                  </span>
                  {is85Completed ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Completed</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-amber-300">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Pending</span>
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Complete at least 85% of the DSA Sheet
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    Solve at least {requiredProblems} of the {safeTotal} published DSA problems across {data.totalCategories || 21} categories.
                  </p>
                </div>

                {/* Progress Bar with 85% target marker */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="text-neutral-300 font-medium">
                      <span className="text-white font-bold tabular-nums">{completedProblems}</span>{" "}
                      / <span className="tabular-nums">{safeTotal}</span> problems solved
                    </span>
                    <span
                      className={`font-bold tabular-nums ${is85Completed ? "text-emerald-400" : "text-amber-300"
                        }`}
                    >
                      {clampedPct}% / 85%
                    </span>
                  </div>
                  <div className="relative h-2.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${is85Completed ? "bg-emerald-500" : "bg-amber-400"
                        }`}
                      style={{ width: `${clampedPct}%` }}
                    />
                    <span
                      title="85% completion target"
                      aria-hidden="true"
                      className="absolute top-0 bottom-0 w-0.5 bg-white/60"
                      style={{ left: "85%" }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3.5 border-t border-white/[0.07] flex items-center justify-between gap-2 text-xs">
                {is85Completed ? (
                  <span className="font-medium text-emerald-400">
                    Target reached. You qualify on DSA progress.
                  </span>
                ) : (
                  <>
                    <span className="text-neutral-400">
                      <span className="text-amber-300 font-semibold tabular-nums">{remainingProblems}</span>{" "}
                      more {remainingProblems === 1 ? "problem" : "problems"} needed
                    </span>
                    <Link
                      href="/topics"
                      className="inline-flex items-center gap-1 font-semibold text-white hover:text-brand-red transition-colors"
                    >
                      <span>Solve DSA</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Requirement 2: Active Plus Membership */}
            <div
              className={`flex flex-col justify-between rounded-2xl border p-5 sm:p-6 transition-colors ${isActivePlus
                ? "border-emerald-500/35 bg-brand-card/85"
                : "border-amber-500/25 bg-brand-card/75"
                }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Requirement 2
                  </span>
                  {isActivePlus ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Completed</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/15 px-2.5 py-0.5 text-xs font-semibold text-amber-300">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Pending</span>
                    </span>
                  )}
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Active BEENEXT<span className="text-brand-red">&gt;</span> Plus Membership
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    Hold an active Monthly or Yearly BEENEXT<span className="text-brand-red">&gt;</span> Plus subscription at the time of certificate generation and download.
                  </p>
                </div>

                {/* Membership status bar */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-neutral-300 font-medium">Membership status</span>
                    <span
                      className={`font-bold ${isActivePlus ? "text-emerald-400" : "text-amber-300"
                        }`}
                    >
                      {isActivePlus ? "Active Plus" : "Not Active"}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${isActivePlus ? "bg-emerald-500 w-full" : "bg-amber-400/50 w-0"
                        }`}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3.5 border-t border-white/[0.07] flex items-center justify-between gap-2 text-xs">
                {isActivePlus ? (
                  <span className="font-medium text-emerald-400">
                    Active Plus subscription verified.
                  </span>
                ) : (
                  <>
                    <span className="text-neutral-400">
                      Plans start from{" "}
                      <span className="text-white font-semibold">
                        ₹{getPlanEffectivePrice("MONTHLY")}
                      </span>
                    </span>
                    <Link
                      href="/membership"
                      className="inline-flex items-center gap-1 font-semibold text-brand-red hover:text-red-400 transition-colors"
                    >
                      <span>Upgrade to Plus</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Certificate Download Section */}
        <section className="rounded-2xl border border-white/[0.09] bg-brand-card/85 p-6 sm:p-8 shadow-card">
          {!user ? (
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-neutral-300 shrink-0">
                  <Lock className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Sign in to access your certificate
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 max-w-xl leading-relaxed">
                    Log in to your BEENEXT<span className="text-brand-red">&gt;</span> account to view live eligibility progress and download your verified certificate PDF once qualified.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/login?redirect=/certificate"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red hover:bg-red-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors"
                >
                  <span>Log In to Account</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ) : is85Completed && isActivePlus ? (
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/15 text-emerald-400 shrink-0">
                  <Award className="h-6 w-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-white">
                    You are fully qualified
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 max-w-2xl leading-relaxed">
                    Both requirements are complete. Download your official verified certificate PDF with a unique serial number at no extra cost.
                  </p>
                  {data.certificateOrder && (
                    <div className="inline-flex flex-wrap items-center gap-2 pt-1 text-xs text-neutral-300">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] bg-white/[0.04] px-2.5 py-1">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Serial #{data.certificateOrder.orderNumber}</span>
                      </span>
                      <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-semibold uppercase text-emerald-300">
                        {data.certificateOrder.deliveryStatus}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <button
                  type="button"
                  disabled={downloading}
                  onClick={handleDownload}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 px-6 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>
                    {downloading ? "Generating PDF..." : "Download Certificate (PDF)"}
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-start gap-4 min-w-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-300 shrink-0">
                  <Lock className="h-5 w-5" />
                </div>
                <div className="space-y-2 min-w-0">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Certificate download is locked
                  </h3>

                  {!is85Completed && !isActivePlus ? (
                    <div className="space-y-1.5">
                      <p className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>
                          Complete 85% of the DSA Sheet ({completedProblems}/{safeTotal}) and activate BEENEXT<span className="text-brand-red">&gt;</span> Plus membership.
                        </span>
                      </p>
                      <p className="text-xs sm:text-sm text-neutral-400">
                        Finish both requirements above to enable your verified PDF certificate download.
                      </p>
                    </div>
                  ) : !is85Completed ? (
                    <div className="space-y-1.5">
                      <p className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>
                          {remainingProblems} more DSA {remainingProblems === 1 ? "problem" : "problems"} needed to reach 85% ({completedProblems}/{safeTotal} solved).
                        </span>
                      </p>
                      <p className="text-xs sm:text-sm text-neutral-400">
                        Your Plus membership is active. Keep solving DSA problems to unlock your download.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <p className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>Active BEENEXT<span className="text-brand-red">&gt;</span> Plus membership required.</span>
                      </p>
                      <p className="text-xs sm:text-sm text-neutral-400">
                        You have already reached 85% DSA completion. Upgrade to Plus to unlock your verified certificate.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {!is85Completed && (
                  <Link
                    href="/topics"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Continue Solving Problems</span>
                    <ArrowRight className="h-4 w-4 text-brand-red" />
                  </Link>
                )}
                {!isActivePlus && (
                  <Link
                    href="/membership"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red hover:bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Upgrade to Plus</span>
                  </Link>
                )}
                <button
                  type="button"
                  disabled
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-neutral-500 cursor-not-allowed"
                >
                  <Download className="h-4 w-4" />
                  <span>Download PDF</span>
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
