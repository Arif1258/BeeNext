"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bookmark,
  Check,
  ChevronDown,
  Code2,
  ExternalLink,
} from "lucide-react";
import DifficultyBadge from "@/components/DifficultyBadge";
import { useAuth } from "@/context/AuthContext";
import SolutionUpgradeModal from "@/components/SolutionUpgradeModal";
import { isProblemConceptual } from "@/lib/conceptualSlugs";
import {
  scheduleSelectivePrefetch,
  cancelSelectivePrefetch,
} from "@/lib/selectivePrefetch";
import { SubtopicCard, useExpandedSubtopics } from "@/components/SubtopicCard";
import { groupProblemsIntoSubtopics } from "@/lib/dsaSubtopics";

export interface ProblemItem {
  id: string;
  title: string;
  slug: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  isFree: boolean;
  price: number;
  order: number;
  leetcodeUrl?: string | null;
  youtubeUrl?: string | null;
  _count?: { notes: number };
  notes?: Array<{ id: string; title: string; fileType: string }>;
}

export interface TopicItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  isFree: boolean;
  price: number;
  order: number;
  _count?: { problems: number };
  problems?: ProblemItem[];
}

interface VerticalTopicAccordionProps {
  topics: TopicItem[];
  user: any;
  hasCategoryAccess?: (categoryId: string, isFree?: boolean) => boolean;
  hasProblemAccess?: (problemId: string, categoryId: string, isProbFree?: boolean, isCatFree?: boolean) => boolean;
  onUnlockTopic?: (topic: TopicItem) => void;
  defaultExpandedSlug?: string;
  refreshUser?: () => Promise<void>;
  completedMap?: { [id: string]: boolean };
  onToggleProgress?: (problemId: string) => void;
  forceExpandAll?: boolean;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

export default function VerticalTopicAccordion({
  topics,
  user,
  hasCategoryAccess,
  hasProblemAccess,
  onUnlockTopic,
  defaultExpandedSlug,
  refreshUser,
  completedMap: propCompletedMap,
  onToggleProgress: propToggleProgress,
  forceExpandAll = false,
}: VerticalTopicAccordionProps) {
  const router = useRouter();
  const { isPlusMember } = useAuth();
  const [navigatingProblemId, setNavigatingProblemId] = useState<string | null>(null);
  const [upgradeModal, setUpgradeModal] = useState<{
    isOpen: boolean;
    type: "Brute Force" | "Optimal";
  }>({ isOpen: false, type: "Brute Force" });
  // Map of topicId -> boolean to allow multiple topics to stay open independently until manually closed
  const [expandedTopicIds, setExpandedTopicIds] = useState<{ [id: string]: boolean }>({});
  const { expandedSubtopicKeys, toggleSubtopic, persistExpandedSubtopics } =
    useExpandedSubtopics();
  const hasRestoredScrollRef = React.useRef(false);

  // Sync expanded state with sessionStorage (tab-isolated) and fallback to localStorage
  useIsomorphicLayoutEffect(() => {
    if (typeof window === "undefined") return;
    try {
      let savedIds: string[] | null = null;
      const sessionRaw = sessionStorage.getItem("beenext_topics_expanded_ids");
      if (sessionRaw !== null) {
        savedIds = JSON.parse(sessionRaw);
      } else {
        const localRaw = localStorage.getItem("beenext_expanded_topics");
        if (localRaw !== null) {
          savedIds = JSON.parse(localRaw);
        }
      }

      if (Array.isArray(savedIds) && savedIds.length > 0) {
        const map: { [id: string]: boolean } = {};
        savedIds.forEach((id: string) => {
          map[id] = true;
        });
        setExpandedTopicIds(map);
        sessionStorage.setItem("beenext_topics_expanded_ids", JSON.stringify(savedIds));
        return;
      }

      // If nothing saved yet and defaultExpandedSlug was given:
      if (defaultExpandedSlug) {
        const found = topics.find((t) => t.slug === defaultExpandedSlug);
        if (found) {
          setExpandedTopicIds({ [found.id]: true });
          sessionStorage.setItem("beenext_topics_expanded_ids", JSON.stringify([found.id]));
          localStorage.setItem("beenext_expanded_topics", JSON.stringify([found.id]));
        }
      }
    } catch (e) {
      console.error("Error reading expanded topics from storage:", e);
    }
  }, [defaultExpandedSlug, topics]);

  // Restore scroll position smoothly after expanded topics are rendered into DOM
  useIsomorphicLayoutEffect(() => {
    if (typeof window === "undefined" || hasRestoredScrollRef.current) return;

    const savedYStr = sessionStorage.getItem("beenext_topics_scroll_y");
    if (!savedYStr) {
      hasRestoredScrollRef.current = true;
      return;
    }

    const targetY = parseInt(savedYStr, 10);
    if (isNaN(targetY) || targetY <= 0) {
      hasRestoredScrollRef.current = true;
      return;
    }

    const attemptRestore = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = window.innerHeight;
      const maxScroll = Math.max(0, scrollHeight - clientHeight);

      if (maxScroll >= targetY || maxScroll >= targetY - 50) {
        window.scrollTo({ top: targetY, behavior: "instant" });
        hasRestoredScrollRef.current = true;
        return true;
      }
      return false;
    };

    if (attemptRestore()) return;

    const raf1 = requestAnimationFrame(() => {
      if (attemptRestore()) return;
      const raf2 = requestAnimationFrame(() => {
        attemptRestore();
      });
      return () => cancelAnimationFrame(raf2);
    });

    const timeoutId = setTimeout(() => {
      attemptRestore();
      hasRestoredScrollRef.current = true;
    }, 100);

    return () => {
      cancelAnimationFrame(raf1);
      clearTimeout(timeoutId);
    };
  }, [expandedTopicIds, expandedSubtopicKeys]);

