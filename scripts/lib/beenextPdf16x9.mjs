import { rgb, StandardFonts } from "pdf-lib";

/**
 * Canonical 16:9 Landscape Dimensions & Standardized BeeNext Minimal Palette
 * Colors strictly restricted to Red, Black, White, and Light Grey.
 */
export const PAGE_W = 960; // 13.333 in (16:9 widescreen)
export const PAGE_H = 540; // 7.5 in
export const MARGIN_X = 32;
export const CONTENT_W = PAGE_W - MARGIN_X * 2; // 896 pt
export const COL_GAP = 20;
export const COL_W = (CONTENT_W - COL_GAP) / 2; // 438 pt per column
export const TOP_Y = PAGE_H - 54; // 486 pt
export const MIN_Y = 38;

export const COLORS = {
  red: rgb(0.88, 0.11, 0.22), // #E11D48 BeeNext Red (headings, subheadings, highlights, brand)
  redDark: rgb(0.72, 0.11, 0.11), // #B91C1C subtle keyword red
  black: rgb(0.07, 0.08, 0.09), // #111317 Primary text / body
  darkText: rgb(0.14, 0.15, 0.18), // Secondary body text
  muted: rgb(0.36, 0.37, 0.41), // Captions / metadata
  white: rgb(1, 1, 1), // #FFFFFF Page background
  lightGrey: rgb(0.96, 0.96, 0.97), // #F5F5F7 subtle fills, table headers, code blocks
  zebraGrey: rgb(0.98, 0.98, 0.985), // Alternating table row
  borderGrey: rgb(0.85, 0.86, 0.88), // #D9DBE0 hairline card/table borders
};

/**
 * Replace common non-WinAnsi Unicode symbols safely so Helvetica/Courier never throw.
 */
export function sanitizeWinAnsi(raw) {
  return String(raw ?? "")
    .replace(/\r\n/g, "\n")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2022/g, "-")
    .replace(/\u2192/g, "->")
    .replace(/\u2190/g, "<-")
    .replace(/\u2194/g, "<->")
    .replace(/\u2264/g, "<=")
    .replace(/\u2265/g, ">=")
    .replace(/\u2260/g, "!=")
    .replace(/\u00D7/g, "x")
    .replace(/\u00F7/g, "/")
    .replace(/\u00B1/g, "+/-")
    .replace(/\u221A/g, "sqrt")
    .replace(/\u03C0/g, "pi")
    .replace(/\u221E/g, "infinity")
    .replace(/\u2713|\u2714/g, "[ok]")
    .replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, " ");
}

