"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Flame, CheckCircle2, Clock, Code2 } from "lucide-react";
import DifficultyBadge from "@/components/DifficultyBadge";
import SolutionUpgradeModal from "@/components/SolutionUpgradeModal";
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
  const { user, isPlusMember } = useAuth();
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

  const [upgradeModal, setUpgradeModal] = useState<{
    isOpen: boolean;
    type: "Brute Force" | "Optimal";
  }>({ isOpen: false, type: "Brute Force" });

  const hasRolledOverRef = useRef(false);

  // Fetch Daily Challenge info from API
  const fetchDailyChallenge = async () => {
    try {
      const res = await fetch("/api/daily-challenge");
      if (res.ok) {
        const json: DailyChallengeInfo = await res.json();
        setData(json);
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
      fetchDailyChallenge();
    }

    const handleCompleted = () => {
      setData((prev) => (prev ? { ...prev, isCompletedToday: true } : prev));
      fetchDailyChallenge();
    };

    window.addEventListener("beenext_daily_challenge_completed", handleCompleted);
    return () => {
      window.removeEventListener("beenext_daily_challenge_completed", handleCompleted);
    };
  }, [initialProblem]);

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
          fetchDailyChallenge();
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
  }, [data?.midnightIST]);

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
  const isCompleted = Boolean(
    data.isCompletedToday ||
      user?.isDailyChallengeCompletedToday ||
      (user?.progress &&
        user.progress.some((p: any) => p.problemId === problem.id && p.status === "COMPLETED"))
  );

  return (
    <div
      data-testid="daily-challenge-section"
      className={`w-full rounded-2xl border transition-colors px-4 sm:px-5 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 ${
        isCompleted
          ? "border-emerald-500/35 bg-emerald-500/[0.03]"
          : "border-white/[0.08] bg-brand-card/75 hover:border-white/[0.15]"
      }`}
    >
      {/* Left Group: Daily Challenge Pill + Problem Title + Difficulty + Status + Countdown */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/25 text-amber-400 font-mono text-[10.5px] font-bold tracking-wider uppercase shrink-0 leading-none">
          <Flame className="h-3 w-3 text-amber-400" />
          <span>Daily Challenge</span>
        </div>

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
          className={`text-sm sm:text-[15px] font-semibold tracking-tight transition-colors truncate max-w-[240px] sm:max-w-md ${
            navigatingCode
              ? "text-brand-red animate-pulse"
              : isCompleted
                ? "text-neutral-400 line-through decoration-neutral-600 hover:text-white"
                : "text-white hover:text-brand-red"
          }`}
          title={`Solve today's challenge: ${problem.title}`}
        >
          {problem.title}
        </Link>

        <DifficultyBadge difficulty={problem.difficulty} size="xs" />

        {isCompleted ? (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10.5px] font-mono font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 shrink-0 leading-none">
            <CheckCircle2 className="h-3 w-3" />
            <span>Solved</span>
          </span>
        ) : (
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-mono font-medium text-neutral-400 bg-white/[0.04] border border-white/[0.08] shrink-0 leading-none">
            Not Solved
          </span>
        )}

        <div
          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-brand-black/60 border border-white/[0.08] text-[10.5px] font-mono tabular-nums text-neutral-300 shrink-0 leading-none"
          title="Refreshes automatically at midnight IST (Asia/Kolkata)"
        >
          <Clock className="h-3 w-3 text-neutral-400" />
          <span>
            {String(timeLeft.hours).padStart(2, "0")}h:
            {String(timeLeft.minutes).padStart(2, "0")}m:
            {String(timeLeft.seconds).padStart(2, "0")}s
          </span>
        </div>
      </div>

      {/* Right: Action Buttons (Code | Brute | Optimal) */}
      <div className="flex items-center gap-2 text-xs font-mono shrink-0 self-start lg:self-center">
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
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-red hover:bg-brand-redHover text-white font-semibold transition-colors ${
            navigatingCode ? "animate-pulse" : ""
          }`}
          title="Open dedicated Coding Playground for today's Daily Challenge"
        >
          <Code2 className="h-3.5 w-3.5" />
          <span>{navigatingCode ? "Opening..." : "Code"}</span>
        </Link>

        {isPlusMember ? (
          <Link
            href={`/problem/${problem.slug}/brute-force`}
            prefetch={false}
            onMouseEnter={() =>
              scheduleSelectivePrefetch(router, `/problem/${problem.slug}/brute-force`)
            }
            onMouseLeave={() =>
              cancelSelectivePrefetch(`/problem/${problem.slug}/brute-force`)
            }
            onFocus={() =>
              scheduleSelectivePrefetch(router, `/problem/${problem.slug}/brute-force`, true)
            }
            onClick={() => handleBeforeNavigate(problem.category?.id)}
            className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-neutral-300 hover:text-white transition-colors font-medium"
            title="Open Brute Force solution"
          >
            Brute
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => setUpgradeModal({ isOpen: true, type: "Brute Force" })}
            className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-neutral-300 hover:text-white transition-colors font-medium"
            title="Brute Force solution (Plus required)"
          >
            Brute
          </button>
        )}

        {isPlusMember ? (
          <Link
            href={`/problem/${problem.slug}/optimal`}
            prefetch={false}
            onMouseEnter={() =>
              scheduleSelectivePrefetch(router, `/problem/${problem.slug}/optimal`)
            }
            onMouseLeave={() =>
              cancelSelectivePrefetch(`/problem/${problem.slug}/optimal`)
            }
            onFocus={() =>
              scheduleSelectivePrefetch(router, `/problem/${problem.slug}/optimal`, true)
            }
            onClick={() => handleBeforeNavigate(problem.category?.id)}
            className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-neutral-300 hover:text-white transition-colors font-medium"
            title="Open Optimal solution"
          >
            Optimal
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => setUpgradeModal({ isOpen: true, type: "Optimal" })}
            className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-neutral-300 hover:text-white transition-colors font-medium"
            title="Optimal solution (Plus required)"
          >
            Optimal
          </button>
        )}
      </div>

      {/* Upgrade Modal for Normal users */}
      <SolutionUpgradeModal
        isOpen={upgradeModal.isOpen}
        solutionType={upgradeModal.type}
        onClose={() => setUpgradeModal({ isOpen: false, type: "Brute Force" })}
      />
    </div>
  );
}
