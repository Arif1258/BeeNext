import fs from "fs";
import path from "path";
import assert from "assert";
import { PDFDocument } from "pdf-lib";
import { renderLldPdf } from "./lib/lld16x9Renderer.mjs";
import { LLD_FOUNDATIONS_DOCS } from "./data/lld/part1_foundations.mjs";
import { LLD_PATTERNS_A_DOCS } from "./data/lld/part2_patterns_a.mjs";
import { LLD_PATTERNS_B_DOCS } from "./data/lld/part3_patterns_b.mjs";
import { LLD_ENGINEERING_DOCS } from "./data/lld/part4_engineering.mjs";
import { LLD_CASE_STUDIES_DOCS } from "./data/lld/part5_case_studies.mjs";

const ALL_LLD_DOCS = [
  ...LLD_FOUNDATIONS_DOCS,
  ...LLD_PATTERNS_A_DOCS,
  ...LLD_PATTERNS_B_DOCS,
  ...LLD_ENGINEERING_DOCS,
  ...LLD_CASE_STUDIES_DOCS,
];

// Strictly enforce: NO URLs, citations, references, source branding, dates, months, or 4-digit years
const FORBIDDEN_PATTERNS = [
  { name: "URL", re: /https?:\/\/|www\.|\.org\b|\.com\b/i },
  { name: "BRAND_OR_SOURCE", re: /\b(takeuforward|striver|tuf\+|source\s*:|reference\s*:|citation)\b/i },
  { name: "YEAR", re: /\b(19|20)\d{2}\b/ },
  {
    name: "MONTH",
    re: /\b(January|February|March|April|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\b/,
  },
  { name: "DATE_NUM", re: /\b\d{1,2}[/-]\d{1,2}(?:[/-]\d{2,4})?\b/ },
];

// Allow harmless placeholder email inside Java code example (e.g. "asha@example.org")? No — prompt says NO URLs/.org — let's use .test or clean placeholder!
function collectStrings(obj, out = []) {
  if (typeof obj === "string") out.push(obj);
  else if (Array.isArray(obj)) obj.forEach((v) => collectStrings(v, out));
  else if (obj && typeof obj === "object") Object.values(obj).forEach((v) => collectStrings(v, out));
  return out;
}

async function main() {
  assert.strictEqual(ALL_LLD_DOCS.length, 12, `Expected 12 LLD PDFs, found ${ALL_LLD_DOCS.length}`);

  // 1. Validate uniqueness of filenames
  const seenFiles = new Set();
  for (const cfg of ALL_LLD_DOCS) {
    assert(!seenFiles.has(cfg.filename), `Duplicate filename: ${cfg.filename}`);
    seenFiles.add(cfg.filename);
  }

  // 2. Validate forbidden references / URLs / dates / months / years across every single string
  let violations = 0;
  for (const cfg of ALL_LLD_DOCS) {
    for (const s of collectStrings(cfg)) {
      for (const { name, re } of FORBIDDEN_PATTERNS) {
        const m = s.match(re);
        if (m) {
          console.error(`[POLICY FAIL:${name}] ${cfg.filename}: "${m[0]}" in "${s.slice(0, 120).replace(/\n/g, " ")}"`);
          violations++;
        }
      }
    }
  }
  if (violations > 0) {
    console.error(`Aborting: ${violations} forbidden content match(es) detected.`);
    process.exit(1);
  }

  // 3. Render all 12 PDFs into protected_notes/system-design-lld/
  const outDir = path.resolve(process.cwd(), "protected_notes", "system-design-lld");
  fs.mkdirSync(outDir, { recursive: true });

  const summary = [];
  for (const cfg of ALL_LLD_DOCS) {
    const { bytes, pageCount, sparsePages, sectionPages } = await renderLldPdf(cfg);
    const outPath = path.join(outDir, cfg.filename);
    fs.writeFileSync(outPath, bytes);

    // Re-read PDF with pdf-lib to confirm valid bytes, exact 16:9 size & non-zero pages
    const checkDoc = await PDFDocument.load(bytes);
    const pCount = checkDoc.getPageCount();
    const p0 = checkDoc.getPage(0).getSize();
    assert.strictEqual(pCount, pageCount, `Page count mismatch for ${cfg.filename}`);
    assert.strictEqual(Math.round(p0.width), 960, `Expected 960w for ${cfg.filename}`);
    assert.strictEqual(Math.round(p0.height), 540, `Expected 540h for ${cfg.filename}`);

    summary.push({
      filename: cfg.filename,
      title: cfg.title,
      pages: pCount,
      bytes: bytes.length,
      kb: Number((bytes.length / 1024).toFixed(1)),
      sparsePages,
      sectionPages,
    });

    const warn = sparsePages.length ? `  [SPARSE: ${JSON.stringify(sparsePages)}]` : "";
    console.log(`[OK] ${cfg.filename} -> ${pCount}p | ${(bytes.length / 1024).toFixed(1)} KB${warn}`);
  }

  const totalPages = summary.reduce((a, b) => a + b.pages, 0);
  const totalKb = summary.reduce((a, b) => a + b.kb, 0).toFixed(1);
  console.log(`\nGenerated ${summary.length} LLD PDFs | ${totalPages} total pages | ${totalKb} KB total | 0 policy violations.`);
  fs.writeFileSync("/tmp/lld_summary.json", JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error("Failed generating LLD PDFs:", err);
  process.exit(1);
});
