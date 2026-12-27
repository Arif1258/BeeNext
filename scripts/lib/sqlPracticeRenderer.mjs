import { PDFDocument, rgb } from "pdf-lib";
import {
  PAGE_W,
  PAGE_H,
  embedStandardFonts,
  wrapText,
  wrapCodeLine,
} from "./beenextPdf16x9.mjs";

// Strictly WHITE background + RED and BLACK ONLY for text & lines.
const WHITE = rgb(1, 1, 1);
const RED = rgb(0.82, 0.08, 0.16);
const BLACK = rgb(0.04, 0.04, 0.04);

const MX = 34;
const CW = PAGE_W - MX * 2; // 892 pt
const TOP_Y = PAGE_H - 28; // 512 pt
const BOT_Y = 30; // reserve bottom for clean "Page N of 91"

function safeAscii(raw) {
  return String(raw ?? "")
    .replace(/\r\n/g, "\n")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/\u2022/g, "-")
    .replace(/\u2192/g, "->")
    .replace(/\u2190/g, "<-")
    .replace(/\u2264/g, "<=")
    .replace(/\u2265/g, ">=")
    .replace(/\u2260/g, "!=")
    .replace(/\u00D7/g, "x")
    .replace(/\u00F7/g, "/")
    .replace(/\u00B1/g, "+/-")
    .replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, " ");
}

function drawTableBox(page, fonts, table, x, topY, maxW, fontSize = 6.7) {
  const title = table.name ? safeAscii(table.name) : "";
  const headers = (table.columns || []).map((c) => safeAscii(c));
  const rows = (table.rows || []).map((r) => r.map((v) => (v === null ? "NULL" : safeAscii(v))));
  if (!headers.length) return 0;

  const padX = 5;
  // Proportional column widths bounded nicely so wide values don't clip
  const rawLens = headers.map((h, ci) => {
    const maxCell = Math.max(h.length, ...rows.map((r) => String(r[ci] ?? "").length), 3);
    return Math.min(34, maxCell);
  });
  const sumLen = rawLens.reduce((a, b) => a + b, 0) || 1;
  // Natural width cap so tiny 2-column tables don't stretch across entire 892pt screen
  const colWidths = rawLens.map((l) => Math.max(36, Math.min(220, (l / sumLen) * maxW)));
  const totalW = colWidths.reduce((a, b) => a + b, 0);
  const scale = totalW > maxW ? maxW / totalW : 1;
  const finalWidths = colWidths.map((cw) => cw * scale);
  const tableW = finalWidths.reduce((a, b) => a + b, 0);

  let y = topY;
  if (title) {
    page.drawText(title, { x, y: y - 7.5, size: fontSize + 0.4, font: fonts.fontBold, color: BLACK });
    y -= fontSize + 4.5;
  }

  const hdrWrap = headers.map((h, ci) => wrapText(h, fonts.fontBold, fontSize, finalWidths[ci] - padX * 2));
  const hdrH = Math.max(1, ...hdrWrap.map((l) => l.length)) * (fontSize + 1.8) + 4;
  page.drawRectangle({ x, y: y - hdrH, width: tableW, height: hdrH, color: WHITE, borderColor: BLACK, borderWidth: 0.75 });
  let cx = x;
  for (let ci = 0; ci < headers.length; ci++) {
    if (ci > 0) page.drawLine({ start: { x: cx, y }, end: { x: cx, y: y - hdrH }, thickness: 0.5, color: BLACK });
    let ty = y - fontSize - 1.5;
    for (const hl of hdrWrap[ci]) {
      page.drawText(hl, { x: cx + padX, y: ty, size: fontSize, font: fonts.fontBold, color: BLACK });
      ty -= fontSize + 1.8;
    }
    cx += finalWidths[ci];
  }
  y -= hdrH;

  for (const row of rows) {
    const rWrap = row.map((v, ci) => wrapText(String(v), fonts.fontCode, fontSize - 0.3, finalWidths[ci] - padX * 2));
    const rh = Math.max(1, ...rWrap.map((l) => l.length)) * (fontSize + 1.6) + 3.4;
    page.drawRectangle({ x, y: y - rh, width: tableW, height: rh, color: WHITE, borderColor: BLACK, borderWidth: 0.45 });
    let rcx = x;
    for (let ci = 0; ci < headers.length; ci++) {
      if (ci > 0) page.drawLine({ start: { x: rcx, y }, end: { x: rcx, y: y - rh }, thickness: 0.4, color: BLACK });
      let ty = y - fontSize - 1.1;
      for (const rl of rWrap[ci]) {
        page.drawText(rl, { x: rcx + padX, y: ty, size: fontSize - 0.3, font: fonts.fontCode, color: BLACK });
        ty -= fontSize + 1.6;
      }
      rcx += finalWidths[ci];
    }
    y -= rh;
  }

  return topY - y;
}

