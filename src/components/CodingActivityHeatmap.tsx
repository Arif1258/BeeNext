"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { Calendar } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { TopicItem } from "@/components/VerticalTopicAccordion";

interface DifficultyStats {
  solved: number;
  total: number;
}

interface ActivityData {
  isAuthenticated: boolean;
  activity: { [dateStr: string]: number };
  totalActiveDays: number;
  maxStreak: number;
  totalSolved: number;
  difficulty?: {
    easy: DifficultyStats;
    medium: DifficultyStats;
    hard: DifficultyStats;
  };
}

interface CodingActivityHeatmapProps {
  completedCount: number;
  totalProblemsCount: number;
  progressPercentage: number;
  user: any;
  categories?: TopicItem[];
  completedMap?: { [id: string]: boolean };
  publicData?: Omit<ActivityData, "isAuthenticated">;
}

interface CellData {
  dateStr: string;
  displayDate: string;
  count: number;
  level: number; // 0, 1, 2, 3, 4, or -1 (future)
  isFuture: boolean;
  dayOfWeek: number;
}

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

export default function CodingActivityHeatmap({
  completedCount,
  totalProblemsCount,
  progressPercentage,
  user,
  categories,
  completedMap,
  publicData,
}: CodingActivityHeatmapProps) {
  const { loading: authLoading } = useAuth();
  const [data, setData] = useState<ActivityData>(
    publicData
      ? { isAuthenticated: false, ...publicData }
      : {
          isAuthenticated: false,
          activity: {},
          totalActiveDays: 0,
          maxStreak: 0,
          totalSolved: 0,
        }
  );
  const [loading, setLoading] = useState(!publicData);
  const [hoveredDiff, setHoveredDiff] = useState<"easy" | "medium" | "hard" | null>(null);
  const lastFetchedUserIdRef = useRef<string | null | undefined>(undefined);

  // Tooltip state
  const [tooltip, setTooltip] = useState<{
    dateStr: string;
    displayDate: string;
    count: number;
    x: number;
    y: number;
    visible: boolean;
  } | null>(null);

  const gridScrollRef = useRef<HTMLDivElement>(null);

  // Fetch actual user activity and difficulty stats from API
  const fetchActivity = async () => {
    try {
      const res = await fetch("/api/user/activity");
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (err) {
      console.warn("Failed to fetch user activity:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (publicData) {
      setData({ isAuthenticated: false, ...publicData });
      setLoading(false);
      return;
    }
    if (authLoading) return;

    const currentUserId = user?.id ?? null;

    // Anonymous visitors already get exact difficulty totals from SSR categories props
    if (!currentUserId && categories && categories.length > 0) {
      lastFetchedUserIdRef.current = null;
      setLoading(false);
    } else if (lastFetchedUserIdRef.current !== currentUserId) {
      lastFetchedUserIdRef.current = currentUserId;
      fetchActivity();
    }

    const handleChallengeCompleted = () => {
      fetchActivity();
    };

    window.addEventListener("beenext_daily_challenge_completed", handleChallengeCompleted);
    return () => {
      window.removeEventListener("beenext_daily_challenge_completed", handleChallengeCompleted);
    };
  }, [user?.id, authLoading, categories, publicData]);

  // Today in IST
  const todayISTStr = useMemo(() => {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
  }, []);

  // Compute local difficulty breakdown from categories + completedMap for immediate optimistic updates
  const localDifficulty = useMemo(() => {
    if (!categories || categories.length === 0) return null;
    const diff = {
      easy: { solved: 0, total: 0 },
      medium: { solved: 0, total: 0 },
      hard: { solved: 0, total: 0 },
    };
    const seenIds = new Set<string>();
    categories.forEach((cat) => {
      cat.problems?.forEach((p) => {
        if (!seenIds.has(p.id)) {
          seenIds.add(p.id);
          const key = p.difficulty?.toLowerCase() as "easy" | "medium" | "hard";
          if (diff[key]) {
            diff[key].total++;
            if (completedMap && completedMap[p.id]) {
              diff[key].solved++;
            }
          }
        }
      });
    });
    return diff;
  }, [categories, completedMap]);

  // Authoritative difficulty stats: local optimistic when available, fallback to DB response
  const effectiveDifficulty = useMemo(() => {
    if (localDifficulty && localDifficulty.easy.total > 0) {
      return localDifficulty;
    }
    return (
      data.difficulty || {
        easy: { solved: 0, total: 80 },
        medium: { solved: 0, total: 276 },
        hard: { solved: 0, total: 108 },
      }
    );
  }, [localDifficulty, data.difficulty]);

  const effectiveTotalSolved = useMemo(() => {
    return (
      effectiveDifficulty.easy.solved +
      effectiveDifficulty.medium.solved +
      effectiveDifficulty.hard.solved
    );
  }, [effectiveDifficulty]);

  const effectiveTotalProblems = useMemo(() => {
    return (
      effectiveDifficulty.easy.total +
      effectiveDifficulty.medium.total +
      effectiveDifficulty.hard.total || totalProblemsCount || 500
    );
  }, [effectiveDifficulty, totalProblemsCount]);

  // SVG Circular Gauge calculations: radius = 41 => circumference ~257.61
  const radius = 41;
  const circumference = 2 * Math.PI * radius;
  const easyStrokeLength = effectiveTotalProblems > 0
    ? (effectiveDifficulty.easy.solved / effectiveTotalProblems) * circumference
    : 0;
  const mediumStrokeLength = effectiveTotalProblems > 0
    ? (effectiveDifficulty.medium.solved / effectiveTotalProblems) * circumference
    : 0;
  const hardStrokeLength = effectiveTotalProblems > 0
    ? (effectiveDifficulty.hard.solved / effectiveTotalProblems) * circumference
    : 0;

  // Compute the 53-week grid (Sunday to Saturday) ending on current week
  const { weeks, monthLabels } = useMemo(() => {
    const [year, month, day] = todayISTStr.split("-").map(Number);
    const todayUTC = new Date(Date.UTC(year, month - 1, day));
    const todayDOW = todayUTC.getUTCDay(); // 0 = Sun, 6 = Sat

    // End date is the Saturday of current week
    const endDate = new Date(todayUTC);
    endDate.setUTCDate(todayUTC.getUTCDate() + (6 - todayDOW));

    // Start date is 52 weeks prior to current week's Sunday (53 weeks total = 371 days)
    const startDate = new Date(endDate);
    startDate.setUTCDate(endDate.getUTCDate() - (53 * 7 - 1));

    const weeksArray: CellData[][] = [];
    const monthsHeader: Array<{ weekIndex: number; label: string }> = [];

    let currentCursor = new Date(startDate);
    let lastMonthSeen = -1;

    for (let w = 0; w < 53; w++) {
      const weekCells: CellData[] = [];
      let weekStartMonth = -1;

      for (let d = 0; d < 7; d++) {
        const dStr = currentCursor.toISOString().slice(0, 10);
        const isFuture = dStr > todayISTStr;
        const count = isFuture ? 0 : data.activity[dStr] || 0;

        let level = 0;
        if (isFuture) {
          level = -1;
        } else if (count === 0) {
          level = 0;
        } else if (count === 1) {
          level = 1;
        } else if (count <= 3) {
          level = 2;
        } else if (count <= 5) {
          level = 3;
        } else {
          level = 4;
        }

        const dateObj = new Date(dStr + "T00:00:00Z");
        const formattedDisplay = dateObj.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          timeZone: "UTC",
        });

        if (d === 0) {
          weekStartMonth = dateObj.getUTCMonth();
        }

        weekCells.push({
          dateStr: dStr,
          displayDate: formattedDisplay,
          count,
          level,
          isFuture,
          dayOfWeek: d,
        });

        currentCursor.setUTCDate(currentCursor.getUTCDate() + 1);
      }

      // Determine month label placement
      if (weekStartMonth !== -1 && weekStartMonth !== lastMonthSeen) {
        monthsHeader.push({
          weekIndex: w,
          label: MONTH_NAMES[weekStartMonth],
        });
        lastMonthSeen = weekStartMonth;
      }

      weeksArray.push(weekCells);
    }

    return { weeks: weeksArray, monthLabels: monthsHeader };
  }, [todayISTStr, data.activity]);

  // Scroll to the right on initial render so recent days are visible on mobile
  useEffect(() => {
    if (gridScrollRef.current) {
      gridScrollRef.current.scrollLeft = gridScrollRef.current.scrollWidth;
    }
  }, [weeks]);

  // Exact LeetCode dark mode activity heatmap colors:
  // Inactive: #282828 with subtle border
  // Level 1: #0e4429 (dark green)
  // Level 2: #008236 (medium green)
  // Level 3: #10b981 (emerald green)
  // Level 4: #2cbb5d (bright signature LeetCode green)
  const getCellColorClass = (level: number) => {
    switch (level) {
      case -1:
        return "bg-transparent border border-transparent pointer-events-none opacity-0";
      case 0:
        return "bg-[#282828] border border-white/[0.04] hover:border-neutral-500";
      case 1:
        return "bg-[#0e4429] border border-[#00552b] hover:border-emerald-400";
      case 2:
        return "bg-[#008236] border border-[#009b40] hover:border-emerald-300";
      case 3:
        return "bg-[#10b981] border border-[#059669] hover:border-emerald-200";
      case 4:
        return "bg-[#2cbb5d] border border-[#34d399] hover:border-white shadow-[0_0_6px_rgba(44,187,93,0.35)]";
      default:
        return "bg-[#282828] border border-white/[0.04]";
    }
  };

  const handleCellMouseEnter = (
    cell: CellData,
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    if (cell.isFuture) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      dateStr: cell.dateStr,
      displayDate: cell.displayDate,
      count: cell.count,
      x: rect.left + rect.width / 2,
      y: rect.top - 8,
      visible: true,
    });
  };

  const handleCellMouseLeave = () => {
    setTooltip(null);
  };

  return (
    <div
      data-testid="coding-activity-heatmap"
      data-loaded={!loading}
      className="w-full rounded-2xl border border-white/[0.08] bg-brand-card/75 p-4 sm:p-5 space-y-4 relative overflow-hidden"
    >
      {/* Top Header: Title + Active Days / Max Streak Metrics */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0">
            <Calendar className="h-3.5 w-3.5" />
          </span>
          <div className="flex items-baseline gap-2">
            <h3 className="text-sm font-semibold text-white tracking-tight">
              Coding Activity
            </h3>

          </div>
        </div>

        {/* Activity Metrics */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-black/60 border border-white/[0.08] text-[11px] text-neutral-300 tabular-nums">
            <span className="text-neutral-500">Active Days:</span>
            <span className="text-emerald-400 font-bold">{data.totalActiveDays}</span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-black/60 border border-white/[0.08] text-[11px] text-neutral-300 tabular-nums">
            <span className="text-neutral-500">Max Streak:</span>
            <span className="text-amber-400 font-bold">
              {data.maxStreak} {data.maxStreak === 1 ? "day" : "days"}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content: Left Heatmap Grid + Partition Line + Right Difficulty Breakdown */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5">
        {/* Left: Heatmap Grid Area */}
        <div
          ref={gridScrollRef}
          className="w-full xl:w-auto shrink-0 overflow-x-auto scrollbar-thin scrollbar-thumb-neutral-800 scrollbar-track-transparent pb-1"
        >
          <div className="inline-block min-w-max select-none">
            {/* Month Labels: Placed with exact 14px step (11px cell + 3px gap) */}
            <div className="relative h-4 mb-1 pl-[25px]">
              {monthLabels.map((m, idx) => (
                <div
                  key={idx}
                  className="absolute text-[10px] font-mono text-neutral-400 font-medium leading-none"
                  style={{
                    left: `${25 + m.weekIndex * 14}px`,
                  }}
                >
                  {m.label}
                </div>
              ))}
            </div>

            {/* Heatmap Matrix: Day Labels (left) + 53 Week Columns */}
            <div className="flex items-start gap-1">
              <div className="flex flex-col gap-[3px] pr-1.5 text-[9px] font-mono text-neutral-500 leading-none">
                {DAY_LABELS.map((dayLabel, i) => (
                  <div key={i} className="h-[11px] flex items-center justify-end w-5">
                    {dayLabel}
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-[3px]">
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3px]">
                    {week.map((cell, dIdx) => (
                      <div
                        key={dIdx}
                        data-activity-cell="true"
                        data-count={cell.count}
                        data-date={cell.dateStr}
                        onMouseEnter={(e) => handleCellMouseEnter(cell, e)}
                        onMouseLeave={handleCellMouseLeave}
                        className={`w-[10px] h-[10px] sm:w-[11px] sm:h-[11px] rounded-[2px] transition-all duration-150 cursor-pointer ${getCellColorClass(
                          cell.level
                        )}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Vertical Partition Line on Desktop */}
        <div className="hidden xl:block w-px bg-white/[0.08] self-stretch my-1 shrink-0" />

        {/* Horizontal Divider on Mobile/Tablet/Small Laptop */}
        <div className="block xl:hidden w-full h-px bg-white/[0.08]" />

        {/* Right: Difficulty-Wise Performance Graph */}
        <div
          data-testid="difficulty-performance-graph"
          className="w-full xl:flex-1 flex flex-col sm:flex-row items-center justify-center xl:justify-start gap-6 sm:gap-7 px-1 sm:px-2 py-1"
        >
          {/* Minimalist Donut Gauge */}
          <div className="relative w-24 h-24 sm:w-[104px] sm:h-[104px] shrink-0 flex items-center justify-center">
            <svg
              className="w-full h-full -rotate-90 transform"
              viewBox="0 0 100 100"
              aria-label="Difficulty completion breakdown"
            >
              {/* Clean Matte Track */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                stroke="rgba(255, 255, 255, 0.07)"
                strokeWidth="6"
                fill="transparent"
              />
              {/* Refined Muted Segments */}
              {[
                {
                  key: "easy" as const,
                  stroke: "#2E9E6E",
                  len: easyStrokeLength,
                  offset: 0,
                },
                {
                  key: "medium" as const,
                  stroke: "#D99B26",
                  len: mediumStrokeLength,
                  offset: -easyStrokeLength,
                },
                {
                  key: "hard" as const,
                  stroke: "#DC3E42",
                  len: hardStrokeLength,
                  offset: -(easyStrokeLength + mediumStrokeLength),
                },
              ].map(
                (arc) =>
                  arc.len > 0 && (
                    <circle
                      key={arc.key}
                      cx="50"
                      cy="50"
                      r={radius}
                      stroke={arc.stroke}
                      strokeWidth="6"
                      strokeDasharray={`${arc.len} ${circumference}`}
                      strokeDashoffset={arc.offset}
                      fill="transparent"
                      onMouseEnter={() => setHoveredDiff(arc.key)}
                      onMouseLeave={() => setHoveredDiff(null)}
                      className={`transition-opacity duration-200 cursor-pointer ${
                        hoveredDiff && hoveredDiff !== arc.key ? "opacity-30" : "opacity-100"
                      }`}
                    />
                  )
              )}
            </svg>

            {/* Clean Typographic Center Metric */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
              <span className="font-sans text-xl sm:text-[22px] font-bold tabular-nums text-white leading-none tracking-tight">
                {hoveredDiff ? effectiveDifficulty[hoveredDiff].solved : effectiveTotalSolved}
              </span>
              <span className="font-mono text-[10px] font-medium text-neutral-400 mt-1 tabular-nums">
                {hoveredDiff
                  ? `${hoveredDiff} / ${effectiveDifficulty[hoveredDiff].total}`
                  : `of ${effectiveTotalProblems}`}
              </span>
            </div>
          </div>

          {/* Clean Analytics Breakdown Rows */}
          <div className="w-full flex-1 flex flex-col justify-center gap-2 max-w-[340px] xl:max-w-none">
            {(
              [
                {
                  key: "easy" as const,
                  label: "Easy",
                  stats: effectiveDifficulty.easy,
                  colorHex: "#2E9E6E",
                },
                {
                  key: "medium" as const,
                  label: "Medium",
                  stats: effectiveDifficulty.medium,
                  colorHex: "#D99B26",
                },
                {
                  key: "hard" as const,
                  label: "Hard",
                  stats: effectiveDifficulty.hard,
                  colorHex: "#DC3E42",
                },
              ] as const
            ).map((tier) => {
              const pct =
                tier.stats.total > 0
                  ? Math.min(100, (tier.stats.solved / tier.stats.total) * 100)
                  : 0;
              const isActive = hoveredDiff === tier.key;

              return (
                <div
                  key={tier.key}
                  onMouseEnter={() => setHoveredDiff(tier.key)}
                  onMouseLeave={() => setHoveredDiff(null)}
                  className={`rounded-lg px-2.5 py-1.5 -mx-2.5 transition-colors duration-150 ${
                    isActive ? "bg-white/[0.04]" : "hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 text-xs leading-none mb-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: tier.colorHex }}
                        aria-hidden="true"
                      />
                      <span className="font-medium text-neutral-300">
                        {tier.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 font-mono tabular-nums">
                      <span className="text-[11.5px] text-neutral-400">
                        <span className="text-white font-semibold">{tier.stats.solved}</span>
                        <span className="text-neutral-500"> / {tier.stats.total}</span>
                      </span>
                      <span className="text-[11px] text-neutral-500 w-8 text-right">
                        {Math.round(pct)}%
                      </span>
                    </div>
                  </div>

                  <div className="w-full h-1 bg-white/[0.07] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-[width] duration-300 ease-out"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: tier.colorHex,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Floating Hover Tooltip */}
      {tooltip && tooltip.visible && (
        <div
          role="tooltip"
          className="fixed z-50 pointer-events-none transform -translate-x-1/2 -translate-y-full px-2.5 py-1.5 rounded-lg bg-neutral-900/95 border border-white/[0.12] shadow-xl text-center whitespace-nowrap backdrop-blur-sm"
          style={{
            left: `${tooltip.x}px`,
            top: `${tooltip.y}px`,
          }}
        >
          <div className="text-[11px] font-mono font-bold text-white">
            {tooltip.count > 0 ? (
              <span>
                <strong className="text-emerald-400">{tooltip.count}</strong>{" "}
                {tooltip.count === 1 ? "problem" : "problems"} solved
              </span>
            ) : (
              <span className="text-neutral-400">No activity</span>
            )}
          </div>
          <div className="text-[10px] font-mono text-neutral-400">
            {tooltip.displayDate}
          </div>
        </div>
      )}
    </div>
  );
}