  // Support browser native back and forward buttons (popstate)
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handlePopState = () => {
      hasRestoredScrollRef.current = false;
      const savedYStr = sessionStorage.getItem("beenext_topics_scroll_y");
      if (savedYStr) {
        const targetY = parseInt(savedYStr, 10);
        if (!isNaN(targetY) && targetY > 0) {
          window.scrollTo({ top: targetY, behavior: "instant" });
          requestAnimationFrame(() => {
            window.scrollTo({ top: targetY, behavior: "instant" });
          });
        }
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Completed problems map: use prop if provided, else internal fallback
  const [internalCompletedMap, setInternalCompletedMap] = useState<{ [id: string]: boolean }>({});

  useEffect(() => {
    if (propCompletedMap) return;
    const map: { [id: string]: boolean } = {};
    if (user?.progress) {
      user.progress.forEach((p: any) => {
        if (p.status === "COMPLETED") map[p.problemId] = true;
      });
    } else if (typeof window !== "undefined") {
      try {
        const local = JSON.parse(localStorage.getItem("beenext_progress") || "[]");
        local.forEach((id: string) => {
          map[id] = true;
        });
      } catch (e) {}
    }
    setInternalCompletedMap(map);
  }, [user, propCompletedMap]);

  const activeCompletedMap = propCompletedMap || internalCompletedMap;

  const handleToggle = (problemId: string) => {
    if (propToggleProgress) {
      propToggleProgress(problemId);
      return;
    }

    const isNowCompleted = !internalCompletedMap[problemId];
    setInternalCompletedMap((prev) => ({ ...prev, [problemId]: isNowCompleted }));

    if (isNowCompleted) {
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

    if (user) {
      fetch("/api/user/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problemId,
          status: isNowCompleted ? "COMPLETED" : "IN_PROGRESS",
        }),
      })
        .then(() => {
          if (refreshUser) refreshUser();
        })
        .catch((err) => console.error("Progress update error:", err));
    } else if (typeof window !== "undefined") {
      try {
        const local = JSON.parse(localStorage.getItem("beenext_progress") || "[]");
        const updated = isNowCompleted
          ? Array.from(new Set([...local, problemId]))
          : local.filter((id: string) => id !== problemId);
        localStorage.setItem("beenext_progress", JSON.stringify(updated));
      } catch (e) {}
    }
  };

