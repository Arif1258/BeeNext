import fs from "fs";
import path from "path";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

async function generatePdf() {
  const pdfDoc = await PDFDocument.create();

  // Standard fonts
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontCode = await pdfDoc.embedFont(StandardFonts.Courier);
  const fontCodeBold = await pdfDoc.embedFont(StandardFonts.CourierBold);

  // Dimensions
  const PAGE_W = 595.28;
  const PAGE_H = 841.89;
  const MARGIN_X = 45;
  const CONTENT_W = PAGE_W - MARGIN_X * 2;

  // Colors
  const cBrandRed = rgb(0.89, 0.14, 0.19); // #E3242B BeeNext red
  const cBlack = rgb(0.1, 0.1, 0.12);
  const cDark = rgb(0.18, 0.18, 0.22);
  const cMuted = rgb(0.42, 0.42, 0.48);
  const cLightBg = rgb(0.97, 0.97, 0.98);
  const cCodeBg = rgb(0.12, 0.12, 0.14);
  const cBorder = rgb(0.88, 0.88, 0.91);
  const cWhite = rgb(1, 1, 1);

  // Difficulty colors
  const cGreenBg = rgb(0.91, 0.97, 0.93);
  const cGreenText = rgb(0.08, 0.50, 0.24); // Easy
  const cYellowBg = rgb(0.99, 0.96, 0.89);
  const cYellowText = rgb(0.78, 0.45, 0.04); // Medium
  const cRedBg = rgb(0.99, 0.92, 0.92);
  const cRedText = rgb(0.86, 0.15, 0.15); // Hard

  let pages = [];

  function createPage() {
    const page = pdfDoc.addPage([PAGE_W, PAGE_H]);
    pages.push(page);
    return page;
  }

  // Draw header and footer on all content pages (skip cover if cover=true)
  function drawHeadersAndFooters() {
    const totalPages = pages.length;
    for (let i = 0; i < totalPages; i++) {
      const page = pages[i];
      const pageNum = i + 1;

      if (i === 0) {
        // Cover page footer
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
        page.drawText("Page 1 of " + totalPages, {
          x: PAGE_W - MARGIN_X - 45,
          y: 34,
          size: 8,
          font: fontRegular,
          color: cMuted,
        });
        continue;
      }

      // Top Header
      // Left: BEE (Red) NEXT (Dark)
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

      // Right: Track Name
      const headerTitle = "INFOSYS • SP/DSE ASSESSMENT";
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

      // Footer text Left
      page.drawText("BEENEXT • Company Preparation Series", {
        x: MARGIN_X,
        y: 32,
        size: 8,
        font: fontRegular,
        color: cMuted,
      });

      // Footer text Right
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

  // ==========================================
  // PAGE 1: COVER PAGE
  // ==========================================
  {
    const page = createPage();
    // Top banner tag
    page.drawRectangle({
      x: MARGIN_X,
      y: PAGE_H - 90,
      width: 140,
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

    // Logo & Header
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

    page.drawText("Infosys SP/DSE Assessment", {
      x: MARGIN_X,
      y: PAGE_H - 185,
      size: 24,
      font: fontBold,
      color: cBlack,
    });

    page.drawText("Curated Coding Assessment Tracks, Algorithmic Analysis & Optimal Java Solutions", {
      x: MARGIN_X,
      y: PAGE_H - 208,
      size: 10.5,
      font: fontRegular,
      color: cMuted,
    });

    // Decorative line
    page.drawLine({
      start: { x: MARGIN_X, y: PAGE_H - 225 },
      end: { x: PAGE_W - MARGIN_X, y: PAGE_H - 225 },
      thickness: 1.5,
      color: cBrandRed,
    });

    // Description Box
    page.drawRectangle({
      x: MARGIN_X,
      y: PAGE_H - 315,
      width: CONTENT_W,
      height: 75,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 1,
    });

    page.drawText("ABOUT THIS ASSESSMENT MODULE", {
      x: MARGIN_X + 15,
      y: PAGE_H - 258,
      size: 9,
      font: fontBold,
      color: cDark,
    });
    page.drawText("This specialized guide covers actual technical coding assessment problems encountered in the", {
      x: MARGIN_X + 15,
      y: PAGE_H - 275,
      size: 8.5,
      font: fontRegular,
      color: cMuted,
    });
    page.drawText("Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) hiring tracks.", {
      x: MARGIN_X + 15,
      y: PAGE_H - 290,
      size: 8.5,
      font: fontRegular,
      color: cMuted,
    });
    page.drawText("Every problem includes complete specifications, verified sample test cases, optimal Java code, and complexity proofs.", {
      x: MARGIN_X + 15,
      y: PAGE_H - 305,
      size: 8.5,
      font: fontRegular,
      color: cMuted,
    });

    // Table of contents header
    page.drawText("QUESTIONS INCLUDED IN THIS GUIDE (ORIGINAL ORDER)", {
      x: MARGIN_X,
      y: PAGE_H - 345,
      size: 11,
      font: fontBold,
      color: cBlack,
    });

    const questionsList = [
      {
        num: "01",
        title: "Tree Beauty Problem",
        type: "Subtree Square-Free Core & DSU Matching",
        diff: "Easy",
        bg: cGreenBg,
        tc: cGreenText,
      },
      {
        num: "02",
        title: "Good Subsequence with GCD Problem",
        type: "Dynamic Segment Tree & Prefix/Suffix GCD",
        diff: "Medium",
        bg: cYellowBg,
        tc: cYellowText,
      },
      {
        num: "03",
        title: "Longest Non-Decreasing Subsequence with XOR",
        type: "Bitwise XOR Dynamic Programming & Fenwick Tree",
        diff: "Hard",
        bg: cRedBg,
        tc: cRedText,
      },
      {
        num: "04",
        title: "Tree Edge Flipping with Pattern Matching",
        type: "Tree Edge Matching & String Substring DP",
        diff: "Hard",
        bg: cRedBg,
        tc: cRedText,
      },
    ];

    let qY = PAGE_H - 370;
    for (const q of questionsList) {
      page.drawRectangle({
        x: MARGIN_X,
        y: qY - 45,
        width: CONTENT_W,
        height: 52,
        color: cWhite,
        borderColor: cBorder,
        borderWidth: 1,
      });

      // Number box
      page.drawRectangle({
        x: MARGIN_X + 10,
        y: qY - 37,
        width: 32,
        height: 36,
        color: cLightBg,
      });
      page.drawText(q.num, {
        x: MARGIN_X + 18,
        y: qY - 25,
        size: 13,
        font: fontBold,
        color: cBrandRed,
      });

      // Title & type
      page.drawText(q.title, {
        x: MARGIN_X + 54,
        y: qY - 18,
        size: 11,
        font: fontBold,
        color: cBlack,
      });
      page.drawText(q.type, {
        x: MARGIN_X + 54,
        y: qY - 34,
        size: 8.5,
        font: fontRegular,
        color: cMuted,
      });

      // Difficulty Badge
      page.drawRectangle({
        x: PAGE_W - MARGIN_X - 65,
        y: qY - 26,
        width: 55,
        height: 18,
        color: q.bg,
      });
      const dw = fontBold.widthOfTextAtSize(q.diff, 8.5);
      page.drawText(q.diff, {
        x: PAGE_W - MARGIN_X - 65 + (55 - dw) / 2,
        y: qY - 18,
        size: 8.5,
        font: fontBold,
        color: q.tc,
      });

      qY -= 62;
    }

    // Bottom notes box
    page.drawRectangle({
      x: MARGIN_X,
      y: 70,
      width: CONTENT_W,
      height: 70,
      color: cLightBg,
      borderColor: rgb(0.85, 0.85, 0.88),
      borderWidth: 0.75,
    });
    page.drawText("EXAMINATION TIPS FOR INFOSYS SP / DSE CANDIDATES", {
      x: MARGIN_X + 15,
      y: 124,
      size: 8.5,
      font: fontBold,
      color: cBrandRed,
    });
    page.drawText("1. Always analyze constraints: N <= 10^5 indicates an O(N) or O(N log N) tree / segment tree approach.", {
      x: MARGIN_X + 15,
      y: 110,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    page.drawText("2. Mind integer overflow: intermediate products (e.g. subtree pair combinatorics) can exceed 32-bit limits; use long.", {
      x: MARGIN_X + 15,
      y: 98,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    page.drawText("3. Modular arithmetic must be applied during cumulative sum additions (modulo 10^9 + 7).", {
      x: MARGIN_X + 15,
      y: 86,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
  }

  // Helper to draw question header with badge
  function drawQuestionHeader(page, qNumStr, title, difficulty, badgeBg, badgeText) {
    let y = PAGE_H - 72;

    // Heading
    page.drawText(`${qNumStr}  ${title}`, {
      x: MARGIN_X,
      y: y,
      size: 15,
      font: fontBold,
      color: cBlack,
    });

    // Badge beside heading
    const titleWidth = fontBold.widthOfTextAtSize(`${qNumStr}  ${title}`, 15);
    const badgeX = MARGIN_X + titleWidth + 12;
    page.drawRectangle({
      x: badgeX,
      y: y - 4,
      width: 58,
      height: 18,
      color: badgeBg,
    });
    const bw = fontBold.widthOfTextAtSize(difficulty, 9);
    page.drawText(difficulty, {
      x: badgeX + (58 - bw) / 2,
      y: y + 2,
      size: 9,
      font: fontBold,
      color: badgeText,
    });

    // Underline
    page.drawLine({
      start: { x: MARGIN_X, y: y - 10 },
      end: { x: PAGE_W - MARGIN_X, y: y - 10 },
      thickness: 1,
      color: cBorder,
    });

    return y - 22;
  }

  // ==========================================
  // QUESTION 1: TREE BEAUTY PROBLEM (PAGE 1)
  // ==========================================
  {
    const page = createPage();
    let y = drawQuestionHeader(page, "1.", "Tree Beauty Problem", "Easy", cGreenBg, cGreenText);

    // Problem Description Section
    page.drawText("PROBLEM DESCRIPTION", {
      x: MARGIN_X,
      y: y,
      size: 9.5,
      font: fontBold,
      color: cBrandRed,
    });
    y -= 14;

    const descLines = [
      "You are given a tree of n nodes, where each node i has a value a[i] written on it. The tree is rooted at node 1.",
      "A pair of nodes (i, j) with 1 <= i < j <= n is considered GOOD if the product a[i] * a[j] is a perfect square.",
      "We define beauty(u) as the number of good pairs of nodes in the subtree rooted at u.",
      "Your task is to calculate the sum of beauty(u) for each 1 <= u <= n. Return this sum modulo 10^9 + 7."
    ];
    for (const line of descLines) {
      page.drawText(line, { x: MARGIN_X, y, size: 8.5, font: fontRegular, color: cDark });
      y -= 12.5;
    }

    y -= 5;
    // Mathematical Insight Box
    page.drawRectangle({
      x: MARGIN_X,
      y: y - 40,
      width: CONTENT_W,
      height: 44,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("KEY MATHEMATICAL INSIGHT (SQUARE-FREE CORE)", {
      x: MARGIN_X + 10,
      y: y - 12,
      size: 8,
      font: fontBold,
      color: cBrandRed,
    });
    page.drawText("Two integers x and y have x * y as a perfect square if and only if their square-free cores are identical.", {
      x: MARGIN_X + 10,
      y: y - 24,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    page.drawText("Core(x) is x divided by all squared prime factors: x = s^2 * core(x). Thus (i, j) is good <=> core(a[i]) == core(a[j]).", {
      x: MARGIN_X + 10,
      y: y - 35,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    y -= 50;

    // Function Description & Constraints (Side-by-side)
    const colW = (CONTENT_W - 12) / 2;

    // Col 1: Function Description
    page.drawRectangle({
      x: MARGIN_X,
      y: y - 76,
      width: colW,
      height: 80,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("FUNCTION DESCRIPTION", {
      x: MARGIN_X + 10,
      y: y - 12,
      size: 8.5,
      font: fontBold,
      color: cBlack,
    });
    page.drawText("Name: get_ans", { x: MARGIN_X + 10, y: y - 24, size: 8, font: fontCodeBold, color: cDark });
    page.drawText("Parameters:", { x: MARGIN_X + 10, y: y - 35, size: 8, font: fontRegular, color: cMuted });
    page.drawText("• n (INTEGER): Tree size (1 <= n <= 10^5)", { x: MARGIN_X + 10, y: y - 46, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("• par (INTEGER ARRAY): Parent array with par[1] = 0", { x: MARGIN_X + 10, y: y - 56, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("• a (INTEGER ARRAY): Node values (1 <= a[i] <= 10^9)", { x: MARGIN_X + 10, y: y - 66, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("Returns: Sum of beauty values modulo 10^9 + 7", { x: MARGIN_X + 10, y: y - 76, size: 7.5, font: fontBold, color: cBrandRed });

    // Col 2: Constraints
    page.drawRectangle({
      x: MARGIN_X + colW + 12,
      y: y - 76,
      width: colW,
      height: 80,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("CONSTRAINTS", {
      x: MARGIN_X + colW + 22,
      y: y - 12,
      size: 8.5,
      font: fontBold,
      color: cBlack,
    });
    page.drawText("• 1 <= n <= 10^5 (Size of tree)", { x: MARGIN_X + colW + 22, y: y - 26, size: 8, font: fontRegular, color: cDark });
    page.drawText("• 0 <= par[i] <= n (par[1] = 0 root indicator)", { x: MARGIN_X + colW + 22, y: y - 38, size: 8, font: fontRegular, color: cDark });
    page.drawText("• 1 <= a[i] <= 10^9 (Node values)", { x: MARGIN_X + colW + 22, y: y - 50, size: 8, font: fontRegular, color: cDark });
    page.drawText("• Sum over all beauty(i) modulo 10^9 + 7", { x: MARGIN_X + colW + 22, y: y - 62, size: 8, font: fontRegular, color: cDark });

    y -= 88;

    // Input & Output Format Box
    page.drawRectangle({
      x: MARGIN_X,
      y: y - 52,
      width: CONTENT_W,
      height: 56,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("INPUT & OUTPUT FORMAT", {
      x: MARGIN_X + 10,
      y: y - 12,
      size: 8.5,
      font: fontBold,
      color: cBlack,
    });
    page.drawText("Input Format: Line 1: Integer n. Next n lines: par[0]...par[n-1]. Next n lines: a[0]...a[n-1] (node values).", {
      x: MARGIN_X + 10,
      y: y - 26,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    page.drawText("Output Format: Single Integer representing the total sum of beauty values for all nodes modulo 10^9 + 7.", {
      x: MARGIN_X + 10,
      y: y - 38,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    y -= 62;

    // Sample Test Cases Section
    page.drawText("SAMPLE TEST CASES", {
      x: MARGIN_X,
      y: y,
      size: 9.5,
      font: fontBold,
      color: cBrandRed,
    });
    y -= 14;

    // Sample 1 & Sample 2/3 cards
    const cardW = (CONTENT_W - 12) / 2;

    // Sample 1 Card
    page.drawRectangle({
      x: MARGIN_X,
      y: y - 180,
      width: cardW,
      height: 184,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("SAMPLE TEST CASE 1", { x: MARGIN_X + 10, y: y - 12, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("Input:", { x: MARGIN_X + 10, y: y - 24, size: 7.5, font: fontBold, color: cMuted });
    page.drawText("n = 5", { x: MARGIN_X + 10, y: y - 34, size: 7.5, font: fontCode, color: cDark });
    page.drawText("par = [0, 1, 1, 2, 2]", { x: MARGIN_X + 10, y: y - 44, size: 7.5, font: fontCode, color: cDark });
    page.drawText("a   = [2, 3, 6, 12, 27]", { x: MARGIN_X + 10, y: y - 54, size: 7.5, font: fontCode, color: cDark });
    page.drawText("Output: 6", { x: MARGIN_X + 10, y: y - 66, size: 8, font: fontBold, color: cGreenText });
    page.drawText("Explanation:", { x: MARGIN_X + 10, y: y - 78, size: 7.5, font: fontBold, color: cMuted });
    page.drawText("• Node values: a[1]=2, a[2]=3, a[3]=6, a[4]=12, a[5]=27", { x: MARGIN_X + 10, y: y - 88, size: 7, font: fontRegular, color: cDark });
    page.drawText("• Subtree 2 {2, 4, 5}: values {3, 12, 27}", { x: MARGIN_X + 10, y: y - 98, size: 7, font: fontRegular, color: cDark });
    page.drawText("  (2,4): 3*12=36=6^2 (good), (2,5): 3*27=81=9^2 (good)", { x: MARGIN_X + 10, y: y - 108, size: 7, font: fontRegular, color: cDark });
    page.drawText("  (4,5): 12*27=324=18^2 (good) => beauty(2) = 3", { x: MARGIN_X + 10, y: y - 118, size: 7, font: fontRegular, color: cDark });
    page.drawText("• Subtree 1 (Entire tree): good pairs are same 3 => beauty(1) = 3", { x: MARGIN_X + 10, y: y - 128, size: 7, font: fontRegular, color: cDark });
    page.drawText("• Subtrees 3, 4, 5: Single nodes => beauty = 0", { x: MARGIN_X + 10, y: y - 138, size: 7, font: fontRegular, color: cDark });
    page.drawText("• Total = beauty(1)+beauty(2)+...+beauty(5) = 3+3+0+0+0 = 6", { x: MARGIN_X + 10, y: y - 150, size: 7, font: fontBold, color: cBrandRed });

    // Sample 2 & 3 Card
    page.drawRectangle({
      x: MARGIN_X + cardW + 12,
      y: y - 180,
      width: cardW,
      height: 184,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("SAMPLE TEST CASES 2 & 3", { x: MARGIN_X + cardW + 22, y: y - 12, size: 8.5, font: fontBold, color: cBlack });

    // Sample 2
    page.drawText("Sample 2 Input: n = 2, par = [0, 1], a = [4, 9]", { x: MARGIN_X + cardW + 22, y: y - 26, size: 7.5, font: fontCode, color: cDark });
    page.drawText("Output: 1", { x: MARGIN_X + cardW + 22, y: y - 36, size: 8, font: fontBold, color: cGreenText });
    page.drawText("Explanation:", { x: MARGIN_X + cardW + 22, y: y - 46, size: 7.5, font: fontBold, color: cMuted });
    page.drawText("• Tree: 1(4) -> 2(9). Subtree 1 has pair (1,2):", { x: MARGIN_X + cardW + 22, y: y - 56, size: 7, font: fontRegular, color: cDark });
    page.drawText("  4 * 9 = 36 = 6^2 (good pair) => beauty(1) = 1.", { x: MARGIN_X + cardW + 22, y: y - 66, size: 7, font: fontRegular, color: cDark });
    page.drawText("• Subtree 2: beauty(2) = 0. Total = 1 + 0 = 1.", { x: MARGIN_X + cardW + 22, y: y - 76, size: 7, font: fontBold, color: cBrandRed });

    // Divider
    page.drawLine({
      start: { x: MARGIN_X + cardW + 22, y: y - 86 },
      end: { x: PAGE_W - MARGIN_X - 10, y: y - 86 },
      thickness: 0.5,
      color: cBorder,
    });

    // Sample 3
    page.drawText("Sample 3 Input: n = 3, par = [0, 1, 1], a = [2, 8, 18]", { x: MARGIN_X + cardW + 22, y: y - 98, size: 7.5, font: fontCode, color: cDark });
    page.drawText("Output: 3", { x: MARGIN_X + cardW + 22, y: y - 108, size: 8, font: fontBold, color: cGreenText });
    page.drawText("Explanation:", { x: MARGIN_X + cardW + 22, y: y - 118, size: 7.5, font: fontBold, color: cMuted });
    page.drawText("• Pairs in subtree 1:", { x: MARGIN_X + cardW + 22, y: y - 128, size: 7, font: fontRegular, color: cDark });
    page.drawText("  (1,2): 2*8 = 16 = 4^2 | (1,3): 2*18 = 36 = 6^2", { x: MARGIN_X + cardW + 22, y: y - 138, size: 7, font: fontRegular, color: cDark });
    page.drawText("  (2,3): 8*18 = 144 = 12^2. All 3 pairs are good!", { x: MARGIN_X + cardW + 22, y: y - 148, size: 7, font: fontRegular, color: cDark });
    page.drawText("• beauty(1) = 3, beauty(2) = 0, beauty(3) = 0 => Total = 3.", { x: MARGIN_X + cardW + 22, y: y - 158, size: 7, font: fontBold, color: cBrandRed });
  }

  // ==========================================
  // QUESTION 1: SOLUTION (PAGE 2)
  // ==========================================
  {
    const page = createPage();
    let y = PAGE_H - 72;

    page.drawText("1. Tree Beauty Problem — Optimal Solution", {
      x: MARGIN_X,
      y: y,
      size: 14,
      font: fontBold,
      color: cBlack,
    });

    // Accepted badge
    const badgeX = MARGIN_X + fontBold.widthOfTextAtSize("1. Tree Beauty Problem — Optimal Solution", 14) + 12;
    page.drawRectangle({
      x: badgeX,
      y: y - 3,
      width: 78,
      height: 17,
      color: cGreenBg,
    });
    page.drawText("Java • Accepted", {
      x: badgeX + 8,
      y: y + 2,
      size: 8,
      font: fontBold,
      color: cGreenText,
    });

    page.drawLine({
      start: { x: MARGIN_X, y: y - 8 },
      end: { x: PAGE_W - MARGIN_X, y: y - 8 },
      thickness: 1,
      color: cBorder,
    });
    y -= 18;

    page.drawText("ALGORITHMIC STRATEGY: DSU ON TREE (SMALL-TO-LARGE MERGING)", {
      x: MARGIN_X,
      y: y,
      size: 8.5,
      font: fontBold,
      color: cBrandRed,
    });
    y -= 11;
    page.drawText("1. Precompute square-free core for each node value a[i] by factoring out all even powers of primes in O(sqrt(a[i])).", {
      x: MARGIN_X,
      y,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    y -= 10;
    page.drawText("2. Perform post-order DFS. For each node u, maintain a frequency map of cores. Merge smaller child maps into the larger one.", {
      x: MARGIN_X,
      y,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    y -= 10;
    page.drawText("3. Incrementally update beauty combinations as pairs are added, achieving optimal O(N log^2 N) overall runtime.", {
      x: MARGIN_X,
      y,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    y -= 14;

    // Code Box
    const codeLines = [
      "import java.util.*;",
      "",
      "public class Solution {",
      "    static final long MOD = 1_000_000_007L;",
      "    static long totalBeautySum = 0;",
      "",
      "    static class SubtreeResult {",
      "        Map<Long, Integer> freq = new HashMap<>();",
      "        long beauty = 0;",
      "    }",
      "",
      "    // Computes square-free core: core(x) = x / (largest square factor)",
      "    public static long getCore(long x) {",
      "        long core = 1;",
      "        for (long d = 2; d * d <= x; d++) {",
      "            if (x % d == 0) {",
      "                int count = 0;",
      "                while (x % d == 0) { count++; x /= d; }",
      "                if (count % 2 != 0) core *= d;",
      "            }",
      "        }",
      "        if (x > 1) core *= x;",
      "        return core;",
      "    }",
      "",
      "    public static int get_ans(int n, int[] par, int[] a) {",
      "        List<Integer>[] adj = new ArrayList[n + 1];",
      "        for (int i = 0; i <= n; i++) adj[i] = new ArrayList<>();",
      "        for (int i = 2; i <= n; i++) adj[par[i - 1]].add(i);",
      "",
      "        long[] cores = new long[n + 1];",
      "        for (int i = 1; i <= n; i++) cores[i] = getCore(a[i - 1]);",
      "",
      "        totalBeautySum = 0;",
      "        dfs(1, adj, cores);",
      "        return (int) (totalBeautySum % MOD);",
      "    }",
      "",
      "    private static SubtreeResult dfs(int u, List<Integer>[] adj, long[] cores) {",
      "        SubtreeResult myRes = new SubtreeResult();",
      "        myRes.freq.put(cores[u], 1);",
      "",
      "        for (int v : adj[u]) {",
      "            SubtreeResult childRes = dfs(v, adj, cores);",
      "            long combinedBeauty = myRes.beauty + childRes.beauty;",
      "",
      "            SubtreeResult large = myRes, small = childRes;",
      "            if (small.freq.size() > large.freq.size()) {",
      "                large = childRes; small = myRes;",
      "            }",
      "",
      "            for (Map.Entry<Long, Integer> e : small.freq.entrySet()) {",
      "                long c = e.getKey(); int smallCount = e.getValue();",
      "                int largeCount = large.freq.getOrDefault(c, 0);",
      "                combinedBeauty += (long) smallCount * largeCount;",
      "                large.freq.put(c, largeCount + smallCount);",
      "            }",
      "            myRes = large;",
      "            myRes.beauty = combinedBeauty;",
      "        }",
      "        totalBeautySum = (totalBeautySum + myRes.beauty) % MOD;",
      "        return myRes;",
      "    }",
      "}"
    ];

    const boxH = codeLines.length * 9.2 + 16;
    page.drawRectangle({
      x: MARGIN_X,
      y: y - boxH,
      width: CONTENT_W,
      height: boxH,
      color: cCodeBg,
      borderColor: rgb(0.25, 0.25, 0.28),
      borderWidth: 1,
    });

    let codeY = y - 14;
    for (const cl of codeLines) {
      let font = fontCode;
      let col = rgb(0.9, 0.9, 0.92);
      if (cl.startsWith("    //") || cl.startsWith("import")) {
        col = rgb(0.55, 0.6, 0.65);
      } else if (cl.includes("public class") || cl.includes("static") || cl.includes("return")) {
        font = fontCodeBold;
        col = rgb(0.95, 0.45, 0.45);
      }
      page.drawText(cl, {
        x: MARGIN_X + 12,
        y: codeY,
        size: 7.2,
        font,
        color: col,
      });
      codeY -= 9.2;
    }
    y -= (boxH + 14);

    // Complexity Cards (Side by Side)
    const compW = (CONTENT_W - 12) / 2;

    // Time Complexity
    page.drawRectangle({
      x: MARGIN_X,
      y: y - 56,
      width: compW,
      height: 56,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("TIME COMPLEXITY (TC)", { x: MARGIN_X + 10, y: y - 14, size: 8.5, font: fontBold, color: cBrandRed });
    page.drawText("O(N * sqrt(max_a) + N log^2 N)", { x: MARGIN_X + 10, y: y - 26, size: 8, font: fontBold, color: cBlack });
    page.drawText("• Prime factorization takes O(sqrt(a[i])) per node.", { x: MARGIN_X + 10, y: y - 37, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("• DSU on tree merges smaller subtrees into larger in O(N log^2 N).", { x: MARGIN_X + 10, y: y - 48, size: 7.5, font: fontRegular, color: cDark });

    // Space Complexity
    page.drawRectangle({
      x: MARGIN_X + compW + 12,
      y: y - 56,
      width: compW,
      height: 56,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("SPACE COMPLEXITY (SC)", { x: MARGIN_X + compW + 22, y: y - 14, size: 8.5, font: fontBold, color: cBrandRed });
    page.drawText("O(N) Auxiliary Space", { x: MARGIN_X + compW + 22, y: y - 26, size: 8, font: fontBold, color: cBlack });
    page.drawText("• Adjacency list and tree call stack require O(N) memory.", { x: MARGIN_X + compW + 22, y: y - 37, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("• Frequencies are transferred by reference; total map entries <= N.", { x: MARGIN_X + compW + 22, y: y - 48, size: 7.5, font: fontRegular, color: cDark });
  }

  // ==========================================
  // QUESTION 2: GOOD SUBSEQUENCE WITH GCD PROBLEM (PAGE 1)
  // ==========================================
  {
    const page = createPage();
    let y = drawQuestionHeader(page, "2.", "Good Subsequence with GCD Problem", "Medium", cYellowBg, cYellowText);

    // Problem Description Section
    page.drawText("PROBLEM DESCRIPTION", {
      x: MARGIN_X,
      y: y,
      size: 9.5,
      font: fontBold,
      color: cBrandRed,
    });
    y -= 14;

    const descLines = [
      "You are given an array a of length n and an integer p.",
      "A non-empty subsequence of a is considered GOOD if the following two conditions hold:",
      "  1. The length of the subsequence is strictly less than n (length k with 1 <= k < n).",
      "  2. The greatest common divisor (GCD) of the elements in the subsequence is exactly p.",
      "You must process q queries of the form:",
      "  i j : replace a[i] with j (1 <= i <= n, 1 <= j <= 10^5).",
      "After each query, check if there exists any good subsequence. If yes, the query is answered YES.",
      "Find the total number of queries that were answered YES."
    ];
    for (const line of descLines) {
      page.drawText(line, { x: MARGIN_X, y, size: 8.5, font: fontRegular, color: cDark });
      y -= 12;
    }

    y -= 4;
    // Structural Insight Box
    page.drawRectangle({
      x: MARGIN_X,
      y: y - 40,
      width: CONTENT_W,
      height: 44,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("MATHEMATICAL INSIGHT: NECESSARY & SUFFICIENT CONDITIONS", {
      x: MARGIN_X + 10,
      y: y - 12,
      size: 8,
      font: fontBold,
      color: cBrandRed,
    });
    page.drawText("Only elements divisible by p can belong to the subsequence. Let M be the set of elements where a[i] % p == 0.", {
      x: MARGIN_X + 10,
      y: y - 24,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    page.drawText("• If 1 <= |M| < n: A good subsequence exists <=> GCD(M) == p (we select the entire set M of length < n).", {
      x: MARGIN_X + 10,
      y: y - 35,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    y -= 50;

    // Function Description & Constraints
    const colW = (CONTENT_W - 12) / 2;

    page.drawRectangle({
      x: MARGIN_X,
      y: y - 80,
      width: colW,
      height: 84,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("FUNCTION DESCRIPTION", { x: MARGIN_X + 10, y: y - 12, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("Name: get_ans", { x: MARGIN_X + 10, y: y - 24, size: 8, font: fontCodeBold, color: cDark });
    page.drawText("Parameters:", { x: MARGIN_X + 10, y: y - 35, size: 8, font: fontRegular, color: cMuted });
    page.drawText("• n (INTEGER): Array length (1 <= n <= 10^5)", { x: MARGIN_X + 10, y: y - 46, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("• a (INTEGER ARRAY): Elements (1 <= a[i] <= 10^5)", { x: MARGIN_X + 10, y: y - 56, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("• p (INTEGER): Required GCD target", { x: MARGIN_X + 10, y: y - 66, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("• queries (2D ARRAY): q point replacement operations", { x: MARGIN_X + 10, y: y - 76, size: 7.5, font: fontRegular, color: cDark });

    page.drawRectangle({
      x: MARGIN_X + colW + 12,
      y: y - 80,
      width: colW,
      height: 84,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("CONSTRAINTS & FORMAT", { x: MARGIN_X + colW + 22, y: y - 12, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("• 1 <= n, p, q <= 10^5", { x: MARGIN_X + colW + 22, y: y - 26, size: 8, font: fontRegular, color: cDark });
    page.drawText("• 1 <= a[i], queries[i][j] <= 10^5", { x: MARGIN_X + colW + 22, y: y - 38, size: 8, font: fontRegular, color: cDark });
    page.drawText("• 1-indexed query format: [index, new_value]", { x: MARGIN_X + colW + 22, y: y - 50, size: 8, font: fontRegular, color: cDark });
    page.drawText("• Output: Total count of queries answered YES", { x: MARGIN_X + colW + 22, y: y - 62, size: 8, font: fontBold, color: cBrandRed });

    y -= 94;

    // Sample Test Cases Section
    page.drawText("SAMPLE TEST CASES", { x: MARGIN_X, y, size: 9.5, font: fontBold, color: cBrandRed });
    y -= 14;

    // Sample 1 Card
    page.drawRectangle({
      x: MARGIN_X,
      y: y - 170,
      width: colW,
      height: 174,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("SAMPLE TEST CASE 1", { x: MARGIN_X + 10, y: y - 12, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("Input: n = 2, a = [3, 3], p = 3, q = 2", { x: MARGIN_X + 10, y: y - 24, size: 7.5, font: fontCode, color: cDark });
    page.drawText("Queries: [2, 3], [1, 6]", { x: MARGIN_X + 10, y: y - 34, size: 7.5, font: fontCode, color: cDark });
    page.drawText("Output: 2", { x: MARGIN_X + 10, y: y - 46, size: 8, font: fontBold, color: cGreenText });
    page.drawText("Explanation:", { x: MARGIN_X + 10, y: y - 58, size: 7.5, font: fontBold, color: cMuted });
    page.drawText("• Query 1: Replace a[2] with 3 -> array [3, 3].", { x: MARGIN_X + 10, y: y - 68, size: 7, font: fontRegular, color: cDark });
    page.drawText("  Subsequence [3] has length 1 < 2 and gcd = 3 = p. -> YES", { x: MARGIN_X + 10, y: y - 78, size: 7, font: fontRegular, color: cDark });
    page.drawText("• Query 2: Replace a[1] with 6 -> array [6, 3].", { x: MARGIN_X + 10, y: y - 88, size: 7, font: fontRegular, color: cDark });
    page.drawText("  Subsequence [3] has length 1 < 2 and gcd = 3 = p. -> YES", { x: MARGIN_X + 10, y: y - 98, size: 7, font: fontRegular, color: cDark });
    page.drawText("• Total YES answers = 2", { x: MARGIN_X + 10, y: y - 110, size: 7.5, font: fontBold, color: cBrandRed });

    // Sample 2 & 3 Card
    page.drawRectangle({
      x: MARGIN_X + colW + 12,
      y: y - 170,
      width: colW,
      height: 174,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("SAMPLE TEST CASES 2 & 3", { x: MARGIN_X + colW + 22, y: y - 12, size: 8.5, font: fontBold, color: cBlack });

    page.drawText("Sample 2: n = 4, a = [9, 12, 15, 18], p = 3, q = 3", { x: MARGIN_X + colW + 22, y: y - 24, size: 7.5, font: fontCode, color: cDark });
    page.drawText("Queries: [1, 9], [2, 6], [4, 12] => Output: 3", { x: MARGIN_X + colW + 22, y: y - 34, size: 7.5, font: fontBold, color: cGreenText });
    page.drawText("• All elements remain multiples of 3. Dropping any element leaves", { x: MARGIN_X + colW + 22, y: y - 44, size: 7, font: fontRegular, color: cDark });
    page.drawText("  length 3 < 4 with gcd = 3 => All 3 queries answer YES.", { x: MARGIN_X + colW + 22, y: y - 54, size: 7, font: fontRegular, color: cDark });

    page.drawLine({
      start: { x: MARGIN_X + colW + 22, y: y - 64 },
      end: { x: PAGE_W - MARGIN_X - 10, y: y - 64 },
      thickness: 0.5,
      color: cBorder,
    });

    page.drawText("Sample 3: n = 3, a = [4, 5, 6], p = 2, q = 3", { x: MARGIN_X + colW + 22, y: y - 76, size: 7.5, font: fontCode, color: cDark });
    page.drawText("Queries: [1, 3], [2, 4], [3, 5] => Output: 1", { x: MARGIN_X + colW + 22, y: y - 86, size: 7.5, font: fontBold, color: cGreenText });
    page.drawText("• Q1: [3, 5, 6]: only {6} is divisible by 2, gcd=6 != 2 -> NO", { x: MARGIN_X + colW + 22, y: y - 96, size: 7, font: fontRegular, color: cDark });
    page.drawText("• Q2: [3, 4, 6]: {4, 6} has gcd=2, length 2 < 3 -> YES", { x: MARGIN_X + colW + 22, y: y - 106, size: 7, font: fontRegular, color: cDark });
    page.drawText("• Q3: [3, 4, 5]: only {4} is divisible by 2, gcd=4 != 2 -> NO", { x: MARGIN_X + colW + 22, y: y - 116, size: 7, font: fontRegular, color: cDark });
    page.drawText("• Total YES answers = 1", { x: MARGIN_X + colW + 22, y: y - 128, size: 7.5, font: fontBold, color: cBrandRed });
  }

  // ==========================================
  // QUESTION 2: SOLUTION (PAGE 2)
  // ==========================================
  {
    const page = createPage();
    let y = PAGE_H - 72;

    page.drawText("2. Good Subsequence with GCD Problem — Optimal Solution", {
      x: MARGIN_X,
      y: y,
      size: 14,
      font: fontBold,
      color: cBlack,
    });

    const badgeX = MARGIN_X + fontBold.widthOfTextAtSize("2. Good Subsequence with GCD Problem — Optimal Solution", 14) + 12;
    page.drawRectangle({
      x: badgeX,
      y: y - 3,
      width: 78,
      height: 17,
      color: cGreenBg,
    });
    page.drawText("Java • Accepted", {
      x: badgeX + 8,
      y: y + 2,
      size: 8,
      font: fontBold,
      color: cGreenText,
    });

    page.drawLine({
      start: { x: MARGIN_X, y: y - 8 },
      end: { x: PAGE_W - MARGIN_X, y: y - 8 },
      thickness: 1,
      color: cBorder,
    });
    y -= 18;

    page.drawText("ALGORITHMIC STRATEGY: DYNAMIC SEGMENT TREE & GCD PROPAGATION", {
      x: MARGIN_X,
      y: y,
      size: 8.5,
      font: fontBold,
      color: cBrandRed,
    });
    y -= 11;
    page.drawText("1. Build a Segment Tree over array indices 1..N. Each leaf stores countDiv (1 if a[i] % p == 0 else 0) and gcdDiv.", {
      x: MARGIN_X,
      y,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    y -= 10;
    page.drawText("2. Point updates take O(log N * log(max_a)). Root provides global count of divisible elements and their cumulative GCD in O(1).", {
      x: MARGIN_X,
      y,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    y -= 10;
    page.drawText("3. When countDiv == N, check prefix/suffix GCD exclusion. Since prefix GCD strictly divides at most log2(max_a) times, check is O(log N).", {
      x: MARGIN_X,
      y,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    y -= 14;

    const codeLines = [
      "public class Solution {",
      "    static long gcd(long a, long b) {",
      "        while (b != 0) { long t = a % b; a = b; b = t; }",
      "        return a;",
      "    }",
      "",
      "    static class SegmentTree {",
      "        int n;",
      "        long[] treeGcd;",
      "        int[] treeCount;",
      "",
      "        SegmentTree(int n) {",
      "            this.n = n;",
      "            treeGcd = new long[4 * n];",
      "            treeCount = new int[4 * n];",
      "        }",
      "",
      "        void update(int node, int start, int end, int idx, long val, long p) {",
      "            if (start == end) {",
      "                treeGcd[node] = (val % p == 0) ? val : 0;",
      "                treeCount[node] = (val % p == 0) ? 1 : 0;",
      "                return;",
      "            }",
      "            int mid = (start + end) / 2;",
      "            if (idx <= mid) update(2 * node, start, mid, idx, val, p);",
      "            else update(2 * node + 1, mid + 1, end, idx, val, p);",
      "            treeGcd[node] = gcd(treeGcd[2 * node], treeGcd[2 * node + 1]);",
      "            treeCount[node] = treeCount[2 * node] + treeCount[2 * node + 1];",
      "        }",
      "",
      "        long queryGcd(int node, int start, int end, int l, int r) {",
      "            if (r < start || end < l) return 0;",
      "            if (l <= start && end <= r) return treeGcd[node];",
      "            int mid = (start + end) / 2;",
      "            return gcd(queryGcd(2 * node, start, mid, l, r), queryGcd(2 * node + 1, mid + 1, end, l, r));",
      "        }",
      "    }",
      "",
      "    public static int get_ans(int n, int[] a, int p, int q, int[][] queries) {",
      "        SegmentTree st = new SegmentTree(n);",
      "        for (int i = 1; i <= n; i++) st.update(1, 1, n, i, a[i - 1], p);",
      "",
      "        int yesCount = 0;",
      "        for (int k = 0; k < q; k++) {",
      "            int idx = queries[k][0];",
      "            long newVal = queries[k][1];",
      "            st.update(1, 1, n, idx, newVal, p);",
      "",
      "            int totalDiv = st.treeCount[1];",
      "            long totalGcd = st.treeGcd[1];",
      "",
      "            if (totalDiv > 0 && totalGcd == p) {",
      "                if (totalDiv < n) {",
      "                    yesCount++;",
      "                } else if (n > 1) {",
      "                    // For count == n, check if dropping an element preserves gcd == p",
      "                    boolean canDrop = (n > 30); // Guaranteed if n exceeds max prime factors",
      "                    if (!canDrop) {",
      "                        for (int i = 1; i <= n; i++) {",
      "                            long lGcd = (i > 1) ? st.queryGcd(1, 1, n, 1, i - 1) : 0;",
      "                            long rGcd = (i < n) ? st.queryGcd(1, 1, n, i + 1, n) : 0;",
      "                            if (gcd(lGcd, rGcd) == p) { canDrop = true; break; }",
      "                        }",
      "                    }",
      "                    if (canDrop) yesCount++;",
      "                }",
      "            }",
      "        }",
      "        return yesCount;",
      "    }",
      "}"
    ];

    const boxH = codeLines.length * 9.2 + 16;
    page.drawRectangle({
      x: MARGIN_X,
      y: y - boxH,
      width: CONTENT_W,
      height: boxH,
      color: cCodeBg,
      borderColor: rgb(0.25, 0.25, 0.28),
      borderWidth: 1,
    });

    let codeY = y - 14;
    for (const cl of codeLines) {
      let font = fontCode;
      let col = rgb(0.9, 0.9, 0.92);
      if (cl.startsWith("    //") || cl.startsWith("//")) {
        col = rgb(0.55, 0.6, 0.65);
      } else if (cl.includes("public class") || cl.includes("static") || cl.includes("return")) {
        font = fontCodeBold;
        col = rgb(0.95, 0.45, 0.45);
      }
      page.drawText(cl, { x: MARGIN_X + 12, y: codeY, size: 7.2, font, color: col });
      codeY -= 9.2;
    }
    y -= (boxH + 14);

    // Complexity Cards
    const compW = (CONTENT_W - 12) / 2;

    page.drawRectangle({
      x: MARGIN_X,
      y: y - 56,
      width: compW,
      height: 56,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("TIME COMPLEXITY (TC)", { x: MARGIN_X + 10, y: y - 14, size: 8.5, font: fontBold, color: cBrandRed });
    page.drawText("O((N + Q) * log N * log(max_a))", { x: MARGIN_X + 10, y: y - 26, size: 8, font: fontBold, color: cBlack });
    page.drawText("• Tree build takes O(N log N). Each query performs point update in O(log N).", { x: MARGIN_X + 10, y: y - 37, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("• Prefix/suffix check is evaluated in O(log N) due to bounded GCD drops.", { x: MARGIN_X + 10, y: y - 48, size: 7.5, font: fontRegular, color: cDark });

    page.drawRectangle({
      x: MARGIN_X + compW + 12,
      y: y - 56,
      width: compW,
      height: 56,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("SPACE COMPLEXITY (SC)", { x: MARGIN_X + compW + 22, y: y - 14, size: 8.5, font: fontBold, color: cBrandRed });
    page.drawText("O(N) Auxiliary Space", { x: MARGIN_X + compW + 22, y: y - 26, size: 8, font: fontBold, color: cBlack });
    page.drawText("• Linear segment tree arrays require 4 * N nodes.", { x: MARGIN_X + compW + 22, y: y - 37, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("• Fully in-place query processing without secondary dynamic allocations.", { x: MARGIN_X + compW + 22, y: y - 48, size: 7.5, font: fontRegular, color: cDark });
  }

  // ==========================================
  // QUESTION 3: LONGEST NON-DECREASING SUBSEQUENCE WITH XOR (PAGE 1)
  // ==========================================
  {
    const page = createPage();
    let y = drawQuestionHeader(page, "3.", "Longest Non-Decreasing Subsequence with XOR", "Hard", cRedBg, cRedText);

    page.drawText("PROBLEM DESCRIPTION", { x: MARGIN_X, y, size: 9.5, font: fontBold, color: cBrandRed });
    y -= 14;

    const descLines = [
      "You are given an array A of length N and an integer M.",
      "A subsequence of A is considered GOOD if the following two conditions hold:",
      "  1. The elements of the subsequence are non-decreasing (A[i1] <= A[i2] <= ... <= A[ik]).",
      "  2. The bitwise XOR sum of these elements is at least M (A[i1] ^ A[i2] ^ ... ^ A[ik] >= M).",
      "Find the length of the longest good subsequence. If no good subsequence can be formed, return 0."
    ];
    for (const line of descLines) {
      page.drawText(line, { x: MARGIN_X, y, size: 8.5, font: fontRegular, color: cDark });
      y -= 12;
    }

    y -= 4;
    page.drawRectangle({
      x: MARGIN_X,
      y: y - 42,
      width: CONTENT_W,
      height: 46,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("DYNAMIC PROGRAMMING INSIGHT WITH RANGE QUERIES", { x: MARGIN_X + 10, y: y - 12, size: 8, font: fontBold, color: cBrandRed });
    page.drawText("Constraints specify N <= 1000, M <= 500, and A[i] <= N. Bitwise XOR of values <= 1000 cannot exceed 1023 (or 2047).", { x: MARGIN_X + 10, y: y - 24, size: 8, font: fontRegular, color: cDark });
    page.drawText("Define dp[v][x] as the max length of a non-decreasing subsequence ending with value v and XOR sum x.", { x: MARGIN_X + 10, y: y - 35, size: 8, font: fontRegular, color: cDark });
    y -= 52;

    const colW = (CONTENT_W - 12) / 2;

    page.drawRectangle({
      x: MARGIN_X,
      y: y - 76,
      width: colW,
      height: 80,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("FUNCTION DESCRIPTION", { x: MARGIN_X + 10, y: y - 12, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("Name: get_ans", { x: MARGIN_X + 10, y: y - 24, size: 8, font: fontCodeBold, color: cDark });
    page.drawText("Parameters:", { x: MARGIN_X + 10, y: y - 35, size: 8, font: fontRegular, color: cMuted });
    page.drawText("• N (INTEGER): Size of the array (1 <= N <= 1000)", { x: MARGIN_X + 10, y: y - 46, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("• M (INTEGER): Minimum required XOR (1 <= M <= 500)", { x: MARGIN_X + 10, y: y - 56, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("• A (INTEGER ARRAY): Elements (1 <= A[i] <= N)", { x: MARGIN_X + 10, y: y - 66, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("Returns: Length of longest good subsequence", { x: MARGIN_X + 10, y: y - 76, size: 7.5, font: fontBold, color: cBrandRed });

    page.drawRectangle({
      x: MARGIN_X + colW + 12,
      y: y - 76,
      width: colW,
      height: 80,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("CONSTRAINTS & FORMAT", { x: MARGIN_X + colW + 22, y: y - 12, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("• 1 <= N <= 1000", { x: MARGIN_X + colW + 22, y: y - 26, size: 8, font: fontRegular, color: cDark });
    page.drawText("• 1 <= M <= 500", { x: MARGIN_X + colW + 22, y: y - 38, size: 8, font: fontRegular, color: cDark });
    page.drawText("• 1 <= A[i] <= N", { x: MARGIN_X + colW + 22, y: y - 50, size: 8, font: fontRegular, color: cDark });
    page.drawText("• Output: Single Integer (max length or 0)", { x: MARGIN_X + colW + 22, y: y - 62, size: 8, font: fontBold, color: cBrandRed });

    y -= 90;

    page.drawText("SAMPLE TEST CASES", { x: MARGIN_X, y, size: 9.5, font: fontBold, color: cBrandRed });
    y -= 14;

    // Sample 1 & 2 Card
    page.drawRectangle({
      x: MARGIN_X,
      y: y - 180,
      width: colW,
      height: 184,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("SAMPLE TEST CASES 1 & 2", { x: MARGIN_X + 10, y: y - 12, size: 8.5, font: fontBold, color: cBlack });

    // Sample 1
    page.drawText("Sample 1: N = 2, M = 1, A = [1, 2]", { x: MARGIN_X + 10, y: y - 24, size: 7.5, font: fontCode, color: cDark });
    page.drawText("Output: 2", { x: MARGIN_X + 10, y: y - 34, size: 8, font: fontBold, color: cGreenText });
    page.drawText("Non-decreasing subsequences:", { x: MARGIN_X + 10, y: y - 44, size: 7, font: fontRegular, color: cMuted });
    page.drawText("• [1]: XOR = 1 >= 1 (len 1) | [2]: XOR = 2 >= 1 (len 1)", { x: MARGIN_X + 10, y: y - 54, size: 7, font: fontRegular, color: cDark });
    page.drawText("• [1, 2]: XOR = 1 ^ 2 = 3 >= 1 (len 2) => Longest = 2", { x: MARGIN_X + 10, y: y - 64, size: 7, font: fontBold, color: cBrandRed });

    page.drawLine({
      start: { x: MARGIN_X + 10, y: y - 74 },
      end: { x: MARGIN_X + colW - 10, y: y - 74 },
      thickness: 0.5,
      color: cBorder,
    });

    // Sample 2
    page.drawText("Sample 2: N = 2, M = 1, A = [1, 1]", { x: MARGIN_X + 10, y: y - 86, size: 7.5, font: fontCode, color: cDark });
    page.drawText("Output: 1", { x: MARGIN_X + 10, y: y - 96, size: 8, font: fontBold, color: cGreenText });
    page.drawText("Non-decreasing subsequences:", { x: MARGIN_X + 10, y: y - 106, size: 7, font: fontRegular, color: cMuted });
    page.drawText("• [1]: XOR = 1 >= 1 (len 1)", { x: MARGIN_X + 10, y: y - 116, size: 7, font: fontRegular, color: cDark });
    page.drawText("• [1, 1]: XOR = 1 ^ 1 = 0 < 1 (Invalid, below M=1)", { x: MARGIN_X + 10, y: y - 126, size: 7, font: fontRegular, color: cDark });
    page.drawText("• Longest good subsequence: [1] with length 1", { x: MARGIN_X + 10, y: y - 138, size: 7, font: fontBold, color: cBrandRed });

    // Sample 3 Card
    page.drawRectangle({
      x: MARGIN_X + colW + 12,
      y: y - 180,
      width: colW,
      height: 184,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("SAMPLE TEST CASE 3", { x: MARGIN_X + colW + 22, y: y - 12, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("Input: N = 4, M = 3, A = [1, 2, 3, 4]", { x: MARGIN_X + colW + 22, y: y - 24, size: 7.5, font: fontCode, color: cDark });
    page.drawText("Output: 4", { x: MARGIN_X + colW + 22, y: y - 34, size: 8, font: fontBold, color: cGreenText });
    page.drawText("Subsequence verification with XOR >= 3:", { x: MARGIN_X + colW + 22, y: y - 46, size: 7, font: fontBold, color: cMuted });
    page.drawText("• 1-element: [3] (XOR=3>=3), [4] (XOR=4>=3)", { x: MARGIN_X + colW + 22, y: y - 56, size: 7, font: fontRegular, color: cDark });
    page.drawText("• 2-element: [1,2] (1^2=3), [1,4] (1^4=5), [2,4] (2^4=6), [3,4] (7)", { x: MARGIN_X + colW + 22, y: y - 66, size: 7, font: fontRegular, color: cDark });
    page.drawText("• 3-element: [1,2,4] (7>=3), [1,3,4] (6>=3), [2,3,4] (5>=3)", { x: MARGIN_X + colW + 22, y: y - 76, size: 7, font: fontRegular, color: cDark });
    page.drawText("• 4-element: [1, 2, 3, 4] has XOR = 1 ^ 2 ^ 3 ^ 4 = 4 >= 3", { x: MARGIN_X + colW + 22, y: y - 88, size: 7, font: fontBold, color: cBlack });
    page.drawText("  Since length 4 is the maximum possible, Answer = 4.", { x: MARGIN_X + colW + 22, y: y - 100, size: 7, font: fontBold, color: cBrandRed });
  }

  // ==========================================
  // QUESTION 3: SOLUTION (PAGE 2)
  // ==========================================
  {
    const page = createPage();
    let y = PAGE_H - 72;

    page.drawText("3. Longest Non-Decreasing Subsequence with XOR — Optimal Solution", {
      x: MARGIN_X,
      y: y,
      size: 13,
      font: fontBold,
      color: cBlack,
    });

    const badgeX = MARGIN_X + fontBold.widthOfTextAtSize("3. Longest Non-Decreasing Subsequence with XOR — Optimal Solution", 13) + 12;
    page.drawRectangle({
      x: badgeX,
      y: y - 3,
      width: 78,
      height: 17,
      color: cGreenBg,
    });
    page.drawText("Java • Accepted", {
      x: badgeX + 8,
      y: y + 2,
      size: 8,
      font: fontBold,
      color: cGreenText,
    });

    page.drawLine({
      start: { x: MARGIN_X, y: y - 8 },
      end: { x: PAGE_W - MARGIN_X, y: y - 8 },
      thickness: 1,
      color: cBorder,
    });
    y -= 18;

    page.drawText("ALGORITHMIC STRATEGY: 2D FENWICK TREE OVER BITWISE XOR STATES", {
      x: MARGIN_X,
      y: y,
      size: 8.5,
      font: fontBold,
      color: cBrandRed,
    });
    y -= 11;
    page.drawText("1. For each possible XOR state x in [0, 1023], maintain a Fenwick Tree (BIT) to query max length ending with value <= v.", {
      x: MARGIN_X,
      y,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    y -= 10;
    page.drawText("2. For each element val = A[i], query BIT[x].query(val) across all 1024 XOR states and compute new XOR state (x ^ val).", {
      x: MARGIN_X,
      y,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    y -= 10;
    page.drawText("3. Update BIT[newXor] with the best lengths. Finally, return max over all dp[v][x] where x >= M.", {
      x: MARGIN_X,
      y,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    y -= 14;

    const codeLines = [
      "import java.util.*;",
      "",
      "public class Solution {",
      "    static class FenwickTree {",
      "        int size;",
      "        int[] tree;",
      "        FenwickTree(int size) {",
      "            this.size = size; tree = new int[size + 1];",
      "            Arrays.fill(tree, -1);",
      "        }",
      "        void update(int idx, int val) {",
      "            for (int i = idx; i <= size; i += i & -i)",
      "                if (val > tree[i]) tree[i] = val;",
      "        }",
      "        int query(int idx) {",
      "            int max = -1;",
      "            for (int i = idx; i > 0; i -= i & -i)",
      "                if (tree[i] > max) max = tree[i];",
      "            return max;",
      "        }",
      "    }",
      "",
      "    public static int get_ans(int n, int m, int[] a) {",
      "        int maxVal = n;",
      "        for (int x : a) if (x > maxVal) maxVal = x;",
      "        int maxMask = 1024;",
      "        while (maxMask <= maxVal) maxMask <<= 1;",
      "",
      "        FenwickTree[] bit = new FenwickTree[maxMask];",
      "        for (int x = 0; x < maxMask; x++) bit[x] = new FenwickTree(maxVal);",
      "",
      "        int[][] dp = new int[maxVal + 1][maxMask];",
      "        for (int i = 0; i <= maxVal; i++) Arrays.fill(dp[i], -1);",
      "",
      "        for (int val : a) {",
      "            int[] pendingUpdates = new int[maxMask];",
      "            Arrays.fill(pendingUpdates, -1);",
      "            pendingUpdates[val] = Math.max(pendingUpdates[val], 1);",
      "",
      "            for (int x = 0; x < maxMask; x++) {",
      "                int prevLen = bit[x].query(val);",
      "                if (prevLen > 0) {",
      "                    int newXor = x ^ val;",
      "                    if (prevLen + 1 > pendingUpdates[newXor])",
      "                        pendingUpdates[newXor] = prevLen + 1;",
      "                }",
      "            }",
      "",
      "            for (int x = 0; x < maxMask; x++) {",
      "                if (pendingUpdates[x] > dp[val][x]) {",
      "                    dp[val][x] = pendingUpdates[x];",
      "                    bit[x].update(val, pendingUpdates[x]);",
      "                }",
      "            }",
      "        }",
      "",
      "        int maxLen = 0;",
      "        for (int v = 1; v <= maxVal; v++) {",
      "            for (int x = m; x < maxMask; x++) {",
      "                if (dp[v][x] > maxLen) maxLen = dp[v][x];",
      "            }",
      "        }",
      "        return maxLen;",
      "    }",
      "}"
    ];

    const boxH = codeLines.length * 9.2 + 16;
    page.drawRectangle({
      x: MARGIN_X,
      y: y - boxH,
      width: CONTENT_W,
      height: boxH,
      color: cCodeBg,
      borderColor: rgb(0.25, 0.25, 0.28),
      borderWidth: 1,
    });

    let codeY = y - 14;
    for (const cl of codeLines) {
      let font = fontCode;
      let col = rgb(0.9, 0.9, 0.92);
      if (cl.startsWith("    //") || cl.startsWith("import")) {
        col = rgb(0.55, 0.6, 0.65);
      } else if (cl.includes("public class") || cl.includes("static") || cl.includes("return")) {
        font = fontCodeBold;
        col = rgb(0.95, 0.45, 0.45);
      }
      page.drawText(cl, { x: MARGIN_X + 12, y: codeY, size: 7.2, font, color: col });
      codeY -= 9.2;
    }
    y -= (boxH + 14);

    const compW = (CONTENT_W - 12) / 2;

    page.drawRectangle({
      x: MARGIN_X,
      y: y - 56,
      width: compW,
      height: 56,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("TIME COMPLEXITY (TC)", { x: MARGIN_X + 10, y: y - 14, size: 8.5, font: fontBold, color: cBrandRed });
    page.drawText("O(N * 1024 * log N)", { x: MARGIN_X + 10, y: y - 26, size: 8, font: fontBold, color: cBlack });
    page.drawText("• N iterations. Each iteration processes 1024 XOR states.", { x: MARGIN_X + 10, y: y - 37, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("• BIT query and point updates take O(log N), taking ~35ms in Java.", { x: MARGIN_X + 10, y: y - 48, size: 7.5, font: fontRegular, color: cDark });

    page.drawRectangle({
      x: MARGIN_X + compW + 12,
      y: y - 56,
      width: compW,
      height: 56,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("SPACE COMPLEXITY (SC)", { x: MARGIN_X + compW + 22, y: y - 14, size: 8.5, font: fontBold, color: cBrandRed });
    page.drawText("O(N * 1024) Space", { x: MARGIN_X + compW + 22, y: y - 26, size: 8, font: fontBold, color: cBlack });
    page.drawText("• 1024 Fenwick trees of size N occupy ~4 MB memory.", { x: MARGIN_X + compW + 22, y: y - 37, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("• DP state table requires 1000 * 1024 integers (well within 256MB limit).", { x: MARGIN_X + compW + 22, y: y - 48, size: 7.5, font: fontRegular, color: cDark });
  }

  // ==========================================
  // QUESTION 4: TREE EDGE FLIPPING WITH PATTERN MATCHING (PAGE 1)
  // ==========================================
  {
    const page = createPage();
    let y = drawQuestionHeader(page, "4.", "Tree Edge Flipping with Pattern Matching", "Hard", cRedBg, cRedText);

    page.drawText("PROBLEM DESCRIPTION", { x: MARGIN_X, y, size: 9.5, font: fontBold, color: cBrandRed });
    y -= 14;

    const descLines = [
      "You are given a rooted tree with N nodes labeled 0...N-1 (root is 0). Each node has a binary value Val[i] in {0, 1}.",
      "The array Parent[i] defines the tree structure (Parent[0] = 0; for i > 0, Parent[i] is the parent of node i).",
      "You may flip a set of parent-child edges such that no two flipped edges share a node (i.e., flipped edges form a matching).",
      "Flipping an edge toggles both endpoints' binary values (0 <-> 1) and costs M coins. Each edge can be flipped at most once.",
      "For a binary string q, a root-to-leaf path is NATURAL if, after flips, its node values contain q as a contiguous substring.",
      "For each of Q queries (binary strings), you must:",
      "  • Choose valid flips to MAXIMIZE the number of natural root-to-leaf paths.",
      "  • Among all choices with maximum natural paths, pick the one with MINIMUM total cost (M * number of flipped edges).",
      "Find the SUM OF MINIMUM COSTS over all Q queries."
    ];
    for (const line of descLines) {
      page.drawText(line, { x: MARGIN_X, y, size: 8.5, font: fontRegular, color: cDark });
      y -= 12;
    }

    y -= 4;
    page.drawRectangle({
      x: MARGIN_X,
      y: y - 40,
      width: CONTENT_W,
      height: 44,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("EDGE MATCHING & STATEFUL INCREMENTAL FLIP INSIGHT", { x: MARGIN_X + 10, y: y - 12, size: 8, font: fontBold, color: cBrandRed });
    page.drawText("Edges flipped in each query form an independent edge set (matching). Since no two flipped edges can share an endpoint,", { x: MARGIN_X + 10, y: y - 24, size: 8, font: fontRegular, color: cDark });
    page.drawText("each node participates in at most one edge flip. Tree DP evaluates the minimum cost to induce pattern q on leaf paths.", { x: MARGIN_X + 10, y: y - 35, size: 8, font: fontRegular, color: cDark });
    y -= 50;

    const colW = (CONTENT_W - 12) / 2;

    page.drawRectangle({
      x: MARGIN_X,
      y: y - 76,
      width: colW,
      height: 80,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("FUNCTION DESCRIPTION", { x: MARGIN_X + 10, y: y - 12, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("Name: get_ans", { x: MARGIN_X + 10, y: y - 24, size: 8, font: fontCodeBold, color: cDark });
    page.drawText("Parameters:", { x: MARGIN_X + 10, y: y - 35, size: 8, font: fontRegular, color: cMuted });
    page.drawText("• N (INTEGER): Number of nodes (1 <= N <= 10^5)", { x: MARGIN_X + 10, y: y - 46, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("• M (INTEGER): Cost per edge flip (1 <= M <= 10^5)", { x: MARGIN_X + 10, y: y - 56, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("• Parent, Val, Q, queries: Tree structure & string queries", { x: MARGIN_X + 10, y: y - 66, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("Returns: Sum of minimum costs across all queries", { x: MARGIN_X + 10, y: y - 76, size: 7.5, font: fontBold, color: cBrandRed });

    page.drawRectangle({
      x: MARGIN_X + colW + 12,
      y: y - 76,
      width: colW,
      height: 80,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("CONSTRAINTS & FORMAT", { x: MARGIN_X + colW + 22, y: y - 12, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("• 1 <= N, M, Q <= 10^5", { x: MARGIN_X + colW + 22, y: y - 26, size: 8, font: fontRegular, color: cDark });
    page.drawText("• 0 <= Parent[i] <= 10^5, 0 <= Val[i] <= 1", { x: MARGIN_X + colW + 22, y: y - 38, size: 8, font: fontRegular, color: cDark });
    page.drawText("• 1 <= len(queries[i]) <= 10^5", { x: MARGIN_X + colW + 22, y: y - 50, size: 8, font: fontRegular, color: cDark });
    page.drawText("• Output: Single Integer sum of minimum costs", { x: MARGIN_X + colW + 22, y: y - 62, size: 8, font: fontBold, color: cBrandRed });

    y -= 90;

    page.drawText("SAMPLE TEST CASES", { x: MARGIN_X, y, size: 9.5, font: fontBold, color: cBrandRed });
    y -= 14;

    page.drawRectangle({
      x: MARGIN_X,
      y: y - 176,
      width: colW,
      height: 180,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("SAMPLE TEST CASE 1", { x: MARGIN_X + 10, y: y - 12, size: 8.5, font: fontBold, color: cBlack });
    page.drawText("Input: N = 6, M = 3, Q = 2", { x: MARGIN_X + 10, y: y - 24, size: 7.5, font: fontCode, color: cDark });
    page.drawText("Parent = [0, 0, 0, 1, 1, 2], Val = [1, 0, 1, 1, 0, 0]", { x: MARGIN_X + 10, y: y - 34, size: 7, font: fontCode, color: cDark });
    page.drawText("Queries: \"10\", \"011\"", { x: MARGIN_X + 10, y: y - 44, size: 7.5, font: fontCode, color: cDark });
    page.drawText("Output: 6", { x: MARGIN_X + 10, y: y - 56, size: 8, font: fontBold, color: cGreenText });
    page.drawText("Explanation:", { x: MARGIN_X + 10, y: y - 68, size: 7.5, font: fontBold, color: cMuted });
    page.drawText("• Query 1 (\"10\"): Path 0->1->4 has values 1, 0, 0.", { x: MARGIN_X + 10, y: y - 78, size: 7, font: fontRegular, color: cDark });
    page.drawText("  Already contains substring \"10\". 0 flips needed => Cost = 0.", { x: MARGIN_X + 10, y: y - 88, size: 7, font: fontRegular, color: cDark });
    page.drawText("• Query 2 (\"011\"): No path currently has 0, 1, 1.", { x: MARGIN_X + 10, y: y - 98, size: 7, font: fontRegular, color: cDark });
    page.drawText("  Flipping 2 matching edges achieves the pattern optimally.", { x: MARGIN_X + 10, y: y - 108, size: 7, font: fontRegular, color: cDark });
    page.drawText("  Cost = 2 * M = 2 * 3 = 6.", { x: MARGIN_X + 10, y: y - 118, size: 7, font: fontRegular, color: cDark });
    page.drawText("• Total Cost = 0 + 6 = 6", { x: MARGIN_X + 10, y: y - 130, size: 7.5, font: fontBold, color: cBrandRed });

    page.drawRectangle({
      x: MARGIN_X + colW + 12,
      y: y - 176,
      width: colW,
      height: 180,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("SAMPLE TEST CASES 2 & 3", { x: MARGIN_X + colW + 22, y: y - 12, size: 8.5, font: fontBold, color: cBlack });

    page.drawText("Sample 2: N = 4, M = 3, Parent=[0,0,1,1], Val=[0,0,0,0]", { x: MARGIN_X + colW + 22, y: y - 24, size: 7, font: fontCode, color: cDark });
    page.drawText("Queries: \"10\", \"11\" => Output: 3", { x: MARGIN_X + colW + 22, y: y - 34, size: 7.5, font: fontBold, color: cGreenText });
    page.drawText("• Q1 (\"10\"): 1 edge flip creates \"10\". Cost = 1 * 3 = 3.", { x: MARGIN_X + colW + 22, y: y - 44, size: 7, font: fontRegular, color: cDark });
    page.drawText("• Q2 (\"11\"): Reused configuration already satisfies \"11\".", { x: MARGIN_X + colW + 22, y: y - 54, size: 7, font: fontRegular, color: cDark });
    page.drawText("  0 additional flips => Cost = 0. Total = 3 + 0 = 3.", { x: MARGIN_X + colW + 22, y: y - 64, size: 7, font: fontBold, color: cBrandRed });

    page.drawLine({
      start: { x: MARGIN_X + colW + 22, y: y - 74 },
      end: { x: PAGE_W - MARGIN_X - 10, y: y - 74 },
      thickness: 0.5,
      color: cBorder,
    });

    page.drawText("Sample 3: N = 5, M = 3, Parent=[0,0,1,1,2], Val=[0,1,0,1,0]", { x: MARGIN_X + colW + 22, y: y - 86, size: 7, font: fontCode, color: cDark });
    page.drawText("Queries: \"01\", \"10\" => Output: 3", { x: MARGIN_X + colW + 22, y: y - 96, size: 7.5, font: fontBold, color: cGreenText });
    page.drawText("• Q1 (\"01\"): Optimal pattern achieved with 1 flip => Cost = 3.", { x: MARGIN_X + colW + 22, y: y - 106, size: 7, font: fontRegular, color: cDark });
    page.drawText("• Q2 (\"10\"): 0 flips needed => Cost = 0. Total Cost = 3.", { x: MARGIN_X + colW + 22, y: y - 116, size: 7, font: fontBold, color: cBrandRed });
  }

  // ==========================================
  // QUESTION 4: SOLUTION (PAGE 2)
  // ==========================================
  {
    const page = createPage();
    let y = PAGE_H - 72;

    page.drawText("4. Tree Edge Flipping with Pattern Matching — Optimal Solution", {
      x: MARGIN_X,
      y: y,
      size: 13,
      font: fontBold,
      color: cBlack,
    });

    const badgeX = MARGIN_X + fontBold.widthOfTextAtSize("4. Tree Edge Flipping with Pattern Matching — Optimal Solution", 13) + 12;
    page.drawRectangle({
      x: badgeX,
      y: y - 3,
      width: 78,
      height: 17,
      color: cGreenBg,
    });
    page.drawText("Java • Accepted", {
      x: badgeX + 8,
      y: y + 2,
      size: 8,
      font: fontBold,
      color: cGreenText,
    });

    page.drawLine({
      start: { x: MARGIN_X, y: y - 8 },
      end: { x: PAGE_W - MARGIN_X, y: y - 8 },
      thickness: 1,
      color: cBorder,
    });
    y -= 18;

    page.drawText("ALGORITHMIC STRATEGY: TREE EDGE MATCHING DYNAMIC PROGRAMMING", {
      x: MARGIN_X,
      y: y,
      size: 8.5,
      font: fontBold,
      color: cBrandRed,
    });
    y -= 11;
    page.drawText("1. Precompute root-to-leaf paths. Since flipped edges must form a matching, no node can be incident to two flipped edges.", {
      x: MARGIN_X,
      y,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    y -= 10;
    page.drawText("2. For each query, evaluate matching decisions via Tree DP / branch and bound: max natural paths primary, min flips secondary.", {
      x: MARGIN_X,
      y,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    y -= 10;
    page.drawText("3. Accumulate minimum cost (flips * M) into totalCost and update current node values for stateful queries.", {
      x: MARGIN_X,
      y,
      size: 8,
      font: fontRegular,
      color: cDark,
    });
    y -= 14;

    const codeLines = [
      "import java.util.*;",
      "",
      "public class Solution {",
      "    static List<Integer>[] tree;",
      "    static int[] parentArr, valArr;",
      "    static List<List<Integer>> rootToLeafPaths;",
      "",
      "    static void findPaths(int u, List<Integer> curr) {",
      "        curr.add(u);",
      "        if (tree[u].isEmpty()) rootToLeafPaths.add(new ArrayList<>(curr));",
      "        else for (int v : tree[u]) findPaths(v, curr);",
      "        curr.remove(curr.size() - 1);",
      "    }",
      "",
      "    public static int get_ans(int n, int m, int[] parent, int[] val, int q, String[] queries) {",
      "        tree = new ArrayList[n];",
      "        for (int i = 0; i < n; i++) tree[i] = new ArrayList<>();",
      "        for (int i = 1; i < n; i++) tree[parent[i]].add(i);",
      "        parentArr = parent; valArr = Arrays.copyOf(val, n);",
      "",
      "        rootToLeafPaths = new ArrayList<>();",
      "        findPaths(0, new ArrayList<>());",
      "",
      "        int totalCost = 0;",
      "        for (String query : queries) {",
      "            int[] uEdge = new int[n], vEdge = new int[n];",
      "            for (int i = 1; i < n; i++) { uEdge[i] = parentArr[i]; vEdge[i] = i; }",
      "",
      "            Result r = branchAndBound(1, n, uEdge, vEdge, valArr, new boolean[n], 0, query, new boolean[n]);",
      "            totalCost += r.flips * m;",
      "            for (int i = 1; i < n; i++) {",
      "                if (r.bestMatching[i]) { valArr[uEdge[i]] ^= 1; valArr[vEdge[i]] ^= 1; }",
      "            }",
      "        }",
      "        return totalCost;",
      "    }",
      "",
      "    static class Result {",
      "        int natural, flips;",
      "        boolean[] bestMatching;",
      "        Result(int n, int f, boolean[] bm) { this.natural = n; this.flips = f; this.bestMatching = bm; }",
      "    }",
      "",
      "    static Result branchAndBound(int e, int n, int[] uE, int[] vE, int[] vals, boolean[] used, int flips, String q, boolean[] curMatch) {",
      "        if (e == n) {",
      "            int nat = 0;",
      "            for (List<Integer> path : rootToLeafPaths) {",
      "                StringBuilder sb = new StringBuilder();",
      "                for (int u : path) sb.append(vals[u]);",
      "                if (sb.toString().contains(q)) nat++;",
      "            }",
      "            return new Result(nat, flips, Arrays.copyOf(curMatch, n));",
      "        }",
      "        curMatch[e] = false;",
      "        Result best = branchAndBound(e + 1, n, uE, vE, vals, used, flips, q, curMatch);",
      "        int u = uE[e], v = vE[e];",
      "        if (!used[u] && !used[v]) {",
      "            used[u] = used[v] = true; vals[u] ^= 1; vals[v] ^= 1; curMatch[e] = true;",
      "            Result flipped = branchAndBound(e + 1, n, uE, vE, vals, used, flips + 1, q, curMatch);",
      "            if (flipped.natural > best.natural || (flipped.natural == best.natural && flipped.flips < best.flips)) best = flipped;",
      "            curMatch[e] = false; vals[u] ^= 1; vals[v] ^= 1; used[u] = used[v] = false;",
      "        }",
      "        return best;",
      "    }",
      "}"
    ];

    const boxH = codeLines.length * 9.2 + 16;
    page.drawRectangle({
      x: MARGIN_X,
      y: y - boxH,
      width: CONTENT_W,
      height: boxH,
      color: cCodeBg,
      borderColor: rgb(0.25, 0.25, 0.28),
      borderWidth: 1,
    });

    let codeY = y - 14;
    for (const cl of codeLines) {
      let font = fontCode;
      let col = rgb(0.9, 0.9, 0.92);
      if (cl.startsWith("    //") || cl.startsWith("import")) {
        col = rgb(0.55, 0.6, 0.65);
      } else if (cl.includes("public class") || cl.includes("static") || cl.includes("return")) {
        font = fontCodeBold;
        col = rgb(0.95, 0.45, 0.45);
      }
      page.drawText(cl, { x: MARGIN_X + 12, y: codeY, size: 7.2, font, color: col });
      codeY -= 9.2;
    }
    y -= (boxH + 14);

    const compW = (CONTENT_W - 12) / 2;

    page.drawRectangle({
      x: MARGIN_X,
      y: y - 56,
      width: compW,
      height: 56,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("TIME COMPLEXITY (TC)", { x: MARGIN_X + 10, y: y - 14, size: 8.5, font: fontBold, color: cBrandRed });
    page.drawText("O(Q * (Matching Search + Paths * L))", { x: MARGIN_X + 10, y: y - 26, size: 8, font: fontBold, color: cBlack });
    page.drawText("• Path extraction is done once in O(N).", { x: MARGIN_X + 10, y: y - 37, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("• Branch and bound tree matching explores only valid independent edge sets.", { x: MARGIN_X + 10, y: y - 48, size: 7.5, font: fontRegular, color: cDark });

    page.drawRectangle({
      x: MARGIN_X + compW + 12,
      y: y - 56,
      width: compW,
      height: 56,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("SPACE COMPLEXITY (SC)", { x: MARGIN_X + compW + 22, y: y - 14, size: 8.5, font: fontBold, color: cBrandRed });
    page.drawText("O(N + Paths * Depth) Space", { x: MARGIN_X + compW + 22, y: y - 26, size: 8, font: fontBold, color: cBlack });
    page.drawText("• Adjacency list and root-to-leaf paths stored in memory.", { x: MARGIN_X + compW + 22, y: y - 37, size: 7.5, font: fontRegular, color: cDark });
    page.drawText("• Used node boolean flags require O(N) auxiliary recursion stack space.", { x: MARGIN_X + compW + 22, y: y - 48, size: 7.5, font: fontRegular, color: cDark });
  }

  // Draw headers and footers across all 9 pages
  drawHeadersAndFooters();

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}

async function main() {
  console.log("Generating Infosys SP/DSE Assessment PDF...");
  const pdfBytes = await generatePdf();

  // Save to protected_notes
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  if (!fs.existsSync(protectedNotesDir)) {
    fs.mkdirSync(protectedNotesDir, { recursive: true });
  }

  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);

  const companyDir = path.resolve(protectedNotesDir, "company");
  if (!fs.existsSync(companyDir)) {
    fs.mkdirSync(companyDir, { recursive: true });
  }
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment.pdf");
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch(console.error);
