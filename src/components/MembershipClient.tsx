"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  PlanType,
  CurrentMembershipPlan,
  determineUserCurrentPlan,
  getDeterministicMembershipsCount,
  getEffectiveMembershipPricing,
  isYearEndOfferActive,
  YEAR_END_OFFER_END_MS,
} from "@/lib/membership";
import {
  Check,
  X,
  Sparkles,
  Zap,
  Shield,
  Clock,
  ArrowRight,
  AlertCircle,
  Award,
  Code2,
  BookOpen,
  Briefcase,
  Calendar,
  Flame,
  Users,
} from "lucide-react";

const buildNormalIncludedFeatures = (problemCount: number) => [
  `Access to all ${problemCount} DSA Sheet Coding Problems`,
  "Interactive Monaco Code Editor (4 Languages)",
  "1 Free Run & 1 Free Submit Daily on Daily Challenge",
  "Personal Progress Tracking & Activity Heatmap",
  "Browse Job Alerts & 1 Free Job Application",
];

const NORMAL_UNAVAILABLE_FEATURES = [
  "Unrestricted Cloud Execution & Submissions",
  "Brute Force & Optimal Written Solutions",
  "Protected PDF Study Notes & Company Prep",
  "Unlimited Job Applications & Certificate",
];

interface MembershipClientProps {
  initialCurrentPlan?: CurrentMembershipPlan | null;
  initialTotalMemberships?: number;
  totalProblems?: number;
}

