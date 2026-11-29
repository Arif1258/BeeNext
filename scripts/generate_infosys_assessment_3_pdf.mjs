import fs from "fs";
import path from "path";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

async function generatePdf() {
  const pdfDoc = await PDFDocument.create();

  // Fonts
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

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

      const headerTitle = "INFOSYS • SP/DSE ASSESSMENT 3";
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
    page.drawText("Assessment 3", {
      x: MARGIN_X,
      y: PAGE_H - 218,
      size: 22,
      font: fontBold,
      color: cBrandRed,
    });

    page.drawText("Curated Coding Assessment Problems, Algorithmic Tracks & Core Topics", {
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
    page.drawText("It outlines the core algorithmic problem statements, difficulty classifications, and requisite data structures.", {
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
        title: "Count Divisors of Range LCM",
        topics: "Topics: Number Theory, LCM and GCD, Prime Factorization, Range Queries.",
        diff: "Easy",
        bColor: diffBadges.Easy,
      },
      {
        num: "02",
        title: "Minimum String Matching Cost in a Tree",
        topics: "Topics: Trees, DFS, String Matching.",
        diff: "Medium",
        bColor: diffBadges.Medium,
      },
      {
        num: "03",
        title: "Maximum Profit from Two Sequences",
        topics: "Topics: Dynamic Programming, Arrays, State Transitions.",
        diff: "Hard",
        bColor: diffBadges.Hard,
      },
      {
        num: "04",
        title: "Binary Tree Path Matching",
        topics: "Topics: Trees, Bit Manipulation, Bitmask Optimization, String Matching.",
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

      // Title & topics
      page.drawText(q.title, {
        x: MARGIN_X + 50,
        y: rY - 18,
        size: 10.5,
        font: fontBold,
        color: cBlack,
      });
      page.drawText(q.topics, {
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
    page.drawText("AUTHENTIC ASSESSMENT REVISION OVERVIEW", {
      x: MARGIN_X + 15,
      y: 100,
      size: 8,
      font: fontBold,
      color: cBrandRed,
    });
    page.drawText("These candidate-reported problem descriptions are compiled to provide authentic algorithmic classifications,", {
      x: MARGIN_X + 15,
      y: 88,
      size: 7.5,
      font: fontRegular,
      color: cDark,
    });
    page.drawText("core problem objectives, and key algorithmic concepts required for the Infosys SP/DSE selection test.", {
      x: MARGIN_X + 15,
      y: 76,
      size: 7.5,
      font: fontRegular,
      color: cDark,
    });
  }

  // Helper to render question assessment cards
  function drawAssessmentCard(page, y, qNum, title, diffText, diffColors, topics, descriptionParagraphs) {
    const headerH = 32;
    const cardPadding = 16;

    // Process all description paragraphs into wrapped lines
    const allDescLines = [];
    for (const para of descriptionParagraphs) {
      const lines = wrapText(para, fontRegular, 9.5, CONTENT_W - 52);
      allDescLines.push(...lines);
      allDescLines.push(""); // paragraph separator
    }
    if (allDescLines.length > 0 && allDescLines[allDescLines.length - 1] === "") {
      allDescLines.pop();
    }

    const descH = allDescLines.length * 13.5 + 8;
    const topicsH = 20;
    const noteH = 24;
    const totalCardH = headerH + cardPadding + topicsH + descH + noteH + 10;

    // Card background
    page.drawRectangle({
      x: MARGIN_X,
      y: y - totalCardH,
      width: CONTENT_W,
      height: totalCardH,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });

    // Card Header Bar
    page.drawRectangle({
      x: MARGIN_X,
      y: y - headerH,
      width: CONTENT_W,
      height: headerH,
      color: cLightBg,
    });
    page.drawLine({
      start: { x: MARGIN_X, y: y - headerH },
      end: { x: PAGE_W - MARGIN_X, y: y - headerH },
      thickness: 0.75,
      color: cBorder,
    });

    // Question Number & Title
    page.drawText(`${qNum}.  ${title}`, {
      x: MARGIN_X + 14,
      y: y - 20,
      size: 11.5,
      font: fontBold,
      color: cBlack,
    });

    // Difficulty Badge
    const badgeW = fontBold.widthOfTextAtSize(diffText, 8.5) + 18;
    const badgeX = PAGE_W - MARGIN_X - badgeW - 12;
    page.drawRectangle({
      x: badgeX,
      y: y - 24,
      width: badgeW,
      height: 18,
      color: diffColors.bg,
    });
    page.drawText(diffText, {
      x: badgeX + 9,
      y: y - 18,
      size: 8.5,
      font: fontBold,
      color: diffColors.text,
    });

    // Topics Bar
    let curY = y - headerH - 18;
    page.drawText("Topics:", {
      x: MARGIN_X + 16,
      y: curY,
      size: 9.5,
      font: fontBold,
      color: cBrandRed,
    });
    page.drawText(topics, {
      x: MARGIN_X + 58,
      y: curY,
      size: 9.5,
      font: fontRegular,
      color: cDark,
    });

    curY -= 20;

    // Problem Description Box
    page.drawRectangle({
      x: MARGIN_X + 14,
      y: curY - descH + 4,
      width: CONTENT_W - 28,
      height: descH + 4,
      color: cLightBg,
      borderColor: rgb(0.90, 0.90, 0.93),
      borderWidth: 0.5,
    });

    // Red left accent indicator
    page.drawRectangle({
      x: MARGIN_X + 14,
      y: curY - descH + 4,
      width: 3.5,
      height: descH + 4,
      color: cBrandRed,
    });

    // Description text
    let textY = curY - 9;
    for (const line of allDescLines) {
      if (line !== "") {
        page.drawText(line, {
          x: MARGIN_X + 26,
          y: textY,
          size: 9.5,
          font: fontRegular,
          color: cDark,
        });
      }
      textY -= 13.5;
    }

    curY -= (descH + 12);

    // Note line
    page.drawText("• Note: Candidate-reported problem description. Only curated topics and core problem objective are provided.", {
      x: MARGIN_X + 16,
      y: curY,
      size: 7.5,
      font: fontRegular,
      color: cMuted,
    });

    return y - totalCardH - 20;
  }

  // ==========================================
  // PAGE 2: QUESTIONS 1 & 2
  // ==========================================
  {
    const page = createPage();
    let y = PAGE_H - 68;

    page.drawText("Infosys SP/DSE Assessment 3 — Coding Questions (Part 1)", {
      x: MARGIN_X,
      y,
      size: 14.5,
      font: fontBold,
      color: cBlack,
    });

    const badgeX = MARGIN_X + fontBold.widthOfTextAtSize("Infosys SP/DSE Assessment 3 — Coding Questions (Part 1)", 14.5) + 12;
    page.drawRectangle({
      x: badgeX,
      y: y - 3,
      width: 105,
      height: 18,
      color: diffBadges.Easy.bg,
    });
    page.drawText("Coding Assessment", {
      x: badgeX + 8,
      y: y + 2,
      size: 8,
      font: fontBold,
      color: diffBadges.Easy.text,
    });

    page.drawLine({
      start: { x: MARGIN_X, y: y - 10 },
      end: { x: PAGE_W - MARGIN_X, y: y - 10 },
      thickness: 1,
      color: cBorder,
    });
    y -= 26;

    // Q1
    y = drawAssessmentCard(
      page,
      y,
      "Q1",
      "Count Divisors of Range LCM",
      "Easy",
      diffBadges.Easy,
      "Number Theory, LCM and GCD, Prime Factorization, Range Queries.",
      [
        "Given an integer array A and multiple range queries [L, R], calculate the least common multiple (LCM) of all elements within each queried range.",
        "Determine how many divisors each calculated LCM has. Return the sum of the divisor counts across all queries, modulo 10^9 + 7.",
      ]
    );

    // Q2
    y = drawAssessmentCard(
      page,
      y,
      "Q2",
      "Minimum String Matching Cost in a Tree",
      "Medium",
      diffBadges.Medium,
      "Trees, DFS, String Matching.",
      [
        "Given a rooted tree with a digit assigned to every node, construct strings from the root-to-leaf paths.",
        "For each query string, determine its minimum matching cost against a substring of any root-to-leaf string. The cost depends on character mismatches.",
        "Return the combined minimum cost across all queries.",
      ]
    );
  }

  // ==========================================
  // PAGE 3: QUESTIONS 3 & 4
  // ==========================================
  {
    const page = createPage();
    let y = PAGE_H - 68;

    page.drawText("Infosys SP/DSE Assessment 3 — Coding Questions (Part 2)", {
      x: MARGIN_X,
      y,
      size: 14.5,
      font: fontBold,
      color: cBlack,
    });

    const badgeX = MARGIN_X + fontBold.widthOfTextAtSize("Infosys SP/DSE Assessment 3 — Coding Questions (Part 2)", 14.5) + 12;
    page.drawRectangle({
      x: badgeX,
      y: y - 3,
      width: 105,
      height: 18,
      color: diffBadges.Hard.bg,
    });
    page.drawText("Coding Assessment", {
      x: badgeX + 8,
      y: y + 2,
      size: 8,
      font: fontBold,
      color: diffBadges.Hard.text,
    });

    page.drawLine({
      start: { x: MARGIN_X, y: y - 10 },
      end: { x: PAGE_W - MARGIN_X, y: y - 10 },
      thickness: 1,
      color: cBorder,
    });
    y -= 26;

    // Q3
    y = drawAssessmentCard(
      page,
      y,
      "Q3",
      "Maximum Profit from Two Sequences",
      "Hard",
      diffBadges.Hard,
      "Dynamic Programming, Arrays, State Transitions.",
      [
        "Given two sequences A and B representing product profits, select products from either sequence to maximize total profit while respecting a restriction on consecutive product selections.",
      ]
    );

    // Q4
    y = drawAssessmentCard(
      page,
      y,
      "Q4",
      "Binary Tree Path Matching",
      "Complex",
      diffBadges.Complex,
      "Trees, Bit Manipulation, Bitmask Optimization, String Matching.",
      [
        "Given a rooted tree containing binary values, generate binary strings corresponding to root-to-leaf paths.",
        "For each query string, determine the minimum number of bit flips required to match a substring of any path. Calculate the total minimum cost across all queries.",
      ]
    );
  }

  drawHeadersAndFooters();

  return await pdfDoc.save();
}

async function main() {
  console.log("Generating Infosys SP/DSE Assessment 3 PDF...");

  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  if (!fs.existsSync(companyDir)) {
    fs.mkdirSync(companyDir, { recursive: true });
  }

  const pdfBytes = await generatePdf();

  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment_3.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);

  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment_3.pdf");
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
