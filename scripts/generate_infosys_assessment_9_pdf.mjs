import fs from "fs";
import path from "path";
import { PDFDocument } from "pdf-lib";
import {
  PAGE_W,
  PAGE_H,
  MARGIN_X,
  CONTENT_W,
  COL_GAP,
  COL_W,
  COLORS,
  sanitizeWinAnsi,
  wrapText,
  embedStandardFonts,
  createWhite16x9Page,
  stampHeadersAndFooters16x9,
} from "./lib/beenextPdf16x9.mjs";

const RIGHT_X = MARGIN_X + COL_W + COL_GAP;
const DIVIDER_X = MARGIN_X + COL_W + COL_GAP / 2;

const QUESTIONS = [
  {
    qNumStr: "Q1.",
    title: "Maximum Score of Two Photographs",
    diffText: "Easy",
    description:
      "You have N photographs of equal height; photograph i has score S[i] and width W[i]. A frame holds two photographs side by side with a total width of at most L. Choose two distinct photographs that fit together in the frame and return the maximum possible combined score, or -1 if no pair fits.",
    rules: [
      "Select two different indices i != j such that W[i] + W[j] <= L.",
      "Maximize the sum S[i] + S[j]; print -1 if no valid pair exists.",
      "Input: Line 1: N L | Line 2: S[0..N-1] | Line 3: W[0..N-1].",
      "Constraints: 2 <= N <= 20000; 1 <= S[i], W[i] <= 10^6; 1 <= L <= 2x10^6.",
    ],
    sampleInput: "4 9\n7 10 4 6\n5 6 3 4",
    sampleOutput: "14",
  },
  {
    qNumStr: "Q2.",
    title: "Minimum Additional Tournament Credits",
    diffText: "Medium",
    description:
      "N players enter an arcade knockout tournament. Player i has unique skill level S[i] and C[i] initial game credits. While at least two players remain, any two active players may be paired for a match. Return the minimum extra credits that must be bought so exactly one winner remains.",
    rules: [
      "Every match consumes 1 credit from each of the two participating players.",
      "The lower-skilled player always loses and is immediately eliminated.",
      "A player with 0 credits must purchase 1 extra credit before playing a match.",
      "Input: Line 1: N | Line 2: skills S[0..N-1] | Line 3: credits C[0..N-1].",
      "Constraints: 1 <= N <= 20000; 1 <= S[i] <= 10^9 (distinct); 0 <= C[i] <= 10^5.",
    ],
    sampleInput: "3\n9 5 7\n2 1 1",
    sampleOutput: "0",
  },
  {
    qNumStr: "Q3.",
    title: "Optimal Video Keyframe Selection",
    diffText: "Hard",
    description:
      "A video contains N frames, where frame i has brightness B[i]. To compress the video, select exactly K keyframes such that the first frame (index 1) is always chosen as a keyframe. Return the minimum total compression cost across all N frames.",
    rules: [
      "Exactly K frames must be marked as keyframes, including frame 1.",
      "Each chosen keyframe incurs cost 0.",
      "Every non-keyframe i costs |B[i] - B[last]|, where last is the most recent keyframe before frame i.",
      "Input: Line 1: N K | Line 2: N brightness values B[0..N-1].",
      "Constraints: 1 <= N <= 200; 1 <= K <= N; 1 <= B[i] <= 10^4.",
    ],
    sampleInput: "5 2\n1 6 9 9 9",
    sampleOutput: "5",
  },
  {
    qNumStr: "Q4.",
    title: "Minimum Cost of Splitting a Bead String",
    diffText: "Complex",
    description:
      "A linear string has N beads where bead i has colour C[i]. Partition the entire string into consecutive non-empty pieces so that every piece has length between A and B inclusive. Return the minimum total partition cost, or -1 if no valid split exists.",
    rules: [
      "Every contiguous piece must have length L with A <= L <= B.",
      "A piece is balanced if every colour appearing in it occurs an even number of times.",
      "A balanced piece costs 1; any unbalanced piece costs P.",
      "Input: Line 1: N A B P | Line 2: N colours C[0..N-1].",
      "Constraints: 1 <= N <= 20000; 1 <= C[i] <= 30; 1 <= A <= B <= N; 1 <= P <= 10^4.",
    ],
    sampleInput: "2 1 2 5\n7 7",
    sampleOutput: "1",
  },
];

