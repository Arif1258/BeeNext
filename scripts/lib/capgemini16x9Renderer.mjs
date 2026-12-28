import { sanitizePdfConfig } from "./sanitizePdfConfig.mjs";
import { PDFDocument } from "pdf-lib";
import {
  PAGE_W,
  PAGE_H,
  MARGIN_X,
  COL_GAP,
  COL_W,
  TOP_Y,
  MIN_Y,
  sanitizeWinAnsi,
  wrapText,
  wrapCodeLine,
  embedStandardFonts,
  createWhite16x9Page,
  stampHeadersAndFooters16x9,
} from "./beenextPdf16x9.mjs";
import { JP_COLORS, drawCustomDiagram } from "./juspay16x9Renderer.mjs";

const RIGHT_X = MARGIN_X + COL_W + COL_GAP;
const DIVIDER_X = MARGIN_X + COL_W + COL_GAP / 2;

/**
 * Minimalist Capgemini-inspired spade/curve emblem + uppercase wordmark
 * strictly using Red, Black, and White matching BeeNext's PDF palette.
 */
export function drawCapgeminiLogo(
  page,
  fontBold,
  x,
  y,
  scale = 1,
  { showSub = false, subLabel = "EXCELLER TRACK" } = {}
) {
  const s = scale;
  page.drawRectangle({
    x,
    y: y - 4 * s,
    width: 22 * s,
    height: 22 * s,
    color: JP_COLORS.black,
    borderColor: JP_COLORS.red,
    borderWidth: 1.0 * s,
  });
  // Minimalist geometric Capgemini-style tilted diamond/leaf stroke
  page.drawLine({
    start: { x: x + 6 * s, y: y + 7 * s },
    end: { x: x + 11 * s, y: y + 13 * s },
    thickness: 2.0 * s,
    color: JP_COLORS.red,
  });
  page.drawLine({
    start: { x: x + 11 * s, y: y + 13 * s },
    end: { x: x + 16 * s, y: y + 7 * s },
    thickness: 2.0 * s,
    color: JP_COLORS.white,
  });
  page.drawLine({
    start: { x: x + 16 * s, y: y + 7 * s },
    end: { x: x + 11 * s, y: y + 1.2 * s },
    thickness: 2.0 * s,
    color: JP_COLORS.red,
  });
  page.drawLine({
    start: { x: x + 11 * s, y: y + 1.2 * s },
    end: { x: x + 6 * s, y: y + 7 * s },
    thickness: 2.0 * s,
    color: JP_COLORS.white,
  });

  page.drawText("CAP", {
    x: x + 28 * s,
    y: y + 1.2 * s,
    size: 12.6 * s,
    font: fontBold,
    color: JP_COLORS.black,
  });
  const pW = fontBold.widthOfTextAtSize("CAP", 12.6 * s);
  page.drawText("GEMINI", {
    x: x + 28 * s + pW,
    y: y + 1.2 * s,
    size: 12.6 * s,
    font: fontBold,
    color: JP_COLORS.red,
  });

  if (showSub) {
    page.drawText(sanitizeWinAnsi(subLabel), {
      x: x + 28.5 * s,
      y: y - 5.2 * s,
      size: 6.0 * s,
      font: fontBold,
      color: JP_COLORS.muted,
    });
  }
}

function drawColDivider(page) {
  page.drawLine({
    start: { x: DIVIDER_X, y: TOP_Y + 4 },
    end: { x: DIVIDER_X, y: MIN_Y + 2 },
    thickness: 0.55,
    color: JP_COLORS.borderGrey,
  });
}

function drawBadge(page, fontBold, xRight, yMid, label, { redText = false } = {}) {
  const txt = sanitizeWinAnsi(label);
  const size = 6.7;
  const pw = fontBold.widthOfTextAtSize(txt, size) + 11;
  const px = xRight - pw;
  page.drawRectangle({
    x: px,
    y: yMid - 4.5,
    width: pw,
    height: 13,
    color: redText ? JP_COLORS.redSoftBg : JP_COLORS.lightGrey,
    borderColor: redText ? JP_COLORS.red : JP_COLORS.borderGrey,
    borderWidth: 0.65,
  });
  page.drawText(txt, {
    x: px + 5.5,
    y: yMid - 0.3,
    size,
    font: fontBold,
    color: redText ? JP_COLORS.red : JP_COLORS.black,
  });
  return pw;
}