  const toggleTopic = (topicId: string) => {
    setExpandedTopicIds((prev) => {
      const next = { ...prev };
      if (next[topicId]) {
        delete next[topicId];
      } else {
        next[topicId] = true;
      }
      if (typeof window !== "undefined") {
        try {
          const keys = Object.keys(next);
          sessionStorage.setItem(
            "beenext_topics_expanded_ids",
            JSON.stringify(keys)
          );
          localStorage.setItem(
            "beenext_expanded_topics",
            JSON.stringify(keys)
          );
        } catch (e) {
          console.error("Error saving expanded topics to storage:", e);
        }
      }
      return next;
    });
  };

  const handleBeforeNavigate = (categoryId?: string) => {
    if (typeof window === "undefined") return;
    try {
      sessionStorage.setItem("beenext_topics_scroll_y", String(window.scrollY));
      const currentKeys = Object.keys(expandedTopicIds);
      if (categoryId && !currentKeys.includes(categoryId)) {
        currentKeys.push(categoryId);
      }
      sessionStorage.setItem(
        "beenext_topics_expanded_ids",
        JSON.stringify(currentKeys)
      );
      localStorage.setItem(
        "beenext_expanded_topics",
        JSON.stringify(currentKeys)
      );
      persistExpandedSubtopics();
    } catch (e) {}
  };

  // Check if user owns full bundle (all topics unlocked)
  const ownsFullBundle =
    user?.role === "ADMIN" ||
    Boolean(
      user?.purchases?.some(
        (p: any) => p.purchaseType === "BUNDLE" && p.status === "COMPLETED"
      )
    );

  // Set of category IDs owned individually
  const ownedCategoryIds = new Set<string>();
  if (user?.purchases) {
    user.purchases.forEach((p: any) => {
      if (p.purchaseType === "CATEGORY" && p.status === "COMPLETED" && p.categoryId) {
        ownedCategoryIds.add(p.categoryId);
      }
    });
  }

  const bookmarkedIds = React.useMemo(() => {
    const set = new Set<string>();
    if (Array.isArray(user?.bookmarks)) {
      user.bookmarks.forEach((b: { problemId?: string }) => {
        if (b?.problemId) set.add(b.problemId);
      });
    }
    return set;
  }, [user?.bookmarks]);

