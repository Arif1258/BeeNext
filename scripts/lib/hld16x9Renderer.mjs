import { PDFDocument, rgb } from "pdf-lib";
import {
  PAGE_W,
  PAGE_H,
  MARGIN_X,
  CONTENT_W,
  COL_GAP,
  COL_W,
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
  codeBg: rgb(0.965, 0.967, 0.972),
  codeHeader: rgb(0.925, 0.93, 0.94),
  lineBlack: rgb(0.16, 0.17, 0.2),
  zoneFill: rgb(0.975, 0.977, 0.982),
  zoneBorder: rgb(0.76, 0.78, 0.81),
};

const FLOW_TOP_Y = PAGE_H - 46;
const FLOW_MIN_Y = 36;

function cleanMdInline(raw) {
  return sanitizeWinAnsi(raw).replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g, "$1");
}

function drawRichLine(page, text, x, y, size, fonts, baseColor = COLORS.black) {
  const safe = cleanMdInline(text);
  const parts = safe.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  let cx = x;
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      const inner = part.slice(2, -2).replace(/`/g, "");
      page.drawText(inner, { x: cx, y, size, font: fonts.fontBold, color: baseColor });
      cx += fonts.fontBold.widthOfTextAtSize(inner, size);
    } else if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      const inner = part.slice(1, -1);
      const cs = Math.max(6.2, size - 0.65);
      page.drawText(inner, { x: cx, y: y + 0.15, size: cs, font: fonts.fontCode, color: baseColor });
      cx += fonts.fontCode.widthOfTextAtSize(inner, cs);
    } else {
      const clean = part.replace(/`/g, "");
      const leadSpaces = (clean.match(/^ +/) || [""])[0].length;
      const trailSpaces = (clean.match(/ +$/) || [""])[0].length;
      const words = clean.trim().split(/ +/).filter(Boolean);
      const spW = Math.max(2.6, fonts.fontRegular.widthOfTextAtSize(" ", size) * 1.15);
      cx += leadSpaces * spW;
      for (let wIdx = 0; wIdx < words.length; wIdx++) {
        if (wIdx > 0) cx += spW;
        page.drawText(words[wIdx], { x: cx, y, size, font: fonts.fontRegular, color: baseColor });
        cx += fonts.fontRegular.widthOfTextAtSize(words[wIdx], size);
      }
      cx += trailSpaces * spW;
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
    const tokens = [];
    const segs = para.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
    for (const seg of segs) {
      const isBold = seg.startsWith("**") && seg.endsWith("**") && seg.length > 4;
      const isCode = seg.startsWith("`") && seg.endsWith("`") && seg.length > 2;
      const body = isBold ? seg.slice(2, -2).replace(/`/g, "") : isCode ? seg.slice(1, -1) : seg.replace(/`/g, "");
      for (const w of body.split(" ")) {
        if (w) tokens.push({ word: w, bold: isBold, code: isCode });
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

function drawDashedLine(page, x1, y1, x2, y2, thickness = 0.85, color = COLORS.lineBlack, dash = 3.5, gap = 2.5) {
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

function drawDashedRect(page, x, y, w, h, color = COLORS.zoneBorder, thickness = 0.8) {
  drawDashedLine(page, x, y, x + w, y, thickness, color, 4, 3);
  drawDashedLine(page, x + w, y, x + w, y + h, thickness, color, 4, 3);
  drawDashedLine(page, x + w, y + h, x, y + h, thickness, color, 4, 3);
  drawDashedLine(page, x, y + h, x, y, thickness, color, 4, 3);
}

function drawArrowHead(page, x1, y1, x2, y2, kind = "filled", color = COLORS.lineBlack, size = 5.4) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const px = -sin;
  const py = cos;
  const lx = x2 - cos * size + px * (size * 0.55);
  const ly = y2 - sin * size + py * (size * 0.55);
  const rx = x2 - cos * size - px * (size * 0.55);
  const ry = y2 - sin * size - py * (size * 0.55);

  if (kind === "open") {
    page.drawLine({ start: { x: x2, y: y2 }, end: { x: lx, y: ly }, thickness: 0.9, color });
    page.drawLine({ start: { x: x2, y: y2 }, end: { x: rx, y: ry }, thickness: 0.9, color });
    return;
  }
  const d = `M ${x2.toFixed(1)} ${(PAGE_H - y2).toFixed(1)} L ${lx.toFixed(1)} ${(PAGE_H - ly).toFixed(1)} L ${rx.toFixed(1)} ${(PAGE_H - ry).toFixed(1)} Z`;
  page.drawSvgPath(d, { x: 0, y: PAGE_H, color });
}

function drawBadgeLabel(page, text, cx, cy, fonts, size = 6.2, color = COLORS.muted) {
  const safe = sanitizeWinAnsi(text);
  const tw = fonts.fontBold.widthOfTextAtSize(safe, size);
  page.drawRectangle({
    x: cx - tw / 2 - 2.6,
    y: cy - size / 2 - 1.8,
    width: tw + 5.2,
    height: size + 3.6,
    color: COLORS.white,
  });
  page.drawText(safe, {
    x: cx - tw / 2,
    y: cy - size / 2 + 0.35,
    size,
    font: fonts.fontBold,
    color,
  });
}

function anchorPoint(box, side, frac = 0.5) {
  if (side === "top") return { x: box.x + box.w * frac, y: box.y + box.h };
  if (side === "bottom") return { x: box.x + box.w * frac, y: box.y };
  if (side === "left") return { x: box.x, y: box.y + box.h * frac };
  if (side === "right") return { x: box.x + box.w, y: box.y + box.h * frac };
  return { x: box.x + box.w / 2, y: box.y + box.h / 2 };
}

/**
 * Draw rich HLD architecture node shapes (strictly White / Black / Red / Light Grey).
 */
function drawArchNode(page, fonts, node, r) {
  const borderCol = node.highlight ? COLORS.red : COLORS.lineBlack;
  const bw = node.highlight ? 1.15 : 0.85;
  const kind = node.kind || "box";

  if (kind === "db") {
    // Database cylinder look using flat top/bottom ellipses + body rect
    const capH = Math.min(8, r.h * 0.22);
    page.drawRectangle({
      x: r.x,
      y: r.y + capH / 2,
      width: r.w,
      height: r.h - capH,
      color: node.highlight ? COLORS.lightGrey : COLORS.white,
      borderColor: borderCol,
      borderWidth: bw,
    });
    page.drawEllipse({
      x: r.x + r.w / 2,
      y: r.y + capH / 2,
      xScale: r.w / 2,
      yScale: capH / 2,
      color: node.highlight ? COLORS.lightGrey : COLORS.white,
      borderColor: borderCol,
      borderWidth: bw,
    });
    // Mask bottom ellipse upper half cleanly + mask top rectangle lower seam completely
    page.drawRectangle({
      x: r.x + 1.1,
      y: r.y + capH * 0.48,
      width: r.w - 2.2,
      height: Math.max(capH * 0.9, r.h * 0.18),
      color: node.highlight ? COLORS.lightGrey : COLORS.white,
    });
    page.drawEllipse({
      x: r.x + r.w / 2,
      y: r.y + r.h - capH / 2,
      xScale: r.w / 2,
      yScale: capH / 2,
      color: COLORS.lightGrey,
      borderColor: borderCol,
      borderWidth: bw,
    });
  } else if (kind === "queue") {
    // Message queue horizontal tube with subtle slot dividers
    page.drawRectangle({
      x: r.x,
      y: r.y,
      width: r.w,
      height: r.h,
      color: COLORS.lightGrey,
      borderColor: borderCol,
      borderWidth: bw,
    });
    const slots = 4;
    for (let s = 1; s < slots; s++) {
      const sx = r.x + (r.w / slots) * s;
      page.drawLine({
        start: { x: sx, y: r.y },
        end: { x: sx, y: r.y + r.h },
        thickness: 0.45,
        color: COLORS.borderGrey,
      });
    }
    page.drawRectangle({ x: r.x, y: r.y + r.h - 2.4, width: r.w, height: 2.4, color: borderCol });
  } else if (kind === "store") {
    // Stacked storage layers
    page.drawRectangle({ x: r.x + 3, y: r.y - 3, width: r.w, height: r.h, color: COLORS.lightGrey, borderColor: COLORS.borderGrey, borderWidth: 0.7 });
    page.drawRectangle({ x: r.x, y: r.y, width: r.w, height: r.h, color: COLORS.white, borderColor: borderCol, borderWidth: bw });
    page.drawRectangle({ x: r.x, y: r.y + r.h - 2.4, width: r.w, height: 2.4, color: node.highlight ? COLORS.red : COLORS.lineBlack });
  } else if (kind === "cache") {
    page.drawRectangle({ x: r.x, y: r.y, width: r.w, height: r.h, color: COLORS.lightGrey, borderColor: borderCol, borderWidth: bw });
    page.drawRectangle({ x: r.x, y: r.y, width: 3, height: r.h, color: COLORS.red });
  } else if (kind === "client") {
    page.drawRectangle({ x: r.x, y: r.y, width: r.w, height: r.h, color: COLORS.white, borderColor: borderCol, borderWidth: bw });
    page.drawRectangle({ x: r.x, y: r.y + r.h - 5.5, width: r.w, height: 5.5, color: COLORS.codeHeader });
    page.drawLine({ start: { x: r.x, y: r.y + r.h - 5.5 }, end: { x: r.x + r.w, y: r.y + r.h - 5.5 }, thickness: 0.6, color: borderCol });
  } else {
    page.drawRectangle({
      x: r.x,
      y: r.y,
      width: r.w,
      height: r.h,
      color: node.highlight ? COLORS.lightGrey : COLORS.white,
      borderColor: borderCol,
      borderWidth: bw,
    });
    if (node.highlight) {
      page.drawRectangle({ x: r.x, y: r.y + r.h - 2.5, width: r.w, height: 2.5, color: COLORS.red });
    }
  }

  // Node text centered nicely inside safe area
  const textCenterY = kind === "db" ? r.y + r.h * 0.46 : kind === "client" ? r.y + (r.h - 5) / 2 : r.y + r.h / 2;
  const title = sanitizeWinAnsi(node.title);
  let tSize = Math.min(7.8, Math.max(5.8, r.h * 0.25));
  while (tSize > 5.4 && fonts.fontBold.widthOfTextAtSize(title, tSize) > r.w - 8) tSize -= 0.3;
  const tw = fonts.fontBold.widthOfTextAtSize(title, tSize);

  const subLines = node.sub ? wrapText(node.sub, fonts.fontRegular, 5.9, r.w - 8).slice(0, 2) : [];
  if (subLines.length === 0) {
    page.drawText(title, {
      x: r.x + (r.w - tw) / 2,
      y: textCenterY - tSize * 0.33,
      size: tSize,
      font: fonts.fontBold,
      color: node.highlight ? COLORS.red : COLORS.black,
    });
  } else {
    const totalH = tSize + subLines.length * 7.4 + 2;
    let cy = textCenterY + totalH / 2 - tSize;
    page.drawText(title, {
      x: r.x + (r.w - tw) / 2,
      y: cy,
      size: tSize,
      font: fonts.fontBold,
      color: node.highlight ? COLORS.red : COLORS.black,
    });
    cy -= 7.8;
    for (const sl of subLines) {
      const sw = fonts.fontRegular.widthOfTextAtSize(sl, 5.9);
      page.drawText(sl, { x: r.x + (r.w - sw) / 2, y: cy, size: 5.9, font: fonts.fontRegular, color: COLORS.muted });
      cy -= 7.1;
    }
  }
}

function drawArchDiagram(page, fonts, spec, x, yTop, availW) {
  const height = spec.height || 175;
  const captionH = spec.caption ? 16 : 0;
  const noteH = spec.note ? 14 : 0;
  const frameH = captionH + height + noteH + 14;
  const yBot = yTop - frameH;

  page.drawRectangle({ x, y: yBot, width: availW, height: frameH, color: COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 0.85 });
  if (spec.caption) {
    page.drawRectangle({ x, y: yTop - 16, width: availW, height: 16, color: COLORS.lightGrey });
    page.drawLine({ start: { x, y: yTop - 16 }, end: { x: x + availW, y: yTop - 16 }, thickness: 0.65, color: COLORS.borderGrey });
    page.drawRectangle({ x, y: yTop - 16, width: 2.5, height: 16, color: COLORS.red });
    page.drawText(sanitizeWinAnsi(spec.caption), { x: x + 9, y: yTop - 11.2, size: 7.7, font: fonts.fontBold, color: COLORS.black });
  }

  const canvasX = x + 12;
  const canvasW = availW - 24;
  const canvasTop = yTop - captionH - 7;
  const mapX = (u) => canvasX + (u / 1000) * canvasW;
  const mapY = (v) => canvasTop - (v / 1000) * height;

  // 1. Zones behind everything
  for (const z of spec.zones || []) {
    const zx = mapX(z.x);
    const zw = (z.w / 1000) * canvasW;
    const zh = (z.h / 1000) * height;
    const zy = mapY(z.y) - zh;
    page.drawRectangle({ x: zx, y: zy, width: zw, height: zh, color: COLORS.zoneFill });
    drawDashedRect(page, zx, zy, zw, zh, z.highlight ? COLORS.red : COLORS.zoneBorder, 0.75);
    if (z.label) {
      page.drawText(sanitizeWinAnsi(z.label.toUpperCase()), {
        x: zx + 6,
        y: zy + zh - 9.5,
        size: 6.0,
        font: fonts.fontBold,
        color: z.highlight ? COLORS.red : COLORS.muted,
      });
    }
  }

  // 2. Compute node rects
  const rects = {};
  for (const nd of spec.nodes || []) {
    const nx = mapX(nd.x);
    const nw = (nd.w / 1000) * canvasW;
    const nh = (nd.h / 1000) * height;
    const ny = mapY(nd.y) - nh;
    rects[nd.id] = { x: nx, y: ny, w: nw, h: nh };
  }

  // 3. Draw connectors behind nodes
  for (const e of spec.edges || []) {
    const a = rects[e.from];
    const b = rects[e.to];
    if (!a || !b) continue;
    const p1 = anchorPoint(a, e.fromSide || "right", e.fromFrac ?? 0.5);
    const p2 = anchorPoint(b, e.toSide || "left", e.toFrac ?? 0.5);
    const col = e.highlight ? COLORS.red : COLORS.lineBlack;
    const pts = [p1];
    if (Array.isArray(e.via)) e.via.forEach((wp) => pts.push({ x: mapX(wp[0]), y: mapY(wp[1]) }));
    else if (e.elbow === "midX") {
      const mx = (p1.x + p2.x) / 2;
      pts.push({ x: mx, y: p1.y }, { x: mx, y: p2.y });
    } else if (e.elbow === "midY") {
      const my = (p1.y + p2.y) / 2;
      pts.push({ x: p1.x, y: my }, { x: p2.x, y: my });
    } else if (e.elbow === "hv") pts.push({ x: p2.x, y: p1.y });
    else if (e.elbow === "vh") pts.push({ x: p1.x, y: p2.y });
    pts.push(p2);

    for (let i = 0; i < pts.length - 1; i++) {
      if (e.dashed) drawDashedLine(page, pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y, 0.85, col);
      else page.drawLine({ start: pts[i], end: pts[i + 1], thickness: 0.9, color: col });
    }
    drawArrowHead(page, pts[pts.length - 2].x, pts[pts.length - 2].y, pts[pts.length - 1].x, pts[pts.length - 1].y, e.dashed ? "open" : "filled", col, 4.9);
    if (e.both) {
      drawArrowHead(page, pts[1].x, pts[1].y, pts[0].x, pts[0].y, e.dashed ? "open" : "filled", col, 4.9);
    }
    if (e.label) {
      const mid = Math.floor((pts.length - 1) / 2);
      const lx = e.labelAt ? mapX(e.labelAt[0]) : (pts[mid].x + pts[mid + 1].x) / 2;
      const ly = e.labelAt ? mapY(e.labelAt[1]) : (pts[mid].y + pts[mid + 1].y) / 2;
      drawBadgeLabel(page, e.label, lx, ly, fonts, 5.9, e.highlight ? COLORS.red : COLORS.muted);
    }
  }

  // 4. Draw nodes on top
  for (const nd of spec.nodes || []) {
    drawArchNode(page, fonts, nd, rects[nd.id]);
  }

  if (spec.note) {
    page.drawText(sanitizeWinAnsi(spec.note), { x: x + 12, y: yBot + 7.5, size: 6.7, font: fonts.fontRegular, color: COLORS.muted });
  }
  return frameH;
}

function drawFlowDiagram(page, fonts, spec, x, yTop, availW) {
  const captionH = spec.caption ? 16 : 0;
  const nodes = spec.nodes || [];
  const boxH = spec.boxHeight || 36;
  const gap = 20;
  const padX = 14;
  const n = Math.max(1, nodes.length);
  const boxW = (availW - padX * 2 - gap * (n - 1)) / n;
  const frameH = captionH + 12 + boxH + (spec.note ? 15 : 0) + 10;
  const yBot = yTop - frameH;

  page.drawRectangle({ x, y: yBot, width: availW, height: frameH, color: COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 0.85 });
  if (spec.caption) {
    page.drawRectangle({ x, y: yTop - 16, width: availW, height: 16, color: COLORS.lightGrey });
    page.drawLine({ start: { x, y: yTop - 16 }, end: { x: x + availW, y: yTop - 16 }, thickness: 0.65, color: COLORS.borderGrey });
    page.drawRectangle({ x, y: yTop - 16, width: 2.5, height: 16, color: COLORS.red });
    page.drawText(sanitizeWinAnsi(spec.caption), { x: x + 9, y: yTop - 11.2, size: 7.7, font: fonts.fontBold, color: COLORS.black });
  }

  const by = yTop - captionH - 10 - boxH;
  nodes.forEach((nd, i) => {
    const bx = x + padX + i * (boxW + gap);
    drawArchNode(page, fonts, nd, { x: bx, y: by, w: boxW, h: boxH });
    if (i < n - 1) {
      const ax1 = bx + boxW;
      const ax2 = bx + boxW + gap;
      const ay = by + boxH / 2;
      page.drawLine({ start: { x: ax1, y: ay }, end: { x: ax2, y: ay }, thickness: 0.9, color: COLORS.lineBlack });
      drawArrowHead(page, ax1, ay, ax2, ay, "filled", COLORS.lineBlack, 4.7);
      if (nd.arrowLabel) drawBadgeLabel(page, nd.arrowLabel, (ax1 + ax2) / 2, ay + 8.5, fonts, 5.8, COLORS.muted);
    }
  });
  if (spec.note) {
    page.drawText(sanitizeWinAnsi(spec.note), { x: x + padX, y: yBot + 7.5, size: 6.7, font: fonts.fontRegular, color: COLORS.muted });
  }
  return frameH;
}

function drawSequenceDiagram(page, fonts, spec, x, yTop, availW) {
  const actors = spec.actors || [];
  const messages = spec.messages || [];
  const captionH = spec.caption ? 16 : 0;
  const actorH = 22;
  const msgStep = 19.5;
  const bodyH = Math.max(54, messages.length * msgStep + 18);
  const frameH = captionH + 9 + actorH + bodyH + 9;
  const yBot = yTop - frameH;

  page.drawRectangle({ x, y: yBot, width: availW, height: frameH, color: COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 0.85 });
  if (spec.caption) {
    page.drawRectangle({ x, y: yTop - 16, width: availW, height: 16, color: COLORS.lightGrey });
    page.drawLine({ start: { x, y: yTop - 16 }, end: { x: x + availW, y: yTop - 16 }, thickness: 0.65, color: COLORS.borderGrey });
    page.drawRectangle({ x, y: yTop - 16, width: 2.5, height: 16, color: COLORS.red });
    page.drawText(sanitizeWinAnsi(spec.caption), { x: x + 9, y: yTop - 11.2, size: 7.7, font: fonts.fontBold, color: COLORS.black });
  }

  const n = Math.max(1, actors.length);
  const boxW = Math.min(115, n > 1 ? Math.max(66, (availW - 44) / n - 12) : 120);
  const topActorY = yTop - captionH - 9;
  const xs = actors.map((_, i) => (n > 1 ? x + 22 + boxW / 2 + i * ((availW - 44 - boxW) / (n - 1)) : x + availW / 2));

  for (let i = 0; i < n; i++) {
    drawDashedLine(page, xs[i], topActorY - actorH, xs[i], yBot + 8, 0.7, COLORS.borderGrey, 3, 3);
    page.drawRectangle({
      x: xs[i] - boxW / 2,
      y: topActorY - actorH,
      width: boxW,
      height: actorH,
      color: COLORS.lightGrey,
      borderColor: i === 0 ? COLORS.red : COLORS.lineBlack,
      borderWidth: 0.85,
    });
    const label = sanitizeWinAnsi(actors[i]);
    let fs = 7.1;
    while (fs > 5.4 && fonts.fontBold.widthOfTextAtSize(label, fs) > boxW - 8) fs -= 0.35;
    const lw = fonts.fontBold.widthOfTextAtSize(label, fs);
    page.drawText(label, { x: xs[i] - lw / 2, y: topActorY - actorH / 2 - 2.2, size: fs, font: fonts.fontBold, color: COLORS.black });
  }

  let my = topActorY - actorH - 16;
  messages.forEach((m, idx) => {
    const x1 = xs[m.from];
    const x2 = xs[m.to];
    const col = m.highlight ? COLORS.red : COLORS.lineBlack;
    if (m.ret) drawDashedLine(page, x1, my, x2, my, 0.85, col);
    else page.drawLine({ start: { x: x1, y: my }, end: { x: x2, y: my }, thickness: 0.9, color: col });
    drawArrowHead(page, x1, my, x2, my, m.ret ? "open" : "filled", col, 4.8);
    const midX = (x1 + x2) / 2;
    drawBadgeLabel(page, `${idx + 1}. ${m.label}`, midX, my + 6.5, fonts, 6.2, m.highlight ? COLORS.red : COLORS.black);
    my -= msgStep;
  });

  return frameH;
}

function drawHldCoverPage(page, fonts, cfg, tocPageMap) {
  const { fontRegular, fontBold } = fonts;
  const frameX = 18;
  const frameY = 18;
  const frameW = PAGE_W - 36;
  const frameH = PAGE_H - 36;

  page.drawRectangle({ x: frameX, y: frameY, width: frameW, height: frameH, color: COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 1.1 });
  page.drawRectangle({ x: frameX, y: frameY + frameH - 4, width: frameW, height: 4, color: COLORS.red });

  const leftX = frameX + 28;
  const leftW = 330;
  const divX = leftX + leftW + 24;
  const rightX = divX + 24;
  const rightW = frameX + frameW - rightX - 24;

  page.drawLine({ start: { x: divX, y: frameY + 24 }, end: { x: divX, y: frameY + frameH - 24 }, thickness: 0.85, color: COLORS.borderGrey });

  let ly = frameY + frameH - 48;
  page.drawText("BEE", { x: leftX, y: ly, size: 22, font: fontBold, color: COLORS.black });
  const beeW = fontBold.widthOfTextAtSize("BEE", 22);
  page.drawText("NEXT", { x: leftX + beeW, y: ly, size: 22, font: fontBold, color: COLORS.red });
  page.drawLine({ start: { x: leftX, y: ly - 13 }, end: { x: leftX + leftW, y: ly - 13 }, thickness: 0.8, color: COLORS.borderGrey });

  ly -= 42;
  const cat = sanitizeWinAnsi("SYSTEM DESIGN - HLD");
  const catW = fontBold.widthOfTextAtSize(cat, 8.2) + 18;
  page.drawRectangle({ x: leftX, y: ly - 5, width: catW, height: 18, color: COLORS.lightGrey, borderColor: COLORS.borderGrey, borderWidth: 0.75 });
  page.drawText(cat, { x: leftX + 9, y: ly + 1, size: 8.2, font: fontBold, color: COLORS.red });

  if (cfg.moduleTag) {
    const mt = sanitizeWinAnsi(cfg.moduleTag);
    const mx = leftX + catW + 8;
    const mw = fontBold.widthOfTextAtSize(mt, 8.2) + 14;
    if (mx + mw <= leftX + leftW) {
      page.drawRectangle({ x: mx, y: ly - 5, width: mw, height: 18, color: COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 0.75 });
      page.drawText(mt, { x: mx + 7, y: ly + 1, size: 8.2, font: fontBold, color: COLORS.black });
    }
  }

  ly -= 38;
  for (const tl of wrapText(cfg.title, fontBold, 22.5, leftW)) {
    page.drawText(tl, { x: leftX, y: ly, size: 22.5, font: fontBold, color: COLORS.black });
    ly -= 27;
  }
  if (cfg.subtitle) {
    ly -= 4;
    for (const sl of wrapText(cfg.subtitle, fontRegular, 10.0, leftW)) {
      page.drawText(sl, { x: leftX, y: ly, size: 10.0, font: fontRegular, color: COLORS.darkText });
      ly -= 14.2;
    }
  }

  ly -= 10;
  page.drawRectangle({ x: leftX, y: ly, width: 48, height: 2.8, color: COLORS.red });

  const outcomes = cfg.keyOutcomes || [];
  if (outcomes.length > 0) {
    const innerW = leftW - 22;
    const lines = [];
    for (const b of outcomes.slice(0, 5)) {
      wrapText(b, fontRegular, 8.3, innerW - 10).forEach((line, idx) => lines.push({ line, dot: idx === 0 }));
    }
    const lineH = 11.4;
    const boxH = 26 + lines.length * lineH + 6;
    const boxY = frameY + 48;
    if (ly - 14 > boxY + boxH) {
      page.drawRectangle({ x: leftX, y: boxY, width: leftW, height: boxH, color: COLORS.lightGrey, borderColor: COLORS.borderGrey, borderWidth: 0.75 });
      page.drawRectangle({ x: leftX, y: boxY, width: 3, height: boxH, color: COLORS.red });
      page.drawText("WHAT YOU WILL LEARN", { x: leftX + 12, y: boxY + boxH - 14, size: 7.8, font: fontBold, color: COLORS.red });
      let sy = boxY + boxH - 27;
      for (const e of lines) {
        if (e.dot) page.drawCircle({ x: leftX + 15, y: sy + 2.5, size: 1.65, color: COLORS.red });
        page.drawText(e.line, { x: leftX + 22, y: sy, size: 8.3, font: fontRegular, color: COLORS.black });
        sy -= lineH;
      }
    }
  }

  page.drawText("BeeNext Technical Notes - High-Level Design Series", { x: leftX, y: frameY + 20, size: 8.1, font: fontRegular, color: COLORS.muted });

  // TOC panel
  const tocTopY = frameY + frameH - 36;
  const tocBotY = frameY + 46;
  page.drawRectangle({ x: rightX, y: tocBotY, width: rightW, height: tocTopY - tocBotY, color: COLORS.lightGrey, borderColor: COLORS.borderGrey, borderWidth: 0.85 });
  page.drawText("INSIDE THIS GUIDE", { x: rightX + 18, y: tocTopY - 22, size: 9.0, font: fontBold, color: COLORS.black });
  page.drawLine({ start: { x: rightX + 16, y: tocTopY - 30 }, end: { x: rightX + rightW - 16, y: tocTopY - 30 }, thickness: 0.75, color: COLORS.borderGrey });

  const items = cfg.tocItems || [];
  const availH = tocTopY - 40 - (tocBotY + 12);
  const useTwoCols = items.length > 9;
  const numCols = useTwoCols ? 2 : 1;
  const colW = useTwoCols ? (rightW - 32 - 10) / 2 : rightW - 32;
  const rowsCount = Math.ceil(items.length / numCols);
  const rowStep = rowsCount > 0 ? Math.min(34, availH / rowsCount) : 28;
  const cardH = Math.max(20, rowStep - 5.5);

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const colIdx = useTwoCols ? i % 2 : 0;
    const rowIdx = useTwoCols ? Math.floor(i / 2) : i;
    const ix = rightX + 16 + colIdx * (colW + 10);
    const iyTop = tocTopY - 42 - rowIdx * rowStep;
    if (iyTop - cardH < tocBotY + 6) break;

    page.drawRectangle({ x: ix, y: iyTop - cardH, width: colW, height: cardH, color: COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 0.7 });
    const numTxt = String(i + 1).padStart(2, "0");
    page.drawRectangle({ x: ix + 7, y: iyTop - cardH + (cardH - 13.5) / 2, width: 21, height: 13.5, color: COLORS.lightGrey, borderColor: COLORS.borderGrey, borderWidth: 0.5 });
    const nw = fontBold.widthOfTextAtSize(numTxt, 7.4);
    page.drawText(numTxt, { x: ix + 7 + (21 - nw) / 2, y: iyTop - cardH + (cardH - 5.4) / 2, size: 7.4, font: fontBold, color: COLORS.red });

    const pgNum = it.sectionId && tocPageMap[it.sectionId];
    const metaTxt = pgNum ? `p. ${String(pgNum).padStart(2, "0")}` : "";
    const metaW = metaTxt ? fontRegular.widthOfTextAtSize(metaTxt, 7.7) + 12 : 8;
    let label = sanitizeWinAnsi(it.title);
    const maxLW = colW - 36 - metaW;
    while (label.length > 4 && fontBold.widthOfTextAtSize(label, 8.4) > maxLW) {
      label = label.slice(0, -4).trim() + "...";
    }
    page.drawText(label, { x: ix + 35, y: iyTop - cardH + (cardH - 6.0) / 2, size: 8.4, font: fontBold, color: COLORS.black });
    if (metaTxt) {
      page.drawText(metaTxt, { x: ix + colW - metaW + 3, y: iyTop - cardH + (cardH - 5.6) / 2, size: 7.7, font: fontRegular, color: COLORS.muted });
    }
  }
}

class HldLayoutWriter {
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
    if (b.id && !["banner", "heading", "callout", "calc", "qa", "arch", "flow", "sequence"].includes(b.type)) {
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
        this.drawText(b.text, b.size || 8.35, b.gapAfter ?? 3.8);
        break;
      case "bullets":
        this.drawBullets(b.items || [], b.size || 8.15);
        break;
      case "callout":
        this.drawCallout(b.title, b.text || "", b.items, Boolean(b.fullWidth), b.id);
        break;
      case "calc":
        this.drawCalc(b.title, b.steps || [], Boolean(b.fullWidth), b.id);
        break;
      case "qa":
        this.drawQa(b.items || [], Boolean(b.fullWidth), b.id);
        break;
      case "code":
        this.drawCode(b.code, b.title || "Example", Boolean(b.fullWidth), b.fontSize);
        break;
      case "table":
        this.drawTable(b.headers, b.rows, b.colWidths, Boolean(b.fullWidth), b.fontSize);
        break;
      case "arch":
        this.drawDiagram(drawArchDiagram, b, b.fullWidth !== false);
        break;
      case "flow":
        this.drawDiagram(drawFlowDiagram, b, b.fullWidth !== false);
        break;
      case "sequence":
        this.drawDiagram(drawSequenceDiagram, b, b.fullWidth !== false);
        break;
      default:
        break;
    }
  }

  drawBanner(title, subtitle, sectionId, fullWidth) {
    const w = fullWidth ? CONTENT_W : COL_W;
    const tLines = wrapText(title, this.fonts.fontBold, fullWidth ? 11.8 : 10.4, w - 18);
    const sLines = subtitle ? wrapText(subtitle, this.fonts.fontRegular, 7.95, w - 18) : [];
    const boxH = tLines.length * 13.5 + sLines.length * 10.2 + 10;

    if (fullWidth) this.ensureFullWidthRow(boxH + 26);
    else this.ensureColSpace(boxH + 28);
    this.recordSection(sectionId);

    const x = fullWidth ? MARGIN_X : this.colX;
    this.page.drawRectangle({ x, y: this.y - boxH, width: w, height: boxH, color: COLORS.lightGrey, borderColor: COLORS.borderGrey, borderWidth: 0.75 });
    this.page.drawRectangle({ x, y: this.y - boxH, width: 3.5, height: boxH, color: COLORS.red });

    let ty = this.y - 14;
    for (const tl of tLines) {
      this.page.drawText(tl, { x: x + 11, y: ty, size: fullWidth ? 11.8 : 10.4, font: this.fonts.fontBold, color: COLORS.black });
      ty -= 13.5;
    }
    for (const sl of sLines) {
      this.page.drawText(sl, { x: x + 11, y: ty, size: 7.95, font: this.fonts.fontRegular, color: COLORS.muted });
      ty -= 10.2;
    }
    this.y -= boxH + 8;
    this.recordContent(fullWidth ? boxH * 1.4 : boxH);
    if (fullWidth) {
      this.col = 0;
      this.colTopY = this.y;
      this.colMinY = this.y;
    }
  }

  drawHeading(text, useRed = false, sectionId = null) {
    const lines = wrapText(text, this.fonts.fontBold, 9.0, COL_W);
    this.ensureColSpace(lines.length * 11.6 + 22);
    this.recordSection(sectionId);
    const x = this.colX;
    for (const l of lines) {
      this.page.drawText(l, { x, y: this.y - 8.6, size: 9.0, font: this.fonts.fontBold, color: useRed ? COLORS.red : COLORS.black });
      this.y -= 11.5;
    }
    this.page.drawLine({ start: { x, y: this.y - 0.5 }, end: { x: x + COL_W, y: this.y - 0.5 }, thickness: useRed ? 0.85 : 0.55, color: useRed ? COLORS.red : COLORS.borderGrey });
    this.y -= 6;
    this.recordContent(18);
  }

  drawText(text, size = 8.35, gapAfter = 3.8) {
    const lineH = size + 3.1;
    for (const l of wrapRichText(text, this.fonts, size, COL_W)) {
      this.ensureColSpace(lineH);
      if (l) drawRichLine(this.page, l, this.colX, this.y - size, size, this.fonts, COLORS.black);
      this.y -= lineH;
      this.recordContent(lineH);
    }
    this.y -= gapAfter;
  }

  drawBullets(items, size = 8.15) {
    const lineH = size + 2.85;
    for (const item of items) {
      const lines = wrapRichText(item, this.fonts, size, COL_W - 13);
      this.ensureColSpace(Math.min(lines.length, 2) * lineH);
      this.page.drawCircle({ x: this.colX + 4, y: this.y - size + 2.4, size: 1.65, color: COLORS.red });
      for (const l of lines) {
        this.ensureColSpace(lineH);
        drawRichLine(this.page, l, this.colX + 11, this.y - size, size, this.fonts, COLORS.black);
        this.y -= lineH;
        this.recordContent(lineH);
      }
      this.y -= 2.3;
    }
    this.y -= 2;
  }

  drawCallout(title, text, items, fullWidth, sectionId = null) {
    const w = fullWidth ? CONTENT_W : COL_W;
    const padX = 10;
    const innerW = w - padX * 2 - 2;
    const tLines = text ? wrapRichText(text, this.fonts, 8.0, innerW) : [];
    const bLines = (items || []).map((it) => wrapRichText(it, this.fonts, 7.9, innerW - 11));
    const h = 17 + tLines.length * 10.4 + bLines.reduce((s, l) => s + l.length * 10.2 + 1.8, 0) + 5;

    if (fullWidth) this.ensureFullWidthRow(h + 6);
    else this.ensureColSpace(h + 5);
    this.recordSection(sectionId);

    const x = fullWidth ? MARGIN_X : this.colX;
    this.page.drawRectangle({ x, y: this.y - h, width: w, height: h, color: COLORS.lightGrey, borderColor: COLORS.borderGrey, borderWidth: 0.75 });
    this.page.drawRectangle({ x, y: this.y - h, width: 2.8, height: h, color: COLORS.red });
    this.page.drawText(sanitizeWinAnsi(title.toUpperCase()), { x: x + padX, y: this.y - 11.8, size: 7.4, font: this.fonts.fontBold, color: COLORS.red });
    let cy = this.y - 22;
    for (const tl of tLines) {
      drawRichLine(this.page, tl, x + padX, cy, 8.0, this.fonts, COLORS.black);
      cy -= 10.4;
    }
    for (const bl of bLines) {
      this.page.drawCircle({ x: x + padX + 3.5, y: cy + 2.3, size: 1.45, color: COLORS.red });
      for (const l of bl) {
        drawRichLine(this.page, l, x + padX + 10, cy, 7.9, this.fonts, COLORS.black);
        cy -= 10.2;
      }
      cy -= 1.8;
    }
    this.y -= h + 7;
    this.recordContent(fullWidth ? h * 1.4 : h);
    if (fullWidth) {
      this.col = 0;
      this.colTopY = this.y;
      this.colMinY = this.y;
    }
  }

  drawCalc(title, steps, fullWidth, sectionId = null) {
    const w = fullWidth ? CONTENT_W : COL_W;
    const fSize = 7.25;
    const lineH = 10.0;
    const padX = 10;
    const lines = steps.flatMap((s) => wrapCodeLine(s, this.fonts.fontCode, fSize, w - padX * 2));
    const hdrH = 16;
    const boxH = hdrH + lines.length * lineH + 8;

    if (fullWidth) this.ensureFullWidthRow(boxH + 6);
    else this.ensureColSpace(boxH + 5);
    this.recordSection(sectionId);

    const x = fullWidth ? MARGIN_X : this.colX;
    this.page.drawRectangle({ x, y: this.y - boxH, width: w, height: boxH, color: COLORS.codeBg, borderColor: COLORS.borderGrey, borderWidth: 0.75 });
    this.page.drawRectangle({ x, y: this.y - hdrH, width: w, height: hdrH, color: COLORS.codeHeader });
    this.page.drawLine({ start: { x, y: this.y - hdrH }, end: { x: x + w, y: this.y - hdrH }, thickness: 0.65, color: COLORS.borderGrey });
    this.page.drawRectangle({ x, y: this.y - boxH, width: 2.5, height: boxH, color: COLORS.red });
    this.page.drawText(sanitizeWinAnsi(title), { x: x + padX, y: this.y - 11.2, size: 7.4, font: this.fonts.fontBold, color: COLORS.black });
    let cy = this.y - hdrH - fSize - 2.5;
    for (const l of lines) {
      if (l) this.page.drawText(l, { x: x + padX, y: cy, size: fSize, font: this.fonts.fontCode, color: COLORS.black });
      cy -= lineH;
    }
    this.y -= boxH + 7;
    this.recordContent(fullWidth ? boxH * 1.4 : boxH);
    if (fullWidth) {
      this.col = 0;
      this.colTopY = this.y;
      this.colMinY = this.y;
    }
  }

  drawQa(items, fullWidth, sectionId = null) {
    this.recordSection(sectionId);
    const w = fullWidth ? CONTENT_W : COL_W;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const qLines = wrapRichText(`Q${i + 1}: ${it.q}`, this.fonts, 8.2, w - 16);
      const aLines = wrapRichText(it.a, this.fonts, 7.95, w - 16);
      const cardH = qLines.length * 10.6 + aLines.length * 10.3 + 12;
      if (fullWidth) this.ensureFullWidthRow(cardH + 5);
      else this.ensureColSpace(cardH + 5);

      const x = fullWidth ? MARGIN_X : this.colX;
      this.page.drawRectangle({ x, y: this.y - cardH, width: w, height: cardH, color: COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 0.7 });
      this.page.drawRectangle({ x, y: this.y - cardH, width: 2.6, height: cardH, color: COLORS.red });

      let cy = this.y - 11.5;
      for (const ql of qLines) {
        drawRichLine(this.page, ql, x + 9, cy, 8.2, this.fonts, COLORS.black);
        cy -= 10.6;
      }
      cy -= 1.2;
      for (const al of aLines) {
        drawRichLine(this.page, al, x + 9, cy, 7.95, this.fonts, COLORS.darkText);
        cy -= 10.3;
      }
      this.y -= cardH + 5.5;
      this.recordContent(fullWidth ? cardH * 1.4 : cardH);
      if (fullWidth) {
        this.col = 0;
        this.colTopY = this.y;
        this.colMinY = this.y;
      }
    }
  }

  drawCode(code, title, fullWidth, customSize) {
    const w = fullWidth ? CONTENT_W : COL_W;
    const fSize = customSize || (fullWidth ? 7.05 : 6.75);
    const lineH = fSize + 2.05;
    const padX = 9;
    const wrapped = sanitizeWinAnsi(code).replace(/\t/g, "  ").split("\n").flatMap((l) => wrapCodeLine(l, this.fonts.fontCode, fSize, w - padX * 2));
    let offset = 0;
    while (offset < wrapped.length) {
      const hdrH = 15;
      const minLines = Math.min(wrapped.length - offset, 6);
      const minBox = hdrH + minLines * lineH + 8;
      if (fullWidth) this.ensureFullWidthRow(minBox);
      else if (this.y - minBox < FLOW_MIN_Y) this.nextColOrPage();
      const availLines = Math.max(1, Math.floor((this.y - FLOW_MIN_Y - hdrH - 8) / lineH));
      const chunk = wrapped.slice(offset, offset + availLines);
      const boxH = hdrH + chunk.length * lineH + 6;
      const x = fullWidth ? MARGIN_X : this.colX;

      this.page.drawRectangle({ x, y: this.y - boxH, width: w, height: boxH, color: COLORS.codeBg, borderColor: COLORS.borderGrey, borderWidth: 0.75 });
      this.page.drawRectangle({ x, y: this.y - hdrH, width: w, height: hdrH, color: COLORS.codeHeader });
      this.page.drawLine({ start: { x, y: this.y - hdrH }, end: { x: x + w, y: this.y - hdrH }, thickness: 0.65, color: COLORS.borderGrey });
      this.page.drawRectangle({ x, y: this.y - boxH, width: 2.5, height: boxH, color: COLORS.red });
      this.page.drawText(sanitizeWinAnsi(offset === 0 ? title : `${title} (cont.)`), { x: x + padX, y: this.y - 10.6, size: 7.3, font: this.fonts.fontBold, color: COLORS.black });
      let cy = this.y - hdrH - fSize - 2.3;
      for (const cl of chunk) {
        if (cl) this.page.drawText(cl, { x: x + padX, y: cy, size: fSize, font: this.fonts.fontCode, color: COLORS.black });
        cy -= lineH;
      }
      this.y -= boxH + 6.5;
      this.recordContent(fullWidth ? boxH * 1.4 : boxH);
      offset += chunk.length;
    }
    if (fullWidth) {
      this.col = 0;
      this.colTopY = this.y;
      this.colMinY = this.y;
    }
  }

  drawTable(headers, rows, customWidths, fullWidth, customSize) {
    const w = fullWidth ? CONTENT_W : COL_W;
    const fSize = customSize || (fullWidth ? 7.55 : 7.15);
    const nCols = headers.length;
    const colWidths = customWidths
      ? (() => { const s = customWidths.reduce((a, b) => a + b, 0); return customWidths.map((cw) => (cw / s) * w); })()
      : Array.from({ length: nCols }, () => w / nCols);

    const padX = 5.5;
    const hWrap = headers.map((h, i) => wrapText(String(h), this.fonts.fontBold, fSize, colWidths[i] - padX * 2));
    const hH = Math.max(1, ...hWrap.map((l) => l.length)) * (fSize + 2.2) + 5.5;
    const rWrap = rows.map((r) => r.map((c, i) => wrapText(String(c).replace(/`/g, "").replace(/\*\*/g, ""), this.fonts.fontRegular, fSize - 0.15, colWidths[i] - padX * 2)));
    const rH = rWrap.map((rw) => Math.max(1, ...rw.map((l) => l.length)) * (fSize + 2.15) + 5.0);

    let idx = 0;
    while (idx < rows.length) {
      if (fullWidth) this.ensureFullWidthRow(hH + rH[idx] + 5);
      else if (this.y - (hH + rH[idx] + 5) < FLOW_MIN_Y) this.nextColOrPage();
      const x = fullWidth ? MARGIN_X : this.colX;

      this.page.drawRectangle({ x, y: this.y - hH, width: w, height: hH, color: COLORS.lightGrey, borderColor: COLORS.borderGrey, borderWidth: 0.75 });
      this.page.drawLine({ start: { x, y: this.y - hH }, end: { x: x + w, y: this.y - hH }, thickness: 1.2, color: COLORS.red });
      let cx = x;
      for (let c = 0; c < nCols; c++) {
        let ty = this.y - fSize - 2.3;
        for (const hl of hWrap[c]) {
          this.page.drawText(hl, { x: cx + padX, y: ty, size: fSize, font: this.fonts.fontBold, color: COLORS.black });
          ty -= fSize + 2.2;
        }
        cx += colWidths[c];
      }
      this.y -= hH;
      this.recordContent(fullWidth ? hH * 1.4 : hH);

      while (idx < rows.length && this.y - rH[idx] >= FLOW_MIN_Y) {
        const rh = rH[idx];
        this.page.drawRectangle({ x, y: this.y - rh, width: w, height: rh, color: idx % 2 === 1 ? COLORS.zebraGrey : COLORS.white, borderColor: COLORS.borderGrey, borderWidth: 0.6 });
        let rcx = x;
        for (let c = 0; c < nCols; c++) {
          let rty = this.y - fSize - 2.0;
          for (const rl of rWrap[idx][c]) {
            this.page.drawText(rl, { x: rcx + padX, y: rty, size: fSize - 0.15, font: this.fonts.fontRegular, color: COLORS.black });
            rty -= fSize + 2.15;
          }
          rcx += colWidths[c];
        }
        this.y -= rh;
        this.recordContent(fullWidth ? rh * 1.4 : rh);
        idx++;
      }
      this.y -= 6.5;
    }
    if (fullWidth) {
      this.col = 0;
      this.colTopY = this.y;
      this.colMinY = this.y;
    }
  }

  drawDiagram(drawer, block, fullWidth) {
    const w = fullWidth ? CONTENT_W : COL_W;
    const estH = (block.height || (block.type === "sequence" ? (block.messages?.length || 4) * 19.5 + 65 : block.type === "flow" ? 76 : 175)) + (block.caption ? 16 : 0) + (block.note ? 14 : 0) + 14;
    if (fullWidth) this.ensureFullWidthRow(estH + 6);
    else this.ensureColSpace(estH + 5);
    this.recordSection(block.id);
    const x = fullWidth ? MARGIN_X : this.colX;
    const usedH = drawer(this.page, this.fonts, block, x, this.y, w);
    this.y -= usedH + 7;
    this.recordContent(fullWidth ? usedH * 1.4 : usedH);
    if (fullWidth) {
      this.col = 0;
      this.colTopY = this.y;
      this.colMinY = this.y;
    }
  }
}

export async function renderHldPdf(cfg) {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`BeeNext - ${cfg.title}`);
  pdfDoc.setAuthor("BeeNext");
  pdfDoc.setSubject("System Design - High-Level Design Notes");

  const fonts = await embedStandardFonts(pdfDoc);
  const pages = [];
  const coverPage = createWhite16x9Page(pdfDoc, pages);

  const writer = new HldLayoutWriter(pdfDoc, pages, fonts);
  for (const block of cfg.blocks || []) {
    writer.drawBlock(block);
  }

  drawHldCoverPage(coverPage, fonts, cfg, writer.sectionPages);

  stampHeadersAndFooters16x9(pages, fonts, {
    headerRight: sanitizeWinAnsi(`SYSTEM DESIGN - HLD  |  ${cfg.title.toUpperCase()}`),
    footerLeft: "BeeNext Official Study Notes - High-Level Design",
    skipCoverHeader: true,
  });

  const bytes = await pdfDoc.save();
  const pageCount = pages.length;

  const sparsePages = [];
  for (let i = 1; i < pageCount; i++) {
    const used = writer.pageUsage.get(i) || 0;
    if (used < 140) sparsePages.push({ page: i + 1, used: Math.round(used) });
  }
  const missingToc = (cfg.tocItems || []).filter((t) => !writer.sectionPages[t.sectionId]).map((t) => t.sectionId);

  return { bytes, pageCount, sparsePages, missingToc, sectionPages: writer.sectionPages };
}
