import { PDFDocument, rgb } from "pdf-lib";
import {
  PAGE_W,
  PAGE_H,
  MARGIN_X,
  CONTENT_W,
  COL_GAP,
  COL_W,
  TOP_Y,
  MIN_Y,
  COLORS as BASE_COLORS,
  sanitizeWinAnsi,
  wrapText,
  wrapCodeLine,
  embedStandardFonts,
  createWhite16x9Page,
  stampHeadersAndFooters16x9,
} from "./beenextPdf16x9.mjs";

export const COLORS = {
  ...BASE_COLORS,
  codeBg: rgb(0.96, 0.96, 0.97),
  codeHeader: rgb(0.92, 0.925, 0.935),
  ruleBlack: rgb(0.18, 0.19, 0.21),
};

const LINE_BLACK = rgb(0.16, 0.17, 0.2);

function cleanMdInline(raw) {
  // Remove single-asterisk emphasis markers (*word*) while preserving **bold** and wildcards like 0..* or *all*
  return sanitizeWinAnsi(raw).replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g, "$1");
}

function drawRichLine(page, text, x, y, size, fonts, baseColor = COLORS.black) {
  // Supports **bold** and `inline code` segments cleanly with zero raw markdown characters
  const safe = cleanMdInline(text);
  const parts = safe.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  let cx = x;
  for (const part of parts) {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      const inner = part.slice(2, -2).replace(/`/g, "");
      page.drawText(inner, { x: cx, y, size, font: fonts.fontBold, color: baseColor });
      cx += fonts.fontBold.widthOfTextAtSize(inner, size);
    } else if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      const inner = part.slice(1, -1);
      const cs = Math.max(6.2, size - 0.65);
      page.drawText(inner, { x: cx, y: y + 0.2, size: cs, font: fonts.fontCode, color: baseColor });
      cx += fonts.fontCode.widthOfTextAtSize(inner, cs);
    } else {
      const clean = part.replace(/`/g, "");
      page.drawText(clean, { x: cx, y, size, font: fonts.fontRegular, color: baseColor });
      cx += fonts.fontRegular.widthOfTextAtSize(clean, size);
    }
  }
}

function wrapRichText(text, fonts, size, maxW) {
  const safe = cleanMdInline(text);
  const paragraphs = safe.split("\n");
  const lines = [];
  for (const para of paragraphs) {
    if (!para) {
      lines.push("");
      continue;
    }
    const plain = para.replace(/\*\*/g, "").replace(/`/g, "");
    if (fonts.fontBold.widthOfTextAtSize(plain, size) <= maxW) {
      lines.push(para);
      continue;
    }
    // Tokenize while keeping bold markers balanced per line; strip backticks from word measurements conservatively
    const tokens = [];
    const segs = para.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
    for (const seg of segs) {
      const isBold = seg.startsWith("**") && seg.endsWith("**") && seg.length > 4;
      const isCode = seg.startsWith("`") && seg.endsWith("`") && seg.length > 2;
      const body = isBold ? seg.slice(2, -2).replace(/`/g, "") : isCode ? seg.slice(1, -1) : seg.replace(/`/g, "");
      const words = body.split(" ").filter((w, i, arr) => w !== "" || i < arr.length - 1);
      for (const w of words) {
        if (w === "") continue;
        tokens.push({ word: w, bold: isBold, code: isCode });
      }
    }
    let cur = [];
    let curW = 0;
    const spaceW = fonts.fontRegular.widthOfTextAtSize(" ", size);
    const flush = () => {
      if (!cur.length) return;
      let s = "";
      let mode = "plain";
      for (let i = 0; i < cur.length; i++) {
        const t = cur[i];
        const nextMode = t.bold ? "bold" : t.code ? "code" : "plain";
        if (nextMode !== mode) {
          if (mode === "bold") s += "**";
          if (mode === "code") s += "`";
          if (i > 0) s += " ";
          if (nextMode === "bold") s += "**";
          if (nextMode === "code") s += "`";
          mode = nextMode;
        } else if (i > 0) {
          s += " ";
        }
        s += t.word;
      }
      if (mode === "bold") s += "**";
      if (mode === "code") s += "`";
      lines.push(s);
      cur = [];
      curW = 0;
    };
    for (const t of tokens) {
      const f = t.bold ? fonts.fontBold : t.code ? fonts.fontCode : fonts.fontRegular;
      const sz = t.code ? Math.max(6.2, size - 0.65) : size;
      const ww = f.widthOfTextAtSize(t.word, sz);
      const addW = cur.length > 0 ? spaceW + ww : ww;
      if (curW + addW <= maxW) {
        cur.push(t);
        curW += addW;
      } else {
        flush();
        if (ww <= maxW) {
          cur.push(t);
          curW = ww;
        } else {
          let chunk = "";
          for (let i = 0; i < t.word.length; i++) {
            const ch = t.word[i];
            if (f.widthOfTextAtSize(chunk + ch, sz) <= maxW) chunk += ch;
            else {
              if (chunk) lines.push(t.bold ? `**${chunk}**` : t.code ? `\`${chunk}\`` : chunk);
              chunk = ch;
            }
          }
          if (chunk) {
            cur.push({ word: chunk, bold: t.bold, code: t.code });
            curW = f.widthOfTextAtSize(chunk, sz);
          }
        }
      }
    }
    flush();
  }
  return lines;
}

function drawDashedLine(page, x1, y1, x2, y2, thickness = 0.9, color = LINE_BLACK, dash = 4, gap = 3) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  if (dist < 0.5) return;
  const ux = dx / dist;
  const uy = dy / dist;
  let pos = 0;
  while (pos < dist) {
    const end = Math.min(pos + dash, dist);
    page.drawLine({
      start: { x: x1 + ux * pos, y: y1 + uy * pos },
      end: { x: x1 + ux * end, y: y1 + uy * end },
      thickness,
      color,
    });
    pos += dash + gap;
  }
}

function drawArrowHead(page, x1, y1, x2, y2, kind = "open", color = LINE_BLACK, size = 6.5) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const px = -sin;
  const py = cos;

  const lx = x2 - cos * size + px * (size * 0.55);
  const ly = y2 - sin * size + py * (size * 0.55);
  const rx = x2 - cos * size - px * (size * 0.55);
  const ry = y2 - sin * size - py * (size * 0.55);

  if (kind === "triangle") {
    // Hollow triangle pointing to (x2, y2) via SVG path in PDF coords (y inverted for drawSvgPath)
    const bx = x2 - cos * (size * 1.25);
    const by = y2 - sin * (size * 1.25);
    const tLx = bx + px * (size * 0.65);
    const tLy = by + py * (size * 0.65);
    const tRx = bx - px * (size * 0.65);
    const tRy = by - py * (size * 0.65);
    const d = `M ${x2.toFixed(1)} ${(PAGE_H - y2).toFixed(1)} L ${tLx.toFixed(1)} ${(PAGE_H - tLy).toFixed(1)} L ${tRx.toFixed(1)} ${(PAGE_H - tRy).toFixed(1)} Z`;
    page.drawSvgPath(d, { x: 0, y: PAGE_H, color: COLORS.white, borderColor: color, borderWidth: 1 });
    return;
  }
  if (kind === "filledArrow") {
    const d = `M ${x2.toFixed(1)} ${(PAGE_H - y2).toFixed(1)} L ${lx.toFixed(1)} ${(PAGE_H - ly).toFixed(1)} L ${rx.toFixed(1)} ${(PAGE_H - ry).toFixed(1)} Z`;
    page.drawSvgPath(d, { x: 0, y: PAGE_H, color });
    return;
  }
  // Open arrow V
  page.drawLine({ start: { x: x2, y: y2 }, end: { x: lx, y: ly }, thickness: 1, color });
  page.drawLine({ start: { x: x2, y: y2 }, end: { x: rx, y: ry }, thickness: 1, color });
}