function drawCapgeminiCover(page, fonts, cfg, tocPageRefs) {
  const { fontRegular, fontBold } = fonts;
  const frameX = 28;
  const frameY = 20;
  const frameW = PAGE_W - 56;
  const frameH = PAGE_H - 40;

  page.drawRectangle({ x: frameX, y: frameY, width: frameW, height: frameH, color: JP_COLORS.white });
  page.drawRectangle({
    x: frameX,
    y: frameY,
    width: frameW,
    height: frameH,
    borderColor: JP_COLORS.borderGrey,
    borderWidth: 1.0,
  });
  page.drawRectangle({ x: frameX, y: frameY + frameH - 4, width: frameW, height: 4, color: JP_COLORS.red });

  const leftX = frameX + 26;
  const leftW = 368;
  const rightX = leftX + leftW + 26;
  const rightW = frameX + frameW - rightX - 24;

  page.drawLine({
    start: { x: rightX - 13, y: frameY + frameH - 26 },
    end: { x: rightX - 13, y: frameY + 28 },
    thickness: 0.7,
    color: JP_COLORS.borderGrey,
  });

  // Left: Brand + Title + Stats + Notice
  let ly = frameY + frameH - 46;
  page.drawText("BEE", { x: leftX, y: ly, size: 16.5, font: fontBold, color: JP_COLORS.black });
  const beeW = fontBold.widthOfTextAtSize("BEE", 16.5);
  page.drawText("NEXT", { x: leftX + beeW, y: ly, size: 16.5, font: fontBold, color: JP_COLORS.red });
  const nextW = fontBold.widthOfTextAtSize("NEXT", 16.5);
  page.drawLine({
    start: { x: leftX + beeW + nextW + 11, y: ly - 4 },
    end: { x: leftX + beeW + nextW + 11, y: ly + 17 },
    thickness: 1.0,
    color: JP_COLORS.borderGrey,
  });
  drawCapgeminiLogo(page, fontBold, leftX + beeW + nextW + 22, ly - 1, 0.94, {
    showSub: true,
    subLabel: cfg.logoSub || "EXCELLER TRACK",
  });

  page.drawLine({
    start: { x: leftX, y: ly - 14 },
    end: { x: leftX + leftW, y: ly - 14 },
    thickness: 1,
    color: JP_COLORS.borderGrey,
  });

  ly -= 40;
  const catTxt = sanitizeWinAnsi(cfg.categoryLabel.toUpperCase());
  const catW = Math.min(leftW, fontBold.widthOfTextAtSize(catTxt, 7.4) + 16);
  page.drawRectangle({
    x: leftX,
    y: ly - 5,
    width: catW,
    height: 17,
    color: JP_COLORS.lightGrey,
    borderColor: JP_COLORS.borderGrey,
    borderWidth: 0.75,
  });
  page.drawText(catTxt, { x: leftX + 8, y: ly + 0.5, size: 7.4, font: fontBold, color: JP_COLORS.red });

  ly -= 30;
  const titleLines = wrapText(cfg.title, fontBold, 18.2, leftW);
  for (const tl of titleLines) {
    page.drawText(tl, { x: leftX, y: ly, size: 18.2, font: fontBold, color: JP_COLORS.black });
    ly -= 22.0;
  }

  ly -= 4;
  const subLines = wrapText(cfg.subtitle, fontRegular, 9.2, leftW);
  for (const sl of subLines) {
    page.drawText(sl, { x: leftX, y: ly, size: 9.2, font: fontRegular, color: JP_COLORS.darkText });
    ly -= 12.4;
  }

  ly -= 6;
  page.drawRectangle({ x: leftX, y: ly, width: 54, height: 3, color: JP_COLORS.red });
  ly -= 18;

  if (cfg.reportTypeBadge) {
    const rbTxt = sanitizeWinAnsi(cfg.reportTypeBadge);
    const rbW = Math.min(leftW, fontBold.widthOfTextAtSize(rbTxt, 7.0) + 14);
    page.drawRectangle({
      x: leftX,
      y: ly - 14,
      width: rbW,
      height: 16,
      color: JP_COLORS.redSoftBg,
      borderColor: JP_COLORS.red,
      borderWidth: 0.75,
    });
    page.drawText(rbTxt, { x: leftX + 7, y: ly - 9.2, size: 7.0, font: fontBold, color: JP_COLORS.red });
    ly -= 24;
  }

  if (cfg.coverStats?.length) {
    const sw = (leftW - (cfg.coverStats.length - 1) * 6) / cfg.coverStats.length;
    for (let i = 0; i < cfg.coverStats.length; i++) {
      const sx = leftX + i * (sw + 6);
      const st = cfg.coverStats[i];
      page.drawRectangle({
        x: sx,
        y: ly - 32,
        width: sw,
        height: 32,
        color: JP_COLORS.lightGrey,
        borderColor: JP_COLORS.borderGrey,
        borderWidth: 0.7,
      });
      page.drawText(sanitizeWinAnsi(st.value), {
        x: sx + 7,
        y: ly - 14,
        size: 10.4,
        font: fontBold,
        color: i === 0 ? JP_COLORS.red : JP_COLORS.black,
      });
      page.drawText(sanitizeWinAnsi(st.label), {
        x: sx + 7,
        y: ly - 25.5,
        size: 6.1,
        font: fontBold,
        color: JP_COLORS.muted,
      });
    }
    ly -= 42;
  }

  const nLines = wrapText(sanitizeWinAnsi(cfg.noticeText), fontRegular, 7.25, leftW - 18);
  const nH = 20 + nLines.length * 9.5;
  const nY = Math.max(frameY + 40, ly - nH);
  page.drawRectangle({
    x: leftX,
    y: nY,
    width: leftW,
    height: nH,
    color: JP_COLORS.lightGrey,
    borderColor: JP_COLORS.borderGrey,
    borderWidth: 0.75,
  });
  page.drawRectangle({ x: leftX, y: nY, width: 3, height: nH, color: JP_COLORS.red });
  page.drawText(sanitizeWinAnsi(cfg.noticeTitle || "SOURCE VERIFICATION & FORMAT NOTICE"), {
    x: leftX + 9,
    y: nY + nH - 12,
    size: 7.0,
    font: fontBold,
    color: JP_COLORS.red,
  });
  let ny = nY + nH - 22.2;
  for (const nl of nLines) {
    page.drawText(nl, { x: leftX + 9, y: ny, size: 7.25, font: fontRegular, color: JP_COLORS.black });
    ny -= 9.5;
  }

  page.drawText(sanitizeWinAnsi(cfg.footerLeft || "BEENEXT  |  Capgemini Preparation Series  |  Questions Only"), {
    x: leftX,
    y: frameY + 19,
    size: 7.2,
    font: fontRegular,
    color: JP_COLORS.muted,
  });

  // Right: Dynamic TOC
  const tocTopY = frameY + frameH - 36;
  const tocBotY = frameY + 48;
  const tocH = tocTopY - tocBotY;
  page.drawRectangle({
    x: rightX,
    y: tocBotY,
    width: rightW,
    height: tocH,
    color: JP_COLORS.lightGrey,
    borderColor: JP_COLORS.borderGrey,
    borderWidth: 0.9,
  });
  page.drawText("TABLE OF CONTENTS", {
    x: rightX + 16,
    y: tocTopY - 21,
    size: 9.2,
    font: fontBold,
    color: JP_COLORS.black,
  });
  const qTag = "QUESTIONS ONLY  |  NO ANSWERS OR HINTS";
  const qTagW = fontBold.widthOfTextAtSize(qTag, 6.7);
  page.drawText(qTag, {
    x: rightX + rightW - 14 - qTagW,
    y: tocTopY - 20.5,
    size: 6.7,
    font: fontBold,
    color: JP_COLORS.red,
  });
  page.drawLine({
    start: { x: rightX + 14, y: tocTopY - 29 },
    end: { x: rightX + rightW - 14, y: tocTopY - 29 },
    thickness: 1.0,
    color: JP_COLORS.red,
  });

  const entries = cfg.tocEntries || [];
  const gap = 5.5;
  const availH = tocH - 50;
  const cardH = Math.min(44, (availH - gap * Math.max(0, entries.length - 1)) / Math.max(1, entries.length));
  let cy = tocTopY - 38;
  for (const e of entries) {
    const pNum = tocPageRefs[e.id] || 2;
    page.drawRectangle({
      x: rightX + 14,
      y: cy - cardH,
      width: rightW - 28,
      height: cardH,
      color: JP_COLORS.white,
      borderColor: JP_COLORS.borderGrey,
      borderWidth: 0.7,
    });
    page.drawRectangle({
      x: rightX + 14,
      y: cy - cardH,
      width: 2.8,
      height: cardH,
      color: e.isActual ? JP_COLORS.red : JP_COLORS.black,
    });
    page.drawText(e.num, {
      x: rightX + 23,
      y: cy - cardH / 2 - 2.6,
      size: 8.6,
      font: fontBold,
      color: JP_COLORS.red,
    });
    const maxTitleW = rightW - 138;
    const tLines = wrapText(sanitizeWinAnsi(e.label), fontBold, 8.0, maxTitleW).slice(0, 1);
    page.drawText(tLines[0] || "", {
      x: rightX + 44,
      y: cy - cardH / 2 - 2.5,
      size: 8.0,
      font: fontBold,
      color: JP_COLORS.black,
    });
    if (e.meta) {
      drawBadge(page, fontBold, rightX + rightW - 56, cy - cardH / 2 + 1.5, e.meta, { redText: Boolean(e.isActual) });
    }
    const pStr = `p. ${pNum}`;
    const pW = fontBold.widthOfTextAtSize(pStr, 7.6);
    page.drawText(pStr, {
      x: rightX + rightW - 22 - pW,
      y: cy - cardH / 2 - 2.5,
      size: 7.6,
      font: fontBold,
      color: JP_COLORS.black,
    });
    cy -= cardH + gap;
  }

  // Right-bottom footer line clearly left of Page 1 of N pill (x>=860)
  page.drawText("BEENEXT  |  Red, Black & White Minimal Standard  |  16:9 Landscape  |  Interview Preparation Track", {
    x: rightX + 16,
    y: frameY + 28,
    size: 6.9,
    font: fontRegular,
    color: JP_COLORS.muted,
  });
}

