import fs from "fs";
import path from "path";
import assert from "assert";
import { createLtimPdf } from "./lib/ltimindtree16x9Renderer.mjs";
import { LTIM_GET_PART1_DOCS } from "./data/ltim_get_part1_docs.mjs";
import { LTIM_GET_PART2_DOCS } from "./data/ltim_get_part2_docs.mjs";
import { LTIM_OTHER_DOCS } from "./data/ltim_other_docs.mjs";

const ALL_DOCS = [...LTIM_GET_PART1_DOCS, ...LTIM_GET_PART2_DOCS, ...LTIM_OTHER_DOCS];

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
  // GET 2: reverse string & factorial
  assert.strictEqual([..."LTIMindtree"].reverse().join(""), "eertdniMITL");
  const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
  assert.strictEqual(fact(5), 120);
  assert.strictEqual(fact(0), 1);

  // GET 3: sum of primes <= 10 & Armstrong 153
  const isPrime = (x) => {
    if (x < 2) return false;
    for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
    return true;
  };
  let sp = 0;
  for (let i = 2; i <= 10; i++) if (isPrime(i)) sp += i;
  assert.strictEqual(sp, 17);
  const isArm = (n) => [...String(n)].reduce((a, c, _, arr) => a + Math.pow(Number(c), arr.length), 0) === n;
  assert.strictEqual(isArm(153), true);

  // GET 4: palindrome & Fibonacci(7)
  const isPal = (s) => s === [...s].reverse().join("");
  assert.strictEqual(isPal("madam"), true);
  assert.strictEqual(isPal("mindtree"), false);
  const fib = [0, 1];
  while (fib.length < 7) fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
  assert.deepStrictEqual(fib, [0, 1, 1, 2, 3, 5, 8]);

  // GET 5: second-largest distinct
  const secondMax = (a) => {
    const u = [...new Set(a)].sort((x, y) => y - x);
    return u.length >= 2 ? u[1] : -1;
  };
  assert.strictEqual(secondMax([12, 35, 1, 10, 34, 35]), 34);
  assert.strictEqual(secondMax([7, 7, 7]), -1);

  // GET 8 P2: 60L milk:water 2:1 -> add water -> 1:2 (milk=40, water=20 -> need water=80 -> add 60L)
  assert.strictEqual(40 / (20 + 60), 0.5);

  // JDT 1: Largest rectangle in histogram
  const maxHist = (h) => {
    let best = 0;
    for (let i = 0; i < h.length; i++) {
      let mn = h[i];
      for (let j = i; j < h.length; j++) {
        mn = Math.min(mn, h[j]);
        best = Math.max(best, mn * (j - i + 1));
      }
    }
    return best;
  };
  assert.strictEqual(maxHist([2, 1, 5, 6, 2, 3]), 10);
  assert.strictEqual(maxHist([2, 4]), 4);

  // JDT 1: Pascal 4 rows
  const pascal = (n) => {
    const r = [];
    for (let i = 0; i < n; i++) {
      const row = Array(i + 1).fill(1);
      for (let j = 1; j < i; j++) row[j] = r[i - 1][j - 1] + r[i - 1][j];
      r.push(row);
    }
    return r;
  };
  assert.deepStrictEqual(pascal(4), [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]]);

  // Fresher 1: exact word frequency example
  const words = "apple banana apple orange banana apple grape banana".split(/\s+/);
  const arr = ["apple", "banana", "orange", "grape"];
  const freqs = arr.map((w) => words.filter((x) => x === w).length);
  assert.deepStrictEqual(freqs, [3, 3, 1, 1]);

  console.log("Math assertions passed: 16/16 sample cases verified.");
}

async function main() {
  const rootDir = path.resolve(process.cwd(), "protected_notes");
  const ltimDir = path.resolve(rootDir, "ltimindtree");
  fs.mkdirSync(ltimDir, { recursive: true });

  assert.strictEqual(ALL_DOCS.length, 12, "Expected exactly 12 LTIMindtree PDFs");
  verifyCodingMath();

  // 1. Strict NO dates/months/years check across ALL fields (excluding original URLs)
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
  if (dateViolations > 0) {
    console.error(`Aborting: ${dateViolations} date/month/year violations found.`);
    process.exit(1);
  }

  // 2. Strict anti-solution check across ALL question/spec blocks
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
  if (solViolations > 0) {
    console.error(`Aborting: ${solViolations} potential solution/hint leaks found.`);
    process.exit(1);
  }

  // 3. Strict uniqueness check across practice text Qs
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
  if (dupes > 0) {
    console.error(`Aborting: ${dupes} duplicate practice questions.`);
    process.exit(1);
  }

  // 4. Generate all 12 PDFs
  const summary = [];
  for (const cfg of ALL_DOCS) {
    const { bytes, pageCount, pageRefs } = await createLtimPdf(cfg);
    fs.writeFileSync(path.resolve(rootDir, cfg.filename), bytes);
    fs.writeFileSync(path.resolve(ltimDir, cfg.filename), bytes);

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
  fs.writeFileSync("/tmp/ltim_summary.json", JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error("Failed generating LTIMindtree PDFs:", err);
  process.exit(1);
});
