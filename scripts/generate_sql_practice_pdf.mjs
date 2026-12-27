import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { renderSqlPracticePdf } from "./lib/sqlPracticeRenderer.mjs";

const ROOT = "/Users/skarifahmed/Documents/Files/codes/beenext";
const DATA_DIR = path.join(ROOT, "scripts/data/sql-practice");
const OUT_DIR = path.join(ROOT, "protected_notes/sql-practice");
const OUT_FILE = path.join(OUT_DIR, "SQL_Practice_Questions_with_Answers.pdf");

const files = fs.readdirSync(DATA_DIR).filter((f) => f.endsWith(".mjs")).sort();
let questions = [];
for (const f of files) {
  const mod = await import(pathToFileURL(path.join(DATA_DIR, f)).href);
  const arr = mod.default || [];
  questions.push(...arr);
}
questions.sort((a, b) => a.num - b.num);

if (questions.length !== 91) {
  throw new Error(`Expected 91 questions, found ${questions.length}`);
}
for (let i = 0; i < 91; i++) {
  if (questions[i].num !== i + 1) throw new Error(`Sequence gap at index ${i}: got #${questions[i].num}`);
}

// Strict policy scan (no Striver, TakeUForward, URLs, promo, dates metadata)
const FORBIDDEN = [
  /\bstriver\b/i,
  /\btake\s*u\s*forward\b|\btuf\b/i,
  /https?:\/\/|www\./i,
  /\b(leetcode|geeksforgeeks|hackerrank|neetcode|stratascatch)\b/i,
  /\b(subscribe|discount|promo|beenext plus|membership)\b/i,
];
let violations = 0;
for (const q of questions) {
  const blob = [q.title, q.question, q.sql, q.explanation, q.schema || ""].join("\n");
  for (const re of FORBIDDEN) {
    if (re.test(blob)) {
      console.error(`[POLICY FAIL] Q${q.num}: matched ${re}`);
      violations++;
    }
  }
}
if (violations > 0) process.exit(1);

// Export JSON bundle for Python SQLite verification
fs.writeFileSync("/tmp/sql91_bundle.json", JSON.stringify(questions, null, 2));

const { bytes, pageCount, overflows } = await renderSqlPracticePdf(questions);
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, bytes);

console.log(`Generated ${OUT_FILE}`);
console.log(`Questions: ${questions.length} | Pages: ${pageCount} | Size: ${(bytes.length / 1024).toFixed(1)} KB | Overflows: ${overflows.length} | PolicyViolations: ${violations}`);
if (overflows.length > 0) {
  console.error("OVERFLOWS:", overflows);
  process.exit(1);
}
