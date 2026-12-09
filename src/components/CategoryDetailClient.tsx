"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  ChevronLeft,
  Check,
  ExternalLink,
  Code2,
} from "lucide-react";
import DifficultyBadge from "@/components/DifficultyBadge";
import SolutionUpgradeModal from "@/components/SolutionUpgradeModal";
import { isProblemConceptual } from "@/lib/conceptualSlugs";
import {
  scheduleSelectivePrefetch,
  cancelSelectivePrefetch,
} from "@/lib/selectivePrefetch";
import { SubtopicCard, useExpandedSubtopics } from "@/components/SubtopicCard";
import { groupProblemsIntoSubtopics } from "@/lib/dsaSubtopics";

interface CategoryDetailClientProps {
  initialCategory: any;
  initialProblems: any[];
}

export default function CategoryDetailClient({
  initialCategory,
  initialProblems,
}: CategoryDetailClientProps) {
  const router = useRouter();
  const { user, isPlusMember, hasCategoryAccess, refreshUser } = useAuth();
  const [navigatingProblemId, setNavigatingProblemId] = useState<string | null>(null);
  const [category] = useState<any>(initialCategory);
  const [problems] = useState<any[]>(initialProblems);
  const [upgradeModal, setUpgradeModal] = useState<{
    isOpen: boolean;
    type: "Brute Force" | "Optimal";
  }>({ isOpen: false, type: "Brute Force" });
  const { expandedSubtopicKeys, toggleSubtopic, persistExpandedSubtopics } =
    useExpandedSubtopics();

  const handleBeforeNavigate = () => {
    if (typeof window === "undefined" || !category?.id) return;
    try {
      const raw =
        sessionStorage.getItem("beenext_topics_expanded_ids") ||
        localStorage.getItem("beenext_expanded_topics");
      const list = raw ? JSON.parse(raw) : [];
      if (Array.isArray(list) && !list.includes(category.id)) {
        const updated = [...list, category.id];
        sessionStorage.setItem("beenext_topics_expanded_ids", JSON.stringify(updated));
        localStorage.setItem("beenext_expanded_topics", JSON.stringify(updated));
      }
      persistExpandedSubtopics();
    } catch (e) {}
  };

  // Completed map
  const [completedMap, setCompletedMap] = useState<{ [id: string]: boolean }>({});

  useEffect(() => {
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
    setCompletedMap(map);
  }, [user]);

  const handleToggleProgress = async (problemId: string) => {
    const isNowCompleted = !completedMap[problemId];
    setCompletedMap((prev) => ({ ...prev, [problemId]: isNowCompleted }));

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
      try {
        await fetch("/api/user/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            problemId,
            status: isNowCompleted ? "COMPLETED" : "IN_PROGRESS",
          }),
        });
        if (refreshUser) refreshUser();
      } catch (err) {
        console.error("Progress update error:", err);
      }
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

  const isTopicFree = category
    ? category.isFree || category.slug === "sorting" || category.slug === "sorting-techniques"
    : false;

  const completedCount = problems.filter((p) => completedMap[p.id]).length;

  return (
    <div className="min-h-screen bg-brand-black text-white py-10 px-4 sm:px-6 lg:px-8 selection:bg-brand-red selection:text-white">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Breadcrumb Navigation */}
        <Link
          href="/topics"
          scroll={false}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back to All Topics</span>
        </Link>

        {/* Clean Topic Header (Title Only + Progress) */}
        {category && (
          <div className="rounded-2xl border border-brand-border bg-brand-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {category.title}
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-neutral-400">
                Completed:{" "}
                <span className="text-emerald-400 font-bold">
                  {completedCount} / {problems.length}
                </span>
              </span>
            </div>
          </div>
        )}

        {/* Expandable Subtopics & Clean Problem Rows */}
        {problems.length === 0 ? (
          <div className="rounded-xl border border-brand-border bg-brand-card py-12 text-center text-neutral-500 font-mono text-xs">
            Problems are currently being curated for this topic.
          </div>
        ) : (
          <div className="space-y-2.5 pl-2 sm:pl-4">
            {groupProblemsIntoSubtopics(category?.slug || "", problems).map(
              (subtopic) => {
                const subCompletedCount = subtopic.problems.filter(
                  (p) => completedMap[p.id]
                ).length;
                const isSubExpanded = Boolean(expandedSubtopicKeys[subtopic.key]);

                return (
                  <SubtopicCard
                    key={subtopic.key}
                    title={subtopic.title}
                    completedCount={subCompletedCount}
                    totalCount={subtopic.problems.length}
                    isExpanded={isSubExpanded}
                    onToggle={() => toggleSubtopic(subtopic.key)}
                  >
                    <div className="divide-y divide-white/[0.06] bg-transparent px-1 sm:px-2 py-1">
                      {subtopic.problems.map((prob, idx) => {
                        const problemNum = String(idx + 1).padStart(2, "0");
                const isCompleted = Boolean(completedMap[prob.id]);

                return (
                  <div
                    key={prob.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between py-2.5 px-2 hover:bg-white/[0.03] rounded-md transition-colors gap-2"
                  >
                    {/* Left: Checkbox + Problem Name + Difficulty */}
                    <div className="flex items-center space-x-2 sm:space-x-2.5 min-w-0 flex-1">
                      {/* Checkbox */}
                      <button
                        type="button"
                        onClick={() => handleToggleProgress(prob.id)}
                        className={`h-4 w-4 rounded flex items-center justify-center border transition-all flex-shrink-0 ${
                          isCompleted
                            ? "bg-emerald-500 border-emerald-500 text-white"
                            : "bg-transparent border-neutral-600 hover:border-brand-red text-transparent"
                        }`}
                        title={isCompleted ? "Completed (Click to unmark)" : "Mark as completed"}
                      >
                        <Check className="h-3 w-3 stroke-[3]" />
                      </button>

                      {/* Problem Title Link - Navigates to Overview for conceptual topics, or Coding Playground for coding problems */}
                      {(() => {
                        const isConceptual = isProblemConceptual(prob.slug);
                        const targetHref = isConceptual ? `/problem/${prob.slug}` : `/problem/${prob.slug}/code`;
                        const isNavigating = navigatingProblemId === prob.id;
                        return (
                          <Link
                            href={targetHref}
                            prefetch={false}
                            onMouseEnter={() => scheduleSelectivePrefetch(router, targetHref)}
                            onMouseLeave={() => cancelSelectivePrefetch(targetHref)}
                            onFocus={() => scheduleSelectivePrefetch(router, targetHref, true)}
                            onClick={() => {
                              setNavigatingProblemId(prob.id);
                              handleBeforeNavigate();
                            }}
                            className={`text-xs sm:text-sm font-medium transition-colors truncate ${
                              isNavigating
                                ? "text-brand-red animate-pulse"
                                : isCompleted
                                  ? "text-neutral-500 line-through decoration-neutral-600 hover:text-neutral-300"
                                  : "text-neutral-100 hover:text-brand-red"
                            }`}
                            title={isConceptual ? `View ${prob.title}` : `Open Coding Playground for ${prob.title}`}
                          >
                            <span className="font-mono text-neutral-500 mr-2">
                              {problemNum}.
                            </span>
                            <span>{prob.title}</span>
                          </Link>
                        );
                      })()}

                      {/* Difficulty Label directly after the title */}
                      <DifficultyBadge difficulty={prob.difficulty} />
                    </div>

                    {/* Right: Code | LeetCode | Brute | Optimal */}
                    <div className="flex flex-wrap items-center space-x-2 sm:space-x-3 text-xs font-mono flex-shrink-0 pl-6 sm:pl-0">
                      {/* 1. Code (Only for non-conceptual coding problems) */}
                      {!isProblemConceptual(prob.slug) && (
                        <>
                          <Link
                            href={`/problem/${prob.slug}/code`}
                            prefetch={false}
                            onMouseEnter={() =>
                              scheduleSelectivePrefetch(router, `/problem/${prob.slug}/code`)
                            }
                            onMouseLeave={() =>
                              cancelSelectivePrefetch(`/problem/${prob.slug}/code`)
                            }
                            onFocus={() =>
                              scheduleSelectivePrefetch(router, `/problem/${prob.slug}/code`, true)
                            }
                            onClick={() => {
                              setNavigatingProblemId(prob.id);
                              handleBeforeNavigate();
                            }}
                            className={`font-medium transition-colors inline-flex items-center gap-1.5 ${
                              navigatingProblemId === prob.id
                                ? "text-brand-red animate-pulse"
                                : "text-neutral-300 hover:text-brand-red"
                            }`}
                            title="Open dedicated Coding Playground for this problem"
                          >
                            <Code2 className="h-3.5 w-3.5 text-brand-red" />
                            <span>{navigatingProblemId === prob.id ? "Opening..." : "Code"}</span>
                          </Link>

                          <span className="text-neutral-700 select-none">|</span>
                        </>
                      )}

                      {/* 2. LeetCode */}
                      {prob.leetcodeUrl ? (
                        <a
                          href={prob.leetcodeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-amber-500 hover:text-amber-400 font-semibold transition-colors inline-flex items-center gap-0.5"
                          title="Open problem on LeetCode"
                        >
                          <span>LeetCode</span>
                          <ExternalLink className="h-2.5 w-2.5 opacity-80" />
                        </a>
                      ) : (
                        <span
                          className="text-neutral-500 opacity-40 select-none inline-flex items-center gap-0.5 cursor-not-allowed font-semibold"
                          title="No LeetCode problem available"
                        >
                          <span>LeetCode</span>
                          <ExternalLink className="h-2.5 w-2.5 opacity-40 grayscale" />
                        </span>
                      )}

                      <span className="text-neutral-700 select-none">|</span>

                      {/* 4. Brute */}
                      {isPlusMember ? (
                        <Link
                          href={`/problem/${prob.slug}/brute-force`}
                          prefetch={false}
                          onMouseEnter={() =>
                            scheduleSelectivePrefetch(router, `/problem/${prob.slug}/brute-force`)
                          }
                          onMouseLeave={() =>
                            cancelSelectivePrefetch(`/problem/${prob.slug}/brute-force`)
                          }
                          onFocus={() =>
                            scheduleSelectivePrefetch(router, `/problem/${prob.slug}/brute-force`, true)
                          }
                          onClick={handleBeforeNavigate}
                          className="text-neutral-300 hover:text-white hover:underline transition-colors font-medium"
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
                          className="text-neutral-300 hover:text-white hover:underline transition-colors font-medium"
                          title="Brute Force solution (Plus required)"
                        >
                          Brute
                        </button>
                      )}

                      <span className="text-neutral-700 select-none">|</span>

                      {/* 5. Optimal */}
                      {isPlusMember ? (
                        <Link
                          href={`/problem/${prob.slug}/optimal`}
                          prefetch={false}
                          onMouseEnter={() =>
                            scheduleSelectivePrefetch(router, `/problem/${prob.slug}/optimal`)
                          }
                          onMouseLeave={() =>
                            cancelSelectivePrefetch(`/problem/${prob.slug}/optimal`)
                          }
                          onFocus={() =>
                            scheduleSelectivePrefetch(router, `/problem/${prob.slug}/optimal`, true)
                          }
                          onClick={handleBeforeNavigate}
                          className="text-neutral-300 hover:text-white hover:underline transition-colors font-medium"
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
                          className="text-neutral-300 hover:text-white hover:underline transition-colors font-medium"
                          title="Optimal solution (Plus required)"
                        >
                          Optimal
                        </button>
                      )}
                    </div>
                  </div>
                        );
                      })}
                    </div>
                  </SubtopicCard>
                );
              }
            )}
          </div>
        )}
      </div>

      {/* Solution Upgrade Modal for Normal Users */}
      <SolutionUpgradeModal
        isOpen={upgradeModal.isOpen}
        solutionType={upgradeModal.type}
        onClose={() => setUpgradeModal({ isOpen: false, type: "Brute Force" })}
      />
    </div>
  );
}
