import { PDFDocument } from "pdf-lib";
import {
  PAGE_W,
  PAGE_H,
  MARGIN_X,
  CONTENT_W,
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
  draw16x9CoverPage,
  stampHeadersAndFooters16x9,
  TwoColFlow16x9,
} from "./beenextPdf16x9.mjs";

const RIGHT_X = MARGIN_X + COL_W + COL_GAP;
const DIVIDER_X = MARGIN_X + COL_W + COL_GAP / 2;

function drawColDivider(page) {
  page.drawLine({
    start: { x: DIVIDER_X, y: TOP_Y + 4 },
    end: { x: DIVIDER_X, y: MIN_Y + 4 },
    thickness: 0.55,
    color: COLORS.borderGrey,
  });
}

function drawDiffPill(page, fonts, xRight, yMid, label) {
  const txt = sanitizeWinAnsi(label);
  const pw = fonts.fontBold.widthOfTextAtSize(txt, 7.6) + 14;
  const px = xRight - pw;
  page.drawRectangle({
    x: px,
    y: yMid - 5,
    width: pw,
    height: 15,
    color: COLORS.lightGrey,
    borderColor: COLORS.borderGrey,
    borderWidth: 0.7,
  });
  page.drawText(txt, {
    x: px + 7,
    y: yMid,
    size: 7.6,
    font: fonts.fontBold,
    color: label === "Hard" || label === "Complex" ? COLORS.red : COLORS.black,
  });
}

/**
 * Render Assessments 2 & 3 (4 concise Q cards: topics + description) in 16:9 2-column layout.
 */
export async function createAssessmentSummaryPdf16x9({
  assessmentNum,
  subtitle,
  overviewText,
  cards,
}) {
  const pdfDoc = await PDFDocument.create();
  const fonts = await embedStandardFonts(pdfDoc);
  const { fontRegular, fontBold } = fonts;
  const pages = [];

  const cover = createWhite16x9Page(pdfDoc, pages);
  draw16x9CoverPage(cover, fonts, {
    categoryLabel: "COMPANY PREPARATION SERIES  |  INFOSYS",
    title: `Infosys SP/DSE Assessment ${assessmentNum}`,
    subtitle,
    summaryBoxTitle: "ABOUT THIS MODULE",
    summaryBoxText: overviewText,
    tocHeading: "INCLUDED QUESTIONS SUMMARY",
    tocItems: cards.map((c) => ({
      num: c.qNum,
      label: c.title,
      meta: c.diff,
    })),
    footerLeft: "BEENEXT  |  Infosys SP/DSE Preparation Track",
  });

  const flow = new TwoColFlow16x9(pdfDoc, pages, fonts, {
    onNewPage: (pg) => drawColDivider(pg),
  });
  flow.drawSectionBanner(
    `Infosys SP/DSE Assessment ${assessmentNum} - Coding Questions`,
    "Verified Problem Overviews & Key Algorithmic Topics"
  );

  for (const c of cards) {
    const paragraphs = Array.isArray(c.description) ? c.description : [c.description];
    const titleLines = wrapText(sanitizeWinAnsi(`${c.qNum}. ${c.title}`), fontBold, 10.2, COL_W - 84);
    const topicLines = wrapText(`Topics: ${sanitizeWinAnsi(c.topics)}`, fontRegular, 8.2, COL_W - 22);
    const descLines = paragraphs.flatMap((p) =>
      wrapText(sanitizeWinAnsi(p), fontRegular, 8.6, COL_W - 26)
    );

    const headerH = Math.max(24, titleLines.length * 12.5 + 10);
    const descH = descLines.length * 11.4 + 12;
    const cardH = headerH + 8 + topicLines.length * 10.8 + 10 + descH + 14;

    flow.ensureSpace(cardH + 10);
    const x = flow.colX;
    const y = flow.y;

    flow.page.drawRectangle({
      x,
      y: y - cardH,
      width: COL_W,
      height: cardH,
      color: COLORS.white,
      borderColor: COLORS.borderGrey,
      borderWidth: 0.85,
    });
    flow.page.drawRectangle({
      x,
      y: y - headerH,
      width: COL_W,
      height: headerH,
      color: COLORS.lightGrey,
      borderColor: COLORS.borderGrey,
      borderWidth: 0.85,
    });

    let ty = y - 14.5;
    for (const tl of titleLines) {
      flow.page.drawText(tl, { x: x + 10, y: ty, size: 10.2, font: fontBold, color: COLORS.black });
      ty -= 12.5;
    }
    drawDiffPill(flow.page, fonts, x + COL_W - 8, y - 14.5, c.diff);

    let cy = y - headerH - 13;
    for (const tpl of topicLines) {
      flow.page.drawText(tpl, { x: x + 10, y: cy, size: 8.2, font: fontBold, color: COLORS.red });
      cy -= 10.8;
    }
    cy -= 4;

    flow.page.drawRectangle({
      x: x + 10,
      y: cy - descH + 8,
      width: COL_W - 20,
      height: descH,
      color: COLORS.lightGrey,
      borderColor: COLORS.borderGrey,
      borderWidth: 0.55,
    });
    flow.page.drawRectangle({
      x: x + 10,
      y: cy - descH + 8,
      width: 2.5,
      height: descH,
      color: COLORS.red,
    });

    let dy = cy - 4;
    for (const dl of descLines) {
      flow.page.drawText(dl, { x: x + 18, y: dy, size: 8.6, font: fontRegular, color: COLORS.black });
      dy -= 11.4;
    }

    flow.y = y - cardH - 12;
  }

  stampHeadersAndFooters16x9(pages, fonts, {
    headerRight: `INFOSYS  |  SP/DSE ASSESSMENT ${assessmentNum}`,
    footerLeft: "BEENEXT  |  Company Preparation Series",
    skipCoverHeader: true,
  });

  return await pdfDoc.save();
}

