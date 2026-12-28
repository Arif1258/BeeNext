import { sanitizePdfConfig } from "./sanitizePdfConfig.mjs";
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
  sanitizeWinAnsi,
  wrapText,
  wrapCodeLine,
  embedStandardFonts,
  createWhite16x9Page,
  stampHeadersAndFooters16x9,
} from "./beenextPdf16x9.mjs";

/**
 * Strictly Red, Black, White & Subtle Light Grey palette (matching BeeNext spec).
 */
export const JP_COLORS = {
  red: rgb(0.84, 0.1, 0.18), // #D61A2E
  redSoftBg: rgb(0.99, 0.95, 0.95), // ultra-subtle tint for callout strips (still red/white family)
  black: rgb(0.06, 0.07, 0.09), // #0F1217
  darkText: rgb(0.15, 0.16, 0.19),
  muted: rgb(0.38, 0.4, 0.44),
  white: rgb(1, 1, 1),
  lightGrey: rgb(0.96, 0.96, 0.97),
  zebraGrey: rgb(0.985, 0.985, 0.99),
  borderGrey: rgb(0.83, 0.84, 0.86),
};

const RIGHT_X = MARGIN_X + COL_W + COL_GAP;
const DIVIDER_X = MARGIN_X + COL_W + COL_GAP / 2;

/**
 * Theme-matched monochrome/red vector emblem evoking Juspay's geometric broken-ring
 * directional payment-flow icon + clean uppercase "JUSPAY" wordmark.
 */
