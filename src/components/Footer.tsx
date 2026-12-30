"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";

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
    href: "https://www.linkedin.com/company/beenext1/",
    iconColorClass: "text-[#0A66C2]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.225 0zM7.119 20.452H3.555V9h3.564v11.452zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm15.11 13.019h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com/@beenext-y8d?si=1CQNPDjxOsF5u_1C",
    iconColorClass: "text-[#FF0000]",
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
    <footer className="w-full border-t border-brand-border bg-brand-black text-neutral-400 mt-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-9 sm:py-10">
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* 1. BEENEXT> */}
          <div className="lg:col-span-4 space-y-3">
            <Link href="/topics" className="inline-flex items-center space-x-2.5 group">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-red text-white font-mono font-bold text-xs shadow-brand transition-transform duration-150 group-hover:scale-105">
                B&gt;
              </span>
              <span className="text-lg font-extrabold text-white tracking-tight">
                BEE<span className="text-brand-red">NEXT&gt;</span>
              </span>
            </Link>
            <p className="text-xs sm:text-[13px] text-neutral-400 leading-relaxed max-w-sm">
              DSA learning and technical interview preparation platform with interactive coding playground, study notes, company preparation, and verified job alerts.
            </p>
            <p className="text-xs font-mono font-semibold text-brand-red tracking-wide">
              Learn. Code. Grow.
            </p>
          </div>

          {/* 2. Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px]">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-neutral-400 hover:text-white transition-colors duration-150 inline-flex items-center hover:translate-x-0.5 transform"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Support & Legal */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Support &amp; Legal
            </h3>
            <ul className="space-y-2 text-xs sm:text-[13px]">
              <li>
                <a
                  href={`mailto:${CUSTOMER_SUPPORT_EMAIL}`}
                  className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors duration-150 group"
                >
                  <Mail className="h-3.5 w-3.5 text-brand-red shrink-0 transition-transform duration-150 group-hover:scale-110" />
                  <span>Contact Us</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CUSTOMER_SUPPORT_EMAIL}`}
                  className="text-neutral-400 hover:text-brand-red font-mono text-xs transition-colors duration-150 break-all"
                >
                  {CUSTOMER_SUPPORT_EMAIL}
                </a>
              </li>
              <li>
                <Link
                  href="/orders"
                  className="text-neutral-400 hover:text-white transition-colors duration-150 inline-flex items-center hover:translate-x-0.5 transform"
                >
                  Order History
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. Connect With Us */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono">
              Connect With Us
            </h3>
            <div className="flex flex-col items-start gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] text-neutral-400 hover:text-white transition-colors duration-150 group"
                >
                  <span
                    className={`flex h-4 w-4 items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-110 ${social.iconColorClass}`}
                  >
                    {social.icon}
                  </span>
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 pt-5 border-t border-brand-border/60 flex items-center justify-between text-neutral-500 font-mono text-xs">
          <p>&copy; {currentYear} BEENEXT<span className="text-brand-red">&gt;</span>. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
