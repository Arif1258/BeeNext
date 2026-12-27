import { PDFDocument, rgb } from "pdf-lib";
import {
  PAGE_W,
  PAGE_H,
  MARGIN_X,
  CONTENT_W,
  COL_GAP,
  COL_W,
  COLORS as BASE_COLORS,
  wrapText,
  wrapCodeLine,
  embedStandardFonts,
  createWhite16x9Page,
  stampHeadersAndFooters16x9,
} from "./beenextPdf16x9.mjs";

/**
 * Standardized BeeNext 16:9 Palette for Aptitude, Reasoning & Verbal PDFs.
 * Clean white background, black primary text/lines, red used sparingly for
 * headings, formulas, keywords, and highlights, plus ultra-light neutral tints
 * strictly for card/table framing consistent with existing BeeNext templates.
 */
export const COLORS = {
  ...BASE_COLORS,
  cardBg: rgb(0.968, 0.969, 0.973),
  headerBg: rgb(0.935, 0.938, 0.944),
  lineBlack: rgb(0.14, 0.15, 0.18),
  hatchGrey: rgb(0.82, 0.83, 0.85),
  tintRed: rgb(0.992, 0.948, 0.953), // ultra-subtle tint only for formula/highlight badge
};

const FLOW_TOP_Y = PAGE_H - 46;
const FLOW_MIN_Y = 36;

/**
 * Enhanced WinAnsi sanitizer preserving ISO-8859-1 math symbols natively
 * supported by Helvetica (deg, +/-, x, /, ^2, ^3, 1/2, 1/4, 3/4) while safely
 * transliterating non-WinAnsi Unicode glyphs (arrows, sqrt, <=, >=, !=, pi).
 */
export function sanitizeMath(raw) {
  return String(raw ?? "")
    .replace(/\r\n/g, "\n")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/\u2022/g, "-")
    .replace(/\u2192/g, "->")
    .replace(/\u2190/g, "<-")
    .replace(/\u2194/g, "<->")
    .replace(/\u21D2/g, "=>")
    .replace(/\u2264/g, "<=")
    .replace(/\u2265/g, ">=")
    .replace(/\u2260/g, "!=")
    .replace(/\u2248/g, "~=")
    .replace(/\u2261/g, "=")
    .replace(/\u2212/g, "-")
    .replace(/\u221E/g, "infinity")
    .replace(/\u221A/g, "sqrt")
    .replace(/\u2208/g, "in")
    .replace(/\u2229/g, "AND")
    .replace(/\u222A/g, "OR")
    .replace(/\u03C0/g, "pi")
    .replace(/\u03B8/g, "theta")
    .replace(/\u0394/g, "delta")
    .replace(/\u2234/g, "Therefore,")
    .replace(/\u2235/g, "Because")
    .replace(/\u2713|\u2714/g, "[OK]")
    .replace(/\u2717|\u2718/g, "[X]")
    .replace(/\u20B9/g, "Rs. ")
    .replace(/\u00D7/g, "\u00D7") // multiplication sign (WinAnsi safe)
    .replace(/\u00F7/g, "\u00F7") // division sign (WinAnsi safe)
    .replace(/\u00B1/g, "\u00B1") // +/- (WinAnsi safe)
    .replace(/\u00B0/g, "\u00B0") // degree (WinAnsi safe)
    .replace(/\u00B2/g, "^2")
    .replace(/\u00B3/g, "^3")
    .replace(/\u00BC/g, "1/4")
    .replace(/\u00BD/g, "1/2")
    .replace(/\u00BE/g, "3/4")
    .replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, " ");
}

function cleanMdInline(raw) {
  return sanitizeMath(raw).replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g, "$1");
}

function drawRichLine(page, text, x, y, size, fonts, baseColor = COLORS.black, highlightColor = COLORS.red) {
  const safe = cleanMdInline(text);
  // Support **bold**, ==red highlight== (allowing single '=' inside), and `code`
  const parts = safe.split(/(\*\*[^*]+\*\*|==(?:(?!==).)+==|`[^`]+`)/g).filter(Boolean);
  let cx = x;
  for (const part of parts) {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      const inner = part.slice(2, -2).replace(/`/g, "");
      drawWordByWord(page, inner, cx, y, size, fonts.fontBold, baseColor);
      cx += measureWordByWord(inner, size, fonts.fontBold);
    } else if (part.startsWith("==") && part.endsWith("==") && part.length > 4) {
      const inner = part.slice(2, -2);
      drawWordByWord(page, inner, cx, y, size, fonts.fontBold, highlightColor);
      cx += measureWordByWord(inner, size, fonts.fontBold);
    } else if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      const inner = part.slice(1, -1);
      const cs = Math.max(6.0, size - 0.55);
      page.drawText(inner, { x: cx, y: y + 0.12, size: cs, font: fonts.fontCode, color: baseColor });
      cx += fonts.fontCode.widthOfTextAtSize(inner, cs);
    } else {
      const clean = part.replace(/`/g, "");
      drawWordByWord(page, clean, cx, y, size, fonts.fontRegular, baseColor);
      cx += measureWordByWord(clean, size, fonts.fontRegular);
    }
  }
}

function spaceWidthFor(font, size) {
  return Math.max(2.3, font.widthOfTextAtSize(" ", size) * 1.12);
}

function measureWordByWord(text, size, font) {
  const lead = (text.match(/^ +/) || [""])[0].length;
  const trail = (text.match(/ +$/) || [""])[0].length;
  const words = text.trim().split(/ +/).filter(Boolean);
  const spW = spaceWidthFor(font, size);
  let w = (lead + trail) * spW;
  for (let i = 0; i < words.length; i++) {
    if (i > 0) w += spW;
    w += font.widthOfTextAtSize(words[i], size);
  }
  return w;
}

function drawWordByWord(page, text, x, y, size, font, color) {
  const lead = (text.match(/^ +/) || [""])[0].length;
  const words = text.trim().split(/ +/).filter(Boolean);
  const spW = spaceWidthFor(font, size);
  let cx = x + lead * spW;
  for (let i = 0; i < words.length; i++) {
    if (i > 0) cx += spW;
    page.drawText(words[i], { x: cx, y, size, font, color });
    cx += font.widthOfTextAtSize(words[i], size);
  }
}

function wrapRichText(text, fonts, size, maxW) {
  const safeMaxW = maxW * 0.96;
  const safe = cleanMdInline(text);
  const paragraphs = safe.split("\n");
  const lines = [];
  for (const para of paragraphs) {
    if (!para) {
      lines.push("");
      continue;
    }
    const plain = para.replace(/\*\*|==|`/g, "");
    if (measureWordByWord(plain, size, fonts.fontBold) <= safeMaxW) {
      lines.push(para);
      continue;
    }
    const tokens = [];
    const segs = para.split(/(\*\*[^*]+\*\*|==(?:(?!==).)+==|`[^`]+`)/g).filter(Boolean);
    for (const seg of segs) {
      const isBold = seg.startsWith("**") && seg.endsWith("**") && seg.length > 4;
      const isRed = seg.startsWith("==") && seg.endsWith("==") && seg.length > 4;
      const isCode = seg.startsWith("`") && seg.endsWith("`") && seg.length > 2;
      const body = isBold || isRed ? seg.slice(2, -2).replace(/`/g, "") : isCode ? seg.slice(1, -1) : seg.replace(/`/g, "");
      for (const w of body.split(/ +/)) {
        if (w) tokens.push({ word: w, mode: isBold ? "bold" : isRed ? "red" : isCode ? "code" : "plain" });
      }
    }
    let cur = [];
    let curW = 0;
    const spW = spaceWidthFor(fonts.fontBold, size) * 1.06;
    const wrapMode = (mode, str) => {
      if (mode === "bold") return `**${str}**`;
      if (mode === "red") return `==${str}==`;
      if (mode === "code") return `\`${str}\``;
      return str;
    };
    const flush = () => {
      if (!cur.length) return;
      let s = "";
      let mode = "plain";
      for (let i = 0; i < cur.length; i++) {
        const t = cur[i];
        if (t.mode !== mode) {
          if (mode === "bold") s += "**";
          if (mode === "red") s += "==";
          if (mode === "code") s += "`";
          if (i > 0) s += " ";
          if (t.mode === "bold") s += "**";
          if (t.mode === "red") s += "==";
          if (t.mode === "code") s += "`";
          mode = t.mode;
        } else if (i > 0) {
          s += " ";
        }
        s += t.word;
      }
      if (mode === "bold") s += "**";
      if (mode === "red") s += "==";
      if (mode === "code") s += "`";
      lines.push(s);
      cur = [];
      curW = 0;
    };
    for (const t of tokens) {
      const f = t.mode === "bold" || t.mode === "red" ? fonts.fontBold : t.mode === "code" ? fonts.fontCode : fonts.fontRegular;
      const sz = t.mode === "code" ? Math.max(6.0, size - 0.55) : size;
      const ww = f.widthOfTextAtSize(t.word, sz);
      const addW = cur.length > 0 ? spW + ww : ww;
      if (curW + addW <= safeMaxW) {
        cur.push(t);
        curW += addW;
      } else {
        flush();
        if (ww <= safeMaxW) {
          cur.push(t);
          curW = ww;
        } else {
          let chunk = "";
          for (let i = 0; i < t.word.length; i++) {
            const ch = t.word[i];
            if (f.widthOfTextAtSize(chunk + ch, sz) <= safeMaxW) chunk += ch;
            else {
              if (chunk) lines.push(wrapMode(t.mode, chunk));
              chunk = ch;
            }
          }
          if (chunk) {
            cur.push({ word: chunk, mode: t.mode });
            curW = f.widthOfTextAtSize(chunk, sz);
          }
        }
      }
    }
    flush();
  }
  return lines;
}

// ---------- Low-level Vector Primitives ----------

function drawDashedLine(page, x1, y1, x2, y2, thickness = 0.8, color = COLORS.lineBlack, dash = 3.2, gap = 2.4) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  if (dist < 0.5) return;
  const ux = dx / dist;
  const uy = dy / dist;
  let pos = 0;
  while (pos < dist) {
    const end = Math.min(pos + dash, dist);
    page.drawLine({ start: { x: x1 + ux * pos, y: y1 + uy * pos }, end: { x: x1 + ux * end, y: y1 + uy * end }, thickness, color });
    pos += dash + gap;
  }
}

function drawArrow(page, x1, y1, x2, y2, color = COLORS.lineBlack, thickness = 0.95, head = 4.6) {
  page.drawLine({ start: { x: x1, y: y1 }, end: { x: x2, y: y2 }, thickness, color });
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const c = Math.cos(ang);
  const s = Math.sin(ang);
  const lx = x2 - c * head - s * (head * 0.52);
  const ly = y2 - s * head + c * (head * 0.52);
  const rx = x2 - c * head + s * (head * 0.52);
  const ry = y2 - s * head - c * (head * 0.52);
  const d = `M ${x2.toFixed(1)} ${(PAGE_H - y2).toFixed(1)} L ${lx.toFixed(1)} ${(PAGE_H - ly).toFixed(1)} L ${rx.toFixed(1)} ${(PAGE_H - ry).toFixed(1)} Z`;
  page.drawSvgPath(d, { x: 0, y: PAGE_H, color });
}

function drawCenteredText(page, text, cx, cy, size, font, color = COLORS.black) {
  const safe = sanitizeMath(text);
  const tw = font.widthOfTextAtSize(safe, size);
  page.drawText(safe, { x: cx - tw / 2, y: cy - size * 0.34, size, font, color });
}