export function drawJuspayLogo(page, fontBold, x, y, scale = 1, { showSub = false, subLabel = "SRE TRACK" } = {}) {
  const s = scale;
  const cx = x + 11 * s;
  const cy = y + 6.5 * s;
  const r = 9.5 * s;

  // Outer geometric emblem tile (dark rounded-feel square outline + inner dynamic chevron loop)
  page.drawRectangle({
    x,
    y: y - 4 * s,
    width: 22 * s,
    height: 22 * s,
    color: JP_COLORS.black,
    borderColor: JP_COLORS.red,
    borderWidth: 1.0 * s,
  });

  // Broken ring stylized flow arcs (drawn cleanly via vector line segments / circle cutouts)
  page.drawCircle({
    x: cx,
    y: cy,
    size: r * 0.72,
    borderColor: JP_COLORS.white,
    borderWidth: 2.0 * s,
  });
  // Cut diagonal opening top-right to suggest broken flow ring
  page.drawRectangle({
    x: cx + 1.2 * s,
    y: cy + 1.2 * s,
    width: 6.5 * s,
    height: 6.5 * s,
    color: JP_COLORS.black,
  });
  // Directional red forward arrow chevron
  page.drawLine({
    start: { x: cx - 2.2 * s, y: cy - 2.2 * s },
    end: { x: cx + 4.8 * s, y: cy + 4.8 * s },
    thickness: 2.0 * s,
    color: JP_COLORS.red,
  });
  page.drawLine({
    start: { x: cx + 0.8 * s, y: cy + 5.1 * s },
    end: { x: cx + 5.0 * s, y: cy + 5.1 * s },
    thickness: 1.7 * s,
    color: JP_COLORS.red,
  });
  page.drawLine({
    start: { x: cx + 5.0 * s, y: cy + 0.9 * s },
    end: { x: cx + 5.0 * s, y: cy + 5.1 * s },
    thickness: 1.7 * s,
    color: JP_COLORS.red,
  });

  // Crisp bold uppercase wordmark
  page.drawText("JUS", {
    x: x + 28 * s,
    y: y + 1.2 * s,
    size: 13.5 * s,
    font: fontBold,
    color: JP_COLORS.black,
  });
  const jusW = fontBold.widthOfTextAtSize("JUS", 13.5 * s);
  page.drawText("PAY", {
    x: x + 28 * s + jusW,
    y: y + 1.2 * s,
    size: 13.5 * s,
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
  const size = 6.9;
  const pw = fontBold.widthOfTextAtSize(txt, size) + 12;
  const px = xRight - pw;
  page.drawRectangle({
    x: px,
    y: yMid - 4.5,
    width: pw,
    height: 13.5,
    color: redText ? JP_COLORS.redSoftBg : JP_COLORS.lightGrey,
    borderColor: redText ? JP_COLORS.red : JP_COLORS.borderGrey,
    borderWidth: 0.65,
  });
  page.drawText(txt, {
    x: px + 6,
    y: yMid,
    size,
    font: fontBold,
    color: redText ? JP_COLORS.red : JP_COLORS.black,
  });
  return pw;
}

/**
 * Custom diagram primitives (strictly Red, Black, White, Light Grey).
 */
function drawNodeBox(page, fonts, x, y, w, h, title, sub = "", { accent = false } = {}) {
  page.drawRectangle({
    x,
    y,
    width: w,
    height: h,
    color: accent ? JP_COLORS.redSoftBg : JP_COLORS.lightGrey,
    borderColor: accent ? JP_COLORS.red : JP_COLORS.black,
    borderWidth: accent ? 1.1 : 0.8,
  });
  if (accent) {
    page.drawRectangle({ x, y: y + h - 3, width: w, height: 3, color: JP_COLORS.red });
  }
  const tSafe = sanitizeWinAnsi(title);
  const tSize = 7.4;
  const tLines = wrapText(tSafe, fonts.fontBold, tSize, w - 8).slice(0, 2);
  const subLines = sub ? wrapText(sanitizeWinAnsi(sub), fonts.fontRegular, 6.4, w - 8).slice(0, 2) : [];
  const totalTextH = tLines.length * 8.6 + (subLines.length ? subLines.length * 7.6 + 2 : 0);
  let ty = y + h / 2 + totalTextH / 2 - 6.8;
  for (const tl of tLines) {
    const tw = fonts.fontBold.widthOfTextAtSize(tl, tSize);
    page.drawText(tl, {
      x: x + (w - tw) / 2,
      y: ty,
      size: tSize,
      font: fonts.fontBold,
      color: accent ? JP_COLORS.red : JP_COLORS.black,
    });
    ty -= 8.6;
  }
  ty -= 1;
  for (const sl of subLines) {
    const sw = fonts.fontRegular.widthOfTextAtSize(sl, 6.4);
    page.drawText(sl, {
      x: x + (w - sw) / 2,
      y: ty,
      size: 6.4,
      font: fonts.fontRegular,
      color: JP_COLORS.muted,
    });
    ty -= 7.6;
  }
}

function drawArrowH(page, x1, x2, y, { red = false } = {}) {
  const color = red ? JP_COLORS.red : JP_COLORS.black;
  page.drawLine({ start: { x: x1, y }, end: { x: x2, y }, thickness: 0.9, color });
  const dir = x2 >= x1 ? 1 : -1;
  page.drawLine({
    start: { x: x2, y },
    end: { x: x2 - dir * 4.5, y: y + 2.8 },
    thickness: 0.9,
    color,
  });
  page.drawLine({
    start: { x: x2, y },
    end: { x: x2 - dir * 4.5, y: y - 2.8 },
    thickness: 0.9,
    color,
  });
}

function drawArrowV(page, x, y1, y2, { red = false } = {}) {
  const color = red ? JP_COLORS.red : JP_COLORS.black;
  page.drawLine({ start: { x, y: y1 }, end: { x, y: y2 }, thickness: 0.9, color });
  const dir = y2 >= y1 ? 1 : -1;
  page.drawLine({
    start: { x, y: y2 },
    end: { x: x - 2.6, y: y2 - dir * 4.2 },
    thickness: 0.9,
    color,
  });
  page.drawLine({
    start: { x, y: y2 },
    end: { x: x + 2.6, y: y2 - dir * 4.2 },
    thickness: 0.9,
    color,
  });
}

/**
 * Draw compact vector diagram blocks inside a column or full width.
 */
export function drawCustomDiagram(page, fonts, spec, x, topY, availW) {
  const h = spec.height || 104;
  page.drawRectangle({
    x,
    y: topY - h,
    width: availW,
    height: h,
    color: JP_COLORS.white,
    borderColor: JP_COLORS.borderGrey,
    borderWidth: 0.85,
  });
  page.drawRectangle({
    x,
    y: topY - 19,
    width: availW,
    height: 19,
    color: JP_COLORS.lightGrey,
    borderColor: JP_COLORS.borderGrey,
    borderWidth: 0.75,
  });
  page.drawRectangle({ x, y: topY - 19, width: 3, height: 19, color: JP_COLORS.red });
  page.drawText(sanitizeWinAnsi(spec.title), {
    x: x + 9,
    y: topY - 12.5,
    size: 7.7,
    font: fonts.fontBold,
    color: JP_COLORS.black,
  });
  if (spec.tag) {
    drawBadge(page, fonts.fontBold, x + availW - 7, topY - 10.5, spec.tag, { redText: true });
  }

  const innerX = x + 10;
  const innerW = availW - 20;
  const bodyTop = topY - 24;
  const bodyBot = topY - h + (spec.caption ? 16 : 8);
  const bodyH = bodyTop - bodyBot;
  const midY = bodyBot + bodyH / 2;

  if (spec.kind === "pipeline") {
    const steps = spec.steps || [];
    const n = steps.length;
    const gap = 14;
    const bw = (innerW - gap * (n - 1)) / n;
    const bh = Math.min(48, bodyH - 4);
    for (let i = 0; i < n; i++) {
      const bx = innerX + i * (bw + gap);
      drawNodeBox(page, fonts, bx, midY - bh / 2, bw, bh, steps[i].title, steps[i].sub, {
        accent: Boolean(steps[i].accent),
      });
      if (i < n - 1) {
        drawArrowH(page, bx + bw + 2, bx + bw + gap - 2, midY, { red: Boolean(steps[i].accent) });
      }
    }
  } else if (spec.kind === "dual-web-osi") {
    // Question context only: two websites receiving concurrent requests (no answer!)
    const col1W = 86;
    const col2W = 104;
    const col3W = 112;
    const gap = (innerW - col1W - col2W - col3W) / 2;
    const x1 = innerX;
    const x2 = x1 + col1W + gap;
    const x3 = x2 + col2W + gap;
    drawNodeBox(page, fonts, x1, midY + 5, col1W, 28, "Client A", "Concurrent Req");
    drawNodeBox(page, fonts, x1, midY - 33, col1W, 28, "Client B", "Concurrent Req");
    drawNodeBox(page, fonts, x2, midY - 24, col2W, 48, "Shared Host / Net", "OSI Layers L1-L7?", {
      accent: true,
    });
    drawNodeBox(page, fonts, x3, midY + 5, col3W, 28, "Website 1", "Response ?");
    drawNodeBox(page, fonts, x3, midY - 33, col3W, 28, "Website 2", "Response ?");
    drawArrowH(page, x1 + col1W + 2, x2 - 2, midY + 14);
    drawArrowH(page, x1 + col1W + 2, x2 - 2, midY - 14);
    drawArrowH(page, x2 + col2W + 2, x3 - 2, midY + 14, { red: true });
    drawArrowH(page, x2 + col2W + 2, x3 - 2, midY - 14, { red: true });
  } else if (spec.kind === "k8s-topology") {
    // Context topology only for experienced SRE scenario questions (no solutions!)
    const n = 4;
    const gap = 16;
    const bw = (innerW - gap * (n - 1)) / n;
    const x0 = innerX;
    const x1 = x0 + bw + gap;
    const x2 = x1 + bw + gap;
    const x3 = x2 + bw + gap;
    drawNodeBox(page, fonts, x0, midY - 22, bw, 44, "Traffic / LB", "HTTPS Ingress");
    drawNodeBox(page, fonts, x1, midY - 22, bw, 44, "Hybrid K8s", "Cloud + On-Prem", { accent: true });
    drawNodeBox(page, fonts, x2, midY + 4, bw, 28, "Svc Pods / IDP", "Deploy / Scale");
    drawNodeBox(page, fonts, x2, midY - 32, bw, 28, "Cache / Queue", "Latency Path");
    drawNodeBox(page, fonts, x3, midY - 22, bw, 44, "Primary / Replica", "DB Cluster");
    drawArrowH(page, x0 + bw + 2, x1 - 2, midY);
    drawArrowH(page, x1 + bw + 2, x2 - 2, midY + 14, { red: true });
    drawArrowH(page, x1 + bw + 2, x2 - 2, midY - 14);
    drawArrowH(page, x2 + bw + 2, x3 - 2, midY + 6);
    drawArrowH(page, x2 + bw + 2, x3 - 2, midY - 8);
  } else if (spec.kind === "funnel") {
    const stages = spec.stages || [];
    const n = stages.length;
    const rowH = Math.min(20, (bodyH - 4) / n - 3);
    let cy = bodyTop - 4;
    for (let i = 0; i < n; i++) {
      const st = stages[i];
      const frac = Math.max(0.24, st.ratio ?? 1 - i * 0.2);
      const barW = (innerW - 140) * frac;
      const bx = innerX + ((innerW - 140) - barW) / 2;
      page.drawRectangle({
        x: bx,
        y: cy - rowH,
        width: barW,
        height: rowH,
        color: st.accent ? JP_COLORS.red : JP_COLORS.black,
      });
      const valTxt = sanitizeWinAnsi(st.count);
      const vw = fonts.fontBold.widthOfTextAtSize(valTxt, 7.2);
      page.drawText(valTxt, {
        x: bx + (barW - vw) / 2,
        y: cy - rowH / 2 - 2.6,
        size: 7.2,
        font: fonts.fontBold,
        color: JP_COLORS.white,
      });
      page.drawText(sanitizeWinAnsi(st.label), {
        x: innerX + innerW - 132,
        y: cy - rowH / 2 - 2.6,
        size: 7.1,
        font: fonts.fontBold,
        color: JP_COLORS.black,
      });
      cy -= rowH + 4;
    }
  } else if (spec.kind === "nary-tree") {
    // Generic N-ary tree illustration for state-locking interview context ONLY (zero hints!)
    const rootX = innerX + innerW / 2;
    const rootY = bodyTop - 16;
    const l1Ys = bodyBot + 36;
    const l2Ys = bodyBot + 8;
    const l1Xs = [rootX - 108, rootX, rootX + 108];
    const l2Xs = [
      [l1Xs[0] - 32, l1Xs[0] + 32],
      [l1Xs[1] - 30, l1Xs[1] + 30],
      [l1Xs[2] - 32, l1Xs[2] + 32],
    ];
    for (const cx of l1Xs) {
      page.drawLine({
        start: { x: rootX, y: rootY - 9 },
        end: { x: cx, y: l1Ys + 9 },
        thickness: 0.9,
        color: JP_COLORS.muted,
      });
    }
    for (let i = 0; i < 3; i++) {
      for (const lx of l2Xs[i]) {
        page.drawLine({
          start: { x: l1Xs[i], y: l1Ys - 9 },
          end: { x: lx, y: l2Ys + 8 },
          thickness: 0.85,
          color: JP_COLORS.muted,
        });
      }
    }
    const drawNode = (nx, ny, lbl, accent = false) => {
      page.drawCircle({
        x: nx,
        y: ny,
        size: 10.5,
        color: accent ? JP_COLORS.redSoftBg : JP_COLORS.lightGrey,
        borderColor: accent ? JP_COLORS.red : JP_COLORS.black,
        borderWidth: accent ? 1.2 : 0.85,
      });
      const tw = fonts.fontBold.widthOfTextAtSize(lbl, 6.8);
      page.drawText(lbl, {
        x: nx - tw / 2,
        y: ny - 2.4,
        size: 6.8,
        font: fonts.fontBold,
        color: accent ? JP_COLORS.red : JP_COLORS.black,
      });
    };
    drawNode(rootX, rootY, "Root", true);
    drawNode(l1Xs[0], l1Ys, "N1");
    drawNode(l1Xs[1], l1Ys, "N2", true);
    drawNode(l1Xs[2], l1Ys, "N3");
    const leaves = ["A", "B", "C", "D", "E", "F"];
    let idx = 0;
    for (let i = 0; i < 3; i++) {
      for (const lx of l2Xs[i]) {
        drawNode(lx, l2Ys, leaves[idx++]);
      }
    }
  } else if (spec.kind === "timeline") {
    const phases = spec.phases || [];
    const n = phases.length;
    const lineY = midY + 4;
    page.drawLine({
      start: { x: innerX + 20, y: lineY },
      end: { x: innerX + innerW - 20, y: lineY },
      thickness: 1.5,
      color: JP_COLORS.black,
    });
    const span = innerW - 40;
    for (let i = 0; i < n; i++) {
      const px = innerX + 20 + (n === 1 ? span / 2 : (i / (n - 1)) * span);
      const p = phases[i];
      page.drawCircle({
        x: px,
        y: lineY,
        size: 5.2,
        color: p.accent ? JP_COLORS.red : JP_COLORS.white,
        borderColor: p.accent ? JP_COLORS.red : JP_COLORS.black,
        borderWidth: 1.2,
      });
      const tw = fonts.fontBold.widthOfTextAtSize(sanitizeWinAnsi(p.title), 6.8);
      page.drawText(sanitizeWinAnsi(p.title), {
        x: Math.max(innerX, Math.min(innerX + innerW - tw, px - tw / 2)),
        y: lineY + 10,
        size: 6.8,
        font: fonts.fontBold,
        color: p.accent ? JP_COLORS.red : JP_COLORS.black,
      });
      const sw = fonts.fontRegular.widthOfTextAtSize(sanitizeWinAnsi(p.sub), 6.2);
      page.drawText(sanitizeWinAnsi(p.sub), {
        x: Math.max(innerX, Math.min(innerX + innerW - sw, px - sw / 2)),
        y: lineY - 14,
        size: 6.2,
        font: fonts.fontRegular,
        color: JP_COLORS.muted,
      });
    }
  } else if (spec.kind === "concurrency-flow") {
    const bw = 96;
    const gap = (innerW - bw * 3) / 2;
    const x0 = innerX;
    const x1 = x0 + bw + gap;
    const x2 = x1 + bw + gap;
    drawNodeBox(page, fonts, x0, midY + 4, bw, 28, "Part A Code", "Single-Threaded");
    drawNodeBox(page, fonts, x0, midY - 32, bw, 28, "1:1 Grilling", "Edge Cases / Scale");
    drawNodeBox(page, fonts, x1, midY - 24, bw, 48, "Part B Hackathon", "Multi-Threaded ?", {
      accent: true,
    });
    drawNodeBox(page, fonts, x2, midY - 24, bw, 48, "Final Panels", "OS / Net / Culture");
    drawArrowH(page, x0 + bw + 2, x1 - 2, midY + 12, { red: true });
    drawArrowH(page, x0 + bw + 2, x1 - 2, midY - 12);
    drawArrowH(page, x1 + bw + 2, x2 - 2, midY, { red: true });
  } else if (spec.kind === "functional-graph") {
    // Directed pseudo-tree illustration (each node out-degree <= 1) — context ONLY, zero hints!
    const nodes = [
      { id: "0", x: innerX + 36, y: midY + 18, accent: false },
      { id: "1", x: innerX + 106, y: midY + 18, accent: true },
      { id: "2", x: innerX + 186, y: midY + 18, accent: false },
      { id: "3", x: innerX + 246, y: midY - 18, accent: true },
      { id: "4", x: innerX + 146, y: midY - 18, accent: false },
      { id: "5", x: innerX + 332, y: midY + 2, accent: false },
    ];
    const edges = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 1],
      [5, 3],
    ];
    for (const [u, v] of edges) {
      const a = nodes[u];
      const b = nodes[v];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 1;
      const sx = a.x + (dx / d) * 12;
      const sy = a.y + (dy / d) * 12;
      const ex = b.x - (dx / d) * 12;
      const ey = b.y - (dy / d) * 12;
      page.drawLine({ start: { x: sx, y: sy }, end: { x: ex, y: ey }, thickness: 0.9, color: JP_COLORS.black });
      const ang = Math.atan2(dy, dx);
      page.drawLine({
        start: { x: ex, y: ey },
        end: { x: ex - 4.2 * Math.cos(ang - 0.5), y: ey - 4.2 * Math.sin(ang - 0.5) },
        thickness: 0.9,
        color: JP_COLORS.red,
      });
      page.drawLine({
        start: { x: ex, y: ey },
        end: { x: ex - 4.2 * Math.cos(ang + 0.5), y: ey - 4.2 * Math.sin(ang + 0.5) },
        thickness: 0.9,
        color: JP_COLORS.red,
      });
    }
    for (const nd of nodes) {
      page.drawCircle({
        x: nd.x,
        y: nd.y,
        size: 10,
        color: nd.accent ? JP_COLORS.redSoftBg : JP_COLORS.lightGrey,
        borderColor: nd.accent ? JP_COLORS.red : JP_COLORS.black,
        borderWidth: nd.accent ? 1.15 : 0.85,
      });
      const tw = fonts.fontBold.widthOfTextAtSize(nd.id, 7.2);
      page.drawText(nd.id, { x: nd.x - tw / 2, y: nd.y - 2.5, size: 7.2, font: fonts.fontBold, color: nd.accent ? JP_COLORS.red : JP_COLORS.black });
    }
    page.drawText("Each node has <= 1 exit edge", {
      x: innerX + innerW - 118,
      y: midY - 30,
      size: 6.1,
      font: fonts.fontBold,
      color: JP_COLORS.muted,
    });
  }

  if (spec.caption) {
    page.drawText(sanitizeWinAnsi(spec.caption), {
      x: innerX,
      y: topY - h + 5.5,
      size: 6.5,
      font: fonts.fontRegular,
      color: JP_COLORS.muted,
    });
  }
}

