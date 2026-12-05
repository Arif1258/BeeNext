import fs from "fs";
import path from "path";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { TCS_NQT_INTERVIEW_EXPERIENCES } from "./tcs_nqt_interview_data.mjs";

// Strictly Red and Black on White background — matching BeeNext TCS NQT 2027 PDFs
const cRed = rgb(0.89, 0.14, 0.19); // #E3242B BeeNext signature red
const cBlack = rgb(0.05, 0.05, 0.05);
const cWhite = rgb(1, 1, 1);

const PAGE_W = 595.28; // A4 width
const PAGE_H = 841.89; // A4 height
const MARGIN_X = 42;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const TOP_Y = PAGE_H - 62;
const MIN_Y = 58;

function assertAscii(value, context) {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code !== 9 && code !== 10 && code !== 13 && (code < 32 || code > 126)) {
      throw new Error(`Non-WinAnsi character U+${code.toString(16).toUpperCase()} in ${context}`);
    }
  }
}

function wrapText(text, font, fontSize, maxWidth) {
  const paragraphs = String(text).replace(/\r\n/g, "\n").split("\n");
  const allLines = [];
  for (const para of paragraphs) {
    if (para === "") {
      allLines.push("");
      continue;
    }
    const words = para.split(" ");
    let currentLine = "";
    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (font.widthOfTextAtSize(testLine, fontSize) <= maxWidth) {
        currentLine = testLine;
      } else {
        if (currentLine) {
          allLines.push(currentLine);
          currentLine = "";
        }
        if (font.widthOfTextAtSize(word, fontSize) <= maxWidth) {
          currentLine = word;
        } else {
          let chunk = "";
          for (let i = 0; i < word.length; i++) {
            const ch = word[i];
            if (font.widthOfTextAtSize(chunk + ch, fontSize) <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) allLines.push(chunk);
              chunk = ch;
            }
          }
          currentLine = chunk;
        }
      }
    }
    if (currentLine) allLines.push(currentLine);
  }
  return allLines;
}

