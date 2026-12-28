/**
 * Isolated Server-Side SQL Execution Engine (SQLite 3 via OnlineCompiler.io)
 *
 * - Reuses the existing ONLINECOMPILER_API_KEY and sandboxed `sqlite-3` compiler.
 * - Does NOT touch src/lib/onlineCompiler.ts, C++/Java/Python/JS execution, or Neon DB.
 * - Every test case executes inside a fresh isolated in-memory SQLite 3 process.
 * - Strict read-only guardrails prevent DDL/DML/PRAGMA/ATTACH/dot-command injection.
 */
import crypto from "node:crypto";
import type { SqlCell } from "@/data/sqlPracticeProblems";
import type { SqlTestCase } from "@/data/sqlPracticeServer";

const SQL_TIMEOUT_MS = 12000;
const ONLINECOMPILER_SYNC_URL = "https://api.onlinecompiler.io/api/run-code-sync/";

const FORBIDDEN_KEYWORD_RE =
  /\b(PRAGMA|ATTACH|DETACH|DROP|DELETE|UPDATE|INSERT|ALTER|CREATE|REPLACE|VACUUM|REINDEX|ANALYZE|LOAD_EXTENSION|READFILE|WRITEFILE|TRIGGER|BEGIN|COMMIT|ROLLBACK|SAVEPOINT)\b/i;

export interface SqlValidationResult {
  ok: boolean;
  sanitizedSql?: string;
  error?: string;
}