function drawDiagramFrame(page, fonts, title, note, x, topY, w, bodyH) {
  const hdrH = title ? 17 : 0;
  const noteLines = note ? wrapText(sanitizeMath(note), fonts.fontRegular, 6.8, w - 16) : [];
  const noteH = noteLines.length ? noteLines.length * 8.6 + 6 : 0;
  const totalH = hdrH + bodyH + noteH;

  page.drawRectangle({ x, y: topY - totalH, width: w, height: totalH, color: COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 0.75 });
  if (title) {
    page.drawRectangle({ x, y: topY - hdrH, width: w, height: hdrH, color: COLORS.cardBg });
    page.drawLine({ start: { x, y: topY - hdrH }, end: { x: x + w, y: topY - hdrH }, thickness: 0.65, color: COLORS.borderGrey });
    page.drawRectangle({ x, y: topY - hdrH, width: 2.8, height: hdrH, color: COLORS.red });
    page.drawText(sanitizeMath(title), { x: x + 9, y: topY - 11.4, size: 7.5, font: fonts.fontBold, color: COLORS.black });
  }
  if (noteLines.length) {
    const nyTop = topY - hdrH - bodyH;
    page.drawLine({ start: { x: x + 8, y: nyTop }, end: { x: x + w - 8, y: nyTop }, thickness: 0.4, color: COLORS.borderGrey });
    let ny = nyTop - 9.4;
    for (const nl of noteLines) {
      page.drawText(nl, { x: x + 8, y: ny, size: 6.8, font: fonts.fontRegular, color: COLORS.muted });
      ny -= 8.6;
    }
  }
  return { totalH, bodyTop: topY - hdrH, bodyBot: topY - hdrH - bodyH, bodyLeft: x, bodyRight: x + w };
}

// ---------- Rich Vector Diagrams (Strictly Black, Red, White, Subtle Grey) ----------

function drawNumberLineDiagram(page, fonts, b, x, topY, w) {
  const bodyH = b.height || 86;
  const f = drawDiagramFrame(page, fonts, b.title, b.note, x, topY, w, bodyH);
  const pad = 28;
  const lineY = f.bodyBot + bodyH * 0.42;
  const lx1 = x + pad;
  const lx2 = x + w - pad;
  drawArrow(page, lx1, lineY, lx2, lineY, COLORS.lineBlack, 1.0, 5);
  const ticks = b.ticks || [];
  const n = ticks.length;
  if (n > 1) {
    const step = (lx2 - lx1 - 24) / (n - 1);
    const startX = lx1 + 10;
    const posOf = (idx) => startX + idx * step;
    for (let i = 0; i < n; i++) {
      const t = typeof ticks[i] === "object" ? ticks[i] : { label: String(ticks[i]) };
      const tx = posOf(i);
      const isHi = Boolean(t.highlight);
      page.drawLine({ start: { x: tx, y: lineY - (isHi ? 6 : 4) }, end: { x: tx, y: lineY + (isHi ? 6 : 4) }, thickness: isHi ? 1.2 : 0.8, color: isHi ? COLORS.red : COLORS.lineBlack });
      if (isHi) page.drawCircle({ x: tx, y: lineY, size: 3.0, color: COLORS.red });
      drawCenteredText(page, t.label, tx, lineY - 14, 6.8, isHi ? fonts.fontBold : fonts.fontRegular, isHi ? COLORS.red : COLORS.black);
      if (t.topLabel) drawCenteredText(page, t.topLabel, tx, lineY + 13, 6.3, fonts.fontBold, isHi ? COLORS.red : COLORS.muted);
    }
    for (const jmp of b.jumps || []) {
      const xA = posOf(jmp.from);
      const xB = posOf(jmp.to);
      const midX = (xA + xB) / 2;
      const archH = Math.min(28, 13 + Math.abs(xB - xA) * 0.08);
      const col = jmp.highlight ? COLORS.red : COLORS.lineBlack;
      const d = `M ${xA.toFixed(1)} ${(PAGE_H - (lineY + 5)).toFixed(1)} Q ${midX.toFixed(1)} ${(PAGE_H - (lineY + 5 + archH)).toFixed(1)} ${xB.toFixed(1)} ${(PAGE_H - (lineY + 5)).toFixed(1)}`;
      page.drawSvgPath(d, { x: 0, y: PAGE_H, borderColor: col, borderWidth: 0.9 });
      if (jmp.label) drawCenteredText(page, jmp.label, midX, lineY + archH * 0.68 + 8, 6.4, fonts.fontBold, col);
    }
  }
  return f.totalH;
}

function drawCompassDiagram(page, fonts, b, x, topY, w) {
  const bodyH = b.height || 140;
  const f = drawDiagramFrame(page, fonts, b.title, b.note, x, topY, w, bodyH);
  const cx = b.path?.length ? x + w * 0.25 : x + w * 0.5;
  const cy = f.bodyBot + bodyH * 0.5;
  const r = Math.min(44, bodyH * 0.34);

  // Rose circle
  page.drawCircle({ x: cx, y: cy, size: r, borderColor: COLORS.borderGrey, borderWidth: 0.7, color: COLORS.cardBg });
  const dirs = [
    ["N", 0, 1, true], ["NE", 0.707, 0.707, false], ["E", 1, 0, false], ["SE", 0.707, -0.707, false],
    ["S", 0, -1, false], ["SW", -0.707, -0.707, false], ["W", -1, 0, false], ["NW", -0.707, 0.707, false],
  ];
  for (const [label, dx, dy, isN] of dirs) {
    const rad = label.length === 1 ? r : r * 0.78;
    if (label.length === 1) {
      drawArrow(page, cx, cy, cx + dx * rad, cy + dy * rad, isN ? COLORS.red : COLORS.lineBlack, isN ? 1.2 : 0.85, 4.2);
    } else {
      drawDashedLine(page, cx, cy, cx + dx * rad, cy + dy * rad, 0.6, COLORS.muted, 2, 2);
    }
    drawCenteredText(page, label, cx + dx * (r + 11), cy + dy * (r + 11), label.length === 1 ? 7.2 : 6.1, label.length === 1 ? fonts.fontBold : fonts.fontRegular, isN ? COLORS.red : COLORS.black);
  }
  page.drawCircle({ x: cx, y: cy, size: 2.3, color: COLORS.red });

  // Optional traced path on right side
  if (b.path?.length >= 2) {
    const xs = b.path.map((p) => p.x);
    const ys = b.path.map((p) => p.y);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    const spanX = Math.max(1, maxX - minX);
    const spanY = Math.max(1, maxY - minY);
    const areaX = x + w * 0.50;
    const areaW = w * 0.44;
    const areaH = bodyH - 36;
    const scale = Math.min(areaW / spanX, areaH / spanY);
    const offX = areaX + (areaW - spanX * scale) / 2;
    const offY = f.bodyBot + (bodyH - spanY * scale) / 2;
    const mapPt = (p) => ({ x: offX + (p.x - minX) * scale, y: offY + (p.y - minY) * scale });

    for (let i = 0; i < b.path.length - 1; i++) {
      const p1 = mapPt(b.path[i]);
      const p2 = mapPt(b.path[i + 1]);
      drawArrow(page, p1.x, p1.y, p2.x, p2.y, COLORS.lineBlack, 1.0, 4.2);
      if (b.path[i + 1].edgeLabel) {
        const mx = (p1.x + p2.x) / 2;
        const my = (p1.y + p2.y) / 2;
        drawCenteredText(page, b.path[i + 1].edgeLabel, mx + (Math.abs(p1.x - p2.x) < 1 ? 12 : 0), my + (Math.abs(p1.y - p2.y) < 1 ? 8 : 0), 6.2, fonts.fontBold, COLORS.red);
      }
    }
    const pStart = mapPt(b.path[0]);
    const pEnd = mapPt(b.path[b.path.length - 1]);
    if (b.showDirect) {
      drawDashedLine(page, pStart.x, pStart.y, pEnd.x, pEnd.y, 1.0, COLORS.red, 3, 2);
      if (b.directLabel) {
        drawCenteredText(page, b.directLabel, (pStart.x + pEnd.x) / 2 - 12, (pStart.y + pEnd.y) / 2 + 7, 6.4, fonts.fontBold, COLORS.red);
      }
    }
    for (let i = 0; i < b.path.length; i++) {
      const pt = mapPt(b.path[i]);
      const isEnd = i === 0 || i === b.path.length - 1;
      page.drawCircle({ x: pt.x, y: pt.y, size: isEnd ? 3.2 : 2.1, color: isEnd ? COLORS.red : COLORS.black });
      if (b.path[i].label) {
        drawCenteredText(page, b.path[i].label, pt.x, pt.y + (i === 0 ? -10 : 10), 6.3, fonts.fontBold, isEnd ? COLORS.red : COLORS.black);
      }
    }
  }
  return f.totalH;
}

function drawClockDiagram(page, fonts, b, x, topY, w) {
  const clocks = b.clocks || [{ hour: b.hour ?? 3, minute: b.minute ?? 0, label: b.label || "" }];
  const bodyH = b.height || 134;
  const f = drawDiagramFrame(page, fonts, b.title, b.note, x, topY, w, bodyH);
  const slotW = w / clocks.length;

  clocks.forEach((ck, idx) => {
    const cx = x + slotW * idx + slotW / 2;
    const cy = f.bodyBot + bodyH * 0.54;
    const r = Math.min(44, slotW * 0.34, bodyH * 0.36);

    page.drawCircle({ x: cx, y: cy, size: r, color: COLORS.white, borderColor: COLORS.lineBlack, borderWidth: 1.25 });
    for (let h = 1; h <= 12; h++) {
      const ang = (Math.PI / 2) - (h * Math.PI) / 6;
      const x1 = cx + Math.cos(ang) * (r - 4);
      const y1 = cy + Math.sin(ang) * (r - 4);
      const x2 = cx + Math.cos(ang) * r;
      const y2 = cy + Math.sin(ang) * r;
      page.drawLine({ start: { x: x1, y: y1 }, end: { x: x2, y: y2 }, thickness: h % 3 === 0 ? 1.1 : 0.55, color: COLORS.lineBlack });
      if (h % 3 === 0 || clocks.length === 1) {
        drawCenteredText(page, String(h), cx + Math.cos(ang) * (r - 10.5), cy + Math.sin(ang) * (r - 10.5), h % 3 === 0 ? 6.8 : 5.6, h % 3 === 0 ? fonts.fontBold : fonts.fontRegular, COLORS.black);
      }
    }
    const hAngleDeg = ((ck.hour % 12) + ck.minute / 60) * 30;
    const mAngleDeg = ck.minute * 6;
    const hRad = (90 - hAngleDeg) * (Math.PI / 180);
    const mRad = (90 - mAngleDeg) * (Math.PI / 180);

    // Optional angle wedge arc
    const diff = Math.abs(hAngleDeg - mAngleDeg);
    const angle = Math.min(diff, 360 - diff);
    if (ck.showArc !== false) {
      const startDeg = ((ck.hour % 12) + ck.minute / 60) * 30;
      const dRaw = (mAngleDeg - startDeg + 360) % 360;
      const ccwFrom = dRaw <= 180 ? startDeg : mAngleDeg;
      const sweep = Math.min(dRaw, 360 - dRaw);
      const arcR = r * 0.36;
      const pts = [];
      const steps = Math.max(8, Math.round(sweep / 8));
      for (let s = 0; s <= steps; s++) {
        const a = (90 - (ccwFrom + (sweep * s) / steps)) * (Math.PI / 180);
        pts.push(`${(cx + Math.cos(a) * arcR).toFixed(1)} ${(PAGE_H - (cy + Math.sin(a) * arcR)).toFixed(1)}`);
      }
      if (pts.length >= 2) {
        page.drawSvgPath(`M ${pts.join(" L ")}`, { x: 0, y: PAGE_H, borderColor: COLORS.red, borderWidth: 1.0 });
      }
    }

    // Hour hand (shorter, thicker) & Minute hand (longer, red)
    page.drawLine({ start: { x: cx, y: cy }, end: { x: cx + Math.cos(hRad) * r * 0.54, y: cy + Math.sin(hRad) * r * 0.54 }, thickness: 2.0, color: COLORS.black });
    page.drawLine({ start: { x: cx, y: cy }, end: { x: cx + Math.cos(mRad) * r * 0.78, y: cy + Math.sin(mRad) * r * 0.78 }, thickness: 1.3, color: COLORS.red });
    page.drawCircle({ x: cx, y: cy, size: 2.4, color: COLORS.black });

    const lbl = ck.label || `${String(ck.hour).padStart(2, "0")}:${String(ck.minute).padStart(2, "0")} (${Number.isInteger(angle) ? angle : angle.toFixed(1)}\u00B0)`;
    drawCenteredText(page, lbl, cx, f.bodyBot + 11, 6.8, fonts.fontBold, COLORS.black);
  });
  return f.totalH;
}