class CapgeminiFlow {
  constructor(pdfDoc, pages, fonts) {
    this.pdfDoc = pdfDoc;
    this.pages = pages;
    this.fonts = fonts;
    this.page = null;
    this.col = 0;
    this.y = TOP_Y;
    this.col0BottomY = TOP_Y;
    this.col1Filled = false;
    this.pageNum = 1;
    this.sectionPages = {};
  }

  newPage() {
    this.page = createWhite16x9Page(this.pdfDoc, this.pages);
    this.pageNum = this.pages.length;
    this.col = 0;
    this.y = TOP_Y;
    this.col0BottomY = TOP_Y;
    this.col1Filled = false;
    drawColDivider(this.page);
  }

  get colX() {
    return this.col === 0 ? MARGIN_X : RIGHT_X;
  }

  nextColumn() {
    if (this.col === 0 && !this.col1Filled) {
      this.col0BottomY = this.y;
      this.col = 1;
      this.col1Filled = true;
      this.y = TOP_Y;
    } else {
      this.newPage();
    }
  }

  ensure(heightNeeded) {
    if (this.y - heightNeeded < MIN_Y + 4) {
      this.nextColumn();
    }
  }

  drawSectionHeader(num, title, subtitle, { badge = "", isActual = false, id = "" } = {}) {
    const subLines = subtitle ? wrapText(sanitizeWinAnsi(subtitle), this.fonts.fontRegular, 7.1, COL_W - 18) : [];
    const h = 23 + (subLines.length ? subLines.length * 8.4 + 2 : 0);
    this.ensure(h + 24);
    if (id && !(id in this.sectionPages)) {
      this.sectionPages[id] = this.pageNum;
    }

    const x = this.colX;
    this.page.drawRectangle({
      x,
      y: this.y - h,
      width: COL_W,
      height: h,
      color: JP_COLORS.lightGrey,
      borderColor: JP_COLORS.borderGrey,
      borderWidth: 0.75,
    });
    this.page.drawRectangle({
      x,
      y: this.y - h,
      width: 3.2,
      height: h,
      color: JP_COLORS.red,
    });

    if (num) {
      this.page.drawText(String(num), {
        x: x + 9,
        y: this.y - 13.5,
        size: 10.2,
        font: this.fonts.fontBold,
        color: JP_COLORS.red,
      });
    }
    let badgeW = 0;
    if (badge) {
      badgeW = drawBadge(this.page, this.fonts.fontBold, x + COL_W - 7, this.y - 10.8, badge, {
        redText: isActual,
      });
    }
    const titleX = num ? x + 23 : x + 9;
    const maxTW = COL_W - (titleX - x) - badgeW - 16;
    const tLines = wrapText(sanitizeWinAnsi(title), this.fonts.fontBold, 9.2, maxTW).slice(0, 1);
    this.page.drawText(tLines[0] || "", {
      x: titleX,
      y: this.y - 13.2,
      size: 9.2,
      font: this.fonts.fontBold,
      color: JP_COLORS.black,
    });

    let sy = this.y - 23.0;
    for (const sl of subLines) {
      this.page.drawText(sl, { x: titleX, y: sy, size: 7.1, font: this.fonts.fontRegular, color: JP_COLORS.muted });
      sy -= 8.4;
    }
    this.y -= h + 6;
  }

