import React from "react";
import type { Metadata } from "next";
import { ListChecks } from "lucide-react";

export const metadata: Metadata = {
  title: "Quiz — Coming Soon | BeeNext",
  description:
    "Test your knowledge, strengthen your fundamentals and prepare for technical interviews with BeeNext.",
};

export default function QuizPage() {
  return (
    <div className="flex-1 flex items-center justify-center bg-brand-black text-white px-4 sm:px-6 lg:px-8 py-16 selection:bg-brand-red selection:text-white">
      <div className="w-full max-w-xl rounded-2xl border border-white/[0.08] bg-brand-card/80 p-8 sm:p-10 text-center space-y-5 shadow-card">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red/15 border border-brand-red/30 text-brand-red">
          <ListChecks className="h-6 w-6" />
        </div>

        <div className="space-y-2.5">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider bg-brand-red/15 text-brand-red border border-brand-red/30">
            Coming Soon
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Quiz <span className="text-brand-red">&mdash;</span> Coming Soon
          </h1>
        </div>

        <div className="space-y-2 text-sm sm:text-base text-neutral-300 leading-relaxed max-w-md mx-auto">
          <p>
            Test your knowledge, strengthen your fundamentals and prepare for technical interviews with BeeNext.
          </p>
          <p className="text-neutral-400 text-xs sm:text-sm font-mono pt-1">
            Something exciting is on the way. Stay tuned!
          </p>
        </div>
      </div>
    </div>
  );
}