function drawLinearSeatDiagram(page, fonts, b, x, topY, w) {
  const bodyH = b.height || 88;
  const f = drawDiagramFrame(page, fonts, b.title, b.note, x, topY, w, bodyH);
  const rows = b.rows || [{ label: b.rowLabel || "", seats: b.seats || [], facing: b.facing || "up" }];
  const rowStep = (bodyH - 16) / rows.length;

  rows.forEach((row, rIdx) => {
    const seats = row.seats || [];
    const n = seats.length;
    if (!n) return;
    const labelW = row.label ? 52 : 0;
    const usableW = w - 34 - labelW;
    const gap = Math.min(8, usableW * 0.03);
    const boxW = Math.min(68, (usableW - gap * (n - 1)) / n);
    const totalRowW = n * boxW + (n - 1) * gap;
    const startX = x + labelW + (w - labelW - totalRowW) / 2;
    const midY = f.bodyTop - 10 - rowStep * rIdx - rowStep / 2;
    const boxH = Math.min(34, rowStep * 0.56);

    if (row.label) {
      page.drawText(sanitizeMath(row.label), { x: x + 10, y: midY - 2.5, size: 7.0, font: fonts.fontBold, color: COLORS.red });
    }
    seats.forEach((st, i) => {
      const sObj = typeof st === "object" ? st : { name: String(st) };
      const sx = startX + i * (boxW + gap);
      const hi = Boolean(sObj.highlight);
      page.drawRectangle({
        x: sx,
        y: midY - boxH / 2,
        width: boxW,
        height: boxH,
        color: hi ? COLORS.tintRed : COLORS.white,
        borderColor: hi ? COLORS.red : COLORS.lineBlack,
        borderWidth: hi ? 1.1 : 0.8,
      });
      drawCenteredText(page, String(sObj.pos ?? i + 1), sx + boxW / 2, midY - boxH / 2 - 7.5, 6.0, fonts.fontRegular, COLORS.muted);
      drawCenteredText(page, sObj.name, sx + boxW / 2, midY + (sObj.sub ? 3 : 0), 7.4, fonts.fontBold, hi ? COLORS.red : COLORS.black);
      if (sObj.sub) drawCenteredText(page, sObj.sub, sx + boxW / 2, midY - 6.5, 5.8, fonts.fontRegular, COLORS.muted);
      const dir = sObj.facing || row.facing;
      if (dir === "up" || dir === "down") {
        const ay1 = dir === "up" ? midY + boxH / 2 + 2 : midY + boxH / 2 + 12;
        const ay2 = dir === "up" ? midY + boxH / 2 + 12 : midY + boxH / 2 + 2;
        drawArrow(page, sx + boxW / 2, ay1, sx + boxW / 2, ay2, hi ? COLORS.red : COLORS.lineBlack, 0.8, 3.2);
      }
    });
  });
  return f.totalH;
}

function drawCircularSeatDiagram(page, fonts, b, x, topY, w) {
  const bodyH = b.height || 160;
  const f = drawDiagramFrame(page, fonts, b.title, b.note, x, topY, w, bodyH);
  const cx = x + w / 2;
  const cy = f.bodyBot + bodyH * 0.5;
  const tableR = Math.min(46, bodyH * 0.29);
  const seatR = tableR + 22;

  page.drawCircle({ x: cx, y: cy, size: tableR, color: COLORS.cardBg, borderColor: COLORS.lineBlack, borderWidth: 1.0 });
  if (b.centerLabel) drawCenteredText(page, b.centerLabel, cx, cy, 6.8, fonts.fontBold, COLORS.muted);

  const seats = b.seats || [];
  const n = seats.length;
  for (let i = 0; i < n; i++) {
    const sObj = typeof seats[i] === "object" ? seats[i] : { name: String(seats[i]) };
    const ang = Math.PI / 2 - (i * 2 * Math.PI) / n;
    const sx = cx + Math.cos(ang) * seatR;
    const sy = cy + Math.sin(ang) * seatR;
    const hi = Boolean(sObj.highlight);

    page.drawCircle({ x: sx, y: sy, size: 12.5, color: hi ? COLORS.tintRed : COLORS.white, borderColor: hi ? COLORS.red : COLORS.lineBlack, borderWidth: hi ? 1.1 : 0.85 });
    drawCenteredText(page, sObj.name, sx, sy, 6.9, fonts.fontBold, hi ? COLORS.red : COLORS.black);

    const facing = sObj.facing || b.facing || "in";
    if (facing === "in" || facing === "out") {
      const r1 = facing === "in" ? tableR + 8 : tableR + 2;
      const r2 = facing === "in" ? tableR + 2 : tableR + 8;
      drawArrow(page, cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1, cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2, hi ? COLORS.red : COLORS.lineBlack, 0.75, 2.8);
    }
    if (sObj.sub) {
      drawCenteredText(page, sObj.sub, cx + Math.cos(ang) * (seatR + 21), cy + Math.sin(ang) * (seatR + 18), 5.8, fonts.fontRegular, COLORS.muted);
    }
  }
  return f.totalH;
}

function drawVennDiagram(page, fonts, b, x, topY, w) {
  const panels = b.panels || [b];
  const bodyH = b.height || 126;
  const f = drawDiagramFrame(page, fonts, b.title, b.note, x, topY, w, bodyH);
  const slotW = w / panels.length;

  panels.forEach((pn, idx) => {
    const cx = x + slotW * idx + slotW / 2;
    const cy = f.bodyBot + bodyH * 0.56;
    const r = Math.min(34, slotW * 0.22, bodyH * 0.31);
    const kind = pn.kind || "overlap"; // overlap | subset | disjoint | three
    const labels = pn.labels || ["A", "B", "C"];

    if (kind === "subset") {
      page.drawCircle({ x: cx, y: cy, size: r, color: COLORS.white, borderColor: COLORS.lineBlack, borderWidth: 1.0 });
      page.drawCircle({ x: cx, y: cy - r * 0.16, size: r * 0.54, color: COLORS.tintRed, borderColor: COLORS.red, borderWidth: 1.0 });
      drawCenteredText(page, labels[1] || "B", cx, cy + r * 0.62, 6.9, fonts.fontBold, COLORS.black);
      drawCenteredText(page, labels[0] || "A", cx, cy - r * 0.16, 6.9, fonts.fontBold, COLORS.red);
    } else if (kind === "disjoint") {
      page.drawCircle({ x: cx - r * 1.15, y: cy, size: r * 0.78, color: COLORS.white, borderColor: COLORS.lineBlack, borderWidth: 1.0 });
      page.drawCircle({ x: cx + r * 1.15, y: cy, size: r * 0.78, color: COLORS.white, borderColor: COLORS.red, borderWidth: 1.0 });
      drawCenteredText(page, labels[0] || "A", cx - r * 1.15, cy, 7.0, fonts.fontBold, COLORS.black);
      drawCenteredText(page, labels[1] || "B", cx + r * 1.15, cy, 7.0, fonts.fontBold, COLORS.red);
    } else if (kind === "three") {
      const off = r * 0.54;
      const c1 = { x: cx - off * 0.85, y: cy + off * 0.42 };
      const c2 = { x: cx + off * 0.85, y: cy + off * 0.42 };
      const c3 = { x: cx, y: cy - off * 0.72 };
      page.drawCircle({ x: c1.x, y: c1.y, size: r * 0.76, borderColor: COLORS.lineBlack, borderWidth: 0.95 });
      page.drawCircle({ x: c2.x, y: c2.y, size: r * 0.76, borderColor: COLORS.lineBlack, borderWidth: 0.95 });
      page.drawCircle({ x: c3.x, y: c3.y, size: r * 0.76, borderColor: COLORS.red, borderWidth: 0.95 });
      drawCenteredText(page, labels[0] || "A", c1.x - r * 0.34, c1.y + r * 0.25, 6.4, fonts.fontBold, COLORS.black);
      drawCenteredText(page, labels[1] || "B", c2.x + r * 0.34, c2.y + r * 0.25, 6.4, fonts.fontBold, COLORS.black);
      drawCenteredText(page, labels[2] || "C", c3.x, c3.y - r * 0.42, 6.4, fonts.fontBold, COLORS.red);
      if (pn.values) {
        pn.values.forEach((v) => drawCenteredText(page, String(v.text), cx + v.dx * r, cy + v.dy * r, 6.0, fonts.fontBold, v.red ? COLORS.red : COLORS.black));
      }
    } else {
      page.drawCircle({ x: cx - r * 0.55, y: cy, size: r * 0.88, borderColor: COLORS.lineBlack, borderWidth: 1.0 });
      page.drawCircle({ x: cx + r * 0.55, y: cy, size: r * 0.88, borderColor: COLORS.red, borderWidth: 1.0 });
      drawCenteredText(page, labels[0] || "A", cx - r * 0.85, cy, 6.8, fonts.fontBold, COLORS.black);
      drawCenteredText(page, labels[1] || "B", cx + r * 0.85, cy, 6.8, fonts.fontBold, COLORS.red);
      if (pn.mid) drawCenteredText(page, pn.mid, cx, cy, 6.1, fonts.fontBold, COLORS.red);
    }
    if (pn.caption) drawCenteredText(page, pn.caption, cx, f.bodyBot + 11, 6.5, fonts.fontBold, COLORS.muted);
  });
  return f.totalH;
}

function drawBloodTreeDiagram(page, fonts, b, x, topY, w) {
  const bodyH = b.height || 138;
  const f = drawDiagramFrame(page, fonts, b.title, b.note, x, topY, w, bodyH);
  const map = {};
  const nodes = b.nodes || [];
  const bw = b.nodeW || 72;
  const bh = 24;
  for (const n of nodes) {
    const nx = x + (n.x / 1000) * w;
    const ny = f.bodyTop - (n.y / 1000) * bodyH;
    map[n.id] = { x: nx - bw / 2, y: ny - bh / 2, w: bw, h: bh, cx: nx, cy: ny };
  }
  for (const e of b.edges || []) {
    const a = map[e.from];
    const c = map[e.to];
    if (!a || !c) continue;
    const col = e.highlight ? COLORS.red : COLORS.lineBlack;
    if (e.kind === "spouse") {
      page.drawLine({ start: { x: a.x + a.w, y: a.cy + 1.8 }, end: { x: c.x, y: c.cy + 1.8 }, thickness: 0.9, color: col });
      page.drawLine({ start: { x: a.x + a.w, y: a.cy - 1.8 }, end: { x: c.x, y: c.cy - 1.8 }, thickness: 0.9, color: col });
    } else if (e.kind === "sibling") {
      drawDashedLine(page, a.x + a.w, a.cy, c.x, c.cy, 0.9, col, 3, 2);
    } else {
      const midY = (a.y + c.y + c.h) / 2;
      page.drawLine({ start: { x: a.cx, y: a.y }, end: { x: a.cx, y: midY }, thickness: 0.85, color: col });
      page.drawLine({ start: { x: a.cx, y: midY }, end: { x: c.cx, y: midY }, thickness: 0.85, color: col });
      drawArrow(page, c.cx, midY, c.cx, c.y + c.h, col, 0.85, 3.6);
    }
    if (e.label) drawCenteredText(page, e.label, (a.cx + c.cx) / 2, (a.cy + c.cy) / 2 + 6, 5.8, fonts.fontBold, col);
  }
  for (const n of nodes) {
    const r = map[n.id];
    const hi = Boolean(n.highlight);
    if (n.gender === "F") {
      page.drawRectangle({ x: r.x, y: r.y, width: r.w, height: r.h, color: hi ? COLORS.tintRed : COLORS.white, borderColor: hi ? COLORS.red : COLORS.lineBlack, borderWidth: hi ? 1.1 : 0.85 });
    } else {
      page.drawRectangle({ x: r.x, y: r.y, width: r.w, height: r.h, color: hi ? COLORS.tintRed : COLORS.cardBg, borderColor: hi ? COLORS.red : COLORS.lineBlack, borderWidth: hi ? 1.1 : 0.85 });
    }
    const tag = n.gender === "M" ? " (+)" : n.gender === "F" ? " (-)" : "";
    drawCenteredText(page, n.label + tag, r.cx, r.cy + (n.sub ? 3 : 0), 6.9, fonts.fontBold, hi ? COLORS.red : COLORS.black);
    if (n.sub) drawCenteredText(page, n.sub, r.cx, r.cy - 6, 5.6, fonts.fontRegular, COLORS.muted);
  }
  return f.totalH;
}