/**
 * Draw Juspay Cover Slide with BOTH BeeNext branding AND Juspay vector logo,
 * a prominent Report-Type / Verification Notice box, and dynamic TOC with exact page numbers!
 */
function drawJuspayCover(page, fonts, cfg, tocPageRefs) {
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
  const leftW = 350;
  const divX = leftX + leftW + 22;
  const rightX = divX + 22;
  const rightW = frameX + frameW - rightX - 24;

  page.drawLine({
    start: { x: divX, y: frameY + 22 },
    end: { x: divX, y: frameY + frameH - 22 },
    thickness: 1,
    color: JP_COLORS.borderGrey,
  });

  // Top Dual Branding Row: BeeNext | Juspay Logo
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
  drawJuspayLogo(page, fontBold, leftX + 106, ly + 1, 0.92, {
    showSub: true,
    subLabel: cfg.logoSub || "SRE TRACK",
  });

  page.drawLine({
    start: { x: leftX, y: ly - 14 },
    end: { x: leftX + leftW, y: ly - 14 },
    thickness: 1,
    color: JP_COLORS.borderGrey,
  });

  // Category tag pill
  ly -= 40;
  const catTxt = sanitizeWinAnsi(cfg.categoryLabel.toUpperCase());
  const catW = Math.min(leftW, fontBold.widthOfTextAtSize(catTxt, 7.6) + 16);
  page.drawRectangle({
    x: leftX,
    y: ly - 5,
    width: catW,
    height: 17,
    color: JP_COLORS.lightGrey,
    borderColor: JP_COLORS.borderGrey,
    borderWidth: 0.75,
  });
  page.drawText(catTxt, { x: leftX + 8, y: ly + 0.5, size: 7.6, font: fontBold, color: JP_COLORS.red });

  // Title
  ly -= 30;
  const titleLines = wrapText(cfg.title, fontBold, 19.5, leftW);
  for (const tl of titleLines) {
    page.drawText(tl, { x: leftX, y: ly, size: 19.5, font: fontBold, color: JP_COLORS.black });
    ly -= 23.5;
  }

  // Subtitle
  ly -= 4;
  const subLines = wrapText(cfg.subtitle, fontRegular, 9.5, leftW);
  for (const sl of subLines) {
    page.drawText(sl, { x: leftX, y: ly, size: 9.5, font: fontRegular, color: JP_COLORS.darkText });
    ly -= 13;
  }

  // Short red bar
  ly -= 6;
  page.drawRectangle({ x: leftX, y: ly, width: 54, height: 3, color: JP_COLORS.red });
  ly -= 18;

  // Report Badge Strip (Firsthand / Timeline / Secondhand + Questions-Only)
  if (cfg.reportTypeBadge) {
    const rbTxt = sanitizeWinAnsi(cfg.reportTypeBadge);
    const rbW = Math.min(leftW, fontBold.widthOfTextAtSize(rbTxt, 7.3) + 14);
    page.drawRectangle({
      x: leftX,
      y: ly - 14,
      width: rbW,
      height: 16,
      color: JP_COLORS.redSoftBg,
      borderColor: JP_COLORS.red,
      borderWidth: 0.75,
    });
    page.drawText(rbTxt, { x: leftX + 7, y: ly - 9.2, size: 7.3, font: fontBold, color: JP_COLORS.red });
    ly -= 24;
  }

  // Quick Stats Strip on Cover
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
        size: 11,
        font: fontBold,
        color: i === 0 ? JP_COLORS.red : JP_COLORS.black,
      });
      page.drawText(sanitizeWinAnsi(st.label), {
        x: sx + 7,
        y: ly - 25.5,
        size: 6.4,
        font: fontBold,
        color: JP_COLORS.muted,
      });
    }
    ly -= 42;
  }

  // Notice Box (Strictly Questions-Only + Source Type)
  const nLines = wrapText(sanitizeWinAnsi(cfg.noticeText), fontRegular, 7.7, leftW - 18);
  const nH = 21 + nLines.length * 10.2;
  const nY = Math.max(frameY + 42, ly - nH);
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
  page.drawText(sanitizeWinAnsi(cfg.noticeTitle || "VERIFICATION & FORMAT NOTICE"), {
    x: leftX + 9,
    y: nY + nH - 12.5,
    size: 7.3,
    font: fontBold,
    color: JP_COLORS.red,
  });
  let ny = nY + nH - 23.5;
  for (const nl of nLines) {
    page.drawText(nl, { x: leftX + 9, y: ny, size: 7.7, font: fontRegular, color: JP_COLORS.black });
    ny -= 10.2;
  }

  page.drawText(sanitizeWinAnsi(cfg.footerLeft || "BEENEXT  |  Juspay SRE Preparation Track"), {
    x: leftX,
    y: frameY + 20,
    size: 7.8,
    font: fontRegular,
    color: JP_COLORS.muted,
  });

  // RIGHT PANEL: Dynamic Table of Contents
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
    start: { x: rightX + 14, y: tocTopY - 29 },
    end: { x: rightX + rightW - 14, y: tocTopY - 29 },
    thickness: 0.75,
    color: JP_COLORS.borderGrey,
  });

  const availH = tocTopY - 38 - (tocBotY + 12);
  const items = cfg.tocEntries || [];
  const step = Math.min(34, availH / Math.max(1, items.length));
  const cardH = Math.max(20, step - 5);

  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    const iyTop = tocTopY - 38 - i * step;
    if (iyTop - cardH < tocBotY + 6) break;
    page.drawRectangle({
      x: rightX + 14,
      y: iyTop - cardH,
      width: rightW - 28,
      height: cardH,
      color: JP_COLORS.white,
      borderColor: JP_COLORS.borderGrey,
      borderWidth: 0.7,
    });
    const numStr = sanitizeWinAnsi(it.num);
    page.drawRectangle({
      x: rightX + 20,
      y: iyTop - cardH + (cardH - 14) / 2,
      width: 24,
      height: 14,
      color: it.isActual ? JP_COLORS.red : JP_COLORS.lightGrey,
      borderColor: it.isActual ? JP_COLORS.red : JP_COLORS.borderGrey,
      borderWidth: 0.5,
    });
    const nw = fontBold.widthOfTextAtSize(numStr, 7.2);
    page.drawText(numStr, {
      x: rightX + 20 + (24 - nw) / 2,
      y: iyTop - cardH + (cardH - 6.2) / 2,
      size: 7.2,
      font: fontBold,
      color: it.isActual ? JP_COLORS.white : JP_COLORS.red,
    });

    const pNum = tocPageRefs[it.id] ? `p. ${tocPageRefs[it.id]}` : "";
    const metaTxt = it.meta ? `${it.meta}  |  ${pNum}` : pNum;
    const metaW = fontBold.widthOfTextAtSize(metaTxt, 6.9) + 10;
    const maxTitleW = rightW - 28 - 44 - metaW;
    let tTitle = sanitizeWinAnsi(it.label);
    while (tTitle.length > 4 && fontBold.widthOfTextAtSize(tTitle, 8.1) > maxTitleW) {
      tTitle = tTitle.slice(0, -4).trim() + "...";
    }
    page.drawText(tTitle, {
      x: rightX + 51,
      y: iyTop - cardH + (cardH - 6.6) / 2,
      size: 8.1,
      font: fontBold,
      color: JP_COLORS.black,
    });
    page.drawText(metaTxt, {
      x: rightX + rightW - 18 - metaW + 4,
      y: iyTop - cardH + (cardH - 6.0) / 2,
      size: 6.9,
      font: fontBold,
      color: it.isActual ? JP_COLORS.red : JP_COLORS.muted,
    });
  }
}

