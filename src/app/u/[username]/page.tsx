import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  getPublicProfileByUsername,
  getPublicProfileUrl,
  PUBLIC_SITE_URL,
  PublicAchievementBadge,
} from "@/lib/publicProfile";
import UserAvatar from "@/components/UserAvatar";
import CodingActivityHeatmap from "@/components/CodingActivityHeatmap";
import {
  Award,
  BookOpenCheck,
  Calendar,
  Code2,
  Crown,
  Flame,
  Lock,
  ArrowRight,
  Trophy,
} from "lucide-react";

export const revalidate = 300;

interface PublicProfilePageProps {
  params: { username: string };
}

export async function generateMetadata({
  params,
}: PublicProfilePageProps): Promise<Metadata> {
  const profile = await getPublicProfileByUsername(params.username);
  const ogImageUrl = `${PUBLIC_SITE_URL}/images/og-beenext.png`;

  if (!profile) {
    return {
      title: "Profile Unavailable | BEENEXT>",
      description: "This coding profile is private or does not exist on BEENEXT>.",
      robots: { index: false, follow: false },
    };
  }

  const title = `${profile.name} (@${profile.username}) | BEENEXT>`;
  const description = `${profile.stats.totalSolved} DSA problems solved, ${profile.stats.currentStreak}-day streak, and ${profile.stats.learningScore} learning score on BEENEXT>.`;
  const url = getPublicProfileUrl(profile.username);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: "BEENEXT>",
      type: "profile",
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: "BEENEXT> Developer Coding Profile" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

function getBadgeClasses(tone: PublicAchievementBadge["tone"]) {
  switch (tone) {
    case "emerald":
      return "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";
    case "amber":
      return "border-amber-500/30 bg-amber-500/10 text-amber-300";
    case "blue":
      return "border-blue-500/30 bg-blue-500/10 text-blue-300";
    case "purple":
      return "border-purple-500/30 bg-purple-500/10 text-purple-300";
    default:
      return "border-brand-red/30 bg-brand-red/10 text-brand-redLight";
  }
}

export default async function PublicProfilePage({ params }: PublicProfilePageProps) {
  const profile = await getPublicProfileByUsername(params.username);

  if (!profile) {
    return (
      <div className="min-h-screen bg-brand-black text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-md rounded-2xl border border-white/[0.08] bg-brand-card p-8 text-center space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.1] bg-brand-black text-neutral-400">
            <Lock className="h-6 w-6" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold text-white tracking-tight">
              Profile Unavailable
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              This coding profile is either private or does not exist.
            </p>
          </div>
          <div className="pt-2">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-red hover:bg-brand-redHover px-5 py-2.5 text-xs font-semibold text-white shadow-brand transition-colors"
            >
              <span>Join BeeNext for Free</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const joinedLabel = new Intl.DateTimeFormat("en-IN", {
    month: "short",
    year: "numeric",
  }).format(new Date(profile.joinedAt));

  return (
    <div className="min-h-screen bg-brand-black text-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Hero Profile Card */}
        <section className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-brand-card p-5 sm:p-7">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-red/60 to-transparent"
            aria-hidden="true"
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4 min-w-0">
              <UserAvatar
                name={profile.name}
                avatar={profile.avatar}
                className="h-16 w-16 sm:h-20 sm:w-20 border-2 border-brand-red/50 bg-neutral-900"
                textClassName="text-xl sm:text-2xl font-mono font-extrabold text-white"
              />

              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight truncate">
                    {profile.name}
                  </h1>
                  {profile.isPlusMember && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-brand-red/35 bg-brand-red/15 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider text-brand-redLight">
                      <Crown className="h-3 w-3" />
                      <span>Plus</span>
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-neutral-400">
                  <span>@{profile.username}</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-neutral-500" />
                    <span>Joined {joinedLabel}</span>
                  </span>
                </div>
              </div>
            </div>

            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red hover:bg-brand-redHover px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-brand transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>Join BeeNext for Free</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Key Statistics Row */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-4 sm:p-5 space-y-1">
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <Code2 className="h-4 w-4 text-emerald-400" />
              <span>Problems Solved</span>
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
              {profile.stats.totalSolved}
            </p>
            <p className="text-[11px] font-mono text-neutral-500">
              of {profile.stats.totalProblems} total
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-4 sm:p-5 space-y-1">
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <Flame className="h-4 w-4 text-amber-400" />
              <span>Current Streak</span>
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
              {profile.stats.currentStreak}
            </p>
            <p className="text-[11px] font-mono text-neutral-500">
              {profile.stats.currentStreak === 1 ? "day" : "days"}
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-4 sm:p-5 space-y-1">
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <Trophy className="h-4 w-4 text-amber-400" />
              <span>Longest Streak</span>
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
              {profile.stats.longestStreak}
            </p>
            <p className="text-[11px] font-mono text-neutral-500">
              {profile.stats.longestStreak === 1 ? "day best" : "days best"}
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-4 sm:p-5 space-y-1">
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <BookOpenCheck className="h-4 w-4 text-brand-red" />
              <span>Learning Score</span>
            </div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
              {profile.stats.learningScore}
            </p>
            <p className="text-[11px] font-mono text-neutral-500">points earned</p>
          </div>
        </section>

        {/* DSA Completion Progress Bar */}
        <section className="rounded-2xl border border-white/[0.08] bg-brand-card p-5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
            <span className="font-semibold text-white">Overall DSA Sheet Progress</span>
            <span className="font-mono font-bold tabular-nums text-white">
              {profile.stats.totalSolved} / {profile.stats.totalProblems}{" "}
              <span className="text-brand-redLight">
                ({profile.stats.completionPercentage}%)
              </span>
            </span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-red to-brand-redLight"
              style={{ width: `${profile.stats.completionPercentage}%` }}
            />
          </div>
        </section>

        {/* Coding Activity Heatmap & Easy/Medium/Hard Breakdown (0 extra client API fetches!) */}
        <CodingActivityHeatmap
          completedCount={profile.stats.totalSolved}
          totalProblemsCount={profile.stats.totalProblems}
          progressPercentage={profile.stats.completionPercentage}
          user={null}
          publicData={{
            activity: profile.activity.byDate,
            totalActiveDays: profile.activity.totalActiveDays,
            maxStreak: profile.activity.maxStreak,
            totalSolved: profile.stats.totalSolved,
            difficulty: {
              easy: {
                solved: profile.stats.easySolved,
                total: profile.stats.easyTotal,
              },
              medium: {
                solved: profile.stats.mediumSolved,
                total: profile.stats.mediumTotal,
              },
              hard: {
                solved: profile.stats.hardSolved,
                total: profile.stats.hardTotal,
              },
            },
          }}
        />

        {/* Achievement Badges */}
        {profile.badges.length > 0 && (
          <section className="rounded-2xl border border-white/[0.08] bg-brand-card p-5 sm:p-6 space-y-3.5">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-brand-red" />
              <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
                Achievements
              </h2>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {profile.badges.map((badge) => (
                <div
                  key={badge.id}
                  title={badge.description}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-mono font-semibold ${getBadgeClasses(
                    badge.tone
                  )}`}
                >
                  <Award className="h-3.5 w-3.5 shrink-0" />
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Footer CTA */}
        <section className="rounded-2xl border border-brand-red/25 bg-brand-card/70 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white">
              Start your own coding journey on BEE<span className="text-brand-red">NEXT&gt;</span>
            </h2>
            <p className="text-xs text-neutral-400">
              Practice curated DSA sheets, track daily streaks, and share your progress.
            </p>
          </div>
          <Link
            href="/register"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red hover:bg-brand-redHover px-5 py-2.5 text-xs font-semibold text-white shadow-brand transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>Join BeeNext for Free</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      </div>
    </div>
  );
}
