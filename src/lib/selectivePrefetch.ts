"use client";

import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";

const MAX_PREFETCHED_CACHE = 80;
const HOVER_INTENT_DELAY_MS = 65;
const MIN_PREFETCH_INTERVAL_MS = 120;

const prefetchedRoutes = new Set<string>();
const pendingTimers = new Map<string, ReturnType<typeof setTimeout>>();
let lastPrefetchTimestamp = 0;

/**
 * Schedules a deduplicated, intent-debounced, and rate-limited Next.js route prefetch
 * on hover or keyboard focus so problem pages preload selectively without flooding.
 */
export function scheduleSelectivePrefetch(
  router: AppRouterInstance,
  href: string,
  immediate = false
): void {
  if (!href || prefetchedRoutes.has(href)) return;

  if (pendingTimers.has(href)) return;

  const runPrefetch = () => {
    pendingTimers.delete(href);
    if (prefetchedRoutes.has(href)) return;

    const now = Date.now();
    if (now - lastPrefetchTimestamp < MIN_PREFETCH_INTERVAL_MS) {
      return;
    }

    lastPrefetchTimestamp = now;
    if (prefetchedRoutes.size >= MAX_PREFETCHED_CACHE) {
      const oldest = prefetchedRoutes.values().next().value;
      if (oldest) prefetchedRoutes.delete(oldest);
    }
    prefetchedRoutes.add(href);

    try {
      router.prefetch(href);
    } catch {
      // Ignore transient prefetch errors
    }
  };

  if (immediate) {
    runPrefetch();
    return;
  }

  const timer = setTimeout(runPrefetch, HOVER_INTENT_DELAY_MS);
  pendingTimers.set(href, timer);
}

/**
 * Cancels a pending hover-intent prefetch when the pointer leaves before the intent delay.
 */
export function cancelSelectivePrefetch(href: string): void {
  const timer = pendingTimers.get(href);
  if (timer) {
    clearTimeout(timer);
    pendingTimers.delete(href);
  }
}