/** Strip SQL comments while leaving string literals intact. */
function stripComments(sql: string): string {
  let out = "";
  let i = 0;
  while (i < sql.length) {
    const ch = sql[i];
    const next = sql[i + 1];
    // Single-quoted string literal
    if (ch === "'") {
      out += ch;
      i++;
      while (i < sql.length) {
        out += sql[i];
        if (sql[i] === "'" && sql[i + 1] === "'") {
          out += sql[i + 1];
          i += 2;
          continue;
        }
        if (sql[i] === "'") {
          i++;
          break;
        }
        i++;
      }
      continue;
    }
    // Line comment
    if (ch === "-" && next === "-") {
      while (i < sql.length && sql[i] !== "\n") i++;
      out += " ";
      continue;
    }
    // Block comment
    if (ch === "/" && next === "*") {
      i += 2;
      while (i < sql.length && !(sql[i] === "*" && sql[i + 1] === "/")) i++;
      i += 2;
      out += " ";
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

/** Remove string literal contents so keyword/semicolon checks don't false-positive on data values. */
function maskStringLiterals(sql: string): string {
  return sql.replace(/'(?:''|[^'])*'/g, "''");
}

export function validateStudentSql(rawSql: string): SqlValidationResult {
  if (typeof rawSql !== "string" || !rawSql.trim()) {
    return { ok: false, error: "Please write a SQL query before running." };
  }
  if (rawSql.length > 8000) {
    return { ok: false, error: "Query is too long (maximum 8,000 characters)." };
  }
  if (rawSql.includes("\0")) {
    return { ok: false, error: "Null bytes are not allowed in SQL queries." };
  }

  // Normalize line endings and block any SQLite CLI dot-commands (e.g., .shell, .read, .output, .open, .print)
  const normalizedRaw = rawSql.replace(/\r\n?/g, "\n");
  if (/(^|\n)\s*\./.test(normalizedRaw)) {
    return { ok: false, error: "SQLite dot-commands are not allowed." };
  }

  const withoutComments = stripComments(normalizedRaw).trim();
  if (!withoutComments) {
    return { ok: false, error: "Please write a SELECT query (comments only are not valid)." };
  }
  if (/(^|\n)\s*\./.test(withoutComments)) {
    return { ok: false, error: "SQLite dot-commands are not allowed." };
  }

  // Allow at most one trailing semicolon
  const trimmed = withoutComments.replace(/;+\s*$/, "").trim();
  const masked = maskStringLiterals(trimmed);

  if (masked.includes(";")) {
    return { ok: false, error: "Only a single SQL SELECT statement is allowed." };
  }

  if (!/^(SELECT|WITH)\b/i.test(masked)) {
    return { ok: false, error: "Only read-only SELECT or WITH ... SELECT queries are allowed." };
  }

  const forbidden = masked.match(FORBIDDEN_KEYWORD_RE);
  if (forbidden) {
    return {
      ok: false,
      error: `Keyword "${forbidden[0].toUpperCase()}" is not allowed in read-only SQL practice.`,
    };
  }

  return { ok: true, sanitizedSql: trimmed };
}

export interface SqlSingleExecResult {
  ok: boolean;
  status: "OK" | "SYNTAX_ERROR" | "RUNTIME_ERROR" | "TIME_LIMIT_EXCEEDED" | "SERVICE_UNAVAILABLE";
  columns: string[];
  rows: SqlCell[][];
  error: string | null;
  time: string;
}

export interface SqlBatchExecResult {
  ok: boolean;
  status: "OK" | "SYNTAX_ERROR" | "RUNTIME_ERROR" | "TIME_LIMIT_EXCEEDED" | "SERVICE_UNAVAILABLE";
  outputs: Array<{ columns: string[]; rows: SqlCell[][] }>;
  error: string | null;
  time: string;
  apiCallsMade: number;
}

/**
 * Executes 1..N test cases inside a SINGLE sandboxed OnlineCompiler.io `sqlite-3` API call.
 * Each test case opens a brand-new `.open :memory:` database and is wrapped in a unique
 * 128-bit random sentinel pair so student output cannot spoof framing or leak across tests.
 */
export async function runSqlBatchIsolated(
  ddl: string,
  testCases: SqlTestCase[],
  sanitizedStudentSql: string
): Promise<SqlBatchExecResult> {
  const apiKey = process.env.ONLINECOMPILER_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      status: "SERVICE_UNAVAILABLE",
      outputs: [],
      error: "SQL execution service is not configured.",
      time: "0.000",
      apiCallsMade: 0,
    };
  }

  const nonce = crypto.randomBytes(16).toString("hex");
  const startMarkers = testCases.map((_, i) => `__BN_${nonce}_${i}_START__`);
  const endMarkers = testCases.map((_, i) => `__BN_${nonce}_${i}_END__`);

  const blocks: string[] = [".bail off"];
  for (let i = 0; i < testCases.length; i++) {
    const tc = testCases[i];
    blocks.push(
      ".open :memory:",
      ".mode json",
      `.print ${startMarkers[i]}`,
      ddl,
      tc.seedSql,
      `${sanitizedStudentSql};`,
      `.print ${endMarkers[i]}`
    );
  }
  const script = blocks.join("\n");

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SQL_TIMEOUT_MS);

  try {
    const res = await fetch(ONLINECOMPILER_SYNC_URL, {
      method: "POST",
      headers: {
        Authorization: apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        compiler: "sqlite-3",
        code: script,
        input: "",
      }),
      signal: controller.signal,
    });

    clearTimeout(timer);

    if (res.status === 429) {
      return {
        ok: false,
        status: "SERVICE_UNAVAILABLE",
        outputs: [],
        error: "Execution service is busy right now. Please retry in a few seconds.",
        time: "0.000",
        apiCallsMade: 1,
      };
    }

    if (!res.ok) {
      return {
        ok: false,
        status: "SERVICE_UNAVAILABLE",
        outputs: [],
        error: `Execution service error (HTTP ${res.status}).`,
        time: "0.000",
        apiCallsMade: 1,
      };
    }

    const data = await res.json();
    const execTime = data.time ? Number(data.time).toFixed(3) : "0.000";

    if (data.status === "timeout" || data.exit_code === 124) {
      return {
        ok: false,
        status: "TIME_LIMIT_EXCEEDED",
        outputs: [],
        error: "Query exceeded the execution time limit.",
        time: execTime,
        apiCallsMade: 1,
      };
    }

    // Because .bail off lets SQLite keep going, ANY stderr or non-zero exit_code indicates
    // a real syntax/runtime error in the student's SQL — never silently pass empty stdout.
    if (data.exit_code !== 0 || (data.error && String(data.error).trim())) {
      const errMsg = String(data.error || "SQL execution failed.")
        .replace(/(?:Parse error|Runtime error)?\s*near line \d+:\s*/gi, "")
        .trim();
      const isSyntax =
        /syntax error|parse error|no such column|no such table|no such function|ambiguous column|misuse of aggregate|incomplete input|unrecognized token/i.test(
          errMsg
        );
      return {
        ok: false,
        status: isSyntax ? "SYNTAX_ERROR" : "RUNTIME_ERROR",
        outputs: [],
        error: errMsg || "SQL execution failed.",
        time: execTime,
        apiCallsMade: 1,
      };
    }

    const rawOut = String(data.output || "");
    const outputs: Array<{ columns: string[]; rows: SqlCell[][] }> = [];
    let cursor = 0;

    for (let i = 0; i < testCases.length; i++) {
      const sm = startMarkers[i];
      const em = endMarkers[i];
      const sIdx = rawOut.indexOf(sm, cursor);
      const eIdx = rawOut.indexOf(em, sIdx + sm.length);

      // Strict framing integrity checks: unique sequential markers
      if (sIdx === -1 || eIdx === -1 || rawOut.indexOf(sm, sIdx + 1) !== -1 || rawOut.indexOf(em, eIdx + 1) !== -1) {
        return {
          ok: false,
          status: "RUNTIME_ERROR",
          outputs: [],
          error: "SQL output framing integrity check failed.",
          time: execTime,
          apiCallsMade: 1,
        };
      }

      const segment = rawOut.slice(sIdx + sm.length, eIdx).trim();
      cursor = eIdx + em.length;

      if (!segment) {
        outputs.push({ columns: [], rows: [] });
        continue;
      }

      let parsed: Array<Record<string, SqlCell>>;
      try {
        parsed = JSON.parse(segment);
        if (!Array.isArray(parsed)) {
          return {
            ok: false,
            status: "RUNTIME_ERROR",
            outputs: [],
            error: "Query returned an unexpected output format.",
            time: execTime,
            apiCallsMade: 1,
          };
        }
      } catch {
        return {
          ok: false,
          status: "RUNTIME_ERROR",
          outputs: [],
          error: "Could not parse SQL JSON output. Ensure only a single SELECT query is executed.",
          time: execTime,
          apiCallsMade: 1,
        };
      }

      if (parsed.length === 0) {
        outputs.push({ columns: [], rows: [] });
        continue;
      }

      const columns = Object.keys(parsed[0]);
      const rows: SqlCell[][] = parsed.map((obj) =>
        columns.map((col) => {
          const val = obj[col];
          if (val === undefined || val === null) return null;
          if (typeof val === "number" || typeof val === "string") return val;
          return String(val);
        })
      );
      outputs.push({ columns, rows });
    }

    return { ok: true, status: "OK", outputs, error: null, time: execTime, apiCallsMade: 1 };
  } catch (err: any) {
    clearTimeout(timer);
    if (err?.name === "AbortError") {
      return {
        ok: false,
        status: "TIME_LIMIT_EXCEEDED",
        outputs: [],
        error: "Query timed out after 12 seconds.",
        time: "12.000",
        apiCallsMade: 1,
      };
    }
    return {
      ok: false,
      status: "SERVICE_UNAVAILABLE",
      outputs: [],
      error: err?.message || "SQL execution service is temporarily unavailable.",
      time: "0.000",
      apiCallsMade: 1,
    };
  }
}

