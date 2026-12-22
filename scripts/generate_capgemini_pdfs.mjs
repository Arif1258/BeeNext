import fs from "fs";
import path from "path";
import { createCapgeminiPdf } from "./lib/capgemini16x9Renderer.mjs";
import { CAPGEMINI_EXCELLER_DOCS } from "./data/capgemini_exceller_docs.mjs";
import { CAPGEMINI_SE_DOCS } from "./data/capgemini_se_docs.mjs";

const ALL_DOCS = [...CAPGEMINI_EXCELLER_DOCS, ...CAPGEMINI_SE_DOCS];

const FORBIDDEN_SOLUTION_PATTERNS = [
  /\bAnswer\s*:/i,
  /\bCorrect\s+(?:Answer|Option)\s*:/i,
  /\bSolution\s*:/i,
  /\bApproach\s*:/i,
  /\bHint\s*:/i,
  /\bclass\s+Solution\b/,
  /\bdef\s+\w+\s*\(/,
  /\bSELECT\s+[\w\*,\s]+\s+FROM\b/i,
  /\bdocument\.querySelector\b/i,
  /\baddEventListener\s*\(/i,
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

async function main() {
  const rootDir = path.resolve(process.cwd(), "protected_notes");
  const capDir = path.resolve(rootDir, "capgemini");
  fs.mkdirSync(capDir, { recursive: true });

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
    const { bytes, pageCount, pageRefs } = await createCapgeminiPdf(cfg);
    fs.writeFileSync(path.resolve(rootDir, cfg.filename), bytes);
    fs.writeFileSync(path.resolve(capDir, cfg.filename), bytes);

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
  fs.writeFileSync("/tmp/capgemini_summary.json", JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error("Failed generating Capgemini PDFs:", err);
  process.exit(1);
});