  drawSubHeading(text, { color = JP_COLORS.red } = {}) {
    this.ensure(18);
    const x = this.colX;
    this.page.drawText(sanitizeWinAnsi(text), {
      x,
      y: this.y - 8,
      size: 7.8,
      font: this.fonts.fontBold,
      color,
    });
    this.page.drawLine({
      start: { x, y: this.y - 11 },
      end: { x: x + COL_W, y: this.y - 11 },
      thickness: 0.65,
      color: JP_COLORS.borderGrey,
    });
    this.y -= 16;
  }

  drawCallout(title, text, { accent = false } = {}) {
    const lines = wrapText(sanitizeWinAnsi(text), this.fonts.fontRegular, 7.15, COL_W - 18);
    const h = 19 + lines.length * 9.3;
    this.ensure(h + 5);
    const x = this.colX;
    this.page.drawRectangle({
      x,
      y: this.y - h,
      width: COL_W,
      height: h,
      color: accent ? JP_COLORS.redSoftBg : JP_COLORS.lightGrey,
      borderColor: accent ? JP_COLORS.red : JP_COLORS.borderGrey,
      borderWidth: 0.75,
    });
    this.page.drawRectangle({ x, y: this.y - h, width: 2.8, height: h, color: JP_COLORS.red });
    this.page.drawText(sanitizeWinAnsi(title), {
      x: x + 9,
      y: this.y - 11.2,
      size: 6.9,
      font: this.fonts.fontBold,
      color: JP_COLORS.red,
    });
    let ty = this.y - 21.4;
    for (const l of lines) {
      this.page.drawText(l, { x: x + 9, y: ty, size: 7.15, font: this.fonts.fontRegular, color: JP_COLORS.black });
      ty -= 9.3;
    }
    this.y -= h + 6;
  }

  drawBullet(text, { accent = false } = {}) {
    const lines = wrapText(sanitizeWinAnsi(text), this.fonts.fontRegular, 7.15, COL_W - 12);
    const h = lines.length * 9.1 + 1.5;
    this.ensure(h);
    const x = this.colX;
    this.page.drawCircle({
      x: x + 3.2,
      y: this.y - 4.0,
      size: 1.55,
      color: accent ? JP_COLORS.red : JP_COLORS.black,
    });
    let ty = this.y - 6.2;
    for (const l of lines) {
      this.page.drawText(l, { x: x + 9, y: ty, size: 7.15, font: this.fonts.fontRegular, color: JP_COLORS.black });
      ty -= 9.1;
    }
    this.y -= h;
  }

