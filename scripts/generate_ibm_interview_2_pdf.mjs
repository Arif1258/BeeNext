import fs from "fs";
import path from "path";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

// Strictly Red and Black on White background — identical to IBM Experience 1
const cRed = rgb(0.89, 0.14, 0.19); // #E3242B BeeNext signature red
const cBlack = rgb(0.05, 0.05, 0.05);
const cWhite = rgb(1, 1, 1);

const PAGE_W = 595.28; // A4 width
const PAGE_H = 841.89; // A4 height
const MARGIN_X = 42;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const TOP_Y = PAGE_H - 62;
const MIN_Y = 58;

const EXP2 = {
  title: "IBM Interview Experience 2 | Associate System Engineer | 2027 Campus Recruitment",
  subtitle: "IBM Consulting  |  On-Campus Drive  |  November 2026",
  pdfFile: "IBM_Associate_System_Engineer_Experience_2.pdf",
  overviewRows: [
    { label: "Company", value: "IBM Consulting" },
    { label: "Role", value: "Associate System Engineer (ASE)" },
    { label: "Batch & Recruitment Type", value: "2027 Batch  |  On-Campus  |  November 2026" },
    { label: "Round 1 (4 Nov 2026)", value: "Online Coding Assessment (HackerRank) - 2 DSA problems" },
    { label: "Round 2 (24 Nov 2026)", value: "On-Campus Coding Assessment (HackerRank) - 1 DSA + 1 Dev Debugging task" },
    { label: "Round 3 (24 Nov 2026)", value: "Behavioural Assessment (Knockri) - Situational & workplace prompts" },
    { label: "Round 4 (24 Nov 2026)", value: "English Communication Assessment (SHL) - Listening & speaking" },
    { label: "Round 5 (25 Nov 2026)", value: "Technical Interview (One-to-One) - Resume & project deep dive" },
    { label: "Final Result (27 Nov 2026)", value: "Reportedly received Letter of Intent (LOI) from IBM Talent Acquisition" },
  ],
  coverRounds: [
    "Round 1: Online Coding Assessment (4 Nov 2026 - HackerRank)",
    "Round 2: On-Campus Coding Assessment (24 Nov 2026 - HackerRank)",
    "Round 3: Behavioural Assessment (24 Nov 2026 - Knockri)",
    "Round 4: English Communication Assessment (24 Nov 2026 - SHL)",
    "Round 5: Technical Interview (25 Nov 2026 - One-to-One)",
    "Final Selection Result (27 Nov 2026 - Letter of Intent)",
  ],
  sections: [
    {
      heading: "Round 1: Online Coding Assessment",
      meta: "Date: 4 November 2026   |   Platform: HackerRank",
      intro: "The first assessment consisted of two DSA coding problems.",
      blocks: [
        {
          label: "Q1.",
          title: "Question 1: Sliding Window",
          lines: [
            "The candidate received a sliding window problem involving additional edge cases. The exact problem statement was not disclosed.",
          ],
        },
        {
          label: "Q2.",
          title: "Question 2: Next Permutation of a String",
          lines: [
            "Problem Statement: Given a string, find its next lexicographically greater permutation.",
            "[Illustrative Example 1]  Input: s = \"abc\"   ->   Output: \"acb\"",
            "[Illustrative Example 2]  Input: s = \"abdc\"   ->   Output: \"acbd\"",
            "[Illustrative Example 3]  Input: s = \"aab\"   ->   Output: \"aba\"",
            "Reported Outcome: Passed all 30 test cases and qualified for the next round.",
          ],
        },
      ],
    },
    {
      heading: "Round 2: On-Campus Coding Assessment",
      meta: "Date: 24 November 2026   |   Platform: HackerRank",
      intro: "The assessment consisted of one DSA problem and one development task.",
      blocks: [
        {
          label: "Q3.",
          title: "Question 1: Two Sum",
          lines: [
            "Problem Statement: Given an integer array nums and an integer target, return the indices of two elements whose sum equals the target.",
            "[Illustrative Example 1]  Input: nums = [2,7,11,15], target = 9   ->   Output: [0,1]",
            "[Illustrative Example 2]  Input: nums = [3,2,4], target = 6   ->   Output: [1,2]",
            "Additional Scope: The assessment reportedly included an additional edge case that was not disclosed.",
            "Reported Result: 6 out of 10 test cases passed.",
          ],
        },
        {
          label: "Q4.",
          title: "Question 2: Web Development and Debugging",
          lines: [
            "The candidate was provided with an existing e-commerce application containing a relatively large codebase.",
            "Task: Understand the existing application, identify incorrect logic, and modify approximately four to five lines of code across two files.",
            "Reported Result: All 4 test cases passed. The candidate qualified for the next round.",
          ],
        },
      ],
    },
    {
      heading: "Round 3: Behavioural Assessment",
      meta: "Date: 24 November 2026   |   Platform: Knockri",
      intro: "This round consisted of situational and behavioural questions focusing on the following areas (exact questions were not disclosed):",
      blocks: [
        {
          label: "1.",
          lines: ["Workplace decision-making."],
        },
        {
          label: "2.",
          lines: ["Problem-solving ability."],
        },
        {
          label: "3.",
          lines: ["Professional behaviour."],
        },
        {
          label: "4.",
          lines: ["Handling challenging situations."],
        },
        {
          label: "5.",
          lines: ["Communication skills."],
        },
      ],
    },
    {
      heading: "Round 4: English Communication Assessment",
      meta: "Date: 24 November 2026   |   Platform: SHL",
      intro: "",
      blocks: [
        {
          label: "Summary:",
          lines: [
            "The assessment focused primarily on English listening and speaking abilities. Candidates were evaluated on their ability to understand spoken English and communicate effectively.",
          ],
        },
      ],
    },
    {
      heading: "Round 5: Technical Interview",
      meta: "Date: 25 November 2026   |   Mode: One-to-One Interview",
      intro: "The interview was primarily resume-based. Reported interview topics:",
      blocks: [
        { label: "1.", lines: ["Self-introduction and educational background."] },
        { label: "2.", lines: ["Explanation of projects mentioned on the resume."] },
        { label: "3.", lines: ["Complete project architecture."] },
        { label: "4.", lines: ["Technical decisions made during project development."] },
        { label: "5.", lines: ["Reasoning behind technical implementation choices."] },
        { label: "6.", lines: ["Generative AI fundamentals."] },
        { label: "7.", lines: ["Situational questions."] },
        { label: "8.", lines: ["Previous interview experiences."] },
      ],
      outro: "The interviewer focused on understanding the candidate's projects and the reasoning behind their technical decisions.",
    },
    {
      heading: "Final Selection Result",
      meta: "Outcome Date: 27 November 2026",
      intro: "",
      blocks: [
        {
          label: "LOI:",
          lines: [
            "On 27 November 2026, the candidate reportedly received a Letter of Intent (LOI) from IBM Talent Acquisition.",
          ],
        },
      ],
    },
  ],
};

