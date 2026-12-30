"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Lock, Mail, ArrowRight, AlertCircle, Loader2, Eye, EyeOff } from "lucide-react";
import GoogleSignInButton, { GoogleOrDivider } from "@/components/GoogleSignInButton";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const from = searchParams.get("from") || "/";
  const safeFrom = from && from.startsWith("/") && !from.startsWith("//") ? from : "/";
  const registerHref =
    safeFrom !== "/" ? `/register?from=${encodeURIComponent(safeFrom)}` : "/register";
  const urlError = searchParams.get("error");

  useEffect(() => {
    if (urlError) {
      if (urlError === "google_not_configured") {
        setError("Google Sign-In is not configured yet. Please configure GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET.");
      } else if (urlError === "cancelled") {
        setError("Google sign-in was cancelled.");
      } else if (urlError === "invalid_state") {
        setError("Authentication session expired or invalid. Please try again.");
      } else if (urlError === "email_not_verified") {
        setError("Your Google account email is not verified by Google.");
      } else {
        setError("Google authentication failed. Please try again.");
      }
    }
  }, [urlError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      router.push(safeFrom);
    } else {
      setError(result.error || "Failed to sign in. Please verify your credentials.");
    }
  };

  return (
    <div className="rounded-2xl border border-white/[0.09] bg-brand-card p-6 sm:p-7 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.7)] space-y-5 font-sans">
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3 rounded-xl bg-brand-redMuted border border-brand-red/50 text-[13px] text-red-100 leading-snug"
        >
          <AlertCircle className="h-4 w-4 text-brand-red flex-shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Continue with Google Button */}
      <GoogleSignInButton text="Continue with Google" from={from} />

      {/* Divider */}
      <GoogleOrDivider label="or continue with email" />

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="login-email"
            className="block text-[13px] font-medium text-neutral-300"
          >
            Email address
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="developer@example.com"
              className="auth-input w-full h-11 bg-brand-black border border-white/[0.1] hover:border-white/[0.18] rounded-xl pl-10 pr-4 text-sm font-sans text-white placeholder-neutral-500 focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 transition-colors"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="login-password"
            className="block text-[13px] font-medium text-neutral-300"
          >
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="auth-input w-full h-11 bg-brand-black border border-white/[0.1] hover:border-white/[0.18] rounded-xl pl-10 pr-11 text-sm font-sans text-white placeholder-neutral-500 focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              title={showPassword ? "Hide password" : "Show password"}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 rounded-lg text-neutral-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/40 transition-colors"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full h-11 mt-1 flex items-center justify-center gap-2 px-4 rounded-xl bg-brand-red hover:bg-brand-redHover text-white font-semibold text-sm font-sans shadow-brand transition-all active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red/50 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-card disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Signing in...</span>
            </>
          ) : (
            <>
              <span>Sign In</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <div className="pt-4 border-t border-white/[0.06] text-center text-[13px] font-sans text-neutral-400">
        Don&apos;t have an account?{" "}
        <Link
          href={registerHref}
          className="text-brand-redLight hover:text-brand-red font-semibold hover:underline underline-offset-4 transition-colors"
        >
          Create an account
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="flex-1 w-full bg-brand-black flex flex-col items-center justify-start pt-7 pb-10 sm:pt-10 sm:pb-12 px-4 sm:px-6 graph-paper-bg">
      <div className="w-full max-w-[420px] space-y-5">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-brand-red text-white font-mono font-bold text-lg shadow-brand">
            B&gt;
          </div>
          <h1 className="text-2xl sm:text-[28px] font-bold text-white tracking-tight leading-tight">
            Welcome to BEENEXT<span className="text-brand-red">&gt;</span>
          </h1>
          <p className="text-sm text-neutral-400 font-sans leading-relaxed [text-wrap:balance] mx-auto">
            Sign in to continue your coding and placement preparation journey.
          </p>
        </div>

        {/* Login Card inside Suspense */}
        <Suspense
          fallback={
            <div className="rounded-2xl border border-white/[0.09] bg-brand-card p-6 sm:p-7 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.7)] flex justify-center items-center min-h-[340px]">
              <Loader2 className="h-6 w-6 animate-spin text-brand-red" />
            </div>
          }
        >
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