  drawTable(headers, rows, widthsPct = null) {
    const colCount = headers.length;
    const widths = widthsPct
      ? widthsPct.map((p) => (p / 100) * COL_W)
      : Array(colCount).fill(COL_W / colCount);
    const padX = 5;
    const hdrH = 16;

    const rowData = rows.map((r) => {
      const cellLines = r.map((cell, ci) =>
        wrapText(sanitizeWinAnsi(String(cell ?? "")), this.fonts.fontRegular, 6.75, widths[ci] - padX * 2)
      );
      const maxL = Math.max(1, ...cellLines.map((cl) => cl.length));
      return { cellLines, h: Math.max(14.5, maxL * 8.2 + 5.5) };
    });

    const firstRowH = rowData[0]?.h || 16;
    this.ensure(hdrH + firstRowH + 4);

    const drawHeader = () => {
      const x = this.colX;
      this.page.drawRectangle({
        x,
        y: this.y - hdrH,
        width: COL_W,
        height: hdrH,
        color: JP_COLORS.lightGrey,
        borderColor: JP_COLORS.borderGrey,
        borderWidth: 0.7,
      });
      this.page.drawLine({
        start: { x, y: this.y - hdrH },
        end: { x: x + COL_W, y: this.y - hdrH },
        thickness: 0.9,
        color: JP_COLORS.red,
      });
      let cx = x;
      for (let i = 0; i < colCount; i++) {
        this.page.drawText(sanitizeWinAnsi(headers[i]), {
          x: cx + padX,
          y: this.y - 11.2,
          size: 6.85,
          font: this.fonts.fontBold,
          color: JP_COLORS.black,
        });
        cx += widths[i];
      }
      this.y -= hdrH;
    };

    drawHeader();
    for (let ri = 0; ri < rowData.length; ri++) {
      const rd = rowData[ri];
      if (this.y - rd.h < MIN_Y + 4) {
        this.nextColumn();
        drawHeader();
      }
      const x = this.colX;
      this.page.drawRectangle({
        x,
        y: this.y - rd.h,
        width: COL_W,
        height: rd.h,
        color: ri % 2 === 1 ? JP_COLORS.white : JP_COLORS.tableAlt,
        borderColor: JP_COLORS.borderGrey,
        borderWidth: 0.45,
      });
      let cx = x;
      for (let ci = 0; ci < colCount; ci++) {
        let ty = this.y - 9.0;
        const fnt = ci === 0 ? this.fonts.fontBold : this.fonts.fontRegular;
        for (const ln of rd.cellLines[ci]) {
          this.page.drawText(ln, { x: cx + padX, y: ty, size: 6.75, font: fnt, color: JP_COLORS.black });
          ty -= 8.2;
        }
        cx += widths[ci];
      }
      this.y -= rd.h;
    }
    this.y -= 6;
  }

  drawDiagram(spec) {
    const h = spec.height || 86;
    this.ensure(h + 8);
    drawCustomDiagram(this.page, this.fonts, spec, this.colX, this.y, COL_W);
    this.y -= h + 8;
  }

  drawQuestion(numLabel, qText, { subLabel = "", isActual = false, followUps = [] } = {}) {
    const badgeW = 24;
    const textW = COL_W - badgeW - 14;
    const qLines = wrapText(sanitizeWinAnsi(qText), this.fonts.fontRegular, 7.1, textW);
    const fuLines = followUps.flatMap((fu) =>
      wrapText(sanitizeWinAnsi(`Follow-up: ${fu}`), this.fonts.fontRegular, 6.55, textW - 6)
    );
    const subH = subLabel ? 9.2 : 0;
    const h = Math.max(20, subH + qLines.length * 8.9 + fuLines.length * 7.8 + 8.5);
    this.ensure(h + 3);

    const x = this.colX;
    this.page.drawRectangle({
      x,
      y: this.y - h,
      width: COL_W,
      height: h,
      color: JP_COLORS.white,
      borderColor: isActual ? JP_COLORS.red : JP_COLORS.borderGrey,
      borderWidth: isActual ? 0.72 : 0.6,
    });
    this.page.drawRectangle({
      x,
      y: this.y - h,
      width: badgeW,
      height: h,
      color: isActual ? JP_COLORS.red : JP_COLORS.lightGrey,
      borderColor: isActual ? JP_COLORS.red : JP_COLORS.borderGrey,
      borderWidth: 0.45,
    });
    const numStr = sanitizeWinAnsi(numLabel);
    const nw = this.fonts.fontBold.widthOfTextAtSize(numStr, 6.6);
    this.page.drawText(numStr, {
      x: x + (badgeW - nw) / 2,
      y: this.y - 11.4,
      size: 6.6,
      font: this.fonts.fontBold,
      color: isActual ? JP_COLORS.white : JP_COLORS.red,
    });

    let ty = this.y - 9.2;
    if (subLabel) {
      this.page.drawText(sanitizeWinAnsi(subLabel.toUpperCase()), {
        x: x + badgeW + 6.5,
        y: ty,
        size: 6.0,
        font: this.fonts.fontBold,
        color: JP_COLORS.red,
      });
      ty -= 9.0;
    }
    for (const ql of qLines) {
      this.page.drawText(ql, { x: x + badgeW + 6.5, y: ty, size: 7.1, font: this.fonts.fontRegular, color: JP_COLORS.black });
      ty -= 8.9;
    }
    if (fuLines.length) {
      ty -= 1;
      for (const fl of fuLines) {
        this.page.drawText(fl, { x: x + badgeW + 12, y: ty, size: 6.55, font: this.fonts.fontRegular, color: JP_COLORS.muted });
        ty -= 7.8;
      }
    }
    this.y -= h + 3.2;
  }

