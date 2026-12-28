"use client";

import React, { useState, useEffect, useRef } from "react";
import { Flame, Trophy, CheckCircle2, Clock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function NavbarStreak() {
  const { user } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const [localStreak, setLocalStreak] = useState<{
    currentStreak: number;
    longestStreak: number;
    isCompletedToday: boolean;
  }>({
    currentStreak: user?.currentStreak || 0,
    longestStreak: user?.longestStreak || 0,
    isCompletedToday: Boolean(user?.isDailyChallengeCompletedToday),
  });

  // Keep state synced with auth context
  useEffect(() => {
    if (user) {
      setLocalStreak({
        currentStreak: user.currentStreak || 0,
        longestStreak: user.longestStreak || 0,
        isCompletedToday: Boolean(user.isDailyChallengeCompletedToday),
      });
    } else {
      setLocalStreak({
        currentStreak: 0,
        longestStreak: 0,
        isCompletedToday: false,
      });
    }
  }, [user]);

  // Listen for real-time daily challenge completion events from coding playground
  useEffect(() => {
    const handleDailyCompleted = (e: any) => {
      if (e?.detail) {
        setLocalStreak({
          currentStreak: e.detail.currentStreak ?? 1,
          longestStreak: e.detail.longestStreak ?? 1,
          isCompletedToday: true,
        });
      }
    };

    window.addEventListener("beenext_daily_challenge_completed", handleDailyCompleted);
    return () => {
      window.removeEventListener("beenext_daily_challenge_completed", handleDailyCompleted);
    };
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const hasActiveStreak = localStreak.currentStreak > 0;

  return (
    <div
      ref={containerRef}
      className="relative flex items-center"
      onMouseEnter={() => setDropdownOpen(true)}
      onMouseLeave={() => setDropdownOpen(false)}
    >
      <button
        type="button"
        onClick={() => setDropdownOpen((prev) => !prev)}
        className="group flex items-center gap-1.5 h-9 sm:h-10 px-2 rounded-lg bg-transparent hover:bg-white/[0.06] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-white/20 select-none"
        title={`Daily Challenge Streak: ${localStreak.currentStreak} Days`}
        aria-label="Daily challenge streak information"
        aria-expanded={dropdownOpen}
      >
        <Flame
          className={`h-[18px] w-[18px] transition-transform duration-150 group-hover:scale-105 ${
            hasActiveStreak
              ? "text-orange-500 fill-orange-500 drop-shadow-[0_0_6px_rgba(249,115,22,0.6)]"
              : "text-orange-400/80 fill-orange-400/30 drop-shadow-[0_0_4px_rgba(251,146,60,0.35)]"
          }`}
        />
        <span
          className={`text-sm font-bold tabular-nums leading-none transition-colors ${
            hasActiveStreak
              ? "text-white group-hover:text-orange-100"
              : "text-neutral-200 group-hover:text-white"
          }`}
        >
          {localStreak.currentStreak}
        </span>
      </button>

      {/* Streak Dropdown Popover on Hover / Click */}
      {dropdownOpen && (
        <div className="absolute right-0 top-full mt-2 w-56 sm:w-60 rounded-xl border border-brand-border bg-neutral-950 p-3 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150 font-mono text-xs space-y-2.5">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
            <span className="font-bold text-white text-[11px] tracking-wide uppercase">
              Daily Streak
            </span>
            {localStreak.isCompletedToday ? (
              <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold">
                <CheckCircle2 className="h-3 w-3" />
                <span>Solved</span>
              </span>
            ) : (
              <span className="flex items-center gap-1 text-[10px] text-amber-400 font-semibold">
                <Clock className="h-3 w-3" />
                <span>Pending</span>
              </span>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between bg-neutral-900/80 rounded-lg px-2.5 py-1.5 border border-neutral-800/80">
              <span className="text-neutral-400 text-[11px]">Current Streak</span>
              <div className="flex items-center gap-1 font-extrabold text-orange-400">
                <Flame className="h-3.5 w-3.5 text-orange-500 fill-orange-500" />
                <span>{localStreak.currentStreak} {localStreak.currentStreak === 1 ? "Day" : "Days"}</span>
              </div>
            </div>

            <div className="flex items-center justify-between bg-neutral-900/80 rounded-lg px-2.5 py-1.5 border border-neutral-800/80">
              <span className="text-neutral-400 text-[11px]">Longest Streak</span>
              <div className="flex items-center gap-1 font-bold text-neutral-200">
                <Trophy className="h-3.5 w-3.5 text-amber-400" />
                <span>{localStreak.longestStreak} {localStreak.longestStreak === 1 ? "Day" : "Days"}</span>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-neutral-400 pt-0.5 border-t border-neutral-800 leading-tight font-sans">
            {localStreak.isCompletedToday
              ? "Challenge completed! 🎉 Come back tomorrow. Earn goodies at 365 days!"
              : "Solve today's Daily Challenge. Reach 365 days to earn goodies! 🎁"}
          </div>
        </div>
      )}
    </div>
  );
}
