import fs from "fs";
import path from "path";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

// Strictly Red and Black on White background
const cRed = rgb(0.89, 0.14, 0.19); // #E3242B BeeNext red
const cBlack = rgb(0.05, 0.05, 0.05);
const cWhite = rgb(1, 1, 1);

const PAGE_W = 595.28; // A4 width
const PAGE_H = 841.89; // A4 height
const MARGIN_X = 42;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const TOP_Y = PAGE_H - 62;
const MIN_Y = 58;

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
        // Handle extremely long unbroken tokens cleanly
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

function wrapCodeLine(line, font, fontSize, maxWidth) {
  if (line === "") return [""];
  if (font.widthOfTextAtSize(line, fontSize) <= maxWidth) return [line];
  const leadingSpacesMatch = line.match(/^(\s*)/);
  const indent = leadingSpacesMatch ? leadingSpacesMatch[1] + "    " : "    ";
  const result = [];
  let remaining = line;
  while (font.widthOfTextAtSize(remaining, fontSize) > maxWidth) {
    let splitAt = remaining.length;
    while (splitAt > 1 && font.widthOfTextAtSize(remaining.slice(0, splitAt), fontSize) > maxWidth) {
      splitAt--;
    }
    // Try to split on space if available after indent
    const spaceIdx = remaining.lastIndexOf(" ", splitAt);
    if (spaceIdx > indent.length) {
      splitAt = spaceIdx;
    }
    result.push(remaining.slice(0, splitAt));
    remaining = indent + remaining.slice(splitAt).trimStart();
  }
  if (remaining) result.push(remaining);
  return result;
}