function drawDiamond(page, x, y, angle, filled = true, color = LINE_BLACK, size = 6.2) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const px = -sin;
  const py = cos;
  const tipX = x;
  const tipY = y;
  const midX = x + cos * size;
  const midY = y + sin * size;
  const backX = x + cos * (size * 2);
  const backY = y + sin * (size * 2);
  const p1x = midX + px * (size * 0.58);
  const p1y = midY + py * (size * 0.58);
  const p2x = midX - px * (size * 0.58);
  const p2y = midY - py * (size * 0.58);
  const d = `M ${tipX.toFixed(1)} ${(PAGE_H - tipY).toFixed(1)} L ${p1x.toFixed(1)} ${(PAGE_H - p1y).toFixed(1)} L ${backX.toFixed(1)} ${(PAGE_H - backY).toFixed(1)} L ${p2x.toFixed(1)} ${(PAGE_H - p2y).toFixed(1)} Z`;
  page.drawSvgPath(d, {
    x: 0,
    y: PAGE_H,
    color: filled ? color : COLORS.white,
    borderColor: color,
    borderWidth: 1,
  });
}

function anchorPoint(box, side, frac = 0.5) {
  if (side === "top") return { x: box.x + box.w * frac, y: box.y + box.h };
  if (side === "bottom") return { x: box.x + box.w * frac, y: box.y };
  if (side === "left") return { x: box.x, y: box.y + box.h * frac };
  if (side === "right") return { x: box.x + box.w, y: box.y + box.h * frac };
  return { x: box.x + box.w / 2, y: box.y + box.h / 2 };
}

function drawLabeledBadge(page, text, cx, cy, fonts, size = 6.7, color = COLORS.black) {
  const safe = sanitizeWinAnsi(text);
  const tw = fonts.fontBold.widthOfTextAtSize(safe, size);
  const padX = 3;
  page.drawRectangle({
    x: cx - tw / 2 - padX,
    y: cy - size / 2 - 2,
    width: tw + padX * 2,
    height: size + 4.2,
    color: COLORS.white,
  });
  page.drawText(safe, {
    x: cx - tw / 2,
    y: cy - size / 2 + 0.5,
    size,
    font: fonts.fontBold,
    color,
  });
}

/**
 * Draws the BeeNext cover page with exact page numbers for each module!
 */
function drawLldCoverPage(page, fonts, cfg, tocPageMap) {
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
    color: COLORS.white,
    borderColor: COLORS.borderGrey,
    borderWidth: 1.1,
  });
  page.drawRectangle({
    x: frameX,
    y: frameY + frameH - 4,
    width: frameW,
    height: 4,
    color: COLORS.red,
  });

  const leftX = frameX + 28;
  const leftW = 328;
  const divX = leftX + leftW + 24;
  const rightX = divX + 24;
  const rightW = frameX + frameW - rightX - 24;

  page.drawLine({
    start: { x: divX, y: frameY + 24 },
    end: { x: divX, y: frameY + frameH - 24 },
    thickness: 0.9,
    color: COLORS.borderGrey,
  });

  // Brand mark
  let ly = frameY + frameH - 48;
  page.drawText("BEE", { x: leftX, y: ly, size: 22, font: fontBold, color: COLORS.black });
  const beeW = fontBold.widthOfTextAtSize("BEE", 22);
  page.drawText("NEXT", { x: leftX + beeW, y: ly, size: 22, font: fontBold, color: COLORS.red });

  page.drawLine({
    start: { x: leftX, y: ly - 13 },
    end: { x: leftX + leftW, y: ly - 13 },
    thickness: 0.85,
    color: COLORS.borderGrey,
  });

  // Category tag
  ly -= 42;
  const cat = sanitizeWinAnsi(cfg.categoryLabel || "SYSTEM DESIGN - LLD");
  const catW = Math.min(leftW, fontBold.widthOfTextAtSize(cat, 8.2) + 18);
  page.drawRectangle({
    x: leftX,
    y: ly - 5,
    width: catW,
    height: 18,
    color: COLORS.lightGrey,
    borderColor: COLORS.borderGrey,
    borderWidth: 0.75,
  });
  page.drawText(cat, { x: leftX + 9, y: ly + 1, size: 8.2, font: fontBold, color: COLORS.red });

  // Module number badge if provided
  if (cfg.moduleTag) {
    const mt = sanitizeWinAnsi(cfg.moduleTag);
    const mx = leftX + catW + 8;
    const mw = fontBold.widthOfTextAtSize(mt, 8.2) + 14;
    if (mx + mw <= leftX + leftW) {
      page.drawRectangle({
        x: mx,
        y: ly - 5,
        width: mw,
        height: 18,
        color: COLORS.white,
        borderColor: COLORS.borderGrey,
        borderWidth: 0.75,
      });
      page.drawText(mt, { x: mx + 7, y: ly + 1, size: 8.2, font: fontBold, color: COLORS.black });
    }
  }

  // Title
  ly -= 38;
  const tLines = wrapText(cfg.title, fontBold, 23, leftW);
  for (const tl of tLines) {
    page.drawText(tl, { x: leftX, y: ly, size: 23, font: fontBold, color: COLORS.black });
    ly -= 27.5;
  }

  // Subtitle
  if (cfg.subtitle) {
    ly -= 4;
    const sLines = wrapText(cfg.subtitle, fontRegular, 10.2, leftW);
    for (const sl of sLines) {
      page.drawText(sl, { x: leftX, y: ly, size: 10.2, font: fontRegular, color: COLORS.darkText });
      ly -= 14.5;
    }
  }

  // Red short accent bar
  ly -= 10;
  page.drawRectangle({ x: leftX, y: ly, width: 48, height: 2.8, color: COLORS.red });

  // Key Focus / Summary box
  const summaryBullets = cfg.keyOutcomes || [];
  if (summaryBullets.length > 0 || cfg.summaryText) {
    const innerW = leftW - 22;
    let contentLines = [];
    if (cfg.summaryText) {
      contentLines.push(...wrapText(cfg.summaryText, fontRegular, 8.6, innerW));
    } else {
      for (const b of summaryBullets.slice(0, 4)) {
        const wl = wrapText(b, fontRegular, 8.4, innerW - 10);
        wl.forEach((line, idx) => contentLines.push({ line, dot: idx === 0 }));
      }
    }
    const lineH = 11.8;
    const boxH = 26 + contentLines.length * lineH + 6;
    const boxY = frameY + 48;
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
      page.drawText(sanitizeWinAnsi(cfg.summaryTitle || "WHAT THIS GUIDE COVERS"), {
        x: leftX + 12,
        y: boxY + boxH - 14,
        size: 7.9,
        font: fontBold,
        color: COLORS.red,
      });
      let sy = boxY + boxH - 28;
      for (const entry of contentLines) {
        if (typeof entry === "string") {
          page.drawText(entry, { x: leftX + 12, y: sy, size: 8.6, font: fontRegular, color: COLORS.black });
        } else {
          if (entry.dot) {
            page.drawCircle({ x: leftX + 15, y: sy + 2.6, size: 1.7, color: COLORS.red });
          }
          page.drawText(entry.line, { x: leftX + 22, y: sy, size: 8.4, font: fontRegular, color: COLORS.black });
        }
        sy -= lineH;
      }
    }
  }

  page.drawText("BeeNext Technical Notes - Low-Level Design Series", {
    x: leftX,
    y: frameY + 20,
    size: 8.2,
    font: fontRegular,
    color: COLORS.muted,
  });

  // RIGHT PANEL: Topics / TOC with real page numbers
  const tocTopY = frameY + frameH - 36;
  const tocBotY = frameY + 46;
  const tocH = tocTopY - tocBotY;
  page.drawRectangle({
    x: rightX,
    y: tocBotY,
    width: rightW,
    height: tocH,
    color: COLORS.lightGrey,
    borderColor: COLORS.borderGrey,
    borderWidth: 0.85,
  });

  page.drawText("TOPICS IN THIS GUIDE", {
    x: rightX + 18,
    y: tocTopY - 22,
    size: 9.2,
    font: fontBold,
    color: COLORS.black,
  });
  page.drawLine({
    start: { x: rightX + 16, y: tocTopY - 30 },
    end: { x: rightX + rightW - 16, y: tocTopY - 30 },
    thickness: 0.75,
    color: COLORS.borderGrey,
  });

  const items = cfg.tocItems || [];
  const availH = tocTopY - 40 - (tocBotY + 12);
  const useTwoCols = items.length > 9;
  const numCols = useTwoCols ? 2 : 1;
  const gapX = 10;
  const colW = useTwoCols ? (rightW - 32 - gapX) / 2 : rightW - 32;
  const rowsCount = Math.ceil(items.length / numCols);
  const rowStep = rowsCount > 0 ? Math.min(36, availH / rowsCount) : 28;
  const cardH = Math.max(21, rowStep - 6);

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const colIdx = useTwoCols ? i % 2 : 0;
    const rowIdx = useTwoCols ? Math.floor(i / 2) : i;
    const ix = rightX + 16 + colIdx * (colW + gapX);
    const iyTop = tocTopY - 42 - rowIdx * rowStep;
    if (iyTop - cardH < tocBotY + 6) break;

    page.drawRectangle({
      x: ix,
      y: iyTop - cardH,
      width: colW,
      height: cardH,
      color: COLORS.white,
      borderColor: COLORS.borderGrey,
      borderWidth: 0.7,
    });

    const numTxt = String(i + 1).padStart(2, "0");
    page.drawRectangle({
      x: ix + 7,
      y: iyTop - cardH + (cardH - 14) / 2,
      width: 22,
      height: 14,
      color: COLORS.lightGrey,
      borderColor: COLORS.borderGrey,
      borderWidth: 0.5,
    });
    const nw = fontBold.widthOfTextAtSize(numTxt, 7.6);
    page.drawText(numTxt, {
      x: ix + 7 + (22 - nw) / 2,
      y: iyTop - cardH + (cardH - 5.6) / 2,
      size: 7.6,
      font: fontBold,
      color: COLORS.red,
    });

    const pgNum = it.sectionId && tocPageMap[it.sectionId];
    const metaTxt = pgNum ? `p. ${String(pgNum).padStart(2, "0")}` : "";
    const metaW = metaTxt ? fontRegular.widthOfTextAtSize(metaTxt, 7.8) + 12 : 8;
    let label = sanitizeWinAnsi(it.title);
    const maxLW = colW - 38 - metaW;
    while (label.length > 4 && fontBold.widthOfTextAtSize(label, 8.6) > maxLW) {
      label = label.slice(0, -4).trim() + "...";
    }
    page.drawText(label, {
      x: ix + 36,
      y: iyTop - cardH + (cardH - 6.2) / 2,
      size: 8.6,
      font: fontBold,
      color: COLORS.black,
    });
    if (metaTxt) {
      page.drawText(metaTxt, {
        x: ix + colW - metaW + 3,
        y: iyTop - cardH + (cardH - 5.8) / 2,
        size: 7.8,
        font: fontRegular,
        color: COLORS.muted,
      });
    }
  }
}

