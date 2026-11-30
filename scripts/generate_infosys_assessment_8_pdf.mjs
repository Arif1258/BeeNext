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

      const headerTitle = "INFOSYS • SP/DSE ASSESSMENT 8";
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
    page.drawText("Assessment 8", {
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
        title: "Serving Coffee in a Circular Queue",
        desc: "Simulation and modular arithmetic to determine total served cups before coffee beans deplete.",
        diff: "Easy",
        bColor: diffBadges.Easy,
      },
      {
        num: "02",
        title: "Minimizing Student Waiting Time",
        desc: "Binary search on answer and greedy bus dispatch scheduling to minimize max student wait.",
        diff: "Medium",
        bColor: diffBadges.Medium,
      },
      {
        num: "03",
        title: "Maximum Freelancer Earnings with Rest Days",
        desc: "Dynamic programming with binary search (weighted interval scheduling) with rest gap constraints.",
        diff: "Hard",
        bColor: diffBadges.Hard,
      },
      {
        num: "04",
        title: "Counting Secure Locker Codes",
        desc: "Digit dynamic programming with remainder tracking modulo K and adjacent digit mismatch constraints.",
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
    "Serving Coffee in a Circular Queue",
    "Easy",
    diffBadges.Easy,
    [
      "In an office, N employees stand in a circle around a coffee machine. They are numbered 0 to N - 1. The machine starts with B grams of coffee beans.",
      "Employees are served one cup at a time, in the order 0, 1, ..., N - 1, and then the order starts again from employee 0, round after round.",
      "Every time employee i is served, the machine uses cups[i] grams of beans.",
      "As soon as the beans left are not enough for the employee whose turn it is, the machine stops completely.",
      "Return the total number of cups the machine serves.",
    ],
    {
      input: "cups = [3, 2, 4], B = 14",
      output: "5",
      explanation: [
        "The first round consumes 3 + 2 + 4 = 9 grams, leaving 5 grams. The next two employees consume 3 and 2 grams, respectively. No beans remain for the next employee. Therefore, a total of 5 cups are served.",
      ],
    }
  );

  // ==========================================
  // PAGE 3: QUESTION 2
  // ==========================================
  renderQuestionPage(
    "Q2.",
    "Minimizing Student Waiting Time",
    "Medium",
    diffBadges.Medium,
    [
      "After a placement drive, N students are waiting to leave the campus. Student i reaches the gate at minute arrivals[i].",
      "The college has buses shuttle buses, and each bus can carry at most capacity students.",
      "Every bus makes at most one trip, and you may choose the minute at which it leaves.",
      "A student can board a bus only if they have reached the gate by the time it leaves. Arriving exactly at the departure minute is allowed.",
      "Every student must board exactly one bus.",
      "The waiting time of a student is the departure minute of their bus minus their arrival minute.",
      "Return the minimum possible maximum waiting time among all students, or -1 if transporting all students is impossible.",
    ],
    {
      input: "arrivals = [1, 2, 5, 6, 10], buses = 3, capacity = 2",
      output: "1",
      explanation: [
        "• Bus 1 departs at minute 2 with students arriving at minutes 1 and 2.",
        "• Bus 2 departs at minute 6 with students arriving at minutes 5 and 6.",
        "• Bus 3 departs at minute 10 with the remaining student.",
        "The maximum waiting time is 1 minute, which is the minimum possible.",
      ],
    }
  );

  // ==========================================
  // PAGE 4: QUESTION 3
  // ==========================================
  renderQuestionPage(
    "Q3.",
    "Maximum Freelancer Earnings with Rest Days",
    "Hard",
    diffBadges.Hard,
    [
      "A freelancer has received N gig offers. Gig i runs from day start to day end, both days included, and pays pay rupees.",
      "It is given as gigs[i] = [start, end, pay].",
      "The freelancer can work on only one gig at a time. After finishing a gig, they must rest for at least R full days before starting the next one.",
      "In other words, after a gig that ends on day e, the next gig can start only on day e + R + 1 or later.",
      "A gig must be done completely or not at all.",
      "Return the maximum total pay the freelancer can earn.",
    ],
    {
      input: "gigs = [[1, 3, 50], [4, 6, 60], [8, 9, 40]], R = 1",
      output: "100",
      explanation: [
        "Select the second gig from day 4 to day 6, rest on day 7, and complete the third gig from day 8 to day 9.",
        "Maximum total pay = 60 + 40 = 100 rupees.",
      ],
    }
  );

  // ==========================================
  // PAGE 5: QUESTION 4
  // ==========================================
  renderQuestionPage(
    "Q4.",
    "Counting Secure Locker Codes",
    "Complex",
    diffBadges.Complex,
    [
      "A bank issues secret locker codes. A code is a positive integer between 1 and N, both included.",
      "A code is called secure only if both rules hold:",
      "• The sum of its digits is divisible by K.",
      "• No two neighbouring digits are the same.",
      "The limit N can be very large, so it is given to you as a string.",
      "Return the number of secure codes between 1 and N. Since the answer can be huge, return it modulo 1000000007.",
    ],
    {
      input: 'N = "30", K = 3',
      output: "10",
      explanation: [
        "The valid secure codes are 3, 6, 9, 12, 15, 18, 21, 24, 27 and 30.",
        "All these numbers have digit sums divisible by 3, and no two neighbouring digits are identical.",
      ],
    }
  );

  drawHeadersAndFooters();

  return await pdfDoc.save();
}

async function main() {
  console.log("Generating Infosys SP/DSE Assessment 8 PDF...");

  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  if (!fs.existsSync(companyDir)) {
    fs.mkdirSync(companyDir, { recursive: true });
  }

  const pdfBytes = await generatePdf();

  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment_8.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);

  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment_8.pdf");
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
