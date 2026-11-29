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

  console.log("=========================================================");
  console.log("  Infosys SP/DSE Interview Experience 1 PDF Verification");
  console.log("=========================================================");

  // 1. Verify local file
  const localPdfPath = path.resolve("protected_notes/Infosys_SP_DSE_Interview_Experience_1.pdf");
  if (!fs.existsSync(localPdfPath)) {
    throw new Error("Missing local PDF at " + localPdfPath);
  }
  const fileBytes = fs.readFileSync(localPdfPath);
  console.log(`✓ Local PDF exists: ${(fileBytes.length / 1024).toFixed(1)} KB`);

  const pdfDoc = await PDFDocument.load(fileBytes);
  const pageCount = pdfDoc.getPageCount();
  console.log(`✓ PDF loaded successfully with ${pageCount} pages`);
  if (pageCount !== 3) {
    throw new Error(`Expected exactly 3 pages, got ${pageCount}`);
  }

  // 2. Verify R2 fetch
  console.log("\nTesting Cloudflare R2 fetch...");
  const cloudRes = await getPrivateCloudNote("company/Infosys_SP_DSE_Interview_Experience_1.pdf");
  if (!cloudRes) {
    throw new Error("Failed to fetch Infosys_SP_DSE_Interview_Experience_1.pdf from R2!");
  }
  console.log(`✓ Successfully fetched from R2 (Status: ${cloudRes.statusCode}, ContentLength: ${cloudRes.contentLength})`);
  if (cloudRes.contentLength !== fileBytes.length) {
    throw new Error(`R2 size mismatch: expected ${fileBytes.length}, got ${cloudRes.contentLength}`);
  }

  // 3. Test HTTP Range request on R2
  console.log("\nTesting Range request on R2...");
  const rangeRes = await getPrivateCloudNote("company/Infosys_SP_DSE_Interview_Experience_1.pdf", "bytes=0-1023");
  if (!rangeRes || rangeRes.statusCode !== 206) {
    throw new Error(`Expected HTTP 206 Partial Content for range request, got ${rangeRes?.statusCode}`);
  }
  console.log(`✓ Range request successful: ${rangeRes.contentRange} (Length: ${rangeRes.contentLength})`);

  // 4. Verify all 6 sections and topics are present
  console.log("\nVerifying exact questions and sections...");
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.js");
  const doc = await pdfjs.getDocument({ data: new Uint8Array(fileBytes) }).promise;

  const expectedQuestions = [
    // Section 1
    "Bit Manipulation",
    "Greedy combined with Sliding Window",
    // Section 2
    "Maximum Product Subarray",
    "Rotten Oranges",
    // Section 3
    "Joining three database tables.",
    "Handling duplicate salaries and retrieving recent records.",
    "Transaction management using COMMIT and ROLLBACK.",
    // Section 4
    "Redis integration.",
    "Asynchronous background tasks.",
    "File downloads.",
    "Project architecture.",
    // Section 5
    "Explain the diamond problem.",
    "What is the difference between static and dynamic polymorphism?",
    // Section 6
    "Explain SOLID principles and their practical implementation.",
    "Explain the high-level architecture of your project.",
    "what is CAP theorem",
  ];

  let fullPdfText = "";
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent();
    fullPdfText += " " + content.items.map((i: any) => i.str).join(" ");
  }

  for (const q of expectedQuestions) {
    if (!fullPdfText.includes(q)) {
      throw new Error(`PDF missing question/topic: "${q}"`);
    }
    console.log(`✓ Found topic: "${q}"`);
  }

  console.log("\n=========================================================");
  console.log("  ALL INTERVIEW PDF VERIFICATIONS PASSED SUCCESSFULLY! ✓");
  console.log("=========================================================");
}

verify().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
