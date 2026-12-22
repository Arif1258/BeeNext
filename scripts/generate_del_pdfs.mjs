import fs from "fs";
import path from "path";
import assert from "assert";
import { createDeloittePdf } from "./lib/deloitte16x9Renderer.mjs";
import { DEL_AN_DOCS } from "./data/del_an_docs.mjs";
import { DEL_OTHER_DOCS } from "./data/del_other_docs.mjs";

const ALL_DOCS = [...DEL_AN_DOCS, ...DEL_OTHER_DOCS];

const FORBIDDEN_SOLUTION_PATTERNS = [
  /\bAnswer\s*:/i,
  /\bAnswer\s+is\b/i,
  /\bAnswered\b/i,
  /\bCorrect\s+(?:Answer|Option)\s*:/i,
  /\bSolution\s*:/i,
  /\bApproach\s*:/i,
  /\bHint\s*:/i,
  /\bclass\s+Solution\b/,
  /\bdef\s+\w+\s*\(/,
  /\b#include\s*</,
  /\bcout\s*<</,
  /\bSELECT\s+[\w\*,\s]+\s+FROM\b/i,
  /\banswer\s*[-:=]/i,
];

const FORBIDDEN_DATE_PATTERNS = [
  /\b(19|20)\d{2}\b/,
  /\b(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\b/i,
  /\b\d{1,2}[/-]\d{1,2}(?:[/-]\d{2,4})?\b/,
];

function stripUrls(str) {
  return str.replace(/https?:\/\/\S+/g, "");
}

function collectStrings(obj, out = []) {
  if (typeof obj === "string") out.push(obj);
  else if (Array.isArray(obj)) obj.forEach((v) => collectStrings(v, out));
  else if (obj && typeof obj === "object") Object.values(obj).forEach((v) => collectStrings(v, out));
  return out;
}

function countBlocks(sections, isActualFilter) {
  return sections
    .filter((s) => Boolean(s.isActual) === isActualFilter)
    .flatMap((s) => s.blocks || [])
    .reduce((acc, b) => {
      if (b.type === "questions") return acc + b.items.length;
      if (["codingSpec", "sqlSpec", "frontendSpec", "pseudocodeSpec"].includes(b.type)) return acc + 1;
      return acc;
    }, 0);
}

function verifyCodingMath() {
  // AN 1: reverse "Deloitte USI"
  assert.strictEqual([..."Deloitte USI"].reverse().join(""), "ISU ettioleD");
  // AN 4: Fib(6) & swap(14,27)
  const fib = [0, 1]; while (fib.length < 6) fib.push(fib.at(-1) + fib.at(-2));
  assert.deepStrictEqual(fib, [0, 1, 1, 2, 3, 5]);
  // BTA 1: inverted full pyramid N=3
  const pyr = [3, 2, 1].map((i) => " ".repeat(3 - i) + "*".repeat(2 * i - 1)).join("\n");
  assert.strictEqual(pyr, "*****\n ***\n  *");
  // NLA 1: missing number in [4,1,5,2] (N=5)
  const miss = (5 * 6) / 2 - [4, 1, 5, 2].reduce((a, b) => a + b, 0);
  assert.strictEqual(miss, 3);
  // TA 2 timing inconsistency check: 25+35+35 === 95 !== 70
  assert.strictEqual(25 + 35 + 35, 95);
  // TA 1 section sum check: 13+12+10+30+25 === 90
  assert.strictEqual(13 + 12 + 10 + 30 + 25, 90);
  console.log("Math assertions passed: 6/6 sample & timing checks verified.");
}

async function main() {
  const rootDir = path.resolve(process.cwd(), "protected_notes");
  const delDir = path.resolve(rootDir, "deloitte");
  fs.mkdirSync(delDir, { recursive: true });

  assert.strictEqual(ALL_DOCS.length, 12, "Expected exactly 12 Deloitte PDFs");
  verifyCodingMath();

  // 1. Strict NO dates/months/years check
  let dateViolations = 0;
  for (const cfg of ALL_DOCS) {
    for (const raw of collectStrings(cfg)) {
      const cleaned = stripUrls(raw);
      for (const pat of FORBIDDEN_DATE_PATTERNS) {
        const m = cleaned.match(pat);
        if (m) {
          console.error(`[DATE/YEAR FAIL] ${cfg.filename}: matched "${m[0]}" in "${cleaned.slice(0, 140)}"`);
          dateViolations++;
        }
      }
    }
  }
  if (dateViolations > 0) process.exit(1);

  // 2. Strict anti-solution check
  let solViolations = 0;
  for (const cfg of ALL_DOCS) {
    for (const sec of cfg.sections) {
      for (const blk of sec.blocks || []) {
        if (!["questions", "codingSpec", "sqlSpec", "frontendSpec", "pseudocodeSpec"].includes(blk.type)) continue;
        for (const s of collectStrings(blk)) {
          for (const pat of FORBIDDEN_SOLUTION_PATTERNS) {
            if (pat.test(s)) {
              console.error(`[ANTI-SOLUTION FAIL] ${cfg.filename} / ${sec.id}: matched ${pat} in "${s.slice(0, 120)}"`);
              solViolations++;
            }
          }
        }
      }
    }
  }
  if (solViolations > 0) process.exit(1);

  // 3. Unique practice text Qs
  const seen = new Map();
  let dupes = 0;
  for (const cfg of ALL_DOCS) {
    for (const s of cfg.sections) {
      if (s.isActual) continue;
      for (const b of s.blocks || []) {
        if (b.type === "questions") {
          for (const q of b.items) {
            const k = q.text.trim().toLowerCase();
            if (seen.has(k)) {
              console.error(`[DUP PRACTICE Q] "${q.text}" in ${cfg.filename} & ${seen.get(k)}`);
              dupes++;
            } else {
              seen.set(k, cfg.filename);
            }
          }
        }
      }
    }
  }
  if (dupes > 0) process.exit(1);

  // 4. Generate all 12 PDFs
  const summary = [];
  for (const cfg of ALL_DOCS) {
    const { bytes, pageCount, pageRefs } = await createDeloittePdf(cfg);
    fs.writeFileSync(path.resolve(rootDir, cfg.filename), bytes);
    fs.writeFileSync(path.resolve(delDir, cfg.filename), bytes);
    const reportedQs = countBlocks(cfg.sections, true);
    const practiceQs = countBlocks(cfg.sections, false);
    summary.push({
      filename: cfg.filename,
      pages: pageCount,
      bytes: bytes.length,
      reportedQs,
      practiceQs,
      totalQs: reportedQs + practiceQs,
      tocRefs: pageRefs,
    });
    console.log(
      `[OK] ${cfg.filename} -> ${pageCount}p | ${(bytes.length / 1024).toFixed(1)} KB | reported=${reportedQs} | practice=${practiceQs} | total=${reportedQs + practiceQs}`
    );
  }
  console.log(`Checks: 0 dates/months/years | 0 solution leaks | ${seen.size} distinct practice Qs (0 duplicates).`);
  fs.writeFileSync("/tmp/del_summary.json", JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error("Failed generating Deloitte PDFs:", err);
  process.exit(1);
});
