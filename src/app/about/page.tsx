import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  Code2,
  Compass,
  FileText,
  Flame,
  GraduationCap,
  Layers,
  LineChart,
  Mail,
  ShieldCheck,
  Sparkles,
  Target,
  Terminal,
  Wallet,
} from "lucide-react";
import { CUSTOMER_SUPPORT_EMAIL } from "@/components/Footer";
import { getPublishedDsaCounts } from "@/lib/dsaCounts";
import { COMPANY_PREPARATION_SECTIONS } from "@/data/companyPreparationData";
import { getEffectiveMembershipPricing } from "@/lib/membership";
import { ONLINECOMPILER_CONFIG } from "@/lib/onlineCompiler";

export const revalidate = 300;

const CERTIFICATE_COMPLETION_RATIO = 0.85;
const CERTIFICATE_COMPLETION_PERCENT = Math.round(CERTIFICATE_COMPLETION_RATIO * 100);

const LINKEDIN_URL = "https://www.linkedin.com/company/beenext1/";
const YOUTUBE_URL = "https://youtube.com/@beenext-y8d?si=1CQNPDjxOsF5u_1C";

const LANGUAGE_COUNT = Object.keys(ONLINECOMPILER_CONFIG.compilers).length;

export async function generateMetadata(): Promise<Metadata> {
  const { totalProblems, totalCategories } = await getPublishedDsaCounts();
  const companyCount = COMPANY_PREPARATION_SECTIONS.length;
  return {
    title: "About BeeNext | Coding & Placement Preparation Platform",
    description: `Learn. Code. Grow. Explore BeeNext: ${totalProblems} curated DSA problems across ${totalCategories} topics, ${companyCount} company preparation tracks, ${LANGUAGE_COUNT}-language coding playground, daily challenges, daily learning, study notes, job alerts, membership, and certification.`,
  };
}

