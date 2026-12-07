import React from "react";

interface RouteLoadingSkeletonProps {
  maxWidthClass?: string;
  cards?: number;
}

/**
 * Lightweight dark-theme route transition skeleton for instant visual feedback
 * while App Router streams dynamic or revalidating route segments.
 */
export default function RouteLoadingSkeleton({
  maxWidthClass = "max-w-[1440px]",
  cards = 3,
}: RouteLoadingSkeletonProps) {
  return (
    <div className="min-h-screen bg-brand-black text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className={`mx-auto w-full ${maxWidthClass} space-y-6 animate-pulse`}>
        <div className="border-b border-white/[0.08] pb-5 space-y-2.5">
          <div className="h-8 w-56 rounded-lg bg-white/[0.07]" />
          <div className="h-4 w-96 max-w-full rounded bg-white/[0.05]" />
        </div>

        <div className="space-y-4">
          {Array.from({ length: cards }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-white/[0.08] bg-brand-card/60 p-5 sm:p-6 space-y-3"
            >
              <div className="h-5 w-48 rounded bg-white/[0.07]" />
              <div className="h-4 w-full rounded bg-white/[0.05]" />
              <div className="h-4 w-3/4 rounded bg-white/[0.04]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