export function wrapText(text, font, fontSize, maxWidth) {
  const safe = sanitizeWinAnsi(text);
  const paragraphs = safe.split("\n");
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

export function wrapCodeLine(line, font, fontSize, maxWidth) {
  const safeLine = sanitizeWinAnsi(line);
  if (safeLine === "") return [""];
  if (font.widthOfTextAtSize(safeLine, fontSize) <= maxWidth) return [safeLine];
  const leadingMatch = safeLine.match(/^(\s*)/);
  const indent = (leadingMatch ? leadingMatch[1] : "") + "    ";
  const out = [];
  let rem = safeLine;
  let guard = 0;
  while (font.widthOfTextAtSize(rem, fontSize) > maxWidth && guard++ < 40) {
    let splitAt = rem.length;
    while (splitAt > 1 && font.widthOfTextAtSize(rem.slice(0, splitAt), fontSize) > maxWidth) {
      splitAt--;
    }
    const sp = rem.lastIndexOf(" ", splitAt);
    if (sp > indent.length) splitAt = sp;
    if (splitAt <= 1) splitAt = Math.max(1, Math.floor(rem.length / 2));
    out.push(rem.slice(0, splitAt));
    rem = indent + rem.slice(splitAt).trimStart();
  }
  if (rem) out.push(rem);
  return out;
}

export async function embedStandardFonts(pdfDoc) {
  return {
    fontRegular: await pdfDoc.embedFont(StandardFonts.Helvetica),
    fontBold: await pdfDoc.embedFont(StandardFonts.HelveticaBold),
    fontCode: await pdfDoc.embedFont(StandardFonts.Courier),
    fontCodeBold: await pdfDoc.embedFont(StandardFonts.CourierBold),
  };
}

export function createWhite16x9Page(pdfDoc, pages) {
  const page = pdfDoc.addPage([PAGE_W, PAGE_H]);
  page.drawRectangle({ x: 0, y: 0, width: PAGE_W, height: PAGE_H, color: COLORS.white });
  pages.push(page);
  return page;
}

/**
 * Draws BeeNext consistent 2-column 16:9 Cover Slide:
 * Left panel (~38%): Branding, category tag, bold title, subtitle, summary note
 * Right panel (~62%): 2-column or vertical TOC items with red badges
 */
export function draw16x9CoverPage(
  page,
  fonts,
  {
    categoryLabel = "TECHNICAL STUDY GUIDE",
    title = "",
    subtitle = "",
    summaryBoxTitle = "",
    summaryBoxText = "",
    tocHeading = "TOPICS INCLUDED",
    tocItems = [], // Array<{ num?: string, title: string, meta?: string }>
    footerLeft = "BeeNext Official Placement & Revision Series",
  }
) {
  const { fontRegular, fontBold } = fonts;
  const frameX = 18;
  const frameY = 18;
  const frameW = PAGE_W - 36;
  const frameH = PAGE_H - 36;

  // Clean outer white frame with light grey border & red top stripe
  page.drawRectangle({
    x: frameX,
    y: frameY,
    width: frameW,
    height: frameH,
    color: COLORS.white,
    borderColor: COLORS.borderGrey,
    borderWidth: 1.2,
  });
  page.drawRectangle({
    x: frameX,
    y: frameY + frameH - 4,
    width: frameW,
    height: 4,
    color: COLORS.red,
  });

  const leftX = frameX + 26;
  const leftW = 320;
  const divX = leftX + leftW + 22;
  const rightX = divX + 22;
  const rightW = frameX + frameW - rightX - 24;

  // Vertical separator
  page.drawLine({
    start: { x: divX, y: frameY + 22 },
    end: { x: divX, y: frameY + frameH - 22 },
    thickness: 1,
    color: COLORS.borderGrey,
  });

  // Top brand on left
  let ly = frameY + frameH - 44;
  page.drawText("BEE", { x: leftX, y: ly, size: 22, font: fontBold, color: COLORS.black });
  const beeW = fontBold.widthOfTextAtSize("BEE", 22);
  page.drawText("NEXT", { x: leftX + beeW, y: ly, size: 22, font: fontBold, color: COLORS.red });

  page.drawLine({
    start: { x: leftX, y: ly - 12 },
    end: { x: leftX + leftW, y: ly - 12 },
    thickness: 1,
    color: COLORS.borderGrey,
  });

  // Category tag pill
  ly -= 42;
  const safeCat = sanitizeWinAnsi(categoryLabel.toUpperCase());
  const catW = Math.min(leftW, fontBold.widthOfTextAtSize(safeCat, 8.5) + 18);
  page.drawRectangle({
    x: leftX,
    y: ly - 5,
    width: catW,
    height: 18,
    color: COLORS.lightGrey,
    borderColor: COLORS.borderGrey,
    borderWidth: 0.75,
  });
  page.drawText(safeCat, { x: leftX + 9, y: ly + 1, size: 8.5, font: fontBold, color: COLORS.red });

  // Main Title
  ly -= 36;
  const titleLines = wrapText(title, fontBold, 22, leftW);
  for (const tl of titleLines) {
    page.drawText(tl, { x: leftX, y: ly, size: 22, font: fontBold, color: COLORS.black });
    ly -= 26;
  }

  // Subtitle
  if (subtitle) {
    ly -= 4;
    const subLines = wrapText(subtitle, fontRegular, 10.5, leftW);
    for (const sl of subLines) {
      page.drawText(sl, { x: leftX, y: ly, size: 10.5, font: fontRegular, color: COLORS.darkText });
      ly -= 14.5;
    }
  }

  // Red short accent bar
  ly -= 8;
  page.drawRectangle({ x: leftX, y: ly, width: 52, height: 3, color: COLORS.red });

  // Summary box near bottom-left if space permits
  if (summaryBoxText) {
    const sLines = wrapText(summaryBoxText, fontRegular, 8.5, leftW - 20).slice(0, 5);
    const boxH = 26 + sLines.length * 11.5;
    const boxY = frameY + 46;
    if (ly - 14 > boxY + boxH) {
      page.drawRectangle({
        x: leftX,
        y: boxY,
        width: leftW,
        height: boxH,
        color: COLORS.lightGrey,
        borderColor: COLORS.borderGrey,
        borderWidth: 0.75,
      });
      page.drawRectangle({ x: leftX, y: boxY, width: 3, height: boxH, color: COLORS.red });
      if (summaryBoxTitle) {
        page.drawText(sanitizeWinAnsi(summaryBoxTitle), {
          x: leftX + 10,
          y: boxY + boxH - 14,
          size: 8.2,
          font: fontBold,
          color: COLORS.red,
        });
      }
      let sy = boxY + boxH - 27;
      for (const sLine of sLines) {
        page.drawText(sLine, { x: leftX + 10, y: sy, size: 8.5, font: fontRegular, color: COLORS.black });
        sy -= 11.5;
      }
    }
  }

  // Footer left
  page.drawText(sanitizeWinAnsi(footerLeft), {
    x: leftX,
    y: frameY + 20,
    size: 8.5,
    font: fontRegular,
    color: COLORS.muted,
  });

  // RIGHT PANEL: TOC container
  const tocTopY = frameY + frameH - 36;
  const tocBotY = frameY + 44;
  const tocH = tocTopY - tocBotY;
  page.drawRectangle({
    x: rightX,
    y: tocBotY,
    width: rightW,
    height: tocH,
    color: COLORS.lightGrey,
    borderColor: COLORS.borderGrey,
    borderWidth: 0.9,
  });

  page.drawText(sanitizeWinAnsi(tocHeading), {
    x: rightX + 16,
    y: tocTopY - 22,
    size: 9.5,
    font: fontBold,
    color: COLORS.black,
  });
  page.drawLine({
    start: { x: rightX + 14, y: tocTopY - 30 },
    end: { x: rightX + rightW - 14, y: tocTopY - 30 },
    thickness: 0.75,
    color: COLORS.borderGrey,
  });

  const availTocH = tocTopY - 40 - (tocBotY + 12);
  const useTwoCols = tocItems.length > 8;
  const numCols = useTwoCols ? 2 : 1;
  const itemGap = 8;
  const colW = useTwoCols ? (rightW - 32 - 12) / 2 : rightW - 32;
  const rowsCount = Math.ceil(tocItems.length / numCols);
  const maxRowStep = rowsCount > 0 ? Math.min(34, availTocH / rowsCount) : 28;
  const cardH = Math.max(20, maxRowStep - 6);

  for (let i = 0; i < tocItems.length; i++) {
    const item = tocItems[i];
    const colIdx = useTwoCols ? i % 2 : 0;
    const rowIdx = useTwoCols ? Math.floor(i / 2) : i;
    const ix = rightX + 16 + colIdx * (colW + 12);
    const iyTop = tocTopY - 40 - rowIdx * maxRowStep;
    if (iyTop - cardH < tocBotY + 8) break;

    page.drawRectangle({
      x: ix,
      y: iyTop - cardH,
      width: colW,
      height: cardH,
      color: COLORS.white,
      borderColor: COLORS.borderGrey,
      borderWidth: 0.75,
    });

    const numTxt = sanitizeWinAnsi(item.num || String(i + 1).padStart(2, "0"));
    page.drawRectangle({
      x: ix + 7,
      y: iyTop - cardH + (cardH - 14) / 2,
      width: 22,
      height: 14,
      color: COLORS.lightGrey,
      borderColor: COLORS.borderGrey,
      borderWidth: 0.5,
    });
    const nw = fontBold.widthOfTextAtSize(numTxt, 8);
    page.drawText(numTxt, {
      x: ix + 7 + (22 - nw) / 2,
      y: iyTop - cardH + (cardH - 7) / 2,
      size: 8,
      font: fontBold,
      color: COLORS.red,
    });

    const metaTxt = item.meta ? sanitizeWinAnsi(item.meta) : "";
    const metaW = metaTxt ? fontRegular.widthOfTextAtSize(metaTxt, 8) + 10 : 0;
    const textMaxW = colW - 38 - metaW;
    let tTitle = sanitizeWinAnsi(item.title);
    while (tTitle.length > 3 && fontBold.widthOfTextAtSize(tTitle, 8.8) > textMaxW) {
      tTitle = tTitle.slice(0, -4).trim() + "...";
    }
    page.drawText(tTitle, {
      x: ix + 36,
      y: iyTop - cardH + (cardH - 7) / 2,
      size: 8.8,
      font: fontBold,
      color: COLORS.black,
    });

    if (metaTxt) {
      page.drawText(metaTxt, {
        x: ix + colW - metaW + 2,
        y: iyTop - cardH + (cardH - 6.5) / 2,
        size: 8,
        font: fontRegular,
        color: COLORS.muted,
      });
    }
  }
}

/**
 * Stamps consistent minimalist BeeNext top header and bottom footer across every page.
 */
export function stampHeadersAndFooters16x9(
  pages,
  fonts,
  { headerRight = "TECHNICAL NOTES", footerLeft = "BEENEXT - Technical Preparation Series", skipCoverHeader = true }
) {
  const { fontRegular, fontBold } = fonts;
  const totalPages = pages.length;

  for (let i = 0; i < totalPages; i++) {
    const page = pages[i];
    const pageNum = i + 1;

    if (i === 0 && skipCoverHeader) {
      const pTxt = `Page 1 of ${totalPages}`;
      const pw = fontBold.widthOfTextAtSize(pTxt, 8.5);
      page.drawRectangle({
        x: PAGE_W - 42 - pw - 16,
        y: 33,
        width: pw + 16,
        height: 17,
        color: COLORS.lightGrey,
        borderColor: COLORS.borderGrey,
        borderWidth: 0.75,
      });
      page.drawText(pTxt, {
        x: PAGE_W - 42 - pw - 8,
        y: 38.5,
        size: 8.5,
        font: fontBold,
        color: COLORS.black,
      });
      continue;
    }

    // Top Header
    const hy = PAGE_H - 28;
    page.drawText("BEE", { x: MARGIN_X, y: hy, size: 11.5, font: fontBold, color: COLORS.black });
    const bw = fontBold.widthOfTextAtSize("BEE", 11.5);
    page.drawText("NEXT", { x: MARGIN_X + bw, y: hy, size: 11.5, font: fontBold, color: COLORS.red });

    const safeRight = sanitizeWinAnsi(headerRight);
    const rw = fontBold.widthOfTextAtSize(safeRight, 8.5);
    page.drawText(safeRight, {
      x: PAGE_W - MARGIN_X - rw,
      y: hy + 1,
      size: 8.5,
      font: fontBold,
      color: COLORS.muted,
    });

    page.drawLine({
      start: { x: MARGIN_X, y: PAGE_H - 36 },
      end: { x: PAGE_W - MARGIN_X, y: PAGE_H - 36 },
      thickness: 0.75,
      color: COLORS.borderGrey,
    });

    // Bottom Footer
    page.drawLine({
      start: { x: MARGIN_X, y: 28 },
      end: { x: PAGE_W - MARGIN_X, y: 28 },
      thickness: 0.75,
      color: COLORS.borderGrey,
    });
    page.drawText(sanitizeWinAnsi(footerLeft), {
      x: MARGIN_X,
      y: 15,
      size: 8,
      font: fontRegular,
      color: COLORS.muted,
    });
    const pTxt = `Page ${pageNum} of ${totalPages}`;
    const pw = fontBold.widthOfTextAtSize(pTxt, 8);
    page.drawText(pTxt, {
      x: PAGE_W - MARGIN_X - pw,
      y: 15,
      size: 8,
      font: fontBold,
      color: COLORS.black,
    });
  }
}

/**
 * 2-Column Flowing Writer for 16:9 Content Slides.
 * Automatically fills Column 0 (left) down to MIN_Y, moves cleanly to Column 1 (right),
 * then allocates a fresh 16:9 slide when Column 1 fills. Zero clipping, zero cramped text.
 */
export class TwoColFlow16x9 {
  constructor(pdfDoc, pages, fonts, opts = {}) {
    this.pdfDoc = pdfDoc;
    this.pages = pages;
    this.fonts = fonts;
    this.topY = opts.topY ?? TOP_Y;
    this.minY = opts.minY ?? MIN_Y;
    this.colW = COL_W;
    this.col = 0;
    this.y = this.topY;
    this.page = createWhite16x9Page(pdfDoc, pages);
    if (opts.onNewPage) opts.onNewPage(this.page, true);
    this.onNewPage = opts.onNewPage;
  }

  get colX() {
    return MARGIN_X + this.col * (COL_W + COL_GAP);
  }

  newPage() {
    this.page = createWhite16x9Page(this.pdfDoc, this.pages);
    this.col = 0;
    this.y = this.topY;
    if (this.onNewPage) this.onNewPage(this.page, false);
  }

  nextColumnOrPage() {
    if (this.col === 0) {
      this.col = 1;
      this.y = this.topY;
    } else {
      this.newPage();
    }
  }

  ensureSpace(neededHeight) {
    if (this.y - neededHeight < this.minY) {
      this.nextColumnOrPage();
    }
  }

  drawSectionBanner(title, subtitle = "") {
    const titleLines = wrapText(title, this.fonts.fontBold, 11.5, this.colW - 14);
    const subLines = subtitle ? wrapText(subtitle, this.fonts.fontRegular, 8.5, this.colW - 14) : [];
    const boxH = titleLines.length * 14 + subLines.length * 11 + 12;
    this.ensureSpace(boxH + 10);

    const x = this.colX;
    this.page.drawRectangle({
      x,
      y: this.y - boxH,
      width: this.colW,
      height: boxH,
      color: COLORS.lightGrey,
      borderColor: COLORS.borderGrey,
      borderWidth: 0.75,
    });
    this.page.drawRectangle({
      x,
      y: this.y - boxH,
      width: 3.5,
      height: boxH,
      color: COLORS.red,
    });

    let ty = this.y - 15;
    for (const tl of titleLines) {
      this.page.drawText(tl, { x: x + 10, y: ty, size: 11.5, font: this.fonts.fontBold, color: COLORS.red });
      ty -= 14;
    }
    for (const sl of subLines) {
      this.page.drawText(sl, { x: x + 10, y: ty, size: 8.5, font: this.fonts.fontRegular, color: COLORS.black });
      ty -= 11;
    }
    this.y -= boxH + 10;
  }

  drawSubheading(text) {
    const lines = wrapText(text, this.fonts.fontBold, 9.8, this.colW);
    const needed = lines.length * 13 + 8;
    this.ensureSpace(needed + 14);
    const x = this.colX;
    for (const l of lines) {
      this.page.drawText(l, { x, y: this.y - 9, size: 9.8, font: this.fonts.fontBold, color: COLORS.red });
      this.y -= 13;
    }
    this.page.drawLine({
      start: { x, y: this.y - 1 },
      end: { x: x + this.colW, y: this.y - 1 },
      thickness: 0.5,
      color: COLORS.borderGrey,
    });
    this.y -= 7;
  }

  drawParagraph(text, { bold = false, size = 9.2, indent = 0, color = COLORS.black, gapAfter = 5 } = {}) {
    const font = bold ? this.fonts.fontBold : this.fonts.fontRegular;
    const lineH = size + 3.4;
    const lines = wrapText(text, font, size, this.colW - indent);
    for (let i = 0; i < lines.length; i++) {
      this.ensureSpace(lineH);
      const x = this.colX + indent;
      if (lines[i] !== "") {
        this.page.drawText(lines[i], { x, y: this.y - size, size, font, color });
      }
      this.y -= lineH;
    }
    this.y -= gapAfter;
  }

  drawBullet(text, { size = 9.1, gapAfter = 3.5 } = {}) {
    const lineH = size + 3.2;
    const lines = wrapText(text, this.fonts.fontRegular, size, this.colW - 14);
    this.ensureSpace(Math.min(lines.length, 2) * lineH);
    const x = this.colX;
    this.page.drawCircle({
      x: x + 4.5,
      y: this.y - size + 2.8,
      size: 2,
      color: COLORS.red,
    });
    for (const l of lines) {
      this.ensureSpace(lineH);
      this.page.drawText(l, {
        x: this.colX + 12,
        y: this.y - size,
        size,
        font: this.fonts.fontRegular,
        color: COLORS.black,
      });
      this.y -= lineH;
    }
    this.y -= gapAfter;
  }

  drawCodeBox(code, title = "Code") {
    const fontSize = 8.4;
    const lineH = 11;
    const padX = 10;
    const rawLines = sanitizeWinAnsi(code).split("\n");
    const wrappedLines = rawLines.flatMap((l) => wrapCodeLine(l, this.fonts.fontCode, fontSize, this.colW - padX * 2));

    let offset = 0;
    while (offset < wrappedLines.length) {
      const hdrH = 18;
      const minChunkLines = Math.min(wrappedLines.length - offset, 4);
      if (this.y - (hdrH + minChunkLines * lineH + 14) < this.minY) {
        this.nextColumnOrPage();
      }
      const availLines = Math.max(
        1,
        Math.floor((this.y - this.minY - hdrH - 12) / lineH)
      );
      const chunk = wrappedLines.slice(offset, offset + availLines);
      const boxH = hdrH + chunk.length * lineH + 10;
      const x = this.colX;

      // Light grey box with subtle grey border & thin red left accent
      this.page.drawRectangle({
        x,
        y: this.y - boxH,
        width: this.colW,
        height: boxH,
        color: COLORS.codeBg,
        borderColor: COLORS.borderGrey,
        borderWidth: 0.75,
      });
      this.page.drawRectangle({
        x,
        y: this.y - hdrH,
        width: this.colW,
        height: hdrH,
        color: COLORS.lightGrey,
      });
      this.page.drawLine({
        start: { x, y: this.y - hdrH },
        end: { x: x + this.colW, y: this.y - hdrH },
        thickness: 0.75,
        color: COLORS.borderGrey,
      });
      this.page.drawRectangle({
        x,
        y: this.y - boxH,
        width: 2.8,
        height: boxH,
        color: COLORS.red,
      });

      const hdrText = offset === 0 ? sanitizeWinAnsi(title) : `${sanitizeWinAnsi(title)} (Contd.)`;
      this.page.drawText(hdrText, {
        x: x + padX,
        y: this.y - 12.5,
        size: 8.2,
        font: this.fonts.fontBold,
        color: COLORS.muted,
      });

      let cy = this.y - hdrH - 12;
      for (const cl of chunk) {
        if (cl !== "") {
          this.page.drawText(cl, {
            x: x + padX,
            y: cy,
            size: fontSize,
            font: this.fonts.fontCode,
            color: COLORS.black,
          });
        }
        cy -= lineH;
      }

      this.y -= boxH + 8;
      offset += chunk.length;
    }
  }

  drawTable(headers, rows, customColWidths = null) {
    const numCols = headers.length;
    const colWidths = customColWidths
      ? (() => {
          const sum = customColWidths.reduce((a, b) => a + b, 0);
          return customColWidths.map((w) => (w / sum) * this.colW);
        })()
      : Array.from({ length: numCols }, () => this.colW / numCols);

    const padX = 6;
    const hWrapped = headers.map((h, i) => wrapText(h, this.fonts.fontBold, 8.1, colWidths[i] - padX * 2));
    const hMaxLines = Math.max(1, ...hWrapped.map((l) => l.length));
    const hdrH = hMaxLines * 10.5 + 8;

    const rWrapped = rows.map((r) =>
      r.map((cell, i) => wrapText(cell, this.fonts.fontRegular, 8.0, colWidths[i] - padX * 2))
    );
    const rHeights = rWrapped.map((rw) => Math.max(1, ...rw.map((l) => l.length)) * 10.5 + 7);

    let rIdx = 0;
    while (rIdx < rows.length || (rows.length === 0 && rIdx === 0)) {
      const firstRowH = rHeights[rIdx] || 0;
      if (this.y - (hdrH + firstRowH + 6) < this.minY) {
        this.nextColumnOrPage();
      }
      const x = this.colX;

      // Draw Table Header
      this.page.drawRectangle({
        x,
        y: this.y - hdrH,
        width: this.colW,
        height: hdrH,
        color: COLORS.lightGrey,
        borderColor: COLORS.borderGrey,
        borderWidth: 0.75,
      });
      this.page.drawLine({
        start: { x, y: this.y - hdrH },
        end: { x: x + this.colW, y: this.y - hdrH },
        thickness: 1.4,
        color: COLORS.red,
      });

      let cx = x;
      for (let c = 0; c < numCols; c++) {
        let ty = this.y - 11.5;
        for (const hl of hWrapped[c]) {
          this.page.drawText(hl, { x: cx + padX, y: ty, size: 8.1, font: this.fonts.fontBold, color: COLORS.black });
          ty -= 10.5;
        }
        cx += colWidths[c];
      }
      this.y -= hdrH;

      // Draw Rows that fit in current column
      while (rIdx < rows.length && this.y - rHeights[rIdx] >= this.minY) {
        const rh = rHeights[rIdx];
        this.page.drawRectangle({
          x,
          y: this.y - rh,
          width: this.colW,
          height: rh,
          color: rIdx % 2 === 1 ? COLORS.zebraGrey : COLORS.white,
          borderColor: COLORS.borderGrey,
          borderWidth: 0.6,
        });
        let rcx = x;
        for (let c = 0; c < numCols; c++) {
          let rty = this.y - 10.5;
          for (const rl of rWrapped[rIdx][c]) {
            this.page.drawText(rl, { x: rcx + padX, y: rty, size: 8.0, font: this.fonts.fontRegular, color: COLORS.black });
            rty -= 10.5;
          }
          rcx += colWidths[c];
        }
        this.y -= rh;
        rIdx++;
      }

      this.y -= 8;
      if (rows.length === 0) break;
    }
  }
}
