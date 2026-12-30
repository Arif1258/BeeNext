"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Laptop, X } from "lucide-react";

const MOBILE_WELCOME_SESSION_KEY = "beenext_mobile_welcome_dismissed";

function isMobilePhoneDevice(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(max-width: 767px)").matches ||
    (window.matchMedia("(pointer: coarse)").matches &&
      Math.min(window.innerWidth, window.innerHeight) < 768)
  );
}

export default function MobileWelcomePopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isMobilePhoneDevice()) return;

    try {
      if (window.sessionStorage.getItem(MOBILE_WELCOME_SESSION_KEY) === "1") {
        return;
      }
    } catch {
      // ignore storage errors in restricted browsing modes
    }

    setVisible(true);
  }, []);

  const dismiss = useCallback(() => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(MOBILE_WELCOME_SESSION_KEY, "1");
    } catch {
      // ignore storage errors in restricted browsing modes
    }
  }, []);

  useEffect(() => {
    if (!visible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [visible, dismiss]);

  if (!visible) return null;

  return (
    <div
      data-testid="mobile-welcome-overlay"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-mobile-welcome-fade"
      onClick={dismiss}
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-welcome-title"
      aria-describedby="mobile-welcome-desc"
    >
      <div
        className="relative w-full max-w-sm rounded-2xl border border-white/[0.12] bg-brand-card p-6 text-center shadow-2xl animate-mobile-welcome-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top-right Close Button */}
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] text-neutral-400 hover:bg-white/[0.1] hover:text-white transition"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Subtle Laptop Icon Badge */}
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-red/30 bg-brand-red/15 text-brand-red shadow-brand">
          <Laptop className="h-6 w-6" />
        </div>

        {/* Brand Label */}
        <p className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-brand-red">
          BEENEXT<span className="text-brand-red">&gt;</span>
        </p>

        {/* Heading */}
        <h2
          id="mobile-welcome-title"
          className="text-lg font-bold tracking-tight text-white leading-snug"
        >
          For a Better Learning Experience <span aria-hidden="true">💻</span>
        </h2>

        {/* Body Copy */}
        <p
          id="mobile-welcome-desc"
          className="mt-2.5 text-sm leading-relaxed text-neutral-300"
        >
          BEENEXT<span className="text-brand-red">&gt;</span> is best experienced on a laptop or desktop. We recommend using a
          larger screen for a better coding and learning experience.
        </p>

        {/* Dismiss CTA */}
        <button
          type="button"
          onClick={dismiss}
          className="mt-5 w-full rounded-xl bg-brand-red hover:bg-brand-redHover px-4 py-2.5 text-sm font-semibold text-white transition shadow-brand"
        >
          Continue on Mobile
        </button>
      </div>
    </div>
  );
}
