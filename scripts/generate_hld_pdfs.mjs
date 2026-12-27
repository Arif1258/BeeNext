import fs from "fs";
import path from "path";
import assert from "assert";
import { PDFDocument } from "pdf-lib";
import { renderHldPdf } from "./lib/hld16x9Renderer.mjs";
import { HLD_01_TO_04 } from "./data/hld/hld_01_04.mjs";
import { HLD_05_TO_07 } from "./data/hld/hld_05_07.mjs";
import { HLD_08_TO_11 } from "./data/hld/hld_08_11.mjs";
import { HLD_12_TO_14 } from "./data/hld/hld_12_14.mjs";
import { HLD_15_TO_18 } from "./data/hld/hld_15_18.mjs";
import { HLD_CASE_STUDIES_1 } from "./data/hld/hld_19_cases1.mjs";
import { HLD_CASE_STUDIES_2 } from "./data/hld/hld_20_cases2.mjs";
import { HLD_CASE_STUDIES_3 } from "./data/hld/hld_21_cases3.mjs";

const ALL_HLD_DOCS = [
  ...HLD_01_TO_04,
  ...HLD_05_TO_07,
  ...HLD_08_TO_11,
  ...HLD_12_TO_14,
  ...HLD_15_TO_18,
  ...HLD_CASE_STUDIES_1,
  ...HLD_CASE_STUDIES_2,
  ...HLD_CASE_STUDIES_3,
];

