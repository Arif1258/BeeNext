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
  console.log("=================================================");
  console.log("  Infosys SP/DSE Assessment PDF Verification");
  console.log("=================================================");

  // 1. Verify local file
  const localPdfPath = path.resolve("protected_notes/Infosys_SP_DSE_Assessment.pdf");
  if (!fs.existsSync(localPdfPath)) {
    throw new Error("Missing local PDF at " + localPdfPath);
  }
  const fileBytes = fs.readFileSync(localPdfPath);
  console.log(`✓ Local PDF exists: ${(fileBytes.length / 1024).toFixed(1)} KB`);

  const pdfDoc = await PDFDocument.load(fileBytes);
  const pageCount = pdfDoc.getPageCount();
  console.log(`✓ PDF loaded successfully with ${pageCount} pages`);
  if (pageCount !== 9) {
    throw new Error(`Expected exactly 9 pages, got ${pageCount}`);
  }

  // 2. Verify R2 private cloud note streaming
  console.log("\nTesting Cloudflare R2 fetch...");
  const cloudRes = await getPrivateCloudNote("company/Infosys_SP_DSE_Assessment.pdf");
  if (!cloudRes) {
    throw new Error("Failed to fetch Infosys_SP_DSE_Assessment.pdf from R2!");
  }
  console.log(`✓ Successfully fetched from R2 (Status: ${cloudRes.statusCode}, ContentLength: ${cloudRes.contentLength})`);
  if (cloudRes.contentLength !== fileBytes.length) {
    throw new Error(`R2 size mismatch: expected ${fileBytes.length}, got ${cloudRes.contentLength}`);
  }

  // 3. Test HTTP Range request on R2
  console.log("\nTesting Range request on R2...");
  const rangeRes = await getPrivateCloudNote("company/Infosys_SP_DSE_Assessment.pdf", "bytes=0-1023");
  if (!rangeRes || rangeRes.statusCode !== 206) {
    throw new Error(`Expected HTTP 206 Partial Content for range request, got ${rangeRes?.statusCode}`);
  }
  console.log(`✓ Range request successful: ${rangeRes.contentRange} (Length: ${rangeRes.contentLength})`);

  // 4. Verify text content across all 4 questions in original order
  console.log("\nVerifying question structure and content...");
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.js");
  const doc = await pdfjs.getDocument({ data: new Uint8Array(fileBytes) }).promise;

  const expectedHeadings = [
    { page: 2, text: "1. Tree Beauty Problem", diff: "Easy" },
    { page: 3, text: "1. Tree Beauty Problem — Optimal Solution", lang: "Java" },
    { page: 4, text: "2. Good Subsequence with GCD Problem", diff: "Medium" },
    { page: 5, text: "2. Good Subsequence with GCD Problem — Optimal Solution", lang: "Java" },
    { page: 6, text: "3. Longest Non-Decreasing Subsequence with XOR", diff: "Hard" },
    { page: 7, text: "3. Longest Non-Decreasing Subsequence with XOR — Optimal Solution", lang: "Java" },
    { page: 8, text: "4. Tree Edge Flipping with Pattern Matching", diff: "Hard" },
    { page: 9, text: "4. Tree Edge Flipping with Pattern Matching — Optimal Solution", lang: "Java" },
  ];

  for (const exp of expectedHeadings) {
    const page = await doc.getPage(exp.page);
    const textContent = await page.getTextContent();
    const fullText = textContent.items.map((i: any) => i.str).join(" ");
    if (!fullText.includes(exp.text)) {
      throw new Error(`Page ${exp.page} missing heading: "${exp.text}"`);
    }
    if (exp.diff && !fullText.includes(exp.diff)) {
      throw new Error(`Page ${exp.page} missing difficulty badge: "${exp.diff}"`);
    }
    if (exp.lang && !fullText.includes("Java • Accepted")) {
      throw new Error(`Page ${exp.page} missing accepted badge`);
    }
    console.log(`✓ Page ${exp.page} verified: "${exp.text}" [${exp.diff || exp.lang}]`);
  }

  console.log("\n=================================================");
  console.log("  ALL VERIFICATIONS PASSED SUCCESSFULLY! ✓");
  console.log("=================================================");
}

verify().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