  return (
    <div className="w-full space-y-2.5">
      {topics.map((topic, index) => {
        const isExpanded = forceExpandAll || Boolean(expandedTopicIds[topic.id]);
        const topicOrder = String(topic.order || index + 1).padStart(2, "0");
        const problems = topic.problems || [];
        const totalProblems = problems.length || topic._count?.problems || 0;
        const completedCount = problems.filter((p) => activeCompletedMap[p.id]).length;
        const topicProgress =
          totalProblems > 0 ? Math.round((completedCount / totalProblems) * 100) : 0;
        const isTopicComplete = totalProblems > 0 && completedCount === totalProblems;

        return (
          <div
            key={topic.id}
            className={`w-full rounded-2xl border transition-colors duration-150 overflow-hidden ${
              isExpanded
                ? "bg-brand-card border-white/[0.14]"
                : "bg-brand-card/75 hover:bg-brand-card border-white/[0.08] hover:border-white/[0.12]"
            }`}
          >
            {/* Topic Header Row */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => toggleTopic(topic.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggleTopic(topic.id);
                }
              }}
              aria-expanded={isExpanded}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-red/60 transition-colors cursor-pointer select-none"
            >
              {/* Left: Number Badge + Topic Title */}
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border font-mono text-xs font-bold shrink-0 tabular-nums transition-colors ${
                    isTopicComplete
                      ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-400"
                      : "bg-white/[0.04] border-white/[0.08] text-neutral-400"
                  }`}
                >
                  {topicOrder}
                </span>
                <h3
                  className={`text-sm sm:text-[15px] font-semibold tracking-tight truncate ${
                    isExpanded ? "text-white" : "text-neutral-200"
                  }`}
                >
                  {topic.title}
                </h3>
              </div>

              {/* Right: Topic Progress Counter + Mini Progress Bar + Chevron */}
              <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                {totalProblems > 0 && (
                  <div className="flex items-center gap-2.5">
                    <div className="hidden sm:block w-24 md:w-32 h-1.5 rounded-full bg-neutral-800/90 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          isTopicComplete ? "bg-emerald-400" : "bg-emerald-500"
                        }`}
                        style={{ width: `${topicProgress}%` }}
                      />
                    </div>
                    <span
                      className={`text-[11px] font-mono tabular-nums px-2 py-0.5 rounded-md border ${
                        isTopicComplete
                          ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-400 font-semibold"
                          : "bg-brand-black/50 border-white/[0.08] text-neutral-400"
                      }`}
                    >
                      <strong className={completedCount > 0 ? "text-white" : "text-neutral-300"}>
                        {completedCount}
                      </strong>
                      /{totalProblems}
                    </span>
                  </div>
                )}

                <ChevronDown
                  className={`h-4 w-4 text-neutral-400 transition-transform duration-200 ${
                    isExpanded ? "rotate-180 text-white" : ""
                  }`}
                />
              </div>
            </div>

                {/* Expanded Subtopics & Problem Rows */}
                {isExpanded && (
                  <div className="border-t border-white/[0.08] bg-white/[0.015] pl-6 pr-3 py-2.5 sm:pl-8 sm:pr-3.5 sm:py-3 space-y-2">
                    {problems.length === 0 ? (
                      <div className="py-3 px-3 text-xs font-mono text-neutral-500">
                        No problems in this topic yet.
                      </div>
                    ) : (
                      groupProblemsIntoSubtopics(topic.slug, problems).map(
                        (subtopic) => {
                          const isSubExpanded =
                            forceExpandAll ||
                            Boolean(expandedSubtopicKeys[subtopic.key]);
                          const subCompletedCount = subtopic.problems.filter(
                            (p) => activeCompletedMap[p.id]
                          ).length;

                          return (
                            <SubtopicCard
                              key={subtopic.key}
                              title={subtopic.title}
                              completedCount={subCompletedCount}
                              totalCount={subtopic.problems.length}
                              isExpanded={isSubExpanded}
                              onToggle={() => toggleSubtopic(subtopic.key)}
                            >
                              {subtopic.problems.map((problem, pIdx) => {
                                const problemNumber = String(pIdx + 1).padStart(2, "0");
                        const isCompleted = Boolean(activeCompletedMap[problem.id]);
                        const isConceptual = isProblemConceptual(problem.slug);
                        const isBookmarked = bookmarkedIds.has(problem.id);

                        return (
                          <div
                            key={problem.id}
                            className="flex flex-col md:flex-row md:items-center justify-between px-4 py-2.5 transition-colors gap-2.5 hover:bg-white/[0.03]"
                          >
                            {/* Left: Checkbox + Order + Title + Difficulty + Bookmark Badge */}
                            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                              <button
                                type="button"
                                onClick={() => handleToggle(problem.id)}
                                className={`h-4 w-4 rounded flex items-center justify-center border transition-colors shrink-0 ${
                                  isCompleted
                                    ? "bg-emerald-500 border-emerald-500 text-white"
                                    : "bg-transparent border-neutral-600 hover:border-brand-red text-transparent"
                                }`}
                                title={
                                  isCompleted ? "Completed (Click to unmark)" : "Mark as completed"
                                }
                                aria-label={
                                  isCompleted
                                    ? `Mark ${problem.title} as incomplete`
                                    : `Mark ${problem.title} as completed`
                                }
                              >
                                <Check className="h-3 w-3 stroke-[3]" />
                              </button>

                              {(() => {
                                const targetHref = isConceptual
                                  ? `/problem/${problem.slug}`
                                  : `/problem/${problem.slug}/code`;
                                const isNavigating = navigatingProblemId === problem.id;
                                return (
                                  <Link
                                    href={targetHref}
                                    prefetch={false}
                                    onMouseEnter={() => scheduleSelectivePrefetch(router, targetHref)}
                                    onMouseLeave={() => cancelSelectivePrefetch(targetHref)}
                                    onFocus={() => scheduleSelectivePrefetch(router, targetHref, true)}
                                    onClick={() => {
                                      setNavigatingProblemId(problem.id);
                                      handleBeforeNavigate(topic.id);
                                    }}
                                    className={`text-xs sm:text-sm font-medium transition-colors truncate ${
                                      isNavigating
                                        ? "text-brand-red animate-pulse"
                                        : isCompleted
                                          ? "text-neutral-400 hover:text-white"
                                          : "text-neutral-100 hover:text-brand-red"
                                    }`}
                                    title={
                                      isConceptual
                                        ? `View ${problem.title}`
                                        : `Open Coding Playground for ${problem.title}`
                                    }
                                  >
                                    <span className="font-mono text-xs text-neutral-500 tabular-nums mr-2">
                                      {problemNumber}.
                                    </span>
                                    <span>{problem.title}</span>
                                  </Link>
                                );
                              })()}

                              <DifficultyBadge difficulty={problem.difficulty} size="xs" />

                              {isBookmarked && (
                                <Bookmark
                                  className="h-3.5 w-3.5 text-amber-400 fill-amber-400 shrink-0"
                                  aria-label="Bookmarked problem"
                                />
                              )}
                            </div>

                            {/* Right: Action Buttons (Code | LeetCode | Brute | Optimal) */}
                            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] font-mono shrink-0 pl-7 md:pl-0">
                              {!isConceptual && (
                                <Link
                                  href={`/problem/${problem.slug}/code`}
                                  prefetch={false}
                                  onMouseEnter={() =>
                                    scheduleSelectivePrefetch(router, `/problem/${problem.slug}/code`)
                                  }
                                  onMouseLeave={() =>
                                    cancelSelectivePrefetch(`/problem/${problem.slug}/code`)
                                  }
                                  onFocus={() =>
                                    scheduleSelectivePrefetch(router, `/problem/${problem.slug}/code`, true)
                                  }
                                  onClick={() => {
                                    setNavigatingProblemId(problem.id);
                                    handleBeforeNavigate(topic.id);
                                  }}
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-semibold transition-colors ${
                                    navigatingProblemId === problem.id
                                      ? "bg-brand-red border-brand-red text-white animate-pulse"
                                      : "bg-brand-red/10 hover:bg-brand-red border-brand-red/30 hover:border-brand-red text-brand-red hover:text-white"
                                  }`}
                                  title="Open dedicated Coding Playground for this problem"
                                >
                                  <Code2 className="h-3 w-3" />
                                  <span>{navigatingProblemId === problem.id ? "Opening..." : "Code"}</span>
                                </Link>
                              )}

                              {problem.leetcodeUrl ? (
                                <a
                                  href={problem.leetcodeUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 text-amber-400 font-medium transition-colors"
                                  title="Open problem on LeetCode"
                                >
                                  <span>LeetCode</span>
                                  <ExternalLink className="h-2.5 w-2.5 opacity-80" />
                                </a>
                              ) : (
                                <span
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/[0.02] border border-white/[0.05] text-neutral-600 cursor-not-allowed select-none font-medium"
                                  title="No LeetCode problem available"
                                >
                                  <span>LeetCode</span>
                                  <ExternalLink className="h-2.5 w-2.5 opacity-40" />
                                </span>
                              )}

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
                                  onClick={() => handleBeforeNavigate(topic.id)}
                                  className="px-2 py-1 rounded-md bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-neutral-300 hover:text-white transition-colors font-medium"
                                  title="Open Brute Force solution"
                                >
                                  Brute
                                </Link>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setUpgradeModal({ isOpen: true, type: "Brute Force" })
                                  }
                                  className="px-2 py-1 rounded-md bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-neutral-300 hover:text-white transition-colors font-medium"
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
                                  onClick={() => handleBeforeNavigate(topic.id)}
                                  className="px-2 py-1 rounded-md bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-neutral-300 hover:text-white transition-colors font-medium"
                                  title="Open Optimal solution"
                                >
                                  Optimal
                                </Link>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setUpgradeModal({ isOpen: true, type: "Optimal" })
                                  }
                                  className="px-2 py-1 rounded-md bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-neutral-300 hover:text-white transition-colors font-medium"
                                  title="Optimal solution (Plus required)"
                                >
                                  Optimal
                                </button>
                              )}
                            </div>
                          </div>
                                );
                              })}
                            </SubtopicCard>
                          );
                        }
                      )
                    )}
                  </div>
                )}
              </div>
            );
          })}

      {/* Solution Upgrade Modal for Normal Users */}
      <SolutionUpgradeModal
        isOpen={upgradeModal.isOpen}
        solutionType={upgradeModal.type}
        onClose={() => setUpgradeModal({ isOpen: false, type: "Brute Force" })}
      />
    </div>
  );
}
