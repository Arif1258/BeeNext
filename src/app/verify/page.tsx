"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ShieldCheck, ArrowRight } from "lucide-react";

export default function VerifyIndexPage() {
  const router = useRouter();
  const [certId, setCertId] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = certId.trim().replace(/^#+/, "").trim().toUpperCase();
    if (!cleaned || cleaned.length < 4) {
      setError("Please enter a valid Certificate ID (e.g. BN-CERT-123456-789).");
      return;
    }
    setError(null);
    router.push(`/verify/${encodeURIComponent(cleaned)}`);
  };

  return (
    <div className="min-h-screen bg-brand-black text-white pt-10 sm:pt-14 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-xl space-y-6">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-red">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Public Verification</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Verify a BEENEXT<span className="text-brand-red">&gt;</span> Certificate
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400">
            Enter the unique Certificate ID printed on the certificate to confirm its authenticity. No login required.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/[0.09] bg-brand-card/85 p-5 sm:p-6 space-y-4 shadow-card"
        >
          <div className="space-y-1.5">
            <label
              htmlFor="certificate-id-input"
              className="block text-xs font-semibold uppercase tracking-wider text-neutral-300"
            >
              Certificate ID
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
              <input
                id="certificate-id-input"
                type="text"
                value={certId}
                onChange={(e) => {
                  setCertId(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="BN-CERT-123456-789"
                autoComplete="off"
                className="w-full rounded-xl border border-white/[0.12] bg-neutral-950/90 pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red/50"
              />
            </div>
            {error && <p className="text-xs text-red-400">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red hover:bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
          >
            <span>Verify Certificate</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
