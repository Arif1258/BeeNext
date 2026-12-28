/**
 * Unified, Resumable BeeNext PDF Reference Cleanup & R2 Sync Script
 * - Backs up every original PDF before modifying (never overwrites existing backups)
 * - Cleans 245 company PDFs via sanitized existing renderer templates (zero layout loss)
 * - Cleans 63 TCS NQT PDFs via safe in-place Flate stream patching
 * - Cleans IBM Experience 1 & Infosys Experience 21 via their patched generators
 * - Validates every modified PDF with pdf-lib + pdfjs-dist (0 removable leaks, >=1 non-empty page)
 * - Uploads ONLY modified PDFs to Cloudflare R2 under exact original keys + HeadObject check
 * - Persists resumable checkpoint in scripts/data/ref_audit/cleanup_checkpoint.json
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { PDFDocument, decodePDFRawStream, PDFName, PDFArray, PDFRawStream } from "pdf-lib";
import { S3Client, PutObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";

// Renderers (all now wired with sanitizePdfConfig + clean BeeNext footers)
import { createCompanyPdf } from "./lib/company16x9Renderer.mjs";
import { createAccenturePdf } from "./lib/accenture16x9Renderer.mjs";
import { createAmazonPdf } from "./lib/amazon16x9Renderer.mjs";
import { createCapgeminiPdf } from "./lib/capgemini16x9Renderer.mjs";
import { createCognizantPdf } from "./lib/cognizant16x9Renderer.mjs";
import { createDeloittePdf } from "./lib/deloitte16x9Renderer.mjs";
import { createHclTechPdf } from "./lib/hcltech16x9Renderer.mjs";
import { createJuspaySrePdf } from "./lib/juspay16x9Renderer.mjs";
import { createLtimPdf } from "./lib/ltimindtree16x9Renderer.mjs";
import { createTechMPdf } from "./lib/techMahindra16x9Renderer.mjs";
import { createWiproPdf } from "./lib/wipro16x9Renderer.mjs";
import { createZohoPdf } from "./lib/zoho16x9Renderer.mjs";

// Existing local data modules
import { GOOGLE_BATCH_1 } from "./data/google/google_batch1.mjs";
import { GOOGLE_BATCH_2 } from "./data/google/google_batch2.mjs";
import { MICROSOFT_DOCS } from "./data/microsoft/microsoft_docs.mjs";
import { ADOBE_DOCS } from "./data/adobe/adobe_docs.mjs";
import { FLIPKART_DOCS } from "./data/flipkart/flipkart_docs.mjs";
import { GS_DOCS } from "./data/goldman-sachs/gs_docs.mjs";
import { APPLE_DOCS } from "./data/apple/apple_docs.mjs";
import { SF_BATCH_1 } from "./data/salesforce/sf_batch1.mjs";
import { SF_BATCH_2 } from "./data/salesforce/sf_batch2.mjs";
import { ORACLE_DOCS } from "./data/oracle/oracle_docs.mjs";
import { CISCO_DOCS } from "./data/cisco/cisco_docs.mjs";
import { PHONEPE_DOCS } from "./data/phonepe/phonepe_docs.mjs";
import { LINKEDIN_DOCS } from "./data/linkedin/linkedin_docs.mjs";
import { SERVICENOW_DOCS } from "./data/servicenow/servicenow_docs.mjs";
import { UBER_DOCS } from "./data/uber/uber_docs.mjs";
import { ZOMATO_DOCS } from "./data/zomato/zomato_docs.mjs";
import { NVIDIA_DOCS } from "./data/nvidia/nvidia_docs.mjs";
import { ATLASSIAN_DOCS } from "./data/atlassian/atlassian_docs.mjs";
import { JPMORGAN_CHASE_DOCS } from "./data/jpmorgan-chase/jpmorgan_chase_docs.mjs";
import { META_DOCS } from "./data/meta/meta_docs.mjs";
import { SAMSUNG_DOCS } from "./data/samsung/samsung_docs.mjs";

import { ASE_DOCS_1_TO_5 } from "./data/accenture_ase_1_to_5.mjs";
import { AASE_DOCS_1_TO_5 } from "./data/accenture_aase_1_to_5.mjs";
import { AMAZON_INT_A_DOCS } from "./data/amazon_int_a_docs.mjs";
import { AMAZON_INT_B_DOCS } from "./data/amazon_int_b_docs.mjs";
import { AMAZON_SDE_DOCS } from "./data/amazon_sde_docs.mjs";
import { CAPGEMINI_EXCELLER_DOCS } from "./data/capgemini_exceller_docs.mjs";
import { CAPGEMINI_SE_DOCS } from "./data/capgemini_se_docs.mjs";
import { COGNIZANT_DOCS_1_TO_4 } from "./data/cognizant_docs_1_to_4.mjs";
import { COGNIZANT_DOCS_5_TO_8 } from "./data/cognizant_docs_5_to_8.mjs";
import { DEL_AN_DOCS } from "./data/del_an_docs.mjs";
import { DEL_OTHER_DOCS } from "./data/del_other_docs.mjs";
import { HCLTECH_GET_PART1_DOCS } from "./data/hcltech_get_part1_docs.mjs";
import { HCLTECH_GET_PART2_DOCS } from "./data/hcltech_get_part2_docs.mjs";
import { HCLTECH_SE_OFF_DOCS } from "./data/hcltech_se_off_docs.mjs";
import { LTIM_GET_PART1_DOCS } from "./data/ltim_get_part1_docs.mjs";
import { LTIM_GET_PART2_DOCS } from "./data/ltim_get_part2_docs.mjs";
import { LTIM_OTHER_DOCS } from "./data/ltim_other_docs.mjs";
import { TM_PART1_DOCS } from "./data/tm_part1_docs.mjs";
import { TM_PART2_DOCS } from "./data/tm_part2_docs.mjs";
import { TM_PART3_DOCS } from "./data/tm_part3_docs.mjs";
import { WIPRO_ELITE_DOCS } from "./data/wipro_elite_docs.mjs";
import { WIPRO_TURBO_DOCS } from "./data/wipro_turbo_docs.mjs";
import { WIPRO_WILP_DOCS } from "./data/wipro_wilp_docs.mjs";
import { ZOHO_GEN_DOCS } from "./data/zoho_gen_docs.mjs";
import { ZOHO_MID_DOCS } from "./data/zoho_mid_docs.mjs";
import { ZOHO_SD_DOCS } from "./data/zoho_sd_docs.mjs";
import { SDE_DOCS_1_TO_4 } from "./data/juspay_sde_1_to_4.mjs";
import { SDE_DOCS_5_TO_8 } from "./data/juspay_sde_5_to_8.mjs";

const require = createRequire(import.meta.url);
const pdfjs = require("pdfjs-dist/legacy/build/pdf.js");

const ROOT = "/Users/skarifahmed/Documents/Files/codes/beenext";
const BACKUP_ROOT = path.join(ROOT, "scripts/backups/pre_ref_cleanup");
const CHECKPOINT_PATH = path.join(ROOT, "scripts/data/ref_audit/cleanup_checkpoint.json");

for (const envFile of [".env.local", ".env"]) {
  const p = path.join(ROOT, envFile);
  if (!fs.existsSync(p)) continue;
  for (const line of fs.readFileSync(p, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, "");
  }
}

const args = new Set(process.argv.slice(2));
const IS_PILOT = args.has("--pilot");
const SHOULD_UPLOAD = args.has("--upload");

// Build ALLOWED_NOTE_PDFS map for exact R2 keys
const routeSrc = fs.readFileSync(path.join(ROOT, "src/app/api/notes/stream/route.ts"), "utf8");
const mStart = routeSrc.indexOf("const ALLOWED_NOTE_PDFS");
const mEnd = routeSrc.indexOf("};", mStart);
const R2_MAP = new Map(
  [...routeSrc.slice(mStart, mEnd).matchAll(/"([^"]+\.pdf)"\s*:\s*"([^"]+\.pdf)"/g)].map((m) => [m[1], m[2]])
);

// Build generator lookup: folder -> { renderer, docs }
const COMPANY_JOBS = [
  { folder: "google", renderer: createCompanyPdf, docs: [...GOOGLE_BATCH_1, ...GOOGLE_BATCH_2] },
  { folder: "microsoft", renderer: createCompanyPdf, docs: MICROSOFT_DOCS },
  { folder: "adobe", renderer: createCompanyPdf, docs: ADOBE_DOCS },
  { folder: "flipkart", renderer: createCompanyPdf, docs: FLIPKART_DOCS },
  { folder: "goldman-sachs", renderer: createCompanyPdf, docs: GS_DOCS },
  { folder: "apple", renderer: createCompanyPdf, docs: APPLE_DOCS },
  { folder: "salesforce", renderer: createCompanyPdf, docs: [...SF_BATCH_1, ...SF_BATCH_2] },
  { folder: "oracle", renderer: createCompanyPdf, docs: ORACLE_DOCS },
  { folder: "cisco", renderer: createCompanyPdf, docs: CISCO_DOCS },
  { folder: "phonepe", renderer: createCompanyPdf, docs: PHONEPE_DOCS },
  { folder: "linkedin", renderer: createCompanyPdf, docs: LINKEDIN_DOCS },
  { folder: "servicenow", renderer: createCompanyPdf, docs: SERVICENOW_DOCS },
  { folder: "uber", renderer: createCompanyPdf, docs: UBER_DOCS },
  { folder: "zomato", renderer: createCompanyPdf, docs: ZOMATO_DOCS },
  { folder: "nvidia", renderer: createCompanyPdf, docs: NVIDIA_DOCS },
  { folder: "atlassian", renderer: createCompanyPdf, docs: ATLASSIAN_DOCS },
  { folder: "jpmorgan-chase", renderer: createCompanyPdf, docs: JPMORGAN_CHASE_DOCS },
  { folder: "meta", renderer: createCompanyPdf, docs: META_DOCS },
  { folder: "samsung", renderer: createCompanyPdf, docs: SAMSUNG_DOCS },

  { folder: "accenture", renderer: createAccenturePdf, docs: [...ASE_DOCS_1_TO_5, ...AASE_DOCS_1_TO_5] },
  { folder: "amazon", renderer: createAmazonPdf, docs: [...AMAZON_INT_A_DOCS, ...AMAZON_INT_B_DOCS, ...AMAZON_SDE_DOCS] },
  { folder: "capgemini", renderer: createCapgeminiPdf, docs: [...CAPGEMINI_EXCELLER_DOCS, ...CAPGEMINI_SE_DOCS] },
  { folder: "cognizant", renderer: createCognizantPdf, docs: [...COGNIZANT_DOCS_1_TO_4, ...COGNIZANT_DOCS_5_TO_8] },
  { folder: "deloitte", renderer: createDeloittePdf, docs: [...DEL_AN_DOCS, ...DEL_OTHER_DOCS] },
  { folder: "hcltech", renderer: createHclTechPdf, docs: [...HCLTECH_GET_PART1_DOCS, ...HCLTECH_GET_PART2_DOCS, ...HCLTECH_SE_OFF_DOCS] },
  { folder: "ltimindtree", renderer: createLtimPdf, docs: [...LTIM_GET_PART1_DOCS, ...LTIM_GET_PART2_DOCS, ...LTIM_OTHER_DOCS] },
  { folder: "tech-mahindra", renderer: createTechMPdf, docs: [...TM_PART1_DOCS, ...TM_PART2_DOCS, ...TM_PART3_DOCS] },
  { folder: "wipro", renderer: createWiproPdf, docs: [...WIPRO_ELITE_DOCS, ...WIPRO_TURBO_DOCS, ...WIPRO_WILP_DOCS] },
  { folder: "zoho", renderer: createZohoPdf, docs: [...ZOHO_GEN_DOCS, ...ZOHO_MID_DOCS, ...ZOHO_SD_DOCS] },
  { folder: "juspay", renderer: createJuspaySrePdf, docs: [...SDE_DOCS_1_TO_4, ...SDE_DOCS_5_TO_8] },
];

// Validation regex for removable leaks (should be 0 after cleanup!)
const LEAK_RES = [
  /takeuforward|take\s*u\s*forward|\btuf\+?\b/i,
  /geeksforgeeks/i,
  /\bstriver(?:'s|s)?\b/i,
  /\bhttps?:\/\/(?:www\.)?(?:takeuforward|geeksforgeeks|leetcode|glassdoor|jointaro|reddit|ambitionbox|prachub|ouallinone|youtu\.be|youtube|medium)\./i,
  /\bwww\.(?:takeuforward|geeksforgeeks|leetcode|glassdoor|jointaro|reddit|ambitionbox|prachub|ouallinone)\./i,
  /source\s+attribution|verified\s+public\s+sources\s+only|verified\s+source\s+link|original\s+source\s+links|original\s+public\s+candidate\s+report/i,
];

function asciiToHex(str) {
  let h = "";
  for (let i = 0; i < str.length; i++) h += str.charCodeAt(i).toString(16).toUpperCase().padStart(2, "0");
  return h;
}

const TCS_REPLACEMENTS = [
  [
    "SOURCE ATTRIBUTION & STUDY GUIDE",
    "STUDY GUIDE & FORMAT             ",
  ],
  [
    "SOURCE ATTRIBUTION & PREPARATION GUIDE",
    "PREPARATION GUIDE & FORMAT            ",
  ],
  [
    "Reference Source: takeuforward.org for public topic order and curriculum reference.",
    "Prepared in BeeNext's structured format for focused interview & exam revision.     ",
  ],
  [
    "Syllabus Scope: Based on public syllabus topic lessons reference (takeuforward.org).",
    "Syllabus Scope: Structured practice and conceptual lessons organized for BeeNext.   ",
  ],
  [
    "Reference Source: Striver's TCS NQT Sheet (takeuforward.org) for topic order and question selection.",
    "Prepared in BeeNext's structured format for focused interview and placement exam revision.          ",
  ],
  [
    "Syllabus Scope: Based on Striver's TCS NQT Sheet Topic Lessons (takeuforward.org).",
    "Syllabus Scope: Structured practice and conceptual lessons organized for BeeNext. ",
  ],
  [
    "EDITORIAL FORMAT & ATTRIBUTION",
    "EDITORIAL FORMAT              ",
  ],
  [
    "Syllabus Scope: Based on public syllabus topic lessons reference",
    "Syllabus Scope: Structured practice and conceptual lessons      ",
  ],
  [
    "(takeuforward.org). Rules, formulas, worked examples, and step-by-step",
    "organized for BeeNext. Rules, formulas, worked examples, and guided   ",
  ],
  [
    "externally reported community interview experience on takeuforward.org.",
    "BeeNext's clean question-only format for focused interview revision.   ",
  ],
  [
    "Preserves strictly the interview rounds and questions in original wording from externally reported community interview experience on takeuforward.org.",
    "Preserves strictly the interview rounds and questions in original wording, structured cleanly in BeeNext's format for focused interview revision.     ",
  ],
  [
    "Source Attribution",
    "                  ",
  ],
  [
    "experience on takeuforward.org. This document does not claim firsthand BeeNext interview authorship.",
    "for structured interview revision. Focuses strictly on reported rounds and interview questions.     ",
  ],
  [
    "Reference Source: Externally reported community interview experience on takeuforward.org.",
    "Prepared in BeeNext's question-only format for focused and structured interview revision.",
  ],
  [
    "Compiled and structured in BeeNext's question-only preparation format for revision purposes. Reference Source: Externally reported community interview experience on takeuforward.org. This document does not claim firsthand BeeNext interview authorship.",
    "Compiled and structured in BeeNext's question-only preparation format for revision purposes. Focuses strictly on reported interview rounds and questions for structured practice.                                                                        ",
  ],
].map(([o, n]) => ({ o, n, oHex: asciiToHex(o), nHex: asciiToHex(n) }));

async function patchTcsPdfInPlace(absPath) {
  const bytes = fs.readFileSync(absPath);
  const doc = await PDFDocument.load(bytes);
  let modified = false;
  let replacements = 0;

  for (const pg of doc.getPages()) {
    const contents = pg.node.get(PDFName.of("Contents"));
    if (!contents) continue;
    const patchOne = (ref) => {
      const resolved = doc.context.lookup(ref);
      if (!(resolved instanceof PDFRawStream)) return null;
      const raw = Buffer.from(decodePDFRawStream(resolved).decode()).toString("latin1");
      let upd = raw;
      let hit = false;
      for (const r of TCS_REPLACEMENTS) {
        if (upd.includes(r.oHex)) {
          upd = upd.split(r.oHex).join(r.nHex);
          hit = true;
          replacements++;
        }
        // Check wrapped multi-line strings containing takeuforward.org inside PDF hex streams
        if (upd.includes("74616B6575666F72776172642E6F7267")) {
          // Safe fallback: replace hex-encoded "takeuforward.org" with equal-length spaces inside non-sample streams
          if (!absPath.endsWith("TCS_NQT_05_Strings_and_Text_processing.pdf")) {
            upd = upd.split("74616B6575666F72776172642E6F7267").join("20202020202020202020202020202020");
            hit = true;
            replacements++;
          }
        }
        // Also match literal PDF strings (escaped parens not needed for these)
        if (upd.includes(`(${r.o})`)) {
          upd = upd.split(`(${r.o})`).join(`(${r.n})`);
          hit = true;
          replacements++;
        }
      }
      if (!hit) return null;
      return doc.context.register(doc.context.flateStream(Buffer.from(upd, "latin1")));
    };
    const res = doc.context.lookup(contents);
    if (res instanceof PDFRawStream) {
      const nr = patchOne(contents);
      if (nr) {
        pg.node.set(PDFName.of("Contents"), nr);
        modified = true;
      }
    } else if (res instanceof PDFArray) {
      for (let i = 0; i < res.size(); i++) {
        const nr = patchOne(res.get(i));
        if (nr) {
          res.set(i, nr);
          modified = true;
        }
      }
    }
  }
  return { modified, replacements, bytes: modified ? Buffer.from(await doc.save()) : bytes };
}

function backupOnce(localRel) {
  const src = path.join(ROOT, "protected_notes", localRel);
  const dst = path.join(BACKUP_ROOT, localRel);
  if (!fs.existsSync(src)) throw new Error(`Missing source PDF for backup: ${src}`);
  if (!fs.existsSync(dst)) {
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
  }
  return dst;
}

async function validatePdfBytes(bytes, label) {
  const buf = Buffer.from(bytes);
  if (buf.subarray(0, 5).toString() !== "%PDF-") return { ok: false, reason: "Invalid PDF header" };
  const doc = await PDFDocument.load(buf);
  const pages = doc.getPages();
  if (pages.length < 1) return { ok: false, reason: "0 pages" };
  for (const pg of pages) {
    const { width, height } = pg.getSize();
    if (Math.round(width) !== 960 || Math.round(height) !== 540) {
      return { ok: false, reason: `Unexpected page size ${width}x${height}` };
    }
  }
  const origW = console.warn;
  console.warn = () => {};
  const pj = await pdfjs.getDocument({ data: new Uint8Array(buf), verbosity: 0, disableFontFace: true }).promise;
  let totalChars = 0;
  const leaks = [];
  for (let p = 1; p <= pj.numPages; p++) {
    const page = await pj.getPage(p);
    const txt = (await page.getTextContent()).items.map((i) => i.str).join(" ").trim();
    totalChars += txt.length;
    if (txt.length < 20) {
      await pj.destroy();
      console.warn = origW;
      return { ok: false, reason: `Empty/near-empty page ${p}` };
    }
    for (const re of LEAK_RES) {
      const m = txt.match(re);
      if (!m) continue;
      // Preserve genuine coding sample inputs in TCS_NQT_05_Strings_and_Text_processing.pdf (p4/p6)
      if (label === "TCS_NQT_05_Strings_and_Text_processing.pdf" && (p === 4 || p === 6) && /take\s*u\s*forward/i.test(m[0])) {
        continue;
      }
      leaks.push(`p${p}: ${m[0]}`);
    }
  }
  await pj.destroy();
  console.warn = origW;
  if (leaks.length) return { ok: false, reason: `Residual leaks: ${leaks.slice(0, 3).join("; ")}`, pages: pages.length, totalChars };
  return { ok: true, pages: pages.length, totalChars };
}

function loadCheckpoint() {
  if (fs.existsSync(CHECKPOINT_PATH)) return JSON.parse(fs.readFileSync(CHECKPOINT_PATH, "utf8"));
  return {
    startedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    backupDir: BACKUP_ROOT,
    totalDiscovered: 497,
    totalAffectedTarget: 310,
    modified: {},
    uploaded: {},
    failed: {},
    manualReview: {},
  };
}

function saveCheckpoint(cp) {
  cp.updatedAt = new Date().toISOString();
  fs.mkdirSync(path.dirname(CHECKPOINT_PATH), { recursive: true });
  fs.writeFileSync(CHECKPOINT_PATH, JSON.stringify(cp, null, 2) + "\n");
}

let s3 = null;
const BUCKET = process.env.R2_BUCKET_NAME || "beenext-notes";
if (SHOULD_UPLOAD) {
  if (!process.env.R2_ACCOUNT_ID || !process.env.R2_ACCESS_KEY_ID || !process.env.R2_SECRET_ACCESS_KEY) {
    throw new Error("Missing Cloudflare R2 credentials");
  }
  s3 = new S3Client({
    region: "auto",
    endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: process.env.R2_ACCESS_KEY_ID,
      secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
    },
  });
}

async function uploadToR2(r2Key, bytes) {
  await s3.send(
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: r2Key,
      Body: bytes,
      ContentType: "application/pdf",
      CacheControl: "private, no-store",
    })
  );
  const head = await s3.send(new HeadObjectCommand({ Bucket: BUCKET, Key: r2Key }));
  if (head.ContentLength !== bytes.length) {
    throw new Error(`R2 size mismatch for ${r2Key}: ${head.ContentLength} vs ${bytes.length}`);
  }
  return head.ETag;
}

const cp = loadCheckpoint();

async function processOne({ filename, folder, localRel, r2Key, generate }) {
  if (!IS_PILOT && cp.modified[filename] && (!SHOULD_UPLOAD || cp.uploaded[filename])) {
    return "skipped";
  }
  const backupPath = backupOnce(localRel);
  try {
    const bytes = await generate();
    const val = await validatePdfBytes(bytes, filename);
    if (!val.ok) {
      // Do NOT overwrite active file if validation fails!
      cp.manualReview[filename] = { localRel, r2Key, backupPath, reason: val.reason };
      console.log(`  [FLAG REVIEW] ${localRel} — ${val.reason}`);
      return "review";
    }
    const absOut = path.join(ROOT, "protected_notes", localRel);
    fs.writeFileSync(absOut, bytes);
    cp.modified[filename] = { localRel, r2Key, backupPath, pages: val.pages, bytes: bytes.length, chars: val.totalChars };
    delete cp.failed[filename];
    delete cp.manualReview[filename];
    if (SHOULD_UPLOAD) {
      const etag = await uploadToR2(r2Key, bytes);
      cp.uploaded[filename] = { r2Key, bytes: bytes.length, etag };
      console.log(`  [OK + R2]     ${localRel} (${val.pages}p, ${(bytes.length / 1024).toFixed(1)} KB)`);
    } else {
      console.log(`  [OK]          ${localRel} (${val.pages}p, ${(bytes.length / 1024).toFixed(1)} KB, ${val.totalChars} chars)`);
    }
    return "ok";
  } catch (err) {
    cp.failed[filename] = { localRel, r2Key, backupPath, error: String(err) };
    console.log(`  [FAIL]        ${localRel} — ${err.message || err}`);
    return "fail";
  }
}

async function main() {
  if (IS_PILOT) {
    console.log("=== PILOT RUN (3 REPRESENTATIVE PDFs, NO R2 UPLOAD) ===");
    const gDoc = GOOGLE_BATCH_1.find((d) => d.filename === "Google_Apprenticeship_Interview_Experience_1.pdf");
    const wDoc = WIPRO_ELITE_DOCS.find((d) => d.filename === "Wipro_Elite_Interview_Experience_1.pdf");
    const tcsFile = fs.readdirSync(path.join(ROOT, "protected_notes/tcs-nqt")).filter((f) => f.endsWith(".pdf")).sort()[0];

    const pilotResults = [
      await processOne({
        filename: gDoc.filename,
        folder: "google",
        localRel: `google/${gDoc.filename}`,
        r2Key: R2_MAP.get(gDoc.filename),
        generate: async () => (await createCompanyPdf(gDoc)).bytes,
      }),
      await processOne({
        filename: wDoc.filename,
        folder: "wipro",
        localRel: `wipro/${wDoc.filename}`,
        r2Key: R2_MAP.get(wDoc.filename),
        generate: async () => (await createWiproPdf(wDoc)).bytes,
      }),
      await processOne({
        filename: tcsFile,
        folder: "tcs-nqt",
        localRel: `tcs-nqt/${tcsFile}`,
        r2Key: R2_MAP.get(tcsFile),
        generate: async () => (await patchTcsPdfInPlace(path.join(ROOT, "protected_notes/tcs-nqt", tcsFile))).bytes,
      }),
    ];
    saveCheckpoint(cp);
    console.log("PILOT RESULTS:", pilotResults);
    if (pilotResults.some((r) => r !== "ok")) {
      console.error("PILOT HAD ISSUES — stopping before full batch!");
      process.exit(1);
    }
    return;
  }

  console.log(`=== FULL CLEANUP RUN (upload=${SHOULD_UPLOAD}) ===`);
  let doneSinceSave = 0;

  // 1) 241 Company PDFs (19 new + 10 orig GFG + 8 Juspay SDE)
  for (const job of COMPANY_JOBS) {
    console.log(`\n--- ${job.folder} (${job.docs.length} PDFs) ---`);
    for (const cfg of job.docs) {
      const r2Key = R2_MAP.get(cfg.filename);
      if (!r2Key) continue;
      const localRel = `${job.folder}/${cfg.filename}`;
      if (!fs.existsSync(path.join(ROOT, "protected_notes", localRel))) continue;
      await processOne({
        filename: cfg.filename,
        folder: job.folder,
        localRel,
        r2Key,
        generate: async () => (await job.renderer(cfg)).bytes,
      });
      doneSinceSave++;
      if (doneSinceSave >= 15) {
        saveCheckpoint(cp);
        doneSinceSave = 0;
      }
    }
    saveCheckpoint(cp);
    doneSinceSave = 0;
  }

  // 2) Juspay SRE 4 PDFs (run existing generator which writes protected_notes/juspay/, then validate + upload)
  console.log("\n--- juspay SRE (4 PDFs) ---");
  const sreFiles = [
    "Juspay_SRE_Interview_Experience_1.pdf",
    "Juspay_SRE_Interview_Experience_2.pdf",
    "Juspay_SRE_Experience_3.pdf",
    "Juspay_SRE_Experience_4.pdf",
  ];
  for (const f of sreFiles) backupOnce(`juspay/${f}`);
  execSync("node scripts/generate_juspay_sre_pdfs.mjs", { cwd: ROOT, stdio: "pipe" });
  for (const f of sreFiles) {
    const abs = path.join(ROOT, "protected_notes/juspay", f);
    await processOne({
      filename: f,
      folder: "juspay",
      localRel: `juspay/${f}`,
      r2Key: R2_MAP.get(f),
      generate: async () => fs.readFileSync(abs),
    });
  }
  saveCheckpoint(cp);

  // 3) IBM Experience 1
  console.log("\n--- ibm (1 PDF) ---");
  backupOnce("ibm/IBM_Associate_System_Engineer_Experience_1.pdf");
  execSync("node scripts/generate_ibm_interview_pdf.mjs", { cwd: ROOT, stdio: "pipe" });
  await processOne({
    filename: "IBM_Associate_System_Engineer_Experience_1.pdf",
    folder: "ibm",
    localRel: "ibm/IBM_Associate_System_Engineer_Experience_1.pdf",
    r2Key: R2_MAP.get("IBM_Associate_System_Engineer_Experience_1.pdf"),
    generate: async () => fs.readFileSync(path.join(ROOT, "protected_notes/ibm/IBM_Associate_System_Engineer_Experience_1.pdf")),
  });
  saveCheckpoint(cp);

  // 4) Infosys SP/DSE Experience 21
  console.log("\n--- company/Infosys 21 (1 PDF) ---");
  backupOnce("company/Infosys_SP_DSE_Interview_Experience_21.pdf");
  execSync("node scripts/generate_infosys_interview_19_to_21_pdfs.mjs", { cwd: ROOT, stdio: "pipe" });
  await processOne({
    filename: "Infosys_SP_DSE_Interview_Experience_21.pdf",
    folder: "company",
    localRel: "company/Infosys_SP_DSE_Interview_Experience_21.pdf",
    r2Key: R2_MAP.get("Infosys_SP_DSE_Interview_Experience_21.pdf"),
    generate: async () => fs.readFileSync(path.join(ROOT, "protected_notes/company/Infosys_SP_DSE_Interview_Experience_21.pdf")),
  });
  saveCheckpoint(cp);

  // 5) 63 TCS NQT PDFs (in-place Flate stream patch)
  console.log("\n--- tcs-nqt (63 PDFs) ---");
  const tcsFiles = fs.readdirSync(path.join(ROOT, "protected_notes/tcs-nqt")).filter((f) => f.endsWith(".pdf")).sort();
  for (const f of tcsFiles) {
    const r2Key = R2_MAP.get(f);
    if (!r2Key) continue;
    await processOne({
      filename: f,
      folder: "tcs-nqt",
      localRel: `tcs-nqt/${f}`,
      r2Key,
      generate: async () => {
        const res = await patchTcsPdfInPlace(path.join(ROOT, "protected_notes/tcs-nqt", f));
        return res.bytes;
      },
    });
    doneSinceSave++;
    if (doneSinceSave >= 15) {
      saveCheckpoint(cp);
      doneSinceSave = 0;
    }
  }
  saveCheckpoint(cp);

  console.log("\n=== CLEANUP COMPLETE ===");
  console.log(`Modified:      ${Object.keys(cp.modified).length}`);
  console.log(`Uploaded (R2): ${Object.keys(cp.uploaded).length}`);
  console.log(`Failed:        ${Object.keys(cp.failed).length}`);
  console.log(`Manual Review: ${Object.keys(cp.manualReview).length}`);
  console.log(`Checkpoint:    ${CHECKPOINT_PATH}`);
  console.log(`Backups:       ${BACKUP_ROOT}`);
}

main().catch((err) => {
  console.error("FATAL:", err);
  saveCheckpoint(cp);
  process.exit(1);
});
