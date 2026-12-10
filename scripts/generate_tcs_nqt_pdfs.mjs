import fs from "fs";
import path from "path";
import { PDFDocument } from "pdf-lib";
import {
  PAGE_W,
  PAGE_H,
  MARGIN_X,
  COL_GAP,
  COL_W,
  TOP_Y,
  MIN_Y,
  COLORS,
  sanitizeWinAnsi,
  wrapText,
  wrapCodeLine,
  embedStandardFonts,
  createWhite16x9Page,
  stampHeadersAndFooters16x9,
} from "./lib/beenextPdf16x9.mjs";

const cRed = COLORS.red;
const cBlack = COLORS.black;
const cWhite = COLORS.white;
const cLightGrey = COLORS.lightGrey;
const cBorderGrey = COLORS.borderGrey;
const cCodeBg = COLORS.codeBg;
const cMuted = COLORS.muted;

async function generateTopicPdf(topic) {
  const pdfDoc = await PDFDocument.create();
  const fonts = await embedStandardFonts(pdfDoc);
  const { fontRegular, fontBold, fontCode } = fonts;

  const pages = [];
  const createPage = () => createWhite16x9Page(pdfDoc, pages);
  const RIGHT_X = MARGIN_X + COL_W + COL_GAP;
  const DIVIDER_X = MARGIN_X + COL_W + COL_GAP / 2;

  function drawDivider(pg) {
    pg.drawLine({
      start: { x: DIVIDER_X, y: TOP_Y + 4 },
      end: { x: DIVIDER_X, y: MIN_Y + 4 },
      thickness: 0.55,
      color: cBorderGrey,
    });
  }

  // ==========================================
  // PAGE 1: 16:9 COVER PAGE
  // ==========================================
  {
    const cover = createPage();
    cover.drawRectangle({
      x: 16,
      y: 16,
      width: PAGE_W - 32,
      height: PAGE_H - 32,
      color: cWhite,
      borderColor: cBorderGrey,
      borderWidth: 0.9,
    });
    cover.drawRectangle({
      x: 16,
      y: PAGE_H - 20,
      width: PAGE_W - 32,
      height: 4,
      color: cRed,
    });

    // Left Hero
    cover.drawText("BEE", { x: 42, y: PAGE_H - 60, size: 23, font: fontBold, color: cBlack });
    cover.drawText("NEXT", { x: 90, y: PAGE_H - 60, size: 23, font: fontBold, color: cRed });
    cover.drawLine({
      start: { x: 42, y: PAGE_H - 72 },
      end: { x: 382, y: PAGE_H - 72 },
      thickness: 0.75,
      color: cBorderGrey,
    });

    const cat = "COMPANY PREPARATION SERIES  |  TCS NQT 2027";
    const catW = fontBold.widthOfTextAtSize(cat, 7.6) + 18;
    cover.drawRectangle({
      x: 42,
      y: PAGE_H - 106,
      width: catW,
      height: 18,
      color: cLightGrey,
      borderColor: cBorderGrey,
      borderWidth: 0.75,
    });
    cover.drawText(cat, { x: 51, y: PAGE_H - 100, size: 7.6, font: fontBold, color: cRed });

    const topicHeading = `Topic ${String(topic.topicNumber).padStart(2, "0")} of 13`;
    cover.drawText("TCS NQT - 2027 Coding", {
      x: 42,
      y: PAGE_H - 144,
      size: 24,
      font: fontBold,
      color: cBlack,
    });
    cover.drawText(topicHeading, {
      x: 42,
      y: PAGE_H - 170,
      size: 13.5,
      font: fontBold,
      color: cRed,
    });

    const titleLines = wrapText(sanitizeWinAnsi(topic.title), fontBold, 17, 340);
    let tyHero = PAGE_H - 196;
    for (const tl of titleLines) {
      cover.drawText(tl, { x: 42, y: tyHero, size: 17, font: fontBold, color: cBlack });
      tyHero -= 22;
    }

    const metaText = `Total Questions: ${topic.questions.length}  |  Java (Standard I/O)  |  Verified Optimal`;
    const metaLines = wrapText(metaText, fontRegular, 9.2, 340);
    let my = tyHero - 4;
    for (const ml of metaLines) {
      cover.drawText(ml, { x: 42, y: my, size: 9.2, font: fontRegular, color: cMuted });
      my -= 13;
    }
    cover.drawRectangle({ x: 42, y: my - 8, width: 56, height: 3, color: cRed });

    // Bottom-left attribution box
    cover.drawRectangle({
      x: 42,
      y: 66,
      width: 340,
      height: 76,
      color: cLightGrey,
      borderColor: cBorderGrey,
      borderWidth: 0.75,
    });
    cover.drawRectangle({ x: 42, y: 66, width: 3, height: 76, color: cRed });
    cover.drawText("SOURCE ATTRIBUTION & STUDY GUIDE", {
      x: 52,
      y: 126,
      size: 8.0,
      font: fontBold,
      color: cRed,
    });
    const attrLines = wrapText(
      "Reference Source: takeuforward.org for public topic order and curriculum reference. All problem specs and complete standalone Java solutions are authored for BeeNext.",
      fontRegular,
      7.9,
      320
    );
    let ay = 112;
    for (const al of attrLines) {
      cover.drawText(al, { x: 52, y: ay, size: 7.9, font: fontRegular, color: cBlack });
      ay -= 10.8;
    }

    // Center divider
    cover.drawLine({
      start: { x: 398, y: 46 },
      end: { x: 398, y: PAGE_H - 42 },
      thickness: 0.85,
      color: cBorderGrey,
    });

    // Right panel: Question index (auto 1 or 2 sub-columns)
    const rpX = 416;
    const rpW = PAGE_W - MARGIN_X - rpX;
    const tocTop = PAGE_H - 52;
    const tocH = 428;
    cover.drawRectangle({
      x: rpX,
      y: tocTop - tocH,
      width: rpW,
      height: tocH,
      color: cLightGrey,
      borderColor: cBorderGrey,
      borderWidth: 0.85,
    });
    cover.drawText(`INCLUDED CODING QUESTIONS (${topic.questions.length})`, {
      x: rpX + 14,
      y: tocTop - 22,
      size: 9.0,
      font: fontBold,
      color: cBlack,
    });
    cover.drawLine({
      start: { x: rpX + 14, y: tocTop - 30 },
      end: { x: rpX + rpW - 14, y: tocTop - 30 },
      thickness: 0.65,
      color: cBorderGrey,
    });

    const useSubCols = topic.questions.length > 13;
    if (useSubCols) {
      const gap = 8;
      const sw = (rpW - 28 - gap) / 2;
      const half = Math.ceil(topic.questions.length / 2);
      for (let i = 0; i < topic.questions.length; i++) {
        const q = topic.questions[i];
        const colIdx = i < half ? 0 : 1;
        const rowIdx = i < half ? i : i - half;
        const sx = rpX + 14 + colIdx * (sw + gap);
        const sy = tocTop - 48 - rowIdx * 24;
        if (sy < tocTop - tocH + 10) break;
        cover.drawRectangle({
          x: sx,
          y: sy - 10,
          width: sw,
          height: 20,
          color: cWhite,
          borderColor: cBorderGrey,
          borderWidth: 0.5,
        });
        cover.drawText(String(q.number).padStart(2, "0"), {
          x: sx + 5,
          y: sy - 2,
          size: 7.4,
          font: fontBold,
          color: cRed,
        });
        let label = sanitizeWinAnsi(q.title);
        while (fontRegular.widthOfTextAtSize(label, 7.2) > sw - 26 && label.length > 6) {
          label = label.slice(0, -4) + "...";
        }
        cover.drawText(label, { x: sx + 21, y: sy - 2, size: 7.2, font: fontRegular, color: cBlack });
      }
    } else {
      const rowStep = Math.min(28, (tocH - 46) / Math.max(1, topic.questions.length));
      for (let i = 0; i < topic.questions.length; i++) {
        const q = topic.questions[i];
        const sy = tocTop - 50 - i * rowStep;
        const boxH = Math.min(23, rowStep - 4);
        cover.drawRectangle({
          x: rpX + 14,
          y: sy - 8,
          width: rpW - 28,
          height: boxH,
          color: cWhite,
          borderColor: cBorderGrey,
          borderWidth: 0.5,
        });
        cover.drawText(String(q.number).padStart(2, "0"), {
          x: rpX + 22,
          y: sy + 1,
          size: 7.8,
          font: fontBold,
          color: cRed,
        });
        let label = sanitizeWinAnsi(q.title);
        while (fontRegular.widthOfTextAtSize(label, 7.8) > rpW - 68 && label.length > 10) {
          label = label.slice(0, -4) + "...";
        }
        cover.drawText(label, { x: rpX + 42, y: sy + 1, size: 7.8, font: fontRegular, color: cBlack });
      }
    }
  }

  // ==========================================
  // QUESTION PAGES: SPLIT SPEC (LEFT) + JAVA CODE (RIGHT)
  // ==========================================
  for (const q of topic.questions) {
    let leftPage = createPage();
    drawDivider(leftPage);
    let ly = TOP_Y;
    let rightPage = leftPage;
    let ry = TOP_Y;

    const nextLeftPage = () => {
      const idx = pages.indexOf(leftPage);
      if (idx + 1 < pages.length) {
        leftPage = pages[idx + 1];
      } else {
        leftPage = createPage();
        drawDivider(leftPage);
      }
      ly = TOP_Y;
    };

    const nextRightPage = () => {
      const idx = pages.indexOf(rightPage);
      if (idx + 1 < pages.length) {
        rightPage = pages[idx + 1];
      } else {
        rightPage = createPage();
        drawDivider(rightPage);
      }
      ry = TOP_Y;
    };

    // --- LEFT COLUMN: Problem Spec + I/O + Sample + Complexity ---
    const headingText = sanitizeWinAnsi(`Q${q.number}. ${q.title}`);
    const headingLines = wrapText(headingText, fontBold, 11.2, COL_W);
    for (const hLine of headingLines) {
      leftPage.drawText(hLine, { x: MARGIN_X, y: ly - 9, size: 11.2, font: fontBold, color: cRed });
      ly -= 14;
    }
    leftPage.drawLine({
      start: { x: MARGIN_X, y: ly },
      end: { x: MARGIN_X + COL_W, y: ly },
      thickness: 0.85,
      color: cRed,
    });
    ly -= 10;

    const drawSpecBlock = (label, text, fontToUse = fontRegular, size = 8.4) => {
      const clean = sanitizeWinAnsi(text);
      const lines = wrapText(clean, fontToUse, size, COL_W);
      const lineH = size + 2.4;
      const blockH = 11.5 + lines.length * lineH + 5;
      if (ly - blockH < MIN_Y && ly < TOP_Y) {
        nextLeftPage();
      }
      leftPage.drawText(label, { x: MARGIN_X, y: ly - 7, size: 8.6, font: fontBold, color: cBlack });
      ly -= 11.5;
      for (const l of lines) {
        if (ly - lineH < MIN_Y) nextLeftPage();
        if (l !== "") {
          leftPage.drawText(l, { x: MARGIN_X, y: ly - 7, size, font: fontToUse, color: cBlack });
        }
        ly -= lineH;
      }
      ly -= 4;
    };

    drawSpecBlock("Problem Description:", q.description, fontRegular, 8.5);
    drawSpecBlock("Input Format:", q.inputFormat, fontRegular, 8.3);
    drawSpecBlock("Output Format:", q.outputFormat, fontRegular, 8.3);
    drawSpecBlock("Constraints:", q.constraints, fontCode, 7.9);

    // Sample I/O Box
    const sampleInLines = wrapText(sanitizeWinAnsi(q.sampleInput), fontCode, 7.9, COL_W - 18);
    const sampleOutLines = wrapText(sanitizeWinAnsi(q.sampleOutput), fontCode, 7.9, COL_W - 18);
    const sampleH = 14 + sampleInLines.length * 9.8 + 13 + sampleOutLines.length * 9.8 + 8;
    if (ly - sampleH < MIN_Y && ly < TOP_Y) nextLeftPage();

    leftPage.drawRectangle({
      x: MARGIN_X,
      y: ly - sampleH,
      width: COL_W,
      height: sampleH,
      color: cLightGrey,
      borderColor: cBorderGrey,
      borderWidth: 0.75,
    });
    leftPage.drawRectangle({
      x: MARGIN_X,
      y: ly - sampleH,
      width: 2.5,
      height: sampleH,
      color: cRed,
    });
    let sy = ly - 11.5;
    leftPage.drawText("Sample Input:", { x: MARGIN_X + 9, y: sy, size: 8.0, font: fontBold, color: cBlack });
    sy -= 10.5;
    for (const l of sampleInLines) {
      leftPage.drawText(l, { x: MARGIN_X + 10, y: sy, size: 7.9, font: fontCode, color: cBlack });
      sy -= 9.8;
    }
    sy -= 2.5;
    leftPage.drawText("Sample Output:", { x: MARGIN_X + 9, y: sy, size: 8.0, font: fontBold, color: cBlack });
    sy -= 10.5;
    for (const l of sampleOutLines) {
      leftPage.drawText(l, { x: MARGIN_X + 10, y: sy, size: 7.9, font: fontCode, color: cBlack });
      sy -= 9.8;
    }
    ly -= sampleH + 8;

    // Complexity lines
    const tcLines = wrapText(`Time Complexity: ${sanitizeWinAnsi(q.timeComplexity)}`, fontRegular, 8.3, COL_W);
    const scLines = wrapText(`Space Complexity: ${sanitizeWinAnsi(q.spaceComplexity)}`, fontRegular, 8.3, COL_W);
    if (ly - ((tcLines.length + scLines.length) * 11 + 8) < MIN_Y && ly < TOP_Y) nextLeftPage();
    for (const l of tcLines) {
      leftPage.drawText(l, { x: MARGIN_X, y: ly - 7, size: 8.3, font: fontBold, color: cBlack });
      ly -= 11;
    }
    for (const l of scLines) {
      leftPage.drawText(l, { x: MARGIN_X, y: ly - 7, size: 8.3, font: fontBold, color: cBlack });
      ly -= 11;
    }

    // --- RIGHT COLUMN: Java Solution (Paginated cleanly if > 1 column) ---
    const rawCodeLines = sanitizeWinAnsi(q.javaCode).replace(/\r\n/g, "\n").split("\n");
    const codeFontSize = rawCodeLines.length > 44 ? 7.2 : 7.6;
    const codeLineH = rawCodeLines.length > 44 ? 9.1 : 9.7;
    const wrappedCode = [];
    for (const cl of rawCodeLines) {
      wrappedCode.push(...wrapCodeLine(cl, fontCode, codeFontSize, COL_W - 18));
    }

    let codeIdx = 0;
    let chunkNum = 0;
    while (codeIdx < wrappedCode.length) {
      const availH = ry - MIN_Y - 16;
      const maxLinesHere = Math.max(8, Math.floor((availH - 14) / codeLineH));
      const slice = wrappedCode.slice(codeIdx, codeIdx + maxLinesHere);
      codeIdx += slice.length;
      chunkNum++;

      rightPage.drawText(
        chunkNum === 1 ? "Java Solution (Standard I/O):" : "Java Solution (Continued):",
        { x: RIGHT_X, y: ry - 8, size: 8.8, font: fontBold, color: cBlack }
      );
      ry -= 14;

      const boxH = slice.length * codeLineH + 12;
      rightPage.drawRectangle({
        x: RIGHT_X,
        y: ry - boxH,
        width: COL_W,
        height: boxH,
        color: cCodeBg,
        borderColor: cBorderGrey,
        borderWidth: 0.75,
      });
      rightPage.drawRectangle({
        x: RIGHT_X,
        y: ry - boxH,
        width: 2.5,
        height: boxH,
        color: cRed,
      });

      let cy = ry - 10;
      for (const cLine of slice) {
        if (cLine !== "") {
          rightPage.drawText(cLine, {
            x: RIGHT_X + 9,
            y: cy,
            size: codeFontSize,
            font: fontCode,
            color: cBlack,
          });
        }
        cy -= codeLineH;
      }

      if (codeIdx < wrappedCode.length) {
        nextRightPage();
      }
    }
  }

  let rightHeader = `TCS NQT - 2027  |  ${sanitizeWinAnsi(topic.title).toUpperCase()}`;
  while (fontBold.widthOfTextAtSize(rightHeader, 7.8) > 420 && rightHeader.length > 20) {
    rightHeader = rightHeader.slice(0, -4) + "...";
  }

  stampHeadersAndFooters16x9(pages, fonts, {
    headerRight: rightHeader,
    footerLeft: "BEENEXT  |  TCS NQT - 2027 Placement Preparation",
    skipCoverHeader: true,
  });

  return { bytes: await pdfDoc.save(), totalPages: pages.length };
}