function drawDicePips(page, cx, cy, s, val, col = COLORS.black) {
  const o = s * 0.25;
  const map = {
    1: [[0, 0]],
    2: [[-o, o], [o, -o]],
    3: [[-o, o], [0, 0], [o, -o]],
    4: [[-o, o], [o, o], [-o, -o], [o, -o]],
    5: [[-o, o], [o, o], [0, 0], [-o, -o], [o, -o]],
    6: [[-o, o], [o, o], [-o, 0], [o, 0], [-o, -o], [o, -o]],
  };
  for (const [dx, dy] of map[val] || []) {
    page.drawCircle({ x: cx + dx, y: cy + dy, size: Math.max(1.8, s * 0.08), color: col });
  }
}

function drawDiceDiagram(page, fonts, b, x, topY, w) {
  const bodyH = b.height || 118;
  const f = drawDiagramFrame(page, fonts, b.title, b.note, x, topY, w, bodyH);
  const items = b.dice || [];
  const hasNet = Boolean(b.net);
  const leftW = hasNet ? w * 0.56 : w;
  const slotW = leftW / Math.max(1, items.length);

  items.forEach((d, idx) => {
    const cx = x + slotW * idx + slotW / 2;
    const cy = f.bodyBot + bodyH * 0.48;
    const s = Math.min(34, slotW * 0.36, bodyH * 0.34);
    const dx = s * 0.55;
    const dy = s * 0.34;
    // Front face
    const fx = cx - s / 2 - dx * 0.25;
    const fy = cy - s / 2 - dy * 0.25;
    page.drawRectangle({ x: fx, y: fy, width: s, height: s, color: COLORS.white, borderColor: COLORS.lineBlack, borderWidth: 1.0 });
    // Top face polygon
    const topPath = `M ${fx} ${PAGE_H - (fy + s)} L ${fx + dx} ${PAGE_H - (fy + s + dy)} L ${fx + s + dx} ${PAGE_H - (fy + s + dy)} L ${fx + s} ${PAGE_H - (fy + s)} Z`;
    page.drawSvgPath(topPath, { x: 0, y: PAGE_H, color: COLORS.cardBg, borderColor: COLORS.lineBlack, borderWidth: 0.9 });
    // Right face polygon
    const rightPath = `M ${fx + s} ${PAGE_H - (fy + s)} L ${fx + s + dx} ${PAGE_H - (fy + s + dy)} L ${fx + s + dx} ${PAGE_H - (fy + dy)} L ${fx + s} ${PAGE_H - fy} Z`;
    page.drawSvgPath(rightPath, { x: 0, y: PAGE_H, color: COLORS.tintRed, borderColor: COLORS.lineBlack, borderWidth: 0.9 });

    if (typeof d.front === "number") drawDicePips(page, fx + s / 2, fy + s / 2, s, d.front, COLORS.black);
    else drawCenteredText(page, String(d.front), fx + s / 2, fy + s / 2, 10, fonts.fontBold, COLORS.black);
    drawCenteredText(page, String(d.top), fx + s / 2 + dx / 2, fy + s + dy / 2, 8.2, fonts.fontBold, COLORS.red);
    drawCenteredText(page, String(d.right), fx + s + dx / 2, fy + s / 2 + dy / 2, 8.2, fonts.fontBold, COLORS.black);
    if (d.label) drawCenteredText(page, d.label, cx, f.bodyBot + 10, 6.5, fonts.fontBold, COLORS.muted);
  });

  if (hasNet) {
    const cs = Math.min(22, (bodyH - 22) / 4);
    const nx = x + leftW + (w - leftW - cs * 3) / 2;
    const ny = f.bodyTop - 10;
    const cells = [
      [1, 0, b.net.top, false], [0, 1, b.net.left, false], [1, 1, b.net.front, true],
      [2, 1, b.net.right, false], [1, 2, b.net.bottom, false], [1, 3, b.net.back, true],
    ];
    for (const [col, row, val, hi] of cells) {
      const cx = nx + col * cs;
      const cy = ny - (row + 1) * cs;
      page.drawRectangle({ x: cx, y: cy, width: cs, height: cs, color: hi ? COLORS.tintRed : COLORS.white, borderColor: hi ? COLORS.red : COLORS.lineBlack, borderWidth: 0.85 });
      drawCenteredText(page, String(val), cx + cs / 2, cy + cs / 2, 7.6, fonts.fontBold, hi ? COLORS.red : COLORS.black);
    }
    drawCenteredText(page, "Unfolded Net", nx + cs * 1.5, f.bodyBot + 9, 6.3, fonts.fontBold, COLORS.muted);
  }
  return f.totalH;
}

function drawChartDiagram(page, fonts, b, x, topY, w) {
  const bodyH = b.height || 132;
  const f = drawDiagramFrame(page, fonts, b.title, b.note, x, topY, w, bodyH);
  const kind = b.chartType || "bar"; // bar | line | pie

  if (kind === "pie") {
    const segs = b.segments || [];
    const total = segs.reduce((s, a) => s + a.value, 0) || 1;
    const cx = x + w * 0.30;
    const cy = f.bodyBot + bodyH * 0.5;
    const r = Math.min(44, bodyH * 0.38);
    let angDeg = 90;
    const fills = [COLORS.red, COLORS.lineBlack, COLORS.hatchGrey, COLORS.cardBg, COLORS.tintRed, COLORS.muted];
    segs.forEach((seg, idx) => {
      const sweep = (seg.value / total) * 360;
      const steps = Math.max(8, Math.round(sweep / 5));
      const pts = [`${cx.toFixed(1)} ${(PAGE_H - cy).toFixed(1)}`];
      for (let s = 0; s <= steps; s++) {
        const a = (angDeg - (sweep * s) / steps) * (Math.PI / 180);
        pts.push(`${(cx + Math.cos(a) * r).toFixed(1)} ${(PAGE_H - (cy + Math.sin(a) * r)).toFixed(1)}`);
      }
      page.drawSvgPath(`M ${pts.join(" L ")} Z`, { x: 0, y: PAGE_H, color: fills[idx % fills.length], borderColor: COLORS.white, borderWidth: 0.9 });
      angDeg -= sweep;
    });
    // Legend on right
    let ly = f.bodyTop - 16;
    const lx = x + w * 0.54;
    segs.forEach((seg, idx) => {
      const pct = ((seg.value / total) * 100).toFixed(1);
      page.drawRectangle({ x: lx, y: ly - 6, width: 9, height: 9, color: fills[idx % fills.length], borderColor: COLORS.lineBlack, borderWidth: 0.45 });
      page.drawText(sanitizeMath(`${seg.label}: ${seg.value} (${pct}%)`), { x: lx + 14, y: ly - 4.5, size: 7.0, font: fonts.fontRegular, color: COLORS.black });
      ly -= 15.5;
    });
    return f.totalH;
  }

  // Bar / Line chart
  const cats = b.labels || [];
  const series = b.series || [{ name: "Value", values: b.values || [] }];
  const allVals = series.flatMap((s) => s.values);
  const maxVal = b.maxVal || Math.ceil((Math.max(...allVals, 1) * 1.15) / 10) * 10;
  const padL = 38, padR = 16, padT = 16, padB = 24;
  const plotX = x + padL;
  const plotY = f.bodyBot + padB;
  const plotW = w - padL - padR;
  const plotH = bodyH - padT - padB;

  for (let g = 0; g <= 4; g++) {
    const gy = plotY + (plotH * g) / 4;
    page.drawLine({ start: { x: plotX, y: gy }, end: { x: plotX + plotW, y: gy }, thickness: g === 0 ? 0.9 : 0.4, color: g === 0 ? COLORS.lineBlack : COLORS.borderGrey });
    page.drawText(String(Math.round((maxVal * g) / 4)), { x: x + 8, y: gy - 2.3, size: 6.2, font: fonts.fontRegular, color: COLORS.muted });
  }
  page.drawLine({ start: { x: plotX, y: plotY }, end: { x: plotX, y: plotY + plotH }, thickness: 0.9, color: COLORS.lineBlack });

  const slotW = plotW / Math.max(1, cats.length);
  if (kind === "line") {
    series.forEach((ser, sIdx) => {
      const col = sIdx === 0 ? COLORS.red : COLORS.lineBlack;
      const pts = ser.values.map((v, i) => ({ px: plotX + slotW * i + slotW / 2, py: plotY + (v / maxVal) * plotH, v }));
      for (let i = 0; i < pts.length - 1; i++) {
        page.drawLine({ start: { x: pts[i].px, y: pts[i].py }, end: { x: pts[i + 1].px, y: pts[i + 1].py }, thickness: 1.35, color: col });
      }
      pts.forEach((pt) => {
        page.drawCircle({ x: pt.px, y: pt.py, size: 2.5, color: col });
        drawCenteredText(page, String(pt.v), pt.px, pt.py + 8, 6.0, fonts.fontBold, col);
      });
    });
  } else {
    const barW = Math.min(28, (slotW * 0.68) / series.length);
    cats.forEach((cat, i) => {
      const groupW = barW * series.length + 2 * (series.length - 1);
      const gx = plotX + slotW * i + (slotW - groupW) / 2;
      series.forEach((ser, sIdx) => {
        const v = ser.values[i] ?? 0;
        const bh = (v / maxVal) * plotH;
        const col = sIdx === 0 ? COLORS.lineBlack : sIdx === 1 ? COLORS.red : COLORS.hatchGrey;
        page.drawRectangle({ x: gx + sIdx * (barW + 2), y: plotY, width: barW, height: bh, color: col, borderColor: COLORS.lineBlack, borderWidth: 0.4 });
        drawCenteredText(page, String(v), gx + sIdx * (barW + 2) + barW / 2, plotY + bh + 6.5, 5.7, fonts.fontBold, COLORS.black);
      });
    });
  }
  cats.forEach((cat, i) => drawCenteredText(page, String(cat), plotX + slotW * i + slotW / 2, plotY - 10, 6.3, fonts.fontRegular, COLORS.black));
  if (series.length > 1) {
    let lx = plotX + 4;
    series.forEach((ser, sIdx) => {
      const col = kind === "line" ? (sIdx === 0 ? COLORS.red : COLORS.lineBlack) : (sIdx === 0 ? COLORS.lineBlack : COLORS.red);
      page.drawRectangle({ x: lx, y: f.bodyTop - 11, width: 7, height: 7, color: col });
      const nw = fonts.fontBold.widthOfTextAtSize(sanitizeMath(ser.name), 6.1);
      page.drawText(sanitizeMath(ser.name), { x: lx + 10, y: f.bodyTop - 9.8, size: 6.1, font: fonts.fontBold, color: COLORS.black });
      lx += nw + 22;
    });
  }
  return f.totalH;
}

