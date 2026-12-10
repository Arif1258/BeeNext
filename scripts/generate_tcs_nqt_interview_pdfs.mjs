import fs from "fs";
import path from "path";
import { PDFDocument } from "pdf-lib";
import { TCS_NQT_INTERVIEW_EXPERIENCES } from "./tcs_nqt_interview_data.mjs";
import {
  COLORS,
  embedStandardFonts,
  createWhite16x9Page,
  draw16x9CoverPage,
  stampHeadersAndFooters16x9,
  TwoColFlow16x9,
} from "./lib/beenextPdf16x9.mjs";

function assertAscii(value, context) {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code !== 9 && code !== 10 && code !== 13 && (code < 32 || code > 126)) {
      throw new Error(`Non-WinAnsi character U+${code.toString(16).toUpperCase()} in ${context}`);
    }
  }
}

async function generateExperiencePdf(exp) {
  assertAscii(JSON.stringify(exp), exp.id);

  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(exp.title);
  pdfDoc.setAuthor("BeeNext");
  const fonts = await embedStandardFonts(pdfDoc);
  const pages = [];

  const totalQuestions = exp.sections.reduce((acc, s) => acc + s.questions.length, 0);

  // PAGE 1: 16:9 TWO-COLUMN HERO COVER
  const cover = createWhite16x9Page(pdfDoc, pages);
  draw16x9CoverPage(cover, fonts, {
    categoryLabel: "COMPANY PREPARATION • TCS NQT 2027",
    title: `Interview Experience: ${exp.shortTitle}`,
    subtitle: `${exp.roleName} (${exp.summary})`,
    summaryBoxTitle: "EDITORIAL FORMAT & ATTRIBUTION",
    summaryBoxText:
      "Preserves strictly the interview rounds and questions in original wording from externally reported community interview experience on takeuforward.org.",
    tocHeading: `COVERED ROUNDS (${exp.sections.length} CATEGORIES • ${totalQuestions} QUESTIONS)`,
    tocItems: exp.sections.map((s, idx) => ({
      num: String(idx + 1).padStart(2, "0"),
      title: s.heading,
      meta: `${s.questions.length} ${s.questions.length === 1 ? "Q" : "Qs"}`,
    })),
    footerLeft: "BEENEXT • TCS NQT - 2027 Placement Preparation",
  });

  // PAGE 2+: 2-COLUMN QUESTION BANK & ROUND DETAILS
  const flow = new TwoColFlow16x9(pdfDoc, pages, fonts);
  flow.drawSectionBanner("Assessment & Interview Round Details", exp.summary);
  for (const row of exp.processOverview) {
    flow.drawBullet(`${row.label}: ${row.value}`, { size: 9.0, gapAfter: 4 });
  }
  flow.y -= 6;

  let qCounter = 1;
  for (const sec of exp.sections) {
    flow.drawSubheading(sec.heading);
    for (const q of sec.questions) {
      flow.drawBullet(`Q${qCounter}. ${q}`, { size: 9.3, gapAfter: 4 });
      qCounter++;
    }
    flow.y -= 5;
  }

  flow.drawSubheading("Source Attribution");
  flow.drawParagraph(
    "Compiled and structured in BeeNext's question-only preparation format for revision purposes. Reference Source: Externally reported community interview experience on takeuforward.org. This document does not claim firsthand BeeNext interview authorship.",
    { size: 8.6, color: COLORS.muted, gapAfter: 0 }
  );

  stampHeadersAndFooters16x9(pages, fonts, {
    headerRight: `TCS NQT - 2027 • INTERVIEW • ${exp.shortTitle.toUpperCase()}`,
    footerLeft: "BEENEXT • TCS NQT - 2027 Placement Preparation",
  });

  return { bytes: await pdfDoc.save(), totalPages: pages.length, totalQuestions };
}

async function main() {
  const rootDir = path.resolve(process.cwd(), "protected_notes");
  const tcsDir = path.resolve(rootDir, "tcs-nqt");
  fs.mkdirSync(tcsDir, { recursive: true });

  let totalBytes = 0;
  let totalPagesSum = 0;

  for (const exp of TCS_NQT_INTERVIEW_EXPERIENCES) {
    const { bytes, totalPages, totalQuestions } = await generateExperiencePdf(exp);
    const outSub = path.resolve(tcsDir, exp.pdfFile);
    const outFlat = path.resolve(rootDir, exp.pdfFile);
    fs.writeFileSync(outSub, bytes);
    fs.writeFileSync(outFlat, bytes);

    totalBytes += bytes.length;
    totalPagesSum += totalPages;
    console.log(
      `[OK] ${exp.title} | Questions: ${totalQuestions} | Pages: ${totalPages} | Size: ${bytes.length} bytes (${(bytes.length / 1024).toFixed(2)} KB) | File: ${exp.pdfFile}`
    );
  }

  console.log(`\nINTERVIEW PDFs COMPLETE: ${TCS_NQT_INTERVIEW_EXPERIENCES.length} PDFs | ${totalPagesSum} pages | ${totalBytes} bytes (${(totalBytes / 1024).toFixed(2)} KB)`);
}

main().catch((err) => {
  console.error("Interview PDF generation failed:", err);
  process.exit(1);
});