/**
 * Render Assessments 4..8 (each question has multi-paragraph Problem Description + Worked Example Box).
 * Each problem gets a clean 16:9 two-column slide: Left = Description & Spec, Right = Example Input/Output/Explanation.
 */
export async function createAssessmentExamplePdf16x9({
  assessmentNum,
  subtitle,
  overviewText,
  problems,
}) {
  const pdfDoc = await PDFDocument.create();
  const fonts = await embedStandardFonts(pdfDoc);
  const { fontRegular, fontBold, fontCode, fontCodeBold } = fonts;
  const pages = [];

  const cover = createWhite16x9Page(pdfDoc, pages);
  draw16x9CoverPage(cover, fonts, {
    categoryLabel: "COMPANY PREPARATION SERIES  |  INFOSYS",
    title: `Infosys SP/DSE Assessment ${assessmentNum}`,
    subtitle,
    summaryBoxTitle: "ABOUT THIS ASSESSMENT",
    summaryBoxText: overviewText,
    tocHeading: "INCLUDED CODING PROBLEMS",
    tocItems: problems.map((p) => ({
      num: p.qNumStr.replace(".", ""),
      label: p.title,
      meta: p.diffText,
    })),
    footerLeft: "BEENEXT  |  Infosys SP/DSE Preparation Track",
  });

  for (const p of problems) {
    let page = createWhite16x9Page(pdfDoc, pages);
    drawColDivider(page);

    // Top Question Header spanning Left column (with Difficulty pill)
    const headingText = sanitizeWinAnsi(`${p.qNumStr} ${p.title}`);
    const titleLines = wrapText(headingText, fontBold, 12.2, COL_W - 86);
    let ly = TOP_Y;
    for (const tl of titleLines) {
      page.drawText(tl, { x: MARGIN_X, y: ly - 9, size: 12.2, font: fontBold, color: COLORS.red });
      ly -= 15;
    }
    drawDiffPill(page, fonts, MARGIN_X + COL_W, TOP_Y - 7, p.diffText);
    page.drawLine({
      start: { x: MARGIN_X, y: ly - 1 },
      end: { x: MARGIN_X + COL_W, y: ly - 1 },
      thickness: 0.9,
      color: COLORS.red,
    });
    ly -= 14;

    page.drawText("PROBLEM DESCRIPTION", {
      x: MARGIN_X,
      y: ly,
      size: 8.6,
      font: fontBold,
      color: COLORS.black,
    });
    ly -= 12;

    const allDescLines = [];
    for (const para of p.descriptionParagraphs) {
      allDescLines.push(...wrapText(sanitizeWinAnsi(para), fontRegular, 8.7, COL_W - 22));
      allDescLines.push("");
    }
    if (allDescLines.length > 0 && allDescLines[allDescLines.length - 1] === "") {
      allDescLines.pop();
    }

    const lineH = 11.8;
    const descBoxH = Math.min(ly - MIN_Y - 28, allDescLines.length * lineH + 16);
    const maxLinesFit = Math.floor((ly - MIN_Y - 40) / lineH);

    if (allDescLines.length <= maxLinesFit) {
      page.drawRectangle({
        x: MARGIN_X,
        y: ly - descBoxH,
        width: COL_W,
        height: descBoxH,
        color: COLORS.lightGrey,
        borderColor: COLORS.borderGrey,
        borderWidth: 0.8,
      });
      page.drawRectangle({ x: MARGIN_X, y: ly - descBoxH, width: 2.8, height: descBoxH, color: COLORS.red });
      let ty = ly - 14;
      for (const dl of allDescLines) {
        if (dl !== "") {
          page.drawText(dl, { x: MARGIN_X + 11, y: ty, size: 8.7, font: fontRegular, color: COLORS.black });
        }
        ty -= lineH;
      }
      ly -= descBoxH + 14;
    } else {
      // Spill cleanly across bottom/next line if unusually long
      let ty = ly - 10;
      for (const dl of allDescLines) {
        if (ty < MIN_Y + 34) {
          page = createWhite16x9Page(pdfDoc, pages);
          drawColDivider(page);
          ty = TOP_Y - 12;
        }
        if (dl !== "") {
          page.drawText(dl, { x: MARGIN_X + 4, y: ty, size: 8.6, font: fontRegular, color: COLORS.black });
        }
        ty -= lineH;
      }
      ly = ty - 10;
    }

    // Verification footer note inside bottom of left column
    if (ly - 28 >= MIN_Y) {
      page.drawRectangle({
        x: MARGIN_X,
        y: MIN_Y + 4,
        width: COL_W,
        height: 24,
        color: COLORS.white,
        borderColor: COLORS.borderGrey,
        borderWidth: 0.65,
      });
      page.drawText("Verified candidate-reported SP/DSE coding problem specifications.", {
        x: MARGIN_X + 10,
        y: MIN_Y + 13,
        size: 7.7,
        font: fontRegular,
        color: COLORS.muted,
      });
    }

    // RIGHT COLUMN: EXAMPLE 1
    let ry = TOP_Y;
    page.drawText("WORKED EXAMPLE", {
      x: RIGHT_X,
      y: ry - 9,
      size: 11.2,
      font: fontBold,
      color: COLORS.black,
    });
    page.drawLine({
      start: { x: RIGHT_X, y: ry - 16 },
      end: { x: RIGHT_X + COL_W, y: ry - 16 },
      thickness: 0.9,
      color: COLORS.borderGrey,
    });
    ry -= 28;

    const explList = Array.isArray(p.example.explanation) ? p.example.explanation : [p.example.explanation];
    const inLines = wrapCodeLine(sanitizeWinAnsi(p.example.input), fontCode, 8.2, COL_W - 68);
    const outLines = wrapCodeLine(sanitizeWinAnsi(p.example.output), fontCodeBold, 8.2, COL_W - 72);
    const expLines = explList.flatMap((ex) => wrapText(sanitizeWinAnsi(ex), fontRegular, 8.5, COL_W - 22));

    const exBoxH =
      14 +
      inLines.length * 10.6 +
      10 +
      outLines.length * 10.6 +
      16 +
      expLines.length * 11.5 +
      18;

    page.drawRectangle({
      x: RIGHT_X,
      y: ry - exBoxH,
      width: COL_W,
      height: exBoxH,
      color: COLORS.lightGrey,
      borderColor: COLORS.borderGrey,
      borderWidth: 0.85,
    });
    page.drawRectangle({
      x: RIGHT_X,
      y: ry - exBoxH,
      width: 2.8,
      height: exBoxH,
      color: COLORS.red,
    });

    let ey = ry - 15;
    page.drawText("Input:", { x: RIGHT_X + 12, y: ey, size: 8.5, font: fontBold, color: COLORS.black });
    for (let i = 0; i < inLines.length; i++) {
      page.drawText(inLines[i], {
        x: RIGHT_X + 54,
        y: ey - i * 10.6,
        size: 8.2,
        font: fontCode,
        color: COLORS.black,
      });
    }
    ey -= inLines.length * 10.6 + 8;

    page.drawText("Output:", { x: RIGHT_X + 12, y: ey, size: 8.5, font: fontBold, color: COLORS.black });
    for (let i = 0; i < outLines.length; i++) {
      page.drawText(outLines[i], {
        x: RIGHT_X + 58,
        y: ey - i * 10.6,
        size: 8.2,
        font: fontCodeBold,
        color: COLORS.red,
      });
    }
    ey -= outLines.length * 10.6 + 8;

    page.drawLine({
      start: { x: RIGHT_X + 12, y: ey },
      end: { x: RIGHT_X + COL_W - 12, y: ey },
      thickness: 0.6,
      color: COLORS.borderGrey,
    });
    ey -= 13;

    page.drawText("Explanation:", { x: RIGHT_X + 12, y: ey, size: 8.2, font: fontBold, color: COLORS.red });
    ey -= 12;
    for (const el of expLines) {
      page.drawText(el, { x: RIGHT_X + 12, y: ey, size: 8.5, font: fontRegular, color: COLORS.black });
      ey -= 11.5;
    }
  }

  stampHeadersAndFooters16x9(pages, fonts, {
    headerRight: `INFOSYS  |  SP/DSE ASSESSMENT ${assessmentNum}`,
    footerLeft: "BEENEXT  |  Company Preparation Series",
    skipCoverHeader: true,
  });

  return await pdfDoc.save();
}

