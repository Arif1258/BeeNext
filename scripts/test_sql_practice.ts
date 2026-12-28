/**
 * Automated Verification Suite for BeeNext SQL Practice (First 5 Problems)
 * Tests: verified solutions, alternative solutions, wrong answers, syntax errors,
 * blocked unsafe SQL, empty sets, duplicates, NULL handling, DB persistence & isolation.
 */
import fs from "node:fs";
import path from "node:path";

for (const envFile of [".env.local", ".env"]) {
  if (!fs.existsSync(envFile)) continue;
  for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
  }
}

import { SQL_PRACTICE_PROBLEMS } from "../src/data/sqlPracticeProblems";
import { SQL_PRACTICE_SERVER_SPECS } from "../src/data/sqlPracticeServer";
import { validateStudentSql, compareSqlResults, evaluateSqlSuite, runSqlBatchIsolated } from "../src/lib/sqlEngine";
import prisma from "../src/lib/prisma";

async function getUsageCount(): Promise<number> {
  const key = process.env.ONLINECOMPILER_API_KEY!;
  const r = await fetch("https://api.onlinecompiler.io/api/usage/", { headers: { Authorization: key } });
  const j = await r.json();
  return Number(j.submissions);
}

function assert(cond: boolean, msg: string) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
}

async function main() {
  const report: Record<string, any> = { testedAt: new Date().toISOString(), checks: [] };
  const pass = (name: string, detail?: string) => {
    report.checks.push({ name, passed: true, detail });
    console.log(`[PASS] ${name}${detail ? " — " + detail : ""}`);
  };

  // 1) Guardrail unit checks (no API calls)
  const blocked = [
    "DROP TABLE users;",
    "DELETE FROM users;",
    "INSERT INTO users VALUES (9, 'x@y.com');",
    "PRAGMA table_info(users);",
    "ATTACH DATABASE ':memory:' AS x;",
    ".shell id",
    "\r.shell id",
    "SELECT 1\n.print __BN_FAKE_0_START__",
    "SELECT 1;\0",
    "SELECT readfile('/etc/passwd')",
    "SELECT 1; SELECT 2;",
    "UPDATE users SET email='a';",
    "   -- comment only",
    "",
  ];
  for (const q of blocked) {
    const r = validateStudentSql(q);
    assert(!r.ok, `Expected unsafe query to be blocked: ${JSON.stringify(q)}`);
  }
  pass("SQL safety guardrails", `${blocked.length}/${blocked.length} unsafe/empty queries blocked`);

  // 2) Comparator unit checks (empty, duplicates, NULLs, ordering, case-insensitive headers)
  assert(compareSqlResults([], [], ["email"], [], false).passed, "Empty == Empty should pass");
  assert(!compareSqlResults([], [], ["email"], [["a"]], false).passed, "Empty != Non-Empty should fail");
  assert(!compareSqlResults(["x"], [["a"]], ["x"], [["a"], ["a"]], false).passed, "Duplicate multiset mismatch must fail");
  assert(compareSqlResults(["EMAIL"], [["a"]], ["email"], [["a"]], false).passed, "Case-insensitive header should pass");
  assert(!compareSqlResults(["v"], [[null]], ["v"], [[""]], false).passed, "NULL must not equal empty string");
  assert(!compareSqlResults(["v"], [[null]], ["v"], [[0]], false).passed, "NULL must not equal 0");
  assert(!compareSqlResults(["id"], [[2], [1]], ["id"], [[1], [2]], true).passed, "Ordered mismatch must fail");
  assert(compareSqlResults(["id"], [[2], [1]], ["id"], [[1], [2]], false).passed, "Unordered match must pass");
  pass("Comparator edge cases", "empty, duplicates, NULL vs ''/0, case-insensitive headers, ordering");

  // 3) All 5 verified solutions against ALL sample + hidden test cases (single API call per Submit!)
  const usageBefore = await getUsageCount();
  for (const pub of SQL_PRACTICE_PROBLEMS) {
    const spec = SQL_PRACTICE_SERVER_SPECS[pub.slug];
    assert(Boolean(spec), `Missing server spec for ${pub.slug}`);
    const u0 = await getUsageCount();
    const res = await evaluateSqlSuite({
      ddl: spec.ddl,
      testCases: spec.testCases,
      ordered: spec.ordered,
      rawSql: spec.verifiedSolution,
      revealSampleData: true,
    });
    const u1 = await getUsageCount();
    const delta = u1 - u0;
    assert(delta === 1, `${pub.slug} consumed ${delta} API credits (expected 1!)`);
    assert(res.apiCallsMade === 1, `${pub.slug} apiCallsMade=${res.apiCallsMade}`);
    assert(
      res.overallStatus === "ACCEPTED" && res.passedTests === res.totalTests,
      `${pub.slug} verified solution failed: ${res.verdict} (${res.passedTests}/${res.totalTests}) ${res.errorOutput}`
    );
    pass(`Verified solution (1 credit): ${pub.slug}`, `${res.passedTests}/${res.totalTests} passed (${res.executionTime}s, credit delta=${delta})`);
  }
  const usageAfterAll5 = await getUsageCount();
  assert(usageAfterAll5 - usageBefore === 5, `Expected 5 total credits for 5 submits (20 test cases), got ${usageAfterAll5 - usageBefore}`);
  pass("Live OnlineCompiler credit verification", `5 full 4-test Submits (20 test cases) = ${usageAfterAll5 - usageBefore} credits (was 20 credits — 75% saved!)`);

  // 3b) Cross-test DB isolation proof (table created in seed 0 MUST NOT exist in seed 1!)
  const isoRes = await runSqlBatchIsolated(
    "",
    [
      { label: "T0", isSample: false, seedSql: "CREATE TABLE leak_probe (v INT); INSERT INTO leak_probe VALUES (999);", expectedColumns: ["v"], expectedRows: [[999]] },
      { label: "T1", isSample: false, seedSql: "CREATE TABLE other_tbl (w INT); INSERT INTO other_tbl VALUES (1);", expectedColumns: ["v"], expectedRows: [] },
    ],
    "SELECT v FROM leak_probe"
  );
  assert(!isoRes.ok && isoRes.status === "SYNTAX_ERROR" && /no such table:\s*leak_probe/i.test(isoRes.error || ""), `Expected no such table in isolated T1, got ${JSON.stringify(isoRes)}`);
  pass("Cross-test DB isolation", "`.open :memory:` wiped leak_probe cleanly between T0 and T1");

  // 3c) Real SQLite syntax error inside single batch (MUST NOT false-pass empty hidden test!)
  const realSyntax = await evaluateSqlSuite({
    ddl: SQL_PRACTICE_SERVER_SPECS["duplicate-email-finder"].ddl,
    testCases: SQL_PRACTICE_SERVER_SPECS["duplicate-email-finder"].testCases,
    ordered: false,
    rawSql: "SELECT nonexistent_col FROM users",
    revealSampleData: true,
  });
  assert(realSyntax.overallStatus === "COMPILATION_ERROR" && realSyntax.passedTests === 0, `Expected COMPILATION_ERROR on bad column, got ${JSON.stringify(realSyntax)}`);
  pass("Batched SQLite syntax/column error caught", `${realSyntax.verdict}: ${realSyntax.errorOutput}`);

  // 4) Alternative valid SQL solutions
  const alts = [
    {
      slug: "employees-with-salaries",
      name: "Explicit INNER JOIN",
      sql: `SELECT s.staff_id, s.full_name, p.monthly_pay FROM staff s INNER JOIN pay_records p ON s.staff_id = p.staff_id;`,
    },
    {
      slug: "highest-grade-per-student",
      name: "GROUP BY + MIN(course_id) alternative",
      sql: `SELECT student_id, MIN(course_id) AS course_id, score FROM course_scores WHERE (student_id, score) IN (SELECT student_id, MAX(score) FROM course_scores GROUP BY student_id) GROUP BY student_id, score ORDER BY student_id ASC;`,
    },
    {
      slug: "large-countries",
      name: "UNION alternative",
      sql: `SELECT name, population, area_km2 FROM nations WHERE area_km2 >= 3000000 UNION SELECT name, population, area_km2 FROM nations WHERE population >= 25000000;`,
    },
  ];
  for (const alt of alts) {
    const spec = SQL_PRACTICE_SERVER_SPECS[alt.slug];
    const res = await evaluateSqlSuite({
      ddl: spec.ddl,
      testCases: spec.testCases,
      ordered: spec.ordered,
      rawSql: alt.sql,
      revealSampleData: false,
    });
    assert(res.overallStatus === "ACCEPTED", `Alt solution ${alt.name} failed: ${res.verdict} ${res.errorOutput}`);
    pass(`Alternative valid SQL: ${alt.slug}`, `${alt.name} (${res.passedTests}/${res.totalTests})`);
  }

  // 5) Incorrect query check + syntax error check
  const wrongRes = await evaluateSqlSuite({
    ddl: SQL_PRACTICE_SERVER_SPECS["employees-with-salaries"].ddl,
    testCases: SQL_PRACTICE_SERVER_SPECS["employees-with-salaries"].testCases,
    ordered: false,
    rawSql: `SELECT s.staff_id, s.full_name, p.monthly_pay FROM staff s LEFT JOIN pay_records p ON s.staff_id = p.staff_id;`,
    revealSampleData: false,
  });
  assert(wrongRes.overallStatus === "WRONG_ANSWER", `Expected WRONG_ANSWER for LEFT JOIN, got ${wrongRes.overallStatus}`);
  pass("Incorrect query detection", `LEFT JOIN -> ${wrongRes.verdict} (${wrongRes.passedTests}/${wrongRes.totalTests})`);

  const lagWrong = await evaluateSqlSuite({
    ddl: SQL_PRACTICE_SERVER_SPECS["days-warmer-than-yesterday"].ddl,
    testCases: SQL_PRACTICE_SERVER_SPECS["days-warmer-than-yesterday"].testCases,
    ordered: false,
    rawSql: `WITH x AS (SELECT id, temp_c, LAG(temp_c) OVER (ORDER BY record_date) AS prev_t FROM daily_temp) SELECT id FROM x WHERE temp_c > prev_t;`,
    revealSampleData: false,
  });
  assert(lagWrong.overallStatus === "WRONG_ANSWER", `Expected WRONG_ANSWER for naive LAG(), got ${lagWrong.overallStatus}`);
  pass("Missing-date trap caught", `Naive LAG() -> ${lagWrong.verdict} (${lagWrong.passedTests}/${lagWrong.totalTests})`);

  const syntaxRes = await evaluateSqlSuite({
    ddl: SQL_PRACTICE_SERVER_SPECS["duplicate-email-finder"].ddl,
    testCases: SQL_PRACTICE_SERVER_SPECS["duplicate-email-finder"].testCases.filter((t) => t.isSample),
    ordered: false,
    rawSql: `SELEC email FORM users;`,
    revealSampleData: true,
  });
  assert(syntaxRes.overallStatus === "COMPILATION_ERROR", `Expected COMPILATION_ERROR, got ${syntaxRes.overallStatus}`);
  pass("Invalid SQL syntax handling", `${syntaxRes.verdict}: ${syntaxRes.errorOutput}`);

  // 5b) API failure / missing-key graceful handling
  const savedKey = process.env.ONLINECOMPILER_API_KEY;
  process.env.ONLINECOMPILER_API_KEY = "";
  const failRes = await evaluateSqlSuite({
    ddl: SQL_PRACTICE_SERVER_SPECS["duplicate-email-finder"].ddl,
    testCases: SQL_PRACTICE_SERVER_SPECS["duplicate-email-finder"].testCases,
    ordered: false,
    rawSql: "SELECT email FROM users",
    revealSampleData: false,
  });
  process.env.ONLINECOMPILER_API_KEY = savedKey;
  assert(failRes.overallStatus === "SERVICE_UNAVAILABLE", `Expected SERVICE_UNAVAILABLE, got ${failRes.overallStatus}`);
  pass("API failure handling", `Missing key -> ${failRes.verdict} (0 credits)`);

  // 6) Verify Neon DB isolation (500 DSA problems untouched + SqlProgress CRUD works)
  const dsaCount = await prisma.problem.count({ where: { isPublished: true } });
  assert(dsaCount === 500, `Expected 500 DSA problems, got ${dsaCount}`);
  const sqlProgCount = await prisma.sqlProgress.count();
  pass("DSA problem count & isolation", `published DSA problems=${dsaCount}, sql_progress rows=${sqlProgCount}`);

  // Real DB persistence round-trip using first existing user (cleaned up immediately!)
  const anyUser = await prisma.user.findFirst({ select: { id: true } });
  if (anyUser) {
    const slug = "duplicate-email-finder";
    const existed = await prisma.sqlProgress.findUnique({ where: { userId_problemSlug: { userId: anyUser.id, problemSlug: slug } } });
    await prisma.sqlProgress.upsert({
      where: { userId_problemSlug: { userId: anyUser.id, problemSlug: slug } },
      update: { completedAt: new Date() },
      create: { userId: anyUser.id, problemSlug: slug, completedAt: new Date() },
    });
    const readBack = await prisma.sqlProgress.findUnique({ where: { userId_problemSlug: { userId: anyUser.id, problemSlug: slug } } });
    assert(Boolean(readBack), "SqlProgress readback failed");
    if (!existed) {
      await prisma.sqlProgress.delete({ where: { userId_problemSlug: { userId: anyUser.id, problemSlug: slug } } });
    }
    pass("SqlProgress Neon persistence", "upsert -> readback -> cleanup verified");
  }

  // Save persistent checkpoint
  const cpPath = path.resolve("scripts/data/sql_practice_checkpoint.json");
  fs.writeFileSync(
    cpPath,
    JSON.stringify(
      {
        phase: "FIRST_5_SQL_PROBLEMS_COMPLETE",
        problems: SQL_PRACTICE_PROBLEMS.map((p) => ({ order: p.order, slug: p.slug, title: p.title, difficulty: p.difficulty, topic: p.topic })),
        engine: "OnlineCompiler.io sqlite-3 (existing API key, zero extra cost)",
        dbTablesAdded: ["sql_progress", "sql_submissions"],
        dsaCountVerified: dsaCount,
        allTestsPassed: true,
        checksCount: report.checks.length,
        updatedAt: new Date().toISOString(),
        nextStep: "Await user approval before adding problems 6-91",
      },
      null,
      2
    ) + "\n"
  );
  console.log(`\nALL ${report.checks.length} CHECKS PASSED! Checkpoint saved: ${cpPath}`);
  await prisma.$disconnect();
}

main().catch(async (err) => {
  console.error("TEST SUITE FAILED:", err);
  await prisma.$disconnect();
  process.exit(1);
});
