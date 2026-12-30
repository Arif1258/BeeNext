"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Clock,
  Crown,
  ExternalLink,
  GraduationCap,
  Lock,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import { formatDate } from "@/lib/utils";
import { isUserActivePlus, isUserLifetimePlus } from "@/lib/membership";

export interface AdminInsightsData {
  todayDate: string;
  dsa: {
    totalProblems: number;
    codeSubmissionsTotal: number;
  };
  sql: {
    totalProblems: number;
    submissionsTotal: number;
  };
  dailyChallenge: {
    todayCompletions: number;
    activeStreakUsers: number;
  };
  learning: {
    learnersWithScore: number;
    totalScore: number;
    avgScore: number;
    topLearners: Array<{
      id: string;
      name: string;
      email: string;
      learningScore: number;
      currentStreak: number;
      longestStreak: number;
    }>;
  };
  certificates: {
    totalIssued: number;
    withUserKeyCount: number;
    eligibleUnclaimedCount: number;
    records: Array<{
      id: string;
      orderNumber: string;
      customerName: string;
      liveUserName: string;
      customerEmail: string;
      status: string;
      deliveryStatus: string;
      hasUserKey: boolean;
      createdAt: string;
    }>;
  };
  jobs: {
    publishedCount: number;
    draftCount: number;
    totalCount: number;
  };
}

export interface SimpleUserRecord {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "USER";
  membershipType?: "NORMAL" | "PLUS";
  membershipPlan?: string | null;
  membershipExpiresAt?: string | null;
  createdAt: string;
}

