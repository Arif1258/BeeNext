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
  console.log("  Infosys SP/DSE Assessment 8 PDF Verification");
  console.log("=========================================================");

  // 1. Verify local files
  const filename = "Infosys_SP_DSE_Assessment_8.pdf";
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
  if (!normalizedText.includes("Infosys SP/DSE") || !normalizedText.includes("Assessment 8")) {
    throw new Error("Missing document title: Infosys SP/DSE Assessment 8");
  }
  console.log("✓ Verified title: Infosys SP/DSE Assessment 8");

  // Questions verification
  const expectedItems = [
    // Q1
    "Serving Coffee in a Circular Queue",
    "Easy",
    "cups = [3, 2, 4], B = 14",
    "total of 5 cups are served",

    // Q2
    "Minimizing Student Waiting Time",
    "Medium",
    "arrivals = [1, 2, 5, 6, 10], buses = 3, capacity = 2",
    "maximum waiting time is 1 minute",

    // Q3
    "Maximum Freelancer Earnings with Rest Days",
    "Hard",
    "gigs = [[1, 3, 50], [4, 6, 60], [8, 9, 40]], R = 1",
    "Maximum total pay = 60 + 40 = 100 rupees.",

    // Q4
    "Counting Secure Locker Codes",
    "Complex",
    'N = "30", K = 3',
    "modulo 1000000007",
    "3, 6, 9, 12, 15, 18, 21, 24, 27 and 30",
  ];

  for (const item of expectedItems) {
    if (!normalizedText.includes(item)) {
      throw new Error(`Expected text not found in PDF: "${item}"`);
    }
    console.log(`  ✓ Found expected text: "${item}"`);
  }

  // Question on separate page verification
  console.log("\nVerifying each question is on its own page:");
  const q1Page = pageTexts.findIndex((t) => t.includes("Serving Coffee in a Circular Queue") && t.includes("Q1."));
  const q2Page = pageTexts.findIndex((t) => t.includes("Minimizing Student Waiting Time") && t.includes("Q2."));
  const q3Page = pageTexts.findIndex((t) => t.includes("Maximum Freelancer Earnings with Rest Days") && t.includes("Q3."));
  const q4Page = pageTexts.findIndex((t) => t.includes("Counting Secure Locker Codes") && t.includes("Q4."));

  if (q1Page !== 1) throw new Error(`Q1 should be on page 2 (index 1), found at index ${q1Page}`);
  if (q2Page !== 2) throw new Error(`Q2 should be on page 3 (index 2), found at index ${q2Page}`);
  if (q3Page !== 3) throw new Error(`Q3 should be on page 4 (index 3), found at index ${q3Page}`);
  if (q4Page !== 4) throw new Error(`Q4 should be on page 5 (index 4), found at index ${q4Page}`);
  console.log("  ✓ Q1 is on page 2");
  console.log("  ✓ Q2 is on page 3");
  console.log("  ✓ Q3 is on page 4");
  console.log("  ✓ Q4 is on page 5");

  // Verify NO forbidden contents (solutions, java code, time/space complexity, points)
  const forbidden = [
    "class Solution",
    "public static void",
    "Time Complexity:",
    "Space Complexity:",
    "O(N)",
    "O(log",
    "Points:",
    "Score:",
    "30 marks",
    "50 marks",
    "Approach:",
  ];
  for (const f of forbidden) {
    if (normalizedText.includes(f)) {
      throw new Error(`Forbidden term found in PDF: "${f}"`);
    }
  }
  console.log("✓ Confirmed no solutions, code, complexity, or points present");

  // 5. Verify companyPreparationData and folders
  const { COMPANY_PREPARATION_SECTIONS } = await import("../src/data/companyPreparationData");
  const infosysSection = COMPANY_PREPARATION_SECTIONS.find((s) => s.id === "infosys");
  if (!infosysSection) throw new Error("Infosys section not found in companyPreparationData!");

  console.log(`\nVerifying folders in Infosys section (${infosysSection.items.length} total):`);
  infosysSection.items.forEach((item, idx) => {
    console.log(`  [${idx + 1}] ${item.title} -> ${item.pdfFile}`);
  });

  if (infosysSection.items.length !== 13) {
    throw new Error(`Expected exactly 13 items in Infosys section, got ${infosysSection.items.length}`);
  }

  // 6. Verify previous PDFs on R2 are intact
  console.log("\n--- Verifying Prior PDFs Untouched on R2 ---");
  const priorKeys = [
    "company/Infosys_SP_DSE_Assessment.pdf",
    "company/Infosys_SP_DSE_Assessment_2.pdf",
    "company/Infosys_SP_DSE_Assessment_3.pdf",
    "company/Infosys_SP_DSE_Assessment_4.pdf",
    "company/Infosys_SP_DSE_Assessment_5.pdf",
    "company/Infosys_SP_DSE_Assessment_6.pdf",
    "company/Infosys_SP_DSE_Assessment_7.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_1.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_2.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_3.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_4.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_5.pdf",
  ];

  for (const key of priorKeys) {
    const priorRes = await getPrivateCloudNote(key);
    if (!priorRes || priorRes.statusCode !== 200 || !priorRes.contentLength) {
      throw new Error(`Prior PDF damaged or missing on R2: ${key}`);
    }
    console.log(`✓ Prior PDF intact on R2: ${key} (${priorRes.contentLength} bytes)`);
  }

  console.log("\n=========================================================");
  console.log("  ALL ASSESSMENT 8 VERIFICATIONS PASSED SUCCESSFULLY! ✓");
  console.log("=========================================================");
}

verify().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
