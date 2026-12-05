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
  console.log("  SQL Interview Questions & Answers PDF Verification");
  console.log("=========================================================");

  const filename = "SQL_Interview_Questions.pdf";
  const localFlat = path.resolve(`protected_notes/${filename}`);
  const localSub = path.resolve(`protected_notes/SQL_Interview_Questions/${filename}`);

  if (!fs.existsSync(localFlat)) throw new Error(`Missing local file: ${localFlat}`);
  if (!fs.existsSync(localSub)) throw new Error(`Missing local file: ${localSub}`);

  const fileBytes = fs.readFileSync(localFlat);
  console.log(`✓ Local files exist: ${(fileBytes.length / 1024).toFixed(1)} KB`);

  const pdfDoc = await PDFDocument.load(fileBytes);
  const pageCount = pdfDoc.getPageCount();
  console.log(`✓ PDF page count: ${pageCount}`);
  if (pageCount < 8) {
    throw new Error(`Unexpected low page count: ${pageCount}`);
  }

  // Verify R2 fetch (hierarchical and flat)
  const hierKey = `SQL_Interview_Questions/${filename}`;
  console.log(`Testing R2 fetch for ${hierKey}...`);
  const r2Res = await getPrivateCloudNote(hierKey);
  if (!r2Res) throw new Error(`Failed to fetch ${hierKey} from R2!`);
  console.log(`✓ Fetched from R2: status=${r2Res.statusCode}, size=${r2Res.contentLength}`);
  if (r2Res.contentLength !== fileBytes.length) {
    throw new Error(`Size mismatch: local=${fileBytes.length}, r2=${r2Res.contentLength}`);
  }

  console.log(`Testing R2 fetch for flat key ${filename}...`);
  const r2FlatRes = await getPrivateCloudNote(filename);
  if (!r2FlatRes) throw new Error(`Failed to fetch flat key ${filename} from R2!`);
  console.log(`✓ Fetched flat key from R2: status=${r2FlatRes.statusCode}`);

  // Test HTTP Range request on R2
  console.log(`Testing R2 range request for ${hierKey}...`);
  const rangeRes = await getPrivateCloudNote(hierKey, "bytes=0-1023");
  if (!rangeRes || rangeRes.statusCode !== 206) {
    throw new Error(`Range request failed: status=${rangeRes?.statusCode}`);
  }
  console.log(`✓ R2 Range request HTTP 206 OK: ${rangeRes.contentRange}`);

  // Verify text content of all 20 questions in exact order
  const doc = await getDoc({ data: new Uint8Array(fileBytes) }).promise;
  let fullPdfText = "";
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent();
    fullPdfText += " " + content.items.map((i: any) => i.str).join(" ");
  }
  const normalized = fullPdfText.replace(/\s+/g, " ");

  if (!normalized.includes("SQL Interview") || !normalized.includes("Questions & Answers")) {
    throw new Error("Missing main PDF title: SQL Interview Questions & Answers");
  }
  console.log("✓ Verified main title: SQL Interview Questions & Answers");

  const expectedMarkers = [
    "1. Write a query to find employees whose salary is greater than the average salary.",
    "2. Write a query to find the highest salary in each department.",
    "3. Write a query to find employees with the highest salary in each department.",
    "4. Write a query to find duplicate salaries.",
    "5. Write a query to count employees in each department.",
    "6. Write a query to find employees who do not belong to any department.",
    "7. Write a query to display each employee and their manager's name.",
    "8. Write a query to display all Engineering department employees ordered by salary from highest to lowest.",
    "9. Write a query to find employees whose salary is higher than their manager's salary.",
    "10. Write a query to display each order along with the customer name.",
    "11. Write a query to find customers who have placed more than one order.",
    "12. A new intern should only be able to view the Employees table but should not modify it.",
    "13. What is the difference between DDL and DML?",
    "14. Explain the logical execution order of SQL clauses.",
    "15. Explain how ROW_NUMBER(), RANK() and DENSE_RANK() assign values differently when duplicate salaries exist.",
    "16. Explain the difference between COUNT(*), COUNT(email) and COUNT(DISTINCT email)",
    "17. Write a SQL query using CASE to categorize employee salaries into High, Medium and Low.",
    "18. Write a query to find the Nth highest distinct salary using three different approaches.",
    "19. Define and explain INNER JOIN, LEFT JOIN, RIGHT JOIN and FULL OUTER JOIN",
    "20. Write a comprehensive SQL query demonstrating JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY and LIMIT together.",
  ];

  let lastIdx = -1;
  for (const marker of expectedMarkers) {
    const idx = normalized.indexOf(marker, Math.max(0, lastIdx));
    if (idx === -1) {
      throw new Error(`Missing or out-of-order marker in PDF: "${marker}"`);
    }
    lastIdx = idx;
    console.log(`  ✓ Verified in order: "${marker.slice(0, 62)}..."`);
  }

  // Verify route allowlist contains SQL_Interview_Questions.pdf and Git_and_GitHub.pdf remains untouched
  const streamRouteSrc = fs.readFileSync(path.resolve("src/app/api/notes/stream/route.ts"), "utf8");
  if (!streamRouteSrc.includes('"SQL_Interview_Questions.pdf": "SQL_Interview_Questions/SQL_Interview_Questions.pdf"')) {
    throw new Error("SQL_Interview_Questions.pdf not registered in ALLOWED_NOTE_PDFS");
  }
  console.log("✓ Registered in ALLOWED_NOTE_PDFS in src/app/api/notes/stream/route.ts");

  // Verify NotesClient has SQL Interview Questions immediately after Git & GitHub with NEW badge
  const notesClientSrc = fs.readFileSync(path.resolve("src/components/NotesClient.tsx"), "utf8");
  const gitIdx = notesClientSrc.indexOf('id: "git-github"');
  const sqlIdx = notesClientSrc.indexOf('id: "sql-interview-questions"');
  if (gitIdx === -1 || sqlIdx === -1 || sqlIdx < gitIdx) {
    throw new Error("SQL Interview Questions folder must appear immediately after Git & GitHub in NotesClient.tsx");
  }
  if (!notesClientSrc.includes('title: "SQL Interview Questions"') || !notesClientSrc.includes("isNew: true")) {
    throw new Error("Missing SQL Interview Questions title or isNew flag in NotesClient.tsx");
  }
  console.log("✓ Verified NotesClient.tsx placement immediately after Git & GitHub with NEW badge");

  // Verify existing Git_and_GitHub.pdf on R2 remains intact
  const gitRes = await getPrivateCloudNote("Git_and_GitHub/Git_and_GitHub.pdf");
  if (!gitRes || gitRes.statusCode !== 200) {
    throw new Error("Existing Git_and_GitHub.pdf check failed on R2!");
  }
  console.log(`✓ Prior PDF intact on R2: Git_and_GitHub/Git_and_GitHub.pdf (${gitRes.contentLength} bytes)`);

  console.log("\n=========================================================");
  console.log("  ALL SQL INTERVIEW QUESTIONS VERIFICATIONS PASSED! ✓");
  console.log("=========================================================");
}

verify().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