function measureTableBox(fonts, table, maxW, fontSize = 6.7) {
  const headers = (table.columns || []).map((c) => safeAscii(c));
  const rows = (table.rows || []).map((r) => r.map((v) => (v === null ? "NULL" : safeAscii(v))));
  if (!headers.length) return { w: 0, h: 0 };
  const padX = 5;
  const rawLens = headers.map((h, ci) => Math.min(34, Math.max(h.length, ...rows.map((r) => String(r[ci] ?? "").length), 3)));
  const sumLen = rawLens.reduce((a, b) => a + b, 0) || 1;
  const colWidths = rawLens.map((l) => Math.max(36, Math.min(220, (l / sumLen) * maxW)));
  const totalW = colWidths.reduce((a, b) => a + b, 0);
  const scale = totalW > maxW ? maxW / totalW : 1;
  const finalWidths = colWidths.map((cw) => cw * scale);
  const tableW = finalWidths.reduce((a, b) => a + b, 0);

  let h = table.name ? fontSize + 4.5 : 0;
  const hdrWrap = headers.map((hd, ci) => wrapText(hd, fonts.fontBold, fontSize, finalWidths[ci] - padX * 2));
  h += Math.max(1, ...hdrWrap.map((l) => l.length)) * (fontSize + 1.8) + 4;
  for (const row of rows) {
    const rWrap = row.map((v, ci) => wrapText(String(v), fonts.fontCode, fontSize - 0.3, finalWidths[ci] - padX * 2));
    h += Math.max(1, ...rWrap.map((l) => l.length)) * (fontSize + 1.6) + 3.4;
  }
  return { w: tableW, h };
}