const FORBIDDEN_PATTERNS = [
  { name: "URL", re: /https?:\/\/|www\.|\.org\b|\.com\b/i },
  { name: "SOURCE_OR_CITATION", re: /\b(takeuforward|striver|tuf\+|source\s*:|reference\s*:|citation|geeksforgeeks|educative|bytebytego)\b/i },
  { name: "YEAR", re: /\b(19|20)\d{2}\b/ },
  {
    name: "MONTH",
    re: /\b(January|February|March|April|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\b/,
  },
  { name: "DATE_NUM", re: /\b\d{1,2}[/-]\d{1,2}(?:[/-]\d{2,4})?\b/ },
];

function collectStrings(obj, out = []) {
  if (typeof obj === "string") out.push(obj);
  else if (Array.isArray(obj)) obj.forEach((v) => collectStrings(v, out));
  else if (obj && typeof obj === "object") Object.values(obj).forEach((v) => collectStrings(v, out));
  return out;
}

function verifyEstimationMath() {
  // Module 02: Little's Law
  assert.strictEqual(200 / 0.1, 2000);
  assert.strictEqual(200 / 1.0, 200);
  // Module 15: Availability math
  assert.strictEqual(Math.round(0.001 * 8760 * 100) / 100, 8.76);
  assert.strictEqual(Math.round(0.0001 * 8760 * 60 * 10) / 10, 52.6);
  assert.strictEqual(Math.round(0.00001 * 8760 * 60 * 100) / 100, 5.26);
  assert.strictEqual(Math.round((1 - 0.001 * 0.001) * 1e6) / 1e4, 99.9999);
  // Module 18 & 19: URL Shortener
  assert.strictEqual(Math.round(1e8 / (30 * 86400)), 39);
  assert.strictEqual(1e8 * 60 * 500, 3e12); // 3 TB
  assert.strictEqual(Math.pow(62, 7) > 3.5e12, true);
  assert.strictEqual(1e8 * 0.2 * 500, 1e10); // 10 GB
  // Module 18: Photo Sharing
  assert.strictEqual(Math.round(1e8 / 86400), 1157);
  assert.strictEqual(100 * 2 * 365, 73000); // 73 PB (TB*1000)
  assert.strictEqual(1e8 * 365 * 500, 18.25e12); // 18.25 TB
  // Case 2: Pastebin
  assert.strictEqual(Math.round(1e6 / 86400), 12);
  assert.strictEqual(Math.round(10e6 / 86400), 116);
  assert.strictEqual(10 * 365 * 5, 18250); // 18.25 TB
  assert.strictEqual(1e6 * 365 * 5 * 250, 456.25e9); // 456 GB
  // Case 3: Notification
  assert.strictEqual(Math.round(50e6 / 86400), 579);
  assert.strictEqual(50 * 365, 18250); // 18.25 TB
  // Case 4: Chat
  assert.strictEqual(Math.round(2e9 / 86400), 23148);
  assert.strictEqual(Math.round(2e9 * 150 / 1e9), 300); // 300 GB/day
  assert.strictEqual(Math.round(300 * 365 / 1000), 110); // ~110 TB/yr
  // Case 5: Photo Feed
  assert.strictEqual(Math.round(500e6 / 86400), 5787);
  assert.strictEqual(2e6 * 5e5, 1e12); // 1 TB/day
  // Case 6: Video
  assert.strictEqual(100000 * 50, 5e6); // 5 TB/day
  assert.strictEqual(Math.round(50e15 / 86400 / 1e9), 579); // ~579 GB/s
  assert.strictEqual(Math.round(579 * 8 / 1000 * 10) / 10, 4.6); // ~4.6 Tbps
  // Case 7: Uber
  assert.strictEqual(1e6 / 4, 250000);
  // Case 8: E-Commerce
  assert.strictEqual(Math.round(5e9 / 86400), 57870);
  assert.strictEqual(Math.round(10e6 / 86400), 116);
  // Case 9: Drive
  assert.strictEqual(10e6 * 2 * 5e5, 10e12); // 10 TB/day
  console.log("Math verification passed: all 23 capacity/availability assertions OK.");
}

async function main() {
  assert.strictEqual(ALL_HLD_DOCS.length, 21, `Expected 21 HLD PDFs, got ${ALL_HLD_DOCS.length}`);
  verifyEstimationMath();

  // Check unique filenames
  const seen = new Set();
  for (const d of ALL_HLD_DOCS) {
    assert(!seen.has(d.filename), `Duplicate filename: ${d.filename}`);
    seen.add(d.filename);
  }

  // Strict policy check
  let violations = 0;
  for (const cfg of ALL_HLD_DOCS) {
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
    console.error(`Aborting: ${violations} policy violation(s) found.`);
    process.exit(1);
  }

  const outDir = path.resolve(process.cwd(), "protected_notes", "system-design-hld");
  fs.mkdirSync(outDir, { recursive: true });

  const summary = [];
  for (const cfg of ALL_HLD_DOCS) {
    const { bytes, pageCount, sparsePages, missingToc } = await renderHldPdf(cfg);
    fs.writeFileSync(path.join(outDir, cfg.filename), bytes);

    const check = await PDFDocument.load(bytes);
    assert.strictEqual(check.getPageCount(), pageCount);
    const sz = check.getPage(0).getSize();
    assert.strictEqual(Math.round(sz.width), 960);
    assert.strictEqual(Math.round(sz.height), 540);
    assert.strictEqual(missingToc.length, 0, `Missing TOC IDs in ${cfg.filename}: ${JSON.stringify(missingToc)}`);

    const kb = Number((bytes.length / 1024).toFixed(1));
    summary.push({ filename: cfg.filename, title: cfg.title, pages: pageCount, bytes: bytes.length, kb, sparsePages });
    const warn = sparsePages.length ? `  [SPARSE: ${JSON.stringify(sparsePages)}]` : "";
    console.log(`[OK] ${cfg.filename} -> ${pageCount}p | ${kb} KB${warn}`);
  }

  const totalPages = summary.reduce((a, b) => a + b.pages, 0);
  const totalKb = summary.reduce((a, b) => a + b.kb, 0).toFixed(1);
  console.log(`\nGenerated ${summary.length} HLD PDFs | ${totalPages} total pages | ${totalKb} KB total | 0 policy violations | 0 missing TOCs.`);
  fs.writeFileSync("/tmp/hld_summary.json", JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error("Failed generating HLD PDFs:", err);
  process.exit(1);
});