function drawGeometryDiagram(page, fonts, b, x, topY, w) {
  const shapes = b.shapes || [];
  const bodyH = b.height || 122;
  const f = drawDiagramFrame(page, fonts, b.title, b.note, x, topY, w, bodyH);
  const slotW = w / Math.max(1, shapes.length);

  shapes.forEach((sh, idx) => {
    const cx = x + slotW * idx + slotW / 2;
    const cy = f.bodyBot + bodyH * 0.54;
    const r = Math.min(36, slotW * 0.28, bodyH * 0.32);

    if (sh.kind === "triangle" || sh.kind === "rightTriangle") {
      const d = sh.kind === "rightTriangle"
        ? `M ${(cx - r).toFixed(1)} ${(PAGE_H - (cy - r * 0.72)).toFixed(1)} L ${(cx + r).toFixed(1)} ${(PAGE_H - (cy - r * 0.72)).toFixed(1)} L ${(cx - r).toFixed(1)} ${(PAGE_H - (cy + r * 0.85)).toFixed(1)} Z`
        : `M ${(cx - r).toFixed(1)} ${(PAGE_H - (cy - r * 0.7)).toFixed(1)} L ${(cx + r).toFixed(1)} ${(PAGE_H - (cy - r * 0.7)).toFixed(1)} L ${cx.toFixed(1)} ${(PAGE_H - (cy + r * 0.85)).toFixed(1)} Z`;
      page.drawSvgPath(d, { x: 0, y: PAGE_H, color: COLORS.cardBg, borderColor: COLORS.lineBlack, borderWidth: 1.05 });
      if (sh.kind === "rightTriangle") {
        page.drawRectangle({ x: cx - r, y: cy - r * 0.72, width: 7, height: 7, borderColor: COLORS.red, borderWidth: 0.9 });
      }
      if (sh.labels?.bottom) drawCenteredText(page, sh.labels.bottom, cx, cy - r * 0.72 - 9, 6.2, fonts.fontBold, COLORS.black);
      if (sh.labels?.left) drawCenteredText(page, sh.labels.left, cx - r - 14, cy, 6.2, fonts.fontBold, COLORS.black);
      if (sh.labels?.right) drawCenteredText(page, sh.labels.right, cx + r * 0.5 + 14, cy + 8, 6.2, fonts.fontBold, COLORS.red);
      if (sh.labels?.top) drawCenteredText(page, sh.labels.top, cx, cy + r * 0.85 + 8, 6.2, fonts.fontBold, COLORS.red);
    } else if (sh.kind === "circle") {
      page.drawCircle({ x: cx, y: cy, size: r * 0.86, color: COLORS.cardBg, borderColor: COLORS.lineBlack, borderWidth: 1.05 });
      page.drawLine({ start: { x: cx, y: cy }, end: { x: cx + r * 0.86, y: cy }, thickness: 1.0, color: COLORS.red });
      page.drawCircle({ x: cx, y: cy, size: 2.0, color: COLORS.red });
      drawCenteredText(page, sh.labels?.r || "r", cx + r * 0.43, cy + 7, 6.3, fonts.fontBold, COLORS.red);
    } else if (sh.kind === "rect") {
      const rw = r * 1.65, rh = r * 1.05;
      page.drawRectangle({ x: cx - rw / 2, y: cy - rh / 2, width: rw, height: rh, color: COLORS.cardBg, borderColor: COLORS.lineBlack, borderWidth: 1.05 });
      drawDashedLine(page, cx - rw / 2, cy - rh / 2, cx + rw / 2, cy + rh / 2, 0.8, COLORS.red, 3, 2);
      if (sh.labels?.bottom) drawCenteredText(page, sh.labels.bottom, cx, cy - rh / 2 - 9, 6.2, fonts.fontBold, COLORS.black);
      if (sh.labels?.left) drawCenteredText(page, sh.labels.left, cx - rw / 2 - 11, cy, 6.2, fonts.fontBold, COLORS.black);
      if (sh.labels?.diag) drawCenteredText(page, sh.labels.diag, cx, cy + 6, 6.1, fonts.fontBold, COLORS.red);
    } else if (sh.kind === "cylinder") {
      const cw = r * 1.05, ch = r * 1.4, cap = 7;
      page.drawRectangle({ x: cx - cw / 2, y: cy - ch / 2 + cap / 2, width: cw, height: ch - cap, color: COLORS.cardBg, borderColor: COLORS.lineBlack, borderWidth: 0.95 });
      page.drawEllipse({ x: cx, y: cy - ch / 2 + cap / 2, xScale: cw / 2, yScale: cap / 2, color: COLORS.cardBg, borderColor: COLORS.lineBlack, borderWidth: 0.95 });
      page.drawRectangle({ x: cx - cw / 2 + 1.2, y: cy - ch / 2 + cap / 2, width: cw - 2.4, height: cap * 0.65, color: COLORS.cardBg });
      page.drawEllipse({ x: cx, y: cy + ch / 2 - cap / 2, xScale: cw / 2, yScale: cap / 2, color: COLORS.white, borderColor: COLORS.red, borderWidth: 0.95 });
      page.drawLine({ start: { x: cx, y: cy + ch / 2 - cap / 2 }, end: { x: cx + cw / 2, y: cy + ch / 2 - cap / 2 }, thickness: 0.85, color: COLORS.red });
      drawCenteredText(page, sh.labels?.r || "r", cx + cw * 0.24, cy + ch / 2 + 6, 6.0, fonts.fontBold, COLORS.red);
      drawCenteredText(page, sh.labels?.h || "h", cx + cw / 2 + 9, cy, 6.2, fonts.fontBold, COLORS.black);
    } else if (sh.kind === "cone") {
      const cw = r * 1.2, ch = r * 1.45, cap = 7;
      page.drawEllipse({ x: cx, y: cy - ch / 2 + cap, xScale: cw / 2, yScale: cap / 2, color: COLORS.cardBg, borderColor: COLORS.lineBlack, borderWidth: 0.95 });
      const d = `M ${(cx - cw / 2).toFixed(1)} ${(PAGE_H - (cy - ch / 2 + cap)).toFixed(1)} L ${cx.toFixed(1)} ${(PAGE_H - (cy + ch / 2)).toFixed(1)} L ${(cx + cw / 2).toFixed(1)} ${(PAGE_H - (cy - ch / 2 + cap)).toFixed(1)}`;
      page.drawSvgPath(d, { x: 0, y: PAGE_H, borderColor: COLORS.lineBlack, borderWidth: 1.0 });
      drawDashedLine(page, cx, cy + ch / 2, cx, cy - ch / 2 + cap, 0.8, COLORS.red, 2.5, 2);
      drawCenteredText(page, sh.labels?.h || "h", cx - 7, cy, 6.1, fonts.fontBold, COLORS.red);
      drawCenteredText(page, sh.labels?.l || "l", cx + cw * 0.36, cy + 5, 6.1, fonts.fontBold, COLORS.black);
    }
    if (sh.caption) drawCenteredText(page, sh.caption, cx, f.bodyBot + 10, 6.4, fonts.fontBold, COLORS.muted);
  });
  return f.totalH;
}

function drawFlowDiagram(page, fonts, b, x, topY, w) {
  const steps = b.steps || [];
  const bodyH = b.height || 66;
  const f = drawDiagramFrame(page, fonts, b.title, b.note, x, topY, w, bodyH);
  const n = steps.length;
  if (!n) return f.totalH;
  const gap = 16;
  const boxW = Math.min(138, (w - 24 - gap * (n - 1)) / n);
  const totalW = n * boxW + (n - 1) * gap;
  const sx0 = x + (w - totalW) / 2;
  const bh = Math.min(38, bodyH - 18);
  const by = f.bodyBot + (bodyH - bh) / 2;

  steps.forEach((st, i) => {
    const sx = sx0 + i * (boxW + gap);
    const hi = Boolean(st.highlight);
    page.drawRectangle({ x: sx, y: by, width: boxW, height: bh, color: hi ? COLORS.tintRed : COLORS.cardBg, borderColor: hi ? COLORS.red : COLORS.lineBlack, borderWidth: hi ? 1.1 : 0.85 });
    if (st.tag) drawCenteredText(page, st.tag, sx + boxW / 2, by + bh - 8, 5.7, fonts.fontBold, COLORS.red);
    drawCenteredText(page, st.title, sx + boxW / 2, by + bh / 2 + (st.sub ? 2 : -1), 7.2, fonts.fontBold, hi ? COLORS.red : COLORS.black);
    if (st.sub) drawCenteredText(page, st.sub, sx + boxW / 2, by + 9, 6.0, fonts.fontRegular, COLORS.muted);
    if (i < n - 1) drawArrow(page, sx + boxW + 2, by + bh / 2, sx + boxW + gap - 2, by + bh / 2, COLORS.red, 1.0, 4.0);
  });
  return f.totalH;
}

function drawNonVerbalDiagram(page, fonts, b, x, topY, w) {
  const frames = b.frames || [];
  const bodyH = b.height || 86;
  const f = drawDiagramFrame(page, fonts, b.title, b.note, x, topY, w, bodyH);
  const n = frames.length;
  if (!n) return f.totalH;
  const boxS = Math.min(48, (w - 36 - (n - 1) * 18) / n, bodyH - 26);
  const totalW = n * boxS + (n - 1) * 18;
  const sx0 = x + (w - totalW) / 2;
  const by = f.bodyBot + (bodyH - boxS) / 2 + 4;

  frames.forEach((fr, i) => {
    const sx = sx0 + i * (boxS + 18);
    const cx = sx + boxS / 2;
    const cy = by + boxS / 2;
    page.drawRectangle({ x: sx, y: by, width: boxS, height: boxS, color: fr.highlight ? COLORS.tintRed : COLORS.white, borderColor: fr.highlight ? COLORS.red : COLORS.lineBlack, borderWidth: fr.highlight ? 1.1 : 0.85 });
    if (fr.kind === "arrow") {
      const ang = ((fr.deg || 0) * Math.PI) / 180;
      const r = boxS * 0.32;
      drawArrow(page, cx - Math.cos(ang) * r, cy - Math.sin(ang) * r, cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, fr.highlight ? COLORS.red : COLORS.lineBlack, 1.6, 5.2);
    } else if (fr.kind === "quadrant") {
      page.drawLine({ start: { x: cx, y: by }, end: { x: cx, y: by + boxS }, thickness: 0.6, color: COLORS.borderGrey });
      page.drawLine({ start: { x: sx, y: cy }, end: { x: sx + boxS, y: cy }, thickness: 0.6, color: COLORS.borderGrey });
      const q = fr.q ?? 0; // 0=TL, 1=TR, 2=BR, 3=BL
      const qx = q === 1 || q === 2 ? cx : sx;
      const qy = q === 0 || q === 1 ? cy : by;
      page.drawRectangle({ x: qx, y: qy, width: boxS / 2, height: boxS / 2, color: fr.highlight ? COLORS.red : COLORS.lineBlack });
    } else if (fr.kind === "dots") {
      const cnt = fr.count ?? i + 1;
      const r = boxS * 0.25;
      for (let k = 0; k < cnt; k++) {
        const a = Math.PI / 2 - (k * 2 * Math.PI) / Math.max(1, cnt);
        page.drawCircle({ x: cnt === 1 ? cx : cx + Math.cos(a) * r, y: cnt === 1 ? cy : cy + Math.sin(a) * r, size: 2.6, color: k % 2 === 1 ? COLORS.red : COLORS.black });
      }
    } else {
      drawCenteredText(page, fr.text || "?", cx, cy, 13, fonts.fontBold, fr.highlight ? COLORS.red : COLORS.black);
    }
    if (fr.label) drawCenteredText(page, fr.label, cx, by - 9, 6.2, fonts.fontBold, COLORS.muted);
    if (i < n - 1) drawArrow(page, sx + boxS + 3, cy, sx + boxS + 15, cy, COLORS.muted, 0.75, 3.0);
  });
  return f.totalH;
}

// ---------- Cover Page ----------

