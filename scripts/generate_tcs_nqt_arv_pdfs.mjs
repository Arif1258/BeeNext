import fs from "fs";
import path from "path";
import assert from "node:assert/strict";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

import quantA from "./tcs_nqt_arv_data/quant_01_to_09.mjs";
import quantB from "./tcs_nqt_arv_data/quant_10_to_17.mjs";
import quantC from "./tcs_nqt_arv_data/quant_18_to_25.mjs";
import logicalA from "./tcs_nqt_arv_data/logical_01_to_07.mjs";
import logicalB from "./tcs_nqt_arv_data/logical_08_to_14.mjs";
import verbal from "./tcs_nqt_arv_data/verbal_01_to_08.mjs";

// Strictly Red and Black on White background
const cRed = rgb(0.89, 0.14, 0.19);
const cBlack = rgb(0.05, 0.05, 0.05);
const cWhite = rgb(1, 1, 1);

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN_X = 42;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const TOP_Y = PAGE_H - 62;
const MIN_Y = 58;

function checkAsciiWinAnsi(str, label) {
  const s = String(str);
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    if (code === 10 || code === 13 || code === 9) continue;
    if (code < 32 || code > 126) {
      throw new Error(`Non-ASCII character U+${code.toString(16)} (${s[i]}) in ${label}`);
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
    let current = "";
    for (const w of words) {
      const candidate = current ? `${current} ${w}` : w;
      if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
        current = candidate;
      } else {
        if (current) {
          allLines.push(current);
          current = "";
        }
        if (font.widthOfTextAtSize(w, fontSize) <= maxWidth) {
          current = w;
        } else {
          let chunk = "";
          for (let i = 0; i < w.length; i++) {
            if (font.widthOfTextAtSize(chunk + w[i], fontSize) <= maxWidth) {
              chunk += w[i];
            } else {
              if (chunk) allLines.push(chunk);
              chunk = w[i];
            }
          }
          current = chunk;
        }
      }
    }
    if (current) allLines.push(current);
  }
  return allLines;
}

