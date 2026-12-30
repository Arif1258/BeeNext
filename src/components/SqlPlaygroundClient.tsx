"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Play,
  Send,
  RotateCcw,
  Lock,
  Clock,
  Database,
  AlertTriangle,
  Sparkles,
  BookOpen,
  FileCode2,
  X,
} from "lucide-react";
import DifficultyBadge from "@/components/DifficultyBadge";
import { useAuth } from "@/context/AuthContext";
import type { SqlCell, SqlPracticeProblemPublic } from "@/data/sqlPracticeProblems";

const Editor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="flex h-80 w-full items-center justify-center bg-neutral-950 font-mono text-xs text-neutral-500">
      Loading SQL Editor...
    </div>
  ),
});

interface SqlTestResult {
  testIndex: number;
  label: string;
  isSample: boolean;
  passed: boolean;
  status: string;
  time?: string;
  error?: string | null;
  columns?: string[];
  rows?: SqlCell[][];
  expectedColumns?: string[];
  expectedRows?: SqlCell[][];
}

interface SqlExecResponse {
  success?: boolean;
  isSubmission?: boolean;
  status?: string;
  verdict?: string;
  overallStatus?: string;
  executionTime?: string;
  passedTests?: number;
  totalTests?: number;
  errorOutput?: string | null;
  testResults?: SqlTestResult[];
  error?: string;
}