async function main() {
  const dataDir = path.resolve(process.cwd(), "scripts/tcs_nqt_data");
  const files = fs
    .readdirSync(dataDir)
    .filter((f) => /^topic_\d{2}\.mjs$/.test(f))
    .sort();

  const rootDir = path.resolve(process.cwd(), "protected_notes");
  const tcsDir = path.resolve(rootDir, "tcs-nqt");
  fs.mkdirSync(tcsDir, { recursive: true });

  let totalQuestions = 0;
  let totalBytes = 0;
  let totalPagesSum = 0;

  for (const file of files) {
    const mod = await import(path.join(dataDir, file));
    const topic = mod.default;
    const { bytes, totalPages } = await generateTopicPdf(topic);

    const outSub = path.resolve(tcsDir, topic.pdfFile);
    const outFlat = path.resolve(rootDir, topic.pdfFile);
    fs.writeFileSync(outSub, bytes);
    fs.writeFileSync(outFlat, bytes);

    totalQuestions += topic.questions.length;
    totalBytes += bytes.length;
    totalPagesSum += totalPages;

    console.log(
      `[Topic ${String(topic.topicNumber).padStart(2, "0")}] ${topic.title} | Questions: ${topic.questions.length} | Pages: ${totalPages} | Size: ${(bytes.length / 1024).toFixed(1)} KB | File: ${topic.pdfFile}`
    );
  }

  console.log("\n------------------------------------------------------------");
  console.log(`Generated PDFs:  ${files.length}`);
  console.log(`Total Questions: ${totalQuestions}`);
  console.log(`Total Pages:     ${totalPagesSum}`);
  console.log(`Total Size:      ${(totalBytes / 1024).toFixed(1)} KB (${(totalBytes / 1024 / 1024).toFixed(2)} MB)`);
}

main().catch((err) => {
  console.error("PDF generation failed:", err);
  process.exit(1);
});
