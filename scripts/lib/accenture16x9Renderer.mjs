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
 * Minimalist Accenture-inspired monochrome/red chevron mark + uppercase wordmark.
 */
export function drawAccentureLogo(
  page,
  fontBold,
  x,
  y,
  scale = 1,
  { showSub = false, subLabel = "ASE TRACK" } = {}
) {
  const s = scale;
  // Geometric emblem tile with bold red '>' chevron
  page.drawRectangle({
    x,
    y: y - 4 * s,
    width: 22 * s,
    height: 22 * s,
    color: JP_COLORS.black,
    borderColor: JP_COLORS.red,
    borderWidth: 1.0 * s,
  });
  page.drawLine({
    start: { x: x + 6.5 * s, y: y + 12.2 * s },
    end: { x: x + 15.5 * s, y: y + 7 * s },
    thickness: 2.2 * s,
    color: JP_COLORS.red,
  });
  page.drawLine({
    start: { x: x + 15.5 * s, y: y + 7 * s },
    end: { x: x + 6.5 * s, y: y + 1.8 * s },
    thickness: 2.2 * s,
    color: JP_COLORS.red,
  });

  // Crisp bold uppercase wordmark
  page.drawText("ACCENT", {
    x: x + 28 * s,
    y: y + 1.2 * s,
    size: 13.0 * s,
    font: fontBold,
    color: JP_COLORS.black,
  });
  const accW = fontBold.widthOfTextAtSize("ACCENT", 13.0 * s);
  page.drawText("URE", {
    x: x + 28 * s + accW,
    y: y + 1.2 * s,
    size: 13.0 * s,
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

function drawAccentureCover(page, fonts, cfg, tocPageRefs) {
  const { fontRegular, fontBold } = fonts;
  const frameX = 18;
  const frameY = 18;
  const frameW = PAGE_W - 36;
  const frameH = PAGE_H - 36;

  page.drawRectangle({
    x: frameX,
    y: frameY,
    width: frameW,
    height: frameH,
    color: JP_COLORS.white,
    borderColor: JP_COLORS.borderGrey,
    borderWidth: 1.2,
  });
  page.drawRectangle({
    x: frameX,
    y: frameY + frameH - 4.5,
    width: frameW,
    height: 4.5,
    color: JP_COLORS.red,
  });

  const leftX = frameX + 26;
  const leftW = 356;
  const divX = leftX + leftW + 22;
  const rightX = divX + 22;
  const rightW = frameX + frameW - rightX - 24;

  page.drawLine({
    start: { x: divX, y: frameY + 22 },
    end: { x: divX, y: frameY + frameH - 22 },
    thickness: 1,
    color: JP_COLORS.borderGrey,
  });

  // Top Dual Branding Row: BeeNext | Accenture
  let ly = frameY + frameH - 44;
  page.drawText("BEE", { x: leftX, y: ly + 1, size: 19, font: fontBold, color: JP_COLORS.black });
  const beeW = fontBold.widthOfTextAtSize("BEE", 19);
  page.drawText("NEXT", { x: leftX + beeW, y: ly + 1, size: 19, font: fontBold, color: JP_COLORS.red });

  page.drawLine({
    start: { x: leftX + 94, y: ly - 5 },
    end: { x: leftX + 94, y: ly + 17 },
    thickness: 0.9,
    color: JP_COLORS.borderGrey,
  });
  drawAccentureLogo(page, fontBold, leftX + 106, ly + 1, 0.92, {
    showSub: true,
    subLabel: cfg.logoSub || "ASE TRACK",
  });

  page.drawLine({
    start: { x: leftX, y: ly - 14 },
    end: { x: leftX + leftW, y: ly - 14 },
    thickness: 1,
    color: JP_COLORS.borderGrey,
  });

  // Category pill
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

  // Title
  ly -= 30;
  const titleLines = wrapText(cfg.title, fontBold, 18.8, leftW);
  for (const tl of titleLines) {
    page.drawText(tl, { x: leftX, y: ly, size: 18.8, font: fontBold, color: JP_COLORS.black });
    ly -= 22.8;
  }

  // Subtitle
  ly -= 4;
  const subLines = wrapText(cfg.subtitle, fontRegular, 9.3, leftW);
  for (const sl of subLines) {
    page.drawText(sl, { x: leftX, y: ly, size: 9.3, font: fontRegular, color: JP_COLORS.darkText });
    ly -= 12.6;
  }

  // Short red bar
  ly -= 6;
  page.drawRectangle({ x: leftX, y: ly, width: 54, height: 3, color: JP_COLORS.red });
  ly -= 18;

  // Report badge strip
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

  // Quick stats strip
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
        size: 10.6,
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

  // Notice Box
  const nLines = wrapText(sanitizeWinAnsi(cfg.noticeText), fontRegular, 7.35, leftW - 18);
  const nH = 20 + nLines.length * 9.8;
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
  let ny = nY + nH - 22.5;
  for (const nl of nLines) {
    page.drawText(nl, { x: leftX + 9, y: ny, size: 7.35, font: fontRegular, color: JP_COLORS.black });
    ny -= 9.8;
  }

  page.drawText(sanitizeWinAnsi(cfg.footerLeft || "BEENEXT  |  Accenture Preparation Series  |  Questions Only"), {
    x: leftX,
    y: frameY + 19,
    size: 7.5,
    font: fontRegular,
    color: JP_COLORS.muted,
  });

  // RIGHT PANEL: Dynamic TOC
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
  page.drawText("QUESTIONS ONLY  |  NO ANSWERS OR HINTS", {
    x: rightX + rightW - 196,
    y: tocTopY - 20.5,
    size: 6.7,
    font: fontBold,
    color: JP_COLORS.red,
  });
  page.drawLine({
    start: { x: rightX + 16, y: tocTopY - 30 },
    end: { x: rightX + rightW - 16, y: tocTopY - 30 },
    thickness: 1.2,
    color: JP_COLORS.red,
  });

  const entries = cfg.tocEntries || [];
  const rowGap = 7;
  const availTocH = tocH - 52;
  const rowH = Math.min(40, Math.max(25, Math.floor((availTocH - (entries.length - 1) * rowGap) / Math.max(1, entries.length))));
  let ry = tocTopY - 40;

  for (const e of entries) {
    const pNum = tocPageRefs[e.id] ? `p. ${tocPageRefs[e.id]}` : "p. -";
    page.drawRectangle({
      x: rightX + 14,
      y: ry - rowH,
      width: rightW - 28,
      height: rowH,
      color: JP_COLORS.white,
      borderColor: JP_COLORS.borderGrey,
      borderWidth: 0.7,
    });
    page.drawRectangle({
      x: rightX + 14,
      y: ry - rowH,
      width: 3,
      height: rowH,
      color: e.isActual ? JP_COLORS.red : JP_COLORS.black,
    });
    page.drawText(sanitizeWinAnsi(e.num), {
      x: rightX + 24,
      y: ry - rowH / 2 - 2.6,
      size: 8.6,
      font: fontBold,
      color: JP_COLORS.red,
    });
    const labelTxt = sanitizeWinAnsi(e.label);
    const lblLines = wrapText(labelTxt, fontBold, 8.2, rightW - 140).slice(0, 2);
    let lyRow = lblLines.length === 1 ? ry - rowH / 2 - 2.5 : ry - rowH / 2 + 2.5;
    for (const ll of lblLines) {
      page.drawText(ll, { x: rightX + 46, y: lyRow, size: 8.2, font: fontBold, color: JP_COLORS.black });
      lyRow -= 9.5;
    }
    if (e.meta) {
      const mTxt = sanitizeWinAnsi(e.meta);
      const mw = fontBold.widthOfTextAtSize(mTxt, 6.2) + 8;
      page.drawRectangle({
        x: rightX + rightW - 64 - mw,
        y: ry - rowH / 2 - 5.5,
        width: mw,
        height: 12,
        color: e.isActual ? JP_COLORS.redSoftBg : JP_COLORS.lightGrey,
        borderColor: e.isActual ? JP_COLORS.red : JP_COLORS.borderGrey,
        borderWidth: 0.55,
      });
      page.drawText(mTxt, {
        x: rightX + rightW - 60 - mw,
        y: ry - rowH / 2 - 2.0,
        size: 6.2,
        font: fontBold,
        color: e.isActual ? JP_COLORS.red : JP_COLORS.muted,
      });
    }
    const pw = fontBold.widthOfTextAtSize(pNum, 7.6);
    page.drawText(pNum, {
      x: rightX + rightW - 22 - pw,
      y: ry - rowH / 2 - 2.5,
      size: 7.6,
      font: fontBold,
      color: JP_COLORS.black,
    });
    ry -= rowH + rowGap;
  }

  page.drawText("BEENEXT  |  Red, Black & White Minimal Standard  |  16:9 Landscape  |  Interview Preparation Track", {
    x: rightX + 16,
    y: frameY + 28,
    size: 6.9,
    font: fontRegular,
    color: JP_COLORS.muted,
  });
}

class AccentureFlow {
  constructor(pdfDoc, pages, fonts) {
    this.pdfDoc = pdfDoc;
    this.pages = pages;
    this.fonts = fonts;
    this.pageRefs = {};
    this.newPage();
  }

  newPage() {
    this.page = createWhite16x9Page(this.pdfDoc, this.pages);
    this.pageNumber = this.pages.length;
    this.col = 0;
    this.y = TOP_Y;
    drawColDivider(this.page);
  }

  nextCol() {
    if (this.col === 0) {
      this.col = 1;
      this.y = TOP_Y;
    } else {
      this.newPage();
    }
  }

  get colX() {
    return this.col === 0 ? MARGIN_X : RIGHT_X;
  }

  ensure(heightNeeded) {
    if (this.y - heightNeeded < MIN_Y) {
      this.nextCol();
    }
  }

  markSection(id) {
    if (id && !this.pageRefs[id]) {
      this.pageRefs[id] = this.pageNumber;
    }
  }

  drawSectionBanner(id, numStr, title, subtitle = "", { isActual = false, badge = "" } = {}) {
    const subLines = subtitle ? wrapText(sanitizeWinAnsi(subtitle), this.fonts.fontRegular, 6.9, COL_W - 34) : [];
    const h = 23 + (subLines.length ? subLines.length * 8.6 + 2 : 0);
    this.ensure(h + 24);
    this.markSection(id);
    const x = this.colX;

    this.page.drawRectangle({
      x,
      y: this.y - h,
      width: COL_W,
      height: h,
      color: JP_COLORS.lightGrey,
      borderColor: JP_COLORS.borderGrey,
      borderWidth: 0.7,
    });
    this.page.drawRectangle({
      x,
      y: this.y - h,
      width: 3.5,
      height: h,
      color: isActual ? JP_COLORS.red : JP_COLORS.black,
    });
    this.page.drawText(sanitizeWinAnsi(numStr), {
      x: x + 9,
      y: this.y - 14.5,
      size: 11.2,
      font: this.fonts.fontBold,
      color: JP_COLORS.red,
    });
    const titleX = x + 26;
    const titleMaxW = COL_W - 34 - (badge ? 84 : 0);
    const tLines = wrapText(sanitizeWinAnsi(title), this.fonts.fontBold, 9.2, titleMaxW);
    this.page.drawText(tLines[0] || "", {
      x: titleX,
      y: this.y - 13.8,
      size: 9.2,
      font: this.fonts.fontBold,
      color: JP_COLORS.black,
    });
    if (badge) {
      drawBadge(this.page, this.fonts.fontBold, x + COL_W - 6, this.y - 12.2, badge, {
        redText: isActual,
      });
    }
    let sy = this.y - 23.5;
    for (const sl of subLines) {
      this.page.drawText(sl, { x: titleX, y: sy, size: 6.9, font: this.fonts.fontRegular, color: JP_COLORS.muted });
      sy -= 8.6;
    }
    this.y -= h + 7;
  }

  drawSubHeading(text, { color = JP_COLORS.red } = {}) {
    const lines = wrapText(sanitizeWinAnsi(text), this.fonts.fontBold, 8.2, COL_W - 4);
    this.ensure(lines.length * 10.5 + 18);
    const x = this.colX;
    for (const l of lines) {
      this.page.drawText(l, { x, y: this.y - 8, size: 8.2, font: this.fonts.fontBold, color });
      this.y -= 10.5;
    }
    this.page.drawLine({
      start: { x, y: this.y + 1.5 },
      end: { x: x + COL_W, y: this.y + 1.5 },
      thickness: 0.65,
      color: JP_COLORS.borderGrey,
    });
    this.y -= 5;
  }

  drawCallout(title, text, { accent = false } = {}) {
    const lines = wrapText(sanitizeWinAnsi(text), this.fonts.fontRegular, 7.35, COL_W - 18);
    const h = 19 + lines.length * 9.7;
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
      size: 7.1,
      font: this.fonts.fontBold,
      color: JP_COLORS.red,
    });
    let ty = this.y - 21.8;
    for (const l of lines) {
      this.page.drawText(l, { x: x + 9, y: ty, size: 7.35, font: this.fonts.fontRegular, color: JP_COLORS.black });
      ty -= 9.7;
    }
    this.y -= h + 6.5;
  }

  drawTable(headers, rows, widths = null) {
    const numCols = headers.length;
    const colWidths = widths
      ? (() => {
          const s = widths.reduce((a, b) => a + b, 0);
          return widths.map((w) => (w / s) * COL_W);
        })()
      : Array.from({ length: numCols }, () => COL_W / numCols);
    const padX = 5.5;
    const hWrap = headers.map((h, i) => wrapText(sanitizeWinAnsi(h), this.fonts.fontBold, 6.9, colWidths[i] - padX * 2));
    const hdrH = Math.max(1, ...hWrap.map((a) => a.length)) * 8.9 + 6.5;
    const rWrap = rows.map((r) =>
      r.map((cell, i) =>
        wrapText(
          sanitizeWinAnsi(cell),
          i === 0 ? this.fonts.fontBold : this.fonts.fontRegular,
          6.9,
          colWidths[i] - padX * 2
        )
      )
    );
    const rH = rWrap.map((rw) => Math.max(1, ...rw.map((a) => a.length)) * 8.9 + 6.0);

    let idx = 0;
    while (idx < rows.length) {
      this.ensure(hdrH + rH[idx] + 8);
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
        thickness: 1.2,
        color: JP_COLORS.red,
      });
      let cx = x;
      for (let c = 0; c < numCols; c++) {
        let ty = this.y - 9.6;
        for (const hl of hWrap[c]) {
          this.page.drawText(hl, { x: cx + padX, y: ty, size: 6.9, font: this.fonts.fontBold, color: JP_COLORS.black });
          ty -= 8.9;
        }
        cx += colWidths[c];
      }
      this.y -= hdrH;

      while (idx < rows.length && this.y - rH[idx] >= MIN_Y) {
        const rh = rH[idx];
        this.page.drawRectangle({
          x,
          y: this.y - rh,
          width: COL_W,
          height: rh,
          color: idx % 2 === 1 ? JP_COLORS.zebraGrey : JP_COLORS.white,
          borderColor: JP_COLORS.borderGrey,
          borderWidth: 0.55,
        });
        let rcx = x;
        for (let c = 0; c < numCols; c++) {
          let ty = this.y - 9.4;
          for (const rl of rWrap[idx][c]) {
            this.page.drawText(rl, {
              x: rcx + padX,
              y: ty,
              size: 6.9,
              font: c === 0 ? this.fonts.fontBold : this.fonts.fontRegular,
              color: JP_COLORS.black,
            });
            ty -= 8.9;
          }
          rcx += colWidths[c];
        }
        this.y -= rh;
        idx++;
      }
      this.y -= 6.5;
    }
  }

  drawDiagram(spec) {
    const h = spec.height || 92;
    this.ensure(h + 8);
    drawCustomDiagram(this.page, this.fonts, spec, this.colX, this.y, COL_W);
    this.y -= h + 8;
  }

  drawQuestion(numLabel, text, { subLabel = "", isActual = false, followUps = [] } = {}) {
    const qFontSize = 7.55;
    const qLineH = 9.8;
    const numW = 24;
    const qLines = wrapText(sanitizeWinAnsi(text), this.fonts.fontRegular, qFontSize, COL_W - numW - 14);
    const fuWrapped = followUps.map((f) =>
      wrapText(sanitizeWinAnsi(`Follow-up: ${f}`), this.fonts.fontRegular, 7.0, COL_W - numW - 22)
    );
    const subH = subLabel ? 9.2 : 0;
    const fuH = fuWrapped.reduce((acc, a) => acc + a.length * 9.0 + 2, 0);
    const cardH = Math.max(18.5, subH + qLines.length * qLineH + fuH + 8.5);

    this.ensure(cardH + 3.8);
    const x = this.colX;
    this.page.drawRectangle({
      x,
      y: this.y - cardH,
      width: COL_W,
      height: cardH,
      color: isActual ? JP_COLORS.redSoftBg : JP_COLORS.white,
      borderColor: isActual ? JP_COLORS.red : JP_COLORS.borderGrey,
      borderWidth: isActual ? 0.75 : 0.55,
    });
    this.page.drawRectangle({
      x,
      y: this.y - cardH,
      width: numW,
      height: cardH,
      color: isActual ? JP_COLORS.red : JP_COLORS.lightGrey,
      borderColor: isActual ? JP_COLORS.red : JP_COLORS.borderGrey,
      borderWidth: 0.5,
    });
    const nw = this.fonts.fontBold.widthOfTextAtSize(numLabel, 6.7);
    this.page.drawText(numLabel, {
      x: x + (numW - nw) / 2,
      y: this.y - 11.2,
      size: 6.7,
      font: this.fonts.fontBold,
      color: isActual ? JP_COLORS.white : JP_COLORS.red,
    });

    let ty = this.y - 11.2;
    if (subLabel) {
      this.page.drawText(sanitizeWinAnsi(subLabel.toUpperCase()), {
        x: x + numW + 7,
        y: ty + 1,
        size: 6.05,
        font: this.fonts.fontBold,
        color: JP_COLORS.red,
      });
      ty -= subH;
    }
    for (const ql of qLines) {
      this.page.drawText(ql, {
        x: x + numW + 7,
        y: ty,
        size: qFontSize,
        font: this.fonts.fontRegular,
        color: JP_COLORS.black,
      });
      ty -= qLineH;
    }
    for (const fw of fuWrapped) {
      ty -= 1;
      this.page.drawCircle({ x: x + numW + 10.5, y: ty + 2.3, size: 1.25, color: JP_COLORS.red });
      for (const fl of fw) {
        this.page.drawText(fl, {
          x: x + numW + 15,
          y: ty,
          size: 7.0,
          font: this.fonts.fontRegular,
          color: JP_COLORS.darkText,
        });
        ty -= 9.0;
      }
    }

    this.y -= cardH + 3.5;
  }

  drawCodingSpec(spec) {
    const padX = 8;
    const innerW = COL_W - padX * 2;
    const stmtLines = wrapText(sanitizeWinAnsi(spec.statement), this.fonts.fontRegular, 7.05, innerW);
    const ruleLines = (spec.rules || []).flatMap((r) =>
      wrapText(sanitizeWinAnsi(`- ${r}`), this.fonts.fontRegular, 6.8, innerW - 4)
    );
    const constraintLines = (spec.constraints || []).flatMap((c) =>
      wrapText(sanitizeWinAnsi(`- ${c}`), this.fonts.fontCode, 6.35, innerW - 4)
    );
    const sampleBlocks = (spec.samples || []).map((s) => ({
      label: s.label,
      inLines: sanitizeWinAnsi(s.input)
        .split("\n")
        .flatMap((line) => wrapCodeLine(line, this.fonts.fontCode, 6.4, innerW - 38)),
      outLines: sanitizeWinAnsi(s.output)
        .split("\n")
        .flatMap((line) => wrapCodeLine(line, this.fonts.fontCodeBold, 6.4, innerW - 42)),
    }));

    const hdrH = 18;
    const sampleH = sampleBlocks.reduce(
      (acc, sb) => acc + 9.2 + sb.inLines.length * 7.8 + sb.outLines.length * 7.8 + 4.2,
      0
    );
    const totalH =
      hdrH +
      7 +
      stmtLines.length * 8.6 +
      (ruleLines.length ? 9 + ruleLines.length * 8.1 : 0) +
      (constraintLines.length ? 9 + constraintLines.length * 7.6 : 0) +
      (sampleH ? 6 + sampleH : 0) +
      5.5;

    this.ensure(totalH + 5);
    const x = this.colX;
    this.page.drawRectangle({
      x,
      y: this.y - totalH,
      width: COL_W,
      height: totalH,
      color: JP_COLORS.white,
      borderColor: JP_COLORS.black,
      borderWidth: 0.85,
    });
    this.page.drawRectangle({
      x,
      y: this.y - hdrH,
      width: COL_W,
      height: hdrH,
      color: JP_COLORS.lightGrey,
      borderColor: JP_COLORS.borderGrey,
      borderWidth: 0.75,
    });
    this.page.drawRectangle({ x, y: this.y - hdrH, width: 3.2, height: hdrH, color: JP_COLORS.red });
    this.page.drawText(sanitizeWinAnsi(spec.title), {
      x: x + 9,
      y: this.y - 11.8,
      size: 7.65,
      font: this.fonts.fontBold,
      color: JP_COLORS.black,
    });
    drawBadge(this.page, this.fonts.fontBold, x + COL_W - 6, this.y - 10.2, spec.tag || "PRACTICE", {
      redText: true,
    });

    let ty = this.y - hdrH - 9.2;
    for (const sl of stmtLines) {
      this.page.drawText(sl, { x: x + padX, y: ty, size: 7.05, font: this.fonts.fontRegular, color: JP_COLORS.black });
      ty -= 8.6;
    }
    if (ruleLines.length) {
      ty -= 2;
      this.page.drawText("RULES / I/O FORMAT:", { x: x + padX, y: ty, size: 6.3, font: this.fonts.fontBold, color: JP_COLORS.red });
      ty -= 7.6;
      for (const rl of ruleLines) {
        this.page.drawText(rl, { x: x + padX + 3, y: ty, size: 6.8, font: this.fonts.fontRegular, color: JP_COLORS.darkText });
        ty -= 8.1;
      }
    }
    if (constraintLines.length) {
      ty -= 2;
      this.page.drawText("CONSTRAINTS:", { x: x + padX, y: ty, size: 6.3, font: this.fonts.fontBold, color: JP_COLORS.red });
      ty -= 7.6;
      for (const cl of constraintLines) {
        this.page.drawText(cl, { x: x + padX + 3, y: ty, size: 6.35, font: this.fonts.fontCode, color: JP_COLORS.black });
        ty -= 7.6;
      }
    }
    if (sampleBlocks.length) {
      ty -= 2;
      for (const sb of sampleBlocks) {
        const bh = 9.2 + sb.inLines.length * 7.8 + sb.outLines.length * 7.8 + 3.2;
        this.page.drawRectangle({
          x: x + padX,
          y: ty - bh + 4.5,
          width: innerW,
          height: bh,
          color: JP_COLORS.lightGrey,
          borderColor: JP_COLORS.borderGrey,
          borderWidth: 0.55,
        });
        this.page.drawText(sanitizeWinAnsi(sb.label), {
          x: x + padX + 5,
          y: ty - 3.2,
          size: 6.15,
          font: this.fonts.fontBold,
          color: JP_COLORS.muted,
        });
        let sy = ty - 10.8;
        this.page.drawText("In:", { x: x + padX + 5, y: sy, size: 6.4, font: this.fonts.fontBold, color: JP_COLORS.black });
        for (const il of sb.inLines) {
          this.page.drawText(il, { x: x + padX + 23, y: sy, size: 6.4, font: this.fonts.fontCode, color: JP_COLORS.black });
          sy -= 7.8;
        }
        this.page.drawText("Out:", { x: x + padX + 5, y: sy, size: 6.4, font: this.fonts.fontBold, color: JP_COLORS.red });
        for (const ol of sb.outLines) {
          this.page.drawText(ol, { x: x + padX + 26, y: sy, size: 6.4, font: this.fonts.fontCodeBold, color: JP_COLORS.red });
          sy -= 7.8;
        }
        ty -= bh + 3.2;
      }
    }
    this.y -= totalH + 5;
  }

  /**
   * SQL Task Spec Card: schema + sample rows + query requirements ONLY (ZERO SQL queries/answers).
   */
  drawSqlSpec(spec) {
    this.ensure(130);
    this.drawSubHeading(`${spec.title}  [${spec.tag || "SQL PRACTICE"}]`, { color: JP_COLORS.red });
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
    }
    if (spec.expectedCols) {
      this.drawCallout("EXPECTED OUTPUT COLUMNS", spec.expectedCols, { accent: true });
    }
  }

  /**
   * Frontend Task Spec Card: HTML/CSS/JS requirements ONLY (ZERO code implementations).
   */
  drawFrontendSpec(spec) {
    const padX = 8;
    const innerW = COL_W - padX * 2;
    const descLines = wrapText(sanitizeWinAnsi(spec.description), this.fonts.fontRegular, 7.05, innerW);
    const reqLines = (spec.requirements || []).flatMap((r) =>
      wrapText(sanitizeWinAnsi(`- ${r}`), this.fonts.fontRegular, 6.85, innerW - 4)
    );
    const acLines = (spec.acceptance || []).flatMap((r) =>
      wrapText(sanitizeWinAnsi(`- ${r}`), this.fonts.fontRegular, 6.75, innerW - 4)
    );
    const hdrH = 18;
    const totalH =
      hdrH +
      8 +
      descLines.length * 8.6 +
      (reqLines.length ? 10 + reqLines.length * 8.2 : 0) +
      (acLines.length ? 10 + acLines.length * 8.0 : 0) +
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
      borderWidth: 0.85,
    });
    this.page.drawRectangle({
      x,
      y: this.y - hdrH,
      width: COL_W,
      height: hdrH,
      color: JP_COLORS.lightGrey,
      borderColor: JP_COLORS.borderGrey,
      borderWidth: 0.75,
    });
    this.page.drawRectangle({ x, y: this.y - hdrH, width: 3.2, height: hdrH, color: JP_COLORS.red });
    this.page.drawText(sanitizeWinAnsi(spec.title), {
      x: x + 9,
      y: this.y - 11.8,
      size: 7.6,
      font: this.fonts.fontBold,
      color: JP_COLORS.black,
    });
    drawBadge(this.page, this.fonts.fontBold, x + COL_W - 6, this.y - 10.2, spec.tag || "UI TASK", {
      redText: true,
    });

    let ty = this.y - hdrH - 9.2;
    for (const dl of descLines) {
      this.page.drawText(dl, { x: x + padX, y: ty, size: 7.05, font: this.fonts.fontRegular, color: JP_COLORS.black });
      ty -= 8.6;
    }
    if (reqLines.length) {
      ty -= 2;
      this.page.drawText("REQUIRED FUNCTIONALITY:", {
        x: x + padX,
        y: ty,
        size: 6.3,
        font: this.fonts.fontBold,
        color: JP_COLORS.red,
      });
      ty -= 7.8;
      for (const rl of reqLines) {
        this.page.drawText(rl, { x: x + padX + 3, y: ty, size: 6.85, font: this.fonts.fontRegular, color: JP_COLORS.darkText });
        ty -= 8.2;
      }
    }
    if (acLines.length) {
      ty -= 2;
      this.page.drawText("VALIDATION & EDGE CASES:", {
        x: x + padX,
        y: ty,
        size: 6.3,
        font: this.fonts.fontBold,
        color: JP_COLORS.red,
      });
      ty -= 7.8;
      for (const al of acLines) {
        this.page.drawText(al, { x: x + padX + 3, y: ty, size: 6.75, font: this.fonts.fontRegular, color: JP_COLORS.black });
        ty -= 8.0;
      }
    }
    this.y -= totalH + 5;
  }

  drawBullet(text, { accent = false } = {}) {
    const lines = wrapText(sanitizeWinAnsi(text), this.fonts.fontRegular, 7.35, COL_W - 14);
    this.ensure(lines.length * 9.6 + 3);
    const x = this.colX;
    this.page.drawCircle({
      x: x + 4,
      y: this.y - 5.2,
      size: 1.55,
      color: accent ? JP_COLORS.red : JP_COLORS.black,
    });
    for (const l of lines) {
      this.page.drawText(l, {
        x: x + 11,
        y: this.y - 7.8,
        size: 7.35,
        font: this.fonts.fontRegular,
        color: JP_COLORS.black,
      });
      this.y -= 9.6;
    }
    this.y -= 2.2;
  }
}