  /**
   * Renders a Pseudocode or MCQ item with monospace snippet + A/B/C/D options.
   * Strictly NO answers or hints revealed.
   */
  drawPseudocodeSpec(spec) {
    const padX = 8;
    const innerW = COL_W - padX * 2;
    const codeLines = spec.code
      ? spec.code
          .split("\n")
          .flatMap((ln) => wrapCodeLine(sanitizeWinAnsi(ln), this.fonts.fontCode, 6.65, innerW - 10))
      : [];
    const promptLines = spec.prompt
      ? wrapText(sanitizeWinAnsi(spec.prompt), this.fonts.fontRegular, 6.95, innerW)
      : [];
    const optLines = (spec.options || []).flatMap((op) =>
      wrapText(sanitizeWinAnsi(op), this.fonts.fontCode, 6.45, innerW - 8)
    );
    const hdrH = 17;
    const codeH = codeLines.length ? codeLines.length * 8.1 + 8 : 0;
    const optH = optLines.length ? optLines.length * 7.9 + 6 : 0;
    const totalH = hdrH + 6 + promptLines.length * 8.3 + (codeH ? codeH + 5 : 0) + (optH ? optH + 4 : 0) + 5;

    this.ensure(totalH + 5);
    const x = this.colX;
    this.page.drawRectangle({
      x,
      y: this.y - totalH,
      width: COL_W,
      height: totalH,
      color: JP_COLORS.white,
      borderColor: JP_COLORS.black,
      borderWidth: 0.72,
    });
    this.page.drawRectangle({
      x,
      y: this.y - hdrH,
      width: COL_W,
      height: hdrH,
      color: JP_COLORS.lightGrey,
      borderColor: JP_COLORS.borderGrey,
      borderWidth: 0.55,
    });
    this.page.drawRectangle({ x, y: this.y - hdrH, width: 2.8, height: hdrH, color: JP_COLORS.red });
    const bw = spec.tag ? drawBadge(this.page, this.fonts.fontBold, x + COL_W - 6, this.y - 8.5, spec.tag, { redText: true }) : 0;
    const titleStr = wrapText(sanitizeWinAnsi(spec.title), this.fonts.fontBold, 7.5, COL_W - bw - 18)[0] || "";
    this.page.drawText(titleStr, { x: x + 8, y: this.y - 11.4, size: 7.5, font: this.fonts.fontBold, color: JP_COLORS.black });

    let cy = this.y - hdrH - 9.5;
    for (const pl of promptLines) {
      this.page.drawText(pl, { x: x + padX, y: cy, size: 6.95, font: this.fonts.fontRegular, color: JP_COLORS.black });
      cy -= 8.3;
    }
    if (codeH) {
      cy -= 2;
      this.page.drawRectangle({
        x: x + padX,
        y: cy + 5.5 - codeH,
        width: innerW,
        height: codeH,
        color: JP_COLORS.lightGrey,
        borderColor: JP_COLORS.borderGrey,
        borderWidth: 0.55,
      });
      let codeY = cy - 3.5;
      for (const cl of codeLines) {
        this.page.drawText(cl, { x: x + padX + 5, y: codeY, size: 6.65, font: this.fonts.fontCode, color: JP_COLORS.black });
        codeY -= 8.1;
      }
      cy -= codeH + 3;
    }
    if (optH) {
      this.page.drawText("OPTIONS (NO ANSWER PROVIDED):", {
        x: x + padX,
        y: cy - 3,
        size: 6.0,
        font: this.fonts.fontBold,
        color: JP_COLORS.red,
      });
      cy -= 11;
      for (const ol of optLines) {
        this.page.drawText(ol, { x: x + padX + 4, y: cy, size: 6.45, font: this.fonts.fontCode, color: JP_COLORS.black });
        cy -= 7.9;
      }
    }
    this.y -= totalH + 6;
  }

