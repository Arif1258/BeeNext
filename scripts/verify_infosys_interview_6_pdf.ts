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
  console.log("  Infosys SP/DSE Interview Experience 6 Verification");
  console.log("=========================================================");

  const filename = "Infosys_SP_DSE_Interview_Experience_6.pdf";
  const localPath1 = path.resolve(`protected_notes/${filename}`);
  const localPath2 = path.resolve(`protected_notes/company/${filename}`);

  if (!fs.existsSync(localPath1)) throw new Error(`Missing local file: ${localPath1}`);
  if (!fs.existsSync(localPath2)) throw new Error(`Missing local file: ${localPath2}`);

  const fileBytes = fs.readFileSync(localPath1);
  console.log(`✓ Local files exist: ${(fileBytes.length / 1024).toFixed(1)} KB`);

  const pdfDoc = await PDFDocument.load(fileBytes);
  const pageCount = pdfDoc.getPageCount();
  console.log(`✓ PDF page count: ${pageCount}`);
  if (pageCount !== 3) {
    throw new Error(`Expected 3 pages for Interview Experience 6, got ${pageCount}`);
  }

  // Verify R2 fetch (hierarchical and flat)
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

  // Test HTTP Range request on R2
  console.log(`Testing R2 range request for company/${filename}...`);
  const rangeRes = await getPrivateCloudNote(`company/${filename}`, "bytes=0-1023");
  if (!rangeRes || rangeRes.statusCode !== 206) {
    throw new Error(`Range request failed: status=${rangeRes?.statusCode}`);
  }
  console.log(`✓ R2 Range request HTTP 206 OK: ${rangeRes.contentRange}`);

  // Verify text content
  const doc = await getDoc({ data: new Uint8Array(fileBytes) }).promise;
  let fullPdfText = "";
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent();
    fullPdfText += " " + content.items.map((i: any) => i.str).join(" ");
  }
  const normalizedText = fullPdfText.replace(/\s+/g, " ");

  // Verify Title
  if (!normalizedText.includes("Infosys SP/DSE") || !normalizedText.includes("Interview Experience 6")) {
    throw new Error("PDF missing title for Interview Experience 6");
  }
  console.log("✓ Verified title: Infosys SP/DSE - Interview Experience 6");

  // Verify all expected sections & questions
  const expectedItems = [
    "DSA Round",
    "Wingspan Coding",
    "Bit Manipulation",
    "bad number",
    "Longest Substring Without Repeating Characters",
    "Explain the sliding window approach.",
    "Explain the time and space complexity of your solution.",
    "Explain a Binary Search Tree using preorder traversal.",
    "SQL Round",
    "DENSE_RANK()",
    "GROUP BY",
    "ORDER BY",
    "Monthly salary-related data",
    "Core Java",
    "What is Garbage Collection in Java?",
    "What is the difference between Stack and Heap Memory?",
    "What is the difference between ArrayList and LinkedList?",
    "Explain the differences between JVM, JRE and JDK.",
    "What is the Singleton Design Pattern?",
    "How do you implement the Singleton Design Pattern in Java?",
    "DBMS",
    "What is the difference between a Primary Key and a Unique Key?",
    "Explain the ACID properties of a database.",
    "Computer Fundamentals",
    "What is caching?",
    "Why is caching required?",
    "What is the difference between Primary and Secondary Memory?",
    "Give examples of primary and secondary storage.",
    "Generative AI",
    "What is Generative AI?",
    "What is RAG (Retrieval-Augmented Generation)?",
    "Project Discussion",
    "Project architecture.",
    "Project implementation.",
    "Technologies used in the projects.",
  ];

  for (const item of expectedItems) {
    if (!normalizedText.includes(item)) {
      throw new Error(`PDF missing expected text: "${item}"`);
    }
    console.log(`  ✓ Found: "${item}"`);
  }

  // Verify absence of solutions, code blocks, answers
  const bannedPatterns = ["class Solution", "public static void", "Answer:", "Solution:", "Explanation:"];
  for (const b of bannedPatterns) {
    if (normalizedText.includes(b)) {
      throw new Error(`PDF illegally contains banned text "${b}"`);
    }
  }
  console.log("✓ Confirmed no code or solutions present");

  // Verify companyPreparationData and folders
  const { COMPANY_PREPARATION_SECTIONS } = await import("../src/data/companyPreparationData");
  const infosysSection = COMPANY_PREPARATION_SECTIONS.find((s) => s.id === "infosys");
  if (!infosysSection) throw new Error("Infosys section not found in companyPreparationData!");

  console.log(`\nVerifying folders in Infosys section (${infosysSection.items.length} total):`);
  infosysSection.items.forEach((item, idx) => {
    console.log(`  [${idx + 1}] ${item.title} -> ${item.pdfFile}`);
  });

  if (infosysSection.items.length !== 14) {
    throw new Error(`Expected 14 items in Infosys section, got ${infosysSection.items.length}`);
  }
  const lastItem = infosysSection.items[infosysSection.items.length - 1];
  if (lastItem.title !== "SP/DSE Interview Experience 6" || lastItem.pdfFile !== filename) {
    throw new Error(`Unexpected last folder item: ${JSON.stringify(lastItem)}`);
  }

  // Verify previous PDFs on R2 remain untouched
  console.log("\n--- Verifying Prior PDFs Untouched on R2 ---");
  const priorKeys = [
    "company/Infosys_SP_DSE_Assessment.pdf",
    "company/Infosys_SP_DSE_Assessment_2.pdf",
    "company/Infosys_SP_DSE_Assessment_3.pdf",
    "company/Infosys_SP_DSE_Assessment_4.pdf",
    "company/Infosys_SP_DSE_Assessment_5.pdf",
    "company/Infosys_SP_DSE_Assessment_6.pdf",
    "company/Infosys_SP_DSE_Assessment_7.pdf",
    "company/Infosys_SP_DSE_Assessment_8.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_1.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_2.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_3.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_4.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_5.pdf",
  ];
  for (const prev of priorKeys) {
    const res = await getPrivateCloudNote(prev);
    if (!res || res.statusCode !== 200 || !res.contentLength) {
      throw new Error(`Prior PDF missing or damaged on R2: ${prev}`);
    }
    console.log(`✓ Prior PDF intact on R2: ${prev} (${res.contentLength} bytes)`);
  }

  console.log("\n=========================================================");
  console.log("  ALL INTERVIEW EXPERIENCE 6 VERIFICATIONS PASSED! ✓");
  console.log("=========================================================");
}

verify().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