function drawAptitudeCoverPage(page, fonts, cfg, tocPageMap) {
  const { fontRegular, fontBold } = fonts;
  const frameX = 18, frameY = 18, frameW = PAGE_W - 36, frameH = PAGE_H - 36;
  page.drawRectangle({ x: frameX, y: frameY, width: frameW, height: frameH, color: COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 1.1 });
  page.drawRectangle({ x: frameX, y: frameY + frameH - 4, width: frameW, height: 4, color: COLORS.red });

  const leftX = frameX + 28, leftW = 330, divX = leftX + leftW + 24, rightX = divX + 24, rightW = frameX + frameW - rightX - 24;
  page.drawLine({ start: { x: divX, y: frameY + 24 }, end: { x: divX, y: frameY + frameH - 24 }, thickness: 0.85, color: COLORS.borderGrey });

  let ly = frameY + frameH - 48;
  page.drawText("BEE", { x: leftX, y: ly, size: 22, font: fontBold, color: COLORS.black });
  page.drawText("NEXT", { x: leftX + fontBold.widthOfTextAtSize("BEE", 22), y: ly, size: 22, font: fontBold, color: COLORS.red });
  page.drawLine({ start: { x: leftX, y: ly - 13 }, end: { x: leftX + leftW, y: ly - 13 }, thickness: 0.8, color: COLORS.borderGrey });

  ly -= 42;
  const cat = sanitizeMath(cfg.sectionLabel.toUpperCase());
  const catW = fontBold.widthOfTextAtSize(cat, 8.0) + 16;
  page.drawRectangle({ x: leftX, y: ly - 5, width: catW, height: 18, color: COLORS.cardBg, borderColor: COLORS.borderGrey, borderWidth: 0.75 });
  page.drawText(cat, { x: leftX + 8, y: ly + 1, size: 8.0, font: fontBold, color: COLORS.red });

  if (cfg.moduleTag) {
    const mt = sanitizeMath(cfg.moduleTag);
    const mw = fontBold.widthOfTextAtSize(mt, 8.0) + 14;
    if (leftX + catW + 8 + mw <= leftX + leftW) {
      page.drawRectangle({ x: leftX + catW + 8, y: ly - 5, width: mw, height: 18, color: COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 0.75 });
      page.drawText(mt, { x: leftX + catW + 15, y: ly + 1, size: 8.0, font: fontBold, color: COLORS.black });
    }
  }

  ly -= 38;
  for (const tl of wrapText(sanitizeMath(cfg.title), fontBold, 22, leftW)) {
    page.drawText(tl, { x: leftX, y: ly, size: 22, font: fontBold, color: COLORS.black });
    ly -= 26.5;
  }
  if (cfg.subtitle) {
    ly -= 4;
    for (const sl of wrapText(sanitizeMath(cfg.subtitle), fontRegular, 9.7, leftW)) {
      page.drawText(sl, { x: leftX, y: ly, size: 9.7, font: fontRegular, color: COLORS.darkText });
      ly -= 13.8;
    }
  }
  ly -= 9;
  page.drawRectangle({ x: leftX, y: ly, width: 48, height: 2.8, color: COLORS.red });

  const qCount = cfg.practiceQuestions?.length || 0;
  if (qCount > 0) {
    ly -= 26;
    const pill = sanitizeMath(`${qCount} Original Practice Questions  |  Answer Key & Full Solutions`);
    const pw = Math.min(leftW, fontBold.widthOfTextAtSize(pill, 7.2) + 14);
    page.drawRectangle({ x: leftX, y: ly - 4, width: pw, height: 16, color: COLORS.tintRed, borderColor: COLORS.red, borderWidth: 0.65 });
    page.drawText(pill, { x: leftX + 7, y: ly + 1.5, size: 7.2, font: fontBold, color: COLORS.red });
  }

  const outcomes = cfg.keyOutcomes || [];
  if (outcomes.length > 0) {
    const innerW = leftW - 22;
    const lines = [];
    for (const o of outcomes.slice(0, 5)) {
      wrapText(sanitizeMath(o), fontRegular, 8.1, innerW - 10).forEach((line, idx) => lines.push({ line, dot: idx === 0 }));
    }
    const lineH = 11.2;
    const boxH = 26 + lines.length * lineH + 5;
    const boxY = frameY + 48;
    if (ly - 14 > boxY + boxH) {
      page.drawRectangle({ x: leftX, y: boxY, width: leftW, height: boxH, color: COLORS.cardBg, borderColor: COLORS.borderGrey, borderWidth: 0.75 });
      page.drawRectangle({ x: leftX, y: boxY, width: 3, height: boxH, color: COLORS.red });
      page.drawText("WHAT YOU WILL MASTER", { x: leftX + 12, y: boxY + boxH - 14, size: 7.6, font: fontBold, color: COLORS.red });
      let sy = boxY + boxH - 27;
      for (const e of lines) {
        if (e.dot) page.drawCircle({ x: leftX + 15, y: sy + 2.4, size: 1.6, color: COLORS.red });
        page.drawText(e.line, { x: leftX + 22, y: sy, size: 8.1, font: fontRegular, color: COLORS.black });
        sy -= lineH;
      }
    }
  }

  page.drawText(sanitizeMath(`BeeNext Official Placement & Revision Series`), { x: leftX, y: frameY + 20, size: 7.9, font: fontRegular, color: COLORS.muted });

  // TOC Panel
  const tocTopY = frameY + frameH - 36, tocBotY = frameY + 46;
  page.drawRectangle({ x: rightX, y: tocBotY, width: rightW, height: tocTopY - tocBotY, color: COLORS.cardBg, borderColor: COLORS.borderGrey, borderWidth: 0.85 });
  page.drawText("CONTENTS & LEARNING SEQUENCE", { x: rightX + 18, y: tocTopY - 22, size: 8.8, font: fontBold, color: COLORS.black });
  page.drawLine({ start: { x: rightX + 16, y: tocTopY - 30 }, end: { x: rightX + rightW - 16, y: tocTopY - 30 }, thickness: 0.75, color: COLORS.borderGrey });

  const items = cfg.tocItems || [];
  const useTwoCols = items.length > 9;
  const numCols = useTwoCols ? 2 : 1;
  const colW = useTwoCols ? (rightW - 32 - 10) / 2 : rightW - 32;
  const rowsCount = Math.ceil(items.length / numCols);
  const availH = tocTopY - 40 - (tocBotY + 12);
  const rowStep = rowsCount > 0 ? Math.min(34, availH / rowsCount) : 28;
  const cardH = Math.max(20, rowStep - 5.2);

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const colIdx = useTwoCols ? i % 2 : 0;
    const rowIdx = useTwoCols ? Math.floor(i / 2) : i;
    const ix = rightX + 16 + colIdx * (colW + 10);
    const iyTop = tocTopY - 42 - rowIdx * rowStep;
    if (iyTop - cardH < tocBotY + 6) break;

    page.drawRectangle({ x: ix, y: iyTop - cardH, width: colW, height: cardH, color: COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 0.65 });
    const numTxt = String(i + 1).padStart(2, "0");
    page.drawRectangle({ x: ix + 7, y: iyTop - cardH + (cardH - 13) / 2, width: 20, height: 13, color: COLORS.cardBg, borderColor: COLORS.borderGrey, borderWidth: 0.5 });
    drawCenteredText(page, numTxt, ix + 17, iyTop - cardH + cardH / 2, 7.2, fonts.fontBold, COLORS.red);

    const pgNum = it.sectionId && tocPageMap[it.sectionId];
    const metaTxt = pgNum ? `p. ${String(pgNum).padStart(2, "0")}` : "";
    const metaW = metaTxt ? fontRegular.widthOfTextAtSize(metaTxt, 7.5) + 12 : 8;
    let label = sanitizeMath(it.title);
    const maxLW = colW - 34 - metaW;
    while (label.length > 4 && fontBold.widthOfTextAtSize(label, 8.1) > maxLW) label = label.slice(0, -4).trim() + "...";
    page.drawText(label, { x: ix + 33, y: iyTop - cardH + (cardH - 5.6) / 2, size: 8.1, font: fontBold, color: COLORS.black });
    if (metaTxt) page.drawText(metaTxt, { x: ix + colW - metaW + 3, y: iyTop - cardH + (cardH - 5.4) / 2, size: 7.5, font: fontRegular, color: COLORS.muted });
  }
}

// ---------- Two-Column Flow Writer ----------

class AptitudeWriter {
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
    if (id && !this.sectionPages[id]) this.sectionPages[id] = this.pages.length;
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

  drawBlock(b) {
    if (b.id && !["banner", "heading", "callout", "formulas", "examples", "grammar", "diagram", "mcq", "answerKey", "solutions"].includes(b.type)) {
      this.recordSection(b.id);
    }
    switch (b.type) {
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
        this.drawBanner(b.title, b.subtitle || "", b.id, b.fullWidth !== false);
        break;
      case "heading":
        this.drawHeading(b.text, Boolean(b.red), b.id);
        break;
      case "text":
        this.drawText(b.text, b.size || 8.05, b.gapAfter ?? 3.4);
        break;
      case "bullets":
        this.drawBullets(b.items || [], b.size || 7.9);
        break;
      case "callout":
        this.drawCallout(b.title, b.text || "", b.items, Boolean(b.fullWidth), b.id, Boolean(b.redBorder));
        break;
      case "passage":
        this.drawPassage(b.title || "Passage", b.text || "", b.fullWidth !== false);
        break;
      case "formulas":
        this.drawFormulas(b.items || [], Boolean(b.fullWidth), b.id);
        break;
      case "examples":
        this.drawExamples(b.items || [], Boolean(b.fullWidth), b.id);
        break;
      case "grammar":
        this.drawGrammarCompare(b.items || [], Boolean(b.fullWidth), b.id);
        break;
      case "table":
        this.drawTable(b.headers, b.rows, b.colWidths, Boolean(b.fullWidth), b.fontSize);
        break;
      case "diagram":
        this.drawDiagram(b, b.fullWidth !== false);
        break;
      case "mcq":
        this.drawPracticeQuestions(b.items || [], b.id);
        break;
      case "answerKey":
        this.drawAnswerKey(b.items || [], b.id);
        break;
      case "solutions":
        this.drawSolutions(b.items || [], b.id);
        break;
      default:
        break;
    }
  }

  drawBanner(title, subtitle, sectionId, fullWidth) {
    const w = fullWidth ? CONTENT_W : COL_W;
    const tLines = wrapText(sanitizeMath(title), this.fonts.fontBold, fullWidth ? 11.2 : 10.0, w - 18);
    const sLines = subtitle ? wrapText(sanitizeMath(subtitle), this.fonts.fontRegular, 7.6, w - 18) : [];
    const boxH = tLines.length * 13.0 + sLines.length * 9.8 + 9;
    if (fullWidth) this.ensureFullWidthRow(boxH + 46);
    else this.ensureColSpace(boxH + 36);
    this.recordSection(sectionId);
    const x = fullWidth ? MARGIN_X : this.colX;
    this.page.drawRectangle({ x, y: this.y - boxH, width: w, height: boxH, color: COLORS.cardBg, borderColor: COLORS.borderGrey, borderWidth: 0.75 });
    this.page.drawRectangle({ x, y: this.y - boxH, width: 3.4, height: boxH, color: COLORS.red });
    let ty = this.y - 13.5;
    for (const tl of tLines) {
      this.page.drawText(tl, { x: x + 11, y: ty, size: fullWidth ? 11.2 : 10.0, font: this.fonts.fontBold, color: COLORS.black });
      ty -= 13.0;
    }
    for (const sl of sLines) {
      this.page.drawText(sl, { x: x + 11, y: ty, size: 7.6, font: this.fonts.fontRegular, color: COLORS.muted });
      ty -= 9.8;
    }
    this.y -= boxH + 7;
    this.recordContent(fullWidth ? boxH * 1.4 : boxH);
    if (fullWidth) {
      this.col = 0;
      this.colTopY = this.y;
      this.colMinY = this.y;
    }
  }

  drawHeading(text, useRed = false, sectionId = null) {
    const lines = wrapText(sanitizeMath(text), this.fonts.fontBold, 8.8, COL_W);
    this.ensureColSpace(lines.length * 11.2 + 22);
    this.recordSection(sectionId);
    const x = this.colX;
    for (const l of lines) {
      this.page.drawText(l, { x, y: this.y - 8.4, size: 8.8, font: this.fonts.fontBold, color: useRed ? COLORS.red : COLORS.black });
      this.y -= 11.2;
    }
    this.page.drawLine({ start: { x, y: this.y - 0.5 }, end: { x: x + COL_W, y: this.y - 0.5 }, thickness: useRed ? 0.85 : 0.55, color: useRed ? COLORS.red : COLORS.borderGrey });
    this.y -= 5.5;
    this.recordContent(18);
  }

  drawText(text, size = 8.05, gapAfter = 3.4) {
    const lineH = size + 2.95;
    for (const l of wrapRichText(text, this.fonts, size, COL_W)) {
      this.ensureColSpace(lineH);
      if (l) drawRichLine(this.page, l, this.colX, this.y - size, size, this.fonts, COLORS.black);
      this.y -= lineH;
      this.recordContent(lineH);
    }
    this.y -= gapAfter;
  }

  drawBullets(items, size = 7.9) {
    const lineH = size + 2.75;
    for (const item of items) {
      const lines = wrapRichText(item, this.fonts, size, COL_W - 12);
      this.ensureColSpace(Math.min(lines.length, 2) * lineH);
      this.page.drawCircle({ x: this.colX + 4, y: this.y - size + 2.2, size: 1.55, color: COLORS.red });
      for (const l of lines) {
        this.ensureColSpace(lineH);
        drawRichLine(this.page, l, this.colX + 10.5, this.y - size, size, this.fonts, COLORS.black);
        this.y -= lineH;
        this.recordContent(lineH);
      }
      this.y -= 2.0;
    }
    this.y -= 1.8;
  }