/**
 * Render Infosys Interview Experiences 1..6 cleanly in 2-column 16:9 minimal section cards.
 */
export async function createInterviewExperiencePdf16x9({
  experienceNum,
  subtitle,
  aboutText,
  sections,
}) {
  const pdfDoc = await PDFDocument.create();
  const fonts = await embedStandardFonts(pdfDoc);
  const { fontRegular, fontBold } = fonts;
  const pages = [];

  const cover = createWhite16x9Page(pdfDoc, pages);
  draw16x9CoverPage(cover, fonts, {
    categoryLabel: "COMPANY PREPARATION SERIES  |  INFOSYS",
    title: `Infosys SP/DSE Interview Experience ${experienceNum}`,
    subtitle,
    summaryBoxTitle: "ABOUT THIS INTERVIEW EXPERIENCE",
    summaryBoxText: aboutText,
    tocHeading: "TOPICS & ROUNDS COVERED",
    tocItems: sections.map((s) => ({
      num: s.secNum,
      label: s.title,
      meta: s.badgeText,
    })),
    footerLeft: "BEENEXT  |  Infosys SP/DSE Preparation Track",
  });

  const flow = new TwoColFlow16x9(pdfDoc, pages, fonts, {
    onNewPage: (pg) => drawColDivider(pg),
  });
  flow.drawSectionBanner(
    `Infosys SP/DSE Interview Questions (Experience ${experienceNum})`,
    "Candidate-Reported Technical & Project Interview Topics"
  );

  for (const s of sections) {
    const entries = s.entries || s.questions || [];
    const formatted = [];
    const headerH = 22;
    let cardH = headerH + 10;

    for (const entry of entries) {
      if (typeof entry === "string") {
        const lines = wrapText(sanitizeWinAnsi(entry), fontRegular, 8.6, COL_W - 36);
        const h = Math.max(15, lines.length * 11.5 + 4);
        formatted.push({ type: "bullet", lines, h });
        cardH += h;
      } else if (entry.type === "subheading") {
        const lines = wrapText(sanitizeWinAnsi(entry.text), fontBold, 8.7, COL_W - 22);
        const h = lines.length * 11.5 + 4;
        formatted.push({ type: "subheading", lines, h });
        cardH += h;
      } else if (entry.type === "note") {
        const lines = wrapText(sanitizeWinAnsi(entry.text), fontRegular, 8.2, COL_W - 22);
        const h = lines.length * 10.8 + 4;
        formatted.push({ type: "note", lines, h });
        cardH += h;
      } else {
        const lines = wrapText(sanitizeWinAnsi(entry.text || ""), fontRegular, 8.6, COL_W - 36);
        const h = Math.max(15, lines.length * 11.5 + 4);
        formatted.push({ type: "bullet", lines, h });
        cardH += h;
      }
    }

    flow.ensureSpace(cardH + 10);
    const x = flow.colX;
    const y = flow.y;

    flow.page.drawRectangle({
      x,
      y: y - cardH,
      width: COL_W,
      height: cardH,
      color: COLORS.white,
      borderColor: COLORS.borderGrey,
      borderWidth: 0.85,
    });
    flow.page.drawRectangle({
      x,
      y: y - headerH,
      width: COL_W,
      height: headerH,
      color: COLORS.lightGrey,
      borderColor: COLORS.borderGrey,
      borderWidth: 0.85,
    });

    flow.page.drawText(sanitizeWinAnsi(`${s.secNum}. ${s.title}`), {
      x: x + 10,
      y: y - 14.5,
      size: 9.6,
      font: fontBold,
      color: COLORS.black,
    });
    if (s.badgeText) {
      drawDiffPill(flow.page, fonts, x + COL_W - 8, y - 13, s.badgeText);
    }

    let iy = y - headerH - 13;
    for (const item of formatted) {
      if (item.type === "subheading") {
        for (const l of item.lines) {
          flow.page.drawText(l, { x: x + 10, y: iy, size: 8.7, font: fontBold, color: COLORS.red });
          iy -= 11.5;
        }
        iy -= 2;
      } else if (item.type === "note") {
        for (const l of item.lines) {
          flow.page.drawText(l, { x: x + 10, y: iy, size: 8.2, font: fontRegular, color: COLORS.muted });
          iy -= 10.8;
        }
        iy -= 2;
      } else {
        flow.page.drawCircle({ x: x + 14, y: iy + 3, size: 1.8, color: COLORS.red });
        for (const l of item.lines) {
          flow.page.drawText(l, { x: x + 23, y: iy, size: 8.6, font: fontRegular, color: COLORS.black });
          iy -= 11.5;
        }
        iy -= 2;
      }
    }

    flow.y = y - cardH - 10;
  }

  stampHeadersAndFooters16x9(pages, fonts, {
    headerRight: `INFOSYS  |  SP/DSE INTERVIEW EXPERIENCE ${experienceNum}`,
    footerLeft: "BEENEXT  |  Company Preparation Series",
    skipCoverHeader: true,
  });

  return await pdfDoc.save();
}

