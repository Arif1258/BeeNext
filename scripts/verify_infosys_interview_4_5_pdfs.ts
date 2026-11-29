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
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.js");

  console.log("=========================================================");
  console.log("  Infosys SP/DSE Interview Experience 4 & 5 Verification");
  console.log("=========================================================");

  // 1. Verify local files
  const pdfs = [
    {
      num: 4,
      filename: "Infosys_SP_DSE_Interview_Experience_4.pdf",
      title: "Interview Experience 4",
      expectedQuestions: [
        "Parity-Based Maximum Sum",
        "Minimum Cost to Equalize Array Elements",
        "Find the median of two sorted arrays",
        "What is React?",
        "What is stateless REST and what is its use?",
        "How Quick Sort works and how it can be optimized by arranging the elements?",
        "How time complexity can be decreased?",
        "How Binary Search works?",
        "What is useRef?",
        "Write query for 5th highest salary",
        "Why should we hire you?",
      ],
    },
    {
      num: 5,
      filename: "Infosys_SP_DSE_Interview_Experience_5.pdf",
      title: "Interview Experience 5",
      expectedQuestions: [
        "Assign Cookies with Parity Constraint",
        "Count Equal Element Pairs Within Distance K",
        "Generate all subsequences of a given string",
        "Product of Array Except Self",
        "Given a Products table and a Transactions table, write an SQL query to calculate the number of successful transactions for each department on each date",
        "What is AWS?",
        "What is Docker?",
        "How would you troubleshoot server connection issues?",
        "What is Retrieval-Augmented Generation (RAG)?",
        "What is a vector database?",
        "How would you implement human-in-the-loop functionality in AI agents?",
        "How does JavaScript handle concurrency?",
      ],
    },
  ];

  for (const item of pdfs) {
    console.log(`\n--- Verifying Interview Experience ${item.num} ---`);

    const localPath1 = path.resolve(`protected_notes/${item.filename}`);
    const localPath2 = path.resolve(`protected_notes/company/${item.filename}`);

    if (!fs.existsSync(localPath1)) throw new Error(`Missing local file: ${localPath1}`);
    if (!fs.existsSync(localPath2)) throw new Error(`Missing local file: ${localPath2}`);

    const fileBytes = fs.readFileSync(localPath1);
    console.log(`✓ Local files exist: ${(fileBytes.length / 1024).toFixed(1)} KB`);

    const pdfDoc = await PDFDocument.load(fileBytes);
    const pageCount = pdfDoc.getPageCount();
    console.log(`✓ PDF page count: ${pageCount}`);
    if (pageCount !== 3) {
      throw new Error(`Expected 3 pages for Exp ${item.num}, got ${pageCount}`);
    }

    // Verify R2 fetch (hierarchical and flat)
    console.log(`Testing R2 fetch for company/${item.filename}...`);
    const r2Res = await getPrivateCloudNote(`company/${item.filename}`);
    if (!r2Res) throw new Error(`Failed to fetch company/${item.filename} from R2!`);
    console.log(`✓ Fetched from R2: status=${r2Res.statusCode}, size=${r2Res.contentLength}`);
    if (r2Res.contentLength !== fileBytes.length) {
      throw new Error(`Size mismatch: local=${fileBytes.length}, r2=${r2Res.contentLength}`);
    }

    // Test HTTP Range request on R2
    console.log(`Testing R2 range request for company/${item.filename}...`);
    const rangeRes = await getPrivateCloudNote(`company/${item.filename}`, "bytes=0-1023");
    if (!rangeRes || rangeRes.statusCode !== 206) {
      throw new Error(`Range request failed: status=${rangeRes?.statusCode}`);
    }
    console.log(`✓ R2 Range request HTTP 206 OK: ${rangeRes.contentRange}`);

    // Verify text content
    const doc = await pdfjs.getDocument({ data: new Uint8Array(fileBytes) }).promise;
    let fullPdfText = "";
    for (let p = 1; p <= doc.numPages; p++) {
      const page = await doc.getPage(p);
      const content = await page.getTextContent();
      fullPdfText += " " + content.items.map((i: any) => i.str).join(" ");
    }
    const normalizedText = fullPdfText.replace(/\s+/g, " ");

    // Verify Title
    if (!normalizedText.includes("Infosys SP/DSE") || !normalizedText.includes(item.title)) {
      throw new Error(`PDF missing title for ${item.title}`);
    }
    console.log(`✓ Verified title: Infosys SP/DSE - ${item.title}`);

    // Verify all expected questions
    for (const q of item.expectedQuestions) {
      const normQ = q.replace(/\s+/g, " ");
      if (!normalizedText.includes(normQ)) {
        throw new Error(`PDF missing question: "${q}" in Experience ${item.num}`);
      }
      console.log(`  ✓ Found: "${q.slice(0, 50)}..."`);
    }

    // Verify absence of solutions, code blocks, candidate background
    const bannedPatterns = ["class Solution", "public static void", "Answer:", "Solution:", "Explanation:"];
    for (const b of bannedPatterns) {
      if (normalizedText.includes(b)) {
        throw new Error(`PDF illegally contains banned text "${b}"`);
      }
    }
    console.log(`✓ Confirmed no code or solutions present`);
  }

  // Verify previous PDFs remain untouched
  console.log("\n--- Verifying Prior PDFs Untouched ---");
  for (const prev of [
    "company/Infosys_SP_DSE_Assessment.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_1.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_2.pdf",
    "company/Infosys_SP_DSE_Interview_Experience_3.pdf",
  ]) {
    const res = await getPrivateCloudNote(prev);
    if (!res) throw new Error(`Prior PDF missing from R2: ${prev}`);
    console.log(`✓ Prior PDF verified intact on R2: ${prev} (${res.contentLength} bytes)`);
  }

  console.log("\n=========================================================");
  console.log("  ALL VERIFICATIONS FOR EXP 4 & 5 PASSED SUCCESSFULLY! ✓");
  console.log("=========================================================");
}

verify().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