  drawCallout(title, text, items, fullWidth, sectionId = null, redBorder = false) {
    const w = fullWidth ? CONTENT_W : COL_W;
    const padX = 10;
    const innerW = w - padX * 2 - 2;
    const tLines = text ? wrapRichText(text, this.fonts, 7.85, innerW) : [];
    const bLines = (items || []).map((it) => wrapRichText(it, this.fonts, 7.7, innerW - 10));
    const h = 16 + tLines.length * 10.2 + bLines.reduce((s, l) => s + l.length * 9.9 + 1.6, 0) + 10;
    if (fullWidth) this.ensureFullWidthRow(h + 6);
    else this.ensureColSpace(h + 6);
    this.recordSection(sectionId);
    const x = fullWidth ? MARGIN_X : this.colX;
    this.page.drawRectangle({ x, y: this.y - h, width: w, height: h, color: redBorder ? COLORS.tintRed : COLORS.cardBg, borderColor: redBorder ? COLORS.red : COLORS.borderGrey, borderWidth: 0.7 });
    this.page.drawRectangle({ x, y: this.y - h, width: 2.7, height: h, color: COLORS.red });
    this.page.drawText(sanitizeMath(title.toUpperCase()), { x: x + padX, y: this.y - 11.4, size: 7.2, font: this.fonts.fontBold, color: COLORS.red });
    let cy = this.y - 21;
    for (const tl of tLines) {
      drawRichLine(this.page, tl, x + padX, cy, 7.85, this.fonts, COLORS.black);
      cy -= 10.2;
    }
    for (const bl of bLines) {
      this.page.drawCircle({ x: x + padX + 3.2, y: cy + 2.2, size: 1.4, color: COLORS.red });
      for (const l of bl) {
        drawRichLine(this.page, l, x + padX + 9.5, cy, 7.7, this.fonts, COLORS.black);
        cy -= 9.9;
      }
      cy -= 1.6;
    }
    this.y -= h + 6;
    this.recordContent(fullWidth ? h * 1.4 : h);
    if (fullWidth) {
      this.col = 0;
      this.colTopY = this.y;
      this.colMinY = this.y;
    }
  }

  drawPassage(title, text, fullWidth) {
    const w = fullWidth ? CONTENT_W : COL_W;
    const padX = 11;
    const lines = wrapRichText(text, this.fonts, 7.85, w - padX * 2);
    const h = 20 + lines.length * 10.5 + 6;
    if (fullWidth) this.ensureFullWidthRow(h + 6);
    else this.ensureColSpace(h + 5);
    const x = fullWidth ? MARGIN_X : this.colX;
    this.page.drawRectangle({ x, y: this.y - h, width: w, height: h, color: COLORS.white, borderColor: COLORS.lineBlack, borderWidth: 0.75 });
    this.page.drawRectangle({ x, y: this.y - 16, width: w, height: 16, color: COLORS.headerBg });
    this.page.drawRectangle({ x, y: this.y - h, width: 2.6, height: h, color: COLORS.red });
    this.page.drawText(sanitizeMath(title), { x: x + padX, y: this.y - 11.0, size: 7.4, font: this.fonts.fontBold, color: COLORS.black });
    let cy = this.y - 26;
    for (const l of lines) {
      if (l) drawRichLine(this.page, l, x + padX, cy, 7.85, this.fonts, COLORS.black);
      cy -= 10.5;
    }
    this.y -= h + 6.5;
    this.recordContent(fullWidth ? h * 1.4 : h);
    if (fullWidth) {
      this.col = 0;
      this.colTopY = this.y;
      this.colMinY = this.y;
    }
  }

  drawFormulas(items, fullWidth, sectionId = null) {
    this.recordSection(sectionId);
    const w = fullWidth ? CONTENT_W : COL_W;
    for (const it of items) {
      const fLines = wrapText(sanitizeMath(it.formula), this.fonts.fontBold, 8.2, w - 18);
      const nLines = it.why ? wrapRichText(`Why: ${it.why}`, this.fonts, 7.4, w - 18) : [];
      const h = 15 + fLines.length * 10.8 + nLines.length * 9.5 + 5;
      if (fullWidth) this.ensureFullWidthRow(h + 4);
      else this.ensureColSpace(h + 4);
      const x = fullWidth ? MARGIN_X : this.colX;
      this.page.drawRectangle({ x, y: this.y - h, width: w, height: h, color: COLORS.cardBg, borderColor: COLORS.borderGrey, borderWidth: 0.7 });
      this.page.drawRectangle({ x, y: this.y - h, width: 2.6, height: h, color: COLORS.red });
      this.page.drawText(sanitizeMath((it.name || "Formula").toUpperCase()), { x: x + 9, y: this.y - 10.8, size: 6.7, font: this.fonts.fontBold, color: COLORS.muted });
      let cy = this.y - 21;
      for (const fl of fLines) {
        this.page.drawText(fl, { x: x + 9, y: cy, size: 8.2, font: this.fonts.fontBold, color: COLORS.red });
        cy -= 10.8;
      }
      for (const nl of nLines) {
        drawRichLine(this.page, nl, x + 9, cy, 7.4, this.fonts, COLORS.darkText);
        cy -= 9.5;
      }
      this.y -= h + 4.5;
      this.recordContent(fullWidth ? h * 1.4 : h);
      if (fullWidth) {
        this.col = 0;
        this.colTopY = this.y;
        this.colMinY = this.y;
      }
    }
  }

  drawExamples(items, fullWidth, sectionId = null) {
    this.recordSection(sectionId);
    const w = fullWidth ? CONTENT_W : COL_W;
    items.forEach((ex, idx) => {
      const qLines = wrapRichText(ex.q, this.fonts, 7.85, w - 16);
      const sLines = (ex.steps || []).flatMap((s) => wrapRichText(s, this.fonts, 7.55, w - 22));
      const ansLines = ex.ans ? wrapRichText(`**Answer:** ==${ex.ans}==`, this.fonts, 7.75, w - 16) : [];
      const hdrH = 15;
      const h = hdrH + qLines.length * 10.1 + sLines.length * 9.7 + ansLines.length * 10.2 + 12;
      if (fullWidth) this.ensureFullWidthRow(h + 5);
      else this.ensureColSpace(h + 5);
      const x = fullWidth ? MARGIN_X : this.colX;
      this.page.drawRectangle({ x, y: this.y - h, width: w, height: h, color: COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 0.7 });
      this.page.drawRectangle({ x, y: this.y - hdrH, width: w, height: hdrH, color: COLORS.headerBg });
      this.page.drawRectangle({ x, y: this.y - h, width: 2.6, height: h, color: COLORS.red });
      const title = `Example ${idx + 1}${ex.title ? `: ${ex.title}` : ""}`;
      this.page.drawText(sanitizeMath(title), { x: x + 9, y: this.y - 10.6, size: 7.3, font: this.fonts.fontBold, color: COLORS.black });
      if (ex.level) {
        const lvl = sanitizeMath(ex.level.toUpperCase());
        const lw = this.fonts.fontBold.widthOfTextAtSize(lvl, 6.2) + 8;
        this.page.drawRectangle({ x: x + w - lw - 6, y: this.y - 12.2, width: lw, height: 9.8, color: lvl === "HARD" ? COLORS.tintRed : COLORS.white, borderColor: lvl === "HARD" ? COLORS.red : COLORS.borderGrey, borderWidth: 0.5 });
        this.page.drawText(lvl, { x: x + w - lw - 2, y: this.y - 9.8, size: 6.2, font: this.fonts.fontBold, color: lvl === "HARD" ? COLORS.red : COLORS.black });
      }
      let cy = this.y - hdrH - 9.5;
      for (const ql of qLines) {
        drawRichLine(this.page, ql, x + 9, cy, 7.85, this.fonts, COLORS.black);
        cy -= 10.1;
      }
      cy -= 2;
      for (const sl of sLines) {
        drawRichLine(this.page, sl, x + 13, cy, 7.55, this.fonts, COLORS.darkText);
        cy -= 9.7;
      }
      cy -= 1.5;
      for (const al of ansLines) {
        drawRichLine(this.page, al, x + 9, cy, 7.75, this.fonts, COLORS.black);
        cy -= 10.2;
      }
      this.y -= h + 5;
      this.recordContent(fullWidth ? h * 1.4 : h);
      if (fullWidth) {
        this.col = 0;
        this.colTopY = this.y;
        this.colMinY = this.y;
      }
    });
  }

  drawGrammarCompare(items, fullWidth, sectionId = null) {
    this.recordSection(sectionId);
    const w = fullWidth ? CONTENT_W : COL_W;
    for (const it of items) {
      const badLines = wrapRichText(`**[X] Incorrect:** ${it.wrong}`, this.fonts, 7.65, w - 16);
      const okLines = wrapRichText(`**[OK] Correct:** ${it.right}`, this.fonts, 7.65, w - 16);
      const whyLines = it.why ? wrapRichText(`*Reason:* ${it.why}`, this.fonts, 7.25, w - 16) : [];
      const h = badLines.length * 10.0 + okLines.length * 10.0 + whyLines.length * 9.3 + 12;
      if (fullWidth) this.ensureFullWidthRow(h + 4);
      else this.ensureColSpace(h + 4);
      const x = fullWidth ? MARGIN_X : this.colX;
      this.page.drawRectangle({ x, y: this.y - h, width: w, height: h, color: COLORS.cardBg, borderColor: COLORS.borderGrey, borderWidth: 0.65 });
      this.page.drawRectangle({ x, y: this.y - h, width: 2.5, height: h, color: COLORS.red });
      let cy = this.y - 10.5;
      for (const bl of badLines) {
        drawRichLine(this.page, bl, x + 8, cy, 7.65, this.fonts, COLORS.darkText, COLORS.red);
        cy -= 10.0;
      }
      for (const ol of okLines) {
        drawRichLine(this.page, ol, x + 8, cy, 7.65, this.fonts, COLORS.black, COLORS.red);
        cy -= 10.0;
      }
      for (const wl of whyLines) {
        drawRichLine(this.page, wl, x + 8, cy, 7.25, this.fonts, COLORS.muted);
        cy -= 9.3;
      }
      this.y -= h + 4.5;
      this.recordContent(fullWidth ? h * 1.4 : h);
      if (fullWidth) {
        this.col = 0;
        this.colTopY = this.y;
        this.colMinY = this.y;
      }
    }
  }

