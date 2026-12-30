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
  YEARLY_SAVINGS_VS_MONTHLY,
} from "@/lib/membership";
import {
  Check,
  X,
  Zap,
  Shield,
  Clock,
  ArrowRight,
  AlertCircle,
  Award,
  Code2,
  BookOpen,
  Briefcase,
  Flame,
  Users,
  Crown,
  Lock,
} from "lucide-react";

const buildNormalIncludedFeatures = (problemCount: number) => [
  `Access to all ${problemCount} DSA Sheet coding problems`,
  "Interactive Monaco code editor (4 languages)",
  "1 free Run & 1 free Submit daily on Daily Challenge",
  "Progress tracking & activity heatmap",
  "Browse Job Alerts & 1 free job application",
];

const NORMAL_UNAVAILABLE_FEATURES = [
  "Unlimited cloud execution & submissions",
  "Brute Force & Optimal written solutions",
  "Protected PDF Study Notes & Company Prep",
  "Unlimited job applications & certificate",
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
  const router = useRouter();
  const { user, loading: authLoading, isPlusMember, refreshUser } = useAuth();

  const [loadingPlan, setLoadingPlan] = useState<PlanType | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [totalMembershipsTaken, setTotalMembershipsTaken] = useState<number>(
    () => initialTotalMemberships ?? getDeterministicMembershipsCount()
  );

  useEffect(() => {
    const syncCount = () => setTotalMembershipsTaken(getDeterministicMembershipsCount());
    syncCount();
    const interval = setInterval(syncCount, 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const pricing = getEffectiveMembershipPricing();
  const normalIncluded = buildNormalIncludedFeatures(totalProblems);

  const currentPlan: CurrentMembershipPlan | null = authLoading
    ? (initialCurrentPlan ?? (user ? determineUserCurrentPlan(user) : null))
    : user
      ? (user.currentPlan ?? determineUserCurrentPlan(user))
      : null;

  const isCheckingStatus = authLoading && !user && !initialCurrentPlan;
  const isLifetimePlus = Boolean(user?.role === "ADMIN" || currentPlan === "LIFETIME_PLUS");

  const daysLeft = (() => {
    if (!user?.membershipExpiresAt) return null;
    const diff = new Date(user.membershipExpiresAt).getTime() - Date.now();
    if (diff <= 0) return 0;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  })();

  const handleCheckout = async (plan: PlanType) => {
    setError(null);
    setSuccessMessage(null);

    if (!user) {
      router.push("/login?redirect=/membership");
      return;
    }

    setLoadingPlan(plan);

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

      const RazorpayConstructor = (
        typeof window !== "undefined"
          ? (window as unknown as {
              Razorpay?: new (opts: Record<string, unknown>) => { open: () => void };
            }).Razorpay
          : undefined
      );

      if (!RazorpayConstructor) {
        throw new Error("Razorpay checkout is unavailable. Please reload the page and try again.");
      }

      const options = {
        key: data.keyId,
        amount: data.amount * 100,
        currency: data.currency || "INR",
        name: "BEENEXT>",
        description: `BEENEXT> Plus - ${plan === "MONTHLY" ? "Monthly (30 Days)" : "Yearly (365 Days)"}`,
        order_id: data.orderId,
        prefill: {
          name: user.name,
          email: user.email,
        },
        theme: {
          color: "#E52532",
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
            setLoadingPlan(null);
          },
        },
      };

      const rzp = new RazorpayConstructor(options);
      rzp.open();
      setLoadingPlan(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Checkout error occurred.");
      setLoadingPlan(null);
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
    setLoadingPlan(plan);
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
        `Your BEENEXT> Plus ${plan === "MONTHLY" ? "Monthly" : "Yearly"} membership is now active.`
      );

      try {
        const { default: confetti } = await import("canvas-confetti");
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
      } catch {
        // optional
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Payment verification failed.");
    } finally {
      setLoadingPlan(null);
    }
  };

  const comparisonRows: Array<{
    icon: React.ComponentType<{ className?: string }>;
    label: string;
    normal: string | boolean;
    plus: string | boolean;
  }> = [
    { icon: Code2, label: `All ${totalProblems} DSA Sheet coding problems`, normal: true, plus: true },
    { icon: Zap, label: "Interactive coding playground (4 languages)", normal: "View & edit", plus: "Full access" },
    { icon: Flame, label: "Daily Challenge runs & submissions", normal: "1 Run + 1 Submit / day", plus: "Unlimited" },
    { icon: Zap, label: "Cloud code execution across all problems", normal: false, plus: true },
    { icon: Code2, label: "Hidden test cases & verdicts", normal: false, plus: true },
    { icon: BookOpen, label: "Brute Force & Optimal written solutions", normal: false, plus: true },
    { icon: BookOpen, label: "Study Notes & Company Preparation PDFs", normal: "Preview PDFs", plus: "Full library" },
    { icon: Briefcase, label: "Job Alerts & official application links", normal: "1 free apply", plus: "Unlimited" },
    { icon: Award, label: "DSA completion certificate eligibility (≥85%)", normal: false, plus: true },
  ];

  const renderCell = (value: string | boolean, isPlus: boolean) => {
    if (typeof value === "boolean") {
      return value ? (
        <Check className={`h-4 w-4 mx-auto ${isPlus ? "text-emerald-400" : "text-neutral-300"}`} />
      ) : (
        <X className="h-4 w-4 mx-auto text-neutral-600" />
      );
    }
    return (
      <span className={isPlus ? "font-semibold text-emerald-300" : "text-neutral-400"}>
        {value}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-brand-black text-white py-8 sm:py-10 px-4 sm:px-6 lg:px-8 selection:bg-brand-red selection:text-white">
      <div className="mx-auto w-full max-w-[1440px] space-y-8 sm:space-y-10">
        {/* Top Status Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="inline-flex items-center gap-3 self-start rounded-xl border border-emerald-500/30 bg-emerald-500/[0.07] px-4 py-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400 shrink-0">
              {isPlusMember || isLifetimePlus ? (
                <Crown className="h-4 w-4" />
              ) : (
                <Shield className="h-4 w-4" />
              )}
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs sm:text-[13px] font-semibold text-white">
                  {isCheckingStatus
                    ? "Checking membership..."
                    : isLifetimePlus
                      ? "Lifetime Plus Membership"
                      : isPlusMember
                        ? "Active Plus Membership"
                        : "Current Plan: Normal"}
                </span>
                {!isCheckingStatus && (
                  <span className="rounded-full bg-emerald-500/20 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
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
              <p className="text-[11px] text-emerald-200/80 mt-0.5">
                {isCheckingStatus
                  ? "Syncing your subscription status..."
                  : isLifetimePlus
                    ? "Complimentary Lifetime Access • No expiration"
                    : isPlusMember
                      ? user?.membershipExpiresAt
                        ? `Valid until ${new Date(user.membershipExpiresAt).toLocaleDateString(
                            "en-IN",
                            { day: "numeric", month: "short", year: "numeric" }
                          )}${daysLeft !== null ? ` (${daysLeft} days left)` : ""}`
                        : "Active Plus access enabled"
                      : "Free access • Upgrade anytime for full Plus benefits"}
              </p>
            </div>
          </div>

          <div
            data-testid="total-membership-taken-card"
            className="inline-flex items-center gap-3 self-start sm:self-auto rounded-xl border border-white/[0.08] bg-brand-card px-4 py-2.5"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-red/30 bg-brand-red/15 text-brand-red shrink-0">
              <Users className="h-4 w-4" />
            </div>
            <div>
              <span className="block text-[10.5px] font-medium uppercase tracking-wider text-brand-muted">
                Total Memberships Taken
              </span>
              <span className="text-lg font-bold tabular-nums text-white leading-tight">
                {totalMembershipsTaken}
              </span>
            </div>
          </div>
        </div>

        {/* Page Heading */}
        <header className="text-center max-w-2xl mx-auto space-y-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-red">
            Simple, Transparent Pricing
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Choose Your BEENEXT<span className="text-brand-red">&gt;</span> Plan
          </h1>
          <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
            One-time payments with no automatic renewal. Upgrade anytime to unlock full coding
            execution, written solutions, study notes, and placement resources.
          </p>
        </header>

        {/* Feedback Alerts */}
        {successMessage && (
          <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-emerald-300 text-xs sm:text-sm flex items-center justify-between gap-3">
            <span>{successMessage}</span>
            <button
              type="button"
              onClick={() => setSuccessMessage(null)}
              className="text-emerald-200/70 hover:text-white text-xs underline shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-red-300 text-xs sm:text-sm flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Pricing Cards Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {/* Card 1: Normal */}
          <div
            className={`rounded-2xl border bg-brand-card p-6 flex flex-col justify-between transition-colors ${
              currentPlan === "NORMAL"
                ? "border-white/25"
                : "border-white/[0.08] hover:border-white/[0.16]"
            }`}
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <h2 className="text-lg font-bold text-white">Normal</h2>
                  <p className="text-xs text-brand-muted">Free starter access</p>
                </div>
                {currentPlan === "NORMAL" && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/[0.08] px-2.5 py-0.5 text-[10.5px] font-semibold text-white shrink-0">
                    <Check className="h-3 w-3" />
                    Current Plan
                  </span>
                )}
              </div>

              <div className="pb-5 border-b border-white/[0.07]">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tracking-tight text-white tabular-nums">
                    ₹0
                  </span>
                  <span className="text-xs text-brand-muted">/ free forever</span>
                </div>
                <p className="text-xs text-brand-subtle mt-1.5">
                  Start exploring problems and tracking progress
                </p>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-[13px]">
                {normalIncluded.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-neutral-200">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
                {NORMAL_UNAVAILABLE_FEATURES.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-neutral-500">
                    <X className="h-4 w-4 text-neutral-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-white/[0.06]">
              <div className="w-full rounded-xl border border-white/[0.08] bg-brand-black/70 py-2.5 px-4 text-center text-xs font-medium text-brand-muted">
                {currentPlan === "NORMAL"
                  ? "Your Current Plan"
                  : isPlusMember || isLifetimePlus
                    ? "Included Free Tier"
                    : "Free for All Accounts"}
              </div>
            </div>
          </div>

          {/* Card 2: Monthly Plus */}
          <div
            className={`rounded-2xl border bg-brand-card p-6 flex flex-col justify-between transition-colors ${
              currentPlan === "MONTHLY"
                ? "border-emerald-500/45"
                : "border-white/[0.1] hover:border-white/[0.22]"
            }`}
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <h2 className="text-lg font-bold text-white">{pricing.MONTHLY.name}</h2>
                  <p className="text-xs text-brand-muted">
                    {pricing.MONTHLY.durationDays} days full access
                  </p>
                </div>
                {currentPlan === "MONTHLY" && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-300 shrink-0">
                    <Check className="h-3 w-3" />
                    Current Plan
                  </span>
                )}
              </div>

              <div className="pb-5 border-b border-white/[0.07]">
                <div className="flex items-baseline gap-1.5">
                  <span
                    data-testid="monthly-active-price"
                    className="text-4xl font-extrabold tracking-tight text-white tabular-nums"
                  >
                    ₹{pricing.MONTHLY.price}
                  </span>
                  <span className="text-xs text-brand-muted">/ 30 days</span>
                </div>
                <p className="text-xs text-brand-subtle mt-1.5">{pricing.MONTHLY.tagline}</p>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-[13px]">
                {pricing.MONTHLY.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-neutral-200">
                    <Check className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-white/[0.06]">
              {isLifetimePlus ? (
                <div className="w-full rounded-xl border border-emerald-500/25 bg-emerald-500/10 py-2.5 px-4 text-center text-xs font-semibold text-emerald-300">
                  Included in Lifetime Plus
                </div>
              ) : (
                <button
                  type="button"
                  disabled={loadingPlan !== null}
                  onClick={() => handleCheckout("MONTHLY")}
                  className="w-full rounded-xl border border-white/[0.15] bg-neutral-900 hover:bg-neutral-800 hover:border-brand-red/60 py-2.5 px-4 text-xs sm:text-sm font-semibold text-white transition flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loadingPlan === "MONTHLY" ? (
                    <span>Processing...</span>
                  ) : (
                    <>
                      <span>
                        {!user
                          ? `Get Monthly Plus (₹${pricing.MONTHLY.price})`
                          : currentPlan === "MONTHLY"
                            ? `Extend 30 Days (₹${pricing.MONTHLY.price})`
                            : `Choose Monthly (₹${pricing.MONTHLY.price})`}
                      </span>
                      <ArrowRight className="h-4 w-4 text-brand-red" />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Card 3: Yearly Plus (Prominent Best Value) */}
          <div
            className={`relative rounded-2xl border bg-brand-card p-6 flex flex-col justify-between shadow-brand transition-colors ${
              currentPlan === "YEARLY" || isLifetimePlus
                ? "border-emerald-500/45"
                : "border-brand-red/70"
            }`}
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-lg font-bold text-white">{pricing.YEARLY.name}</h2>
                    <span className="rounded-full bg-brand-red px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                      Best Value
                    </span>
                  </div>
                  <p className="text-xs text-brand-muted">
                    {pricing.YEARLY.durationDays} days full access
                  </p>
                </div>
                {(currentPlan === "YEARLY" || isLifetimePlus) && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-300 shrink-0">
                    <Check className="h-3 w-3" />
                    {isLifetimePlus ? "Lifetime" : "Current Plan"}
                  </span>
                )}
              </div>

              <div className="pb-5 border-b border-white/[0.07] space-y-2">
                <div className="flex items-baseline gap-1.5 flex-wrap">
                  <span
                    data-testid="yearly-active-price"
                    className="text-4xl font-extrabold tracking-tight text-white tabular-nums"
                  >
                    ₹{pricing.YEARLY.price}
                  </span>
                  <span className="text-xs text-brand-muted">/ 365 days</span>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                    Save ₹{YEARLY_SAVINGS_VS_MONTHLY} vs. 12 monthly plans
                  </span>
                  <span className="text-[11px] text-brand-subtle tabular-nums">
                    ≈ ₹{pricing.YEARLY.monthlyEquivalent}/mo
                  </span>
                </div>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-[13px]">
                {pricing.YEARLY.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-neutral-100">
                    <Check className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
                <li className="flex items-start gap-2.5 text-neutral-200">
                  <Check className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                  <span>Full Study Notes &amp; Company Preparation PDFs</span>
                </li>
                <li className="flex items-start gap-2.5 text-neutral-200">
                  <Check className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                  <span>Unlimited cloud execution &amp; job applications</span>
                </li>
                <li className="flex items-start gap-2.5 text-neutral-200">
                  <Check className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                  <span>DSA completion certificate eligibility (≥85%)</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-white/[0.06]">
              {isLifetimePlus ? (
                <div className="w-full rounded-xl border border-emerald-500/25 bg-emerald-500/10 py-2.5 px-4 text-center text-xs font-semibold text-emerald-300">
                  Active Lifetime Plus Access
                </div>
              ) : (
                <button
                  type="button"
                  disabled={loadingPlan !== null}
                  onClick={() => handleCheckout("YEARLY")}
                  className="w-full rounded-xl bg-brand-red hover:bg-brand-redHover py-2.5 px-4 text-xs sm:text-sm font-semibold text-white transition shadow-brand flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loadingPlan === "YEARLY" ? (
                    <span>Processing...</span>
                  ) : (
                    <>
                      <span>
                        {!user
                          ? `Get Yearly Plus (₹${pricing.YEARLY.price})`
                          : currentPlan === "YEARLY"
                            ? `Extend 365 Days (₹${pricing.YEARLY.price})`
                            : `Upgrade to Yearly (₹${pricing.YEARLY.price})`}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Feature Comparison Table */}
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Compare Normal vs. Plus
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted">
              Clear breakdown of what is included in each tier.
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-brand-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/[0.08] bg-brand-black/60 text-brand-muted text-[11px] sm:text-xs uppercase tracking-wider">
                    <th className="py-3.5 px-5 sm:px-6 font-semibold">Feature</th>
                    <th className="py-3.5 px-4 sm:px-6 font-semibold text-center w-40">
                      Normal (₹0)
                    </th>
                    <th className="py-3.5 px-4 sm:px-6 font-semibold text-center w-44 text-emerald-400">
                      Plus (₹99 / ₹999)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05]">
                  {comparisonRows.map((row) => {
                    const Icon = row.icon;
                    return (
                      <tr key={row.label} className="hover:bg-white/[0.02] transition">
                        <td className="py-3.5 px-5 sm:px-6 text-neutral-100">
                          <div className="flex items-center gap-2.5">
                            <Icon className="h-4 w-4 text-brand-subtle shrink-0" />
                            <span>{row.label}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 sm:px-6 text-center whitespace-nowrap">
                          {renderCell(row.normal, false)}
                        </td>
                        <td className="py-3.5 px-4 sm:px-6 text-center whitespace-nowrap">
                          {renderCell(row.plus, true)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Trust & Billing Info Strip */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-xl border border-white/[0.08] bg-brand-card/70 p-4 flex items-start gap-3">
            <Shield className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-semibold text-white">Secure Razorpay Checkout</p>
              <p className="text-brand-muted leading-relaxed">
                All payments are verified server-side against Razorpay before activating access.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-brand-card/70 p-4 flex items-start gap-3">
            <Clock className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-semibold text-white">One-Time Payment</p>
              <p className="text-brand-muted leading-relaxed">
                No automatic recurring charges. Renew or extend only when you choose.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-brand-card/70 p-4 flex items-start gap-3">
            <Lock className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-semibold text-white">Instant Activation</p>
              <p className="text-brand-muted leading-relaxed">
                Extending an active plan adds 30 or 365 days on top of your existing expiry date.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
