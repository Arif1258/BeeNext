"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Check, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import type { DailyLearningPayload } from "@/lib/dailyLearning";

interface DailyLearningClientProps {
  initialData: DailyLearningPayload;
}

export default function DailyLearningClient({ initialData }: DailyLearningClientProps) {
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState<DailyLearningPayload>(initialData);
  const [submitting, setSubmitting] = useState(false);
  const [authNotice, setAuthNotice] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setData(initialData);
  }, [initialData]);

  const fetchLatestDailyLearning = useCallback(async () => {
    try {
      const res = await fetch("/api/daily-learning", { cache: "no-store" });
      if (res.ok) {
        const json: DailyLearningPayload = await res.json();
        setData(json);
      }
    } catch (err) {
      console.error("Failed to refresh daily learning:", err);
    }
  }, []);

  // Sync learning score and read state cleanly whenever auth session changes
  useEffect(() => {
    if (authLoading) return;
    setAuthNotice(false);
    fetchLatestDailyLearning();
  }, [user?.id, authLoading, fetchLatestDailyLearning]);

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
    if (data.isReadToday || submitting) return;

    if (!user) {
      setAuthNotice(true);
      return;
    }

    setSubmitting(true);
    setError(null);
    setAuthNotice(false);

    try {
      const res = await fetch("/api/daily-learning/read", {
        method: "POST",
      });

      if (res.status === 401) {
        setAuthNotice(true);
        return;
      }

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setError(body.error || "Could not update learning progress. Please try again.");
        return;
      }

      const result: { isReadToday: boolean; learningScore: number } = await res.json();
      setData((prev) => ({
        ...prev,
        isReadToday: result.isReadToday,
        learningScore: result.learningScore,
        isAuthenticated: true,
      }));
    } catch (err) {
      console.error("Error marking daily learning as read:", err);
      setError("Network error while saving progress. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const { question, isReadToday, learningScore } = data;

  return (
    <div className="min-h-screen bg-brand-black text-white py-8 sm:py-10 px-4 sm:px-6 lg:px-8 selection:bg-brand-red selection:text-white">
      <div className="mx-auto w-full max-w-[1440px] space-y-6">
        {/* Top Bar: Heading on left, Learning Score at top-right corner */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Daily <span className="text-brand-red">Learning</span>
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              Build your core technical interview fundamentals with one focused concept each day.
            </p>
          </div>

          <div
            data-testid="learning-score"
            className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-brand-card px-4 py-2.5 shrink-0"
          >
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              Learning Score
            </span>
            <span className="text-lg sm:text-xl font-bold font-mono tabular-nums text-white">
              {learningScore}
            </span>
          </div>
        </div>

        {/* Main Learning Content Section */}
        <article className="w-full rounded-2xl border border-white/[0.08] bg-brand-card/75 p-6 sm:p-8 space-y-6">
          {/* Subject Label */}
          <div>
            <span className="inline-flex items-center px-3 py-1 rounded-md bg-brand-red/10 border border-brand-red/30 text-brand-red text-xs font-mono font-semibold tracking-wide">
              {question.subject}
            </span>
          </div>

          {/* Question Heading */}
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug max-w-4xl">
            {question.question}
          </h2>

          {/* Structured Answer */}
          <div className="border-t border-white/[0.08] pt-5 space-y-4">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-neutral-400">
              Answer
            </h3>

            <p className="text-sm sm:text-base text-neutral-200 leading-relaxed max-w-4xl">
              {question.answer}
            </p>

            {question.keyPoints.length > 0 && (
              <ul className="space-y-2.5 pt-1 max-w-4xl">
                {question.keyPoints.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-sm text-neutral-300 leading-relaxed"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-red shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Mark as Read Action */}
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
                  disabled={submitting}
                  data-testid="mark-as-read-btn"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-red hover:bg-brand-redHover text-white text-sm font-semibold transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{submitting ? "Saving..." : "Mark as Read"}</span>
                </button>
              )}

              {authNotice && (
                <p className="text-xs sm:text-sm text-neutral-300">
                  Please{" "}
                  <Link
                    href="/login?from=/learn"
                    className="text-brand-red hover:underline font-semibold"
                  >
                    sign in
                  </Link>{" "}
                  to save your Learning Score.
                </p>
              )}

              {error && (
                <p className="text-xs sm:text-sm text-brand-red">{error}</p>
              )}
            </div>

            {isReadToday && (
              <span className="text-xs font-mono text-neutral-400">
                +1 point recorded for today
              </span>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