/**
 * Render Infosys SP/DSE Assessment 1 (4 full problems with insights, constraints, samples, full Java code & TC/SC).
 */
export async function createAssessment1FullPdf16x9({
  subtitle,
  overviewText,
  problems,
}) {
  const pdfDoc = await PDFDocument.create();
  const fonts = await embedStandardFonts(pdfDoc);
  const { fontRegular, fontBold, fontCode } = fonts;
  const pages = [];

  const cover = createWhite16x9Page(pdfDoc, pages);
  draw16x9CoverPage(cover, fonts, {
    categoryLabel: "COMPANY PREPARATION SERIES  |  INFOSYS",
    title: "Infosys SP/DSE Assessment 1",
    subtitle,
    summaryBoxTitle: "ABOUT THIS MODULE",
    summaryBoxText: overviewText,
    tocHeading: "INCLUDED PROBLEMS & SOLUTIONS",
    tocItems: problems.map((p) => ({
      num: p.num,
      label: p.title,
      meta: p.diff,
    })),
    footerLeft: "BEENEXT  |  Infosys SP/DSE Preparation Track",
  });

  for (const p of problems) {
    // ---------------------------------------------------------
    // SLIDE A: PROBLEM SPECIFICATION (LEFT) + SAMPLE CASES (RIGHT)
    // ---------------------------------------------------------
    const pSlide = createWhite16x9Page(pdfDoc, pages);
    drawColDivider(pSlide);

    let ly = TOP_Y;
    pSlide.drawText(sanitizeWinAnsi(`${p.num} ${p.title}`), {
      x: MARGIN_X,
      y: ly - 9,
      size: 11.8,
      font: fontBold,
      color: COLORS.red,
    });
    drawDiffPill(pSlide, fonts, MARGIN_X + COL_W, ly - 7, p.diff);
    pSlide.drawLine({
      start: { x: MARGIN_X, y: ly - 16 },
      end: { x: MARGIN_X + COL_W, y: ly - 16 },
      thickness: 0.9,
      color: COLORS.red,
    });
    ly -= 26;

    // Problem Description
    pSlide.drawText("PROBLEM DESCRIPTION", { x: MARGIN_X, y: ly, size: 8.2, font: fontBold, color: COLORS.black });
    ly -= 11;
    for (const dl of p.descLines) {
      const wrapped = wrapText(sanitizeWinAnsi(dl), fontRegular, 8.0, COL_W - 4);
      for (const w of wrapped) {
        pSlide.drawText(w, { x: MARGIN_X, y: ly, size: 8.0, font: fontRegular, color: COLORS.black });
        ly -= 10.4;
      }
    }
    ly -= 5;

    // Mathematical Insight Box
    const insightWrapped = p.insightLines.flatMap((l) => wrapText(sanitizeWinAnsi(l), fontRegular, 7.6, COL_W - 18));
    const insightH = 14 + insightWrapped.length * 9.8 + 6;
    pSlide.drawRectangle({
      x: MARGIN_X,
      y: ly - insightH,
      width: COL_W,
      height: insightH,
      color: COLORS.lightGrey,
      borderColor: COLORS.borderGrey,
      borderWidth: 0.75,
    });
    pSlide.drawRectangle({ x: MARGIN_X, y: ly - insightH, width: 2.5, height: insightH, color: COLORS.red });
    pSlide.drawText(sanitizeWinAnsi(p.insightTitle), {
      x: MARGIN_X + 9,
      y: ly - 10.5,
      size: 7.7,
      font: fontBold,
      color: COLORS.red,
    });
    let iy = ly - 21;
    for (const il of insightWrapped) {
      pSlide.drawText(il, { x: MARGIN_X + 9, y: iy, size: 7.6, font: fontRegular, color: COLORS.black });
      iy -= 9.8;
    }
    ly -= insightH + 8;

    // Function Description + Constraints + I/O Compact Box
    const specLines = [];
    if (p.fnLines?.length) specLines.push(...p.fnLines.map((t) => ({ txt: t, bold: t.startsWith("Name:") || t.startsWith("Returns:") })));
    if (p.constraintLines?.length) specLines.push(...p.constraintLines.map((t) => ({ txt: t, bold: false })));
    if (p.ioLines?.length) specLines.push(...p.ioLines.map((t) => ({ txt: t, bold: false })));

    const wrappedSpecs = [];
    for (const item of specLines) {
      for (const w of wrapText(sanitizeWinAnsi(item.txt), item.bold ? fontBold : fontRegular, 7.4, COL_W - 14)) {
        wrappedSpecs.push({ w, bold: item.bold });
      }
    }
    const specH = wrappedSpecs.length * 9.4 + 14;
    if (ly - specH >= MIN_Y) {
      pSlide.drawRectangle({
        x: MARGIN_X,
        y: ly - specH,
        width: COL_W,
        height: specH,
        color: COLORS.white,
        borderColor: COLORS.borderGrey,
        borderWidth: 0.75,
      });
      let sy = ly - 10;
      for (const sp of wrappedSpecs) {
        pSlide.drawText(sp.w, {
          x: MARGIN_X + 7,
          y: sy,
          size: 7.4,
          font: sp.bold ? fontBold : fontRegular,
          color: COLORS.black,
        });
        sy -= 9.4;
      }
    }

    // RIGHT COLUMN: SAMPLE TEST CASES
    let ry = TOP_Y;
    pSlide.drawText("SAMPLE TEST CASES", {
      x: RIGHT_X,
      y: ry - 9,
      size: 10.5,
      font: fontBold,
      color: COLORS.black,
    });
    pSlide.drawLine({
      start: { x: RIGHT_X, y: ry - 16 },
      end: { x: RIGHT_X + COL_W, y: ry - 16 },
      thickness: 0.9,
      color: COLORS.borderGrey,
    });
    ry -= 26;

    for (const s of p.samples) {
      const sLines = [];
      for (const l of s.lines) {
        for (const w of wrapText(sanitizeWinAnsi(l.text), l.bold ? fontBold : l.code ? fontCode : fontRegular, 7.6, COL_W - 18)) {
          sLines.push({ ...l, text: w });
        }
      }
      const sBoxH = 16 + sLines.length * 10.2 + 8;
      pSlide.drawRectangle({
        x: RIGHT_X,
        y: ry - sBoxH,
        width: COL_W,
        height: sBoxH,
        color: COLORS.lightGrey,
        borderColor: COLORS.borderGrey,
        borderWidth: 0.75,
      });
      pSlide.drawRectangle({ x: RIGHT_X, y: ry - sBoxH, width: 2.5, height: sBoxH, color: COLORS.red });
      pSlide.drawText(sanitizeWinAnsi(s.heading), {
        x: RIGHT_X + 9,
        y: ry - 11.5,
        size: 8.2,
        font: fontBold,
        color: COLORS.red,
      });
      let sy = ry - 23;
      for (const l of sLines) {
        pSlide.drawText(l.text, {
          x: RIGHT_X + 9,
          y: sy,
          size: 7.6,
          font: l.code ? fontCode : l.bold ? fontBold : fontRegular,
          color: l.red ? COLORS.red : COLORS.black,
        });
        sy -= 10.2;
      }
      ry -= sBoxH + 10;
    }

    // ---------------------------------------------------------
    // SLIDE B: STRATEGY + TC/SC TOP + SIDE-BY-SIDE JAVA CODE
    // ---------------------------------------------------------
    const sSlide = createWhite16x9Page(pdfDoc, pages);
    let sy = TOP_Y;
    sSlide.drawText(sanitizeWinAnsi(`${p.num} ${p.title} - Optimal Solution`), {
      x: MARGIN_X,
      y: sy - 9,
      size: 11.8,
      font: fontBold,
      color: COLORS.black,
    });
    drawDiffPill(sSlide, fonts, PAGE_W - MARGIN_X, sy - 7, "Java Optimal Solution");
    sSlide.drawLine({
      start: { x: MARGIN_X, y: sy - 16 },
      end: { x: PAGE_W - MARGIN_X, y: sy - 16 },
      thickness: 0.9,
      color: COLORS.red,
    });
    sy -= 25;

    // Top row: Strategy (left 438) + TC/SC (right 438)
    const stratWrapped = p.strategySteps.flatMap((st) =>
      wrapText(sanitizeWinAnsi(st), fontRegular, 7.6, COL_W - 18)
    );
    const tcWrapped = [
      p.tcTitle,
      ...p.tcBullets.flatMap((b) => wrapText(sanitizeWinAnsi(b), fontRegular, 7.3, COL_W - 18)),
    ];
    const scWrapped = [
      p.scTitle,
      ...p.scBullets.flatMap((b) => wrapText(sanitizeWinAnsi(b), fontRegular, 7.3, COL_W - 18)),
    ];
    const topLeftH = 14 + stratWrapped.length * 9.6 + 8;
    const topRightH = 14 + (tcWrapped.length + scWrapped.length) * 9.3 + 12;
    const topH = Math.max(topLeftH, topRightH);

    sSlide.drawRectangle({
      x: MARGIN_X,
      y: sy - topH,
      width: COL_W,
      height: topH,
      color: COLORS.lightGrey,
      borderColor: COLORS.borderGrey,
      borderWidth: 0.75,
    });
    sSlide.drawText(sanitizeWinAnsi(p.strategyTitle), {
      x: MARGIN_X + 8,
      y: sy - 11,
      size: 7.8,
      font: fontBold,
      color: COLORS.red,
    });
    let stY = sy - 21;
    for (const sl of stratWrapped) {
      sSlide.drawText(sl, { x: MARGIN_X + 8, y: stY, size: 7.6, font: fontRegular, color: COLORS.black });
      stY -= 9.6;
    }

    sSlide.drawRectangle({
      x: RIGHT_X,
      y: sy - topH,
      width: COL_W,
      height: topH,
      color: COLORS.lightGrey,
      borderColor: COLORS.borderGrey,
      borderWidth: 0.75,
    });
    let csY = sy - 11;
    sSlide.drawText(sanitizeWinAnsi(`TIME: ${tcWrapped[0]}`), {
      x: RIGHT_X + 8,
      y: csY,
      size: 7.7,
      font: fontBold,
      color: COLORS.red,
    });
    csY -= 10;
    for (const b of tcWrapped.slice(1)) {
      sSlide.drawText(b, { x: RIGHT_X + 8, y: csY, size: 7.3, font: fontRegular, color: COLORS.black });
      csY -= 9.2;
    }
    csY -= 3;
    sSlide.drawText(sanitizeWinAnsi(`SPACE: ${scWrapped[0]}`), {
      x: RIGHT_X + 8,
      y: csY,
      size: 7.7,
      font: fontBold,
      color: COLORS.black,
    });
    csY -= 10;
    for (const b of scWrapped.slice(1)) {
      sSlide.drawText(b, { x: RIGHT_X + 8, y: csY, size: 7.3, font: fontRegular, color: COLORS.black });
      csY -= 9.2;
    }

    sy -= topH + 10;

    // Side-by-Side 2-Column Light-Grey Code Boxes
    const wrappedCode = [];
    for (const cl of p.codeLines) {
      wrappedCode.push(...wrapCodeLine(sanitizeWinAnsi(cl), fontCode, 7.1, COL_W - 16));
    }
    const lineH = 8.9;
    const availCodeH = sy - MIN_Y - 12;
    const linesPerCol = Math.max(10, Math.floor(availCodeH / lineH));

    let curSlide = sSlide;
    let curY = sy;
    let codePos = 0;

    while (codePos < wrappedCode.length) {
      const cap = curSlide === sSlide ? linesPerCol : Math.floor((TOP_Y - MIN_Y - 14) / lineH);
      const leftSlice = wrappedCode.slice(codePos, codePos + cap);
      codePos += leftSlice.length;
      const rightSlice = wrappedCode.slice(codePos, codePos + cap);
      codePos += rightSlice.length;

      const boxH = Math.max(leftSlice.length, rightSlice.length) * lineH + 12;

      // Left Code Column
      curSlide.drawRectangle({
        x: MARGIN_X,
        y: curY - boxH,
        width: COL_W,
        height: boxH,
        color: COLORS.codeBg,
        borderColor: COLORS.borderGrey,
        borderWidth: 0.75,
      });
      curSlide.drawRectangle({ x: MARGIN_X, y: curY - boxH, width: 2.5, height: boxH, color: COLORS.red });
      let cyL = curY - 10;
      for (const l of leftSlice) {
        if (l !== "") {
          curSlide.drawText(l, { x: MARGIN_X + 8, y: cyL, size: 7.1, font: fontCode, color: COLORS.black });
        }
        cyL -= lineH;
      }

      // Right Code Column (if any)
      if (rightSlice.length > 0) {
        curSlide.drawRectangle({
          x: RIGHT_X,
          y: curY - boxH,
          width: COL_W,
          height: boxH,
          color: COLORS.codeBg,
          borderColor: COLORS.borderGrey,
          borderWidth: 0.75,
        });
        curSlide.drawRectangle({ x: RIGHT_X, y: curY - boxH, width: 2.5, height: boxH, color: COLORS.red });
        let cyR = curY - 10;
        for (const l of rightSlice) {
          if (l !== "") {
            curSlide.drawText(l, { x: RIGHT_X + 8, y: cyR, size: 7.1, font: fontCode, color: COLORS.black });
          }
          cyR -= lineH;
        }
      }

      if (codePos < wrappedCode.length) {
        curSlide = createWhite16x9Page(pdfDoc, pages);
        curY = TOP_Y;
      }
    }
  }

  stampHeadersAndFooters16x9(pages, fonts, {
    headerRight: "INFOSYS  |  SP/DSE ASSESSMENT 1",
    footerLeft: "BEENEXT  |  Company Preparation Series",
    skipCoverHeader: true,
  });

  return await pdfDoc.save();
}