async function generateExperiencePdf(exp) {
  assertAscii(JSON.stringify(exp), exp.id);

  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const pages = [];
  function createPage() {
    const p = pdfDoc.addPage([PAGE_W, PAGE_H]);
    p.drawRectangle({ x: 0, y: 0, width: PAGE_W, height: PAGE_H, color: cWhite });
    pages.push(p);
    return p;
  }

  const totalQuestions = exp.sections.reduce((acc, s) => acc + s.questions.length, 0);

  // ==========================================
  // PAGE 1: COVER PAGE (Consistent with TCS NQT 2027 PDFs)
  // ==========================================
  {
    const cover = createPage();
    cover.drawRectangle({
      x: MARGIN_X,
      y: 62,
      width: CONTENT_W,
      height: PAGE_H - 104,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 1,
    });
    cover.drawRectangle({
      x: MARGIN_X,
      y: PAGE_H - 46,
      width: CONTENT_W,
      height: 4,
      color: cRed,
    });

    // Logo
    let y = PAGE_H - 92;
    cover.drawText("BEE", { x: MARGIN_X + 20, y, size: 22, font: fontBold, color: cBlack });
    cover.drawText("NEXT", { x: MARGIN_X + 67, y, size: 22, font: fontBold, color: cRed });
    const badge = "COMPANY PREPARATION SERIES";
    const bw = fontBold.widthOfTextAtSize(badge, 9);
    cover.drawText(badge, {
      x: PAGE_W - MARGIN_X - 20 - bw,
      y: y + 5,
      size: 9,
      font: fontBold,
      color: cBlack,
    });

    y -= 20;
    cover.drawLine({
      start: { x: MARGIN_X + 20, y },
      end: { x: PAGE_W - MARGIN_X - 20, y },
      thickness: 0.8,
      color: cBlack,
    });

    y -= 34;
    cover.drawText("TCS NQT - 2027", {
      x: MARGIN_X + 20,
      y,
      size: 20,
      font: fontBold,
      color: cBlack,
    });

    y -= 24;
    const subHeading = `Interview Experience: ${exp.shortTitle}`;
    const titleLines = wrapText(subHeading, fontBold, 14, CONTENT_W - 40);
    for (const line of titleLines) {
      cover.drawText(line, { x: MARGIN_X + 20, y, size: 14, font: fontBold, color: cRed });
      y -= 18;
    }

    y -= 8;
    cover.drawRectangle({
      x: MARGIN_X + 20,
      y: y - 24,
      width: CONTENT_W - 40,
      height: 24,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.75,
    });
    cover.drawText(
      `Role: ${exp.roleName}   |   Categories: ${exp.sections.length}   |   Total Questions: ${totalQuestions}   |   Format: Questions Only`,
      {
        x: MARGIN_X + 30,
        y: y - 16,
        size: 8.4,
        font: fontBold,
        color: cBlack,
      }
    );

    y -= 44;
    cover.drawText("COVERED ROUNDS & QUESTION CATEGORIES", {
      x: MARGIN_X + 20,
      y,
      size: 9.5,
      font: fontBold,
      color: cRed,
    });
    y -= 18;

    for (const sec of exp.sections) {
      const label = `${sec.heading}  (${sec.questions.length} ${sec.questions.length === 1 ? "Question" : "Questions"})`;
      const lines = wrapText(label, fontRegular, 9.2, CONTENT_W - 48);
      for (const l of lines) {
        cover.drawText(l, { x: MARGIN_X + 24, y, size: 9.2, font: fontRegular, color: cBlack });
        y -= 16;
      }
    }

    y -= 10;
    cover.drawText("ASSESSMENT SUMMARY", {
      x: MARGIN_X + 20,
      y,
      size: 9.5,
      font: fontBold,
      color: cRed,
    });
    y -= 16;

    for (const row of exp.processOverview.slice(0, 3)) {
      const text = `${row.label}: ${row.value}`;
      const lines = wrapText(text, fontRegular, 8.6, CONTENT_W - 48);
      for (const l of lines) {
        cover.drawText(l, { x: MARGIN_X + 24, y, size: 8.6, font: fontRegular, color: cBlack });
        y -= 13;
      }
      y -= 4;
    }

    // Editorial Notice Box at bottom of cover page
    cover.drawRectangle({
      x: MARGIN_X + 20,
      y: 80,
      width: CONTENT_W - 40,
      height: 58,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.75,
    });
    cover.drawRectangle({
      x: MARGIN_X + 20,
      y: 80,
      width: 3,
      height: 58,
      color: cRed,
    });
    cover.drawText("EDITORIAL FORMAT & DISCLAIMER", {
      x: MARGIN_X + 30,
      y: 124,
      size: 8.2,
      font: fontBold,
      color: cRed,
    });
    cover.drawText(
      "This guide compiles externally reported campus interview questions organized into BeeNext's structured format.",
      { x: MARGIN_X + 30, y: 110, size: 8, font: fontRegular, color: cBlack }
    );
    cover.drawText(
      "Designed strictly as a question-only practice checklist (answers and personal narratives are omitted).",
      { x: MARGIN_X + 30, y: 98, size: 8, font: fontRegular, color: cBlack }
    );
    cover.drawText(
      "Reference attribution is documented at the end of this guide. Not presented as a BeeNext firsthand experience.",
      { x: MARGIN_X + 30, y: 86, size: 7.8, font: fontRegular, color: cBlack }
    );
  }

  // ==========================================
  // CONTENT PAGES
  // ==========================================
  let page = createPage();
  let y = TOP_Y;

  const ensureSpace = (needed) => {
    if (y - needed < MIN_Y) {
      page = createPage();
      y = TOP_Y;
    }
  };

  // Document Section Title
  page.drawText(`${exp.title} - Question Bank`, {
    x: MARGIN_X,
    y: y - 10,
    size: 13.5,
    font: fontBold,
    color: cRed,
  });
  y -= 18;
  page.drawText(exp.summary, {
    x: MARGIN_X,
    y: y - 8,
    size: 9.2,
    font: fontRegular,
    color: cBlack,
  });
  y -= 16;
  page.drawLine({
    start: { x: MARGIN_X, y },
    end: { x: PAGE_W - MARGIN_X, y },
    thickness: 1,
    color: cRed,
  });
  y -= 16;

  // Assessment & Round Details Box
  {
    const rowLayouts = exp.processOverview.map((row) => {
      const labelText = `${row.label}: `;
      const lines = wrapText(`${labelText}${row.value}`, fontRegular, 9, CONTENT_W - 24);
      return { label: row.label, value: row.value, lines };
    });

    const totalLines = rowLayouts.reduce((s, r) => s + r.lines.length, 0);
    const boxH = 26 + totalLines * 12.2 + rowLayouts.length * 4 + 8;
    ensureSpace(boxH + 10);

    page.drawRectangle({
      x: MARGIN_X,
      y: y - boxH,
      width: CONTENT_W,
      height: boxH,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.9,
    });
    page.drawRectangle({
      x: MARGIN_X,
      y: y - 22,
      width: CONTENT_W,
      height: 22,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.75,
    });
    page.drawRectangle({
      x: MARGIN_X,
      y: y - 22,
      width: 3,
      height: 22,
      color: cRed,
    });
    page.drawText("ASSESSMENT & INTERVIEW ROUND DETAILS", {
      x: MARGIN_X + 12,
      y: y - 14.5,
      size: 9,
      font: fontBold,
      color: cRed,
    });

    let by = y - 34;
    for (const row of rowLayouts) {
      for (let li = 0; li < row.lines.length; li++) {
        const line = row.lines[li];
        if (li === 0) {
          const prefix = `${row.label}:`;
          if (line.startsWith(prefix)) {
            const rest = line.slice(prefix.length);
            const pw = fontBold.widthOfTextAtSize(prefix, 9);
            page.drawText(prefix, { x: MARGIN_X + 12, y: by, size: 9, font: fontBold, color: cBlack });
            page.drawText(rest, { x: MARGIN_X + 12 + pw, y: by, size: 9, font: fontRegular, color: cBlack });
          } else {
            page.drawText(line, { x: MARGIN_X + 12, y: by, size: 9, font: fontRegular, color: cBlack });
          }
        } else {
          page.drawText(line, { x: MARGIN_X + 12, y: by, size: 9, font: fontRegular, color: cBlack });
        }
        by -= 12.2;
      }
      by -= 4;
    }

    y -= boxH + 18;
  }

  // Sections & Continuous Numbered Questions
  let qCounter = 1;
  for (const sec of exp.sections) {
    // Keep section heading together with at least the first question
    const firstQ = sec.questions[0] || "";
    const firstQLines = wrapText(firstQ, fontRegular, 9.4, CONTENT_W - 36);
    ensureSpace(34 + firstQLines.length * 13 + 10);

    page.drawText(sec.heading, {
      x: MARGIN_X,
      y: y - 9,
      size: 11.2,
      font: fontBold,
      color: cRed,
    });
    y -= 16;
    page.drawLine({
      start: { x: MARGIN_X, y },
      end: { x: PAGE_W - MARGIN_X, y },
      thickness: 0.75,
      color: cRed,
    });
    y -= 13;

    for (const question of sec.questions) {
      const qLabel = `Q${qCounter}.`;
      const labelW = Math.max(26, fontBold.widthOfTextAtSize(qLabel, 9.4) + 6);
      const qLines = wrapText(question, fontRegular, 9.4, CONTENT_W - labelW - 4);
      const blockH = qLines.length * 13 + 6;
      ensureSpace(blockH);

      page.drawText(qLabel, {
        x: MARGIN_X + 2,
        y: y - 8,
        size: 9.4,
        font: fontBold,
        color: cRed,
      });

      for (const line of qLines) {
        page.drawText(line, {
          x: MARGIN_X + labelW,
          y: y - 8,
          size: 9.4,
          font: fontRegular,
          color: cBlack,
        });
        y -= 13;
      }
      y -= 5;
      qCounter++;
    }

    y -= 8;
  }

  // Small Source Attribution Box at the End of PDF
  {
    const attrLines = [
      "Compiled and structured in BeeNext's question-only preparation format for revision purposes.",
      "Reference Source: Externally reported community interview experience on takeuforward.org.",
      "This document does not claim firsthand BeeNext interview authorship.",
    ];
    const boxH = 54;
    ensureSpace(boxH + 10);
    y -= 6;

    page.drawRectangle({
      x: MARGIN_X,
      y: y - boxH,
      width: CONTENT_W,
      height: boxH,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.75,
    });
    page.drawRectangle({
      x: MARGIN_X,
      y: y - boxH,
      width: 3,
      height: boxH,
      color: cRed,
    });
    page.drawText("SOURCE ATTRIBUTION", {
      x: MARGIN_X + 12,
      y: y - 14,
      size: 8.2,
      font: fontBold,
      color: cRed,
    });
    let ay = y - 26;
    for (const line of attrLines) {
      page.drawText(line, { x: MARGIN_X + 12, y: ay, size: 7.9, font: fontRegular, color: cBlack });
      ay -= 11;
    }
  }

  // ==========================================
  // HEADERS & FOOTERS ACROSS ALL PAGES (Exact match to TCS NQT 2027 PDFs)
  // ==========================================
  const totalPages = pages.length;
  let rightHeader = `TCS NQT - 2027 • INTERVIEW • ${exp.shortTitle.toUpperCase()}`;
  while (fontBold.widthOfTextAtSize(rightHeader, 8) > CONTENT_W - 95 && rightHeader.length > 20) {
    rightHeader = rightHeader.slice(0, -4) + "...";
  }

  for (let i = 0; i < totalPages; i++) {
    const p = pages[i];
    const pageNum = i + 1;

    if (i > 0) {
      p.drawText("BEE", { x: MARGIN_X, y: PAGE_H - 35, size: 11.5, font: fontBold, color: cBlack });
      p.drawText("NEXT", { x: MARGIN_X + 24, y: PAGE_H - 35, size: 11.5, font: fontBold, color: cRed });

      const hw = fontBold.widthOfTextAtSize(rightHeader, 8);
      p.drawText(rightHeader, {
        x: PAGE_W - MARGIN_X - hw,
        y: PAGE_H - 34,
        size: 8,
        font: fontBold,
        color: cBlack,
      });

      p.drawLine({
        start: { x: MARGIN_X, y: PAGE_H - 44 },
        end: { x: PAGE_W - MARGIN_X, y: PAGE_H - 44 },
        thickness: 0.75,
        color: cBlack,
      });
    }

    p.drawLine({
      start: { x: MARGIN_X, y: 46 },
      end: { x: PAGE_W - MARGIN_X, y: 46 },
      thickness: 0.75,
      color: cBlack,
    });
    p.drawText("BEENEXT • TCS NQT - 2027 Placement Preparation", {
      x: MARGIN_X,
      y: 32,
      size: 8,
      font: fontRegular,
      color: cBlack,
    });
    const pageStr = `Page ${pageNum} of ${totalPages}`;
    const pw = fontBold.widthOfTextAtSize(pageStr, 8);
    p.drawText(pageStr, {
      x: PAGE_W - MARGIN_X - pw,
      y: 32,
      size: 8,
      font: fontBold,
      color: cBlack,
    });
  }

  return { bytes: await pdfDoc.save(), totalPages, totalQuestions };
}

