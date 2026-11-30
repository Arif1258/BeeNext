import fs from "fs";
import path from "path";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

async function generatePdf() {
  const pdfDoc = await PDFDocument.create();

  // Fonts
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontCode = await pdfDoc.embedFont(StandardFonts.Courier);
  const fontCodeBold = await pdfDoc.embedFont(StandardFonts.CourierBold);

  // Dimensions
  const PAGE_W = 595.28;
  const PAGE_H = 841.89;
  const MARGIN_X = 45;
  const CONTENT_W = PAGE_W - MARGIN_X * 2;

  // Colors matching BeeNext theme
  const cBrandRed = rgb(0.89, 0.14, 0.19); // #E3242B BeeNext red
  const cBlack = rgb(0.1, 0.1, 0.12);
  const cDark = rgb(0.18, 0.18, 0.22);
  const cMuted = rgb(0.42, 0.42, 0.48);
  const cLightBg = rgb(0.97, 0.97, 0.98);
  const cBorder = rgb(0.88, 0.88, 0.91);
  const cWhite = rgb(1, 1, 1);

  // Difficulty Badges
  const diffBadges = {
    Easy: { bg: rgb(0.91, 0.97, 0.93), text: rgb(0.08, 0.50, 0.24) },
    Medium: { bg: rgb(0.99, 0.96, 0.89), text: rgb(0.78, 0.45, 0.04) },
    Hard: { bg: rgb(0.99, 0.92, 0.92), text: rgb(0.86, 0.15, 0.15) },
    Complex: { bg: rgb(0.95, 0.92, 0.99), text: rgb(0.50, 0.22, 0.78) },
  };

  const pages = [];

  function createPage() {
    const page = pdfDoc.addPage([PAGE_W, PAGE_H]);
    pages.push(page);
    return page;
  }

  function drawHeadersAndFooters() {
    const totalPages = pages.length;
    for (let i = 0; i < totalPages; i++) {
      const page = pages[i];
      const pageNum = i + 1;

      if (i === 0) {
        // Cover footer
        page.drawLine({
          start: { x: MARGIN_X, y: 48 },
          end: { x: PAGE_W - MARGIN_X, y: 48 },
          thickness: 0.75,
          color: cBorder,
        });
        page.drawText("BEENEXT • Official Placement Preparation Track", {
          x: MARGIN_X,
          y: 34,
          size: 8,
          font: fontRegular,
          color: cMuted,
        });
        const pStr = `Page 1 of ${totalPages}`;
        const pw = fontRegular.widthOfTextAtSize(pStr, 8);
        page.drawText(pStr, {
          x: PAGE_W - MARGIN_X - pw,
          y: 34,
          size: 8,
          font: fontRegular,
          color: cMuted,
        });
        continue;
      }

      // Top Header
      page.drawText("BEE", {
        x: MARGIN_X,
        y: PAGE_H - 36,
        size: 11,
        font: fontBold,
        color: cBrandRed,
      });
      page.drawText("NEXT", {
        x: MARGIN_X + 22,
        y: PAGE_H - 36,
        size: 11,
        font: fontBold,
        color: cBlack,
      });

      const headerTitle = "INFOSYS • SP/DSE ASSESSMENT 6";
      const hw = fontBold.widthOfTextAtSize(headerTitle, 8.5);
      page.drawText(headerTitle, {
        x: PAGE_W - MARGIN_X - hw,
        y: PAGE_H - 35,
        size: 8.5,
        font: fontBold,
        color: cMuted,
      });

      // Header rule
      page.drawLine({
        start: { x: MARGIN_X, y: PAGE_H - 44 },
        end: { x: PAGE_W - MARGIN_X, y: PAGE_H - 44 },
        thickness: 0.75,
        color: cBorder,
      });

      // Footer rule
      page.drawLine({
        start: { x: MARGIN_X, y: 46 },
        end: { x: PAGE_W - MARGIN_X, y: 46 },
        thickness: 0.75,
        color: cBorder,
      });

      // Footer left
      page.drawText("BEENEXT • Company Preparation Series", {
        x: MARGIN_X,
        y: 32,
        size: 8,
        font: fontRegular,
        color: cMuted,
      });

      // Footer right
      const pageStr = `Page ${pageNum} of ${totalPages}`;
      const pw = fontRegular.widthOfTextAtSize(pageStr, 8);
      page.drawText(pageStr, {
        x: PAGE_W - MARGIN_X - pw,
        y: 32,
        size: 8,
        font: fontRegular,
        color: cMuted,
      });
    }
  }

  // Helper for wrapping text
  function wrapText(text, font, fontSize, maxWidth) {
    const words = text.split(" ");
    const lines = [];
    let currentLine = "";
    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      const testWidth = font.widthOfTextAtSize(testLine, fontSize);
      if (testWidth <= maxWidth) {
        currentLine = testLine;
      } else {
        if (currentLine) lines.push(currentLine);
        currentLine = word;
      }
    }
    if (currentLine) lines.push(currentLine);
    return lines;
  }

  // ==========================================
  // PAGE 1: COVER PAGE
  // ==========================================
  {
    const page = createPage();

    // Top Category Tag
    page.drawRectangle({
      x: MARGIN_X,
      y: PAGE_H - 90,
      width: 175,
      height: 20,
      color: cBrandRed,
    });
    page.drawText("COMPANY PREPARATION", {
      x: MARGIN_X + 10,
      y: PAGE_H - 77,
      size: 8,
      font: fontBold,
      color: cWhite,
    });

    // Logo
    page.drawText("BEE", {
      x: MARGIN_X,
      y: PAGE_H - 145,
      size: 32,
      font: fontBold,
      color: cBrandRed,
    });
    page.drawText("NEXT", {
      x: MARGIN_X + 64,
      y: PAGE_H - 145,
      size: 32,
      font: fontBold,
      color: cBlack,
    });

    // Exact Title (two lines):
    page.drawText("Infosys SP/DSE", {
      x: MARGIN_X,
      y: PAGE_H - 188,
      size: 26,
      font: fontBold,
      color: cBlack,
    });
    page.drawText("Assessment 6", {
      x: MARGIN_X,
      y: PAGE_H - 218,
      size: 22,
      font: fontBold,
      color: cBrandRed,
    });

    page.drawText("Curated Coding Assessment Problems, Problem Specifications & Test Cases", {
      x: MARGIN_X,
      y: PAGE_H - 240,
      size: 10,
      font: fontRegular,
      color: cMuted,
    });

    // Decorative line
    page.drawLine({
      start: { x: MARGIN_X, y: PAGE_H - 255 },
      end: { x: PAGE_W - MARGIN_X, y: PAGE_H - 255 },
      thickness: 1.5,
      color: cBrandRed,
    });

    // Overview Box
    page.drawRectangle({
      x: MARGIN_X,
      y: PAGE_H - 338,
      width: CONTENT_W,
      height: 72,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("ABOUT THIS ASSESSMENT MODULE", {
      x: MARGIN_X + 15,
      y: PAGE_H - 280,
      size: 9,
      font: fontBold,
      color: cDark,
    });
    page.drawText("This specialized guide covers actual technical coding assessment problems encountered in the", {
      x: MARGIN_X + 15,
      y: PAGE_H - 296,
      size: 8.5,
      font: fontRegular,
      color: cMuted,
    });
    page.drawText("Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) hiring tracks.", {
      x: MARGIN_X + 15,
      y: PAGE_H - 310,
      size: 8.5,
      font: fontRegular,
      color: cMuted,
    });
    page.drawText("It outlines verified problem statements, difficulty classifications, and authentic sample test case examples.", {
      x: MARGIN_X + 15,
      y: PAGE_H - 324,
      size: 8.5,
      font: fontRegular,
      color: cMuted,
    });

    // Table of contents / Questions Overview
    page.drawText("CODING QUESTIONS INCLUDED IN THIS ASSESSMENT", {
      x: MARGIN_X,
      y: PAGE_H - 365,
      size: 11,
      font: fontBold,
      color: cBlack,
    });

    const questionsSummary = [
      {
        num: "01",
        title: "Hanging Clothes on a Rope",
        desc: "Greedy selection of items with rope capacity and shared endpoint clip constraints.",
        diff: "Easy",
        bColor: diffBadges.Easy,
      },
      {
        num: "02",
        title: "Hallway Tiling with Adjacent Tiles",
        desc: "Linear tiling dynamic programming with conditional tile adjacency requirements.",
        diff: "Medium",
        bColor: diffBadges.Medium,
      },
      {
        num: "03",
        title: "Minimum Hedge Trimming",
        desc: "Height difference constraint propagation with fixed anchor posts and unidirectional reduction.",
        diff: "Hard",
        bColor: diffBadges.Hard,
      },
      {
        num: "04",
        title: "Minimum Cost Snowplow Path",
        desc: "Shortest path and turn-cost minimization on grid with icy direction locks.",
        diff: "Complex",
        bColor: diffBadges.Complex,
      },
    ];

    let rY = PAGE_H - 395;
    for (const q of questionsSummary) {
      page.drawRectangle({
        x: MARGIN_X,
        y: rY - 48,
        width: CONTENT_W,
        height: 56,
        color: cWhite,
        borderColor: cBorder,
        borderWidth: 1,
      });

      // Number badge
      page.drawRectangle({
        x: MARGIN_X + 10,
        y: rY - 39,
        width: 30,
        height: 38,
        color: cLightBg,
      });
      page.drawText(q.num, {
        x: MARGIN_X + 16,
        y: rY - 25,
        size: 12,
        font: fontBold,
        color: cBrandRed,
      });

      // Title & description
      page.drawText(q.title, {
        x: MARGIN_X + 50,
        y: rY - 18,
        size: 10.5,
        font: fontBold,
        color: cBlack,
      });
      page.drawText(q.desc, {
        x: MARGIN_X + 50,
        y: rY - 34,
        size: 8,
        font: fontRegular,
        color: cMuted,
      });

      // Right pill badge
      const badgeW = fontBold.widthOfTextAtSize(q.diff, 8) + 18;
      page.drawRectangle({
        x: PAGE_W - MARGIN_X - badgeW - 10,
        y: rY - 26,
        width: badgeW,
        height: 18,
        color: q.bColor.bg,
      });
      page.drawText(q.diff, {
        x: PAGE_W - MARGIN_X - badgeW - 1,
        y: rY - 19,
        size: 8,
        font: fontBold,
        color: q.bColor.text,
      });

      rY -= 68;
    }

    // Bottom note box
    page.drawRectangle({
      x: MARGIN_X,
      y: 65,
      width: CONTENT_W,
      height: 52,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 0.75,
    });
    page.drawText("EXAMINATION OVERVIEW FOR INFOSYS SP / DSE CANDIDATES", {
      x: MARGIN_X + 15,
      y: 100,
      size: 8,
      font: fontBold,
      color: cBrandRed,
    });
    page.drawText("1. Focus on algorithmic invariants and mathematical structure for each problem.", {
      x: MARGIN_X + 15,
      y: 88,
      size: 7.5,
      font: fontRegular,
      color: cDark,
    });
    page.drawText("2. Thoroughly trace sample test cases and boundary conditions before implementing code.", {
      x: MARGIN_X + 15,
      y: 76,
      size: 7.5,
      font: fontRegular,
      color: cDark,
    });
  }

  // Helper to render question pages (1 question per page)
  function renderQuestionPage(qNumStr, title, diffText, diffColors, descriptionParagraphs, example) {
    const page = createPage();
    let y = PAGE_H - 72;

    // Heading
    page.drawText(`${qNumStr}  ${title}`, {
      x: MARGIN_X,
      y,
      size: 14.5,
      font: fontBold,
      color: cBlack,
    });

    // Difficulty badge beside heading
    const titleWidth = fontBold.widthOfTextAtSize(`${qNumStr}  ${title}`, 14.5);
    const badgeX = MARGIN_X + titleWidth + 12;
    page.drawRectangle({
      x: badgeX,
      y: y - 4,
      width: fontBold.widthOfTextAtSize(diffText, 9) + 18,
      height: 18,
      color: diffColors.bg,
    });
    page.drawText(diffText, {
      x: badgeX + 9,
      y: y + 2,
      size: 9,
      font: fontBold,
      color: diffColors.text,
    });

    // Underline
    page.drawLine({
      start: { x: MARGIN_X, y: y - 10 },
      end: { x: PAGE_W - MARGIN_X, y: y - 10 },
      thickness: 1,
      color: cBorder,
    });

    y -= 26;

    // Problem Description Header
    page.drawText("PROBLEM DESCRIPTION", {
      x: MARGIN_X,
      y,
      size: 9.5,
      font: fontBold,
      color: cBrandRed,
    });
    y -= 14;

    // Problem Description Box
    const allDescLines = [];
    for (const para of descriptionParagraphs) {
      const lines = wrapText(para, fontRegular, 9.5, CONTENT_W - 28);
      allDescLines.push(...lines);
      allDescLines.push(""); // paragraph spacing
    }
    if (allDescLines.length > 0 && allDescLines[allDescLines.length - 1] === "") {
      allDescLines.pop();
    }

    const descH = allDescLines.length * 14 + 16;
    page.drawRectangle({
      x: MARGIN_X,
      y: y - descH,
      width: CONTENT_W,
      height: descH,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });

    // Red left accent indicator
    page.drawRectangle({
      x: MARGIN_X,
      y: y - descH,
      width: 3.5,
      height: descH,
      color: cBrandRed,
    });

    let textY = y - 16;
    for (const line of allDescLines) {
      if (line !== "") {
        page.drawText(line, {
          x: MARGIN_X + 14,
          y: textY,
          size: 9.5,
          font: fontRegular,
          color: cDark,
        });
      }
      textY -= 14;
    }

    y -= descH + 24;

    // Example 1 Section Header
    page.drawText("EXAMPLE 1", {
      x: MARGIN_X,
      y,
      size: 9.5,
      font: fontBold,
      color: cBrandRed,
    });
    y -= 14;

    // Process explanation lines
    const explLines = [];
    for (const eline of example.explanation) {
      const lines = wrapText(eline, fontRegular, 9, CONTENT_W - 32);
      explLines.push(...lines);
    }
    const explH = explLines.length * 13.5;

    // Example Box height calculation
    const exampleBoxH = 28 + 24 + 16 + explH + 24;

    page.drawRectangle({
      x: MARGIN_X,
      y: y - exampleBoxH,
      width: CONTENT_W,
      height: exampleBoxH,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 1,
    });

    let exY = y - 18;

    // Input line
    page.drawText("Input:", {
      x: MARGIN_X + 14,
      y: exY,
      size: 9,
      font: fontBold,
      color: cBlack,
    });
    page.drawText(example.input, {
      x: MARGIN_X + 56,
      y: exY,
      size: 9,
      font: fontCode,
      color: cDark,
    });

    exY -= 22;

    // Output line
    page.drawText("Output:", {
      x: MARGIN_X + 14,
      y: exY,
      size: 9,
      font: fontBold,
      color: cBlack,
    });
    page.drawText(example.output, {
      x: MARGIN_X + 64,
      y: exY,
      size: 9,
      font: fontCodeBold,
      color: cBrandRed,
    });

    exY -= 14;

    // Divider inside Example Box
    page.drawLine({
      start: { x: MARGIN_X + 14, y: exY },
      end: { x: PAGE_W - MARGIN_X - 14, y: exY },
      thickness: 0.75,
      color: cBorder,
    });

    exY -= 16;

    // Explanation header & lines
    page.drawText("Explanation:", {
      x: MARGIN_X + 14,
      y: exY,
      size: 8.5,
      font: fontBold,
      color: cMuted,
    });
    exY -= 14;

    for (const eline of explLines) {
      page.drawText(eline, {
        x: MARGIN_X + 14,
        y: exY,
        size: 9,
        font: fontRegular,
        color: cDark,
      });
      exY -= 13.5;
    }

    y -= exampleBoxH + 30;

    // Candidate note box at bottom of page
    page.drawRectangle({
      x: MARGIN_X,
      y: 65,
      width: CONTENT_W,
      height: 42,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 0.75,
    });
    page.drawText("• Note: Verified problem specifications from the Infosys SP/DSE candidate examination.", {
      x: MARGIN_X + 12,
      y: 90,
      size: 8,
      font: fontBold,
      color: cDark,
    });
    page.drawText("Study problem constraints and invariants thoroughly to design optimal data structures and state transitions.", {
      x: MARGIN_X + 12,
      y: 78,
      size: 7.5,
      font: fontRegular,
      color: cMuted,
    });
  }

  // ==========================================
  // PAGE 2: QUESTION 1
  // ==========================================
  renderQuestionPage(
    "Q1.",
    "Hanging Clothes on a Rope",
    "Easy",
    diffBadges.Easy,
    [
      "You have a rope of length L, a box of P clips and N clothes, where clothes[i] is the length of the i-th cloth.",
      "Every cloth hung on the rope needs a clip at both of its ends, but two clothes hung right next to each other share the clip between them. So k clothes hung side by side need k + 1 clips.",
      "The total length of the hung clothes cannot exceed L.",
      "Return the largest number of clothes you can hang in one row.",
    ],
    {
      input: "clothes = [4, 2, 7, 3, 5], L = 10, P = 4",
      output: "3",
      explanation: [
        "Hang the clothes of length 2, 3 and 4. They use 9 units of rope and 3 + 1 = 4 clips.",
      ],
    }
  );

  // ==========================================
  // PAGE 3: QUESTION 2
  // ==========================================
  renderQuestionPage(
    "Q2.",
    "Hallway Tiling with Adjacent Tiles",
    "Medium",
    diffBadges.Medium,
    [
      "A hallway of length L metres must be covered completely, in one row, using tiles of length 1 metre and 3 metres.",
      "There is one rule: every 3-metre tile must have at least one 1-metre tile directly next to it, either just before it or just after it.",
      "Return the number of different valid tilings, modulo 10^9 + 7.",
    ],
    {
      input: "L = 4",
      output: "3",
      explanation: [
        "The valid tilings are:",
        "• 1 1 1 1",
        "• 1 3",
        "• 3 1",
      ],
    }
  );

  // ==========================================
  // PAGE 4: QUESTION 3
  // ==========================================
  renderQuestionPage(
    "Q3.",
    "Minimum Hedge Trimming",
    "Hard",
    diffBadges.Hard,
    [
      "A hedge is made of N plants in a row. Plant i is described by hedge[i] = [height, post]. If post is 1, the plant is tied to a post and cannot be trimmed.",
      "The hedge looks neat only if the heights of every two neighbouring plants differ by at most S.",
      "You can only trim plants, making them shorter by whole units, down to 0. Plants never grow.",
      "Return the minimum total height that must be trimmed to make the hedge neat, or -1 if it is impossible.",
    ],
    {
      input: "hedge = [[5,0], [9,0], [2,1], [8,0]], S = 2",
      output: "9",
      explanation: [
        "Plant 2, with height 2, cannot change. Plant 1 must come down from 9 to 4, requiring 5 units of trimming. Plant 3 must come down from 8 to 4, requiring 4 units of trimming.",
        "Plant 0 is already within 2 units of the new height of plant 1.",
        "The final heights are [5, 4, 2, 4].",
        "Total trimming = 5 + 4 = 9.",
      ],
    }
  );

  // ==========================================
  // PAGE 5: QUESTION 4
  // ==========================================
  renderQuestionPage(
    "Q4.",
    "Minimum Cost Snowplow Path",
    "Complex",
    diffBadges.Complex,
    [
      "A snowy field is a grid with C columns. Its cells are listed row by row in cells, where cells[k] = [snow, icy] describes the cell in row k / C (rounded down) and column k % C.",
      "A snowplow starts on the top-left cell and must reach the bottom-right cell, moving only right or down, one cell at a time.",
      "The following rules apply:",
      "• Every cell the plow visits, including the first and the last, costs its snow value.",
      "• Each time the plow changes direction, from right to down or from down to right, it pays an extra cost T.",
      "• Choosing the first direction is free.",
      "• On an icy cell (icy = 1), the plow cannot turn. It must leave in the same direction in which it entered.",
      "• The starting cell never forces a direction.",
      "Return the minimum total cost to reach the bottom-right cell, or -1 if it cannot be reached.",
    ],
    {
      input: "cells = [[1,0], [1,0], [9,0], [1,0]], C = 2, T = 2",
      output: "5",
      explanation: [
        "The grid is 2 × 2. Going right and then down visits cells costing 1, 1 and 1, with one direction change costing 2.",
        "Total cost = 1 + 1 + 1 + 2 = 5.",
      ],
    }
  );

  drawHeadersAndFooters();

  return await pdfDoc.save();
}

async function main() {
  console.log("Generating Infosys SP/DSE Assessment 6 PDF...");

  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  if (!fs.existsSync(companyDir)) {
    fs.mkdirSync(companyDir, { recursive: true });
  }

  const pdfBytes = await generatePdf();

  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment_6.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);

  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment_6.pdf");
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
