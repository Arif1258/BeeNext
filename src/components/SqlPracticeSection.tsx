"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, Code2, Database } from "lucide-react";
import DifficultyBadge from "@/components/DifficultyBadge";
import { SubtopicCard, useExpandedSubtopics } from "@/components/SubtopicCard";
import { SQL_PRACTICE_PROBLEMS } from "@/data/sqlPracticeProblems";

interface SqlPracticeSectionProps {
  user: any;
}

const SQL_DIFFICULTY_GROUPS = [
  {
    key: "sql-practice::easy",
    title: "Easy",
    problems: SQL_PRACTICE_PROBLEMS.filter((p) => p.difficulty === "EASY"),
  },
  {
    key: "sql-practice::medium",
    title: "Medium",
    problems: SQL_PRACTICE_PROBLEMS.filter((p) => p.difficulty === "MEDIUM"),
  },
  {
    key: "sql-practice::hard",
    title: "Hard",
    problems: SQL_PRACTICE_PROBLEMS.filter((p) => p.difficulty === "HARD"),
  },
];

export default function SqlPracticeSection({ user }: SqlPracticeSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const { expandedSubtopicKeys, toggleSubtopic } = useExpandedSubtopics();
  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>({});
  const [loadingSlug, setLoadingSlug] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const loadProgress = async () => {
      if (!user?.id) {
        if (active) setCompletedMap({});
        return;
      }
      try {
        const res = await fetch("/api/sql/progress", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (!active || !Array.isArray(data.completedSlugs)) return;
        const next: Record<string, boolean> = {};
        for (const s of data.completedSlugs) next[s] = true;
        setCompletedMap(next);
      } catch {
        // Ignore transient fetch errors
      }
    };
    loadProgress();
    return () => {
      active = false;
    };
  }, [user?.id]);

  const total = SQL_PRACTICE_PROBLEMS.length;
  const solved = SQL_PRACTICE_PROBLEMS.filter((p) => completedMap[p.slug]).length;
  const pct = total > 0 ? Math.round((solved / total) * 100) : 0;

  const handleToggle = async (slug: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user?.id) return;
    const nextVal = !completedMap[slug];
    setLoadingSlug(slug);
    setCompletedMap((prev) => ({ ...prev, [slug]: nextVal }));
    try {
      const res = await fetch("/api/sql/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problemSlug: slug, completed: nextVal }),
      });
      if (!res.ok) {
        setCompletedMap((prev) => ({ ...prev, [slug]: !nextVal }));
      }
    } catch {
      setCompletedMap((prev) => ({ ...prev, [slug]: !nextVal }));
    } finally {
      setLoadingSlug(null);
    }
  };

  return (
    <section
      id="sql-practice"
      aria-label="SQL Practice"
      className="w-full rounded-xl border border-white/[0.08] bg-brand-card/75 overflow-hidden transition-colors hover:border-white/[0.14]"
    >
      {/* Header row — matches main DSA topic accordion styling */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 sm:py-4 text-left hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-red/10 border border-brand-red/25 text-brand-red shrink-0">
            <Database className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
                SQL Practice
              </h2>

            </div>

          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-2.5">
            <span className="text-xs font-mono text-neutral-400 whitespace-nowrap">
              <span className="text-white font-semibold">{solved}</span> / {total}
            </span>
            <div className="w-20 h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
              <div
                className="h-full bg-brand-red rounded-full transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-neutral-400 transition-transform duration-200 ${expanded ? "rotate-180 text-white" : ""
              }`}
          />
        </div>
      </button>

      {/* Expanded problem list */}
      {expanded && (
        <div className="border-t border-white/[0.06] bg-white/[0.02] px-3 sm:px-5 py-3">
          <div className="flex sm:hidden items-center justify-between text-[11px] font-mono text-neutral-400 pb-2.5 mb-2 border-b border-white/[0.06]">
            <span>Progress</span>
            <span>
              <span className="text-white font-semibold">{solved}</span> / {total} ({pct}%)
            </span>
          </div>

          <div className="space-y-2.5 pl-1 sm:pl-2">
            {SQL_DIFFICULTY_GROUPS.map((group) => {
              const groupSolved = group.problems.filter((p) => completedMap[p.slug]).length;
              return (
                <SubtopicCard
                  key={group.key}
                  title={group.title}
                  completedCount={groupSolved}
                  totalCount={group.problems.length}
                  isExpanded={Boolean(expandedSubtopicKeys[group.key])}
                  onToggle={() => toggleSubtopic(group.key)}
                >
                  {group.problems.map((problem, index) => {
                    const isDone = Boolean(completedMap[problem.slug]);
                    return (
                      <div
                        key={problem.slug}
                        className="flex items-center justify-between gap-3 px-3 sm:px-4 py-2.5 hover:bg-white/[0.03] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0 flex-1">
                          <button
                            type="button"
                            onClick={(e) => handleToggle(problem.slug, e)}
                            disabled={!user?.id || loadingSlug === problem.slug}
                            title={
                              user?.id
                                ? isDone
                                  ? "Mark as incomplete"
                                  : "Mark as complete"
                                : "Sign in to track progress"
                            }
                            aria-label={`Toggle completion for ${problem.title}`}
                            className={`flex h-5 w-5 items-center justify-center rounded border shrink-0 transition-colors ${isDone
                              ? "bg-emerald-600 border-emerald-500 text-white"
                              : user?.id
                                ? "border-white/25 hover:border-white/50 text-transparent"
                                : "border-white/10 text-transparent cursor-not-allowed"
                              }`}
                          >
                            <Check className="w-3.5 h-3.5" strokeWidth={3} />
                          </button>

                          <Link
                            href={`/sql/${problem.slug}`}
                            className="min-w-0 flex-1 group"
                          >
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-xs font-mono text-neutral-500 shrink-0 tabular-nums">
                                {index + 1}.
                              </span>
                              <span className="text-xs sm:text-sm font-medium text-neutral-100 group-hover:text-white transition-colors truncate">
                                {problem.title}
                              </span>
                              <span className="hidden md:inline text-[10px] font-mono text-neutral-500">
                                {problem.topic}
                              </span>
                            </div>
                          </Link>
                        </div>

                        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                          <DifficultyBadge difficulty={problem.difficulty} size="xs" />
                          <Link
                            href={`/sql/${problem.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.12] bg-white/[0.04] hover:border-brand-red/60 hover:bg-brand-red/10 px-2.5 py-1 text-[11px] font-mono font-semibold text-neutral-200 hover:text-white transition-colors"
                          >
                            <Code2 className="w-3.5 h-3.5 text-brand-red" />
                            <span>Solve</span>
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </SubtopicCard>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