async function main() {
  const rootDir = path.resolve(process.cwd(), "protected_notes");
  const tcsDir = path.resolve(rootDir, "tcs-nqt");
  fs.mkdirSync(tcsDir, { recursive: true });

  let totalBytes = 0;
  let totalPagesSum = 0;

  for (const exp of TCS_NQT_INTERVIEW_EXPERIENCES) {
    const { bytes, totalPages, totalQuestions } = await generateExperiencePdf(exp);
    const outSub = path.resolve(tcsDir, exp.pdfFile);
    const outFlat = path.resolve(rootDir, exp.pdfFile);
    fs.writeFileSync(outSub, bytes);
    fs.writeFileSync(outFlat, bytes);

    totalBytes += bytes.length;
    totalPagesSum += totalPages;
    console.log(
      `[OK] ${exp.title} | Questions: ${totalQuestions} | Pages: ${totalPages} | Size: ${bytes.length} bytes (${(bytes.length / 1024).toFixed(2)} KB) | File: ${exp.pdfFile}`
    );
  }

  console.log(`\nINTERVIEW PDFs COMPLETE: ${TCS_NQT_INTERVIEW_EXPERIENCES.length} PDFs | ${totalPagesSum} pages | ${totalBytes} bytes (${(totalBytes / 1024).toFixed(2)} KB)`);
}

main().catch((err) => {
  console.error("Interview PDF generation failed:", err);
  process.exit(1);
});
