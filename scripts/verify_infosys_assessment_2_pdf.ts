import fs from "fs";
import path from "path";

// Load .env before importing cloudStorage
for (const file of [".env", ".env.local"]) {
  if (fs.existsSync(file)) {
    for (const line of fs.readFileSync(file, "utf8").split("\n")) {
      const m = line.match(/^([^=]+)=(.*)$/);
      if (m && !process.env[m[1].trim()]) {
        process.env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, "");
      }
    }
  }
}

import { PDFDocument } from "pdf-lib";

async function verify() {
  const { getPrivateCloudNote } = await import("../src/lib/cloudStorage");
  const pdfjs: any = await import("pdfjs-dist/legacy/build/pdf.js");
  const getDoc = pdfjs.getDocument || pdfjs.default.getDocument;

  console.log("=========================================================");
  console.log("  Infosys SP/DSE Assessment 2 PDF Verification");
  console.log("=========================================================");

  // 1. Verify local files
  const filename = "Infosys_SP_DSE_Assessment_2.pdf";
  const local1 = path.resolve(`protected_notes/${filename}`);
  const local2 = path.resolve(`protected_notes/company/${filename}`);

  if (!fs.existsSync(local1)) throw new Error(`Missing local file: ${local1}`);
  if (!fs.existsSync(local2)) throw new Error(`Missing local file: ${local2}`);

  const fileBytes = fs.readFileSync(local1);
  console.log(`✓ Local files exist: ${(fileBytes.length / 1024).toFixed(1)} KB`);

  const pdfDoc = await PDFDocument.load(fileBytes);
  const pageCount = pdfDoc.getPageCount();
  console.log(`✓ PDF page count: ${pageCount}`);
  if (pageCount !== 3) {
    throw new Error(`Expected exactly 3 pages, got ${pageCount}`);
  }

  // 2. Verify R2 fetch (hierarchical and flat)
  console.log(`Testing R2 fetch for company/${filename}...`);
  const r2Res = await getPrivateCloudNote(`company/${filename}`);
  if (!r2Res) throw new Error(`Failed to fetch company/${filename} from R2!`);
  console.log(`✓ Fetched from R2: status=${r2Res.statusCode}, size=${r2Res.contentLength}`);
  if (r2Res.contentLength !== fileBytes.length) {
    throw new Error(`Size mismatch: local=${fileBytes.length}, r2=${r2Res.contentLength}`);
  }

  console.log(`Testing R2 fetch for flat key ${filename}...`);
  const r2FlatRes = await getPrivateCloudNote(filename);
  if (!r2FlatRes) throw new Error(`Failed to fetch flat key ${filename} from R2!`);
  console.log(`✓ Fetched flat key from R2: status=${r2FlatRes.statusCode}`);

  // 3. Test HTTP Range request on R2
  console.log(`Testing R2 range request for company/${filename}...`);
  const rangeRes = await getPrivateCloudNote(`company/${filename}`, "bytes=0-1023");
  if (!rangeRes || rangeRes.statusCode !== 206) {
    throw new Error(`Range request failed: status=${rangeRes?.statusCode}`);
  }
  console.log(`✓ R2 Range request HTTP 206 OK: ${rangeRes.contentRange}`);

  // 4. Verify text content
  const doc = await getDoc({ data: new Uint8Array(fileBytes) }).promise;
  let fullPdfText = "";
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent();
    fullPdfText += " " + content.items.map((i: any) => i.str).join(" ");
  }
  const normalizedText = fullPdfText.replace(/\s+/g, " ");

  // Title verification
  if (!normalizedText.includes("Infosys SP/DSE") || !normalizedText.includes("Assessment 2")) {
    throw new Error("Missing document title: Infosys SP/DSE Assessment 2");
  }
  console.log("✓ Verified title: Infosys SP/DSE Assessment 2");

  // Questions verification
  const expectedItems = [
    // Q1
    "Subarray Min-Max Differences",
    "Easy",
    "Arrays, Prefix Sum",
    "Calculate differences between minimum and maximum elements of subarrays",

    // Q2
    "Valid Subset Score Maximization",
    "Medium",
    "Sorting, Two Pointers, Sliding Window",
    "Select a valid subset under specified conditions to maximize its score",

    // Q3
    "Alternating Parity Subsequence Matching",
    "Hard",
    "Dynamic Programming, String Manipulation",
    "Perform subsequence matching subject to an alternating parity condition",

    // Q4
    "Three Non-Overlapping Subsequences",
    "Complex",
    "Dynamic Programming, Partitioning",
    "Solve the problem involving three non-overlapping subsequences",
  ];

  for (const item of expectedItems) {
    if (!normalizedText.includes(item)) {
      throw new Error(`PDF missing expected text item: "${item}"`);
    }
    console.log(`  ✓ Found expected text: "${item}"`);
  }

  // 5. Verify absence of solutions, code blocks, invented constraints
  const banned = ["class Solution", "public static void", "Answer:", "Solution:", "Constraints:"];
  for (const b of banned) {
    if (normalizedText.includes(b)) {
      throw new Error(`Banned text detected in PDF: "${b}"`);
    }
  }
  console.log("✓ Confirmed no invented code, solutions, or constraints present");

  // 6. Verify company preparation section configuration
  const { COMPANY_PREPARATION_SECTIONS } = await import("../src/data/companyPreparationData");
  const infosys = COMPANY_PREPARATION_SECTIONS.find((s) => s.id === "infosys");
  if (!infosys) throw new Error("Infosys section not found in companyPreparationData!");

  console.log(`\nVerifying folders in Infosys section (${infosys.items.length} total):`);
  infosys.items.forEach((item, idx) => {
    console.log(`  [${idx + 1}] ${item.title} -> ${item.pdfFile}`);
  });

  if (infosys.items[0].title !== "SP/DSE Assessment 1") {
    throw new Error(`Expected item[0] to be 'SP/DSE Assessment 1', got '${infosys.items[0].title}'`);
  }
  if (infosys.items[0].pdfFile !== "Infosys_SP_DSE_Assessment.pdf") {
    throw new Error(`Assessment 1 PDF file mismatch: ${infosys.items[0].pdfFile}`);
  }

  if (infosys.items[1].title !== "SP/DSE Assessment 2") {
    throw new Error(`Expected item[1] to be 'SP/DSE Assessment 2', got '${infosys.items[1].title}'`);
  }
  if (infosys.items[1].pdfFile !== "Infosys_SP_DSE_Assessment_2.pdf") {
    throw new Error(`Assessment 2 PDF file mismatch: ${infosys.items[1].pdfFile}`);
  }

  // 7. Verify all prior PDFs remain untouched on R2
  console.log("\n--- Verifying Prior PDFs Untouched on R2 ---");
  for (const prev of [
    "company/Infosys_SP_DSE_Assessment.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_1.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_2.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_3.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_4.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_5.pdf",
  ]) {
    const res = await getPrivateCloudNote(prev);
    if (!res) throw new Error(`Prior PDF missing from R2: ${prev}`);
    console.log(`✓ Prior PDF intact on R2: ${prev} (${res.contentLength} bytes)`);
  }

  console.log("\n=========================================================");
  console.log("  ALL ASSESSMENT 2 VERIFICATIONS PASSED SUCCESSFULLY! ✓");
  console.log("=========================================================");
}

verify().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
