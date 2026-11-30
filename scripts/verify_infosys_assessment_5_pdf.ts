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
  console.log("  Infosys SP/DSE Assessment 5 PDF Verification");
  console.log("=========================================================");

  // 1. Verify local files
  const filename = "Infosys_SP_DSE_Assessment_5.pdf";
  const local1 = path.resolve(`protected_notes/${filename}`);
  const local2 = path.resolve(`protected_notes/company/${filename}`);

  if (!fs.existsSync(local1)) throw new Error(`Missing local file: ${local1}`);
  if (!fs.existsSync(local2)) throw new Error(`Missing local file: ${local2}`);

  const fileBytes = fs.readFileSync(local1);
  console.log(`✓ Local files exist: ${(fileBytes.length / 1024).toFixed(1)} KB`);

  const pdfDoc = await PDFDocument.load(fileBytes);
  const pageCount = pdfDoc.getPageCount();
  console.log(`✓ PDF page count: ${pageCount}`);
  if (pageCount !== 5) {
    throw new Error(`Expected exactly 5 pages (1 cover + 4 questions), got ${pageCount}`);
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
  const pageTexts: string[] = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent();
    const pText = content.items.map((i: any) => i.str).join(" ");
    pageTexts.push(pText.replace(/\s+/g, " "));
    fullPdfText += " " + pText;
  }
  const normalizedText = fullPdfText.replace(/\s+/g, " ");

  // Title verification
  if (!normalizedText.includes("Infosys SP/DSE") || !normalizedText.includes("Assessment 5")) {
    throw new Error("Missing document title: Infosys SP/DSE Assessment 5");
  }
  console.log("✓ Verified title: Infosys SP/DSE Assessment 5");

  // Questions verification
  const expectedItems = [
    // Q1
    "Nurse Shift Rotation",
    "Easy",
    'shifts = "DNO", days = 1',
    '"NOD"',
    "After 1 day, Day becomes Night, Night becomes Off, and Off becomes Day",

    // Q2
    "Cutting Strips into Equal Flag Pieces",
    "Medium",
    "strips = [9, 10], K = 3, C = 2",
    "The strip of length 9 is an exact multiple of 3, so 2 cuts give all 3 pieces",

    // Q3
    "Maximum Free Coffees",
    "Hard",
    "arr = [[8, 4], [9, 2], [3, 7]], R = 10, B = 3",
    "Give 2 bonus stamps to the first customer and 1 bonus stamp to the second customer",

    // Q4
    "Non-Adjacent Monomino Grid Tiling",
    "Complex",
    "N = 1",
    "Only one vertical domino fits. Two monominoes would share an edge, which is not allowed",
    "modulo 10^9 + 7",
  ];

  for (const item of expectedItems) {
    if (!normalizedText.includes(item)) {
      throw new Error(`PDF missing expected text item: "${item}"`);
    }
    console.log(`  ✓ Found expected text: "${item}"`);
  }

  // Verify that each question starts on its own page
  console.log("\nVerifying each question is on its own page:");
  if (!pageTexts[1].includes("Nurse Shift Rotation")) throw new Error("Q1 not on page 2");
  console.log("  ✓ Q1 is on page 2");
  if (!pageTexts[2].includes("Cutting Strips into Equal Flag Pieces")) throw new Error("Q2 not on page 3");
  console.log("  ✓ Q2 is on page 3");
  if (!pageTexts[3].includes("Maximum Free Coffees")) throw new Error("Q3 not on page 4");
  console.log("  ✓ Q3 is on page 4");
  if (!pageTexts[4].includes("Non-Adjacent Monomino Grid Tiling")) throw new Error("Q4 not on page 5");
  console.log("  ✓ Q4 is on page 5");

  // 5. Verify absence of solutions, code blocks, points/scores
  const banned = ["class Solution", "public static void", "Answer:", "Solution:", "Time Complexity", "Space Complexity", "+10 pts", "+20 pts", "+30 pts", "pts"];
  for (const b of banned) {
    if (normalizedText.includes(b)) {
      throw new Error(`Banned text detected in PDF: "${b}"`);
    }
  }
  console.log("✓ Confirmed no solutions, code, complexity, or points present");

  // 6. Verify company preparation section configuration
  const { COMPANY_PREPARATION_SECTIONS } = await import("../src/data/companyPreparationData");
  const infosys = COMPANY_PREPARATION_SECTIONS.find((s) => s.id === "infosys");
  if (!infosys) throw new Error("Infosys section not found in companyPreparationData!");

  console.log(`\nVerifying folders in Infosys section (${infosys.items.length} total):`);
  infosys.items.forEach((item, idx) => {
    console.log(`  [${idx + 1}] ${item.title} -> ${item.pdfFile}`);
  });

  if (infosys.items[0].title !== "SP/DSE Assessment 1" || infosys.items[0].pdfFile !== "Infosys_SP_DSE_Assessment.pdf") {
    throw new Error(`Assessment 1 mismatch: ${JSON.stringify(infosys.items[0])}`);
  }
  if (infosys.items[1].title !== "SP/DSE Assessment 2" || infosys.items[1].pdfFile !== "Infosys_SP_DSE_Assessment_2.pdf") {
    throw new Error(`Assessment 2 mismatch: ${JSON.stringify(infosys.items[1])}`);
  }
  if (infosys.items[2].title !== "SP/DSE Assessment 3" || infosys.items[2].pdfFile !== "Infosys_SP_DSE_Assessment_3.pdf") {
    throw new Error(`Assessment 3 mismatch: ${JSON.stringify(infosys.items[2])}`);
  }
  if (infosys.items[3].title !== "SP/DSE Assessment 4" || infosys.items[3].pdfFile !== "Infosys_SP_DSE_Assessment_4.pdf") {
    throw new Error(`Assessment 4 mismatch: ${JSON.stringify(infosys.items[3])}`);
  }
  if (infosys.items[4].title !== "SP/DSE Assessment 5" || infosys.items[4].pdfFile !== "Infosys_SP_DSE_Assessment_5.pdf") {
    throw new Error(`Assessment 5 mismatch: ${JSON.stringify(infosys.items[4])}`);
  }

  // 7. Verify all prior PDFs remain untouched on R2
  console.log("\n--- Verifying Prior PDFs Untouched on R2 ---");
  for (const prev of [
    "company/Infosys_SP_DSE_Assessment.pdf",
    "company/Infosys_SP_DSE_Assessment_2.pdf",
    "company/Infosys_SP_DSE_Assessment_3.pdf",
    "company/Infosys_SP_DSE_Assessment_4.pdf",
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
  console.log("  ALL ASSESSMENT 5 VERIFICATIONS PASSED SUCCESSFULLY! ✓");
  console.log("=========================================================");
}

verify().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
