import React from "react";
import Link from "next/link";
import { headers } from "next/headers";
import {
  Award,
  CheckCircle2,
  XCircle,
  Calendar,
  Hash,
  User,
  ShieldCheck,
  Search,
  AlertTriangle,
} from "lucide-react";
import {
  checkVerifyRateLimit,
  extractClientIp,
  lookupPublicCertificate,
  normalizeCertificateId,
} from "@/lib/certificateVerify";

export const dynamic = "force-dynamic";

export default async function VerifyCertificateDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const hdrs = headers();
  const ip = extractClientIp(hdrs);
  const rate = checkVerifyRateLimit(ip);
  const displayId = normalizeCertificateId(params.id || "");
  const cert = rate.allowed ? await lookupPublicCertificate(params.id || "").catch(() => null) : null;

  const formattedDate = cert
    ? new Date(cert.issuedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <div className="min-h-screen bg-brand-black text-white pt-8 sm:pt-12 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-2xl space-y-6">
        {/* Header */}
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-red">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Official Credential Verification</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            BEENEXT<span className="text-brand-red">&gt;</span> Certificate Verification
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400">
            Public verification record — no login or membership required.
          </p>
        </header>

        {/* Result Card */}
        {!rate.allowed ? (
          <div className="rounded-2xl border border-amber-500/35 bg-brand-card/85 p-6 sm:p-8 text-center space-y-3">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/15 text-amber-300">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-bold text-white">Too Many Requests</h2>
            <p className="text-sm text-neutral-400">
              Please wait about {rate.retryAfterSec} seconds and try verifying again.
            </p>
          </div>
        ) : cert ? (
          <div className="rounded-2xl border border-emerald-500/35 bg-brand-card/90 overflow-hidden shadow-card">
            {/* Green Verified Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/25 bg-emerald-500/10 px-5 sm:px-6 py-4">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-emerald-300">
                    Verified Certificate
                  </p>
                  <p className="text-[11px] text-emerald-200/80">
                    This credential is authentic and recorded by BEENEXT<span className="text-brand-red">&gt;</span>.
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-300">
                Authentic
              </span>
            </div>

            {/* Public Metadata Only (No email / private info) */}
            <div className="p-5 sm:p-6 space-y-5">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  <User className="h-3.5 w-3.5 text-brand-red" />
                  <span>Recipient Name</span>
                </div>
                <p className="text-xl sm:text-2xl font-bold text-white">
                  {cert.recipientName}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/[0.07]">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                    <Hash className="h-3.5 w-3.5 text-brand-red" />
                    <span>Certificate ID</span>
                  </div>
                  <p className="text-sm font-bold text-white tracking-wide">
                    #{cert.certificateId}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                    <Calendar className="h-3.5 w-3.5 text-brand-red" />
                    <span>Original Issue Date</span>
                  </div>
                  <p className="text-sm font-bold text-white">{formattedDate}</p>
                </div>
              </div>

              <div className="space-y-1 pt-4 border-t border-white/[0.07]">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  <Award className="h-3.5 w-3.5 text-brand-red" />
                  <span>Achievement Title</span>
                </div>
                <p className="text-sm sm:text-base font-semibold text-neutral-100">
                  {cert.achievementTitle}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
                <span>
                  Issued by <strong className="text-white">Sk Arif Ahmed</strong>, Founder, BEENEXT<span className="text-brand-red">&gt;</span>
                </span>
                <span className="text-[11px] text-neutral-500">
                  Private account details are never shown publicly.
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-brand-red/35 bg-brand-card/90 p-6 sm:p-8 text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-brand-red/40 bg-brand-red/15 text-brand-red">
              <XCircle className="h-6 w-6" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                Certificate Not Found
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 max-w-md mx-auto leading-relaxed">
                No authentic certificate record matched{" "}
                <span className="font-semibold text-neutral-200">
                  {displayId ? `#${displayId}` : "the provided ID"}
                </span>
                . Please double-check the Certificate ID printed on the PDF.
              </p>
            </div>
          </div>
        )}

        {/* Verify Another Certificate */}
        <div className="rounded-xl border border-white/[0.08] bg-brand-card/60 p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-neutral-300">
            <Search className="h-4 w-4 text-neutral-400 shrink-0" />
            <span>Need to verify a different certificate?</span>
          </div>
          <Link
            href="/verify"
            className="inline-flex items-center justify-center rounded-lg border border-white/[0.14] bg-white/[0.05] hover:bg-white/[0.1] px-4 py-2 text-xs font-semibold text-white transition-colors"
          >
            Verify Another ID
          </Link>
        </div>
      </div>
    </div>
  );
}