/**
 * Vector diagram renderers — strictly White / Black / Red / Light Grey.
 */
function drawUmlClassDiagram(page, fonts, spec, x, yTop, availW) {
  const height = spec.height || 185;
  const captionH = spec.caption ? 16 : 0;
  const frameH = height + captionH + 14;
  const yBot = yTop - frameH;

  // Frame
  page.drawRectangle({
    x,
    y: yBot,
    width: availW,
    height: frameH,
    color: COLORS.white,
    borderColor: COLORS.borderGrey,
    borderWidth: 0.85,
  });
  if (spec.caption) {
    page.drawRectangle({
      x,
      y: yTop - 16,
      width: availW,
      height: 16,
      color: COLORS.lightGrey,
    });
    page.drawLine({
      start: { x, y: yTop - 16 },
      end: { x: x + availW, y: yTop - 16 },
      thickness: 0.65,
      color: COLORS.borderGrey,
    });
    page.drawRectangle({ x, y: yTop - 16, width: 2.5, height: 16, color: COLORS.red });
    page.drawText(sanitizeWinAnsi(spec.caption), {
      x: x + 9,
      y: yTop - 11.2,
      size: 7.8,
      font: fonts.fontBold,
      color: COLORS.black,
    });
  }

  const canvasX = x + 12;
  const canvasW = availW - 24;
  const canvasTop = yTop - captionH - 8;
  const canvasH = height;

  // Place normalized coordinates (0..1000 x 0..1000, origin top-left) onto canvas
  const mapX = (u) => canvasX + (u / 1000) * canvasW;
  const mapY = (v) => canvasTop - (v / 1000) * canvasH;

  const boxRects = {};
  for (const cls of spec.classes || []) {
    const bx = mapX(cls.x);
    const bw = (cls.w / 1000) * canvasW;
    const bh = (cls.h / 1000) * canvasH;
    const byTop = mapY(cls.y);
    const byBot = byTop - bh;
    boxRects[cls.id] = { x: bx, y: byBot, w: bw, h: bh, top: byTop };
  }

  // Draw relations FIRST so connectors sit cleanly behind class borders
  for (const rel of spec.relations || []) {
    const a = boxRects[rel.from];
    const b = boxRects[rel.to];
    if (!a || !b) continue;
    const p1 = anchorPoint(a, rel.fromSide || "right", rel.fromFrac ?? 0.5);
    const p2 = anchorPoint(b, rel.toSide || "left", rel.toFrac ?? 0.5);
    const dashed = rel.type === "realization" || rel.type === "dependency";
    const lineColor = rel.highlight ? COLORS.red : LINE_BLACK;

    // Orthogonal elbow support if waypoints or explicit elbow provided
    let pts = [p1];
    if (Array.isArray(rel.via)) {
      for (const wp of rel.via) pts.push({ x: mapX(wp[0]), y: mapY(wp[1]) });
    } else if (rel.elbow === "hv") {
      pts.push({ x: p2.x, y: p1.y });
    } else if (rel.elbow === "vh") {
      pts.push({ x: p1.x, y: p2.y });
    } else if (rel.elbow === "midX") {
      const mx = (p1.x + p2.x) / 2;
      pts.push({ x: mx, y: p1.y }, { x: mx, y: p2.y });
    } else if (rel.elbow === "midY") {
      const my = (p1.y + p2.y) / 2;
      pts.push({ x: p1.x, y: my }, { x: p2.x, y: my });
    }
    pts.push(p2);

    // Offset endpoints slightly for diamonds/triangles
    for (let i = 0; i < pts.length - 1; i++) {
      const s = pts[i];
      const e = pts[i + 1];
      if (dashed) drawDashedLine(page, s.x, s.y, e.x, e.y, 0.9, lineColor, 3.5, 2.5);
      else page.drawLine({ start: s, end: e, thickness: 0.95, color: lineColor });
    }

    const lastA = pts[pts.length - 2];
    const lastB = pts[pts.length - 1];
    if (rel.type === "inheritance" || rel.type === "realization") {
      drawArrowHead(page, lastA.x, lastA.y, lastB.x, lastB.y, "triangle", lineColor, 6.4);
    } else if (rel.type === "association" || rel.type === "dependency") {
      drawArrowHead(page, lastA.x, lastA.y, lastB.x, lastB.y, "open", lineColor, 5.8);
    } else if (rel.type === "composition" || rel.type === "aggregation") {
      const firstA = pts[0];
      const firstB = pts[1];
      const ang = Math.atan2(firstB.y - firstA.y, firstB.x - firstA.x);
      drawDiamond(page, firstA.x, firstA.y, ang, rel.type === "composition", lineColor, 5.6);
      if (rel.arrowEnd) {
        drawArrowHead(page, lastA.x, lastA.y, lastB.x, lastB.y, "open", lineColor, 5.4);
      }
    }

    if (rel.label) {
      const midIdx = Math.floor((pts.length - 1) / 2);
      const ma = pts[midIdx];
      const mb = pts[midIdx + 1];
      const isVert = Math.abs(mb.x - ma.x) < 4;
      const lx = rel.labelAt ? mapX(rel.labelAt[0]) : (ma.x + mb.x) / 2 + (isVert ? 20 : 0);
      const ly = rel.labelAt ? mapY(rel.labelAt[1]) : (ma.y + mb.y) / 2;
      drawLabeledBadge(page, rel.label, lx, ly, fonts, 6.3, rel.highlight ? COLORS.red : COLORS.muted);
    }
    if (rel.fromMult) {
      const dx = pts[1].x - pts[0].x;
      const dy = pts[1].y - pts[0].y;
      const isVert = Math.abs(dx) < 4;
      const len = Math.max(1, Math.hypot(dx, dy));
      const mx = isVert ? pts[0].x - 10 : pts[0].x + (dx / len) * 14;
      const my = isVert ? pts[0].y + (dy > 0 ? 7 : -7) : pts[0].y + 8;
      drawLabeledBadge(page, rel.fromMult, mx, my, fonts, 6.0, COLORS.black);
    }
    if (rel.toMult) {
      const n = pts.length;
      const dx = pts[n - 2].x - pts[n - 1].x;
      const dy = pts[n - 2].y - pts[n - 1].y;
      const isVert = Math.abs(dx) < 4;
      const len = Math.max(1, Math.hypot(dx, dy));
      const mx = isVert ? pts[n - 1].x - 11 : pts[n - 1].x + (dx / len) * 14;
      const my = isVert ? pts[n - 1].y + (dy > 0 ? 7 : -7) : pts[n - 1].y + 8;
      drawLabeledBadge(page, rel.toMult, mx, my, fonts, 6.0, COLORS.black);
    }
  }

  // Draw class boxes
  for (const cls of spec.classes || []) {
    const r = boxRects[cls.id];
    const hasStereo = Boolean(cls.stereotype);
    const hdrH = Math.min(r.h * 0.45, hasStereo ? 26 : 18);

    page.drawRectangle({
      x: r.x,
      y: r.y,
      width: r.w,
      height: r.h,
      color: COLORS.white,
      borderColor: cls.highlight ? COLORS.red : LINE_BLACK,
      borderWidth: cls.highlight ? 1.2 : 0.9,
    });
    page.drawRectangle({
      x: r.x,
      y: r.top - hdrH,
      width: r.w,
      height: hdrH,
      color: COLORS.lightGrey,
      borderColor: cls.highlight ? COLORS.red : LINE_BLACK,
      borderWidth: cls.highlight ? 1.1 : 0.8,
    });

    if (hasStereo) {
      const st = sanitizeWinAnsi(`<<${cls.stereotype}>>`);
      const stSize = 6.2;
      const stW = fonts.fontRegular.widthOfTextAtSize(st, stSize);
      page.drawText(st, {
        x: r.x + (r.w - stW) / 2,
        y: r.top - 8.5,
        size: stSize,
        font: fonts.fontRegular,
        color: COLORS.red,
      });
      const nm = sanitizeWinAnsi(cls.name);
      let nSize = 7.9;
      while (nSize > 5.8 && fonts.fontBold.widthOfTextAtSize(nm, nSize) > r.w - 8) nSize -= 0.4;
      const nW = fonts.fontBold.widthOfTextAtSize(nm, nSize);
      page.drawText(nm, {
        x: r.x + (r.w - nW) / 2,
        y: r.top - 19.5,
        size: nSize,
        font: fonts.fontBold,
        color: COLORS.black,
      });
    } else {
      const nm = sanitizeWinAnsi(cls.name);
      let nSize = 8.0;
      while (nSize > 5.8 && fonts.fontBold.widthOfTextAtSize(nm, nSize) > r.w - 8) nSize -= 0.4;
      const nW = fonts.fontBold.widthOfTextAtSize(nm, nSize);
      page.drawText(nm, {
        x: r.x + (r.w - nW) / 2,
        y: r.top - hdrH / 2 - 2.6,
        size: nSize,
        font: fonts.fontBold,
        color: cls.highlight ? COLORS.red : COLORS.black,
      });
    }

    const bodyH = r.h - hdrH;
    const fields = (cls.fields || []).map(sanitizeWinAnsi);
    const methods = (cls.methods || []).map(sanitizeWinAnsi);
    const totalLines = fields.length + methods.length;
    if (totalLines > 0 && bodyH > 8) {
      const lineStep = Math.min(9.4, Math.max(6.4, (bodyH - 8) / Math.max(1, totalLines)));
      const fSize = Math.min(6.7, Math.max(5.2, lineStep - 1.5));
      let ty = r.top - hdrH - lineStep + 1;
      for (const fl of fields) {
        let s = fl;
        while (s.length > 3 && fonts.fontCode.widthOfTextAtSize(s, fSize) > r.w - 8) s = s.slice(0, -2);
        page.drawText(s, { x: r.x + 4, y: ty, size: fSize, font: fonts.fontCode, color: COLORS.black });
        ty -= lineStep;
      }
      if (fields.length > 0 && methods.length > 0) {
        page.drawLine({
          start: { x: r.x, y: ty + lineStep - 2.2 },
          end: { x: r.x + r.w, y: ty + lineStep - 2.2 },
          thickness: 0.55,
          color: COLORS.borderGrey,
        });
        ty -= 2.8;
      }
      for (const ml of methods) {
        let s = ml;
        while (s.length > 3 && fonts.fontCode.widthOfTextAtSize(s, fSize) > r.w - 8) s = s.slice(0, -2);
        page.drawText(s, { x: r.x + 4, y: ty, size: fSize, font: fonts.fontCode, color: COLORS.black });
        ty -= lineStep;
      }
    }
  }

  return frameH;
}