/**
 * Rich Two-Column Flow for Juspay SRE Preparation PDFs.
 * Supports: section banners, provenance divider banners (Actual vs Practice),
 * metadata/comparison tables, diagrams, numbered question cards/items, coding specs (NO solutions!),
 * and source links.
 */
class JuspayFlow {
  constructor(pdfDoc, pages, fonts) {
    this.pdfDoc = pdfDoc;
    this.pages = pages;
    this.fonts = fonts;
    this.col = 0;
    this.y = TOP_Y;
    this.page = createWhite16x9Page(pdfDoc, pages);
    drawColDivider(this.page);
    this.pageRefs = {};
  }

  get colX() {
    return MARGIN_X + this.col * (COL_W + COL_GAP);
  }

  get pageNum() {
    return this.pages.length;
  }

  newPage() {
    this.page = createWhite16x9Page(this.pdfDoc, this.pages);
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

  ensure(h) {
    if (this.y - h < MIN_Y) this.nextCol();
  }

  recordRef(id) {
    if (id && !this.pageRefs[id]) {
      this.pageRefs[id] = this.pageNum;
    }
  }

  drawSectionBanner(id, secNum, title, subtitle = "", { isActual = false, badge = "" } = {}) {
    const tText = sanitizeWinAnsi(secNum ? `${secNum}. ${title}` : title);
    const titleLines = wrapText(tText, this.fonts.fontBold, 9.8, COL_W - 18 - (badge ? 84 : 0));
    const subLines = subtitle ? wrapText(sanitizeWinAnsi(subtitle), this.fonts.fontRegular, 7.3, COL_W - 16) : [];
    const boxH = titleLines.length * 11.8 + (subLines.length ? subLines.length * 9.5 + 3 : 0) + 12;
    this.ensure(boxH + 28);
    this.recordRef(id);

    const x = this.colX;
    this.page.drawRectangle({
      x,
      y: this.y - boxH,
      width: COL_W,
      height: boxH,
      color: isActual ? JP_COLORS.redSoftBg : JP_COLORS.lightGrey,
      borderColor: isActual ? JP_COLORS.red : JP_COLORS.borderGrey,
      borderWidth: isActual ? 0.9 : 0.75,
    });
    this.page.drawRectangle({
      x,
      y: this.y - boxH,
      width: 3.5,
      height: boxH,
      color: isActual ? JP_COLORS.red : JP_COLORS.black,
    });

    let ty = this.y - 13.5;
    for (const tl of titleLines) {
      this.page.drawText(tl, {
        x: x + 10,
        y: ty,
        size: 9.8,
        font: this.fonts.fontBold,
        color: isActual ? JP_COLORS.red : JP_COLORS.black,
      });
      ty -= 11.8;
    }
    if (badge) {
      drawBadge(this.page, this.fonts.fontBold, x + COL_W - 7, this.y - 12.2, badge, {
        redText: isActual,
      });
    }
    if (subLines.length) {
      ty -= 1;
      for (const sl of subLines) {
        this.page.drawText(sl, {
          x: x + 10,
          y: ty,
          size: 7.3,
          font: this.fonts.fontRegular,
          color: JP_COLORS.muted,
        });
        ty -= 9.5;
      }
    }
    this.y -= boxH + 7;
  }

  drawSubHeading(text, { color = JP_COLORS.red } = {}) {
    const lines = wrapText(sanitizeWinAnsi(text), this.fonts.fontBold, 8.2, COL_W);
    this.ensure(lines.length * 10.5 + 18);
    const x = this.colX;
    for (const l of lines) {
      this.page.drawText(l, { x, y: this.y - 8, size: 8.2, font: this.fonts.fontBold, color });
      this.y -= 10.5;
    }
    this.page.drawLine({
      start: { x, y: this.y },
      end: { x: x + COL_W, y: this.y },
      thickness: 0.55,
      color: JP_COLORS.borderGrey,
    });
    this.y -= 6;
  }

  drawCallout(title, body, { accent = false } = {}) {
    const lines = wrapText(sanitizeWinAnsi(body), this.fonts.fontRegular, 7.6, COL_W - 20);
    const h = 16 + lines.length * 10 + 7;
    this.ensure(h + 6);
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
      y: this.y - 11.5,
      size: 7.3,
      font: this.fonts.fontBold,
      color: JP_COLORS.red,
    });
    let ty = this.y - 22.5;
    for (const l of lines) {
      this.page.drawText(l, { x: x + 9, y: ty, size: 7.6, font: this.fonts.fontRegular, color: JP_COLORS.black });
      ty -= 10;
    }
    this.y -= h + 7;
  }

  drawTable(headers, rows, widths = null) {
    const numCols = headers.length;
    const colWidths = widths
      ? (() => {
          const s = widths.reduce((a, b) => a + b, 0);
          return widths.map((w) => (w / s) * COL_W);
        })()
      : Array.from({ length: numCols }, () => COL_W / numCols);
    const padX = 6;
    const hWrap = headers.map((h, i) => wrapText(sanitizeWinAnsi(h), this.fonts.fontBold, 7.2, colWidths[i] - padX * 2));
    const hdrH = Math.max(1, ...hWrap.map((a) => a.length)) * 9.2 + 7;
    const rWrap = rows.map((r) =>
      r.map((cell, i) => wrapText(sanitizeWinAnsi(cell), i === 0 ? this.fonts.fontBold : this.fonts.fontRegular, 7.15, colWidths[i] - padX * 2))
    );
    const rH = rWrap.map((rw) => Math.max(1, ...rw.map((a) => a.length)) * 9.3 + 6.5);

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
        thickness: 1.25,
        color: JP_COLORS.red,
      });
      let cx = x;
      for (let c = 0; c < numCols; c++) {
        let ty = this.y - 10;
        for (const hl of hWrap[c]) {
          this.page.drawText(hl, { x: cx + padX, y: ty, size: 7.2, font: this.fonts.fontBold, color: JP_COLORS.black });
          ty -= 9.2;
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
          let ty = this.y - 9.8;
          for (const rl of rWrap[idx][c]) {
            this.page.drawText(rl, {
              x: rcx + padX,
              y: ty,
              size: 7.15,
              font: c === 0 ? this.fonts.fontBold : this.fonts.fontRegular,
              color: JP_COLORS.black,
            });
            ty -= 9.3;
          }
          rcx += colWidths[c];
        }
        this.y -= rh;
        idx++;
      }
      this.y -= 7;
    }
  }

  drawDiagram(spec) {
    const h = spec.height || 104;
    this.ensure(h + 8);
    drawCustomDiagram(this.page, this.fonts, spec, this.colX, this.y, COL_W);
    this.y -= h + 8;
  }

  drawQuestion(numLabel, text, { subLabel = "", isActual = false, followUps = [] } = {}) {
    const qFontSize = 7.75;
    const qLineH = 10.1;
    const numW = 24;
    const qLines = wrapText(sanitizeWinAnsi(text), this.fonts.fontRegular, qFontSize, COL_W - numW - 14);
    const fuWrapped = followUps.map((f) =>
      wrapText(sanitizeWinAnsi(`Follow-up: ${f}`), this.fonts.fontRegular, 7.15, COL_W - numW - 22)
    );
    const subH = subLabel ? 9.5 : 0;
    const fuH = fuWrapped.reduce((acc, a) => acc + a.length * 9.3 + 2, 0);
    const cardH = Math.max(19, subH + qLines.length * qLineH + fuH + 9);

    this.ensure(cardH + 4);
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
    // Left badge column
    this.page.drawRectangle({
      x,
      y: this.y - cardH,
      width: numW,
      height: cardH,
      color: isActual ? JP_COLORS.red : JP_COLORS.lightGrey,
      borderColor: isActual ? JP_COLORS.red : JP_COLORS.borderGrey,
      borderWidth: 0.5,
    });
    const nw = this.fonts.fontBold.widthOfTextAtSize(numLabel, 6.8);
    this.page.drawText(numLabel, {
      x: x + (numW - nw) / 2,
      y: this.y - 11.5,
      size: 6.8,
      font: this.fonts.fontBold,
      color: isActual ? JP_COLORS.white : JP_COLORS.red,
    });

    let ty = this.y - 11.5;
    if (subLabel) {
      this.page.drawText(sanitizeWinAnsi(subLabel.toUpperCase()), {
        x: x + numW + 7,
        y: ty + 1,
        size: 6.2,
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
      this.page.drawCircle({ x: x + numW + 10.5, y: ty + 2.3, size: 1.3, color: JP_COLORS.red });
      for (const fl of fw) {
        this.page.drawText(fl, {
          x: x + numW + 15,
          y: ty,
          size: 7.15,
          font: this.fonts.fontRegular,
          color: JP_COLORS.darkText,
        });
        ty -= 9.3;
      }
    }

    this.y -= cardH + 3.8;
  }

  drawCodingSpec(spec) {
    // Strictly problem statement + rules + constraints + sample I/O ONLY (zero solutions/hints!)
    const padX = 8;
    const innerW = COL_W - padX * 2;
    const stmtLines = wrapText(sanitizeWinAnsi(spec.statement), this.fonts.fontRegular, 7.2, innerW);
    const ruleLines = (spec.rules || []).flatMap((r) =>
      wrapText(sanitizeWinAnsi(`- ${r}`), this.fonts.fontRegular, 6.95, innerW - 4)
    );
    const constraintLines = (spec.constraints || []).flatMap((c) =>
      wrapText(sanitizeWinAnsi(`- ${c}`), this.fonts.fontCode, 6.5, innerW - 4)
    );
    const sampleBlocks = (spec.samples || []).map((s) => ({
      label: s.label,
      inLines: wrapCodeLine(sanitizeWinAnsi(s.input), this.fonts.fontCode, 6.55, innerW - 38),
      outLines: wrapCodeLine(sanitizeWinAnsi(s.output), this.fonts.fontCodeBold, 6.55, innerW - 42),
    }));

    const hdrH = 18;
    const sampleH = sampleBlocks.reduce(
      (acc, sb) => acc + 9.5 + sb.inLines.length * 8.0 + sb.outLines.length * 8.0 + 4.5,
      0
    );
    const totalH =
      hdrH +
      7 +
      stmtLines.length * 8.9 +
      (ruleLines.length ? 9 + ruleLines.length * 8.4 : 0) +
      (constraintLines.length ? 9 + constraintLines.length * 7.8 : 0) +
      (sampleH ? 6 + sampleH : 0) +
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
      y: this.y - 12,
      size: 7.9,
      font: this.fonts.fontBold,
      color: JP_COLORS.black,
    });
    drawBadge(this.page, this.fonts.fontBold, x + COL_W - 6, this.y - 10.5, spec.tag || "PRACTICE", {
      redText: true,
    });

    let ty = this.y - hdrH - 9.5;
    for (const sl of stmtLines) {
      this.page.drawText(sl, { x: x + padX, y: ty, size: 7.2, font: this.fonts.fontRegular, color: JP_COLORS.black });
      ty -= 8.9;
    }
    if (ruleLines.length) {
      ty -= 2;
      this.page.drawText("RULES:", { x: x + padX, y: ty, size: 6.45, font: this.fonts.fontBold, color: JP_COLORS.red });
      ty -= 7.8;
      for (const rl of ruleLines) {
        this.page.drawText(rl, { x: x + padX + 3, y: ty, size: 6.95, font: this.fonts.fontRegular, color: JP_COLORS.darkText });
        ty -= 8.4;
      }
    }
    if (constraintLines.length) {
      ty -= 2;
      this.page.drawText("CONSTRAINTS:", { x: x + padX, y: ty, size: 6.45, font: this.fonts.fontBold, color: JP_COLORS.red });
      ty -= 7.8;
      for (const cl of constraintLines) {
        this.page.drawText(cl, { x: x + padX + 3, y: ty, size: 6.5, font: this.fonts.fontCode, color: JP_COLORS.black });
        ty -= 7.8;
      }
    }
    if (sampleBlocks.length) {
      ty -= 2;
      for (const sb of sampleBlocks) {
        const bh = 9.5 + sb.inLines.length * 8.0 + sb.outLines.length * 8.0 + 3.5;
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
          y: ty - 3.5,
          size: 6.3,
          font: this.fonts.fontBold,
          color: JP_COLORS.muted,
        });
        let sy = ty - 11.2;
        this.page.drawText("In:", { x: x + padX + 5, y: sy, size: 6.55, font: this.fonts.fontBold, color: JP_COLORS.black });
        for (const il of sb.inLines) {
          this.page.drawText(il, { x: x + padX + 23, y: sy, size: 6.55, font: this.fonts.fontCode, color: JP_COLORS.black });
          sy -= 8.0;
        }
        this.page.drawText("Out:", { x: x + padX + 5, y: sy, size: 6.55, font: this.fonts.fontBold, color: JP_COLORS.red });
        for (const ol of sb.outLines) {
          this.page.drawText(ol, { x: x + padX + 26, y: sy, size: 6.55, font: this.fonts.fontCodeBold, color: JP_COLORS.red });
          sy -= 8.0;
        }
        ty -= bh + 3.5;
      }
    }
    this.y -= totalH + 5;
  }

  drawBullet(text, { accent = false } = {}) {
    const lines = wrapText(sanitizeWinAnsi(text), this.fonts.fontRegular, 7.55, COL_W - 14);
    this.ensure(lines.length * 10 + 3);
    const x = this.colX;
    this.page.drawCircle({
      x: x + 4,
      y: this.y - 5.4,
      size: 1.6,
      color: accent ? JP_COLORS.red : JP_COLORS.black,
    });
    for (const l of lines) {
      this.page.drawText(l, {
        x: x + 11,
        y: this.y - 8,
        size: 7.55,
        font: this.fonts.fontRegular,
        color: JP_COLORS.black,
      });
      this.y -= 10;
    }
    this.y -= 2.5;
  }
}

