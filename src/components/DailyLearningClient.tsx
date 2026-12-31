"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  Award,
  ChevronDown,
  BookOpen,
  Calendar,
  Clock,
  Sparkles,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import type { DailyLearningPayload } from "@/lib/dailyLearning";

interface DailyLearningClientProps {
  initialData: DailyLearningPayload;
}

const ANNUAL_REWARD_TARGET = 365;

function formatISTDisplayDate(dateStr?: string): string | null {
  if (!dateStr) return null;
  const parts = dateStr.split("-").map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return null;
  const [y, m, d] = parts;
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (isNaN(dt.getTime())) return null;
  return dt.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function DailyLearningClient({ initialData }: DailyLearningClientProps) {
  const { user, loading: authLoading, updateUserLocal } = useAuth();
  const [data, setData] = useState<DailyLearningPayload>(initialData);
  const [submitting, setSubmitting] = useState(false);
  const [authNotice, setAuthNotice] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rulesExpanded, setRulesExpanded] = useState(false);
  const hasHydratedForUserRef = useRef<string | null>(null);
  const isSubmittingRef = useRef(false);

  const fetchLatestDailyLearning = useCallback(async () => {
    try {
      const res = await fetch("/api/daily-learning", { cache: "no-store" });
      if (res.ok) {
        const json: DailyLearningPayload = await res.json();
        setData(json);
        if (json.isAuthenticated) {
          updateUserLocal({
            learningScore: json.learningScore,
            isDailyLearningReadToday: json.isReadToday,
            dailyLearningDate: json.todayDate,
          });
        }
      }
    } catch (err) {
      console.error("Failed to refresh daily learning:", err);
    }
  }, [updateUserLocal]);

  // Hydrate Learning Score & read state directly from AuthContext (zero extra API call / DB query!)
  // Falls back to GET /api/daily-learning only if AuthContext doesn't have fresh data for today's IST date.
  useEffect(() => {
    if (authLoading) return;
    setAuthNotice(false);

    const currentUserId = user?.id ?? null;

    if (!currentUserId) {
      hasHydratedForUserRef.current = null;
      setData((prev) =>
        prev.isAuthenticated || prev.isReadToday || prev.learningScore !== 0
          ? { ...prev, isAuthenticated: false, isReadToday: false, learningScore: 0 }
          : prev
      );
      return;
    }

    if (
      typeof user?.learningScore === "number" &&
      typeof user?.isDailyLearningReadToday === "boolean" &&
      user?.dailyLearningDate === data.todayDate
    ) {
      hasHydratedForUserRef.current = currentUserId;
      setData((prev) =>
        prev.isAuthenticated &&
        prev.learningScore === user.learningScore &&
        prev.isReadToday === user.isDailyLearningReadToday
          ? prev
          : {
              ...prev,
              isAuthenticated: true,
              learningScore: user.learningScore!,
              isReadToday: user.isDailyLearningReadToday!,
            }
      );
      return;
    }

    if (hasHydratedForUserRef.current === currentUserId) return;
    hasHydratedForUserRef.current = currentUserId;
    fetchLatestDailyLearning();
  }, [
    user?.id,
    user?.learningScore,
    user?.isDailyLearningReadToday,
    user?.dailyLearningDate,
    authLoading,
    data.todayDate,
    fetchLatestDailyLearning,
  ]);

  // Automatically roll over to the new question right after midnight IST
  // and re-check if the browser tab wakes up past midnight IST
  useEffect(() => {
    if (!data.midnightIST) return;

    const getClientISTDate = () =>
      new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date());

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === "hidden") return;
      if (getClientISTDate() !== data.todayDate || Date.now() >= new Date(data.midnightIST).getTime()) {
        fetchLatestDailyLearning();
      }
    };

    // Immediately sync if ISR page crossed midnight IST before hydration
    if (getClientISTDate() !== data.todayDate) {
      fetchLatestDailyLearning();
    }

    window.addEventListener("focus", handleVisibilityOrFocus);
    document.addEventListener("visibilitychange", handleVisibilityOrFocus);

    const msUntilMidnight = new Date(data.midnightIST).getTime() - Date.now();
    const delay =
      msUntilMidnight <= 0 ? 2000 : Math.min(msUntilMidnight + 1000, 86_400_000);

    const timer = setTimeout(() => {
      fetchLatestDailyLearning();
    }, delay);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", handleVisibilityOrFocus);
      document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
    };
  }, [data.midnightIST, data.todayDate, fetchLatestDailyLearning]);

  const handleMarkAsRead = async () => {
    if (data.isReadToday || isSubmittingRef.current) return;

    if (!user) {
      setAuthNotice(true);
      return;
    }

    // Snapshot for instant rollback if server request fails
    const prevIsReadToday = data.isReadToday;
    const prevLearningScore = data.learningScore;
    const optimisticScore = prevLearningScore + 1;

    isSubmittingRef.current = true;
    setSubmitting(true);
    setError(null);
    setAuthNotice(false);

    // Optimistic UI update: immediately mark as read & increment score
    setData((prev) => ({
      ...prev,
      isReadToday: true,
      learningScore: optimisticScore,
      isAuthenticated: true,
    }));
    updateUserLocal({
      learningScore: optimisticScore,
      isDailyLearningReadToday: true,
      dailyLearningDate: data.todayDate,
    });

    try {
      const res = await fetch("/api/daily-learning/read", {
        method: "POST",
      });

      if (res.status === 401) {
        // Roll back optimistic state
        setData((prev) => ({
          ...prev,
          isReadToday: prevIsReadToday,
          learningScore: prevLearningScore,
        }));
        updateUserLocal({
          learningScore: prevLearningScore,
          isDailyLearningReadToday: prevIsReadToday,
          dailyLearningDate: data.todayDate,
        });
        setAuthNotice(true);
        return;
      }

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        // Roll back optimistic state
        setData((prev) => ({
          ...prev,
          isReadToday: prevIsReadToday,
          learningScore: prevLearningScore,
        }));
        updateUserLocal({
          learningScore: prevLearningScore,
          isDailyLearningReadToday: prevIsReadToday,
          dailyLearningDate: data.todayDate,
        });
        setError(body.error || "Could not update learning progress. Please try again.");
        return;
      }

      const result: {
        isReadToday: boolean;
        learningScore: number;
        awarded?: boolean;
        todayDate?: string;
      } = await res.json();

      // Reconcile to authoritative server state (handles cross-tab already-read cleanly)
      setData((prev) => ({
        ...prev,
        isReadToday: result.isReadToday,
        learningScore: result.learningScore,
        todayDate: result.todayDate || prev.todayDate,
        isAuthenticated: true,
      }));
      updateUserLocal({
        learningScore: result.learningScore,
        isDailyLearningReadToday: result.isReadToday,
        dailyLearningDate: result.todayDate || data.todayDate,
      });

      if (result.awarded) {
        import("canvas-confetti")
          .then((mod) => {
            mod.default({
              particleCount: 50,
              spread: 60,
              origin: { y: 0.7 },
              colors: ["#E52532", "#FFFFFF"],
            });
          })
          .catch(() => {});
      }
    } catch (err) {
      console.error("Error marking daily learning as read:", err);
      // Roll back optimistic state on network failure
      setData((prev) => ({
        ...prev,
        isReadToday: prevIsReadToday,
        learningScore: prevLearningScore,
      }));
      updateUserLocal({
        learningScore: prevLearningScore,
        isDailyLearningReadToday: prevIsReadToday,
        dailyLearningDate: data.todayDate,
      });
      setError("Network error while saving progress. Please try again.");
    } finally {
      isSubmittingRef.current = false;
      setSubmitting(false);
    }
  };

  const { question, isReadToday, learningScore, todayDate } = data;
  const isSyncingPersonalState = Boolean(user?.id) && !data.isAuthenticated;
  const displayDate = formatISTDisplayDate(todayDate);
  const progressPercent = Math.min(100, Math.round((learningScore / ANNUAL_REWARD_TARGET) * 100));

  return (
    <div className="min-h-screen bg-brand-black text-white py-6 sm:py-8 px-4 sm:px-6 lg:px-8 selection:bg-brand-red selection:text-white">
      <div className="mx-auto w-full max-w-[1440px] space-y-6">
        {/* Top Header Bar */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/[0.08] pb-5">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Daily <span className="text-brand-red">Learning</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400">
              Build your core technical interview fundamentals with one focused concept each day.
            </p>
          </div>

          {displayDate && (
            <div className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-white/[0.08] bg-brand-card px-3 py-1.5 text-xs font-mono text-neutral-300 shrink-0">
              <Calendar className="h-3.5 w-3.5 text-brand-red shrink-0" />
              <span className="tabular-nums">{displayDate}</span>
            </div>
          )}
        </header>

        {/* Main 2-Column Balanced Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Primary Reading Card */}
          <article className="lg:col-span-8 rounded-2xl border border-brand-border bg-brand-card p-5 sm:p-7 space-y-6 shadow-card">
            {/* Meta Row: Subject Pill + Completion Status */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-brand-red/10 border border-brand-red/30 text-brand-redLight text-xs font-mono font-semibold tracking-wide">
                <BookOpen className="h-3.5 w-3.5 text-brand-red shrink-0" />
                <span>{question.subject}</span>
              </span>

              {isReadToday ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono font-semibold">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  <span>Completed Today</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-neutral-400 text-[11px] font-mono font-medium">
                  <Clock className="h-3 w-3 shrink-0" />
                  <span>Today&apos;s Concept</span>
                </span>
              )}
            </div>

            {/* Question Heading */}
            <h2 className="text-xl sm:text-2xl lg:text-[26px] font-bold tracking-tight text-white leading-[1.3]">
              {question.question}
            </h2>

            {/* Answer Panel */}
            <div className="space-y-2.5">
              <h3 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-neutral-400">
                Answer
              </h3>
              <div className="rounded-xl border border-white/[0.07] border-l-2 border-l-brand-red bg-brand-black/55 p-4 sm:p-5">
                <p className="text-sm sm:text-[15.5px] text-neutral-100 leading-[1.75]">
                  {question.answer}
                </p>
              </div>
            </div>

            {/* Key Takeaways */}
            {question.keyPoints.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-neutral-400">
                  Key Takeaways
                </h3>
                <ul className="space-y-2.5">
                  {question.keyPoints.map((point, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-brand-black/35 px-3.5 py-3 text-xs sm:text-sm text-neutral-200 leading-relaxed"
                    >
                      <span
                        className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-brand-red/12 border border-brand-red/25 text-[10px] font-mono font-bold text-brand-redLight tabular-nums"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Action Footer */}
            <div className="border-t border-white/[0.08] pt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {isReadToday ? (
                  <button
                    type="button"
                    disabled
                    data-testid="mark-as-read-btn"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 border border-emerald-500 text-white text-sm font-semibold cursor-default"
                  >
                    <Check className="h-4 w-4 stroke-[2.5]" />
                    <span>Marked as Read</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleMarkAsRead}
                    disabled={submitting || isSyncingPersonalState}
                    data-testid="mark-as-read-btn"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-sm font-semibold shadow-brand transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Mark as Read</span>
                      </>
                    )}
                  </button>
                )}

                {authNotice && (
                  <p className="text-xs sm:text-sm text-neutral-300">
                    Please{" "}
                    <Link
                      href="/login?from=/learn"
                      className="text-brand-redLight hover:underline font-semibold"
                    >
                      sign in
                    </Link>{" "}
                    to save your Learning Score.
                  </p>
                )}

                {error && (
                  <p
                    role="alert"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-red-300"
                  >
                    <AlertCircle className="h-4 w-4 text-brand-red shrink-0" />
                    <span>{error}</span>
                  </p>
                )}
              </div>

              {isReadToday ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span>+1 point recorded for today</span>
                </span>
              ) : (
                <span className="text-xs font-mono text-neutral-500">
                  +1 point on completion
                </span>
              )}
            </div>
          </article>

          {/* Right Rail: Learning Score & Collapsible Rules */}
          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
            {/* Learning Score Card */}
            <div
              data-testid="learning-score"
              className="rounded-2xl border border-brand-border bg-brand-card p-5 space-y-4 shadow-card"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand-red/25 bg-brand-red/10 text-brand-red">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                      Learning Score
                    </span>
                    <span className="block text-[11px] text-neutral-500">
                      Annual target: {ANNUAL_REWARD_TARGET} pts
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono tabular-nums text-white leading-none">
                  {isSyncingPersonalState ? "…" : learningScore}
                </span>
                <span className="text-sm font-mono text-neutral-500">
                  / {ANNUAL_REWARD_TARGET}
                </span>
              </div>

              <div className="space-y-2">
                <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-800">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isReadToday ? "bg-emerald-500" : "bg-brand-red"
                    }`}
                    style={{ width: `${isSyncingPersonalState ? 0 : progressPercent}%` }}
                  />
                </div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="text-neutral-400">
                    {isSyncingPersonalState
                      ? "Syncing…"
                      : `${Math.max(0, ANNUAL_REWARD_TARGET - learningScore)} pts to goodies`}
                  </span>
                  <span className="text-neutral-300 tabular-nums">
                    {isSyncingPersonalState ? "—" : `${progressPercent}%`}
                  </span>
                </div>
              </div>

              <div className="border-t border-white/[0.06] pt-3 flex items-center justify-between gap-2 text-[11px] font-mono text-neutral-400">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3 w-3 text-neutral-500 shrink-0" />
                  <span>Rotates 12:00 AM IST</span>
                </span>
                <span className={isReadToday ? "text-emerald-400 font-semibold" : "text-neutral-400"}>
                  {isReadToday ? "Read" : "Unread"}
                </span>
              </div>
            </div>

            {/* Collapsible Learning Rules & Rewards Card */}
            <section
              aria-labelledby="learning-rules-heading"
              className="w-full rounded-2xl border border-brand-border bg-brand-card overflow-hidden"
            >
              <button
                type="button"
                id="learning-rules-heading"
                aria-expanded={rulesExpanded}
                aria-controls="learning-rules-content"
                onClick={() => setRulesExpanded((prev) => !prev)}
                className="w-full flex items-center justify-between gap-3 px-5 py-3.5 text-left hover:bg-white/[0.03] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-red/60 cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Sparkles className="h-4 w-4 text-brand-red shrink-0" aria-hidden="true" />
                  <h2 className="text-sm font-bold tracking-tight text-white truncate">
                    Learning <span className="text-brand-red">Rules &amp; Rewards</span>
                  </h2>
                </div>

                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform duration-300 ease-in-out ${
                    rulesExpanded ? "rotate-180 text-brand-red" : "rotate-0 text-neutral-400"
                  }`}
                  aria-hidden="true"
                />
              </button>

              <div
                id="learning-rules-content"
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                  rulesExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden min-h-0">
                  <div className="border-t border-white/[0.08] px-5 pt-3.5 pb-4 space-y-3">
                    <div className="inline-flex items-center gap-1.5 rounded-md border border-brand-red/40 bg-brand-red/10 px-2.5 py-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-red shrink-0" aria-hidden="true" />
                      <span className="text-[11px] font-mono font-bold tracking-wide text-white">
                        <span className="text-brand-red">365</span> Points = Exclusive BEENEXT<span className="text-brand-red">&gt;</span> Goodies
                      </span>
                    </div>

                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-xs text-neutral-200 leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-red shrink-0" aria-hidden="true" />
                        <span>One new theoretical question with its answer is published every day at 12:00 AM IST.</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-neutral-200 leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-red shrink-0" aria-hidden="true" />
                        <span>Read and understand the question to improve your technical knowledge.</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-neutral-200 leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-red shrink-0" aria-hidden="true" />
                        <span>
                          Click the <strong className="font-semibold text-white">Mark as Read</strong> button after completing your daily learning.
                        </span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-neutral-200 leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-red shrink-0" aria-hidden="true" />
                        <span>Your Learning Score increases by 1 for every daily question marked as read.</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-neutral-200 leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-red shrink-0" aria-hidden="true" />
                        <span>You can earn a maximum of one point per day.</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-neutral-200 leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-red shrink-0" aria-hidden="true" />
                        <span>At the end of December 31 every year, the Learning Score resets to 0 for the new year.</span>
                      </li>
                      <li className="flex items-start gap-2 rounded-lg border border-brand-red/30 bg-brand-red/10 px-2.5 py-2 text-xs text-white leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-red shrink-0" aria-hidden="true" />
                        <span>
                          Students who achieve a Learning Score of{" "}
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-brand-red text-white font-mono font-bold text-[11px]">
                            365
                          </span>{" "}
                          unlock the opportunity to claim exclusive BEENEXT<span className="text-brand-red">&gt;</span> goodies.
                        </span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-neutral-200 leading-relaxed">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-red shrink-0" aria-hidden="true" />
                        <span>
                          Eligible students will receive an <strong className="font-semibold text-white">Order Goodies</strong> option, allowing them to claim BEENEXT<span className="text-brand-red">&gt;</span> goodies delivered to their provided address.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
