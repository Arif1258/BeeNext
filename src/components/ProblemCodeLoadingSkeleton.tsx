import React from "react";

/**
 * Split-pane dark loading skeleton matching /problem/[slug]/code layout
 * for instant visual feedback when opening a problem in the Coding Playground.
 */
export default function ProblemCodeLoadingSkeleton() {
  return (
    <div className="h-[calc(100dvh-4rem)] max-h-[calc(100dvh-4rem)] overflow-hidden bg-brand-black text-white flex flex-col p-2.5 sm:p-3">
      <div className="mx-auto max-w-[1750px] w-full flex-1 flex flex-col min-h-0 animate-pulse">
        <div className="flex items-center justify-between border-b border-brand-border/60 pb-1.5 shrink-0">
          <div className="h-7 w-36 rounded-lg bg-neutral-900 border border-neutral-800" />
          <div className="h-6 w-28 rounded bg-neutral-900 border border-neutral-800" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 flex-1 min-h-0 pt-2 items-stretch">
          {/* Left column skeleton */}
          <div className="lg:col-span-5 rounded-xl border border-brand-border bg-brand-card p-4 space-y-4">
            <div className="space-y-2 border-b border-brand-border/60 pb-3">
              <div className="h-5 w-16 rounded bg-white/[0.08]" />
              <div className="h-7 w-64 max-w-full rounded bg-white/[0.08]" />
            </div>
            <div className="space-y-2">
              <div className="h-3.5 w-24 rounded bg-white/[0.06]" />
              <div className="h-4 w-full rounded bg-white/[0.05]" />
              <div className="h-4 w-5/6 rounded bg-white/[0.05]" />
              <div className="h-4 w-4/6 rounded bg-white/[0.04]" />
            </div>
            <div className="rounded-xl bg-neutral-900 border border-neutral-800 p-4 space-y-2">
              <div className="h-3.5 w-24 rounded bg-white/[0.07]" />
              <div className="h-3.5 w-3/4 rounded bg-white/[0.05]" />
              <div className="h-3.5 w-1/2 rounded bg-white/[0.05]" />
            </div>
          </div>

          {/* Right column editor skeleton */}
          <div className="lg:col-span-7 rounded-xl border border-brand-border bg-brand-card flex flex-col overflow-hidden">
            <div className="h-11 border-b border-brand-border/60 bg-neutral-900/70 px-4 flex items-center justify-between">
              <div className="h-6 w-24 rounded bg-white/[0.07]" />
              <div className="flex items-center gap-2">
                <div className="h-6 w-24 rounded bg-white/[0.07]" />
                <div className="h-6 w-16 rounded bg-white/[0.07]" />
              </div>
            </div>
            <div className="flex-1 bg-neutral-950 p-4 space-y-3">
              <div className="h-4 w-48 rounded bg-white/[0.05]" />
              <div className="h-4 w-72 rounded bg-white/[0.04]" />
              <div className="h-4 w-60 rounded bg-white/[0.04]" />
              <div className="h-4 w-32 rounded bg-white/[0.04]" />
            </div>
            <div className="h-12 border-t border-brand-border/60 bg-neutral-900/70 px-4 flex items-center justify-end gap-2">
              <div className="h-8 w-24 rounded-lg bg-white/[0.07]" />
              <div className="h-8 w-24 rounded-lg bg-brand-red/30" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
