import fs from "fs";
import path from "path";
import { createAccenturePdf } from "./lib/accenture16x9Renderer.mjs";
import { ASE_DOCS_1_TO_5 } from "./data/accenture_ase_1_to_5.mjs";
import { AASE_DOCS_1_TO_5 } from "./data/accenture_aase_1_to_5.mjs";

const ALL_DOCS = [...ASE_DOCS_1_TO_5, ...AASE_DOCS_1_TO_5];

const FORBIDDEN_SOLUTION_PATTERNS = [
  /\bAnswer\s*:/i,
  /\bSolution\s*:/i,
  /\bApproach\s*:/i,
  /\bHint\s*:/i,
  /\bclass\s+Solution\b/,
  /\bdef\s+\w+\s*\(/,
  /\bSELECT\s+[\w\*,\s]+\s+FROM\b/i,
  /\bdocument\.querySelector\b/i,
  /\baddEventListener\s*\(/i,
];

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
      if (b.type === "codingSpec" || b.type === "sqlSpec" || b.type === "frontendSpec") return acc + 1;
      return acc;
    }, 0);
}

async function main() {
  const rootDir = path.resolve(process.cwd(), "protected_notes");
  const accDir = path.resolve(rootDir, "accenture");
  fs.mkdirSync(accDir, { recursive: true });

  // Strict anti-solution check across all question/spec blocks
  let solViolations = 0;
  for (const cfg of ALL_DOCS) {
    for (const sec of cfg.sections) {
      for (const blk of sec.blocks || []) {
        if (!["questions", "codingSpec", "sqlSpec", "frontendSpec"].includes(blk.type)) continue;
        const strs = collectStrings(blk);
        for (const s of strs) {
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

  // Strict uniqueness check across all practice text questions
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

  const summary = [];
  for (const cfg of ALL_DOCS) {
    const { bytes, pageCount, pageRefs } = await createAccenturePdf(cfg);
    fs.writeFileSync(path.resolve(rootDir, cfg.filename), bytes);
    fs.writeFileSync(path.resolve(accDir, cfg.filename), bytes);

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

  console.log(`Uniqueness: ${seen.size} distinct practice text Qs, ${dupes} duplicates. Anti-solution: 0 leaks.`);
  fs.writeFileSync("/tmp/accenture_summary.json", JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error("Failed generating Accenture PDFs:", err);
  process.exit(1);
});