function StatTile({
  label,
  value,
  sub,
  icon: Icon,
  accent = "neutral",
}: {
  label: string;
  value: string | number;
  sub?: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: "neutral" | "red" | "emerald" | "amber" | "sky" | "purple";
}) {
  const iconStyles: Record<string, string> = {
    neutral: "border-white/[0.1] bg-white/[0.05] text-neutral-300",
    red: "border-brand-red/30 bg-brand-red/15 text-brand-red",
    emerald: "border-emerald-500/25 bg-emerald-500/15 text-emerald-400",
    amber: "border-amber-500/25 bg-amber-500/15 text-amber-400",
    sky: "border-sky-500/25 bg-sky-500/15 text-sky-400",
    purple: "border-purple-500/25 bg-purple-500/15 text-purple-400",
  };
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-brand-card p-5 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-brand-muted">{label}</span>
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-lg border ${iconStyles[accent]}`}
        >
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <div>
        <p className="text-2xl font-bold tracking-tight text-white tabular-nums">{value}</p>
        {sub && <p className="text-[11px] text-brand-subtle mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* MEMBERSHIP MANAGEMENT SECTION                                              */
/* -------------------------------------------------------------------------- */
export function AdminMembershipsSection({ users }: { users: SimpleUserRecord[] }) {
  const { lifetime, monthly, yearly, expired, normal, expiringSoon } = useMemo(() => {
    const lifetimeList: SimpleUserRecord[] = [];
    const monthlyList: SimpleUserRecord[] = [];
    const yearlyList: SimpleUserRecord[] = [];
    const expiredList: SimpleUserRecord[] = [];
    const normalList: SimpleUserRecord[] = [];
    const expiringSoonList: SimpleUserRecord[] = [];
    const now = Date.now();
    const fourteenDaysMs = 14 * 24 * 60 * 60 * 1000;

    for (const u of users) {
      if (isUserLifetimePlus(u)) {
        lifetimeList.push(u);
      } else if (isUserActivePlus(u)) {
        if (u.membershipPlan === "MONTHLY") monthlyList.push(u);
        else yearlyList.push(u);
        if (u.membershipExpiresAt) {
          const diff = new Date(u.membershipExpiresAt).getTime() - now;
          if (diff > 0 && diff <= fourteenDaysMs) expiringSoonList.push(u);
        }
      } else if (u.membershipType === "PLUS" && u.membershipExpiresAt) {
        expiredList.push(u);
      } else {
        normalList.push(u);
      }
    }
    return {
      lifetime: lifetimeList,
      monthly: monthlyList,
      yearly: yearlyList,
      expired: expiredList,
      normal: normalList,
      expiringSoon: expiringSoonList,
    };
  }, [users]);

  const activeSubscribers = [...lifetime, ...monthly, ...yearly];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <StatTile label="Active Plus Total" value={activeSubscribers.length} icon={Crown} accent="red" />
        <StatTile label="Lifetime / Admin" value={lifetime.length} icon={ShieldCheck} accent="emerald" />
        <StatTile label="Monthly Plans" value={monthly.length} icon={Clock} accent="sky" />
        <StatTile label="Yearly Plans" value={yearly.length} icon={Sparkles} accent="purple" />
        <StatTile
          label="Expired Plus"
          value={expired.length}
          sub={`${normal.length} free accounts`}
          icon={Lock}
          accent="amber"
        />
      </div>

      {expiringSoon.length > 0 && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/[0.06] p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs text-amber-200">
            <Clock className="h-4 w-4 text-amber-400 shrink-0" />
            <span>
              <strong>{expiringSoon.length}</strong> active Plus membership
              {expiringSoon.length === 1 ? "" : "s"} expiring within the next 14 days.
            </span>
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-white/[0.08] bg-brand-card overflow-hidden">
        <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-white">Active Plus Subscribers</h2>
            <p className="text-xs text-brand-muted">
              Accounts currently holding active Plus privileges (paid or complimentary lifetime)
            </p>
          </div>
          <span className="rounded-full bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-semibold text-neutral-300 tabular-nums">
            {activeSubscribers.length}
          </span>
        </div>

        {activeSubscribers.length === 0 ? (
          <div className="py-12 text-center text-xs text-brand-muted">
            No active Plus subscribers.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-brand-black/50 border-b border-white/[0.06] text-[11px] font-medium uppercase tracking-wider text-brand-muted">
                <tr>
                  <th className="py-3 px-5">Member</th>
                  <th className="py-3 px-4">Tier / Plan</th>
                  <th className="py-3 px-4">Role</th>
                  <th className="py-3 px-5">Expiration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {activeSubscribers.map((u) => {
                  const isLifetime = isUserLifetimePlus(u);
                  return (
                    <tr key={u.id} className="hover:bg-white/[0.02] transition">
                      <td className="py-3 px-5">
                        <span className="font-medium text-white block">{u.name}</span>
                        <span className="text-[11px] text-brand-muted">{u.email}</span>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${
                            isLifetime
                              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                              : "border-brand-red/30 bg-brand-red/10 text-red-300"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isLifetime ? "bg-emerald-400" : "bg-brand-red"
                            }`}
                          />
                          {isLifetime
                            ? "Lifetime Plus"
                            : u.membershipPlan === "MONTHLY"
                              ? "Monthly Plus"
                              : "Yearly Plus"}
                        </span>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap text-neutral-300">{u.role}</td>
                      <td className="py-3 px-5 whitespace-nowrap text-brand-muted">
                        {isLifetime
                          ? "Never expires"
                          : u.membershipExpiresAt
                            ? formatDate(u.membershipExpiresAt)
                            : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* CERTIFICATE MANAGEMENT SECTION                                             */
/* -------------------------------------------------------------------------- */
export function AdminCertificatesSection({ insights }: { insights: AdminInsightsData }) {
  const { certificates } = insights;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatTile
          label="Issued Certificates"
          value={certificates.totalIssued}
          sub="Confirmed records (dynamic PDF)"
          icon={Award}
          accent="emerald"
        />
        <StatTile
          label="Unique-Key Protected"
          value={`${certificates.withUserKeyCount} / ${certificates.records.length}`}
          sub="certificateUserKey populated"
          icon={ShieldCheck}
          accent="sky"
        />
        <StatTile
          label="Eligible & Unclaimed"
          value={certificates.eligibleUnclaimedCount}
          sub="Reached ≥85% DSA, not yet claimed"
          icon={Clock}
          accent="amber"
        />
      </div>

      <div className="rounded-2xl border border-white/[0.08] bg-brand-card overflow-hidden">
        <div className="px-5 py-4 border-b border-white/[0.06]">
          <h2 className="text-sm font-semibold text-white">Issued Certificate Records</h2>
          <p className="text-xs text-brand-muted">
            PDFs are generated dynamically (~40 KB) using the permanent stored recipient name &amp;
            original issue date
          </p>
        </div>

        {certificates.records.length === 0 ? (
          <div className="py-12 text-center text-xs text-brand-muted">
            No certificates issued yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-brand-black/50 border-b border-white/[0.06] text-[11px] font-medium uppercase tracking-wider text-brand-muted">
                <tr>
                  <th className="py-3 px-5">Certificate ID</th>
                  <th className="py-3 px-4">Permanent Recipient</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Key Lock</th>
                  <th className="py-3 px-4">Issued Date</th>
                  <th className="py-3 px-5 text-right">Verify</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {certificates.records.map((c) => {
                  const nameChanged =
                    c.liveUserName && c.liveUserName.trim() !== c.customerName.trim();
                  return (
                    <tr key={c.id} className="hover:bg-white/[0.02] transition">
                      <td className="py-3 px-5 font-mono font-semibold text-white whitespace-nowrap">
                        #{c.orderNumber}
                      </td>
                      <td className="py-3 px-4">
                        <span className="font-medium text-white block">{c.customerName}</span>
                        <span className="text-[11px] text-brand-muted block">
                          {c.customerEmail}
                        </span>
                        {nameChanged && (
                          <span className="text-[10px] text-amber-300/90">
                            Current profile: {c.liveUserName}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-300">
                          {c.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        {c.hasUserKey ? (
                          <span className="text-emerald-400 font-medium">Locked</span>
                        ) : (
                          <span className="text-amber-400 font-medium">Missing</span>
                        )}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap text-brand-muted">
                        {formatDate(c.createdAt)}
                      </td>
                      <td className="py-3 px-5 text-right whitespace-nowrap">
                        <Link
                          href={`/verify/${encodeURIComponent(c.orderNumber)}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 rounded-lg border border-white/[0.1] bg-brand-black hover:border-brand-red/50 px-2.5 py-1 text-[11px] font-medium text-neutral-200 hover:text-white transition"
                        >
                          <span>Public Page</span>
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* LEARNING MANAGEMENT SECTION                                                */
/* -------------------------------------------------------------------------- */
export function AdminLearningSection({ insights }: { insights: AdminInsightsData }) {
  const { learning } = insights;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatTile
          label="Active Learners"
          value={learning.learnersWithScore}
          sub="Users with Learning Score > 0"
          icon={GraduationCap}
          accent="purple"
        />
        <StatTile
          label="Total Learning Score"
          value={learning.totalScore}
          sub="Combined points across platform"
          icon={BookOpen}
          accent="emerald"
        />
        <StatTile
          label="Average Score"
          value={learning.avgScore}
          sub="Among active learners"
          icon={Trophy}
          accent="amber"
        />
      </div>

      <div className="rounded-2xl border border-white/[0.08] bg-brand-card overflow-hidden">
        <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-white">Top Learners Leaderboard</h2>
            <p className="text-xs text-brand-muted">
              Highest Learning Scores recorded from Daily Learning
            </p>
          </div>
          <Link
            href="/learn"
            target="_blank"
            className="inline-flex items-center gap-1 text-xs font-medium text-brand-red hover:text-brand-redLight"
          >
            <span>Open Learn Page</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        {learning.topLearners.length === 0 ? (
          <div className="py-12 text-center text-xs text-brand-muted">
            No Learning Scores recorded yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-brand-black/50 border-b border-white/[0.06] text-[11px] font-medium uppercase tracking-wider text-brand-muted">
                <tr>
                  <th className="py-3 px-5">#</th>
                  <th className="py-3 px-4">Learner</th>
                  <th className="py-3 px-4 text-right">Current Streak</th>
                  <th className="py-3 px-4 text-right">Longest Streak</th>
                  <th className="py-3 px-5 text-right">Learning Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {learning.topLearners.map((l, idx) => (
                  <tr key={l.id} className="hover:bg-white/[0.02] transition">
                    <td className="py-3 px-5 font-semibold text-brand-muted tabular-nums">
                      {idx + 1}
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium text-white block">{l.name}</span>
                      <span className="text-[11px] text-brand-muted">{l.email}</span>
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums text-amber-300">
                      {l.currentStreak}d
                    </td>
                    <td className="py-3 px-4 text-right tabular-nums text-neutral-300">
                      {l.longestStreak}d
                    </td>
                    <td className="py-3 px-5 text-right font-bold text-emerald-400 tabular-nums">
                      {l.learningScore}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