function fitLayout(fonts, q) {
  // Try progressive clean density presets so every question fits effortlessly on 1 page without clipping!
  const presets = [
    { qSize: 8.6, sqlSize: 8.1, expSize: 8.0, tblSize: 6.7, gap: 9, lineAdd: 2.3 },
    { qSize: 8.1, sqlSize: 7.5, expSize: 7.6, tblSize: 6.2, gap: 7, lineAdd: 2.0 },
    { qSize: 7.6, sqlSize: 6.9, expSize: 7.2, tblSize: 5.8, gap: 5.5, lineAdd: 1.7 },
    { qSize: 7.1, sqlSize: 6.4, expSize: 6.8, tblSize: 5.4, gap: 4.5, lineAdd: 1.4 },
    { qSize: 6.8, sqlSize: 6.0, expSize: 6.5, tblSize: 5.0, gap: 3.8, lineAdd: 1.2 },
    { qSize: 6.4, sqlSize: 5.7, expSize: 6.2, tblSize: 4.7, gap: 3.2, lineAdd: 1.0 },
  ];

  const allTables = [
    ...(q.inputs || []).map((t) => ({ ...t, _kind: "in" })),
    ...(q.output ? [{ ...q.output, name: q.output.name || "Expected Output", _kind: "out" }] : []),
  ];

  for (const p of presets) {
    const titleH = 19;
    const stmtLines = wrapText(safeAscii(q.question), fonts.fontRegular, p.qSize, CW);
    const stmtH = stmtLines.length * (p.qSize + p.lineAdd);
    const sqlLines = safeAscii(q.sql).replace(/\t/g, "  ").split("\n").flatMap((l) => wrapCodeLine(l, fonts.fontCode, p.sqlSize, CW - 20));
    const sqlH = 12 + sqlLines.length * (p.sqlSize + p.lineAdd) + 8;
    const expLines = wrapText(safeAscii(q.explanation), fonts.fontRegular, p.expSize, CW);
    const expH = 11 + expLines.length * (p.expSize + p.lineAdd);
    const schemaLines = q.schema ? wrapText(safeAscii(`Schema: ${q.schema}`), fonts.fontRegular, p.expSize - 0.5, CW) : [];
    const schemaH = schemaLines.length ? schemaLines.length * (p.expSize + 1.4) + 3 : 0;

    // Pack tables into horizontal rows within CW (up to 4 across when narrow!)
    const tblGapX = 14;
    const colsPerRow = allTables.length >= 4 ? 4 : allTables.length === 3 ? 3 : 2;
    const tblMaxEach = Math.floor((CW - tblGapX * (colsPerRow - 1)) / colsPerRow);
    const tblRows = [];
    let curRow = [], curW = 0, curH = 0;
    for (const tb of allTables) {
      const m = measureTableBox(fonts, tb, Math.min(CW, Math.max(150, tblMaxEach)), p.tblSize);
      const addW = curRow.length ? tblGapX + m.w : m.w;
      if (curRow.length && curW + addW > CW) {
        tblRows.push({ items: curRow, h: curH });
        curRow = [{ tb, w: m.w }];
        curW = m.w;
        curH = m.h;
      } else {
        curRow.push({ tb, w: m.w });
        curW += addW;
        curH = Math.max(curH, m.h);
      }
    }
    if (curRow.length) tblRows.push({ items: curRow, h: curH });
    const tablesH = tblRows.length ? 11 + tblRows.reduce((s, r) => s + r.h + 5, 0) : 0;

    const totalH = titleH + stmtH + p.gap + sqlH + p.gap + expH + p.gap + schemaH + tablesH + 4;
    if (TOP_Y - totalH >= BOT_Y) {
      return { ...p, stmtLines, sqlLines, expLines, schemaLines, tblRows, totalH, colsPerRow };
    }
  }
  throw new Error(`Question ${q.num} (${q.title}) overflows even at smallest preset!`);
}