  drawCodingSpec(spec) {
    const padX = 8;
    const innerW = COL_W - padX * 2;
    const stmtLines = wrapText(sanitizeWinAnsi(spec.statement), this.fonts.fontRegular, 6.95, innerW);
    const ruleLines = (spec.rules || []).flatMap((r) =>
      wrapText(sanitizeWinAnsi(`- ${r}`), this.fonts.fontRegular, 6.65, innerW - 4)
    );
    const conLines = (spec.constraints || []).flatMap((c) =>
      wrapText(sanitizeWinAnsi(`- ${c}`), this.fonts.fontCode, 6.4, innerW - 4)
    );

    const sampleBlocks = (spec.samples || []).map((sm) => {
      const inLines = String(sm.input ?? "")
        .split("\n")
        .flatMap((line) => wrapCodeLine(sanitizeWinAnsi(line), this.fonts.fontCode, 6.3, innerW - 36));
      const outLines = String(sm.output ?? "")
        .split("\n")
        .flatMap((line) => wrapCodeLine(sanitizeWinAnsi(line), this.fonts.fontCode, 6.3, innerW - 36));
      return {
        label: sanitizeWinAnsi(sm.label || "Sample"),
        inLines,
        outLines,
        h: 12 + inLines.length * 7.6 + outLines.length * 7.6 + 6,
      };
    });

    const hdrH = 18;
    const bodyH =
      8 +
      stmtLines.length * 8.4 +
      (ruleLines.length ? 9 + ruleLines.length * 7.9 : 0) +
      (conLines.length ? 9 + conLines.length * 7.6 : 0) +
      sampleBlocks.reduce((acc, s) => acc + s.h + 4, 0) +
      4;
    const totalH = hdrH + bodyH;

    this.ensure(totalH + 5);
    const x = this.colX;

    this.page.drawRectangle({
      x,
      y: this.y - totalH,
      width: COL_W,
      height: totalH,
      color: JP_COLORS.white,
      borderColor: JP_COLORS.black,
      borderWidth: 0.78,
    });
    this.page.drawRectangle({
      x,
      y: this.y - hdrH,
      width: COL_W,
      height: hdrH,
      color: JP_COLORS.lightGrey,
      borderColor: JP_COLORS.borderGrey,
      borderWidth: 0.6,
    });
    this.page.drawRectangle({ x, y: this.y - hdrH, width: 2.8, height: hdrH, color: JP_COLORS.red });
    const bw = spec.tag ? drawBadge(this.page, this.fonts.fontBold, x + COL_W - 6, this.y - 9, spec.tag, { redText: true }) : 0;
    const titleStr = wrapText(sanitizeWinAnsi(spec.title), this.fonts.fontBold, 7.65, COL_W - bw - 18)[0] || "";
    this.page.drawText(titleStr, { x: x + 8, y: this.y - 11.8, size: 7.65, font: this.fonts.fontBold, color: JP_COLORS.black });

    let cy = this.y - hdrH - 9.5;
    for (const sl of stmtLines) {
      this.page.drawText(sl, { x: x + padX, y: cy, size: 6.95, font: this.fonts.fontRegular, color: JP_COLORS.black });
      cy -= 8.4;
    }
    if (ruleLines.length) {
      cy -= 2;
      this.page.drawText("RULES / I/O FORMAT:", { x: x + padX, y: cy, size: 6.3, font: this.fonts.fontBold, color: JP_COLORS.red });
      cy -= 7.8;
      for (const rl of ruleLines) {
        this.page.drawText(rl, { x: x + padX + 2, y: cy, size: 6.65, font: this.fonts.fontRegular, color: JP_COLORS.black });
        cy -= 7.9;
      }
    }
    if (conLines.length) {
      cy -= 2;
      this.page.drawText("CONSTRAINTS:", { x: x + padX, y: cy, size: 6.3, font: this.fonts.fontBold, color: JP_COLORS.red });
      cy -= 7.8;
      for (const cl of conLines) {
        this.page.drawText(cl, { x: x + padX + 2, y: cy, size: 6.4, font: this.fonts.fontCode, color: JP_COLORS.black });
        cy -= 7.6;
      }
    }
    for (const sb of sampleBlocks) {
      cy -= 2;
      this.page.drawRectangle({
        x: x + padX,
        y: cy + 5 - sb.h,
        width: innerW,
        height: sb.h,
        color: JP_COLORS.lightGrey,
        borderColor: JP_COLORS.borderGrey,
        borderWidth: 0.55,
      });
      this.page.drawText(sb.label, { x: x + padX + 5, y: cy - 3.6, size: 6.2, font: this.fonts.fontBold, color: JP_COLORS.black });
      let sy = cy - 11.4;
      for (let i = 0; i < sb.inLines.length; i++) {
        if (i === 0) {
          this.page.drawText("In:", { x: x + padX + 5, y: sy, size: 6.2, font: this.fonts.fontBold, color: JP_COLORS.black });
        }
        this.page.drawText(sb.inLines[i], { x: x + padX + 24, y: sy, size: 6.3, font: this.fonts.fontCode, color: JP_COLORS.black });
        sy -= 7.6;
      }
      for (let i = 0; i < sb.outLines.length; i++) {
        if (i === 0) {
          this.page.drawText("Out:", { x: x + padX + 5, y: sy, size: 6.2, font: this.fonts.fontBold, color: JP_COLORS.red });
        }
        this.page.drawText(sb.outLines[i], { x: x + padX + 24, y: sy, size: 6.3, font: this.fonts.fontCode, color: JP_COLORS.red });
        sy -= 7.6;
      }
      cy -= sb.h + 4;
    }

    this.y -= totalH + 6;
  }

  drawSqlSpec(spec) {
    this.drawSubHeading(`${spec.title}  [${spec.tag || "SQL TASK"}]`, { color: JP_COLORS.red });
    if (spec.context) {
      this.drawCallout("PROBLEM CONTEXT", spec.context, { accent: false });
    }
    for (const tbl of spec.tables || []) {
      this.drawTable(tbl.headers, tbl.rows, tbl.widths || null);
    }
    if (spec.requirements?.length) {
      for (const req of spec.requirements) {
        this.drawBullet(req, { accent: true });
      }
      this.y -= 5;
    }
    if (spec.expectedCols) {
      this.drawCallout("EXPECTED OUTPUT COLUMNS", spec.expectedCols, { accent: true });
    }
  }

  drawFrontendSpec(spec) {
    const padX = 8;
    const innerW = COL_W - padX * 2;
    const descLines = wrapText(sanitizeWinAnsi(spec.description), this.fonts.fontRegular, 6.95, innerW);
    const reqLines = (spec.requirements || []).flatMap((r) =>
      wrapText(sanitizeWinAnsi(`- ${r}`), this.fonts.fontRegular, 6.75, innerW - 4)
    );
    const acLines = (spec.acceptance || []).flatMap((r) =>
      wrapText(sanitizeWinAnsi(`- ${r}`), this.fonts.fontRegular, 6.65, innerW - 4)
    );
    const hdrH = 18;
    const totalH =
      hdrH +
      8 +
      descLines.length * 8.4 +
      (reqLines.length ? 10 + reqLines.length * 8.0 : 0) +
      (acLines.length ? 10 + acLines.length * 7.8 : 0) +
      6;

    this.ensure(totalH + 5);
    const x = this.colX;
    this.page.drawRectangle({
      x,
      y: this.y - totalH,
      width: COL_W,
      height: totalH,
      color: JP_COLORS.white,
      borderColor: JP_COLORS.black,
      borderWidth: 0.72,
    });
    this.page.drawRectangle({
      x,
      y: this.y - hdrH,
      width: COL_W,
      height: hdrH,
      color: JP_COLORS.lightGrey,
      borderColor: JP_COLORS.borderGrey,
      borderWidth: 0.6,
    });
    this.page.drawRectangle({ x, y: this.y - hdrH, width: 2.8, height: hdrH, color: JP_COLORS.red });
    const bw = spec.tag ? drawBadge(this.page, this.fonts.fontBold, x + COL_W - 6, this.y - 9, spec.tag, { redText: true }) : 0;
    const titleStr = wrapText(sanitizeWinAnsi(spec.title), this.fonts.fontBold, 7.6, COL_W - bw - 18)[0] || "";
    this.page.drawText(titleStr, { x: x + 8, y: this.y - 11.8, size: 7.6, font: this.fonts.fontBold, color: JP_COLORS.black });

    let cy = this.y - hdrH - 9.5;
    for (const dl of descLines) {
      this.page.drawText(dl, { x: x + padX, y: cy, size: 6.95, font: this.fonts.fontRegular, color: JP_COLORS.black });
      cy -= 8.4;
    }
    if (reqLines.length) {
      cy -= 2;
      this.page.drawText("REQUIRED FUNCTIONALITY:", { x: x + padX, y: cy, size: 6.3, font: this.fonts.fontBold, color: JP_COLORS.red });
      cy -= 8.0;
      for (const rl of reqLines) {
        this.page.drawText(rl, { x: x + padX + 2, y: cy, size: 6.75, font: this.fonts.fontRegular, color: JP_COLORS.black });
        cy -= 8.0;
      }
    }
    if (acLines.length) {
      cy -= 2;
      this.page.drawText("VALIDATION & EDGE CASES:", { x: x + padX, y: cy, size: 6.3, font: this.fonts.fontBold, color: JP_COLORS.red });
      cy -= 8.0;
      for (const al of acLines) {
        this.page.drawText(al, { x: x + padX + 2, y: cy, size: 6.65, font: this.fonts.fontRegular, color: JP_COLORS.black });
        cy -= 7.8;
      }
    }
    this.y -= totalH + 6;
  }
}