function drawTwoPerPageBanner(page, fonts, { bannerTitle, badgeText, subtitleText }) {
  const { fontRegular, fontBold } = fonts;
  const topY = PAGE_H - 46;
  const bannerH = 38;

  page.drawRectangle({
    x: MARGIN_X,
    y: topY - bannerH,
    width: CONTENT_W,
    height: bannerH,
    color: COLORS.lightGrey,
    borderColor: COLORS.borderGrey,
    borderWidth: 0.85,
  });
  page.drawRectangle({
    x: MARGIN_X,
    y: topY - bannerH,
    width: 3.5,
    height: bannerH,
    color: COLORS.red,
  });

  page.drawText(sanitizeWinAnsi(bannerTitle), {
    x: MARGIN_X + 12,
    y: topY - 15,
    size: 13.5,
    font: fontBold,
    color: COLORS.black,
  });

  const safeTag = sanitizeWinAnsi(badgeText);
  const tagW = fontBold.widthOfTextAtSize(safeTag, 7.2) + 12;
  page.drawRectangle({
    x: PAGE_W - MARGIN_X - tagW - 10,
    y: topY - 18,
    width: tagW,
    height: 14,
    color: COLORS.white,
    borderColor: COLORS.red,
    borderWidth: 0.75,
  });
  page.drawText(safeTag, {
    x: PAGE_W - MARGIN_X - tagW - 4,
    y: topY - 13.5,
    size: 7.2,
    font: fontBold,
    color: COLORS.red,
  });

  page.drawText(sanitizeWinAnsi(subtitleText), {
    x: MARGIN_X + 12,
    y: topY - 29.5,
    size: 7.7,
    font: fontRegular,
    color: COLORS.muted,
  });

  return topY - bannerH - 12;
}