function drawSequenceDiagram(page, fonts, spec, x, yTop, availW) {
  const actors = spec.actors || [];
  const messages = spec.messages || [];
  const captionH = spec.caption ? 16 : 0;
  const actorH = 24;
  const msgStep = 21;
  const bodyH = Math.max(60, messages.length * msgStep + 22);
  const frameH = captionH + 10 + actorH + bodyH + 10;
  const yBot = yTop - frameH;

  page.drawRectangle({
    x,
    y: yBot,
    width: availW,
    height: frameH,
    color: COLORS.white,
    borderColor: COLORS.borderGrey,
    borderWidth: 0.85,
  });
  if (spec.caption) {
    page.drawRectangle({ x, y: yTop - 16, width: availW, height: 16, color: COLORS.lightGrey });
    page.drawLine({ start: { x, y: yTop - 16 }, end: { x: x + availW, y: yTop - 16 }, thickness: 0.65, color: COLORS.borderGrey });
    page.drawRectangle({ x, y: yTop - 16, width: 2.5, height: 16, color: COLORS.red });
    page.drawText(sanitizeWinAnsi(spec.caption), { x: x + 9, y: yTop - 11.2, size: 7.8, font: fonts.fontBold, color: COLORS.black });
  }

  const innerW = availW - 44;
  const n = Math.max(1, actors.length);
  const slotW = n > 1 ? innerW / (n - 1) : 0;
  const boxW = Math.min(115, n > 1 ? Math.max(64, slotW - 18) : 120);
  const topActorY = yTop - captionH - 10;
  const xs = actors.map((_, i) => (n > 1 ? x + 22 + boxW / 2 + i * ((availW - 44 - boxW) / (n - 1)) : x + availW / 2));

  // Vertical lifelines
  for (let i = 0; i < n; i++) {
    drawDashedLine(page, xs[i], topActorY - actorH, xs[i], yBot + 10, 0.75, COLORS.borderGrey, 3, 3);
    page.drawRectangle({
      x: xs[i] - boxW / 2,
      y: topActorY - actorH,
      width: boxW,
      height: actorH,
      color: COLORS.lightGrey,
      borderColor: i === 0 ? COLORS.red : LINE_BLACK,
      borderWidth: 0.9,
    });
    const label = sanitizeWinAnsi(actors[i]);
    let fs = 7.4;
    while (fs > 5.5 && fonts.fontBold.widthOfTextAtSize(label, fs) > boxW - 8) fs -= 0.4;
    const lw = fonts.fontBold.widthOfTextAtSize(label, fs);
    page.drawText(label, { x: xs[i] - lw / 2, y: topActorY - actorH / 2 - 2.3, size: fs, font: fonts.fontBold, color: COLORS.black });
  }

  // Messages
  let my = topActorY - actorH - 18;
  messages.forEach((m, idx) => {
    const x1 = xs[m.from];
    const x2 = xs[m.to];
    const color = m.highlight ? COLORS.red : LINE_BLACK;
    const dashed = Boolean(m.ret);
    if (x1 === x2) {
      // Self-call loop
      page.drawLine({ start: { x: x1, y: my }, end: { x: x1 + 26, y: my }, thickness: 0.9, color });
      page.drawLine({ start: { x: x1 + 26, y: my }, end: { x: x1 + 26, y: my - 9 }, thickness: 0.9, color });
      page.drawLine({ start: { x: x1 + 26, y: my - 9 }, end: { x: x1, y: my - 9 }, thickness: 0.9, color });
      drawArrowHead(page, x1 + 10, my - 9, x1, my - 9, "open", color, 5);
      page.drawText(sanitizeWinAnsi(`${idx + 1}. ${m.label}`), { x: x1 + 30, y: my - 6.5, size: 6.7, font: fonts.fontRegular, color: COLORS.black });
    } else {
      if (dashed) drawDashedLine(page, x1, my, x2, my, 0.9, color, 3.5, 2.5);
      else page.drawLine({ start: { x: x1, y: my }, end: { x: x2, y: my }, thickness: 0.95, color });
      drawArrowHead(page, x1, my, x2, my, m.ret ? "open" : "filledArrow", color, 5.2);
      const midX = (x1 + x2) / 2;
      const txt = sanitizeWinAnsi(`${idx + 1}. ${m.label}`);
      const tw = fonts.fontBold.widthOfTextAtSize(txt, 6.7);
      page.drawRectangle({ x: midX - tw / 2 - 3, y: my + 2, width: tw + 6, height: 9.5, color: COLORS.white });
      page.drawText(txt, { x: midX - tw / 2, y: my + 4.2, size: 6.7, font: m.highlight ? fonts.fontBold : fonts.fontRegular, color: m.highlight ? COLORS.red : COLORS.black });
    }
    my -= msgStep;
  });

  return frameH;
}