interface FeatureCardItem {
  title: string;
  description: string;
  href: string;
  buttonLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface WhyItem {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const WHY_BEENEXT: WhyItem[] = [
  {
    title: "Structured Learning",
    description: "Follow a clear, progressive sequence across core DSA topics and technical fundamentals.",
    icon: Layers,
  },
  {
    title: "Real Coding Practice",
    description: "Write, run, and evaluate code in four languages directly inside the browser.",
    icon: Terminal,
  },
  {
    title: "Company-Focused Preparation",
    description: "Review recruitment patterns, assessments, and candidate-reported interview experiences.",
    icon: Building2,
  },
  {
    title: "Progress Tracking",
    description: "Monitor solved problems, bookmarks, daily streaks, and learning scores over time.",
    icon: LineChart,
  },
  {
    title: "Affordable Learning Resources",
    description: "Start free with curated resources and upgrade to student-friendly Plus plans when needed.",
    icon: Wallet,
  },
  {
    title: "Career Opportunities",
    description: "Browse software engineering openings, internships, and off-campus hiring drives in one place.",
    icon: Briefcase,
  },
];

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.979 0 1.778-.773 1.778-1.729V1.73C24 .774 23.205 0 22.225 0zM7.119 20.452H3.555V9h3.564v11.452zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm15.11 13.019h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export default async function AboutPage() {
  const { totalProblems, totalCategories } = await getPublishedDsaCounts();
  const pricing = getEffectiveMembershipPricing();
  const sortedCompanies = [...COMPANY_PREPARATION_SECTIONS].sort((a, b) =>
    a.companyName.localeCompare(b.companyName)
  );
  const totalCompanies = sortedCompanies.length;
  const requiredForCert = Math.ceil(totalProblems * CERTIFICATE_COMPLETION_RATIO);

  const stats = [
    { value: String(totalProblems), label: "DSA Problems", icon: Code2 },
    { value: String(totalCategories), label: "DSA Topics", icon: Layers },
    { value: String(totalCompanies), label: "Companies", icon: Building2 },
    { value: String(LANGUAGE_COUNT), label: "Programming Languages", icon: Terminal },
  ];

  const features: FeatureCardItem[] = [
    {
      title: "DSA Sheet",
      description: `Practice ${totalProblems} curated coding problems across ${totalCategories} structured topics, track your progress, bookmark problems and build consistent problem-solving habits.`,
      href: "/topics",
      buttonLabel: "Explore DSA Sheet",
      icon: Code2,
    },
    {
      title: "Coding Playground",
      description:
        "Write, execute and test code directly in your browser using C++, Java, Python and JavaScript with real execution results and custom input support for Plus members.",
      href: "/playground",
      buttonLabel: "Start Coding",
      icon: Terminal,
    },
    {
      title: "Daily Challenge",
      description:
        "Build coding consistency with a new problem every day, maintain your daily streak and track your progress. Normal accounts get 1 free Run and 1 free Submit per day.",
      href: "/topics",
      buttonLabel: "Today's Challenge",
      icon: Flame,
    },
    {
      title: "Daily Learning",
      description:
        "Strengthen computer science and full-stack development fundamentals with a focused technical interview question every day and grow your Learning Score.",
      href: "/learn",
      buttonLabel: "Start Learning",
      icon: BookOpen,
    },
    {
      title: "Study Notes",
      description:
        "Explore organized PDF resources covering DSA, programming languages, computer science fundamentals, development, databases and interview preparation. Selected notes are free.",
      href: "/notes",
      buttonLabel: "Browse Notes",
      icon: FileText,
    },
    {
      title: "Company Preparation",
      description:
        "Prepare for company-specific hiring assessments with coding questions, recruitment patterns and real candidate-reported interview experiences. The first PDF of every company is free.",
      href: "/company-preparation",
      buttonLabel: "Explore Companies",
      icon: Building2,
    },
    {
      title: "Job Alerts",
      description:
        "Discover relevant software engineering opportunities, internships and off-campus hiring drives through curated job listings. Normal accounts include 1 free job application.",
      href: "/job-alerts",
      buttonLabel: "Browse Jobs",
      icon: Briefcase,
    },
    {
      title: "BeeNext Plus",
      description:
        "Unlock full PDF libraries, custom-input and expanded code execution, Brute Force and Optimal solutions, unlimited job application links and certificate eligibility.",
      href: "/membership",
      buttonLabel: "Explore Membership",
      icon: Sparkles,
    },
    {
      title: "Certificate of Achievement",
      description:
        "Earn a verifiable BeeNext completion certificate by meeting the DSA completion and active Plus membership eligibility requirements.",
      href: "/certificate",
      buttonLabel: "Check Eligibility",
      icon: Award,
    },
  ];

  const normalBenefits = [
    `Browse all ${totalProblems} DSA problems & track progress`,
    "Daily Challenge: 1 free Run & 1 free Submit per day",
    "Daily Learning & cumulative Learning Score",
    "Selected study notes & first PDF of each company free",
    "Browse Job Alerts & 1 free job application",
  ];

  const plusBenefits = [
    "Code execution & hidden-test submissions (fair-use limits apply)",
    "Custom input execution in the browser playground",
    "Full Brute Force & Optimal solutions with complexity analysis",
    "Full access to all protected Study Notes & Company Prep PDFs",
    "Unlimited Job Alert application link access",
    `Certificate eligibility at ≥${CERTIFICATE_COMPLETION_PERCENT}% DSA completion`,
  ];

  const certificatePoints = [
    `Minimum ${CERTIFICATE_COMPLETION_PERCENT}% DSA Sheet completion`,
    `At least ${requiredForCert} solved problems out of ${totalProblems}`,
    "Active BeeNext Plus membership",
    "Unique verification credential ID",
    "Downloadable PDF certificate",
  ];

  return (
    <div className="min-h-screen bg-brand-black text-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8 selection:bg-brand-red selection:text-white">
      <div className="mx-auto w-full max-w-7xl space-y-12 sm:space-y-16">
        {/* 1. Hero Section */}
        <section className="relative overflow-hidden rounded-2xl border border-brand-border bg-brand-card px-6 py-9 sm:px-10 sm:py-12">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-brand-red/[0.08] blur-3xl"
            aria-hidden="true"
          />
          <div className="relative max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-red/30 bg-brand-red/10 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-widest text-brand-redLight">
              About BeeNext
            </span>

            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
                Learn. Code. <span className="text-brand-red">Grow.</span>
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-neutral-200 tracking-tight">
                Your Complete Coding &amp; Placement Preparation Platform.
              </p>
            </div>

            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-2xl">
              BeeNext brings structured DSA practice, interactive coding, technical learning,
              company-specific preparation and career opportunities into one unified platform.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/topics"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red hover:bg-brand-redHover px-5 py-2.5 text-sm font-semibold text-white shadow-brand transition-colors"
              >
                <span>Start Practicing</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/company-preparation"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-border bg-brand-black hover:border-brand-borderHover hover:bg-brand-cardHover px-5 py-2.5 text-sm font-semibold text-neutral-200 hover:text-white transition-colors"
              >
                <span>Explore Company Prep</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 2. Platform Statistics */}
        <section aria-label="Platform statistics">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-xl border border-brand-border bg-brand-card/90 p-4 sm:p-5 flex items-center gap-3.5 hover:border-brand-borderHover transition-colors"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-red/25 bg-brand-red/10 text-brand-red">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-white leading-none">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs font-medium text-neutral-400 leading-snug">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. About BeeNext */}
        <section className="rounded-2xl border border-brand-border bg-brand-card/60 p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 space-y-1.5">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-brand-red">
                Platform Overview
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                About BeeNext
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-3 text-sm sm:text-[15px] text-neutral-300 leading-relaxed">
              <p>
                BeeNext is a comprehensive coding and technical interview preparation platform
                built for students, fresh graduates and aspiring software engineers. It combines
                structured learning, hands-on coding practice, interview preparation and career
                resources to help learners build technical confidence and prepare effectively for
                career opportunities.
              </p>
              <p className="text-neutral-400">
                Our goal is to simplify preparation by bringing everything learners need into one
                organized and accessible workspace.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Explore Our Features */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-brand-red">
              Everything You Need
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Explore Our Features
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="group flex flex-col justify-between rounded-xl border border-brand-border bg-brand-card p-5 hover:border-brand-borderHover hover:bg-brand-cardHover/60 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-red/25 bg-brand-red/10 text-brand-red">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/[0.06]">
                    <Link
                      href={feature.href}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-brand-redLight hover:text-brand-red transition-colors"
                    >
                      <span>{feature.buttonLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 5. Company Preparation Showcase */}
        <section className="rounded-2xl border border-brand-border bg-brand-card/70 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-brand-red">
                {totalCompanies} Companies
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Prepare for Your Target Company
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Explore company-specific coding assessments, technical interview questions and
                candidate-reported recruitment experiences to prepare with greater confidence.
              </p>
            </div>
            <Link
              href="/company-preparation"
              className="inline-flex items-center justify-center gap-2 self-start md:self-auto rounded-xl border border-brand-border bg-brand-black hover:border-brand-red hover:text-brand-redLight px-4 py-2 text-xs font-mono font-semibold text-white transition-colors shrink-0"
            >
              <span>Explore All Companies</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {sortedCompanies.map((company) => (
              <Link
                key={company.id}
                href="/company-preparation"
                className="flex flex-col items-center justify-center gap-2.5 rounded-xl border border-brand-border bg-brand-black/70 px-3 py-3.5 text-center hover:border-brand-red/50 hover:bg-brand-cardHover transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white p-1.5 overflow-hidden shrink-0">
                  {company.logo ? (
                    <Image
                      src={company.logo}
                      alt={`${company.companyName} logo`}
                      width={32}
                      height={32}
                      unoptimized
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <span className="text-[11px] font-bold text-neutral-900">
                      {company.companyName.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium text-neutral-200 leading-tight line-clamp-1">
                  {company.companyName}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 6. Our Mission and Vision */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div className="rounded-2xl border border-brand-border bg-brand-card p-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-red/25 bg-brand-red/10 text-brand-red shrink-0">
                <Target className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-white tracking-tight">Our Mission</h2>
            </div>
            <p className="text-sm text-neutral-300 leading-relaxed">
              To make structured, practical and affordable technical interview preparation
              accessible to every aspiring software engineer.
            </p>
          </div>

          <div className="rounded-2xl border border-brand-border bg-brand-card p-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-red/25 bg-brand-red/10 text-brand-red shrink-0">
                <Compass className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-white tracking-tight">Our Vision</h2>
            </div>
            <p className="text-sm text-neutral-300 leading-relaxed">
              To build a unified learning and career preparation ecosystem where students can
              develop their skills, measure their progress and prepare confidently for professional
              opportunities.
            </p>
          </div>
        </section>

        {/* 7. Why BeeNext? */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-brand-red">
              Built for Consistency
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Why BeeNext?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WHY_BEENEXT.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-xl border border-brand-border bg-brand-card/70 p-4 sm:p-5"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand-red/25 bg-brand-red/10 text-brand-red">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <h3 className="text-sm font-bold text-white">{item.title}</h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 8. Membership Overview */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-brand-red">
                Flexible Access
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Membership Overview
              </h2>
            </div>
            <Link
              href="/membership"
              className="inline-flex items-center justify-center gap-2 self-start sm:self-auto rounded-xl border border-brand-border bg-brand-card hover:border-brand-red px-4 py-2 text-xs font-mono font-semibold text-white transition-colors shrink-0"
            >
              <span>Compare Membership Plans</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {pricing.offerActive && (
            <div className="rounded-xl border border-amber-400/40 bg-amber-300/15 px-4 py-3 text-xs sm:text-sm text-amber-200 flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold">{pricing.offerTitle}</span>
              <span className="text-amber-100/90 text-xs">
                Valid until 31 December 2026 — regular pricing resumes at ₹{pricing.MONTHLY.originalPrice} / ₹{pricing.YEARLY.originalPrice}.
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 items-stretch">
            {/* Normal Tier */}
            <div className="rounded-2xl border border-brand-border bg-brand-card p-6 space-y-5">
              <div className="flex items-baseline justify-between gap-3 border-b border-white/[0.06] pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Normal</h3>
                  <p className="text-xs text-neutral-400 mt-0.5">Start learning with core access</p>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-2xl font-extrabold font-mono text-white">Free</div>
                </div>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-300">
                {normalBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-neutral-500 shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* BeeNext Plus Tier */}
            <div className="rounded-2xl border border-brand-red/40 bg-brand-card p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
                <div>
                  <div className="inline-flex items-center gap-1.5">
                    <h3 className="text-lg font-bold text-white">BeeNext Plus</h3>
                    <span className="rounded-md bg-brand-red/15 border border-brand-red/30 px-2 py-0.5 text-[10px] font-mono font-bold uppercase text-brand-redLight">
                      Plus
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    Full access across preparation tools and notes
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-mono shrink-0">
                  <div className="rounded-lg border border-brand-border bg-brand-black px-3 py-1.5">
                    <span className="text-neutral-400 block text-[10px]">Monthly ({pricing.MONTHLY.durationDays} days)</span>
                    <span className="inline-flex items-baseline gap-1.5">
                      {pricing.MONTHLY.isDiscounted && (
                        <span className="text-neutral-500 line-through">
                          ₹{pricing.MONTHLY.originalPrice}
                        </span>
                      )}
                      <strong className="text-white text-sm">₹{pricing.MONTHLY.price}</strong>
                    </span>
                  </div>
                  <div className="rounded-lg border border-brand-red/30 bg-brand-red/10 px-3 py-1.5">
                    <span className="text-brand-redLight block text-[10px]">Yearly ({pricing.YEARLY.durationDays} days)</span>
                    <span className="inline-flex items-baseline gap-1.5">
                      {pricing.YEARLY.isDiscounted && (
                        <span className="text-neutral-400 line-through">
                          ₹{pricing.YEARLY.originalPrice}
                        </span>
                      )}
                      <strong className="text-white text-sm">₹{pricing.YEARLY.price}</strong>
                    </span>
                  </div>
                </div>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-200">
                {plusBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 9. Certificate Section */}
        <section className="rounded-2xl border border-brand-border bg-brand-card p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="space-y-1.5">
                <span className="text-xs font-mono font-semibold uppercase tracking-widest text-brand-red">
                  Completion Recognition
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Certificate of Achievement
                </h2>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  Demonstrate your consistent problem-solving progress with a downloadable BeeNext
                  completion certificate once you satisfy the eligibility criteria.
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-neutral-200">
                {certificatePoints.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-brand-red shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="text-[11px] sm:text-xs text-neutral-500 leading-relaxed">
                This is a platform completion certificate issued by BeeNext and is not an
                accredited academic or professional qualification.
              </p>

              <div className="pt-1">
                <Link
                  href="/certificate"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-red hover:bg-brand-redHover px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-brand transition-colors"
                >
                  <span>Check Eligibility</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-brand-red/30 bg-brand-black p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-brand-red" />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                      BeeNext Certificate
                    </span>
                  </div>
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                </div>

                <div className="space-y-1.5 text-center py-2">
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500">
                    Certificate of Achievement
                  </div>
                  <div className="text-lg font-extrabold text-white tracking-tight">
                    DSA Sheet Completion
                  </div>
                  <div className="text-xs font-mono text-neutral-400">
                    {requiredForCert}+ / {totalProblems} Problems ({CERTIFICATE_COMPLETION_PERCENT}%+)
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 border-t border-white/[0.08] pt-3 text-[11px] font-mono">
                  <div className="rounded-lg border border-brand-border bg-brand-card px-3 py-2">
                    <span className="text-neutral-500 block">Format</span>
                    <span className="text-white font-semibold">PDF Download</span>
                  </div>
                  <div className="rounded-lg border border-brand-border bg-brand-card px-3 py-2">
                    <span className="text-neutral-500 block">Verification</span>
                    <span className="text-white font-semibold">Unique ID</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Support and Official Channels */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-brand-red">
              Connect With Us
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Support &amp; Official Channels
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href={`mailto:${CUSTOMER_SUPPORT_EMAIL}`}
              className="group rounded-xl border border-brand-border bg-brand-card p-5 flex flex-col justify-between gap-4 hover:border-brand-red/60 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-red/25 bg-brand-red/10 text-brand-red">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-white">Email Support</h3>
                <p className="text-xs font-mono text-neutral-300 break-all">
                  {CUSTOMER_SUPPORT_EMAIL}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-brand-redLight">
                <span>Contact Support</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-brand-border bg-brand-card p-5 flex flex-col justify-between gap-4 hover:border-brand-red/60 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0A66C2]/30 bg-[#0A66C2]/10 text-[#0A66C2]">
                  <LinkedInIcon />
                </div>
                <h3 className="text-base font-bold text-white">LinkedIn</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Follow BeeNext for platform updates and career preparation resources.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-brand-redLight">
                <span>Visit LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>

            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-brand-border bg-brand-card p-5 flex flex-col justify-between gap-4 hover:border-brand-red/60 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF0000]/30 bg-[#FF0000]/10 text-[#FF0000]">
                  <YouTubeIcon />
                </div>
                <h3 className="text-base font-bold text-white">YouTube</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Explore learning content and platform updates.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-brand-redLight">
                <span>Visit YouTube</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </div>
        </section>

        {/* 11. Final Call to Action */}
        <section className="rounded-2xl border border-brand-red/30 bg-brand-card px-6 py-10 sm:px-10 sm:py-12 text-center space-y-5">
          <div className="space-y-2 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Your Next Opportunity Starts with{" "}
              <span className="text-brand-red">Preparation.</span>
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              Build your skills, strengthen your fundamentals and take the next step in your
              software engineering journey with BeeNext.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/topics"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red hover:bg-brand-redHover px-5 py-2.5 text-sm font-semibold text-white shadow-brand transition-colors"
            >
              <span>Start Learning</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/membership"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-border bg-brand-black hover:border-brand-borderHover hover:bg-brand-cardHover px-5 py-2.5 text-sm font-semibold text-neutral-200 hover:text-white transition-colors"
            >
              <span>Explore BeeNext Plus</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