export default function MembershipClient({
  initialCurrentPlan = null,
  initialTotalMemberships,
  totalProblems = 500,
}: MembershipClientProps) {
  const NORMAL_INCLUDED_FEATURES = buildNormalIncludedFeatures(totalProblems);
  const router = useRouter();
  const { user, loading: authLoading, isPlusMember, refreshUser } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<PlanType>("YEARLY");
  const [loading, setLoading] = useState(false);
  const [totalMembershipsTaken, setTotalMembershipsTaken] = useState<number>(
    () => initialTotalMemberships ?? getDeterministicMembershipsCount()
  );

  const [offerActive, setOfferActive] = useState<boolean>(() => isYearEndOfferActive());

  // Keep daily membership count & limited-time offer status synced at midnight IST without reloads
  useEffect(() => {
    const syncTimeSensitiveState = () => {
      setTotalMembershipsTaken(getDeterministicMembershipsCount());
      setOfferActive(isYearEndOfferActive());
    };
    syncTimeSensitiveState();

    const interval = setInterval(syncTimeSensitiveState, 60 * 1000);
    const msUntilExpiry = YEAR_END_OFFER_END_MS - Date.now();
    let expiryTimeout: ReturnType<typeof setTimeout> | undefined;
    if (msUntilExpiry > 0 && msUntilExpiry < 2147483647) {
      expiryTimeout = setTimeout(() => setOfferActive(false), msUntilExpiry + 50);
    }

    return () => {
      clearInterval(interval);
      if (expiryTimeout) clearTimeout(expiryTimeout);
    };
  }, []);

  const pricing = getEffectiveMembershipPricing(
    offerActive ? YEAR_END_OFFER_END_MS - 1 : YEAR_END_OFFER_END_MS
  );

  // Determine current plan using server-side prop or live auth user
  const currentPlan: CurrentMembershipPlan | null = authLoading
    ? (initialCurrentPlan ?? (user ? determineUserCurrentPlan(user) : null))
    : (user ? (user.currentPlan ?? determineUserCurrentPlan(user)) : null);
  const isCheckingStatus = authLoading && !user && !initialCurrentPlan;
  const isLifetimePlus = Boolean(user?.role === "ADMIN" || currentPlan === "LIFETIME_PLUS");
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const calculateDaysLeft = () => {
    if (!user?.membershipExpiresAt) return null;
    const diff = new Date(user.membershipExpiresAt).getTime() - Date.now();
    if (diff <= 0) return 0;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  const daysLeft = calculateDaysLeft();

  const handleCheckout = async (plan: PlanType) => {
    setError(null);
    setSuccessMessage(null);

    if (!user) {
      router.push(`/login?redirect=/membership`);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/membership/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to initialize membership checkout.");
      }

      const hasRazorpay = typeof window !== "undefined" && Boolean((window as unknown as { Razorpay?: unknown }).Razorpay);
      if (!hasRazorpay) {
        throw new Error("Razorpay checkout is unavailable. Please reload the page and try again.");
      }

      // Live / Sandbox Razorpay Standard Modal
      const RazorpayConstructor = (window as unknown as {
        Razorpay: new (opts: Record<string, unknown>) => { open: () => void };
      }).Razorpay;

      const options = {
        key: data.keyId,
        amount: data.amount * 100,
        currency: data.currency || "INR",
        name: "BeeNext",
        description: `BeeNext Plus - ${plan === "MONTHLY" ? "Monthly" : "Yearly"} Plan`,
        order_id: data.orderId,
        prefill: {
          name: user.name,
          email: user.email,
        },
        theme: {
          color: "#E50914",
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          await verifyPayment({
            membershipOrderId: data.membershipOrderId,
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
            plan,
          });
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
          },
        },
      };

      const rzp = new RazorpayConstructor(options);
      rzp.open();
      setLoading(false);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Checkout error occurred.");
      setLoading(false);
    }
  };

  const verifyPayment = async ({
    membershipOrderId,
    razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature,
    plan,
  }: {
    membershipOrderId: string;
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
    plan: PlanType;
  }) => {
    setLoading(true);
    try {
      const res = await fetch("/api/membership/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          membershipOrderId,
          razorpayOrderId,
          razorpayPaymentId,
          razorpaySignature,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Payment verification failed.");
      }

      await refreshUser();
      setSuccessMessage(
        `🎉 Congratulations! Your BeeNext Plus ${plan === "MONTHLY" ? "Monthly" : "Yearly"
        } membership is now active!`
      );

      try {
        const { default: confetti } = await import("canvas-confetti");
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // Confetti is optional
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Payment verification failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-black text-white py-8 sm:py-10 px-4 sm:px-6 lg:px-8 selection:bg-brand-red selection:text-white">
      <div className="mx-auto w-full max-w-[1440px] space-y-8 sm:space-y-10">
        {/* Top Section: Compact Green Membership Status (Left) & Total Membership Taken Card (Right) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          {/* Left: Compact Current Membership Status */}
          <div className="inline-flex items-center gap-2.5 self-start rounded-xl border border-emerald-600/30 dark:border-emerald-500/35 bg-emerald-50 dark:bg-emerald-500/[0.08] px-3.5 py-2 text-left">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600/15 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 shrink-0">
              {isPlusMember || isLifetimePlus ? (
                <Shield className="h-3.5 w-3.5" />
              ) : (
                <Check className="h-3.5 w-3.5" />
              )}
            </span>
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs sm:text-[13px] font-bold text-emerald-950 dark:text-white leading-tight">
                  {isCheckingStatus
                    ? "Checking Membership..."
                    : isPlusMember || isLifetimePlus
                      ? "Active Plus Membership"
                      : "Current Plan: Normal"}
                </span>
                {!isCheckingStatus && (
                  <span className="px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-mono font-bold tracking-wide uppercase leading-none">
                    {isLifetimePlus
                      ? "Lifetime Plus"
                      : isPlusMember
                        ? currentPlan === "MONTHLY"
                          ? "Monthly"
                          : "Yearly"
                        : "Free"}
                  </span>
                )}
              </div>
              <p className="text-[11px] font-mono text-emerald-800/80 dark:text-emerald-200/80 leading-tight">
                {isCheckingStatus
                  ? "Syncing your current plan status..."
                  : isLifetimePlus
                    ? "Complimentary Lifetime Access • No expiration"
                    : isPlusMember
                      ? user?.membershipExpiresAt
                        ? `Valid until ${new Date(user.membershipExpiresAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}${daysLeft !== null ? ` (${daysLeft} days left)` : ""}`
                        : "Active Plus access enabled"
                      : "Free access • Upgrade anytime for full Plus benefits"}
              </p>
            </div>
          </div>

          {/* Right: Compact Total Membership Taken Card */}
          <div
            data-testid="total-membership-taken-card"
            className="inline-flex items-center gap-3 self-start sm:self-auto rounded-xl border border-neutral-200 dark:border-white/[0.08] bg-white dark:bg-brand-card/85 px-4 py-2.5 shadow-sm"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-red/10 border border-brand-red/25 text-brand-red shrink-0">
              <Users className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <span className="block text-[10.5px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 leading-tight">
                Total Membership Taken
              </span>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="text-lg sm:text-xl font-extrabold font-mono tabular-nums text-neutral-900 dark:text-white leading-none">
                  {totalMembershipsTaken}
                </span>

              </div>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              Choose Your <span className="text-brand-red">BEENEXT</span> Plan
            </h1>

          </div>
        </div>

        {/* Limited-Time Year-End Offer Banner (auto-hides on 1 Jan 2027 00:00 IST) */}
        {pricing.offerActive && (
          <div
            data-testid="year-end-offer-banner"
            className="relative overflow-hidden rounded-2xl border border-[#FACC15]/80 bg-[#FEF08A] px-5 py-4 sm:px-6 text-neutral-950 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDE047]/80 border border-[#EAB308]/50 text-neutral-950 shrink-0 mt-0.5 sm:mt-0">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-sm sm:text-base font-extrabold tracking-tight text-neutral-950">
                      {pricing.offerTitle}
                    </h2>
                    <span className="px-2 py-0.5 rounded-full bg-[#FDE047] border border-[#EAB308]/60 text-neutral-950 text-[10px] font-mono font-bold uppercase tracking-wider">
                      Limited Time
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-neutral-800 leading-snug">
                    {pricing.offerDescription}
                  </p>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 self-start sm:self-center rounded-xl border border-[#EAB308]/50 bg-[#FEF9C3] px-3 py-1.5 text-[11px] font-mono font-semibold text-neutral-900 shrink-0">
                <Clock className="h-3.5 w-3.5 text-neutral-800 shrink-0" />
                <span>Valid until 31 Dec 2026</span>
              </div>
            </div>
          </div>
        )}

        {/* Success Alert */}
        {successMessage && (
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-emerald-300 text-sm flex items-center justify-between gap-3">
            <span>{successMessage}</span>
            <button
              type="button"
              onClick={() => setSuccessMessage(null)}
              className="text-neutral-400 hover:text-white text-xs underline font-mono shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="rounded-xl border border-brand-red/50 bg-brand-red/10 p-4 text-brand-red text-sm flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Three Aligned Plans Grid: Normal, Monthly Plus, Yearly Plus */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {/* Card 1: Normal Account */}
          <div
            className={`rounded-2xl border bg-brand-card/75 p-6 flex flex-col justify-between transition-all duration-150 ${currentPlan === "NORMAL"
              ? "border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
              : "border-white/[0.08] hover:border-white/[0.16]"
              }`}
          >
            <div className="space-y-5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-white">Normal Account</h2>
                  {currentPlan === "NORMAL" && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-white/[0.1] border border-white/[0.2] text-white">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                      <span>Current Plan</span>
                    </span>
                  )}
                </div>
                <p className="text-xs text-neutral-400 font-mono">Standard Free Access</p>
              </div>

              <div className="flex items-baseline gap-1.5 pb-4 border-b border-white/[0.07]">
                <span className="text-3xl sm:text-4xl font-extrabold text-white">₹0</span>
                <span className="text-neutral-400 text-xs font-mono">/ free forever</span>
              </div>

              <div className="space-y-2.5">
                {NORMAL_INCLUDED_FEATURES.map((feature, i) => (
                  <div key={`inc-${i}`} className="flex items-start gap-2.5 text-xs text-neutral-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
                {NORMAL_UNAVAILABLE_FEATURES.map((feature, i) => (
                  <div key={`exc-${i}`} className="flex items-start gap-2.5 text-xs text-neutral-500">
                    <X className="h-4 w-4 text-neutral-600 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/[0.06]">
              <div className="w-full py-2.5 px-4 rounded-xl border border-white/[0.08] bg-neutral-950/70 text-neutral-400 font-mono font-medium text-xs text-center select-none">
                {currentPlan === "NORMAL"
                  ? "Your Current Plan"
                  : isPlusMember
                    ? "Base Free Tier"
                    : "Free for All Accounts"}
              </div>
            </div>
          </div>

          {/* Card 2: Monthly Plan */}
          <div
            onClick={() => setSelectedPlan("MONTHLY")}
            className={`rounded-2xl border bg-brand-card/90 p-6 flex flex-col justify-between transition-all duration-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] cursor-pointer ${currentPlan === "MONTHLY" || selectedPlan === "MONTHLY"
                ? "border-brand-red/60"
                : "border-white/[0.1] hover:border-white/[0.22]"
              }`}
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-lg font-bold text-white">Monthly Plan</h2>
                    {currentPlan === "MONTHLY" && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/15 border border-emerald-500/35 text-emerald-400">
                        <Check className="h-3 w-3 stroke-[2.5]" />
                        <span>Current Plan</span>
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-neutral-400 font-mono">30 Days Full Plus Access</p>
                </div>

                <div className="h-5 w-5 rounded-full border border-neutral-600 flex items-center justify-center shrink-0 mt-0.5">
                  {selectedPlan === "MONTHLY" && (
                    <div className="h-2.5 w-2.5 rounded-full bg-brand-red" />
                  )}
                </div>
              </div>

              <div className="space-y-1 pb-4 border-b border-white/[0.07]">
                <div className="flex items-baseline gap-2 flex-wrap">
                  {pricing.MONTHLY.isDiscounted && (
                    <span
                      data-testid="monthly-original-price"
                      className="text-lg sm:text-xl font-bold text-neutral-500 line-through font-mono"
                    >
                      ₹{pricing.MONTHLY.originalPrice}
                    </span>
                  )}
                  <span
                    data-testid="monthly-active-price"
                    className="text-3xl sm:text-4xl font-extrabold text-white"
                  >
                    ₹{pricing.MONTHLY.price}
                  </span>
                  <span className="text-neutral-400 text-xs font-mono">/ month</span>
                  {pricing.MONTHLY.discountBadge && (
                    <span className="text-[11px] font-mono font-bold text-brand-redLight bg-brand-red/15 border border-brand-red/35 px-2 py-0.5 rounded-md uppercase">
                      {pricing.MONTHLY.discountBadge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-neutral-400">{pricing.MONTHLY.tagline}</p>
              </div>

              <div className="space-y-2.5">
                {pricing.MONTHLY.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-neutral-200">
                    <Check className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
                <div className="flex items-start gap-2.5 text-xs text-neutral-200">
                  <Check className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                  <span>Unlimited Job Alert applications &amp; Company Prep</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/[0.06]">
              <button
                type="button"
                disabled={loading}
                onClick={(e) => {
                  e.stopPropagation();
                  handleCheckout("MONTHLY");
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-white/[0.15] hover:border-brand-red/70 text-white font-mono font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading && selectedPlan === "MONTHLY" ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <span>
                      {isPlusMember
                        ? currentPlan === "MONTHLY"
                          ? `Extend for ₹${pricing.MONTHLY.price}`
                          : `Switch to Monthly (₹${pricing.MONTHLY.price})`
                        : "Get Monthly Access"}
                    </span>
                    <ArrowRight className="h-4 w-4 text-brand-red" />
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Card 3: Yearly Plan (Featured) */}
          <div
            onClick={() => setSelectedPlan("YEARLY")}
            className={`rounded-2xl border bg-brand-card p-6 flex flex-col justify-between transition-all duration-150 relative shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] cursor-pointer ${currentPlan === "YEARLY" || selectedPlan === "YEARLY"
                ? "border-brand-red shadow-brand"
                : "border-brand-red/45 hover:border-brand-red"
              }`}
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-lg font-bold text-white flex items-center gap-1.5">
                      <span>Yearly Plan</span>
                      <Sparkles className="h-4 w-4 text-brand-red shrink-0" />
                    </h2>
                    <span className="px-2 py-0.5 rounded-md bg-brand-red text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                      {pricing.YEARLY.discountBadge}
                    </span>
                    {currentPlan === "YEARLY" && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/15 border border-emerald-500/35 text-emerald-400">
                        <Check className="h-3 w-3 stroke-[2.5]" />
                        <span>Current Plan</span>
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-neutral-400 font-mono">365 Days Full Plus Access</p>
                </div>

                <div className="h-5 w-5 rounded-full border border-neutral-600 flex items-center justify-center shrink-0 mt-0.5">
                  {selectedPlan === "YEARLY" && (
                    <div className="h-2.5 w-2.5 rounded-full bg-brand-red" />
                  )}
                </div>
              </div>

              <div className="space-y-1 pb-4 border-b border-white/[0.07]">
                <div className="flex items-baseline gap-2 flex-wrap">
                  {pricing.YEARLY.isDiscounted && (
                    <span
                      data-testid="yearly-original-price"
                      className="text-lg sm:text-xl font-bold text-neutral-500 line-through font-mono"
                    >
                      ₹{pricing.YEARLY.originalPrice}
                    </span>
                  )}
                  <span
                    data-testid="yearly-active-price"
                    className="text-3xl sm:text-4xl font-extrabold text-white"
                  >
                    ₹{pricing.YEARLY.price}
                  </span>
                  <span className="text-neutral-400 text-xs font-mono">/ year</span>
                  <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                    ≈ ₹{pricing.YEARLY.monthlyEquivalent} / month
                  </span>
                </div>
                <p className="text-xs text-neutral-300">{pricing.YEARLY.tagline}</p>
              </div>

              <div className="space-y-2.5">
                {pricing.YEARLY.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-neutral-200">
                    <Check className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
                <div className="flex items-start gap-2.5 text-xs text-neutral-200">
                  <Check className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                  <span>Full Company-wise Preparation &amp; SQL Notes</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-neutral-200">
                  <Check className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                  <span>Unlimited Job Alert applications &amp; Certificate</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/[0.06]">
              <button
                type="button"
                disabled={loading}
                onClick={(e) => {
                  e.stopPropagation();
                  handleCheckout("YEARLY");
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-mono font-bold text-xs sm:text-sm transition-all shadow-brand flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading && selectedPlan === "YEARLY" ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <span>
                      {isPlusMember
                        ? currentPlan === "YEARLY"
                          ? `Extend for ₹${pricing.YEARLY.price} (Yearly)`
                          : "Upgrade to Plus Yearly"
                        : "Upgrade to Plus Yearly"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Feature Comparison Table */}
        <div className="space-y-4 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Compare Normal vs. Plus
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 mt-0.5">
                Clear breakdown of features and capabilities across each tier.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-brand-card/75 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-neutral-950/70 font-mono text-neutral-400">
                    <th className="py-3.5 px-5 sm:px-6 font-semibold">Features &amp; Capabilities</th>
                    <th className="py-3.5 px-4 sm:px-6 font-semibold text-center w-36 sm:w-44">Normal (Free)</th>
                    <th className="py-3.5 px-4 sm:px-6 font-semibold text-center w-36 sm:w-44 text-emerald-400">
                      Plus (Paid)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  <tr>
                    <td className="py-3.5 px-5 sm:px-6 font-medium text-white flex items-center gap-2.5">
                      <Code2 className="h-4 w-4 text-neutral-400 shrink-0" />
                      <span>All {totalProblems} DSA Sheet Coding Problems</span>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-emerald-400">
                      <Check className="h-4 w-4 mx-auto" />
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-emerald-400 font-bold">
                      <Check className="h-4 w-4 mx-auto" />
                    </td>
                  </tr>

                  <tr>
                    <td className="py-3.5 px-5 sm:px-6 font-medium text-white flex items-center gap-2.5">
                      <Zap className="h-4 w-4 text-neutral-400 shrink-0" />
                      <span>Interactive Coding Playground (4 Languages)</span>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-emerald-400">
                      <Check className="h-4 w-4 mx-auto" />
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-emerald-400 font-bold">
                      <Check className="h-4 w-4 mx-auto" />
                    </td>
                  </tr>

                  <tr>
                    <td className="py-3.5 px-5 sm:px-6 font-medium text-white flex items-center gap-2.5">
                      <Clock className="h-4 w-4 text-neutral-400 shrink-0" />
                      <span>Interactive Monaco Code Editor</span>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-neutral-300">
                      <span>View &amp; Type Code</span>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-emerald-400 font-bold">
                      <span>Full Access</span>
                    </td>
                  </tr>

                  <tr className="bg-white/[0.02]">
                    <td className="py-3.5 px-5 sm:px-6 font-semibold text-white flex items-center gap-2.5">
                      <Flame className="h-4 w-4 text-amber-500 shrink-0" />
                      <span>Daily Challenge (1 Free Run &amp; 1 Submit Daily)</span>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-amber-400 font-medium">
                      <span>1 Run + 1 Submit / Day</span>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-emerald-400 font-bold">
                      <span>Unlimited Runs &amp; Submits</span>
                    </td>
                  </tr>

                  <tr className="bg-brand-red/[0.04]">
                    <td className="py-3.5 px-5 sm:px-6 font-semibold text-white flex items-center gap-2.5">
                      <Zap className="h-4 w-4 text-brand-red shrink-0" />
                      <span>Unrestricted Cloud Execution (All {totalProblems} Problems)</span>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-neutral-500">
                      <X className="h-4 w-4 mx-auto" />
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-emerald-400 font-bold">
                      <Check className="h-4 w-4 mx-auto" />
                    </td>
                  </tr>

                  <tr className="bg-brand-red/[0.04]">
                    <td className="py-3.5 px-5 sm:px-6 font-semibold text-white flex items-center gap-2.5">
                      <Code2 className="h-4 w-4 text-brand-red shrink-0" />
                      <span>Hidden Test Suite Submissions &amp; Verdicts (All Problems)</span>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-neutral-500">
                      <X className="h-4 w-4 mx-auto" />
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-emerald-400 font-bold">
                      <Check className="h-4 w-4 mx-auto" />
                    </td>
                  </tr>

                  <tr className="bg-brand-red/[0.04]">
                    <td className="py-3.5 px-5 sm:px-6 font-semibold text-white flex items-center gap-2.5">
                      <BookOpen className="h-4 w-4 text-brand-red shrink-0" />
                      <span>Brute Force &amp; Optimal Written Code</span>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-neutral-500">
                      <X className="h-4 w-4 mx-auto" />
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-emerald-400 font-bold">
                      <Check className="h-4 w-4 mx-auto" />
                    </td>
                  </tr>

                  <tr className="bg-brand-red/[0.04]">
                    <td className="py-3.5 px-5 sm:px-6 font-semibold text-white flex items-center gap-2.5">
                      <BookOpen className="h-4 w-4 text-brand-red shrink-0" />
                      <span>Protected PDF Study Notes &amp; Company Preparation</span>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-neutral-500">
                      <X className="h-4 w-4 mx-auto" />
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-emerald-400 font-bold">
                      <Check className="h-4 w-4 mx-auto" />
                    </td>
                  </tr>

                  <tr className="bg-brand-red/[0.04]">
                    <td className="py-3.5 px-5 sm:px-6 font-semibold text-white flex items-center gap-2.5">
                      <Briefcase className="h-4 w-4 text-brand-red shrink-0" />
                      <span>Job Alerts &amp; Official Application Links</span>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-neutral-300">
                      <span>1 Free Application</span>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-emerald-400 font-bold">
                      <span>Unlimited Applications</span>
                    </td>
                  </tr>

                  <tr className="bg-brand-red/[0.04]">
                    <td className="py-3.5 px-5 sm:px-6 font-semibold text-white flex items-center gap-2.5">
                      <Award className="h-4 w-4 text-brand-red shrink-0" />
                      <span>DSA Completion Certificate Eligibility (≥85%)</span>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-neutral-500">
                      <X className="h-4 w-4 mx-auto" />
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 text-center text-emerald-400 font-bold">
                      <Check className="h-4 w-4 mx-auto" />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Security & Guarantee Notes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs text-neutral-400">
          <div className="p-4 rounded-xl bg-neutral-950/70 border border-white/[0.08] flex items-start gap-3">
            <Shield className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block font-mono">Secure Payment</strong>
              <span>Encrypted checkout processed through Razorpay Standard.</span>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-neutral-950/70 border border-white/[0.08] flex items-start gap-3">
            <Calendar className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block font-mono">Extend Anytime</strong>
              <span>Renewing while active extends directly from your current expiry.</span>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-neutral-950/70 border border-white/[0.08] flex items-start gap-3">
            <Award className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block font-mono">No Certificate Fee</strong>
              <span>Eligible Plus members receive their completion certificate free of charge.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