function drawFlowDiagram(page, fonts, spec, x, yTop, availW) {
  const captionH = spec.caption ? 16 : 0;
  const nodes = spec.nodes || [];
  const boxH = spec.boxHeight || 40;
  const gap = 22;
  const padX = 14;
  const innerW = availW - padX * 2;
  const n = Math.max(1, nodes.length);
  const boxW = (innerW - gap * (n - 1)) / n;
  const frameH = captionH + 14 + boxH + (spec.note ? 16 : 0) + 12;
  const yBot = yTop - frameH;

  page.drawRectangle({ x, y: yBot, width: availW, height: frameH, color: COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 0.85 });
  if (spec.caption) {
    page.drawRectangle({ x, y: yTop - 16, width: availW, height: 16, color: COLORS.lightGrey });
    page.drawLine({ start: { x, y: yTop - 16 }, end: { x: x + availW, y: yTop - 16 }, thickness: 0.65, color: COLORS.borderGrey });
    page.drawRectangle({ x, y: yTop - 16, width: 2.5, height: 16, color: COLORS.red });
    page.drawText(sanitizeWinAnsi(spec.caption), { x: x + 9, y: yTop - 11.2, size: 7.8, font: fonts.fontBold, color: COLORS.black });
  }

  const by = yTop - captionH - 12 - boxH;
  nodes.forEach((nd, i) => {
    const bx = x + padX + i * (boxW + gap);
    page.drawRectangle({
      x: bx,
      y: by,
      width: boxW,
      height: boxH,
      color: nd.highlight ? COLORS.lightGrey : COLORS.white,
      borderColor: nd.highlight ? COLORS.red : LINE_BLACK,
      borderWidth: nd.highlight ? 1.2 : 0.85,
    });
    if (nd.highlight) {
      page.drawRectangle({ x: bx, y: by + boxH - 2.6, width: boxW, height: 2.6, color: COLORS.red });
    }
    const title = sanitizeWinAnsi(nd.title);
    let ts = 7.7;
    while (ts > 5.8 && fonts.fontBold.widthOfTextAtSize(title, ts) > boxW - 8) ts -= 0.35;
    const tw = fonts.fontBold.widthOfTextAtSize(title, ts);
    const titleY = nd.sub ? by + boxH * 0.56 : by + boxH / 2 - 2.5;
    page.drawText(title, { x: bx + (boxW - tw) / 2, y: titleY, size: ts, font: fonts.fontBold, color: nd.highlight ? COLORS.red : COLORS.black });
    if (nd.sub) {
      const subLines = wrapText(nd.sub, fonts.fontRegular, 6.4, boxW - 8).slice(0, 2);
      let sy = titleY - 9.5;
      for (const sl of subLines) {
        const sw = fonts.fontRegular.widthOfTextAtSize(sl, 6.4);
        page.drawText(sl, { x: bx + (boxW - sw) / 2, y: sy, size: 6.4, font: fonts.fontRegular, color: COLORS.muted });
        sy -= 7.8;
      }
    }
    if (i < n - 1) {
      const ax1 = bx + boxW;
      const ax2 = bx + boxW + gap;
      const ay = by + boxH / 2;
      page.drawLine({ start: { x: ax1, y: ay }, end: { x: ax2, y: ay }, thickness: 0.95, color: LINE_BLACK });
      drawArrowHead(page, ax1, ay, ax2, ay, "filledArrow", LINE_BLACK, 5);
      if (nd.arrowLabel) {
        drawLabeledBadge(page, nd.arrowLabel, (ax1 + ax2) / 2, ay + 9, fonts, 6.0, COLORS.muted);
      }
    }
  });

  if (spec.note) {
    const note = sanitizeWinAnsi(spec.note);
    page.drawText(note, { x: x + padX, y: yBot + 9, size: 6.8, font: fonts.fontRegular, color: COLORS.muted });
  }
  return frameH;
}