function drawTopBanner(page, fonts, isFirstPage) {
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

  const mainTitle = isFirstPage
    ? "Infosys SP/DSE Assessment - 9"
    : "Infosys SP/DSE Assessment - 9 (Questions 3 & 4)";
  page.drawText(sanitizeWinAnsi(mainTitle), {
    x: MARGIN_X + 12,
    y: topY - 15,
    size: 13.5,
    font: fontBold,
    color: COLORS.black,
  });

  const tag = "MEMORY-BASED RECONSTRUCTED ASSESSMENT";
  const tagW = fontBold.widthOfTextAtSize(tag, 7.2) + 12;
  page.drawRectangle({
    x: PAGE_W - MARGIN_X - tagW - 10,
    y: topY - 18,
    width: tagW,
    height: 14,
    color: COLORS.white,
    borderColor: COLORS.red,
    borderWidth: 0.75,
  });
  page.drawText(tag, {
    x: PAGE_W - MARGIN_X - tagW - 4,
    y: topY - 13.5,
    size: 7.2,
    font: fontBold,
    color: COLORS.red,
  });

  const noteText =
    "Memory-based reconstructed coding paper (not an officially verified question paper)  |  Problems, rules & sample I/O only (no solutions)";
  page.drawText(sanitizeWinAnsi(noteText), {
    x: MARGIN_X + 12,
    y: topY - 29.5,
    size: 7.8,
    font: fontRegular,
    color: COLORS.muted,
  });

  return topY - bannerH - 12;
}

function drawDiffPill(page, fonts, xRight, yMid, label) {
  const txt = sanitizeWinAnsi(label);
  const pw = fonts.fontBold.widthOfTextAtSize(txt, 7.6) + 14;
  const px = xRight - pw;
  page.drawRectangle({
    x: px,
    y: yMid - 4.5,
    width: pw,
    height: 14.5,
    color: COLORS.lightGrey,
    borderColor: COLORS.borderGrey,
    borderWidth: 0.75,
  });
  page.drawText(txt, {
    x: px + 7,
    y: yMid,
    size: 7.6,
    font: fonts.fontBold,
    color: label === "Hard" || label === "Complex" ? COLORS.red : COLORS.black,
  });
}

function drawQuestionCard(page, fonts, colX, topY, bottomY, q) {
  const { fontRegular, fontBold, fontCode, fontCodeBold } = fonts;
  const cardH = topY - bottomY;

  // Outer card frame
  page.drawRectangle({
    x: colX,
    y: bottomY,
    width: COL_W,
    height: cardH,
    color: COLORS.white,
    borderColor: COLORS.borderGrey,
    borderWidth: 0.85,
  });

  // Card header strip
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

  // Section 1: Problem Description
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

  // Section 2: Rules & Constraints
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

  // Section 3: Sample Input & Sample Output anchored near bottom of card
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

  // Sample Input box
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

  // Sample Output box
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

export async function generatePdf() {
  const pdfDoc = await PDFDocument.create();
  const fonts = await embedStandardFonts(pdfDoc);
  const pages = [];
  const cardBottomY = 38;

  // Page 1: Q1 & Q2
  const p1 = createWhite16x9Page(pdfDoc, pages);
  const p1ContentTop = drawTopBanner(p1, fonts, true);
  p1.drawLine({
    start: { x: DIVIDER_X, y: p1ContentTop },
    end: { x: DIVIDER_X, y: cardBottomY },
    thickness: 0.6,
    color: COLORS.borderGrey,
  });
  drawQuestionCard(p1, fonts, MARGIN_X, p1ContentTop, cardBottomY, QUESTIONS[0]);
  drawQuestionCard(p1, fonts, RIGHT_X, p1ContentTop, cardBottomY, QUESTIONS[1]);

  // Page 2: Q3 & Q4
  const p2 = createWhite16x9Page(pdfDoc, pages);
  const p2ContentTop = drawTopBanner(p2, fonts, false);
  p2.drawLine({
    start: { x: DIVIDER_X, y: p2ContentTop },
    end: { x: DIVIDER_X, y: cardBottomY },
    thickness: 0.6,
    color: COLORS.borderGrey,
  });
  drawQuestionCard(p2, fonts, MARGIN_X, p2ContentTop, cardBottomY, QUESTIONS[2]);
  drawQuestionCard(p2, fonts, RIGHT_X, p2ContentTop, cardBottomY, QUESTIONS[3]);

  stampHeadersAndFooters16x9(pages, fonts, {
    headerRight: "INFOSYS  |  SP/DSE ASSESSMENT - 9",
    footerLeft: "BEENEXT  |  Memory-Based Reconstructed Assessment (Not Officially Verified)",
    skipCoverHeader: false,
  });

  return await pdfDoc.save();
}

async function main() {
  console.log("Generating Infosys SP/DSE Assessment - 9 PDF (16:9 Landscape, 2 Pages)...");
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  const pdfBytes = await generatePdf();
  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment_9.pdf");
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment_9.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