function drawCompactQuestionCard(page, fonts, colX, topY, bottomY, q) {
  const { fontRegular, fontBold, fontCodeBold } = fonts;
  const cardH = topY - bottomY;

  page.drawRectangle({
    x: colX,
    y: bottomY,
    width: COL_W,
    height: cardH,
    color: COLORS.white,
    borderColor: COLORS.borderGrey,
    borderWidth: 0.85,
  });

  const titleLines = wrapText(
    sanitizeWinAnsi(`${q.qNumStr} ${q.title}`),
    fontBold,
    10.8,
    COL_W - 86
  );
  const headerH = Math.max(26, titleLines.length * 13 + 10);
  page.drawRectangle({
    x: colX,
    y: topY - headerH,
    width: COL_W,
    height: headerH,
    color: COLORS.lightGrey,
    borderColor: COLORS.borderGrey,
    borderWidth: 0.85,
  });
  page.drawRectangle({
    x: colX,
    y: topY - headerH,
    width: 3,
    height: headerH,
    color: COLORS.red,
  });

  let ty = topY - 15.5;
  for (const tl of titleLines) {
    page.drawText(tl, {
      x: colX + 10,
      y: ty,
      size: 10.8,
      font: fontBold,
      color: COLORS.black,
    });
    ty -= 13;
  }
  drawDiffPill(page, fonts, colX + COL_W - 8, topY - 15, q.diffText);

  const innerX = colX + 12;
  const innerW = COL_W - 24;
  let cy = topY - headerH - 15;

  page.drawText("PROBLEM DESCRIPTION", {
    x: innerX,
    y: cy,
    size: 7.8,
    font: fontBold,
    color: COLORS.red,
  });
  cy -= 12;

  const descLines = wrapText(sanitizeWinAnsi(q.description), fontRegular, 8.3, innerW);
  for (const dl of descLines) {
    page.drawText(dl, {
      x: innerX,
      y: cy,
      size: 8.3,
      font: fontRegular,
      color: COLORS.black,
    });
    cy -= 11;
  }

  cy -= 6;
  page.drawLine({
    start: { x: innerX, y: cy + 3 },
    end: { x: innerX + innerW, y: cy + 3 },
    thickness: 0.55,
    color: COLORS.borderGrey,
  });
  cy -= 9;

  page.drawText("RULES, INPUT FORMAT & CONSTRAINTS", {
    x: innerX,
    y: cy,
    size: 7.8,
    font: fontBold,
    color: COLORS.red,
  });
  cy -= 12;

  for (const rule of q.rules) {
    const rLines = wrapText(sanitizeWinAnsi(`- ${rule}`), fontRegular, 8.0, innerW - 4);
    for (const rl of rLines) {
      page.drawText(rl, {
        x: innerX + 2,
        y: cy,
        size: 8.0,
        font: fontRegular,
        color: COLORS.darkText,
      });
      cy -= 10.6;
    }
    cy -= 1.2;
  }

  const inLines = q.sampleInput.split("\n");
  const outLines = q.sampleOutput.split("\n");
  const maxSampleLines = Math.max(inLines.length, outLines.length, 1);
  const sampleBoxH = Math.max(58, 26 + maxSampleLines * 11 + 10);
  const sampleBoxBottom = bottomY + 10;
  const sampleBoxTop = sampleBoxBottom + sampleBoxH;

  const halfGap = 10;
  const inBoxW = Math.floor(innerW * 0.62);
  const outBoxX = innerX + inBoxW + halfGap;
  const outBoxW = innerW - inBoxW - halfGap;

  page.drawRectangle({
    x: innerX,
    y: sampleBoxBottom,
    width: inBoxW,
    height: sampleBoxH,
    color: COLORS.lightGrey,
    borderColor: COLORS.borderGrey,
    borderWidth: 0.75,
  });
  page.drawRectangle({
    x: innerX,
    y: sampleBoxBottom,
    width: 2.5,
    height: sampleBoxH,
    color: COLORS.red,
  });
  page.drawText("SAMPLE INPUT", {
    x: innerX + 9,
    y: sampleBoxTop - 13,
    size: 7.5,
    font: fontBold,
    color: COLORS.red,
  });
  let siy = sampleBoxTop - 26;
  for (const l of inLines) {
    page.drawText(sanitizeWinAnsi(l), {
      x: innerX + 9,
      y: siy,
      size: 8.2,
      font: fontCodeBold,
      color: COLORS.black,
    });
    siy -= 11;
  }

  page.drawRectangle({
    x: outBoxX,
    y: sampleBoxBottom,
    width: outBoxW,
    height: sampleBoxH,
    color: COLORS.lightGrey,
    borderColor: COLORS.borderGrey,
    borderWidth: 0.75,
  });
  page.drawRectangle({
    x: outBoxX,
    y: sampleBoxBottom,
    width: 2.5,
    height: sampleBoxH,
    color: COLORS.black,
  });
  page.drawText("SAMPLE OUTPUT", {
    x: outBoxX + 9,
    y: sampleBoxTop - 13,
    size: 7.5,
    font: fontBold,
    color: COLORS.black,
  });
  let soy = sampleBoxTop - 26;
  for (const l of outLines) {
    page.drawText(sanitizeWinAnsi(l), {
      x: outBoxX + 9,
      y: soy,
      size: 8.6,
      font: fontCodeBold,
      color: COLORS.red,
    });
    soy -= 11;
  }

  if (cy < sampleBoxTop + 6) {
    throw new Error(`Layout overflow in ${q.qNumStr} ${q.title}: cy=${cy}, sampleBoxTop=${sampleBoxTop}`);
  }
}