export async function createAccenturePdf(docCfg) {
  docCfg = sanitizePdfConfig(docCfg);
  const renderPass = async (pageRefsIn) => {
    const pdfDoc = await PDFDocument.create();
    pdfDoc.setTitle(docCfg.title);
    pdfDoc.setAuthor("BeeNext");
    pdfDoc.setSubject(docCfg.pdfSubject || "Accenture Interview Experience - Questions Only");
    pdfDoc.setCreator("BeeNext PDF Engine");

    const fonts = await embedStandardFonts(pdfDoc);
    const pages = [];

    const cover = createWhite16x9Page(pdfDoc, pages);
    drawAccentureCover(cover, fonts, docCfg, pageRefsIn || {});

    const flow = new AccentureFlow(pdfDoc, pages, fonts);

    for (const sec of docCfg.sections) {
      if (sec.forceNewPage && !(flow.col === 0 && flow.y === TOP_Y)) {
        flow.newPage();
      } else if (sec.forceNewCol && flow.y !== TOP_Y) {
        flow.nextCol();
      }
      flow.drawSectionBanner(sec.id, sec.num, sec.title, sec.subtitle, {
        isActual: Boolean(sec.isActual),
        badge: sec.badge || "",
      });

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
      headerRight: `${docCfg.headerPrefix || "ACCENTURE"}  |  ${docCfg.headerShort}`,
      footerLeft: docCfg.footerBottom || "BEENEXT  |  Accenture Preparation Series  |  Questions Only (No Solutions)",
      skipCoverHeader: true,
    });

    const bytes = await pdfDoc.save();
    return { bytes, pageCount: pages.length, pageRefs: flow.pageRefs };
  };

  const pass1 = await renderPass({});
  const pass2 = await renderPass(pass1.pageRefs);
  return {
    bytes: pass2.bytes,
    pageCount: pass2.pageCount,
    pageRefs: pass2.pageRefs,
  };
}
