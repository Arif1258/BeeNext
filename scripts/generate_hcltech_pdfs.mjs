import fs from "fs";
import path from "path";
import assert from "assert";
import { createHclTechPdf } from "./lib/hcltech16x9Renderer.mjs";
import { HCLTECH_GET_PART1_DOCS } from "./data/hcltech_get_part1_docs.mjs";
import { HCLTECH_GET_PART2_DOCS } from "./data/hcltech_get_part2_docs.mjs";
import { HCLTECH_SE_OFF_DOCS } from "./data/hcltech_se_off_docs.mjs";

const ALL_DOCS = [...HCLTECH_GET_PART1_DOCS, ...HCLTECH_GET_PART2_DOCS, ...HCLTECH_SE_OFF_DOCS];

const FORBIDDEN_SOLUTION_PATTERNS = [
  /\bAnswer\s*:/i,
  /\bAnswer\s+is\b/i,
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

function verifyCodingSpecMath() {
  // GET 3 Q1: prime or smallest divisor
  const smallestDiv = (n) => {
    for (let d = 2; d * d <= n; d++) if (n % d === 0) return d;
    return 1;
  };
  assert.strictEqual(smallestDiv(29), 1);
  assert.strictEqual(smallestDiv(49), 7);
  assert.strictEqual(smallestDiv(24), 2);

  // GET 3 Q2: equalize by multiplying by 2 or 3
  const strip23 = (x) => {
    while (x % 2 === 0) x /= 2;
    while (x % 3 === 0) x /= 3;
    return x;
  };
  assert.strictEqual(new Set([50, 75, 150].map(strip23)).size === 1, true);
  assert.strictEqual(new Set([10, 14, 20].map(strip23)).size === 1, false);

  // GET 6 P spec: reverse string
  assert.strictEqual([..."HCLTech GET"].reverse().join(""), "TEG hceTLCH");

  // SE 1 Q1: Armstrong number
  const isArm = (n) => {
    const s = String(n);
    const p = s.length;
    return [...s].reduce((a, ch) => a + Math.pow(Number(ch), p), 0) === n;
  };
  assert.strictEqual(isArm(153), true);
  assert.strictEqual(isArm(1634), true);
  assert.strictEqual(isArm(120), false);

  // SE 1 Q2: count divisible by K
  assert.strictEqual([3, 5, 9, 0, 7, -6].filter((v) => v % 3 === 0).length, 4);
  assert.strictEqual([2, 4, 6, 8].filter((v) => v % 5 === 0).length, 0);

  // Off-Campus Q1: word exist (4-dir no reuse)
  const wordExist = (board, word) => {
    const R = board.length, C = board[0].length;
    const vis = Array.from({ length: R }, () => Array(C).fill(false));
    const dfs = (r, c, i) => {
      if (i === word.length) return true;
      if (r < 0 || c < 0 || r >= R || c >= C || vis[r][c] || board[r][c] !== word[i]) return false;
      vis[r][c] = true;
      const ok = dfs(r + 1, c, i + 1) || dfs(r - 1, c, i + 1) || dfs(r, c + 1, i + 1) || dfs(r, c - 1, i + 1);
      vis[r][c] = false;
      return ok;
    };
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (dfs(r, c, 0)) return true;
    return false;
  };
  assert.strictEqual(wordExist(["ABCE", "SFCS", "ADEE"], "ABCCED"), true);
  assert.strictEqual(wordExist(["ABCE", "SFCS", "ADEE"], "ABCB"), false);

  // Off-Campus Q2: straight-line 8-dir search
  const gridSearch = (board, w) => {
    const R = board.length, C = board[0].length, out = [];
    const dirs = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      for (const [dr, dc] of dirs) {
        let ok = true;
        for (let k = 0; k < w.length; k++) {
          const nr = r + dr * k, nc = c + dc * k;
          if (nr < 0 || nc < 0 || nr >= R || nc >= C || board[nr][nc] !== w[k]) { ok = false; break; }
        }
        if (ok) { out.push(`(${r},${c})`); break; }
      }
    }
    return out;
  };
  assert.deepStrictEqual(gridSearch(["HCL", "ABT", "XYZ"], "HCL"), ["(0,0)"]);
  console.log("Math assertions passed: 14/14 sample cases verified.");
}

async function main() {
  const rootDir = path.resolve(process.cwd(), "protected_notes");
  const hclDir = path.resolve(rootDir, "hcltech");
  fs.mkdirSync(hclDir, { recursive: true });

  assert.strictEqual(ALL_DOCS.length, 10, "Expected exactly 10 HCLTech PDFs");
  verifyCodingSpecMath();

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
    const { bytes, pageCount, pageRefs } = await createHclTechPdf(cfg);
    fs.writeFileSync(path.resolve(rootDir, cfg.filename), bytes);
    fs.writeFileSync(path.resolve(hclDir, cfg.filename), bytes);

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
  fs.writeFileSync("/tmp/hcltech_summary.json", JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error("Failed generating HCLTech PDFs:", err);
  process.exit(1);
});
