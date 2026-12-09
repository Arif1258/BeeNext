"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const SUBTOPIC_SESSION_KEY = "beenext_subtopics_expanded_keys";
const SUBTOPIC_LOCAL_KEY = "beenext_expanded_subtopics";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/**
 * Persists expanded subtopic keys across problem navigation and browser back/forward.
 */
export function useExpandedSubtopics() {
  const [expandedSubtopicKeys, setExpandedSubtopicKeys] = useState<{
    [key: string]: boolean;
  }>({});

  useIsomorphicLayoutEffect(() => {
    if (typeof window === "undefined") return;
    try {
      let savedKeys: string[] | null = null;
      const sessionRaw = sessionStorage.getItem(SUBTOPIC_SESSION_KEY);
      if (sessionRaw !== null) {
        savedKeys = JSON.parse(sessionRaw);
      } else {
        const localRaw = localStorage.getItem(SUBTOPIC_LOCAL_KEY);
        if (localRaw !== null) {
          savedKeys = JSON.parse(localRaw);
        }
      }

      if (Array.isArray(savedKeys) && savedKeys.length > 0) {
        const map: { [key: string]: boolean } = {};
        savedKeys.forEach((key) => {
          if (typeof key === "string" && key.length > 0) {
            map[key] = true;
          }
        });
        setExpandedSubtopicKeys(map);
        sessionStorage.setItem(SUBTOPIC_SESSION_KEY, JSON.stringify(savedKeys));
      }
    } catch (e) {
      console.error("Error reading expanded subtopics from storage:", e);
    }
  }, []);

  const persistExpandedSubtopics = (keysMap = expandedSubtopicKeys) => {
    if (typeof window === "undefined") return;
    try {
      const keys = Object.keys(keysMap).filter((k) => keysMap[k]);
      sessionStorage.setItem(SUBTOPIC_SESSION_KEY, JSON.stringify(keys));
      localStorage.setItem(SUBTOPIC_LOCAL_KEY, JSON.stringify(keys));
    } catch (e) {
      console.error("Error saving expanded subtopics to storage:", e);
    }
  };

  const toggleSubtopic = (key: string) => {
    setExpandedSubtopicKeys((prev) => {
      const next = { ...prev };
      if (next[key]) {
        delete next[key];
      } else {
        next[key] = true;
      }
      persistExpandedSubtopics(next);
      return next;
    });
  };

  return {
    expandedSubtopicKeys,
    toggleSubtopic,
    persistExpandedSubtopics,
  };
}

interface SubtopicCardProps {
  title: string;
  completedCount: number;
  totalCount: number;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

/**
 * Compact collapsible subtopic container styled to match BeeNext's red/black/white sheet hierarchy.
 */
export function SubtopicCard({
  title,
  completedCount,
  totalCount,
  isExpanded,
  onToggle,
  children,
}: SubtopicCardProps) {
  const progress =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const isComplete = totalCount > 0 && completedCount === totalCount;

  return (
    <div
      className={`rounded-xl border transition-colors duration-150 overflow-hidden ${
        isExpanded
          ? "border-white/[0.12] bg-white/[0.04]"
          : "border-white/[0.08] bg-white/[0.025] hover:border-white/[0.14] hover:bg-white/[0.04]"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        className="w-full px-3 sm:px-3.5 py-2.5 flex items-center justify-between gap-3 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-white/25 transition-colors cursor-pointer select-none"
      >
        <span
          className={`text-xs sm:text-[13px] font-semibold tracking-tight truncate min-w-0 ${
            isExpanded ? "text-white" : "text-neutral-200"
          }`}
        >
          {title}
        </span>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {totalCount > 0 && (
            <div className="flex items-center gap-2">
              <div className="hidden sm:block w-16 md:w-20 h-1 rounded-full bg-neutral-800/90 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isComplete ? "bg-emerald-400" : "bg-emerald-500"
                  }`}
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span
                className={`text-[11px] font-mono tabular-nums px-1.5 py-0.5 rounded border ${
                  isComplete
                    ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-400 font-semibold"
                    : "bg-brand-black/50 border-white/[0.08] text-neutral-400"
                }`}
              >
                <strong className={completedCount > 0 ? "text-white" : "text-neutral-300"}>
                  {completedCount}
                </strong>
                /{totalCount}
              </span>
            </div>
          )}

          <ChevronDown
            className={`h-3.5 w-3.5 text-neutral-400 transition-transform duration-200 ${
              isExpanded ? "rotate-180 text-white" : ""
            }`}
          />
        </div>
      </button>

      {isExpanded && (
        <div className="border-t border-white/[0.07] bg-white/[0.025] divide-y divide-white/[0.06]">
          {children}
        </div>
      )}
    </div>
  );
}