export async function runSqlAgainstSchema(
  ddl: string,
  seedSql: string,
  sanitizedStudentSql: string
): Promise<SqlSingleExecResult> {
  const batch = await runSqlBatchIsolated(
    ddl,
    [{ label: "Single", isSample: true, seedSql, expectedColumns: [], expectedRows: [] }],
    sanitizedStudentSql
  );
  if (!batch.ok) {
    return { ok: false, status: batch.status, columns: [], rows: [], error: batch.error, time: batch.time };
  }
  const first = batch.outputs[0] || { columns: [], rows: [] };
  return { ok: true, status: "OK", columns: first.columns, rows: first.rows, error: null, time: batch.time };
}

function canonicalCell(cell: SqlCell): string {
  if (cell === null || cell === undefined) return "NULL";
  if (typeof cell === "number") return `N:${Object.is(cell, -0) ? 0 : cell}`;
  return `S:${String(cell)}`;
}

function canonicalRow(row: SqlCell[]): string {
  return JSON.stringify(row.map(canonicalCell));
}

export function compareSqlResults(
  actualCols: string[],
  actualRows: SqlCell[][],
  expectedCols: string[],
  expectedRows: SqlCell[][],
  ordered: boolean
): { passed: boolean; reason?: string } {
  // Both empty result sets pass (SQLite .mode json omits headers when 0 rows return)
  if (expectedRows.length === 0 && actualRows.length === 0) {
    return { passed: true };
  }

  if (actualRows.length !== expectedRows.length) {
    return {
      passed: false,
      reason: `Expected ${expectedRows.length} row${expectedRows.length === 1 ? "" : "s"}, got ${actualRows.length}.`,
    };
  }

  // Case-insensitive column check with exact order match
  const normActual = actualCols.map((c) => c.trim().toLowerCase());
  const normExpected = expectedCols.map((c) => c.trim().toLowerCase());

  if (normActual.length !== normExpected.length) {
    return {
      passed: false,
      reason: `Expected ${expectedCols.length} column(s) [${expectedCols.join(", ")}], got ${actualCols.length} [${actualCols.join(", ")}].`,
    };
  }

  for (let i = 0; i < normExpected.length; i++) {
    if (normActual[i] !== normExpected[i]) {
      return {
        passed: false,
        reason: `Column mismatch: expected [${expectedCols.join(", ")}], got [${actualCols.join(", ")}].`,
      };
    }
  }

  const aCanon = actualRows.map(canonicalRow);
  const eCanon = expectedRows.map(canonicalRow);

  if (ordered) {
    for (let i = 0; i < eCanon.length; i++) {
      if (aCanon[i] !== eCanon[i]) {
        return { passed: false, reason: `Row ${i + 1} does not match expected output or order.` };
      }
    }
    return { passed: true };
  }

  // Unordered multiset comparison — preserves exact duplicate counts!
  const aSorted = [...aCanon].sort();
  const eSorted = [...eCanon].sort();
  for (let i = 0; i < eSorted.length; i++) {
    if (aSorted[i] !== eSorted[i]) {
      return { passed: false, reason: "Returned rows do not match expected output (check values or duplicates)." };
    }
  }
  return { passed: true };
}