function drawStateDiagram(page, fonts, spec, x, yTop, availW) {
  const captionH = spec.caption ? 16 : 0;
  const height = spec.height || 105;
  const frameH = captionH + height + 14;
  const yBot = yTop - frameH;

  page.drawRectangle({ x, y: yBot, width: availW, height: frameH, color: COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 0.85 });
  if (spec.caption) {
    page.drawRectangle({ x, y: yTop - 16, width: availW, height: 16, color: COLORS.lightGrey });
    page.drawLine({ start: { x, y: yTop - 16 }, end: { x: x + availW, y: yTop - 16 }, thickness: 0.65, color: COLORS.borderGrey });
    page.drawRectangle({ x, y: yTop - 16, width: 2.5, height: 16, color: COLORS.red });
    page.drawText(sanitizeWinAnsi(spec.caption), { x: x + 9, y: yTop - 11.2, size: 7.8, font: fonts.fontBold, color: COLORS.black });
  }

  const canvasX = x + 16;
  const canvasW = availW - 32;
  const canvasTop = yTop - captionH - 8;
  const mapX = (u) => canvasX + (u / 1000) * canvasW;
  const mapY = (v) => canvasTop - (v / 1000) * height;
  const boxes = {};

  for (const s of spec.states || []) {
    const cx = mapX(s.x);
    const cy = mapY(s.y);
    if (s.kind === "start") {
      page.drawCircle({ x: cx, y: cy, size: 5.5, color: COLORS.black });
      boxes[s.id] = { x: cx - 6, y: cy - 6, w: 12, h: 12 };
    } else if (s.kind === "end") {
      page.drawCircle({ x: cx, y: cy, size: 7, color: COLORS.white, borderColor: COLORS.black, borderWidth: 1.1 });
      page.drawCircle({ x: cx, y: cy, size: 4, color: COLORS.red });
      boxes[s.id] = { x: cx - 7, y: cy - 7, w: 14, h: 14 };
    } else {
      const bw = (s.w / 1000) * canvasW;
      const bh = 22;
      page.drawRectangle({
        x: cx - bw / 2,
        y: cy - bh / 2,
        width: bw,
        height: bh,
        color: s.highlight ? COLORS.lightGrey : COLORS.white,
        borderColor: s.highlight ? COLORS.red : LINE_BLACK,
        borderWidth: s.highlight ? 1.1 : 0.85,
      });
      const lbl = sanitizeWinAnsi(s.label);
      const lw = fonts.fontBold.widthOfTextAtSize(lbl, 7.1);
      page.drawText(lbl, { x: cx - lw / 2, y: cy - 2.3, size: 7.1, font: fonts.fontBold, color: COLORS.black });
      boxes[s.id] = { x: cx - bw / 2, y: cy - bh / 2, w: bw, h: bh };
    }
  }

  for (const t of spec.transitions || []) {
    const a = boxes[t.from];
    const b = boxes[t.to];
    if (!a || !b) continue;
    const p1 = anchorPoint(a, t.fromSide || "right", 0.5);
    const p2 = anchorPoint(b, t.toSide || "left", 0.5);
    const color = t.highlight ? COLORS.red : LINE_BLACK;
    let pts = [p1];
    if (Array.isArray(t.via)) t.via.forEach((v) => pts.push({ x: mapX(v[0]), y: mapY(v[1]) }));
    pts.push(p2);
    for (let i = 0; i < pts.length - 1; i++) {
      page.drawLine({ start: pts[i], end: pts[i + 1], thickness: 0.85, color });
    }
    drawArrowHead(page, pts[pts.length - 2].x, pts[pts.length - 2].y, pts[pts.length - 1].x, pts[pts.length - 1].y, "open", color, 4.8);
    if (t.label) {
      const lx = t.labelAt ? mapX(t.labelAt[0]) : (pts[0].x + pts[pts.length - 1].x) / 2;
      const ly = t.labelAt ? mapY(t.labelAt[1]) : (pts[0].y + pts[pts.length - 1].y) / 2 + 8;
      drawLabeledBadge(page, t.label, lx, ly, fonts, 6.0, t.highlight ? COLORS.red : COLORS.muted);
    }
  }
  return frameH;
}

const FLOW_TOP_Y = PAGE_H - 46;
const FLOW_MIN_Y = 36;

class LldLayoutWriter {
  constructor(pdfDoc, pages, fonts) {
    this.pdfDoc = pdfDoc;
    this.pages = pages;
    this.fonts = fonts;
    this.col = 0;
    this.colTopY = FLOW_TOP_Y;
    this.colMinY = FLOW_TOP_Y;
    this.y = FLOW_TOP_Y;
    this.page = createWhite16x9Page(pdfDoc, pages);
    this.sectionPages = {};
    this.pageUsage = new Map();
  }

  recordSection(id) {
    if (id && !this.sectionPages[id]) {
      this.sectionPages[id] = this.pages.length;
    }
  }

  recordContent(h) {
    const idx = this.pages.length - 1;
    this.pageUsage.set(idx, (this.pageUsage.get(idx) || 0) + h);
  }

  get colX() {
    return MARGIN_X + this.col * (COL_W + COL_GAP);
  }

  newPage() {
    this.page = createWhite16x9Page(this.pdfDoc, this.pages);
    this.col = 0;
    this.colTopY = FLOW_TOP_Y;
    this.colMinY = FLOW_TOP_Y;
    this.y = FLOW_TOP_Y;
  }

  nextColOrPage() {
    this.colMinY = Math.min(this.colMinY, this.y);
    if (this.col === 0) {
      this.col = 1;
      this.y = this.colTopY;
    } else {
      this.newPage();
    }
  }

  ensureColSpace(h) {
    if (this.y - h < FLOW_MIN_Y) this.nextColOrPage();
  }

  ensureFullWidthRow(h) {
    const lowestY = Math.min(this.colMinY, this.y);
    if (lowestY - h >= FLOW_MIN_Y) {
      this.y = lowestY;
      this.col = 0;
      return;
    }
    this.newPage();
  }

  drawBlock(block) {
    switch (block.type) {
      case "pageBreak":
        if (this.col !== 0 || this.y < FLOW_TOP_Y - 8) this.newPage();
        break;
      case "colBreak":
        if (this.col === 0 && this.y < this.colTopY - 8) {
          this.colMinY = Math.min(this.colMinY, this.y);
          this.col = 1;
          this.y = this.colTopY;
        }
        break;
      case "banner":
        this.drawBanner(block.title, block.subtitle || "", block.id, Boolean(block.fullWidth));
        break;
      case "heading":
        this.drawHeading(block.text, Boolean(block.red), block.id);
        break;
      case "text":
        this.drawText(block.text, block.size || 8.4, block.gapAfter ?? 4.0);
        break;
      case "bullets":
        this.drawBullets(block.items || [], block.size || 8.2);
        break;
      case "callout":
        this.drawCallout(block.title, block.text || "", block.items, Boolean(block.fullWidth), block.id);
        break;
      case "code":
        this.drawCode(block.code, block.title || "Java", Boolean(block.fullWidth), block.fontSize);
        break;
      case "table":
        this.drawTable(block.headers, block.rows, block.colWidths, Boolean(block.fullWidth), block.fontSize);
        break;
      case "compare":
        this.drawCompare(block.left, block.right, Boolean(block.fullWidth));
        break;
      case "umlClass":
        this.drawDiagram(drawUmlClassDiagram, block, block.fullWidth !== false);
        break;
      case "sequence":
        this.drawDiagram(drawSequenceDiagram, block, block.fullWidth !== false);
        break;
      case "flow":
        this.drawDiagram(drawFlowDiagram, block, block.fullWidth !== false);
        break;
      case "state":
        this.drawDiagram(drawStateDiagram, block, block.fullWidth !== false);
        break;
      default:
        break;
    }
  }

  drawBanner(title, subtitle, sectionId, fullWidth) {
    const w = fullWidth ? CONTENT_W : COL_W;
    const tLines = wrapText(title, this.fonts.fontBold, fullWidth ? 12.2 : 10.8, w - 18);
    const sLines = subtitle ? wrapText(subtitle, this.fonts.fontRegular, 8.1, w - 18) : [];
    const boxH = tLines.length * 14 + sLines.length * 10.5 + 11;

    if (fullWidth) {
      if (this.col === 1 || this.y - boxH - 18 < FLOW_MIN_Y) this.newPage();
      else if (this.y < FLOW_TOP_Y - 1 && this.y - boxH - 22 < FLOW_MIN_Y) this.newPage();
    } else {
      this.ensureColSpace(boxH + 36);
    }

    this.recordSection(sectionId);

    const x = fullWidth ? MARGIN_X : this.colX;
    this.page.drawRectangle({
      x,
      y: this.y - boxH,
      width: w,
      height: boxH,
      color: COLORS.lightGrey,
      borderColor: COLORS.borderGrey,
      borderWidth: 0.75,
    });
    this.page.drawRectangle({ x, y: this.y - boxH, width: 3.5, height: boxH, color: COLORS.red });

    let ty = this.y - 14.5;
    for (const tl of tLines) {
      this.page.drawText(tl, { x: x + 11, y: ty, size: fullWidth ? 12.2 : 10.8, font: this.fonts.fontBold, color: COLORS.black });
      ty -= 14;
    }
    for (const sl of sLines) {
      this.page.drawText(sl, { x: x + 11, y: ty, size: 8.1, font: this.fonts.fontRegular, color: COLORS.muted });
      ty -= 10.5;
    }
    this.y -= boxH + 9;
    this.recordContent(boxH);
    if (fullWidth) {
      this.col = 0;
      this.colTopY = this.y;
    }
  }