  drawTable(headers, rows, customWidths, fullWidth, customSize) {
    const w = fullWidth ? CONTENT_W : COL_W;
    const fSize = customSize || (fullWidth ? 7.35 : 7.0);
    const nCols = headers.length;
    const colWidths = customWidths
      ? (() => { const s = customWidths.reduce((a, b) => a + b, 0); return customWidths.map((cw) => (cw / s) * w); })()
      : Array.from({ length: nCols }, () => w / nCols);
    const padX = 5;
    const hWrap = headers.map((h, i) => wrapText(sanitizeMath(String(h)), this.fonts.fontBold, fSize, colWidths[i] - padX * 2));
    const hH = Math.max(1, ...hWrap.map((l) => l.length)) * (fSize + 2.1) + 5;
    const rWrap = rows.map((r) => r.map((c, i) => wrapText(sanitizeMath(String(c)).replace(/\*\*|==|`/g, ""), this.fonts.fontRegular, fSize - 0.15, colWidths[i] - padX * 2)));
    const rH = rWrap.map((rw) => Math.max(1, ...rw.map((l) => l.length)) * (fSize + 2.0) + 4.6);

    let idx = 0;
    while (idx < rows.length) {
      if (fullWidth) this.ensureFullWidthRow(hH + rH[idx] + 5);
      else if (this.y - (hH + rH[idx] + 5) < FLOW_MIN_Y) this.nextColOrPage();
      const x = fullWidth ? MARGIN_X : this.colX;
      this.page.drawRectangle({ x, y: this.y - hH, width: w, height: hH, color: COLORS.headerBg, borderColor: COLORS.borderGrey, borderWidth: 0.7 });
      this.page.drawLine({ start: { x, y: this.y - hH }, end: { x: x + w, y: this.y - hH }, thickness: 1.1, color: COLORS.red });
      let cx = x;
      for (let c = 0; c < nCols; c++) {
        let ty = this.y - fSize - 2.1;
        for (const hl of hWrap[c]) {
          this.page.drawText(hl, { x: cx + padX, y: ty, size: fSize, font: this.fonts.fontBold, color: COLORS.black });
          ty -= fSize + 2.1;
        }
        cx += colWidths[c];
      }
      this.y -= hH;
      this.recordContent(fullWidth ? hH * 1.4 : hH);

      while (idx < rows.length && this.y - rH[idx] >= FLOW_MIN_Y) {
        const rh = rH[idx];
        this.page.drawRectangle({ x, y: this.y - rh, width: w, height: rh, color: idx % 2 === 1 ? COLORS.cardBg : COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 0.55 });
        let rcx = x;
        for (let c = 0; c < nCols; c++) {
          let rty = this.y - fSize - 1.9;
          for (const rl of rWrap[idx][c]) {
            this.page.drawText(rl, { x: rcx + padX, y: rty, size: fSize - 0.15, font: this.fonts.fontRegular, color: COLORS.black });
            rty -= fSize + 2.0;
          }
          rcx += colWidths[c];
        }
        this.y -= rh;
        this.recordContent(fullWidth ? rh * 1.4 : rh);
        idx++;
      }
      this.y -= 5.5;
    }
    if (fullWidth) {
      this.col = 0;
      this.colTopY = this.y;
      this.colMinY = this.y;
    }
  }

  drawDiagram(b, fullWidth) {
    const w = fullWidth ? CONTENT_W : COL_W;
    const map = {
      numberLine: drawNumberLineDiagram,
      compass: drawCompassDiagram,
      clock: drawClockDiagram,
      linearSeat: drawLinearSeatDiagram,
      circularSeat: drawCircularSeatDiagram,
      venn: drawVennDiagram,
      bloodTree: drawBloodTreeDiagram,
      dice: drawDiceDiagram,
      chart: drawChartDiagram,
      geometry: drawGeometryDiagram,
      flow: drawFlowDiagram,
      nonVerbal: drawNonVerbalDiagram,
    };
    const drawer = map[b.kind];
    if (!drawer) return;
    const noteLines = b.note ? wrapText(sanitizeMath(b.note), this.fonts.fontRegular, 6.8, w - 16).length : 0;
    const estH = (b.height || 120) + (b.title ? 17 : 0) + (noteLines ? noteLines * 8.6 + 6 : 0);
    if (fullWidth) this.ensureFullWidthRow(estH + 6);
    else this.ensureColSpace(estH + 5);
    this.recordSection(b.id);
    const x = fullWidth ? MARGIN_X : this.colX;
    const usedH = drawer(this.page, this.fonts, b, x, this.y, w);
    this.y -= usedH + 6;
    this.recordContent(fullWidth ? usedH * 1.4 : usedH);
    if (fullWidth) {
      this.col = 0;
      this.colTopY = this.y;
      this.colMinY = this.y;
    }
  }

  drawPracticeQuestions(items, sectionId = null) {
    this.recordSection(sectionId);
    const optLabels = ["A", "B", "C", "D"];
    items.forEach((pq, idx) => {
      const lvl = pq.level ? ` [${pq.level.toUpperCase()}]` : "";
      const qLines = wrapRichText(`**Q${idx + 1}.**${lvl} ${pq.q}`, this.fonts, 7.65, COL_W - 14);
      const opts = pq.options || [];
      const singleLineTwoCol = opts.length === 4 && opts.every((o) => sanitizeMath(o).length <= 24);
      const optRows = singleLineTwoCol
        ? [[`(${optLabels[0]}) ${opts[0]}`, `(${optLabels[1]}) ${opts[1]}`], [`(${optLabels[2]}) ${opts[2]}`, `(${optLabels[3]}) ${opts[3]}`]]
        : opts.map((o, oi) => [wrapRichText(`(${optLabels[oi]}) ${o}`, this.fonts, 7.45, COL_W - 18)]);

      let optH = 0;
      if (singleLineTwoCol) optH = optRows.length * 9.8;
      else optH = optRows.reduce((s, r) => s + r[0].length * 9.4 + 0.8, 0);

      const cardH = qLines.length * 9.8 + optH + 11;
      this.ensureColSpace(cardH + 4);
      const x = this.colX;
      this.page.drawRectangle({ x, y: this.y - cardH, width: COL_W, height: cardH, color: COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 0.65 });
      this.page.drawRectangle({ x, y: this.y - cardH, width: 2.0, height: cardH, color: pq.level?.toUpperCase() === "HARD" ? COLORS.red : COLORS.lineBlack });
      let cy = this.y - 10.0;
      for (const ql of qLines) {
        drawRichLine(this.page, ql, x + 7, cy, 7.65, this.fonts, COLORS.black, COLORS.red);
        cy -= 9.8;
      }
      cy -= 1.4;
      if (singleLineTwoCol) {
        for (const pair of optRows) {
          this.page.drawText(sanitizeMath(pair[0]), { x: x + 9, y: cy, size: 7.45, font: this.fonts.fontRegular, color: COLORS.darkText });
          this.page.drawText(sanitizeMath(pair[1]), { x: x + COL_W / 2 + 4, y: cy, size: 7.45, font: this.fonts.fontRegular, color: COLORS.darkText });
          cy -= 9.8;
        }
      } else {
        for (const row of optRows) {
          for (const ol of row[0]) {
            drawRichLine(this.page, ol, x + 9, cy, 7.45, this.fonts, COLORS.darkText, COLORS.red);
            cy -= 9.4;
          }
          cy -= 0.8;
        }
      }
      this.y -= cardH + 3.8;
      this.recordContent(cardH + 3.8);
    });
  }

  drawAnswerKey(items, sectionId = null) {
    const cols = 5;
    const cellW = CONTENT_W / cols;
    const rows = Math.ceil(items.length / cols);
    const cellH = 19;
    const totalH = rows * cellH + 8;
    this.ensureFullWidthRow(totalH + 6);
    this.recordSection(sectionId);
    const x = MARGIN_X;
    for (let i = 0; i < items.length; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const cx = x + c * cellW;
      const cy = this.y - (r + 1) * cellH;
      this.page.drawRectangle({ x: cx, y: cy, width: cellW - 4, height: cellH - 3, color: r % 2 === 0 ? COLORS.cardBg : COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 0.6 });
      this.page.drawText(`Q${i + 1}`, { x: cx + 8, y: cy + 5.2, size: 7.6, font: this.fonts.fontBold, color: COLORS.black });
      this.page.drawText(`(${sanitizeMath(items[i].ans)})`, { x: cx + cellW - 32, y: cy + 5.2, size: 7.8, font: this.fonts.fontBold, color: COLORS.red });
    }
    this.y -= totalH + 6;
    this.recordContent(totalH * 1.4);
    this.col = 0;
    this.colTopY = this.y;
    this.colMinY = this.y;
  }

  drawSolutions(items, sectionId = null) {
    this.recordSection(sectionId);
    items.forEach((pq, idx) => {
      const solLines = wrapRichText(`**Q${idx + 1} ->** ==(${pq.ans})==**:** ${pq.sol}`, this.fonts, 7.45, COL_W - 12);
      const cardH = solLines.length * 9.5 + 7;
      this.ensureColSpace(cardH + 3);
      const x = this.colX;
      this.page.drawRectangle({ x, y: this.y - cardH, width: COL_W, height: cardH, color: idx % 2 === 0 ? COLORS.cardBg : COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 0.5 });
      let cy = this.y - 9.4;
      for (const sl of solLines) {
        drawRichLine(this.page, sl, x + 6, cy, 7.45, this.fonts, COLORS.black, COLORS.red);
        cy -= 9.5;
      }
      this.y -= cardH + 2.8;
      this.recordContent(cardH + 2.8);
    });
  }
}

export async function renderAptitudePdf(cfg) {
  // Structural assertions before rendering
  const pqs = cfg.practiceQuestions || [];
  if (pqs.length < 20) {
    throw new Error(`${cfg.filename}: expected >=20 practice questions, got ${pqs.length}`);
  }
  const validOpts = new Set(["A", "B", "C", "D"]);
  pqs.forEach((q, i) => {
    if (!q.q || !Array.isArray(q.options) || q.options.length !== 4) {
      throw new Error(`${cfg.filename} Q${i + 1}: must have stem and 4 options`);
    }
    if (!validOpts.has(q.ans)) {
      throw new Error(`${cfg.filename} Q${i + 1}: answer must be A/B/C/D, got ${q.ans}`);
    }
    if (!q.sol || q.sol.trim().length < 10) {
      throw new Error(`${cfg.filename} Q${i + 1}: missing detailed solution`);
    }
  });

  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`BeeNext - ${cfg.title}`);
  pdfDoc.setAuthor("BeeNext");
  pdfDoc.setSubject(`${cfg.sectionLabel} Notes`);

  const fonts = await embedStandardFonts(pdfDoc);
  const pages = [];
  const coverPage = createWhite16x9Page(pdfDoc, pages);

  const writer = new AptitudeWriter(pdfDoc, pages, fonts);
  for (const block of cfg.blocks || []) {
    writer.drawBlock(block);
  }

  // Always append standardized Practice -> Answer Key -> Detailed Solutions -> Quick Revision
  if (!cfg.manualPracticeBlocks) {
    writer.drawBlock({ type: "pageBreak" });
    writer.drawBlock({ type: "banner", id: "practice", title: "9. Practice Questions", subtitle: `${pqs.length} independent original practice MCQs covering Easy, Medium, and Hard difficulty levels. Attempt all before checking the key.`, fullWidth: true });
    if (cfg.practiceNote) writer.drawBlock({ type: "passage", title: cfg.practiceNoteTitle || "Data / Passage Reference", text: cfg.practiceNote, fullWidth: true });
    if (cfg.practiceDiagram) writer.drawBlock({ ...cfg.practiceDiagram, fullWidth: true });
    writer.drawBlock({ type: "mcq", items: pqs });

    writer.drawBlock({ type: "pageBreak" });
    writer.drawBlock({ type: "banner", id: "answerKey", title: "10. Answer Key", subtitle: `Verify your responses for all ${pqs.length} practice questions before reading the step-by-step solutions.`, fullWidth: true });
    writer.drawBlock({ type: "answerKey", items: pqs });

    writer.drawBlock({ type: "banner", id: "solutions", title: "11. Detailed Solutions", subtitle: "Step-by-step explanations without skipping key intermediate steps.", fullWidth: true });
    writer.drawBlock({ type: "solutions", items: pqs });
  }

  if (cfg.revisionSummary) {
    writer.drawBlock({ type: "banner", id: "summary", title: "12. Quick Revision Summary", subtitle: "High-yield formulas, rules, shortcuts, and checks to review right before a test.", fullWidth: true });
    for (const blk of cfg.revisionSummary) writer.drawBlock(blk);
  }

  const tocItems = cfg.tocItems || [
    { title: "Topic Introduction & Basics", sectionId: "intro" },
    { title: "Formulas, Rules & Key Concepts", sectionId: "formulas" },
    { title: "Question Types & Deep Dive", sectionId: "types" },
    { title: "Step-by-Step Solved Examples", sectionId: "examples" },
    { title: "Shortcuts & Common Mistakes", sectionId: "shortcuts" },
    { title: "Practice Questions", sectionId: "practice" },
    { title: "Answer Key & Full Solutions", sectionId: "answerKey" },
    { title: "Quick Revision Summary", sectionId: "summary" },
  ];

  drawAptitudeCoverPage(coverPage, fonts, { ...cfg, tocItems }, writer.sectionPages);

  stampHeadersAndFooters16x9(pages, fonts, {
    headerRight: sanitizeMath(`${cfg.sectionLabel.toUpperCase()}  |  ${cfg.title.toUpperCase()}`),
    footerLeft: `BeeNext Official Study Notes - ${cfg.sectionLabel}`,
    skipCoverHeader: true,
  });

  const bytes = await pdfDoc.save();
  const sparsePages = [];
  for (let i = 1; i < pages.length; i++) {
    const used = writer.pageUsage.get(i) || 0;
    if (used < 120) sparsePages.push({ page: i + 1, used: Math.round(used) });
  }
  const missingToc = tocItems.filter((t) => !writer.sectionPages[t.sectionId]).map((t) => t.sectionId);

  return { bytes, pageCount: pages.length, questionCount: pqs.length, sparsePages, missingToc, sectionPages: writer.sectionPages };
}