function SqlDataTable({
  columns,
  rows,
  emptyLabel = "0 rows returned (empty result set)",
}: {
  columns: string[];
  rows: SqlCell[][];
  emptyLabel?: string;
}) {
  if (!columns.length && rows.length === 0) {
    return (
      <div className="rounded-lg border border-white/[0.08] bg-neutral-950/70 px-3 py-2.5 text-xs font-mono text-neutral-400">
        {emptyLabel}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-white/[0.08] bg-neutral-950/80">
      <table className="w-full text-left border-collapse text-xs font-mono">
        <thead>
          <tr className="border-b border-white/[0.1] bg-white/[0.04]">
            {columns.map((c, idx) => (
              <th
                key={`${c}-${idx}`}
                className="px-3 py-2 font-semibold text-neutral-200 whitespace-nowrap"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.05]">
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={Math.max(columns.length, 1)}
                className="px-3 py-2.5 text-neutral-500 italic"
              >
                {emptyLabel}
              </td>
            </tr>
          ) : (
            rows.map((row, ri) => (
              <tr key={ri} className="hover:bg-white/[0.02]">
                {row.map((cell, ci) => (
                  <td key={ci} className="px-3 py-1.5 text-neutral-300 whitespace-nowrap">
                    {cell === null || cell === undefined ? (
                      <span className="inline-block rounded bg-neutral-800 px-1.5 py-0.5 text-[10px] text-neutral-400">
                        NULL
                      </span>
                    ) : (
                      String(cell)
                    )}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function SqlPlaygroundClient({
  problem,
  prevSlug,
  nextSlug,
}: {
  problem: SqlPracticeProblemPublic;
  prevSlug: string | null;
  nextSlug: string | null;
}) {
  const { user, loading: authLoading, isPlusMember } = useAuth();
  const [sqlCode, setSqlCode] = useState(problem.starterCode);
  const [activeTab, setActiveTab] = useState<"description" | "solution">("description");
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SqlExecResponse | null>(null);
  const [completed, setCompleted] = useState(false);
  const [solutionData, setSolutionData] = useState<{ solution: string; explanation: string } | null>(null);
  const [solutionError, setSolutionError] = useState<string | null>(null);
  const [upgradeMsg, setUpgradeMsg] = useState<string | null>(null);

  useEffect(() => {
    setSqlCode(problem.starterCode);
    setResult(null);
    setActiveTab("description");
    setSolutionData(null);
    setSolutionError(null);
  }, [problem.slug, problem.starterCode]);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!user?.id) {
        if (active) setCompleted(false);
        return;
      }
      try {
        const res = await fetch("/api/sql/progress", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (active) setCompleted(Array.isArray(data.completedSlugs) && data.completedSlugs.includes(problem.slug));
        }
      } catch {
        // Ignore
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [user?.id, problem.slug]);

  const loadSolution = async () => {
    setActiveTab("solution");
    if (solutionData) return;
    if (!user?.id) {
      setSolutionError("Please sign in to view the verified SQL solution.");
      return;
    }
    if (!isPlusMember && user.role !== "ADMIN") {
      setSolutionError("PLUS_REQUIRED");
      return;
    }
    setSolutionError(null);
    try {
      const res = await fetch(`/api/sql/solution?slug=${encodeURIComponent(problem.slug)}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (res.status === 403) {
        setSolutionError("PLUS_REQUIRED");
        return;
      }
      if (!res.ok) {
        setSolutionError(data.error || "Could not load solution.");
        return;
      }
      setSolutionData({ solution: data.solution, explanation: data.explanation });
    } catch {
      setSolutionError("Failed to fetch solution.");
    }
  };

  const handleAction = async (mode: "run" | "submit") => {
    if (authLoading || running || submitting) return;
    if (!user?.id) {
      setUpgradeMsg("SIGN_IN");
      return;
    }
    if (!isPlusMember && user.role !== "ADMIN") {
      setUpgradeMsg(
        mode === "run"
          ? "BEENEXT> Plus membership is required to execute SQL queries."
          : "BEENEXT> Plus membership is required to submit SQL solutions."
      );
      return;
    }

    if (mode === "run") setRunning(true);
    else setSubmitting(true);
    setResult(null);

    try {
      const res = await fetch(mode === "run" ? "/api/sql/execute" : "/api/sql/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problemSlug: problem.slug, sqlCode }),
      });
      const data: SqlExecResponse = await res.json();
      if (res.status === 401) {
        setUpgradeMsg("SIGN_IN");
        return;
      }
      if (res.status === 403) {
        setUpgradeMsg(data.error || "BEENEXT> Plus membership is required.");
        return;
      }
      setResult(data);
      if (mode === "submit" && data.overallStatus === "ACCEPTED") {
        setCompleted(true);
      }
    } catch (err: any) {
      setResult({
        success: false,
        verdict: "Network Error",
        error: err?.message || "Could not reach SQL execution server.",
      });
    } finally {
      setRunning(false);
      setSubmitting(false);
    }
  };

  const isAccepted = result?.overallStatus === "ACCEPTED";
  const isError =
    result?.overallStatus === "COMPILATION_ERROR" ||
    result?.overallStatus === "RUNTIME_ERROR" ||
    result?.overallStatus === "TIME_LIMIT_EXCEEDED" ||
    result?.overallStatus === "SERVICE_UNAVAILABLE" ||
    Boolean(result?.error);

  return (
    <div className="min-h-screen bg-brand-black text-white pt-4 pb-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1480px] space-y-4">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/topics#sql-practice"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.07] px-2.5 py-1.5 text-xs font-mono text-neutral-300 hover:text-white transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>SQL Practice</span>
            </Link>
            <div className="flex items-center gap-2 min-w-0">
              <Database className="w-4 h-4 text-brand-red shrink-0" />
              <h1 className="text-base sm:text-lg font-bold truncate">
                {problem.order}. {problem.title}
              </h1>
              <DifficultyBadge difficulty={problem.difficulty} size="xs" />
              {completed && (
                <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-mono text-emerald-400 shrink-0">
                  <CheckCircle2 className="w-3 h-3" />
                  Solved
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono">
            {prevSlug && (
              <Link
                href={`/sql/${prevSlug}`}
                className="rounded-md border border-white/[0.1] bg-white/[0.03] hover:border-white/25 px-2.5 py-1 text-neutral-300 hover:text-white"
              >
                Prev
              </Link>
            )}
            {nextSlug && (
              <Link
                href={`/sql/${nextSlug}`}
                className="rounded-md border border-white/[0.1] bg-white/[0.03] hover:border-white/25 px-2.5 py-1 text-neutral-300 hover:text-white"
              >
                Next
              </Link>
            )}
          </div>
        </div>

        {/* Main 2-column split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left pane: Problem statement / Solution */}
          <div className="lg:col-span-5 rounded-xl border border-white/[0.08] bg-brand-card/75 overflow-hidden">
            <div className="flex border-b border-white/[0.08] bg-white/[0.02]">
              <button
                type="button"
                onClick={() => setActiveTab("description")}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-mono font-semibold border-b-2 transition-colors ${
                  activeTab === "description"
                    ? "border-brand-red text-white bg-white/[0.03]"
                    : "border-transparent text-neutral-400 hover:text-neutral-200"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Description
              </button>
              <button
                type="button"
                onClick={loadSolution}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-mono font-semibold border-b-2 transition-colors ${
                  activeTab === "solution"
                    ? "border-brand-red text-white bg-white/[0.03]"
                    : "border-transparent text-neutral-400 hover:text-neutral-200"
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5" />
                Verified Solution
              </button>
            </div>

            {activeTab === "description" ? (
              <div className="p-4 sm:p-5 space-y-4 text-sm text-neutral-200 leading-relaxed">
                <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-400">
                  <span className="rounded bg-white/[0.05] px-2 py-0.5 border border-white/[0.08]">
                    {problem.topic}
                  </span>
                  <span className="rounded bg-white/[0.05] px-2 py-0.5 border border-white/[0.08]">
                    SQLite 3
                  </span>
                  {problem.ordered && (
                    <span className="rounded bg-amber-500/10 text-amber-300 px-2 py-0.5 border border-amber-500/25">
                      Order matters
                    </span>
                  )}
                </div>

                <p className="text-neutral-200 text-[13.5px] leading-relaxed">
                  {problem.description}
                </p>

                {problem.dialectNote && (
                  <div className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-neutral-300">
                    <span className="font-semibold text-white">Tip: </span>
                    {problem.dialectNote}
                  </div>
                )}

                {/* Table schemas */}
                <div className="space-y-2.5">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">
                    Table Schema
                  </h2>
                  {problem.schemas.map((sc) => (
                    <div key={sc.name} className="rounded-lg border border-white/[0.08] bg-neutral-950/70 overflow-hidden">
                      <div className="px-3 py-1.5 border-b border-white/[0.08] bg-white/[0.04] text-xs font-mono font-bold text-white">
                        {sc.name}
                      </div>
                      <table className="w-full text-xs font-mono">
                        <thead>
                          <tr className="border-b border-white/[0.06] text-neutral-400">
                            <th className="px-3 py-1.5 text-left">Column</th>
                            <th className="px-3 py-1.5 text-left">Type</th>
                            <th className="px-3 py-1.5 text-left">Note</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.04]">
                          {sc.columns.map((col) => (
                            <tr key={col.name}>
                              <td className="px-3 py-1.5 text-neutral-100">{col.name}</td>
                              <td className="px-3 py-1.5 text-brand-red">{col.type}</td>
                              <td className="px-3 py-1.5 text-neutral-400">{col.note || "—"}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>

                {/* Sample input tables */}
                <div className="space-y-2.5">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">
                    Sample Input
                  </h2>
                  {problem.sampleTables.map((tb) => (
                    <div key={tb.name} className="space-y-1">
                      <div className="text-[11px] font-mono text-neutral-400">
                        Table: <span className="text-white font-semibold">{tb.name}</span>
                      </div>
                      <SqlDataTable columns={tb.columns} rows={tb.rows} emptyLabel="Empty table" />
                    </div>
                  ))}
                </div>

                {/* Expected Output */}
                <div className="space-y-1.5">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">
                    Expected Output
                  </h2>
                  <SqlDataTable
                    columns={problem.expectedOutput.columns}
                    rows={problem.expectedOutput.rows}
                  />
                  <p className="text-xs text-neutral-400 pt-1">
                    <span className="font-semibold text-neutral-300">Explanation: </span>
                    {problem.sampleExplanation}
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-4 sm:p-5 space-y-4">
                {solutionError === "PLUS_REQUIRED" ? (
                  <div className="rounded-xl border border-brand-red/30 bg-brand-red/5 p-5 text-center space-y-3">
                    <Lock className="w-7 h-7 text-brand-red mx-auto" />
                    <h3 className="text-sm font-bold text-white">BEENEXT<span className="text-brand-red">&gt;</span> Plus Required</h3>
                    <p className="text-xs text-neutral-300">
                      Upgrade to BEENEXT<span className="text-brand-red">&gt;</span> Plus to unlock verified SQL solutions and unlimited query execution.
                    </p>
                    <Link
                      href="/membership"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-brand-red hover:bg-red-600 px-4 py-2 text-xs font-mono font-bold text-white transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Upgrade to Plus
                    </Link>
                  </div>
                ) : solutionError ? (
                  <div className="rounded-lg border border-white/[0.1] bg-white/[0.03] p-4 text-xs text-neutral-300">
                    {solutionError}
                  </div>
                ) : solutionData ? (
                  <>
                    <div className="space-y-2">
                      <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">
                        Verified SQLite 3 Solution
                      </h2>
                      <pre className="overflow-x-auto rounded-lg border border-white/[0.1] bg-neutral-950 p-3.5 text-xs font-mono text-emerald-300 leading-relaxed">
                        {solutionData.solution}
                      </pre>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">
                        How It Works
                      </h3>
                      <p className="text-[13px] text-neutral-200 leading-relaxed">
                        {solutionData.explanation}
                      </p>
                    </div>
                  </>
                ) : (
                  <p className="text-xs font-mono text-neutral-400">Loading solution...</p>
                )}
              </div>
            )}
          </div>

          {/* Right pane: Monaco SQL Editor + Result Table */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-xl border border-white/[0.08] bg-brand-card/75 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-white/[0.08] bg-white/[0.02]">
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="rounded bg-white/[0.06] border border-white/[0.1] px-2 py-0.5 text-neutral-100 font-semibold">
                    SQL (SQLite 3)
                  </span>
                  <span className="hidden sm:inline text-neutral-500">
                    Read-only SELECT sandbox
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSqlCode(problem.starterCode);
                    setResult(null);
                  }}
                  className="inline-flex items-center gap-1 rounded-md border border-white/[0.1] hover:border-white/25 px-2.5 py-1 text-[11px] font-mono text-neutral-300 hover:text-white transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              </div>

              <div className="h-[340px] sm:h-[380px] w-full bg-neutral-950">
                <Editor
                  height="100%"
                  defaultLanguage="sql"
                  language="sql"
                  theme="vs-dark"
                  value={sqlCode}
                  onChange={(val) => setSqlCode(val ?? "")}
                  options={{
                    fontSize: 13,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    wordWrap: "on",
                    automaticLayout: true,
                    padding: { top: 12, bottom: 12 },
                    tabSize: 2,
                  }}
                />
              </div>

              <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-white/[0.08] bg-white/[0.02]">
                <span className="text-[11px] font-mono text-neutral-400">
                  {user?.id
                    ? isPlusMember || user.role === "ADMIN"
                      ? "Plus access active"
                      : "Plus required to execute"
                    : "Sign in required"}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleAction("run")}
                    disabled={running || submitting}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] px-3.5 py-1.5 text-xs font-mono font-bold text-white disabled:opacity-50 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 text-emerald-400" />
                    {running ? "Running..." : "Run"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction("submit")}
                    disabled={running || submitting}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-brand-red hover:bg-red-600 px-4 py-1.5 text-xs font-mono font-bold text-white disabled:opacity-50 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {submitting ? "Submitting..." : "Submit"}
                  </button>
                </div>
              </div>
            </div>

            {/* Verdict & Query Output Table */}
            {result && (
              <div className="rounded-xl border border-white/[0.08] bg-brand-card/75 overflow-hidden">
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/[0.08] ${
                    isAccepted
                      ? "bg-emerald-500/10"
                      : isError
                      ? "bg-red-500/10"
                      : "bg-amber-500/10"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {isAccepted ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : isError ? (
                      <AlertTriangle className="w-4 h-4 text-red-400" />
                    ) : (
                      <XCircle className="w-4 h-4 text-amber-400" />
                    )}
                    <span
                      className={`text-sm font-bold font-mono ${
                        isAccepted
                          ? "text-emerald-400"
                          : isError
                          ? "text-red-400"
                          : "text-amber-400"
                      }`}
                    >
                      {result.verdict || (result.error ? "Error" : "Result")}
                    </span>
                    {typeof result.totalTests === "number" && (
                      <span className="text-xs font-mono text-neutral-300">
                        ({result.passedTests ?? 0}/{result.totalTests} passed)
                      </span>
                    )}
                  </div>
                  {result.executionTime && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-neutral-400">
                      <Clock className="w-3 h-3" />
                      {result.executionTime}s
                    </span>
                  )}
                </div>

                <div className="p-4 space-y-4">
                  {(result.error || result.errorOutput) && (
                    <pre className="whitespace-pre-wrap rounded-lg border border-red-500/25 bg-red-950/30 p-3 text-xs font-mono text-red-300">
                      {result.error || result.errorOutput}
                    </pre>
                  )}

                  {result.testResults && result.testResults.length > 0 && (
                    <div className="space-y-3">
                      {/* Compact badge strip for all tests */}
                      <div className="flex flex-wrap gap-2">
                        {result.testResults.map((tr) => (
                          <span
                            key={tr.testIndex}
                            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-mono font-semibold ${
                              tr.passed
                                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                                : "border-red-500/30 bg-red-500/10 text-red-300"
                            }`}
                          >
                            {tr.passed ? (
                              <CheckCircle2 className="w-3 h-3" />
                            ) : (
                              <XCircle className="w-3 h-3" />
                            )}
                            {tr.label}
                          </span>
                        ))}
                      </div>

                      {/* Render actual & expected tables ONLY for the visible sample case */}
                      {result.testResults
                        .filter((tr) => tr.isSample && (tr.columns || tr.rows || tr.expectedColumns))
                        .map((tr) => (
                          <div key={tr.testIndex} className="space-y-3 pt-1">
                            <div className="space-y-1">
                              <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400">
                                Your Query Output (Sample)
                              </div>
                              <SqlDataTable
                                columns={tr.columns || []}
                                rows={tr.rows || []}
                              />
                            </div>
                            {tr.expectedColumns && tr.expectedRows && (
                              <div className="space-y-1">
                                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400">
                                  Expected Output (Sample)
                                </div>
                                <SqlDataTable
                                  columns={tr.expectedColumns}
                                  rows={tr.expectedRows}
                                />
                              </div>
                            )}
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sign in / Upgrade Modal */}
      {upgradeMsg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-xl border border-white/[0.12] bg-brand-card p-5 space-y-4 shadow-2xl">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-base font-bold text-white">
                {upgradeMsg === "SIGN_IN" ? "Sign In Required" : <>Upgrade to BEENEXT<span className="text-brand-red">&gt;</span> Plus</>}
              </h3>
              <button
                type="button"
                onClick={() => setUpgradeMsg(null)}
                className="text-neutral-400 hover:text-white"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              {upgradeMsg === "SIGN_IN"
                ? "Please sign in to run SQL queries, submit solutions, and save your SQL practice progress."
                : upgradeMsg}
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setUpgradeMsg(null)}
                className="rounded-lg border border-white/[0.12] px-3 py-1.5 text-xs font-mono text-neutral-300 hover:text-white"
              >
                Maybe Later
              </button>
              <Link
                href={upgradeMsg === "SIGN_IN" ? "/login" : "/membership"}
                className="rounded-lg bg-brand-red hover:bg-red-600 px-3.5 py-1.5 text-xs font-mono font-bold text-white"
              >
                {upgradeMsg === "SIGN_IN" ? "Sign In" : "Upgrade to Plus"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