  drawHeading(text, useRed = false, sectionId = null) {
    const lines = wrapText(text, this.fonts.fontBold, 9.2, COL_W);
    const needed = lines.length * 12 + 20;
    this.ensureColSpace(needed);
    this.recordSection(sectionId);
    const x = this.colX;
    for (const l of lines) {
      this.page.drawText(l, { x, y: this.y - 8.8, size: 9.2, font: this.fonts.fontBold, color: useRed ? COLORS.red : COLORS.black });
      this.y -= 11.8;
    }
    this.page.drawLine({
      start: { x, y: this.y - 0.5 },
      end: { x: x + COL_W, y: this.y - 0.5 },
      thickness: useRed ? 0.85 : 0.55,
      color: useRed ? COLORS.red : COLORS.borderGrey,
    });
    this.y -= 6.5;
    this.recordContent(18);
  }

  drawText(text, size = 8.5, gapAfter = 4.5) {
    const lineH = size + 3.3;
    const lines = wrapRichText(text, this.fonts, size, COL_W);
    for (const l of lines) {
      this.ensureColSpace(lineH);
      if (l) drawRichLine(this.page, l, this.colX, this.y - size, size, this.fonts, COLORS.black);
      this.y -= lineH;
      this.recordContent(lineH);
    }
    this.y -= gapAfter;
  }

  drawBullets(items, size = 8.35) {
    const lineH = size + 3.0;
    for (const item of items) {
      const lines = wrapRichText(item, this.fonts, size, COL_W - 13);
      this.ensureColSpace(Math.min(lines.length, 2) * lineH);
      this.page.drawCircle({ x: this.colX + 4, y: this.y - size + 2.5, size: 1.75, color: COLORS.red });
      for (const l of lines) {
        this.ensureColSpace(lineH);
        drawRichLine(this.page, l, this.colX + 11, this.y - size, size, this.fonts, COLORS.black);
        this.y -= lineH;
        this.recordContent(lineH);
      }
      this.y -= 2.6;
    }
    this.y -= 2.5;
  }

  drawCallout(title, text, items, fullWidth, sectionId = null) {
    const w = fullWidth ? CONTENT_W : COL_W;
    const padX = 10;
    const contentW = w - padX * 2 - 2;
    const tLines = text ? wrapRichText(text, this.fonts, 8.05, contentW) : [];
    const bulletLines = (items || []).map((it) => wrapRichText(it, this.fonts, 7.95, contentW - 11));
    const h = 17 + tLines.length * 10.6 + bulletLines.reduce((s, l) => s + l.length * 10.4 + 1.8, 0) + 6;

    if (fullWidth) this.ensureFullWidthRow(h + 6);
    else this.ensureColSpace(h + 5);
    this.recordSection(sectionId);

    const x = fullWidth ? MARGIN_X : this.colX;
    this.page.drawRectangle({
      x,
      y: this.y - h,
      width: w,
      height: h,
      color: COLORS.lightGrey,
      borderColor: COLORS.borderGrey,
      borderWidth: 0.75,
    });
    this.page.drawRectangle({ x, y: this.y - h, width: 2.8, height: h, color: COLORS.red });
    this.page.drawText(sanitizeWinAnsi(title.toUpperCase()), {
      x: x + padX,
      y: this.y - 12.2,
      size: 7.7,
      font: this.fonts.fontBold,
      color: COLORS.red,
    });
    let cy = this.y - 23;
    for (const tl of tLines) {
      drawRichLine(this.page, tl, x + padX, cy, 8.15, this.fonts, COLORS.black);
      cy -= 10.9;
    }
    for (const bl of bulletLines) {
      this.page.drawCircle({ x: x + padX + 3.5, y: cy + 2.4, size: 1.5, color: COLORS.red });
      for (const l of bl) {
        drawRichLine(this.page, l, x + padX + 10, cy, 8.05, this.fonts, COLORS.black);
        cy -= 10.7;
      }
      cy -= 2;
    }
    this.y -= h + 8;
    this.recordContent(h);
    if (fullWidth) {
      this.col = 0;
      this.colTopY = this.y;
      this.colMinY = this.y;
    }
  }

  drawCode(code, title, fullWidth, customSize) {
    const w = fullWidth ? CONTENT_W : COL_W;
    const fSize = customSize || (fullWidth ? 7.05 : 6.85);
    const lineH = fSize + 2.05;
    const padX = 9;
    const rawLines = sanitizeWinAnsi(code).replace(/\t/g, "  ").split("\n");
    const wrapped = rawLines.flatMap((l) => wrapCodeLine(l, this.fonts.fontCode, fSize, w - padX * 2));

    let offset = 0;
    while (offset < wrapped.length) {
      const hdrH = 15;
      const minLines = Math.min(wrapped.length - offset, 6);
      const minBox = hdrH + minLines * lineH + 8;
      if (fullWidth) {
        if (this.col === 1 || this.y - minBox < FLOW_MIN_Y) this.newPage();
      } else {
        if (this.y - minBox < FLOW_MIN_Y) this.nextColOrPage();
      }
      const availLines = Math.max(1, Math.floor((this.y - FLOW_MIN_Y - hdrH - 8) / lineH));
      const chunk = wrapped.slice(offset, offset + availLines);
      const boxH = hdrH + chunk.length * lineH + 6;
      const x = fullWidth ? MARGIN_X : this.colX;

      this.page.drawRectangle({
        x,
        y: this.y - boxH,
        width: w,
        height: boxH,
        color: COLORS.codeBg,
        borderColor: COLORS.borderGrey,
        borderWidth: 0.75,
      });
      this.page.drawRectangle({ x, y: this.y - hdrH, width: w, height: hdrH, color: COLORS.codeHeader });
      this.page.drawLine({ start: { x, y: this.y - hdrH }, end: { x: x + w, y: this.y - hdrH }, thickness: 0.65, color: COLORS.borderGrey });
      this.page.drawRectangle({ x, y: this.y - boxH, width: 2.5, height: boxH, color: COLORS.red });

      const hdrTxt = offset === 0 ? sanitizeWinAnsi(title) : `${sanitizeWinAnsi(title)} (cont.)`;
      this.page.drawText(hdrTxt, { x: x + padX, y: this.y - 11.2, size: 7.4, font: this.fonts.fontBold, color: COLORS.black });

      let cy = this.y - hdrH - fSize - 2.5;
      for (const cl of chunk) {
        if (cl) {
          this.page.drawText(cl, { x: x + padX, y: cy, size: fSize, font: this.fonts.fontCode, color: COLORS.black });
        }
        cy -= lineH;
      }
      this.y -= boxH + 7;
      this.recordContent(fullWidth ? boxH * 1.4 : boxH);
      offset += chunk.length;
    }
    if (fullWidth) {
      this.col = 0;
      this.colTopY = this.y;
    }
  }

