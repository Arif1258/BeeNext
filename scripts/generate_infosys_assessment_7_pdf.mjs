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

      const headerTitle = "INFOSYS • SP/DSE ASSESSMENT 7";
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
    page.drawText("Assessment 7", {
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
        title: "Buying Pastries Before the Rush",
        desc: "Greedy timing and queue simulation to minimize expenditure across tiered customer purchases.",
        diff: "Easy",
        bColor: diffBadges.Easy,
      },
      {
        num: "02",
        title: "Reactor Strain Stabilization",
        desc: "Priority queue greedy stabilization under prefix capacity invariants across ordered modules.",
        diff: "Medium",
        bColor: diffBadges.Medium,
      },
      {
        num: "03",
        title: "Maximum Value Cake Packing",
        desc: "Dynamic programming subsequence optimization with bounded adjacent color match limit.",
        diff: "Hard",
        bColor: diffBadges.Hard,
      },
      {
        num: "04",
        title: "Song Partitioning into Choruses and Helm Notes",
        desc: "String partitioning DP with palindrome chorus and non-adjacent single vowel constraints.",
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
    "Buying Pastries Before the Rush",
    "Easy",
    diffBadges.Easy,
    [
      "A bakery has N pastries, and pastry i costs prices[i]. Mira wants to buy exactly K pastries.",
      "1. First, Mira may buy any number of pastries at their full price.",
      "2. Then R customers arrive one by one. Each buys the cheapest pastry that is still available.",
      "3. Finally, Mira buys the rest of her K pastries, each at half its price, rounded down.",
      "Return the minimum total amount Mira must spend.",
    ],
    {
      input: "prices = [5, 10, 20, 40, 60, 80], K = 3, R = 2",
      output: "35",
      explanation: [
        "Mira buys the pastries costing 5, 10 and 20 at full price, spending 35. Waiting would cost more: for example, buying nothing first costs 10 + 20 + 30 = 60.",
      ],
    }
  );

  // ==========================================
  // PAGE 3: QUESTION 2
  // ==========================================
  renderQuestionPage(
    "Q2.",
    "Reactor Strain Stabilization",
    "Medium",
    diffBadges.Medium,
    [
      "A reactor starts with a strain of 0 and can safely hold a strain of at most T. You switch on N modules in order. Module i is described by modules[i] = [a, b].",
      "• Switching on module i adds a to the strain and unlocks a stabilizer of strength b.",
      "• Using a stabilizer lowers the strain by its strength. The strain never goes below 0.",
      "• Each stabilizer can be used once, at any time after it is unlocked.",
      "• After each module is switched on, the strain must be brought to at most T before the next module is switched on. This also applies after the last module.",
      "Return the minimum number of stabilizers you must use to switch on all the modules, or -1 if it is impossible.",
    ],
    {
      input: "modules = [[3,3], [2,1], [4,1]], T = 6",
      output: "1",
      explanation: [
        "The strain becomes 3, then 5, then 9. Using the stabilizer of strength 3 brings it to 6.",
      ],
    }
  );

  // ==========================================
  // PAGE 4: QUESTION 3
  // ==========================================
  renderQuestionPage(
    "Q3.",
    "Maximum Value Cake Packing",
    "Hard",
    diffBadges.Hard,
    [
      "Cakes arrive on a conveyor belt in a fixed order. Cake i is described by cakes[i] = [colour, value], where colour is 0 or 1.",
      "You pack some of the cakes into a box line, keeping their original order.",
      "In the line of packed cakes, at most K pairs of neighbouring cakes may have the same colour. You may skip any cake.",
      "Return the largest total value you can pack.",
    ],
    {
      input: "cakes = [[0,5], [0,6], [1,1], [1,7]], K = 0",
      output: "13",
      explanation: [
        "No two neighbours may share a colour, so pack the cake of value 6 (colour 0) and then the cake of value 7 (colour 1).",
        "The maximum total value is 6 + 7 = 13.",
      ],
    }
  );

  // ==========================================
  // PAGE 5: QUESTION 4
  // ==========================================
  renderQuestionPage(
    "Q4.",
    "Song Partitioning into Choruses and Helm Notes",
    "Complex",
    diffBadges.Complex,
    [
      "A song is written as a string s of lowercase letters. You must cut it into one or more contiguous pieces that together make up the whole song.",
      "Every piece must be one of these:",
      "• Chorus: A palindrome of length at least 2.",
      "• Helm Note: A single vowel (a, e, i, o or u).",
      "A single consonant cannot be a piece on its own. In addition, two Helm Notes may not be next to each other.",
      "Return the number of different valid ways to cut the song, modulo 10^9 + 7.",
    ],
    {
      input: 's = "abba"',
      output: "2",
      explanation: [
        "The two valid splits are:",
        "• abba — one Chorus.",
        "• a | bb | a — one Helm Note, one Chorus and one Helm Note.",
      ],
    }
  );

  drawHeadersAndFooters();

  return await pdfDoc.save();
}

async function main() {
  console.log("Generating Infosys SP/DSE Assessment 7 PDF...");

  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  if (!fs.existsSync(companyDir)) {
    fs.mkdirSync(companyDir, { recursive: true });
  }

  const pdfBytes = await generatePdf();

  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment_7.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);

  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment_7.pdf");
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
