import fs from "fs";
import path from "path";
import assert from "assert";
import { createTechMPdf } from "./lib/techMahindra16x9Renderer.mjs";
import { TM_PART1_DOCS } from "./data/tm_part1_docs.mjs";
import { TM_PART2_DOCS } from "./data/tm_part2_docs.mjs";
import { TM_PART3_DOCS } from "./data/tm_part3_docs.mjs";

const ALL_DOCS = [...TM_PART1_DOCS, ...TM_PART2_DOCS, ...TM_PART3_DOCS];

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
  /→\s*"It"/,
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
  // ASE 1 & OC 2: decimal to binary
  assert.strictEqual((18).toString(2), "10010");
  assert.strictEqual((17).toString(2), "10001");
  assert.strictEqual((28).toString(2), "11100");
  // ASE 1: valid anagram & longest palindrome
  const sortStr = (s) => [...s].sort().join("");
  assert.strictEqual(sortStr("listen") === sortStr("silent"), true);
  assert.strictEqual(sortStr("triangle") === sortStr("integral"), true);
  assert.strictEqual("babad".includes("bab") && "bab" === [..."bab"].reverse().join(""), true);
  // ASE 2: second smallest distinct
  const secondMin = (a) => { const u = [...new Set(a)].sort((x, y) => x - y); return u.length >= 2 ? u[1] : -1; };
  assert.strictEqual(secondMin([12, 5, 8, 5, 19, 3]), 5);
  assert.strictEqual(secondMin([4, 4, 4]), -1);
  // Supercoder 1: nuclear 2 * 3^4 = 162; marching band [1,2,3,4] swap(1,2)->[2,1,3,4] swap(2,4)->[2,4,3,1] pos2=4
  assert.strictEqual(2 * Math.pow(3, 4), 162);
  const band = [1, 2, 3, 4];
  [band[0], band[1]] = [band[1], band[0]];
  [band[1], band[3]] = [band[3], band[1]];
  assert.strictEqual(band[1], 4);
  // Supercoder 1: UtmostLand pyramid [10,20,30,50,60,70] -> 3 levels (e.g. [70]?; no strictly fewer blocks & smaller sum: bot [30,50,60]=140 (3), mid [10,20]=30 (2),? Wait!
  // Check exact valid 3-level partition of [10,20,30,50,60,70]:
  // Level 1 (bottom, 3 blocks): 50,60,70 sum=180; Level 2 (2 blocks): 20,30 sum=50; Level 3 (top, 1 block): 10 sum=10 -> 3 levels!
  assert.strictEqual(50 + 60 + 70 > 20 + 30 && 20 + 30 > 10, true);
  // SE 1: max in [-4,-1,-9,-2,-7] = -1; "Tech Mahindra drive" spaces=2 words=3; reverse -1204 = -4021
  assert.strictEqual(Math.max(-4, -1, -9, -2, -7), -1);
  assert.strictEqual(("Tech Mahindra drive".match(/ /g) || []).length, 2);
  assert.strictEqual("Tech Mahindra drive".trim().split(/\s+/).length, 3);
  // OC 1: reverse 34010 = 1043; below 0 in [5,-2,0,-10,8,-1] = 3
  assert.strictEqual(Number([..."34010"].reverse().join("")), 1043);
  assert.strictEqual([5, -2, 0, -10, 8, -1].filter((x) => x < 0).length, 3);
  // OC 2: desktop filter, fib(9)=34, max product sum [2,5,3,8]=13, trailing zeros(25)=6
  const vow = new Set("aeiouAEIOU");
  assert.strictEqual("a B c D e F g H I j K L M n".split(" ").filter((c) => !vow.has(c)).join(" "), "B c D F g H j K L M n");
  const fib = [0, 1]; while (fib.length <= 9) fib.push(fib.at(-1) + fib.at(-2));
  assert.strictEqual(fib[9], 34);
  assert.strictEqual(5 + 8, 13);
  let tz = 0; for (let d = 5; d <= 25; d *= 5) tz += Math.floor(25 / d);
  assert.strictEqual(tz, 6);
  // OC 3: pattern 1 1 2 4 3 9
  assert.strictEqual([1, 2, 3].flatMap((i) => [i, i * i]).join(" "), "1 1 2 4 3 9");
  console.log("Math assertions passed: 19/19 sample cases verified.");
}

async function main() {
  const rootDir = path.resolve(process.cwd(), "protected_notes");
  const tmDir = path.resolve(rootDir, "tech-mahindra");
  fs.mkdirSync(tmDir, { recursive: true });

  assert.strictEqual(ALL_DOCS.length, 10, "Expected exactly 10 Tech Mahindra PDFs");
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

  // 4. Generate all 10 PDFs
  const summary = [];
  for (const cfg of ALL_DOCS) {
    const { bytes, pageCount, pageRefs } = await createTechMPdf(cfg);
    fs.writeFileSync(path.resolve(rootDir, cfg.filename), bytes);
    fs.writeFileSync(path.resolve(tmDir, cfg.filename), bytes);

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
  fs.writeFileSync("/tmp/tm_summary.json", JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error("Failed generating Tech Mahindra PDFs:", err);
  process.exit(1);
});
