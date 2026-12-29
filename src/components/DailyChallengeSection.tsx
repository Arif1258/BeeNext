"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Flame, CheckCircle2, Clock, Code2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { DailyChallengeInfo, DailyProblemData } from "@/lib/dailyChallenge";
import {
  scheduleSelectivePrefetch,
  cancelSelectivePrefetch,
} from "@/lib/selectivePrefetch";

interface DailyChallengeSectionProps {
  initialProblem?: DailyProblemData | null;
  initialTodayDate?: string;
  initialMidnightIST?: string;
}

export default function DailyChallengeSection({
  initialProblem,
  initialTodayDate,
  initialMidnightIST,
}: DailyChallengeSectionProps) {
  const router = useRouter();
  const { user, refreshUser } = useAuth();
  const [navigatingCode, setNavigatingCode] = useState(false);
  const [data, setData] = useState<DailyChallengeInfo | null>(
    initialProblem
      ? {
          problem: initialProblem,
          todayDate: initialTodayDate || "",
          midnightIST: initialMidnightIST || "",
          isCompletedToday: false,
          userStreak: {
            currentStreak: 0,
            longestStreak: 0,
            isCompletedToday: false,
          },
        }
      : null
  );
  const [loading, setLoading] = useState(!initialProblem);
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const hasRolledOverRef = useRef(false);
  const lastUserIdRef = useRef<string | null | undefined>(undefined);
  const hasSyncedCompletionForUserRef = useRef<string | null>(null);

  // Fetch Daily Challenge info from API
  const fetchDailyChallenge = async (expectedUserId?: string | null) => {
    try {
      const res = await fetch("/api/daily-challenge", { cache: "no-store" });
      if (res.ok) {
        const json: DailyChallengeInfo = await res.json();
        setData(json);
        if (expectedUserId !== undefined) {
          hasSyncedCompletionForUserRef.current = expectedUserId;
        }
      }
    } catch (err) {
      console.error("Failed to fetch daily challenge:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Skip redundant mount API call when SSR already supplied today's challenge
    if (!initialProblem) {
      fetchDailyChallenge(user?.id ?? null);
    }

    const handleCompleted = () => {
      setData((prev) => (prev ? { ...prev, isCompletedToday: true } : prev));
      fetchDailyChallenge(user?.id ?? null);
    };

    window.addEventListener("beenext_daily_challenge_completed", handleCompleted);
    return () => {
      window.removeEventListener("beenext_daily_challenge_completed", handleCompleted);
    };
  }, [initialProblem, user?.id]);

  // Keep completion status synced with DB whenever user logs in or logs out
  useEffect(() => {
    const currentId = user?.id ?? null;
    if (lastUserIdRef.current === undefined) {
      lastUserIdRef.current = currentId;
      if (currentId && initialProblem) {
        fetchDailyChallenge(currentId);
      }
      return;
    }
    if (lastUserIdRef.current !== currentId) {
      lastUserIdRef.current = currentId;
      hasSyncedCompletionForUserRef.current = null;
      if (!currentId) {
        setData((prev) =>
          prev
            ? {
                ...prev,
                isCompletedToday: false,
                userStreak: { currentStreak: 0, longestStreak: 0, isCompletedToday: false },
              }
            : prev
        );
      } else {
        fetchDailyChallenge(currentId);
      }
    }
  }, [user?.id, initialProblem]);

  // Countdown timer to midnight IST & rollover sync if ISR crossed midnight IST
  useEffect(() => {
    if (!data?.midnightIST) return;

    const targetTime = new Date(data.midnightIST).getTime();

    const updateTimer = () => {
      const now = Date.now();
      const diff = Math.max(0, targetTime - now);

      if (diff <= 0) {
        if (!hasRolledOverRef.current) {
          hasRolledOverRef.current = true;
          setData((prev) =>
            prev
              ? {
                  ...prev,
                  isCompletedToday: false,
                  userStreak: {
                    ...prev.userStreak,
                    isCompletedToday: false,
                  },
                }
              : prev
          );
          fetchDailyChallenge(user?.id ?? null);
          if (user?.id) {
            refreshUser();
          }
        }
        return;
      }

      hasRolledOverRef.current = false;
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [data?.midnightIST, user?.id, refreshUser]);

  const handleBeforeNavigate = (categoryId?: string) => {
    if (typeof window === "undefined") return;
    try {
      sessionStorage.setItem("beenext_topics_scroll_y", String(window.scrollY));
      if (categoryId) {
        const raw = sessionStorage.getItem("beenext_topics_expanded_ids");
        const list = raw ? JSON.parse(raw) : [];
        if (Array.isArray(list) && !list.includes(categoryId)) {
          const updated = [...list, categoryId];
          sessionStorage.setItem("beenext_topics_expanded_ids", JSON.stringify(updated));
          localStorage.setItem("beenext_expanded_topics", JSON.stringify(updated));
        }
      }
    } catch (e) { }
  };

  if (loading || !data?.problem) {
    return (
      <div className="rounded-2xl border border-white/[0.08] bg-brand-card/75 px-4 sm:px-5 py-3.5 animate-pulse">
        <div className="h-4 w-40 bg-neutral-800 rounded mb-2" />
        <div className="h-5 w-2/3 bg-neutral-800 rounded" />
      </div>
    );
  }

  const problem = data.problem;
  // Daily Challenge completion tracks ONLY today's Daily Challenge submission status
  // (never general DSA Topics progress). Once /api/daily-challenge responds for the
  // active user, treat data.isCompletedToday as the single source of truth so midnight
  // IST rollover clears the tick immediately without waiting on cached AuthContext state.
  const isCompleted = Boolean(
    user &&
      (hasSyncedCompletionForUserRef.current === user.id
        ? data.isCompletedToday
        : data.isCompletedToday || user.isDailyChallengeCompletedToday)
  );

  return (
    <div
      data-testid="daily-challenge-section"
      className={`w-full rounded-2xl border transition-colors px-4 sm:px-5 py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 ${
        isCompleted
          ? "border-emerald-500/35 bg-emerald-500/[0.03]"
          : "border-white/[0.08] bg-brand-card/75 hover:border-white/[0.15]"
      }`}
    >
      {/* Left Group: Daily Challenge label + Timer (top row), then Problem Title + solved tick below */}
      <div className="flex flex-col items-start gap-2 min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/25 text-amber-400 font-mono text-[10.5px] font-bold tracking-wider uppercase shrink-0 leading-none">
            <Flame className="h-3 w-3 text-amber-400" />
            <span>Daily Challenge</span>
          </div>
          <div
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-brand-black/60 border border-white/[0.08] text-[11px] font-mono tabular-nums text-neutral-300 shrink-0 leading-none"
            title="Refreshes automatically at midnight IST (Asia/Kolkata)"
          >
            <Clock className="h-3 w-3 text-neutral-400 shrink-0" />
            <span>
              {String(timeLeft.hours).padStart(2, "0")}h:
              {String(timeLeft.minutes).padStart(2, "0")}m:
              {String(timeLeft.seconds).padStart(2, "0")}s
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 min-w-0 w-full">
          <Link
            href={`/problem/${problem.slug}/code`}
            prefetch={false}
            onMouseEnter={() => scheduleSelectivePrefetch(router, `/problem/${problem.slug}/code`)}
            onMouseLeave={() => cancelSelectivePrefetch(`/problem/${problem.slug}/code`)}
            onFocus={() => scheduleSelectivePrefetch(router, `/problem/${problem.slug}/code`, true)}
            onClick={() => {
              setNavigatingCode(true);
              handleBeforeNavigate(problem.category?.id);
            }}
            className={`text-sm sm:text-base font-semibold tracking-tight transition-colors break-words ${
              navigatingCode
                ? "text-brand-red animate-pulse"
                : "text-white hover:text-brand-red"
            }`}
            title={`Solve today's challenge: ${problem.title}`}
          >
            {problem.title}
          </Link>

          {isCompleted && (
            <span
              data-testid="daily-challenge-solved-check"
              role="img"
              aria-label="Solved"
              title="Daily Challenge solved"
              className="inline-flex items-center justify-center shrink-0 text-emerald-400"
            >
              <CheckCircle2 className="h-[18px] w-[18px] stroke-[2.25]" />
            </span>
          )}
        </div>
      </div>

      {/* Right: Action Button (Code) */}
      <div className="flex items-center text-xs font-mono shrink-0 self-start sm:self-center">
        <Link
          href={`/problem/${problem.slug}/code`}
          prefetch={false}
          onMouseEnter={() => scheduleSelectivePrefetch(router, `/problem/${problem.slug}/code`)}
          onMouseLeave={() => cancelSelectivePrefetch(`/problem/${problem.slug}/code`)}
          onFocus={() => scheduleSelectivePrefetch(router, `/problem/${problem.slug}/code`, true)}
          onClick={() => {
            setNavigatingCode(true);
            handleBeforeNavigate(problem.category?.id);
          }}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-semibold transition-colors ${
            navigatingCode ? "animate-pulse" : ""
          }`}
          title="Open dedicated Coding Playground for today's Daily Challenge"
        >
          <Code2 className="h-3.5 w-3.5" />
          <span>{navigatingCode ? "Opening..." : "Code"}</span>
        </Link>
      </div>
    </div>
  );
}
