"use client";

import React, { useEffect, useState } from "react";
import { getCompanyMonogram, resolveCompanyLogo } from "@/lib/companyLogos";

interface CompanyLogoBadgeProps {
  companyName: string;
  companyId?: string;
  logo?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CONFIG = {
  sm: {
    box: "h-7 w-7 rounded-lg p-1",
    fallback: "h-7 w-7 rounded-lg text-[10px]",
    dot: "top-1 right-1 h-1 w-1",
    px: 20,
  },
  md: {
    box: "h-10 w-10 rounded-xl p-1.5",
    fallback: "h-10 w-10 rounded-xl text-xs",
    dot: "top-1 right-1 h-1.5 w-1.5",
    px: 28,
  },
  lg: {
    box: "h-11 w-11 rounded-xl p-1.5",
    fallback: "h-11 w-11 rounded-xl text-sm",
    dot: "top-1.5 right-1.5 h-1.5 w-1.5",
    px: 32,
  },
} as const;

export default function CompanyLogoBadge({
  companyName,
  companyId,
  logo,
  size = "md",
  className = "",
}: CompanyLogoBadgeProps) {
  const resolvedLogo = resolveCompanyLogo(companyName, logo);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [resolvedLogo]);

  const cfg = SIZE_CONFIG[size];
  const monogram = getCompanyMonogram(companyName, companyId);

  if (resolvedLogo && !imgFailed) {
    return (
      <div
        className={`flex ${cfg.box} items-center justify-center border border-white/15 bg-white shrink-0 overflow-hidden ${className}`}
      >
        <img
          src={resolvedLogo}
          alt={`${companyName} logo`}
          width={cfg.px}
          height={cfg.px}
          className="h-full w-full object-contain"
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex ${cfg.fallback} items-center justify-center border border-white/[0.1] bg-neutral-950 font-mono font-extrabold tracking-tight text-white shrink-0 ${className}`}
      aria-hidden="true"
    >
      <span>{monogram}</span>
      <span className={`absolute ${cfg.dot} rounded-full bg-brand-red`} />
    </div>
  );
}