function drawDiagram(page, yTop, type, fonts) {
  const boxH = 108;
  const x = MARGIN_X;
  const w = CONTENT_W;
  const yBot = yTop - boxH;
  const { fontBold, fontRegular } = fonts;

  page.drawRectangle({
    x,
    y: yBot,
    width: w,
    height: boxH,
    color: cWhite,
    borderColor: cBlack,
    borderWidth: 0.8,
  });

  const cx = x + w / 2;
  const cy = yBot + boxH / 2;

  if (type === "speed_relative") {
    page.drawText("RELATIVE SPEED & CIRCULAR TRACK SCHEMATIC", { x: x + 12, y: yTop - 15, size: 8, font: fontBold, color: cRed });
    page.drawLine({ start: { x: x + 30, y: cy + 6 }, end: { x: x + 170, y: cy + 6 }, thickness: 1.4, color: cBlack });
    page.drawText("A (S1) -->", { x: x + 35, y: cy + 14, size: 8.5, font: fontBold, color: cRed });
    page.drawText("<-- B (S2)", { x: x + 118, y: cy + 14, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("Opposite: S_rel = S1 + S2", { x: x + 35, y: yBot + 16, size: 8, font: fontRegular, color: cBlack });

    page.drawLine({ start: { x: x + 280, y: cy + 6 }, end: { x: x + 460, y: cy + 6 }, thickness: 1.4, color: cBlack });
    page.drawText("A (S1) -->", { x: x + 285, y: cy + 14, size: 8.5, font: fontBold, color: cRed });
    page.drawText("B (S2) -->", { x: x + 390, y: cy + 14, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("Same Dir: S_rel = |S1 - S2|", { x: x + 285, y: yBot + 16, size: 8, font: fontRegular, color: cBlack });
  } else if (type === "trains_boats") {
    page.drawText("TRAIN PASSING PLATFORM & BOAT STREAM VECTORS", { x: x + 12, y: yTop - 15, size: 8, font: fontBold, color: cRed });
    page.drawRectangle({ x: x + 24, y: cy + 4, width: 70, height: 18, color: cWhite, borderColor: cRed, borderWidth: 1.2 });
    page.drawText("Train (L)", { x: x + 36, y: cy + 10, size: 7.5, font: fontBold, color: cRed });
    page.drawRectangle({ x: x + 94, y: cy - 4, width: 110, height: 12, color: cWhite, borderColor: cBlack, borderWidth: 1 });
    page.drawText("Platform (P)", { x: x + 122, y: cy - 1, size: 7.5, font: fontRegular, color: cBlack });
    page.drawText("Total Dist = L + P", { x: x + 24, y: yBot + 16, size: 8, font: fontBold, color: cBlack });

    page.drawLine({ start: { x: x + 270, y: cy + 12 }, end: { x: x + 470, y: cy + 12 }, thickness: 1.2, color: cRed });
    page.drawText("Downstream: B + W -->", { x: x + 275, y: cy + 18, size: 8, font: fontBold, color: cRed });
    page.drawLine({ start: { x: x + 270, y: cy - 10 }, end: { x: x + 470, y: cy - 10 }, thickness: 1.2, color: cBlack });
    page.drawText("<-- Upstream: B - W", { x: x + 275, y: cy - 4, size: 8, font: fontBold, color: cBlack });
  } else if (type === "alligation_cross") {
    page.drawText("ALLIGATION CROSS DIAGRAM", { x: x + 12, y: yTop - 15, size: 8, font: fontBold, color: cRed });
    page.drawText("Cheaper (C)", { x: cx - 125, y: yTop - 34, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("Dearer (D)", { x: cx + 75, y: yTop - 34, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("Mean (M)", { x: cx - 20, y: cy - 4, size: 9, font: fontBold, color: cRed });
    page.drawLine({ start: { x: cx - 75, y: yTop - 38 }, end: { x: cx + 70, y: yBot + 24 }, thickness: 1, color: cBlack });
    page.drawLine({ start: { x: cx + 70, y: yTop - 38 }, end: { x: cx - 75, y: yBot + 24 }, thickness: 1, color: cBlack });
    page.drawText("(D - M)", { x: cx - 100, y: yBot + 12, size: 8.5, font: fontBold, color: cBlack });
    page.drawText(":", { x: cx - 2, y: yBot + 12, size: 9, font: fontBold, color: cRed });
    page.drawText("(M - C)", { x: cx + 65, y: yBot + 12, size: 8.5, font: fontBold, color: cBlack });
  } else if (type === "trigonometry_triangle") {
    page.drawText("ANGLE OF ELEVATION & DEPRESSION TRIANGLE", { x: x + 12, y: yTop - 15, size: 8, font: fontBold, color: cRed });
    const ax = x + 65, ay = yBot + 18, bx = x + 230, by = yBot + 18, cxPt = x + 230, cyPt = yTop - 24;
    page.drawLine({ start: { x: ax, y: ay }, end: { x: bx, y: by }, thickness: 1.2, color: cBlack });
    page.drawLine({ start: { x: bx, y: by }, end: { x: cxPt, y: cyPt }, thickness: 1.4, color: cRed });
    page.drawLine({ start: { x: ax, y: ay }, end: { x: cxPt, y: cyPt }, thickness: 1.2, color: cBlack });
    page.drawLine({ start: { x: cxPt - 70, y: cyPt }, end: { x: cxPt, y: cyPt }, thickness: 0.8, color: cBlack });
    page.drawText("theta (elev)", { x: ax + 28, y: ay + 6, size: 7.5, font: fontBold, color: cRed });
    page.drawText("H (Opp)", { x: bx + 6, y: cy - 4, size: 8, font: fontBold, color: cRed });
    page.drawText("Adjacent (Base)", { x: ax + 48, y: ay - 11, size: 8, font: fontRegular, color: cBlack });
    page.drawText("sin=Opp/Hyp | cos=Adj/Hyp | tan=Opp/Adj", { x: x + 290, y: cy, size: 8.5, font: fontBold, color: cBlack });
  } else if (type === "geometry_circle_triangle") {
    page.drawText("CIRCLE CHORD & EXTERNAL TANGENT THEOREM", { x: x + 12, y: yTop - 15, size: 8, font: fontBold, color: cRed });
    const ocx = x + 120, ocy = cy - 4;
    page.drawCircle({ x: ocx, y: ocy, size: 32, borderColor: cBlack, borderWidth: 1.2 });
    page.drawLine({ start: { x: ocx, y: ocy }, end: { x: ocx, y: ocy + 32 }, thickness: 1.2, color: cRed });
    page.drawLine({ start: { x: ocx - 60, y: ocy + 32 }, end: { x: ocx + 120, y: ocy + 32 }, thickness: 1.2, color: cBlack });
    page.drawText("O", { x: ocx - 10, y: ocy - 4, size: 8, font: fontBold, color: cBlack });
    page.drawText("T (90 deg)", { x: ocx + 4, y: ocy + 35, size: 7.5, font: fontBold, color: cRed });
    page.drawText("PT^2 = OP^2 - r^2  |  PA * PB = PT^2", { x: x + 260, y: cy, size: 8.5, font: fontBold, color: cBlack });
  } else if (type === "mensuration_solids") {
    page.drawText("3D SOLIDS: CUBE, CYLINDER & CONE", { x: x + 12, y: yTop - 15, size: 8, font: fontBold, color: cRed });
    // Cube outline
    page.drawRectangle({ x: x + 40, y: yBot + 16, width: 36, height: 36, borderColor: cBlack, borderWidth: 1 });
    page.drawRectangle({ x: x + 52, y: yBot + 26, width: 36, height: 36, borderColor: cRed, borderWidth: 1 });
    page.drawText("Cube (a^3)", { x: x + 40, y: yBot + 6, size: 7.5, font: fontBold, color: cBlack });
    // Cylinder
    page.drawRectangle({ x: x + 185, y: yBot + 18, width: 38, height: 48, borderColor: cBlack, borderWidth: 1 });
    page.drawText("Cylinder (pi*r^2*h)", { x: x + 168, y: yBot + 6, size: 7.5, font: fontBold, color: cBlack });
    // Cone
    page.drawLine({ start: { x: x + 355, y: yBot + 18 }, end: { x: x + 395, y: yBot + 18 }, thickness: 1.1, color: cBlack });
    page.drawLine({ start: { x: x + 355, y: yBot + 18 }, end: { x: x + 375, y: yTop - 30 }, thickness: 1.1, color: cRed });
    page.drawLine({ start: { x: x + 395, y: yBot + 18 }, end: { x: x + 375, y: yTop - 30 }, thickness: 1.1, color: cRed });
    page.drawText("Cone ((1/3)*pi*r^2*h)", { x: x + 335, y: yBot + 6, size: 7.5, font: fontBold, color: cBlack });
  } else if (type === "statistics_distribution") {
    page.drawText("FREQUENCY DISTRIBUTION & CENTRAL TENDENCY", { x: x + 12, y: yTop - 15, size: 8, font: fontBold, color: cRed });
    const bars = [14, 28, 48, 36, 18];
    bars.forEach((bh, idx) => {
      page.drawRectangle({
        x: x + 45 + idx * 32,
        y: yBot + 18,
        width: 22,
        height: bh,
        color: idx === 2 ? cRed : cWhite,
        borderColor: cBlack,
        borderWidth: 0.9,
      });
    });
    page.drawText("Mode (Peak)", { x: x + 98, y: yBot + 7, size: 7.5, font: fontBold, color: cRed });
    page.drawText("Mode = 3 * Median - 2 * Mean", { x: x + 260, y: cy + 8, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("SD = sqrt(Variance)  |  CV = (SD/Mean)*100", { x: x + 260, y: cy - 8, size: 8, font: fontRegular, color: cBlack });
  } else if (type === "clock_angles") {
    page.drawText("CLOCK FACE HAND SPEEDS (360 DEG)", { x: x + 12, y: yTop - 15, size: 8, font: fontBold, color: cRed });
    const ccx = x + 95, ccy = cy - 4;
    page.drawCircle({ x: ccx, y: ccy, size: 32, borderColor: cBlack, borderWidth: 1.2 });
    page.drawLine({ start: { x: ccx, y: ccy }, end: { x: ccx, y: ccy + 25 }, thickness: 1.5, color: cRed });
    page.drawLine({ start: { x: ccx, y: ccy }, end: { x: ccx + 18, y: ccy }, thickness: 1.8, color: cBlack });
    page.drawText("12", { x: ccx - 5, y: ccy + 34, size: 7.5, font: fontBold, color: cBlack });
    page.drawText("3", { x: ccx + 35, y: ccy - 3, size: 7.5, font: fontBold, color: cBlack });
    page.drawText("Min hand = 6 deg/min  |  Hour hand = 0.5 deg/min", { x: x + 190, y: cy + 8, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("Relative Gain = 5.5 deg/min  |  Right Angle = 90 deg", { x: x + 190, y: cy - 8, size: 8, font: fontRegular, color: cBlack });
  } else if (type === "blood_tree") {
    page.drawText("GENERATIONAL FAMILY TREE NOTATION", { x: x + 12, y: yTop - 15, size: 8, font: fontBold, color: cRed });
    page.drawRectangle({ x: x + 60, y: yTop - 44, width: 65, height: 18, borderColor: cBlack, borderWidth: 1 });
    page.drawText("Father (+)", { x: x + 70, y: yTop - 38, size: 7.5, font: fontBold, color: cBlack });
    page.drawText("=", { x: x + 132, y: yTop - 38, size: 9, font: fontBold, color: cRed });
    page.drawRectangle({ x: x + 145, y: yTop - 44, width: 65, height: 18, borderColor: cRed, borderWidth: 1 });
    page.drawText("Mother (-)", { x: x + 155, y: yTop - 38, size: 7.5, font: fontBold, color: cRed });
    page.drawLine({ start: { x: x + 135, y: yTop - 44 }, end: { x: x + 135, y: yBot + 32 }, thickness: 1, color: cBlack });
    page.drawRectangle({ x: x + 98, y: yBot + 14, width: 75, height: 18, borderColor: cBlack, borderWidth: 1 });
    page.drawText("Child (Gen 0)", { x: x + 108, y: yBot + 20, size: 7.5, font: fontBold, color: cBlack });
    page.drawText("+ : Male  |  - : Female  |  = : Couple  |  -- : Sibling", { x: x + 245, y: cy - 2, size: 8, font: fontBold, color: cBlack });
  } else if (type === "dice_net") {
    page.drawText("UNFOLDED CUBE NET (OPPOSITE FACES SKIP ONE SQUARE)", { x: x + 12, y: yTop - 15, size: 8, font: fontBold, color: cRed });
    const s = 22;
    const labels = ["A", "B", "C", "D"];
    labels.forEach((lbl, idx) => {
      page.drawRectangle({
        x: x + 45 + idx * s,
        y: cy - 14,
        width: s,
        height: s,
        color: cWhite,
        borderColor: idx % 2 === 0 ? cRed : cBlack,
        borderWidth: 1.1,
      });
      page.drawText(lbl, { x: x + 52 + idx * s, y: cy - 7, size: 9, font: fontBold, color: idx % 2 === 0 ? cRed : cBlack });
    });
    page.drawRectangle({ x: x + 45 + s, y: cy - 14 + s, width: s, height: s, borderColor: cBlack, borderWidth: 1 });
    page.drawText("E", { x: x + 52 + s, y: cy - 7 + s, size: 9, font: fontBold, color: cBlack });
    page.drawRectangle({ x: x + 45 + s, y: cy - 14 - s, width: s, height: s, borderColor: cBlack, borderWidth: 1 });
    page.drawText("F", { x: x + 52 + s, y: cy - 7 - s, size: 9, font: fontBold, color: cBlack });
    page.drawText("Opposites: A <-> C  |  B <-> D  |  E <-> F", { x: x + 190, y: cy - 4, size: 8.5, font: fontBold, color: cBlack });
  } else if (type === "syllogism_venn") {
    page.drawText("STANDARD SYLLOGISM VENN MODELS", { x: x + 12, y: yTop - 15, size: 8, font: fontBold, color: cRed });
    // All A are B
    page.drawCircle({ x: x + 80, y: cy - 4, size: 26, borderColor: cBlack, borderWidth: 1.1 });
    page.drawCircle({ x: x + 80, y: cy - 4, size: 13, borderColor: cRed, borderWidth: 1.1 });
    page.drawText("All A are B", { x: x + 56, y: yBot + 8, size: 7.5, font: fontBold, color: cBlack });
    // Some A are B
    page.drawCircle({ x: x + 230, y: cy - 4, size: 22, borderColor: cRed, borderWidth: 1.1 });
    page.drawCircle({ x: x + 252, y: cy - 4, size: 22, borderColor: cBlack, borderWidth: 1.1 });
    page.drawText("Some A are B", { x: x + 214, y: yBot + 8, size: 7.5, font: fontBold, color: cBlack });
    // No A is B
    page.drawCircle({ x: x + 380, y: cy - 4, size: 20, borderColor: cRed, borderWidth: 1.1 });
    page.drawCircle({ x: x + 432, y: cy - 4, size: 20, borderColor: cBlack, borderWidth: 1.1 });
    page.drawText("No A is B", { x: x + 386, y: yBot + 8, size: 7.5, font: fontBold, color: cBlack });
  } else if (type === "painted_cube") {
    page.drawText("3D PAINTED CUBE FACE CLASSIFICATION (n x n x n)", { x: x + 12, y: yTop - 15, size: 8, font: fontBold, color: cRed });
    page.drawRectangle({ x: x + 42, y: yBot + 16, width: 54, height: 54, borderColor: cBlack, borderWidth: 1 });
    for (let k = 1; k < 3; k++) {
      page.drawLine({ start: { x: x + 42 + k * 18, y: yBot + 16 }, end: { x: x + 42 + k * 18, y: yBot + 70 }, thickness: 0.8, color: cBlack });
      page.drawLine({ start: { x: x + 42, y: yBot + 16 + k * 18 }, end: { x: x + 96, y: yBot + 16 + k * 18 }, thickness: 0.8, color: cBlack });
    }
    page.drawRectangle({ x: x + 60, y: yBot + 34, width: 18, height: 18, color: cRed });
    page.drawText("Corners = 8 (3 faces)  |  Edges = 12*(n-2) (2 faces)", { x: x + 135, y: cy + 8, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("Centers = 6*(n-2)^2 (1 face)  |  Inner = (n-2)^3 (0 faces)", { x: x + 135, y: cy - 8, size: 8.5, font: fontBold, color: cRed });
  } else if (type === "direction_compass") {
    page.drawText("8-POINT DIRECTION COMPASS ROSE", { x: x + 12, y: yTop - 15, size: 8, font: fontBold, color: cRed });
    const dcx = x + 110, dcy = cy - 4;
    page.drawLine({ start: { x: dcx, y: dcy - 28 }, end: { x: dcx, y: dcy + 28 }, thickness: 1.3, color: cRed });
    page.drawLine({ start: { x: dcx - 28, y: dcy }, end: { x: dcx + 28, y: dcy }, thickness: 1.3, color: cBlack });
    page.drawText("N", { x: dcx - 3, y: dcy + 31, size: 8, font: fontBold, color: cRed });
    page.drawText("S", { x: dcx - 3, y: dcy - 38, size: 8, font: fontBold, color: cBlack });
    page.drawText("E", { x: dcx + 32, y: dcy - 3, size: 8, font: fontBold, color: cBlack });
    page.drawText("W", { x: dcx - 40, y: dcy - 3, size: 8, font: fontBold, color: cBlack });
    page.drawText("Morning Shadow -> West  |  Evening Shadow -> East", { x: x + 190, y: cy + 8, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("Right Turn = +90 deg CW  |  Left Turn = -90 deg CCW", { x: x + 190, y: cy - 8, size: 8, font: fontRegular, color: cBlack });
  } else if (type === "seating_circle") {
    page.drawText("CIRCULAR SEATING ORIENTATION (FACING CENTER)", { x: x + 12, y: yTop - 15, size: 8, font: fontBold, color: cRed });
    const scx = x + 100, scy = cy - 4;
    page.drawCircle({ x: scx, y: scy, size: 28, borderColor: cBlack, borderWidth: 1.2 });
    page.drawCircle({ x: scx, y: scy + 28, size: 4, color: cRed });
    page.drawCircle({ x: scx + 28, y: scy, size: 4, color: cBlack });
    page.drawCircle({ x: scx, y: scy - 28, size: 4, color: cRed });
    page.drawCircle({ x: scx - 28, y: scy, size: 4, color: cBlack });
    page.drawText("Facing Center: Left = Clockwise  |  Right = Anti-clockwise", { x: x + 170, y: cy + 8, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("Facing Outside: Left = Anti-clockwise  |  Right = Clockwise", { x: x + 170, y: cy - 8, size: 8, font: fontRegular, color: cBlack });
  }

  return yBot - 12;
}

async function generateArvPdf(topic) {
  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontCode = await pdfDoc.embedFont(StandardFonts.Courier);
  const fonts = { fontRegular, fontBold, fontCode };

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

    let y = PAGE_H - 92;
    cover.drawText("BEE", { x: MARGIN_X + 20, y, size: 22, font: fontBold, color: cBlack });
    cover.drawText("NEXT", { x: MARGIN_X + 67, y, size: 22, font: fontBold, color: cRed });
    const badge = topic.section.toUpperCase();
    const bw = fontBold.widthOfTextAtSize(badge, 8.5);
    cover.drawText(badge, { x: PAGE_W - MARGIN_X - 20 - bw, y: y + 5, size: 8.5, font: fontBold, color: cBlack });

    y -= 20;
    cover.drawLine({ start: { x: MARGIN_X + 20, y }, end: { x: PAGE_W - MARGIN_X - 20, y }, thickness: 0.8, color: cBlack });

    y -= 34;
    cover.drawText("TCS NQT - 2027", { x: MARGIN_X + 20, y, size: 20, font: fontBold, color: cBlack });
    y -= 26;

    const titleLines = wrapText(topic.title, fontBold, 15, CONTENT_W - 40);
    for (const l of titleLines) {
      cover.drawText(l, { x: MARGIN_X + 20, y, size: 15, font: fontBold, color: cRed });
      y -= 20;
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
      `${topic.section}  |  Topic ${topic.order}  |  ${topic.questions.length} Solved Questions & Formulas`,
      { x: MARGIN_X + 30, y: y - 16, size: 8.5, font: fontBold, color: cBlack }
    );

    y -= 46;
    cover.drawText("LESSON COVERAGE", { x: MARGIN_X + 20, y, size: 9.5, font: fontBold, color: cRed });
    y -= 18;
    for (const c of topic.concepts) {
      cover.drawText(`- ${c.heading}`, { x: MARGIN_X + 24, y, size: 9.5, font: fontBold, color: cBlack });
      y -= 16;
    }
    cover.drawText(`- Key Formulas, Rules & Shortcuts`, { x: MARGIN_X + 24, y, size: 9.5, font: fontBold, color: cBlack });
    y -= 16;
    cover.drawText(`- Worked Examples & ${topic.questions.length} Topic-Specific Questions`, { x: MARGIN_X + 24, y, size: 9.5, font: fontBold, color: cBlack });

    // Source Attribution Box
    cover.drawRectangle({
      x: MARGIN_X + 20,
      y: 80,
      width: CONTENT_W - 40,
      height: 56,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.75,
    });
    cover.drawRectangle({ x: MARGIN_X + 20, y: 80, width: 3, height: 56, color: cRed });
    cover.drawText("SOURCE ATTRIBUTION & PREPARATION GUIDE", { x: MARGIN_X + 30, y: 123, size: 8.2, font: fontBold, color: cRed });
    cover.drawText("Syllabus Scope: Based on public syllabus topic lessons reference (takeuforward.org).", { x: MARGIN_X + 30, y: 109, size: 8, font: fontRegular, color: cBlack });
    cover.drawText("Explanations, rules, formulas, worked examples, and practice questions are authored for BeeNext.", { x: MARGIN_X + 30, y: 97, size: 8, font: fontRegular, color: cBlack });
    cover.drawText("Covers Topic Lesson fundamentals exclusively for fast, structured placement revision.", { x: MARGIN_X + 30, y: 86, size: 7.8, font: fontRegular, color: cBlack });
  }

  // ==========================================
  // PAGE 2+: CONCEPTS, FORMULAS, DIAGRAM, EXAMPLES
  // ==========================================
  let page = createPage();
  let y = TOP_Y;

  const ensureSpace = (needed) => {
    if (y - needed < MIN_Y) {
      page = createPage();
      y = TOP_Y;
    }
  };

  // Topic Heading (Red)
  const mainTitleLines = wrapText(topic.title, fontBold, 14, CONTENT_W);
  for (const tl of mainTitleLines) {
    page.drawText(tl, { x: MARGIN_X, y: y - 10, size: 14, font: fontBold, color: cRed });
    y -= 18;
  }
  page.drawLine({ start: { x: MARGIN_X, y }, end: { x: PAGE_W - MARGIN_X, y }, thickness: 1, color: cRed });
  y -= 16;

  // Concepts & Definitions
  for (const concept of topic.concepts) {
    const bulletBlocks = concept.points.map((pt) => wrapText(`- ${pt}`, fontRegular, 9.2, CONTENT_W - 8));
    const needed = 16 + bulletBlocks.reduce((acc, ls) => acc + ls.length * 12.2 + 4, 0) + 6;
    ensureSpace(Math.min(needed, 120));

    page.drawText(concept.heading, { x: MARGIN_X, y: y - 8, size: 10.5, font: fontBold, color: cRed });
    y -= 16;

    for (const lines of bulletBlocks) {
      ensureSpace(lines.length * 12.2 + 6);
      for (const line of lines) {
        page.drawText(line, { x: MARGIN_X + 6, y: y - 8, size: 9.2, font: fontRegular, color: cBlack });
        y -= 12.2;
      }
      y -= 3;
    }
    y -= 6;
  }

  // Formulas, Rules & Shortcuts Table
  if (topic.formulas && topic.formulas.length > 0) {
    const rowBlocks = topic.formulas.map((f) => ({
      title: f.title,
      lines: wrapText(f.formula, fontCode, 8.6, CONTENT_W - 155),
    }));
    const tableH = rowBlocks.reduce((sum, r) => sum + Math.max(20, r.lines.length * 11 + 8), 0);
    ensureSpace(22 + tableH + 10);

    page.drawText("Formulas, Rules & Shortcuts", { x: MARGIN_X, y: y - 8, size: 10.5, font: fontBold, color: cRed });
    y -= 16;

    for (const row of rowBlocks) {
      const rh = Math.max(20, row.lines.length * 11 + 8);
      page.drawRectangle({
        x: MARGIN_X,
        y: y - rh,
        width: CONTENT_W,
        height: rh,
        color: cWhite,
        borderColor: cBlack,
        borderWidth: 0.75,
      });
      page.drawLine({ start: { x: MARGIN_X + 138, y }, end: { x: MARGIN_X + 138, y: y - rh }, thickness: 0.75, color: cBlack });
      const titleLines = wrapText(row.title, fontBold, 8.3, 128);
      let ty = y - 12;
      for (const tl of titleLines) {
        page.drawText(tl, { x: MARGIN_X + 6, y: ty, size: 8.3, font: fontBold, color: cBlack });
        ty -= 10;
      }
      let fy = y - 12;
      for (const fl of row.lines) {
        page.drawText(fl, { x: MARGIN_X + 145, y: fy, size: 8.6, font: fontCode, color: cBlack });
        fy -= 11;
      }
      y -= rh;
    }
    y -= 14;
  }

  // Vector Diagram if applicable
  if (topic.diagramType) {
    ensureSpace(122);
    y = drawDiagram(page, y, topic.diagramType, fonts);
  }

  // Worked Examples
  if (topic.examples && topic.examples.length > 0) {
    for (const ex of topic.examples) {
      const probLines = wrapText(ex.problem, fontBold, 9.1, CONTENT_W - 16);
      const stepLines = ex.steps.flatMap((s) => wrapText(`- ${s}`, fontRegular, 8.9, CONTENT_W - 20));
      const boxH = 16 + probLines.length * 12 + stepLines.length * 11.8 + 20;
      ensureSpace(boxH + 14);

      page.drawText(ex.title, { x: MARGIN_X, y: y - 8, size: 10, font: fontBold, color: cRed });
      y -= 15;

      page.drawRectangle({
        x: MARGIN_X,
        y: y - boxH,
        width: CONTENT_W,
        height: boxH,
        color: cWhite,
        borderColor: cBlack,
        borderWidth: 0.85,
      });
      page.drawRectangle({ x: MARGIN_X, y: y - boxH, width: 3, height: boxH, color: cRed });

      let ey = y - 13;
      for (const pl of probLines) {
        page.drawText(pl, { x: MARGIN_X + 10, y: ey, size: 9.1, font: fontBold, color: cBlack });
        ey -= 12;
      }
      ey -= 2;
      for (const sl of stepLines) {
        page.drawText(sl, { x: MARGIN_X + 12, y: ey, size: 8.9, font: fontRegular, color: cBlack });
        ey -= 11.8;
      }
      ey -= 2;
      page.drawText(`Answer: ${ex.answer}`, { x: MARGIN_X + 10, y: ey, size: 9.1, font: fontBold, color: cBlack });
      y -= boxH + 14;
    }
  }

  // ==========================================
  // TOPIC-SPECIFIC QUESTIONS & SOLUTIONS
  // ==========================================
  ensureSpace(95);
  page.drawText("Topic-Specific Questions & Step-by-Step Solutions", {
    x: MARGIN_X,
    y: y - 9,
    size: 11,
    font: fontBold,
    color: cRed,
  });
  y -= 16;
  page.drawLine({ start: { x: MARGIN_X, y }, end: { x: PAGE_W - MARGIN_X, y }, thickness: 0.9, color: cRed });
  y -= 14;

  for (const q of topic.questions) {
    const qLines = wrapText(`Q${q.number}. ${q.question}`, fontBold, 9.6, CONTENT_W);
    const ansLines = wrapText(`Answer: ${q.answer}`, fontBold, 9.1, CONTENT_W - 10);
    const expLines = q.explanation.flatMap((line) => wrapText(line, fontRegular, 9.0, CONTENT_W - 14));
    const totalNeeded = qLines.length * 13 + ansLines.length * 12.2 + expLines.length * 12 + 24;

    ensureSpace(totalNeeded);

    for (const ql of qLines) {
      page.drawText(ql, { x: MARGIN_X, y: y - 8, size: 9.6, font: fontBold, color: cRed });
      y -= 13;
    }
    y -= 2;
    for (const al of ansLines) {
      page.drawText(al, { x: MARGIN_X + 6, y: y - 8, size: 9.1, font: fontBold, color: cBlack });
      y -= 12.2;
    }
    y -= 2;
    for (const el of expLines) {
      page.drawText(el, { x: MARGIN_X + 10, y: y - 8, size: 9.0, font: fontRegular, color: cBlack });
      y -= 12;
    }
    y -= 6;
    page.drawLine({ start: { x: MARGIN_X, y }, end: { x: PAGE_W - MARGIN_X, y }, thickness: 0.4, color: cBlack });
    y -= 10;
  }

  // ==========================================
  // HEADERS & FOOTERS
  // ==========================================
  const totalPages = pages.length;
  let rightHeader = `TCS NQT - 2027 • ${topic.title.toUpperCase()}`;
  while (fontBold.widthOfTextAtSize(rightHeader, 8) > CONTENT_W - 95 && rightHeader.length > 20) {
    rightHeader = rightHeader.slice(0, -4) + "...";
  }

  for (let i = 0; i < totalPages; i++) {
    const p = pages[i];
    if (i > 0) {
      p.drawText("BEE", { x: MARGIN_X, y: PAGE_H - 35, size: 11.5, font: fontBold, color: cBlack });
      p.drawText("NEXT", { x: MARGIN_X + 24, y: PAGE_H - 35, size: 11.5, font: fontBold, color: cRed });
      const hw = fontBold.widthOfTextAtSize(rightHeader, 8);
      p.drawText(rightHeader, { x: PAGE_W - MARGIN_X - hw, y: PAGE_H - 34, size: 8, font: fontBold, color: cBlack });
      p.drawLine({ start: { x: MARGIN_X, y: PAGE_H - 44 }, end: { x: PAGE_W - MARGIN_X, y: PAGE_H - 44 }, thickness: 0.75, color: cBlack });
    }
    p.drawLine({ start: { x: MARGIN_X, y: 46 }, end: { x: PAGE_W - MARGIN_X, y: 46 }, thickness: 0.75, color: cBlack });
    p.drawText("BEENEXT • TCS NQT - 2027 Placement Preparation", { x: MARGIN_X, y: 32, size: 8, font: fontRegular, color: cBlack });
    const pageStr = `Page ${i + 1} of ${totalPages}`;
    const pw = fontBold.widthOfTextAtSize(pageStr, 8);
    p.drawText(pageStr, { x: PAGE_W - MARGIN_X - pw, y: 32, size: 8, font: fontBold, color: cBlack });
  }

  return { bytes: await pdfDoc.save(), totalPages };
}

async function main() {
  const allTopics = [...quantA, ...quantB, ...quantC, ...logicalA, ...logicalB, ...verbal];
  assert.equal(allTopics.length, 47, "Expected exactly 47 topics across Quant/Logical/Verbal");

  // Validate ASCII WinAnsi compatibility across every field
  for (const t of allTopics) {
    checkAsciiWinAnsi(t.section, `${t.title} section`);
    checkAsciiWinAnsi(t.title, `${t.title} title`);
    for (const c of t.concepts) {
      checkAsciiWinAnsi(c.heading, `${t.title} concept heading`);
      c.points.forEach((p, idx) => checkAsciiWinAnsi(p, `${t.title} concept pt ${idx}`));
    }
    for (const f of t.formulas || []) {
      checkAsciiWinAnsi(f.title, `${t.title} formula title`);
      checkAsciiWinAnsi(f.formula, `${t.title} formula`);
    }
    for (const e of t.examples || []) {
      checkAsciiWinAnsi(e.title, `${t.title} example title`);
      checkAsciiWinAnsi(e.problem, `${t.title} example problem`);
      e.steps.forEach((s, idx) => checkAsciiWinAnsi(s, `${t.title} example step ${idx}`));
      checkAsciiWinAnsi(e.answer, `${t.title} example answer`);
    }
    for (const q of t.questions) {
      checkAsciiWinAnsi(q.question, `${t.title} Q${q.number}`);
      checkAsciiWinAnsi(q.answer, `${t.title} Q${q.number} answer`);
      q.explanation.forEach((ex, idx) => checkAsciiWinAnsi(ex, `${t.title} Q${q.number} exp ${idx}`));
    }
  }

  const rootDir = path.resolve(process.cwd(), "protected_notes");
  const tcsDir = path.resolve(rootDir, "tcs-nqt");
  fs.mkdirSync(tcsDir, { recursive: true });

  const stats = {};
  let grandTotalBytes = 0;
  let grandTotalPages = 0;

  for (const topic of allTopics) {
    const { bytes, totalPages } = await generateArvPdf(topic);
    fs.writeFileSync(path.resolve(tcsDir, topic.pdfFile), bytes);
    fs.writeFileSync(path.resolve(rootDir, topic.pdfFile), bytes);

    if (!stats[topic.section]) stats[topic.section] = { count: 0, bytes: 0, pages: 0 };
    stats[topic.section].count += 1;
    stats[topic.section].bytes += bytes.length;
    stats[topic.section].pages += totalPages;
    grandTotalBytes += bytes.length;
    grandTotalPages += totalPages;

    console.log(`[${topic.section}] ${topic.order}. ${topic.title} -> ${totalPages} pages (${(bytes.length / 1024).toFixed(1)} KB)`);
  }

  console.log("\n============================================================");
  for (const [sec, s] of Object.entries(stats)) {
    console.log(`${sec}: ${s.count} PDFs | ${s.pages} pages | ${(s.bytes / 1024).toFixed(1)} KB`);
  }
  console.log(`COMBINED TOTAL: ${allTopics.length} PDFs | ${grandTotalPages} pages | ${(grandTotalBytes / 1024).toFixed(1)} KB (${(grandTotalBytes / 1024 / 1024).toFixed(2)} MB)`);
}

main().catch((err) => {
  console.error("Failed to generate ARV PDFs:", err);
  process.exit(1);
});