/**
 * Two-pass builder so the Cover Page TOC shows EXACT real page numbers!
 */
export async function createJuspaySrePdf(docCfg) {
  docCfg = sanitizePdfConfig(docCfg);
  const renderPass = async (pageRefsIn) => {
    const pdfDoc = await PDFDocument.create();
    pdfDoc.setTitle(docCfg.title);
    pdfDoc.setAuthor("BeeNext");
    pdfDoc.setSubject(docCfg.pdfSubject || "Juspay SRE Preparation - Questions Only");
    pdfDoc.setCreator("BeeNext PDF Engine");

    const fonts = await embedStandardFonts(pdfDoc);
    const pages = [];

    const cover = createWhite16x9Page(pdfDoc, pages);
    drawJuspayCover(cover, fonts, docCfg, pageRefsIn || {});

    const flow = new JuspayFlow(pdfDoc, pages, fonts);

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
        }
      }
    }

    // Stamp headers (with mini Juspay wordmark indicator on right) & footers
    stampHeadersAndFooters16x9(pages, fonts, {
      headerRight: `${docCfg.headerPrefix || "JUSPAY SRE"}  |  ${docCfg.headerShort}`,
      footerLeft: docCfg.footerBottom || "BEENEXT  |  Juspay SRE Preparation Series  |  Questions Only (No Solutions)",
      skipCoverHeader: true,
    });

    const bytes = await pdfDoc.save();
    return { bytes, pageCount: pages.length, pageRefs: flow.pageRefs };
  };

  // Pass 1 computes real page indices, Pass 2 writes exact TOC numbers
  const pass1 = await renderPass({});
  const pass2 = await renderPass(pass1.pageRefs);
  return {
    bytes: pass2.bytes,
    pageCount: pass2.pageCount,
    pageRefs: pass2.pageRefs,
  };
}