export async function createCapgeminiPdf(cfg) {
  cfg = sanitizePdfConfig(cfg);
  const renderPass = async (pageRefsIn) => {
    const pdfDoc = await PDFDocument.create();
    pdfDoc.setTitle(cfg.title);
    pdfDoc.setAuthor("BeeNext");
    pdfDoc.setSubject(cfg.pdfSubject || `${cfg.title} - Questions Only`);
    pdfDoc.setCreator("BeeNext Company Prep Series");

    const fonts = await embedStandardFonts(pdfDoc);
    const pages = [];
    const coverPage = createWhite16x9Page(pdfDoc, pages);
    drawCapgeminiCover(coverPage, fonts, cfg, pageRefsIn || {});

    const flow = new CapgeminiFlow(pdfDoc, pages, fonts);
    flow.newPage();

    for (const sec of cfg.sections) {
      if (sec.forceNewPage && !(flow.col === 0 && flow.y === TOP_Y)) {
        flow.newPage();
      } else if (sec.fillCol0 && flow.col === 1 && flow.col0BottomY - MIN_Y > 130) {
        flow.col = 0;
        flow.y = flow.col0BottomY - 6;
      } else if (sec.forceNewCol && !(flow.col === 1 && flow.y === TOP_Y) && flow.col === 0 && flow.y !== TOP_Y) {
        flow.nextColumn();
      }

      if (sec.id && !(sec.id in flow.sectionPages)) {
        flow.sectionPages[sec.id] = flow.pageNum;
      }

      if (sec.title) {
        flow.drawSectionHeader(sec.num, sec.title, sec.subtitle, {
          badge: sec.badge || "",
          isActual: Boolean(sec.isActual),
          id: sec.id || "",
        });
      }

      for (const blk of sec.blocks || []) {
        if (blk.type === "callout") {
          flow.drawCallout(blk.title, blk.text, { accent: Boolean(blk.accent) });
        } else if (blk.type === "subheading") {
          flow.drawSubHeading(blk.text, { color: blk.black ? JP_COLORS.black : JP_COLORS.red });
        } else if (blk.type === "table") {
          flow.drawTable(blk.headers, blk.rows, blk.widths || null);
        } else if (blk.type === "diagram") {
          flow.drawDiagram(blk.spec);
        } else if (blk.type === "bullets") {
          for (const b of blk.items) flow.drawBullet(b, { accent: Boolean(blk.accent) });
        } else if (blk.type === "questions") {
          for (const q of blk.items) {
            flow.drawQuestion(q.num, q.text, {
              subLabel: q.subLabel || "",
              isActual: Boolean(sec.isActual || q.isActual),
              followUps: q.followUps || [],
            });
          }
        } else if (blk.type === "pseudocodeSpec") {
          flow.drawPseudocodeSpec(blk.spec);
        } else if (blk.type === "codingSpec") {
          flow.drawCodingSpec(blk.spec);
        } else if (blk.type === "sqlSpec") {
          flow.drawSqlSpec(blk.spec);
        } else if (blk.type === "frontendSpec") {
          flow.drawFrontendSpec(blk.spec);
        }
      }
    }

    stampHeadersAndFooters16x9(pages, fonts, {
      headerRight: `${cfg.headerPrefix || "CAPGEMINI EXCELLER"}  |  ${cfg.headerShort || "EXPERIENCE"}`,
      footerLeft: cfg.footerBottom || "BEENEXT  |  Capgemini Preparation Series  |  Questions Only (No Solutions)",
      skipCoverHeader: true,
    });

    const bytes = await pdfDoc.save();
    return {
      bytes: Buffer.from(bytes),
      pageCount: pages.length,
      pageRefs: flow.sectionPages,
    };
  };

  const pass1 = await renderPass({});
  return renderPass(pass1.pageRefs);
}
