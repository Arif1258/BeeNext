import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import { CUSTOMER_SUPPORT_EMAIL } from "@/components/Footer";

interface SocialLinkItem {
  platform: string;
  label: string;
  url: string;
  iconColorClass: string;
  icon: React.ReactNode;
}

const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    platform: "YouTube",
    label: "BeeNext Official YouTube",
    url: "https://youtube.com/@beenext-y8d?si=1CQNPDjxOsF5u_1C",
    iconColorClass: "text-[#FF0000]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    platform: "LinkedIn",
    label: "BeeNext Official LinkedIn",
    url: "https://www.linkedin.com/company/beenext1/",
    iconColorClass: "text-[#0A66C2]",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.225 0zM7.119 20.452H3.555V9h3.564v11.452zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm15.11 13.019h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286z" />
      </svg>
    ),
  },
];

export const metadata: Metadata = {
  title: "About BeeNext - DSA & Interview Preparation Platform",
  description:
    "Learn about BeeNext: 464 curated DSA problems, interactive coding playground, daily challenges, study notes, company-wise preparation, job alerts, membership, and certification.",
};

interface SectionItem {
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
}

const SECTIONS: SectionItem[] = [
  {
    title: "About BeeNext",
    description:
      "BeeNext is a technical interview preparation platform for computer science students and software engineers. Our core DSA curriculum follows Striver's renowned A to Z DSA Sheet, bringing curated coding problems, live code execution, protected study notes, company-wise preparation, and verified job alerts together in one focused workspace.",
  },
  {
    title: "DSA Sheet",
    description:
      "Practice 464 curated coding problems organized across 20 structured topics from Arrays to Dynamic Programming, with difficulty tags, progress tracking, an activity heatmap, and detailed problem statements. All 464 problems are free to browse and study, while full Brute Force and Optimal code solutions with complexity breakdowns are unlocked with BeeNext Plus.",
    href: "/topics",
    linkLabel: "Explore DSA Sheet",
  },
  {
    title: "Coding Playground",
    description:
      "Write, test, and submit solutions directly in the browser using the interactive Monaco code editor across C++, Java, Python, and JavaScript. Run evaluates code against sample or custom inputs, while Submit validates your solution against hidden test suites. Unrestricted runs and submissions across all 464 problems require an active BeeNext Plus membership.",
  },
  {
    title: "Daily Challenge",
    description:
      "A single non-repeating problem is highlighted every day (resetting at midnight IST) to help build consistent problem-solving habits and maintain your daily streak. Logged-in Normal accounts receive 1 free Run and 1 free Submit per day on the Daily Challenge, whereas Plus members enjoy unlimited daily attempts.",
    href: "/topics",
    linkLabel: "View Today's Challenge",
  },
  {
    title: "Study Notes",
    description:
      "Access protected PDF notes across 8 core tracks—DSA topics, CS Fundamentals (DBMS, OS, Computer Networks, OOPs), Programming Languages (C, C++, Java, Python), Frontend & Backend Development, Databases, DevOps, Version Control (Git & GitHub), and SQL Interview Questions. Study Notes are available exclusively to active BeeNext Plus members.",
    href: "/notes",
    linkLabel: "Browse Study Notes",
  },
  {
    title: "Company-wise Preparation",
    description:
      "Prepare specifically for technical hiring tracks with curated Infosys SP/DSE coding assessments (1–8) and real interview experiences (1–6), with additional company tracks added regularly. Access is included exclusively with BeeNext Plus.",
    href: "/company-preparation",
    linkLabel: "Open Company Preparation",
  },
  {
    title: "Job Alerts",
    description:
      "Browse verified software engineering openings, internships, and off-campus drives with real-time search and batch eligibility details. All visitors and Normal members can view job listings and details; accessing official application links requires signing in with an active BeeNext Plus membership.",
    href: "/job-alerts",
    linkLabel: "Browse Job Alerts",
  },
  {
    title: "Membership",
    description:
      "Normal (Free) accounts include access to all 464 DSA problems, progress tracking, browsing Job Alerts, and 1 free Run plus 1 free Submit per day on the Daily Challenge. BeeNext Plus (Monthly ₹79 or Yearly ₹599) unlocks unrestricted cloud code execution and submissions, Brute Force and Optimal code solutions, all Study Notes, Company-wise Preparation, Job Alert application links, and Certificate eligibility.",
    href: "/membership",
    linkLabel: "Compare Plans",
  },
  {
    title: "Certificate",
    description:
      "Earn a downloadable, high-resolution PDF Certificate of Achievement with a unique credential ID once you complete at least 85% of the DSA Sheet (395+ problems) and hold an active BeeNext Plus membership.",
    href: "/certificate",
    linkLabel: "Check Certificate Status",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-brand-black text-white py-8 sm:py-10 px-4 sm:px-6 lg:px-8 selection:bg-brand-red selection:text-white">
      <div className="mx-auto w-full max-w-7xl">
        {/* Page Header */}
        <header className="border-b border-neutral-800 pb-5 sm:pb-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            About <span className="text-brand-red">BeeNext</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-neutral-300 leading-relaxed">
            Structured DSA practice, live code execution, study notes, and placement preparation in one platform.
          </p>
        </header>

        {/* Vertical Information Sections */}
        <main className="divide-y divide-neutral-800/80">
          {SECTIONS.map((section) => (
            <section key={section.title} className="py-5 sm:py-6 space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  <span
                    className="inline-block w-2 h-2 rounded-full bg-brand-red mr-2.5 align-middle"
                    aria-hidden="true"
                  />
                  {section.title}
                </h2>
                {section.href && section.linkLabel && (
                  <Link
                    href={section.href}
                    className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-brand-red hover:underline shrink-0"
                  >
                    <span>{section.linkLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {section.description}
              </p>
            </section>
          ))}

          {/* Support & Official Social Media Links */}
          <section className="py-5 sm:py-6 space-y-4">
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              <span
                className="inline-block w-2 h-2 rounded-full bg-brand-red mr-2.5 align-middle"
                aria-hidden="true"
              />
              Support &amp; Official Channels
            </h2>
            <p className="text-sm text-neutral-300 leading-relaxed">
              For platform support, membership questions, or technical help, contact our support team or follow BeeNext&apos;s official social channels.
            </p>

            <div className="space-y-3 pt-1">
              <div>
                <a
                  href={`mailto:${CUSTOMER_SUPPORT_EMAIL}`}
                  className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg border border-neutral-800 bg-neutral-950 hover:border-brand-red text-sm font-mono text-white transition-colors"
                >
                  <Mail className="h-5 w-5 text-brand-red shrink-0" />
                  <span>{CUSTOMER_SUPPORT_EMAIL}</span>
                </a>
              </div>

              <div className="flex flex-col items-start gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg border border-neutral-800 bg-neutral-950 hover:border-brand-red text-sm font-mono text-white transition-colors"
                  >
                    <span className={`flex h-5 w-5 items-center justify-center shrink-0 ${social.iconColorClass}`}>
                      {social.icon}
                    </span>
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-neutral-400 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
