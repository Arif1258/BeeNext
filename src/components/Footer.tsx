"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, ReceiptText } from "lucide-react";

export const CUSTOMER_SUPPORT_EMAIL = "supportbeenext@gmail.com";
export const COMPANY_ADDRESS =
  "C5, 104, 1st Floor, Larica, Barasat, Kolkata, West Bengal – 700126, India.";

const QUICK_LINKS = [
  { label: "DSA Topics", href: "/topics" },
  { label: "Notes", href: "/notes" },
  { label: "Company Preparation", href: "/company-preparation" },
  { label: "Job Alerts", href: "/job-alerts" },
  { label: "Membership", href: "/membership" },
  { label: "About", href: "/about" },
];

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    handle: "Follow updates",
    href: "https://www.linkedin.com/company/beenext1/",
    iconColorClass: "text-[#0A66C2]",
    hoverBorderClass: "hover:border-[#0A66C2]/45 hover:bg-[#0A66C2]/10",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.225 0zM7.119 20.452H3.555V9h3.564v11.452zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm15.11 13.019h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    handle: "Watch tutorials",
    href: "https://youtube.com/@beenext-y8d?si=1CQNPDjxOsF5u_1C",
    iconColorClass: "text-[#FF0000]",
    hoverBorderClass: "hover:border-[#FF0000]/45 hover:bg-[#FF0000]/10",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const pathname = usePathname();

  // On coding playground pages, the full viewport is dedicated to the IDE without vertical document scroll
  if (
    pathname === "/playground" ||
    (pathname?.startsWith("/problem/") && pathname?.endsWith("/code"))
  ) {
    return null;
  }

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full mt-20 border-t border-white/[0.08] bg-brand-blackDeep text-neutral-400">
      {/* Subtle top brand accent hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-red/50 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-8">
          {/* 1. Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/topics"
              className="inline-flex items-center gap-2.5 group focus:outline-none"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-red text-white font-mono font-bold text-xs shadow-brand transition-transform duration-200 group-hover:scale-105">
                B&gt;
              </span>
              <span className="text-xl font-extrabold text-white tracking-tight leading-none">
                BEE<span className="text-brand-red">NEXT&gt;</span>
              </span>
            </Link>

            <p className="text-xs sm:text-[13.5px] text-neutral-400 leading-relaxed max-w-sm">
              DSA learning and technical interview preparation platform with an interactive coding playground, curated study notes, company preparation tracks, and verified job alerts.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-brand-card px-3 py-1 text-[11px] font-mono font-semibold tracking-wider text-neutral-300">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-red" aria-hidden="true" />
              <span>Learn. Code. Grow.</span>
            </div>
          </div>

          {/* 2. Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/90 font-mono">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[13px]">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-neutral-400 hover:text-white transition-all duration-200"
                  >
                    <span
                      className="h-px w-0 bg-brand-red transition-all duration-200 group-hover:w-2.5"
                      aria-hidden="true"
                    />
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Support & Legal */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/90 font-mono">
              Support &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <a
                  href={`mailto:${CUSTOMER_SUPPORT_EMAIL}`}
                  className="group inline-flex items-center gap-2.5 text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-brand-card text-brand-red transition-all duration-200 group-hover:border-brand-red/40 group-hover:bg-brand-red/10">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span>Contact Us</span>
                </a>
              </li>
              <li>
                <Link
                  href="/orders"
                  className="group inline-flex items-center gap-2.5 text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-brand-card text-neutral-300 transition-all duration-200 group-hover:border-white/[0.2] group-hover:text-white">
                    <ReceiptText className="h-3.5 w-3.5" />
                  </span>
                  <span>Order History</span>
                </Link>
              </li>
              <li className="pt-1">
                <a
                  href={`mailto:${CUSTOMER_SUPPORT_EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-brand-card/70 px-3 py-2 text-xs font-mono text-neutral-300 hover:text-white hover:border-brand-red/40 hover:bg-brand-card transition-all duration-200 break-all max-w-full"
                >
                  <span className="truncate">{CUSTOMER_SUPPORT_EMAIL}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* 4. Connect With Us */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/90 font-mono">
              Connect With Us
            </h3>
            <div className="flex flex-row sm:flex-col gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} (${social.handle})`}
                  className={`group flex flex-1 sm:flex-none items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-brand-card px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5 ${social.hoverBorderClass}`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/[0.05] transition-transform duration-200 group-hover:scale-110 ${social.iconColorClass}`}
                    >
                      {social.icon}
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-semibold text-neutral-200 group-hover:text-white leading-tight">
                        {social.name}
                      </span>
                      <span className="hidden lg:block text-[10.5px] text-neutral-500 leading-tight truncate mt-0.5">
                        {social.handle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-neutral-500 transition-all duration-200 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-xs text-neutral-400">
            &copy; {currentYear} BeeNext. All rights reserved.
          </p>
          <p className="text-[11px] font-mono text-neutral-500 tracking-wide">
            Structured DSA &amp; Placement Preparation
          </p>
        </div>
      </div>
    </footer>
  );
}