  drawTable(headers, rows, customWidths, fullWidth, customSize) {
    const w = fullWidth ? CONTENT_W : COL_W;
    const fSize = customSize || (fullWidth ? 7.75 : 7.35);
    const nCols = headers.length;
    const colWidths = customWidths
      ? (() => {
          const s = customWidths.reduce((a, b) => a + b, 0);
          return customWidths.map((cw) => (cw / s) * w);
        })()
      : Array.from({ length: nCols }, () => w / nCols);

    const padX = 5.5;
    const hWrap = headers.map((h, i) => wrapText(h, this.fonts.fontBold, fSize, colWidths[i] - padX * 2));
    const hH = Math.max(1, ...hWrap.map((l) => l.length)) * (fSize + 2.3) + 6;
    const rWrap = rows.map((r) =>
      r.map((cell, i) => wrapText(String(cell).replace(/`/g, ""), this.fonts.fontRegular, fSize - 0.15, colWidths[i] - padX * 2))
    );
    const rH = rWrap.map((rw) => Math.max(1, ...rw.map((l) => l.length)) * (fSize + 2.25) + 5.5);

    let idx = 0;
    while (idx < rows.length) {
      if (fullWidth) {
        if (this.col === 1 || this.y - (hH + rH[idx] + 5) < FLOW_MIN_Y) this.newPage();
      } else {
        if (this.y - (hH + rH[idx] + 5) < FLOW_MIN_Y) this.nextColOrPage();
      }
      const x = fullWidth ? MARGIN_X : this.colX;

      this.page.drawRectangle({
        x,
        y: this.y - hH,
        width: w,
        height: hH,
        color: COLORS.lightGrey,
        borderColor: COLORS.borderGrey,
        borderWidth: 0.75,
      });
      this.page.drawLine({ start: { x, y: this.y - hH }, end: { x: x + w, y: this.y - hH }, thickness: 1.25, color: COLORS.red });
      let cx = x;
      for (let c = 0; c < nCols; c++) {
        let ty = this.y - fSize - 2.6;
        for (const hl of hWrap[c]) {
          this.page.drawText(hl, { x: cx + padX, y: ty, size: fSize, font: this.fonts.fontBold, color: COLORS.black });
          ty -= fSize + 2.3;
        }
        cx += colWidths[c];
      }
      this.y -= hH;
      this.recordContent(fullWidth ? hH * 1.4 : hH);

      while (idx < rows.length && this.y - rH[idx] >= FLOW_MIN_Y) {
        const rh = rH[idx];
        this.page.drawRectangle({
          x,
          y: this.y - rh,
          width: w,
          height: rh,
          color: idx % 2 === 1 ? COLORS.zebraGrey : COLORS.white,
          borderColor: COLORS.borderGrey,
          borderWidth: 0.6,
        });
        let rcx = x;
        for (let c = 0; c < nCols; c++) {
          let rty = this.y - fSize - 2.2;
          for (const rl of rWrap[idx][c]) {
            this.page.drawText(rl, { x: rcx + padX, y: rty, size: fSize - 0.15, font: this.fonts.fontRegular, color: COLORS.black });
            rty -= fSize + 2.25;
          }
          rcx += colWidths[c];
        }
        this.y -= rh;
        this.recordContent(fullWidth ? rh * 1.4 : rh);
        idx++;
      }
      this.y -= 7;
      if (rows.length === 0) break;
    }
    if (fullWidth) {
      this.col = 0;
      this.colTopY = this.y;
    }
  }

  drawCompare(left, right, fullWidth) {
    const w = fullWidth ? CONTENT_W : COL_W;
    const gap = 10;
    const cw = (w - gap) / 2;
    const fSize = fullWidth ? 7.25 : 6.55;
    const lineH = fSize + 2.45;
    const lLines = sanitizeWinAnsi(left.code || "").split("\n").flatMap((l) => wrapCodeLine(l, this.fonts.fontCode, fSize, cw - 14));
    const rLines = sanitizeWinAnsi(right.code || "").split("\n").flatMap((l) => wrapCodeLine(l, this.fonts.fontCode, fSize, cw - 14));
    const maxL = Math.max(lLines.length, rLines.length);
    const hdrH = 16;
    const noteH = left.note || right.note ? 16 : 0;
    const boxH = hdrH + maxL * lineH + noteH + 8;

    if (fullWidth) this.ensureFullWidthRow(boxH + 8);
    else this.ensureColSpace(boxH + 6);

    const startX = fullWidth ? MARGIN_X : this.colX;
    [
      { spec: left, x: startX, lines: lLines, accent: COLORS.ruleBlack },
      { spec: right, x: startX + cw + gap, lines: rLines, accent: COLORS.red },
    ].forEach(({ spec, x, lines, accent }) => {
      this.page.drawRectangle({ x, y: this.y - boxH, width: cw, height: boxH, color: COLORS.codeBg, borderColor: COLORS.borderGrey, borderWidth: 0.75 });
      this.page.drawRectangle({ x, y: this.y - hdrH, width: cw, height: hdrH, color: COLORS.codeHeader });
      this.page.drawLine({ start: { x, y: this.y - hdrH }, end: { x: x + cw, y: this.y - hdrH }, thickness: 0.8, color: accent });
      this.page.drawText(sanitizeWinAnsi(spec.title), { x: x + 8, y: this.y - 11.2, size: 7.4, font: this.fonts.fontBold, color: accent === COLORS.red ? COLORS.red : COLORS.black });
      let cy = this.y - hdrH - fSize - 2.5;
      for (const cl of lines) {
        if (cl) this.page.drawText(cl, { x: x + 7, y: cy, size: fSize, font: this.fonts.fontCode, color: COLORS.black });
        cy -= lineH;
      }
      if (spec.note) {
        this.page.drawText(sanitizeWinAnsi(spec.note), { x: x + 7, y: this.y - boxH + 6, size: 6.7, font: this.fonts.fontRegular, color: COLORS.muted });
      }
    });
    this.y -= boxH + 8;
    this.recordContent(fullWidth ? boxH * 1.4 : boxH);
    if (fullWidth) {
      this.col = 0;
      this.colTopY = this.y;
    }
  }

  drawDiagram(drawer, block, fullWidth) {
    const w = fullWidth ? CONTENT_W : COL_W;
    const estH = (block.height || (block.type === "sequence" ? (block.messages?.length || 4) * 21 + 78 : block.type === "flow" ? 82 : 180)) + (block.caption ? 16 : 0) + 14;
    if (fullWidth) this.ensureFullWidthRow(estH + 8);
    else this.ensureColSpace(estH + 6);
    const x = fullWidth ? MARGIN_X : this.colX;
    const usedH = drawer(this.page, this.fonts, block, x, this.y, w);
    this.y -= usedH + 8;
    this.recordContent(fullWidth ? usedH * 1.4 : usedH);
    if (fullWidth) {
      this.col = 0;
      this.colTopY = this.y;
      this.colMinY = this.y;
    }
  }
}

export async function renderLldPdf(cfg) {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`BeeNext - ${cfg.title}`);
  pdfDoc.setAuthor("BeeNext");
  pdfDoc.setSubject("System Design - Low-Level Design Notes");

  const fonts = await embedStandardFonts(pdfDoc);
  const pages = [];

  // Allocate Cover page first (drawn after content so TOC has exact page numbers!)
  const coverPage = createWhite16x9Page(pdfDoc, pages);

  const writer = new LldLayoutWriter(pdfDoc, pages, fonts);
  for (const block of cfg.blocks || []) {
    writer.drawBlock(block);
  }

  // Draw cover slide with exact resolved section page numbers
  drawLldCoverPage(coverPage, fonts, cfg, writer.sectionPages);

  // Stamp top header & bottom footer across all content pages (+ cover Page 1 of N badge)
  stampHeadersAndFooters16x9(pages, fonts, {
    headerRight: sanitizeWinAnsi(cfg.headerRight || `SYSTEM DESIGN - LLD  |  ${cfg.title.toUpperCase()}`),
    footerLeft: "BeeNext Official Study Notes - Low-Level Design",
    skipCoverHeader: true,
  });

  const bytes = await pdfDoc.save();
  const pageCount = pages.length;

  // Report page fill warnings (flag any page under ~120pt of content!)
  const sparsePages = [];
  for (let i = 1; i < pageCount; i++) {
    const used = writer.pageUsage.get(i) || 0;
    if (used < 140) sparsePages.push({ page: i + 1, used: Math.round(used) });
  }

  return { bytes, pageCount, sparsePages, sectionPages: writer.sectionPages };
}
