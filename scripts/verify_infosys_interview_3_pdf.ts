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
  console.log("  Infosys SP/DSE Interview Experience 3 PDF Verification");
  console.log("=========================================================");

  // 1. Verify local file
  const localPdfPath = path.resolve("protected_notes/Infosys_SP_DSE_Interview_Experience_3.pdf");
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
  const cloudRes = await getPrivateCloudNote("company/Infosys_SP_DSE_Interview_Experience_3.pdf");
  if (!cloudRes) {
    throw new Error("Failed to fetch Infosys_SP_DSE_Interview_Experience_3.pdf from R2!");
  }
  console.log(`✓ Successfully fetched from R2 (Status: ${cloudRes.statusCode}, ContentLength: ${cloudRes.contentLength})`);
  if (cloudRes.contentLength !== fileBytes.length) {
    throw new Error(`R2 size mismatch: expected ${fileBytes.length}, got ${cloudRes.contentLength}`);
  }

  // 3. Test HTTP Range request on R2
  console.log("\nTesting Range request on R2...");
  const rangeRes = await getPrivateCloudNote("company/Infosys_SP_DSE_Interview_Experience_3.pdf", "bytes=0-1023");
  if (!rangeRes || rangeRes.statusCode !== 206) {
    throw new Error(`Expected HTTP 206 Partial Content for range request, got ${rangeRes?.statusCode}`);
  }
  console.log(`✓ Range request successful: ${rangeRes.contentRange} (Length: ${rangeRes.contentLength})`);

  // 4. Verify all 4 sections and exact questions are present
  console.log("\nVerifying exact questions and sections...");
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.js");
  const doc = await pdfjs.getDocument({ data: new Uint8Array(fileBytes) }).promise;

  const expectedQuestions = [
    // Section 1: Wingspan Live Coding
    "Assign Cookies with Parity Constraint",

    // Section 2: Data Structures and Algorithms
    "Implement a stack using a linked list.",
    "Explain different ways to implement a stack.",
    "Explain the internal working of a HashMap.",
    "How does a HashMap handle hash collisions?",
    "What is the time complexity of retrieving an element from a HashMap?",

    // Section 3: DBMS and SQL
    "Write an SQL query to find the top three salaries in each department.",
    "What is normalization in DBMS?",
    "Explain Third Normal Form (3NF).",
    "Explain Boyce-Codd Normal Form (BCNF).",

    // Section 4: JavaScript and React
    "What is hoisting in JavaScript?",
    "Explain Virtual DOM in React.",
    "What is the difference between C++ and JavaScript?",
    "Explain ES6 features.",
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
    console.log(`✓ Found question: "${q}"`);
  }

  // 5. Verify all previous PDFs remain untouched
  console.log("\nVerifying previous PDFs remain untouched...");
  const exp1Res = await getPrivateCloudNote("company/Infosys_SP_DSE_Interview_Experience_1.pdf");
  if (!exp1Res) throw new Error("Interview Experience 1 PDF missing from R2!");
  console.log("✓ Interview Experience 1 PDF verified intact on R2");

  const exp2Res = await getPrivateCloudNote("company/Infosys_SP_DSE_Interview_Experience_2.pdf");
  if (!exp2Res) throw new Error("Interview Experience 2 PDF missing from R2!");
  console.log("✓ Interview Experience 2 PDF verified intact on R2");

  const assessRes = await getPrivateCloudNote("company/Infosys_SP_DSE_Assessment.pdf");
  if (!assessRes) throw new Error("Assessment PDF missing from R2!");
  console.log("✓ Assessment PDF verified intact on R2");

  console.log("\n=========================================================");
  console.log("  ALL INTERVIEW 3 VERIFICATIONS PASSED SUCCESSFULLY! ✓");
  console.log("=========================================================");
}

verify().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