/**
 * Renders a compact 2-page, 2-questions-per-page 16:9 Infosys SP/DSE Assessment PDF.
 */
export async function createAssessmentTwoPerPagePdf16x9({
  assessmentNum,
  badgeText = "MEMORY-BASED RECONSTRUCTED ASSESSMENT",
  subtitleText,
  footerLeft,
  questions,
}) {
  if (!Array.isArray(questions) || questions.length !== 4) {
    throw new Error("createAssessmentTwoPerPagePdf16x9 requires exactly 4 questions");
  }

  const pdfDoc = await PDFDocument.create();
  const fonts = await embedStandardFonts(pdfDoc);
  const pages = [];
  const cardBottomY = 38;

  for (let pageIdx = 0; pageIdx < 2; pageIdx++) {
    const page = createWhite16x9Page(pdfDoc, pages);
    const bannerTitle =
      pageIdx === 0
        ? `Infosys SP/DSE Assessment - ${assessmentNum}`
        : `Infosys SP/DSE Assessment - ${assessmentNum} (Questions 3 & 4)`;
    const contentTop = drawTwoPerPageBanner(page, fonts, {
      bannerTitle,
      badgeText,
      subtitleText,
    });

    page.drawLine({
      start: { x: DIVIDER_X, y: contentTop },
      end: { x: DIVIDER_X, y: cardBottomY },
      thickness: 0.6,
      color: COLORS.borderGrey,
    });

    drawCompactQuestionCard(page, fonts, MARGIN_X, contentTop, cardBottomY, questions[pageIdx * 2]);
    drawCompactQuestionCard(page, fonts, RIGHT_X, contentTop, cardBottomY, questions[pageIdx * 2 + 1]);
  }

  stampHeadersAndFooters16x9(pages, fonts, {
    headerRight: `INFOSYS  |  SP/DSE ASSESSMENT - ${assessmentNum}`,
    footerLeft,
    skipCoverHeader: false,
  });

  return await pdfDoc.save();
}