function wrapText(text, font, fontSize, maxWidth) {
  const paragraphs = String(text).replace(/\r\n/g, "\n").split("\n");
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

async function generatePdf(exp) {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(exp.title);
  pdfDoc.setAuthor("BeeNext");
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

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
    const badge = "COMPANY PREPARATION SERIES";
    const bw = fontBold.widthOfTextAtSize(badge, 9);
    cover.drawText(badge, {
      x: PAGE_W - MARGIN_X - 20 - bw,
      y: y + 5,
      size: 9,
      font: fontBold,
      color: cBlack,
    });

    y -= 20;
    cover.drawLine({
      start: { x: MARGIN_X + 20, y },
      end: { x: PAGE_W - MARGIN_X - 20, y },
      thickness: 0.8,
      color: cBlack,
    });

    y -= 34;
    cover.drawText("IBM CONSULTING \u2022 2027 CAMPUS RECRUITMENT", {
      x: MARGIN_X + 20,
      y,
      size: 17.5,
      font: fontBold,
      color: cBlack,
    });

    y -= 24;
    const titleLines = wrapText(exp.title, fontBold, 13.5, CONTENT_W - 40);
    for (const line of titleLines) {
      cover.drawText(line, { x: MARGIN_X + 20, y, size: 13.5, font: fontBold, color: cRed });
      y -= 18;
    }

    y -= 6;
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
      "Role: Associate System Engineer (ASE)   |   Batch: 2027   |   On-Campus   |   Nov 2026",
      {
        x: MARGIN_X + 30,
        y: y - 15.5,
        size: 8.5,
        font: fontBold,
        color: cBlack,
      }
    );

    y -= 44;
    cover.drawText("COVERED ROUNDS & SELECTION STAGES", {
      x: MARGIN_X + 20,
      y,
      size: 9.5,
      font: fontBold,
      color: cRed,
    });
    y -= 18;

    for (const r of exp.coverRounds) {
      const lines = wrapText(r, fontRegular, 9.2, CONTENT_W - 48);
      for (const l of lines) {
        cover.drawText(l, { x: MARGIN_X + 24, y, size: 9.2, font: fontRegular, color: cBlack });
        y -= 16;
      }
    }

    y -= 12;
    cover.drawText("CANDIDATE DRIVE PROFILE", {
      x: MARGIN_X + 20,
      y,
      size: 9.5,
      font: fontBold,
      color: cRed,
    });
    y -= 16;

    for (const row of exp.overviewRows.slice(0, 3)) {
      const text = `${row.label}: ${row.value}`;
      const lines = wrapText(text, fontRegular, 8.6, CONTENT_W - 48);
      for (const l of lines) {
        cover.drawText(l, { x: MARGIN_X + 24, y, size: 8.6, font: fontRegular, color: cBlack });
        y -= 13;
      }
      y -= 4;
    }

    // Notice Box at bottom of cover page
    cover.drawRectangle({
      x: MARGIN_X + 20,
      y: 80,
      width: CONTENT_W - 40,
      height: 58,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.75,
    });
    cover.drawRectangle({
      x: MARGIN_X + 20,
      y: 80,
      width: 3,
      height: 58,
      color: cRed,
    });
    cover.drawText("CANDIDATE EXPERIENCE NOTICE", {
      x: MARGIN_X + 30,
      y: 124,
      size: 8.2,
      font: fontBold,
      color: cRed,
    });
    cover.drawText(
      "This is a candidate-reported interview experience preserving reported dates, platforms, and outcomes.",
      { x: MARGIN_X + 30, y: 110, size: 8, font: fontRegular, color: cBlack }
    );
    cover.drawText(
      "Coding examples labeled 'Illustrative Example' are illustrative only, not verbatim problem statements.",
      { x: MARGIN_X + 30, y: 98, size: 8, font: fontRegular, color: cBlack }
    );
    cover.drawText(
      "Reported details should be verified against the original candidate account before publication.",
      { x: MARGIN_X + 30, y: 86, size: 7.8, font: fontRegular, color: cBlack }
    );
  }

  // ==========================================
  // CONTENT PAGES
  // ==========================================
  let page = createPage();
  let y = TOP_Y;

  const ensureSpace = (needed) => {
    if (y - needed < MIN_Y) {
      page = createPage();
      y = TOP_Y;
    }
  };

  // Document Title Header
  const docTitleLines = wrapText(exp.title, fontBold, 13, CONTENT_W);
  for (const line of docTitleLines) {
    page.drawText(line, {
      x: MARGIN_X,
      y: y - 10,
      size: 13,
      font: fontBold,
      color: cRed,
    });
    y -= 17;
  }
  page.drawText(exp.subtitle, {
    x: MARGIN_X,
    y: y - 6,
    size: 9.2,
    font: fontRegular,
    color: cBlack,
  });
  y -= 15;
  page.drawLine({
    start: { x: MARGIN_X, y },
    end: { x: PAGE_W - MARGIN_X, y },
    thickness: 1,
    color: cRed,
  });
  y -= 16;

  // Assessment & Round Details Box
  {
    const rowLayouts = exp.overviewRows.map((row) => {
      const labelText = `${row.label}: `;
      const lines = wrapText(`${labelText}${row.value}`, fontRegular, 8.8, CONTENT_W - 24);
      return { label: row.label, lines };
    });

    const totalLines = rowLayouts.reduce((s, r) => s + r.lines.length, 0);
    const boxH = 26 + totalLines * 11.8 + rowLayouts.length * 3.5 + 6;
    ensureSpace(boxH + 10);

    page.drawRectangle({
      x: MARGIN_X,
      y: y - boxH,
      width: CONTENT_W,
      height: boxH,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.9,
    });
    page.drawRectangle({
      x: MARGIN_X,
      y: y - 22,
      width: CONTENT_W,
      height: 22,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.75,
    });
    page.drawRectangle({
      x: MARGIN_X,
      y: y - 22,
      width: 3,
      height: 22,
      color: cRed,
    });
    page.drawText("RECRUITMENT & ROUND SUMMARY", {
      x: MARGIN_X + 12,
      y: y - 14.5,
      size: 9,
      font: fontBold,
      color: cRed,
    });

    let by = y - 34;
    for (const row of rowLayouts) {
      for (let li = 0; li < row.lines.length; li++) {
        const line = row.lines[li];
        const prefix = `${row.label}:`;
        if (li === 0 && line.startsWith(prefix)) {
          const rest = line.slice(prefix.length);
          const pw = fontBold.widthOfTextAtSize(prefix, 8.8);
          page.drawText(prefix, { x: MARGIN_X + 12, y: by, size: 8.8, font: fontBold, color: cBlack });
          page.drawText(rest, { x: MARGIN_X + 12 + pw, y: by, size: 8.8, font: fontRegular, color: cBlack });
        } else {
          page.drawText(line, { x: MARGIN_X + 12, y: by, size: 8.8, font: fontRegular, color: cBlack });
        }
        by -= 11.8;
      }
      by -= 3.5;
    }

    y -= boxH + 16;
  }

  // Render Sections
  for (const sec of exp.sections) {
    ensureSpace(58);

    page.drawText(sec.heading, {
      x: MARGIN_X,
      y: y - 9,
      size: 11.2,
      font: fontBold,
      color: cRed,
    });
    y -= 15;

    if (sec.meta) {
      page.drawText(sec.meta, {
        x: MARGIN_X,
        y: y - 6,
        size: 8.6,
        font: fontBold,
        color: cBlack,
      });
      y -= 12;
    }

    page.drawLine({
      start: { x: MARGIN_X, y },
      end: { x: PAGE_W - MARGIN_X, y },
      thickness: 0.75,
      color: cRed,
    });
    y -= 12;

    if (sec.intro) {
      const introLines = wrapText(sec.intro, fontRegular, 9.2, CONTENT_W);
      ensureSpace(introLines.length * 12.5 + 6);
      for (const l of introLines) {
        page.drawText(l, { x: MARGIN_X, y: y - 7, size: 9.2, font: fontRegular, color: cBlack });
        y -= 12.5;
      }
      y -= 4;
    }

    for (const blk of sec.blocks) {
      const labelW = blk.label
        ? Math.max(22, fontBold.widthOfTextAtSize(blk.label, 9.3) + 6)
        : 0;
      const bodyMaxW = CONTENT_W - labelW - 2;
      const titleLines = blk.title ? wrapText(blk.title, fontBold, 9.5, bodyMaxW) : [];
      const lineGroups = blk.lines.map((ln) => {
        const isIllustrative = ln.startsWith("[Illustrative Example");
        const wrapped = wrapText(ln, isIllustrative ? fontBold : fontRegular, 9.1, bodyMaxW);
        return { isIllustrative, wrapped };
      });

      const neededH =
        titleLines.length * 13 +
        lineGroups.reduce((s, g) => s + g.wrapped.length * 12.5 + 3, 0) +
        6;
      ensureSpace(neededH);

      if (blk.label) {
        page.drawText(blk.label, {
          x: MARGIN_X + 2,
          y: y - 8,
          size: 9.3,
          font: fontBold,
          color: cRed,
        });
      }

      if (titleLines.length > 0) {
        for (const tl of titleLines) {
          page.drawText(tl, {
            x: MARGIN_X + labelW,
            y: y - 8,
            size: 9.5,
            font: fontBold,
            color: cBlack,
          });
          y -= 13;
        }
      }

      for (const grp of lineGroups) {
        for (const wl of grp.wrapped) {
          page.drawText(wl, {
            x: MARGIN_X + labelW,
            y: y - 8,
            size: 9.1,
            font: grp.isIllustrative ? fontBold : fontRegular,
            color: grp.isIllustrative ? cRed : cBlack,
          });
          y -= 12.5;
        }
        y -= 2.5;
      }

      y -= 4;
    }

    if (sec.outro) {
      const outroLines = wrapText(sec.outro, fontRegular, 9.1, CONTENT_W);
      ensureSpace(outroLines.length * 12.5 + 4);
      for (const l of outroLines) {
        page.drawText(l, { x: MARGIN_X, y: y - 7, size: 9.1, font: fontRegular, color: cBlack });
        y -= 12.5;
      }
      y -= 4;
    }

    y -= 8;
  }

  // Final Candidate-Reported Note Box
  {
    const noteLines = wrapText(
      "This is a candidate-reported interview experience. The coding examples are illustrative, and the reported details should be verified against the original candidate account before publication.",
      fontRegular,
      8.1,
      CONTENT_W - 24
    );
    const boxH = 26 + noteLines.length * 11.2 + 6;
    ensureSpace(boxH + 10);
    y -= 4;

    page.drawRectangle({
      x: MARGIN_X,
      y: y - boxH,
      width: CONTENT_W,
      height: boxH,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.75,
    });
    page.drawRectangle({
      x: MARGIN_X,
      y: y - boxH,
      width: 3,
      height: boxH,
      color: cRed,
    });
    page.drawText("VERIFICATION & ILLUSTRATIVE EXAMPLE NOTE", {
      x: MARGIN_X + 12,
      y: y - 14,
      size: 8.2,
      font: fontBold,
      color: cRed,
    });
    let ay = y - 26;
    for (const line of noteLines) {
      page.drawText(line, { x: MARGIN_X + 12, y: ay, size: 8.1, font: fontRegular, color: cBlack });
      ay -= 11.2;
    }
  }

  // ==========================================
  // RUNNING HEADERS & FOOTERS ACROSS ALL PAGES
  // ==========================================
  const totalPages = pages.length;
  const rightHeader = "IBM \u2022 ASSOCIATE SYSTEM ENGINEER \u2022 EXPERIENCE 2";

  for (let i = 0; i < totalPages; i++) {
    const p = pages[i];
    const pageNum = i + 1;

    if (i > 0) {
      p.drawText("BEE", { x: MARGIN_X, y: PAGE_H - 35, size: 11.5, font: fontBold, color: cBlack });
      p.drawText("NEXT", { x: MARGIN_X + 24, y: PAGE_H - 35, size: 11.5, font: fontBold, color: cRed });

      const hw = fontBold.widthOfTextAtSize(rightHeader, 8);
      p.drawText(rightHeader, {
        x: PAGE_W - MARGIN_X - hw,
        y: PAGE_H - 34,
        size: 8,
        font: fontBold,
        color: cBlack,
      });

      p.drawLine({
        start: { x: MARGIN_X, y: PAGE_H - 44 },
        end: { x: PAGE_W - MARGIN_X, y: PAGE_H - 44 },
        thickness: 0.75,
        color: cBlack,
      });
    }

    p.drawLine({
      start: { x: MARGIN_X, y: 46 },
      end: { x: PAGE_W - MARGIN_X, y: 46 },
      thickness: 0.75,
      color: cBlack,
    });
    p.drawText("BEENEXT \u2022 IBM Placement Preparation", {
      x: MARGIN_X,
      y: 32,
      size: 8,
      font: fontRegular,
      color: cBlack,
    });
    const pageStr = `Page ${pageNum} of ${totalPages}`;
    const pw = fontBold.widthOfTextAtSize(pageStr, 8);
    p.drawText(pageStr, {
      x: PAGE_W - MARGIN_X - pw,
      y: 32,
      size: 8,
      font: fontBold,
      color: cBlack,
    });
  }

  return { bytes: await pdfDoc.save(), totalPages };
}

async function main() {
  const rootDir = path.resolve(process.cwd(), "protected_notes");
  const ibmDir = path.resolve(rootDir, "ibm");
  fs.mkdirSync(ibmDir, { recursive: true });

  const { bytes, totalPages } = await generatePdf(EXP2);
  const outSub = path.resolve(ibmDir, EXP2.pdfFile);
  const outFlat = path.resolve(rootDir, EXP2.pdfFile);
  fs.writeFileSync(outSub, bytes);
  fs.writeFileSync(outFlat, bytes);

  console.log(
    `[OK] ${EXP2.title} | Pages: ${totalPages} | Size: ${bytes.length} bytes (${(bytes.length / 1024).toFixed(2)} KB) | File: ${outSub}`
  );
}

main().catch((err) => {
  console.error("IBM Experience 2 PDF generation failed:", err);
  process.exit(1);
});
