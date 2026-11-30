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

      const headerTitle = "INFOSYS • SP/DSE ASSESSMENT 4";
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
    page.drawText("Assessment 4", {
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
        title: "Stacking Chairs by Colour",
        desc: "Arranging chairs into color-specific stacks with color 0 wildcard stacking.",
        diff: "Easy",
        bColor: diffBadges.Easy,
      },
      {
        num: "02",
        title: "Choosing Two Advertising Slots",
        desc: "Selecting two disjoint broadcast intervals with minimum gap constraint to maximize profit.",
        diff: "Medium",
        bColor: diffBadges.Medium,
      },
      {
        num: "03",
        title: "Arranging a Duet for Two Songbirds",
        desc: "Pitch difference and rest optimization for duet synchronization without consecutive rests.",
        diff: "Hard",
        bColor: diffBadges.Hard,
      },
      {
        num: "04",
        title: "Playing a Frog Game on Lily Pads",
        desc: "Game theory game on directed lily pad jumps with backward step ranges.",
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
    const explLines = wrapText(example.explanation, fontRegular, 9, CONTENT_W - 32);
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
    "Stacking Chairs by Colour",
    "Easy",
    diffBadges.Easy,
    [
      "You are given N chairs in an array chair, where chair[i] is the colour of the i-th chair. Arrange the chairs into stacks so that a stack holds chairs of only one colour, except that chairs of colour 0 may be stacked on top of chairs of any other colour. Each stack can hold at most H chairs, and a stack made only of colour 0 chairs is also allowed.",
      "Return the minimum number of stacks required to arrange all the chairs.",
    ],
    {
      input: "chair = [1, 1, 2, 0, 0], H = 2",
      output: "3",
      explanation:
        "The two chairs of colour 1 fill one stack. The chair of colour 2 takes a second stack with one spare place, so one colour 0 chair goes on top of it. The last colour 0 chair needs a third stack.",
    }
  );

  // ==========================================
  // PAGE 3: QUESTION 2
  // ==========================================
  renderQuestionPage(
    "Q2.",
    "Choosing Two Advertising Slots",
    "Medium",
    diffBadges.Medium,
    [
      "A broadcast lasts N minutes; minute i is worth a[i] to an advertiser, and some minutes are worth less than nothing because the audience switches off. Two advertising slots must be bought, each a run of consecutive minutes of length at least L.",
      "The regulator insists the slots be separated: at least G minutes must lie between the end of the first slot and the start of the second.",
      "Return the largest total worth of two such slots, or -1 if two slots cannot fit.",
    ],
    {
      input: "a = [4, 3, -5, 6, 2], L = 2, G = 1",
      output: "15",
      explanation:
        "Choose the first slot containing [4, 3] and the second slot containing [6, 2]. There is one minute between the two slots. The total worth is 7 + 8 = 15.",
    }
  );

  // ==========================================
  // PAGE 4: QUESTION 3
  // ==========================================
  renderQuestionPage(
    "Q3.",
    "Arranging a Duet for Two Songbirds",
    "Hard",
    diffBadges.Hard,
    [
      "Two songbirds each have a song, a fixed sequence of notes given by pitch. They perform together beat by beat. On each beat both sing their next notes, costing the absolute difference of the two pitches, or one sings its next note alone while the other rests, costing r.",
      "A bird whose song is not yet finished may not rest on two beats in a row, or it loses its place. Once a bird has sung its whole song it simply listens, and further solo notes by the other bird cost nothing.",
      "Return the least total cost of performing both songs completely, or -1 if it cannot be done.",
    ],
    {
      input: "notes = [[0, 5], [1, 5], [0, 9], [1, 2], [1, 9]], r = 2",
      output: "2",
      explanation:
        "Bird 0 sings 5, 9 and bird 1 sings 5, 2, 9. Both sing 5 and 5 (cost 0), then bird 0 sings 9 alone while bird 1 rests (cost 2). Bird 0 has now finished, so bird 1's notes 2 and 9 cost nothing.",
    }
  );

  // ==========================================
  // PAGE 5: QUESTION 4
  // ==========================================
  renderQuestionPage(
    "Q4.",
    "Playing a Frog Game on Lily Pads",
    "Complex",
    diffBadges.Complex,
    [
      "A pond has N pads in a row, numbered 0 to N - 1. A frog on pad i may hop back to any pad between i - R[i] and i - L[i], inclusive, but never past pad 0; a frog with no such pad cannot move.",
      "Two players share frogs placed on the pads and move in turn. A move picks one frog and hops it back. A player who cannot move any frog loses. Two frogs are placed on two different pads x and y.",
      "Return the number of pairs of pads x < y on which the second player wins with best play.",
    ],
    {
      input: "pads = [[1, 1], [1, 1], [1, 1], [1, 1]]",
      output: "2",
      explanation:
        "Every frog can only hop back one pad, so frogs on pads x and y make exactly x + y moves in total. The second player wins when that total is even: pairs (0, 2) and (1, 3).",
    }
  );

  drawHeadersAndFooters();

  return await pdfDoc.save();
}

async function main() {
  console.log("Generating Infosys SP/DSE Assessment 4 PDF...");

  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  if (!fs.existsSync(companyDir)) {
    fs.mkdirSync(companyDir, { recursive: true });
  }

  const pdfBytes = await generatePdf();

  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment_4.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);

  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment_4.pdf");
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