export async function renderSqlPracticePdf(questions) {
  if (questions.length !== 91) {
    throw new Error(`Expected exactly 91 SQL questions, got ${questions.length}`);
  }
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle("BeeNext - SQL Practice Questions with Answers");
  pdfDoc.setAuthor("BeeNext");
  pdfDoc.setSubject("SQL Practice Questions with Answers");

  const fonts = await embedStandardFonts(pdfDoc);
  const overflows = [];

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const page = pdfDoc.addPage([PAGE_W, PAGE_H]);
    page.drawRectangle({ x: 0, y: 0, width: PAGE_W, height: PAGE_H, color: WHITE });

    const lay = fitLayout(fonts, q);
    let y = TOP_Y;

    // 1. Question Header (RED ONLY)
    const headerTitle = safeAscii(`Question ${q.num}: ${q.title}`);
    const diffText = safeAscii(`${q.diff}${q.topic ? `  |  ${q.topic}` : ""}`);
    const diffW = fonts.fontBold.widthOfTextAtSize(diffText, 8.0);
    const maxTitleW = CW - diffW - 18;
    let titleSize = 13.8;
    while (titleSize > 10.2 && fonts.fontBold.widthOfTextAtSize(headerTitle, titleSize) > maxTitleW) {
      titleSize -= 0.4;
    }
    page.drawText(headerTitle, { x: MX, y: y - titleSize, size: titleSize, font: fonts.fontBold, color: RED });
    page.drawText(diffText, { x: MX + CW - diffW, y: y - 11.2, size: 8.0, font: fonts.fontBold, color: RED });
    y -= titleSize + 5;

    // 2. Question Statement (RED ONLY)
    for (const sl of lay.stmtLines) {
      page.drawText(sl, { x: MX, y: y - lay.qSize, size: lay.qSize, font: fonts.fontRegular, color: RED });
      y -= lay.qSize + lay.lineAdd;
    }

    // Thin black divider between Question (Red) and Answer (Black)
    y -= Math.max(2.5, lay.gap * 0.4);
    page.drawLine({ start: { x: MX, y }, end: { x: MX + CW, y }, thickness: 0.75, color: BLACK });
    y -= Math.max(4, lay.gap * 0.6);

    // 3. SQL Answer (BLACK ONLY, immediately below the question!)
    page.drawText("SQL Answer", { x: MX, y: y - 8.2, size: 8.2, font: fonts.fontBold, color: BLACK });
    y -= 11.5;
    const codeBoxH = lay.sqlLines.length * (lay.sqlSize + lay.lineAdd) + 8;
    page.drawRectangle({ x: MX, y: y - codeBoxH, width: CW, height: codeBoxH, color: WHITE, borderColor: BLACK, borderWidth: 0.8 });
    let cy = y - lay.sqlSize - 3.5;
    for (const cl of lay.sqlLines) {
      if (cl) page.drawText(cl, { x: MX + 10, y: cy, size: lay.sqlSize, font: fonts.fontCode, color: BLACK });
      cy -= lay.sqlSize + lay.lineAdd;
    }
    y -= codeBoxH + lay.gap;

    // 4. Short Beginner-Friendly Explanation (BLACK ONLY)
    page.drawText("Explanation", { x: MX, y: y - 7.9, size: 7.9, font: fonts.fontBold, color: BLACK });
    y -= 10.8;
    for (const el of lay.expLines) {
      page.drawText(el, { x: MX, y: y - lay.expSize, size: lay.expSize, font: fonts.fontRegular, color: BLACK });
      y -= lay.expSize + lay.lineAdd;
    }
    y -= lay.gap;

    // 5. Schema + Sample Input & Expected Output (BLACK ONLY)
    if (lay.schemaLines.length) {
      for (const sl of lay.schemaLines) {
        page.drawText(sl, { x: MX, y: y - (lay.expSize - 0.5), size: lay.expSize - 0.5, font: fonts.fontBold, color: BLACK });
        y -= lay.expSize + 1.4;
      }
      y -= 2.5;
    }

    if (lay.tblRows.length) {
      page.drawText("Sample Input & Expected Output", { x: MX, y: y - 7.5, size: 7.5, font: fonts.fontBold, color: BLACK });
      y -= 10.5;
      const tblGapX = 14;
      const maxEach = Math.floor((CW - tblGapX * (lay.colsPerRow - 1)) / lay.colsPerRow);
      for (const row of lay.tblRows) {
        let tx = MX;
        for (const item of row.items) {
          drawTableBox(page, fonts, item.tb, tx, y, Math.min(CW, Math.max(150, maxEach)), lay.tblSize);
          tx += item.w + tblGapX;
        }
        y -= row.h + 5;
      }
    }

    if (y < BOT_Y) overflows.push({ num: q.num, y: Math.round(y) });

    // Clean minimal footer (BLACK only, zero dates, zero promotional text!)
    const pgTxt = `Page ${i + 1} of ${questions.length}`;
    const pgW = fonts.fontRegular.widthOfTextAtSize(pgTxt, 7.6);
    page.drawText("SQL Practice Questions with Answers", { x: MX, y: 15, size: 7.4, font: fonts.fontRegular, color: BLACK });
    page.drawText(pgTxt, { x: MX + CW - pgW, y: 15, size: 7.6, font: fonts.fontBold, color: BLACK });
  }

  const bytes = await pdfDoc.save();
  return { bytes, pageCount: pdfDoc.getPageCount(), overflows };
}