async function generateTopicPdf(topic) {
  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontCode = await pdfDoc.embedFont(StandardFonts.Courier);
  const fontCodeBold = await pdfDoc.embedFont(StandardFonts.CourierBold);

  const pages = [];
  function createPage() {
    const p = pdfDoc.addPage([PAGE_W, PAGE_H]);
    p.drawRectangle({ x: 0, y: 0, width: PAGE_W, height: PAGE_H, color: cWhite });
    pages.push(p);
    return p;
  }

  // ==========================================
  // PAGE 1: COVER PAGE
  // ==========================================
  {
    const cover = createPage();
    // Clean white frame border in Black + Red top accent bar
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
    cover.drawText(badge, { x: PAGE_W - MARGIN_X - 20 - bw, y: y + 5, size: 9, font: fontBold, color: cBlack });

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
    const topicHeading = `Topic ${String(topic.topicNumber).padStart(2, "0")} of 13: ${topic.title}`;
    const titleLines = wrapText(topicHeading, fontBold, 14, CONTENT_W - 40);
    for (const line of titleLines) {
      cover.drawText(line, { x: MARGIN_X + 20, y, size: 14, font: fontBold, color: cRed });
      y -= 18;
    }

    y -= 8;
    // Metadata strip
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
      `Total Questions: ${topic.questions.length}   |   Language: Java (Standard I/O)   |   Optimal Verified Solutions`,
      {
        x: MARGIN_X + 30,
        y: y - 16,
        size: 8.5,
        font: fontBold,
        color: cBlack,
      }
    );

    y -= 44;
    cover.drawText("INCLUDED CODING QUESTIONS", {
      x: MARGIN_X + 20,
      y,
      size: 9.5,
      font: fontBold,
      color: cRed,
    });
    y -= 16;

    // Draw clean 2-column or 1-column question index
    const useTwoCols = topic.questions.length > 12;
    if (useTwoCols) {
      const colW = (CONTENT_W - 56) / 2;
      const half = Math.ceil(topic.questions.length / 2);
      const startY = y;
      for (let i = 0; i < topic.questions.length; i++) {
        const q = topic.questions[i];
        const col = i < half ? 0 : 1;
        const row = i < half ? i : i - half;
        const qx = MARGIN_X + 20 + col * (colW + 16);
        const qy = startY - row * 15.5;
        let label = `${q.number}. ${q.title}`;
        while (fontRegular.widthOfTextAtSize(label, 8.2) > colW - 4 && label.length > 10) {
          label = label.slice(0, -4) + "...";
        }
        cover.drawText(label, { x: qx, y: qy, size: 8.2, font: fontRegular, color: cBlack });
      }
    } else {
      for (const q of topic.questions) {
        const lines = wrapText(`${q.number}. ${q.title}`, fontRegular, 9, CONTENT_W - 44);
        for (const l of lines) {
          cover.drawText(l, { x: MARGIN_X + 20, y, size: 9, font: fontRegular, color: cBlack });
          y -= 15;
        }
      }
    }

    // Attribution & Preparation Note Box at Bottom of Cover Frame
    cover.drawRectangle({
      x: MARGIN_X + 20,
      y: 80,
      width: CONTENT_W - 40,
      height: 56,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.75,
    });
    cover.drawRectangle({
      x: MARGIN_X + 20,
      y: 80,
      width: 3,
      height: 56,
      color: cRed,
    });
    cover.drawText("SOURCE ATTRIBUTION & STUDY GUIDE", {
      x: MARGIN_X + 30,
      y: 123,
      size: 8.2,
      font: fontBold,
      color: cRed,
    });
    cover.drawText(
      "Reference Source: takeuforward.org for public topic order and curriculum reference.",
      { x: MARGIN_X + 30, y: 109, size: 8, font: fontRegular, color: cBlack }
    );
    cover.drawText(
      "All problem descriptions, input/output specs, constraints, and Java solutions are authored for BeeNext.",
      { x: MARGIN_X + 30, y: 97, size: 8, font: fontRegular, color: cBlack }
    );
    cover.drawText(
      "Every Java solution is a complete standalone program using standard input/output tested against edge cases.",
      { x: MARGIN_X + 30, y: 86, size: 7.8, font: fontRegular, color: cBlack }
    );
  }

  // ==========================================
  // QUESTION PAGES (ONE NEW PAGE PER QUESTION START)
  // ==========================================
  for (const q of topic.questions) {
    let page = createPage();
    let y = TOP_Y;

    const ensureSpace = (needed) => {
      if (y - needed < MIN_Y) {
        page = createPage();
        y = TOP_Y;
      }
    };

    // 1. Question Number and Title (Red)
    const headingText = `Q${q.number}. ${q.title}`;
    const headingLines = wrapText(headingText, fontBold, 12.5, CONTENT_W);
    for (const hLine of headingLines) {
      page.drawText(hLine, { x: MARGIN_X, y: y - 10, size: 12.5, font: fontBold, color: cRed });
      y -= 16;
    }
    y -= 2;
    page.drawLine({
      start: { x: MARGIN_X, y },
      end: { x: PAGE_W - MARGIN_X, y },
      thickness: 0.9,
      color: cRed,
    });
    y -= 12;

    // Helper for labeled black text blocks
    const drawLabeledBlock = (label, text, fontToUse = fontRegular, size = 9.1) => {
      const lines = wrapText(text, fontToUse, size, CONTENT_W);
      const blockH = 13 + lines.length * 12.2 + 7;
      ensureSpace(blockH);
      page.drawText(label, { x: MARGIN_X, y: y - 8, size: 9.2, font: fontBold, color: cBlack });
      y -= 13;
      for (const l of lines) {
        if (l !== "") {
          page.drawText(l, { x: MARGIN_X, y: y - 8, size, font: fontToUse, color: cBlack });
        }
        y -= 12.2;
      }
      y -= 5;
    };

    // 2. Problem Description (Black)
    drawLabeledBlock("Problem Description:", q.description, fontRegular, 9.2);

    // 3. Input Format (Black)
    drawLabeledBlock("Input Format:", q.inputFormat, fontRegular, 9.0);

    // 4. Output Format (Black)
    drawLabeledBlock("Output Format:", q.outputFormat, fontRegular, 9.0);

    // 5. Constraints (Black)
    drawLabeledBlock("Constraints:", q.constraints, fontCode, 8.6);

    // 6. Sample Input and Output Box (Black on White)
    const sampleInLines = wrapText(q.sampleInput, fontCode, 8.5, CONTENT_W - 22);
    const sampleOutLines = wrapText(q.sampleOutput, fontCode, 8.5, CONTENT_W - 22);
    const sampleH = 16 + sampleInLines.length * 11 + 16 + sampleOutLines.length * 11 + 10;
    ensureSpace(sampleH + 10);

    page.drawRectangle({
      x: MARGIN_X,
      y: y - sampleH,
      width: CONTENT_W,
      height: sampleH,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.85,
    });
    let sy = y - 13;
    page.drawText("Sample Input:", { x: MARGIN_X + 10, y: sy, size: 8.6, font: fontBold, color: cBlack });
    sy -= 12;
    for (const l of sampleInLines) {
      page.drawText(l, { x: MARGIN_X + 12, y: sy, size: 8.5, font: fontCode, color: cBlack });
      sy -= 11;
    }
    sy -= 3;
    page.drawText("Sample Output:", { x: MARGIN_X + 10, y: sy, size: 8.6, font: fontBold, color: cBlack });
    sy -= 12;
    for (const l of sampleOutLines) {
      page.drawText(l, { x: MARGIN_X + 12, y: sy, size: 8.5, font: fontCode, color: cBlack });
      sy -= 11;
    }
    y -= sampleH + 12;

    // 7. Java Solution (Black, never split code across pages unnecessarily)
    const rawCodeLines = q.javaCode.replace(/\r\n/g, "\n").split("\n");
    const codeFontSize = rawCodeLines.length > 42 ? 7.8 : 8.3;
    const codeLineH = rawCodeLines.length > 42 ? 9.8 : 10.6;
    const codeLines = [];
    for (const cl of rawCodeLines) {
      codeLines.push(...wrapCodeLine(cl, fontCode, codeFontSize, CONTENT_W - 20));
    }
    const codeBoxH = codeLines.length * codeLineH + 16;
    const complexityH = 34;

    // Move entire Java Solution + Complexities block together to a fresh page if it wouldn't fit whole
    ensureSpace(16 + codeBoxH + complexityH);

    page.drawText("Java Solution:", { x: MARGIN_X, y: y - 8, size: 9.4, font: fontBold, color: cBlack });
    y -= 14;

    page.drawRectangle({
      x: MARGIN_X,
      y: y - codeBoxH,
      width: CONTENT_W,
      height: codeBoxH,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.9,
    });

    let cy = y - 13;
    for (const cLine of codeLines) {
      if (cLine !== "") {
        page.drawText(cLine, {
          x: MARGIN_X + 10,
          y: cy,
          size: codeFontSize,
          font: fontCode,
          color: cBlack,
        });
      }
      cy -= codeLineH;
    }
    y -= codeBoxH + 12;

    // 8. Time & Space Complexity (Black)
    ensureSpace(30);
    page.drawText("Time Complexity:", { x: MARGIN_X, y: y - 8, size: 9.1, font: fontBold, color: cBlack });
    const tcW = fontBold.widthOfTextAtSize("Time Complexity: ", 9.1);
    page.drawText(q.timeComplexity, { x: MARGIN_X + tcW, y: y - 8, size: 9.1, font: fontRegular, color: cBlack });
    y -= 14;

    page.drawText("Space Complexity:", { x: MARGIN_X, y: y - 8, size: 9.1, font: fontBold, color: cBlack });
    const scW = fontBold.widthOfTextAtSize("Space Complexity: ", 9.1);
    page.drawText(q.spaceComplexity, { x: MARGIN_X + scW, y: y - 8, size: 9.1, font: fontRegular, color: cBlack });
  }

  // ==========================================
  // HEADERS & FOOTERS ACROSS ALL PAGES
  // ==========================================
  const totalPages = pages.length;
  let rightHeader = `TCS NQT - 2027 • ${topic.title.toUpperCase()}`;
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

  return { bytes: await pdfDoc.save(), totalPages };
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
