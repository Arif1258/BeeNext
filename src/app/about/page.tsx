import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Mail, ArrowUpRight } from "lucide-react";
import { CUSTOMER_SUPPORT_EMAIL } from "@/components/Footer";
import { getPublishedDsaCounts } from "@/lib/dsaCounts";

export const revalidate = 3600;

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

export async function generateMetadata(): Promise<Metadata> {
  const { totalProblems } = await getPublishedDsaCounts();
  return {
    title: "About BeeNext - DSA & Interview Preparation Platform",
    description: `Learn about BeeNext: ${totalProblems} curated DSA problems, interactive coding playground, daily challenges, daily theoretical learning, study notes, company-wise preparation, job alerts, membership, and certification.`,
  };
}

interface SectionItem {
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
}

function buildSections(totalProblems: number, totalCategories: number): SectionItem[] {
  const requiredForCert = Math.ceil(totalProblems * 0.85);
  return [
  {
    title: "About BeeNext",
    description:
      `BeeNext is a structured technical interview preparation and career readiness platform designed for computer science students, fresh graduates, and working software engineers. Rather than scattering resources across disconnected websites, BeeNext brings together a ${totalProblems}-problem DSA Sheet, an interactive multi-language coding playground, daily coding and theoretical learning habits, protected study notes, company-specific preparation tracks, and curated job alerts in one focused workspace. Every section is organized around consistent daily practice, measurable progress tracking, and clear topic-by-topic mastery. Whether you are building foundational problem-solving skills from scratch or preparing for campus placements and off-campus interviews, the platform gives you a practical roadmap from core fundamentals to final rounds.`,
  },
  {
    title: "DSA Sheet",
    description:
      `The BeeNext DSA Sheet organizes ${totalProblems} curated coding problems across ${totalCategories} progressive topics—ranging from arrays, sorting, strings, and linked lists to trees, graphs, tries, dynamic programming, and miscellaneous high-frequency interview problems—so you always know what to study next. Each problem includes difficulty tags (Easy, Medium, and Hard), personal completion tracking, problem bookmarks, external LeetCode links where available, and a 53-week coding activity heatmap alongside a difficulty performance breakdown. Your solved progress is saved automatically to your account, allowing you to resume seamlessly across sessions and focus on weak areas. All ${totalProblems} problems in the sheet are free for every learner to browse and solve, while full Brute Force and Optimal reference solutions with complexity breakdowns are unlocked with BeeNext Plus.`,
    href: "/topics",
    linkLabel: "Explore DSA Sheet",
  },
  {
    title: "Coding Playground",
    description:
      `Solve DSA problems directly inside your browser using the interactive Monaco code editor with support for C++, Java, Python, and JavaScript, removing the friction of local compiler setup. Use the Run action to test your logic quickly against sample cases or custom inputs, inspect execution output and runtime diagnostics, and refine edge-case handling. When you are confident in your implementation, use Submit to validate your solution against hidden evaluation test suites and record accepted progress automatically. Logged-in Normal accounts can practice with daily free executions on the Daily Challenge, while active BeeNext Plus members receive unrestricted cloud code runs and submissions across all ${totalProblems} problems.`,
  },
  {
    title: "Daily Challenge",
    description:
      "A dedicated Daily Challenge is highlighted every day above the DSA Sheet and refreshes automatically at midnight IST so all learners practice the same featured problem together. Completing the daily challenge updates your live Daily Streak counter and longest-streak record on the navbar and activity heatmap, helping you build steady problem-solving consistency over time. Logged-in Normal users receive 1 free Run and 1 free Submit per day on that day's featured Daily Challenge, making it easy to participate without a paid plan. Active BeeNext Plus members receive unlimited runs and submissions on every Daily Challenge alongside full access to Brute Force and Optimal walkthroughs.",
    href: "/topics",
    linkLabel: "View Today's Challenge",
  },
  {
    title: "Study Notes",
    description:
      "Access a well-structured library of protected PDF study notes tailored for technical interviews, university coursework, and rapid pre-interview revision. The collection spans core tracks including Data Structures & Algorithms, CS Fundamentals (Operating Systems, Computer Networks, DBMS, and OOPs), Programming Languages (C, C++, Java, and Python), Frontend and Backend Development, Databases, DevOps, Git & GitHub, and dedicated SQL Interview Questions. Each folder opens in a clean built-in PDF viewer so you can revise concepts smoothly without downloading or juggling scattered files. Full access to all protected Study Notes folders is included exclusively with an active BeeNext Plus membership.",
    href: "/notes",
    linkLabel: "Browse Study Notes",
  },
  {
    title: "Company-wise Preparation",
    description:
      "Prepare specifically for upcoming hiring drives with dedicated company preparation tracks organized cleanly by company logo, assessment rounds, and interview materials. Currently, the section features curated Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) coding assessments (Sets 1–8) along with real candidate interview experiences (Sets 1–6) to help you understand question patterns, difficulty expectations, and round structures. The layout is designed to scale cleanly as additional company-specific preparation tracks and assessment archives are introduced over time. Full access to all company preparation assessments and interview experience documents is unlocked exclusively for active BeeNext Plus members.",
    href: "/company-preparation",
    linkLabel: "Open Company Preparation",
  },
  {
    title: "Job Alerts",
    description:
      "Stay informed about relevant software engineering openings, internships, and off-campus hiring drives without sifting through unverified listings. Every job card clearly presents the company name, role title, location, required qualifications, experience level, eligible graduation batches, and application deadlines in a clean, compact layout. All visitors and Normal members can freely browse the Job Alerts board to review open positions and check whether they meet the posted eligibility criteria. Signed-in BeeNext Plus members can click Apply Now directly on listings to proceed to verified application portals.",
    href: "/job-alerts",
    linkLabel: "Browse Job Alerts",
  },
  {
    title: "Membership",
    description:
      `BeeNext offers both a free Normal tier and affordable Plus plans so every student can begin learning immediately and upgrade when ready. Normal (Free) accounts include full access to browse all ${totalProblems} DSA problems, personal progress tracking, the activity heatmap, browsing Job Alerts, Daily Learning, and 1 free Run plus 1 free Submit each day on the Daily Challenge. Upgrading to BeeNext Plus—available as a Monthly plan (₹79 for 30 days) or Yearly plan (₹599 for 365 days, saving 37%)—unlocks unrestricted cloud code execution and hidden test submissions, complete Brute Force and Optimal solutions, all protected PDF Study Notes, Company-wise Preparation materials, Job Alert application links, and Certificate eligibility.`,
    href: "/membership",
    linkLabel: "Compare Plans",
  },
  {
    title: "Certificate",
    description:
      `Earn an official, downloadable high-resolution PDF Certificate of Achievement from BeeNext to showcase your consistency and completion of the DSA curriculum. To qualify, students must hold an active BeeNext Plus membership and solve at least 85% of the DSA Sheet (${requiredForCert} or more problems), ensuring the credential reflects genuine hands-on problem-solving effort. Each issued certificate features a unique verification credential ID along with your name and completion details so employers and recruiters can verify your achievement cleanly. You can monitor your live completion percentage and claim status directly from the Certificate page at any time.`,
    href: "/certificate",
    linkLabel: "Check Certificate Status",
  },
  {
    title: "Learn",
    description:
      "Daily Learning complements your coding practice by strengthening core computer science and full-stack theoretical fundamentals one day at a time. Every day at midnight IST, the page presents one focused technical interview question with a clear, structured answer covering Operating Systems, Computer Networks, Object-Oriented Programming (OOPs), DBMS, Databases, JavaScript, React.js, Node.js, and Express.js. All students receive the same daily concept without timers, MCQs, or distractions, making it easy to build steady theoretical fluency in a few minutes each day. Clicking the Mark as Read button records today's completion, displays Marked as Read, and increases your cumulative Learning Score by +1 across sessions.",
    href: "/learn",
    linkLabel: "Open Daily Learning",
  },
  ];
}

export default async function AboutPage() {
  const { totalProblems, totalCategories } = await getPublishedDsaCounts();
  const SECTIONS = buildSections(totalProblems, totalCategories);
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
              If you need assistance with your BeeNext account, Plus membership orders, certificate eligibility, or technical feedback while using the platform, reach out directly to our customer support team by email. We review inquiries carefully to resolve access issues, payment verifications, and platform questions as promptly as possible. You can also follow BeeNext on our official YouTube and LinkedIn channels for platform updates, study guidance, and newly added preparation resources.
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