export interface SqlTestEvalResult {
  testIndex: number;
  label: string;
  isSample: boolean;
  passed: boolean;
  status: string;
  time: string;
  error: string | null;
  columns?: string[];
  rows?: SqlCell[][];
  expectedColumns?: string[];
  expectedRows?: SqlCell[][];
}

export interface SqlSuiteEvalResult {
  overallStatus: "ACCEPTED" | "WRONG_ANSWER" | "COMPILATION_ERROR" | "RUNTIME_ERROR" | "TIME_LIMIT_EXCEEDED" | "SERVICE_UNAVAILABLE";
  verdict: string;
  passedTests: number;
  totalTests: number;
  executionTime: string;
  errorOutput: string | null;
  testResults: SqlTestEvalResult[];
  apiCallsMade?: number;
}

export async function evaluateSqlSuite(params: {
  ddl: string;
  testCases: SqlTestCase[];
  ordered: boolean;
  rawSql: string;
  revealSampleData: boolean;
}): Promise<SqlSuiteEvalResult> {
  const { ddl, testCases, ordered, rawSql, revealSampleData } = params;

  const check = validateStudentSql(rawSql);
  if (!check.ok || !check.sanitizedSql) {
    return {
      overallStatus: "COMPILATION_ERROR",
      verdict: "Invalid SQL Query",
      passedTests: 0,
      totalTests: testCases.length,
      executionTime: "0.000",
      errorOutput: check.error || "Invalid SQL query.",
      testResults: [],
      apiCallsMade: 0,
    };
  }

  // Execute ALL test cases in a SINGLE sandboxed API request, each with a fresh `.open :memory:` DB
  const batch = await runSqlBatchIsolated(ddl, testCases, check.sanitizedSql);

  const verdictMap: Record<SqlSuiteEvalResult["overallStatus"], string> = {
    ACCEPTED: "Accepted",
    WRONG_ANSWER: "Wrong Answer",
    COMPILATION_ERROR: "SQL Syntax Error",
    RUNTIME_ERROR: "Runtime Error",
    TIME_LIMIT_EXCEEDED: "Time Limit Exceeded",
    SERVICE_UNAVAILABLE: "Execution Service Unavailable",
  };

  if (!batch.ok) {
    const mappedStatus: SqlSuiteEvalResult["overallStatus"] =
      batch.status === "SERVICE_UNAVAILABLE"
        ? "SERVICE_UNAVAILABLE"
        : batch.status === "TIME_LIMIT_EXCEEDED"
        ? "TIME_LIMIT_EXCEEDED"
        : batch.status === "SYNTAX_ERROR"
        ? "COMPILATION_ERROR"
        : "RUNTIME_ERROR";

    return {
      overallStatus: mappedStatus,
      verdict: verdictMap[mappedStatus],
      passedTests: 0,
      totalTests: testCases.length,
      executionTime: batch.time,
      errorOutput: batch.error,
      testResults: [],
      apiCallsMade: batch.apiCallsMade,
    };
  }

  const results: SqlTestEvalResult[] = [];
  let firstError: string | null = null;
  let overall: SqlSuiteEvalResult["overallStatus"] = "ACCEPTED";

  for (let i = 0; i < testCases.length; i++) {
    const tc = testCases[i];
    const exec = batch.outputs[i] || { columns: [], rows: [] };
    const cmp = compareSqlResults(exec.columns, exec.rows, tc.expectedColumns, tc.expectedRows, ordered);
    if (!cmp.passed && overall === "ACCEPTED") {
      overall = "WRONG_ANSWER";
      firstError = cmp.reason || "Wrong Answer";
    }

    results.push({
      testIndex: i + 1,
      label: tc.label,
      isSample: tc.isSample,
      passed: cmp.passed,
      status: cmp.passed ? "Passed" : "Wrong Answer",
      time: batch.time,
      error: cmp.passed ? null : cmp.reason || "Output mismatch.",
      // NEVER expose hidden test case rows/expected outputs to the browser!
      ...(tc.isSample && revealSampleData
        ? {
            columns: exec.columns.length ? exec.columns : tc.expectedColumns,
            rows: exec.rows,
            expectedColumns: tc.expectedColumns,
            expectedRows: tc.expectedRows,
          }
        : {}),
    });
  }

  const passedTests = results.filter((r) => r.passed).length;

  return {
    overallStatus: overall,
    verdict: verdictMap[overall],
    passedTests,
    totalTests: testCases.length,
    executionTime: batch.time,
    errorOutput: firstError,
    testResults: results,
    apiCallsMade: batch.apiCallsMade,
  };
}
