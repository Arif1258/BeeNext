import fs from "fs";
import path from "path";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

async function generatePdf() {
  const pdfDoc = await PDFDocument.create();

  // Standard high-quality fonts
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  // Dimensions
  const PAGE_W = 595.28;
  const PAGE_H = 841.89;
  const MARGIN_X = 45;
  const CONTENT_W = PAGE_W - MARGIN_X * 2;

  // Colors matching BeeNext design
  const cBrandRed = rgb(0.89, 0.14, 0.19); // #E3242B BeeNext signature red
  const cBlack = rgb(0.1, 0.1, 0.12);
  const cDark = rgb(0.18, 0.18, 0.22);
  const cMuted = rgb(0.42, 0.42, 0.48);
  const cLightBg = rgb(0.97, 0.97, 0.98);
  const cCardBg = rgb(1, 1, 1);
  const cBorder = rgb(0.88, 0.88, 0.91);
  const cWhite = rgb(1, 1, 1);

  // Category Accent Badges
  const badges = {
    red: { bg: rgb(0.99, 0.92, 0.92), text: rgb(0.86, 0.15, 0.15) },
    yellow: { bg: rgb(0.99, 0.96, 0.89), text: rgb(0.78, 0.45, 0.04) },
    blue: { bg: rgb(0.92, 0.95, 0.99), text: rgb(0.12, 0.42, 0.78) },
    green: { bg: rgb(0.91, 0.97, 0.93), text: rgb(0.08, 0.50, 0.24) },
    purple: { bg: rgb(0.95, 0.92, 0.99), text: rgb(0.50, 0.22, 0.78) },
    teal: { bg: rgb(0.91, 0.97, 0.97), text: rgb(0.08, 0.52, 0.52) },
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
        page.drawText("BEENEXT • Company Preparation Series", {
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

      const headerTitle = "INFOSYS • SP/DSE INTERVIEW EXPERIENCE 1";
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

    // Exact Title (two lines as requested):
    // Line 1: Infosys SP/DSE
    // Line 2: Interview Experience 1
    page.drawText("Infosys SP/DSE", {
      x: MARGIN_X,
      y: PAGE_H - 188,
      size: 26,
      font: fontBold,
      color: cBlack,
    });
    page.drawText("Interview Experience 1", {
      x: MARGIN_X,
      y: PAGE_H - 218,
      size: 22,
      font: fontBold,
      color: cBrandRed,
    });

    page.drawText("Technical Interview Rounds, Candidate Questions & Curated Topic Checklist", {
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
    page.drawText("ABOUT THIS INTERVIEW EXPERIENCE", {
      x: MARGIN_X + 15,
      y: PAGE_H - 280,
      size: 9,
      font: fontBold,
      color: cDark,
    });
    page.drawText("This specialized document compiles the exact interview questions and technical topics asked during", {
      x: MARGIN_X + 15,
      y: PAGE_H - 296,
      size: 8.5,
      font: fontRegular,
      color: cMuted,
    });
    page.drawText("the Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) technical interview.", {
      x: MARGIN_X + 15,
      y: PAGE_H - 310,
      size: 8.5,
      font: fontRegular,
      color: cMuted,
    });
    page.drawText("It serves as an authentic question checklist covering all 6 interview sections for focused preparation.", {
      x: MARGIN_X + 15,
      y: PAGE_H - 324,
      size: 8.5,
      font: fontRegular,
      color: cMuted,
    });

    // Table of contents / Topics Overview
    page.drawText("INTERVIEW ROUNDS & TOPICS INCLUDED", {
      x: MARGIN_X,
      y: PAGE_H - 365,
      size: 11,
      font: fontBold,
      color: cBlack,
    });

    const rounds = [
      { num: "01", title: "Live Coding", items: "Bit Manipulation, Greedy combined with Sliding Window", badge: "Live Coding", bColor: badges.red },
      { num: "02", title: "Data Structures and Algorithms", items: "Maximum Product Subarray, Rotten Oranges", badge: "DSA", bColor: badges.yellow },
      { num: "03", title: "SQL", items: "3-Table Joins, Duplicate Salaries & Recent Records, COMMIT / ROLLBACK", badge: "SQL", bColor: badges.blue },
      { num: "04", title: "Project and Full-Stack Development", items: "Redis integration, Async tasks, File downloads, Architecture", badge: "Full-Stack", bColor: badges.green },
      { num: "05", title: "Object-Oriented Programming", items: "Diamond problem, Static vs dynamic polymorphism", badge: "OOP", bColor: badges.purple },
      { num: "06", title: "System Design", items: "SOLID principles, High-level project architecture, CAP theorem", badge: "System Design", bColor: badges.teal },
    ];

    let rY = PAGE_H - 390;
    for (const r of rounds) {
      page.drawRectangle({
        x: MARGIN_X,
        y: rY - 40,
        width: CONTENT_W,
        height: 48,
        color: cWhite,
        borderColor: cBorder,
        borderWidth: 1,
      });

      // Number badge
      page.drawRectangle({
        x: MARGIN_X + 10,
        y: rY - 33,
        width: 28,
        height: 32,
        color: cLightBg,
      });
      page.drawText(r.num, {
        x: MARGIN_X + 16,
        y: rY - 22,
        size: 11,
        font: fontBold,
        color: cBrandRed,
      });

      // Title & topics
      page.drawText(r.title, {
        x: MARGIN_X + 48,
        y: rY - 16,
        size: 10,
        font: fontBold,
        color: cBlack,
      });
      page.drawText(r.items, {
        x: MARGIN_X + 48,
        y: rY - 30,
        size: 8,
        font: fontRegular,
        color: cMuted,
      });

      // Right pill badge
      page.drawRectangle({
        x: PAGE_W - MARGIN_X - 82,
        y: rY - 24,
        width: 72,
        height: 18,
        color: r.bColor.bg,
      });
      const tw = fontBold.widthOfTextAtSize(r.badge, 7.5);
      page.drawText(r.badge, {
        x: PAGE_W - MARGIN_X - 82 + (72 - tw) / 2,
        y: rY - 17,
        size: 7.5,
        font: fontBold,
        color: r.bColor.text,
      });

      rY -= 55;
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
    page.drawText("STRUCTURED REVISION GUIDE FOR INFOSYS CANDIDATES", {
      x: MARGIN_X + 15,
      y: 100,
      size: 8,
      font: fontBold,
      color: cBrandRed,
    });
    page.drawText("This checklist contains exclusively the authentic questions and topics discussed across all technical", {
      x: MARGIN_X + 15,
      y: 88,
      size: 7.5,
      font: fontRegular,
      color: cDark,
    });
    page.drawText("interview rounds of the Infosys SP / DSE selection process.", {
      x: MARGIN_X + 15,
      y: 76,
      size: 7.5,
      font: fontRegular,
      color: cDark,
    });
  }

  // Helper to render section cards
  function drawSectionCard(page, y, secNum, title, badgeText, badgeColors, questions) {
    const cardPadding = 14;
    const headerH = 28;
    const itemH = 22;
    const cardH = headerH + questions.length * itemH + cardPadding;

    // Card background
    page.drawRectangle({
      x: MARGIN_X,
      y: y - cardH,
      width: CONTENT_W,
      height: cardH,
      color: cWhite,
      borderColor: cBorder,
      borderWidth: 1,
    });

    // Card top header bar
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

    // Section Number Circle
    page.drawText(`${secNum}.  ${title}`, {
      x: MARGIN_X + 12,
      y: y - 18,
      size: 11,
      font: fontBold,
      color: cBlack,
    });

    // Section Pill Badge
    const badgeW = fontBold.widthOfTextAtSize(badgeText, 7.5) + 16;
    const badgeX = PAGE_W - MARGIN_X - badgeW - 10;
    page.drawRectangle({
      x: badgeX,
      y: y - 22,
      width: badgeW,
      height: 16,
      color: badgeColors.bg,
    });
    page.drawText(badgeText, {
      x: badgeX + 8,
      y: y - 16,
      size: 7.5,
      font: fontBold,
      color: badgeColors.text,
    });

    // Questions / Topics List
    let itemY = y - headerH - 18;
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];

      // Bullet dot in red
      page.drawCircle({
        x: MARGIN_X + 18,
        y: itemY + 3,
        size: 2.2,
        color: cBrandRed,
      });

      page.drawText(q, {
        x: MARGIN_X + 28,
        y: itemY,
        size: 9.5,
        font: fontRegular,
        color: cDark,
      });

      itemY -= itemH;
    }

    return y - cardH - 16;
  }

  // ==========================================
  // PAGE 2: SECTIONS 1, 2, 3
  // ==========================================
  {
    const page = createPage();
    let y = PAGE_H - 68;

    page.drawText("Infosys SP/DSE Interview Questions (Part 1)", {
      x: MARGIN_X,
      y,
      size: 15,
      font: fontBold,
      color: cBlack,
    });

    const badgeX = MARGIN_X + fontBold.widthOfTextAtSize("Infosys SP/DSE Interview Questions (Part 1)", 15) + 12;
    page.drawRectangle({
      x: badgeX,
      y: y - 3,
      width: 105,
      height: 18,
      color: badges.red.bg,
    });
    page.drawText("Interview Experience", {
      x: badgeX + 8,
      y: y + 2,
      size: 8,
      font: fontBold,
      color: badges.red.text,
    });

    page.drawLine({
      start: { x: MARGIN_X, y: y - 10 },
      end: { x: PAGE_W - MARGIN_X, y: y - 10 },
      thickness: 1,
      color: cBorder,
    });
    y -= 26;

    // 1. Live Coding
    y = drawSectionCard(
      page,
      y,
      "1",
      "Live Coding",
      "Round 1 • Problem Solving",
      badges.red,
      [
        "Bit Manipulation",
        "Greedy combined with Sliding Window"
      ]
    );

    // 2. Data Structures and Algorithms
    y = drawSectionCard(
      page,
      y,
      "2",
      "Data Structures and Algorithms",
      "Core DSA Problems",
      badges.yellow,
      [
        "Maximum Product Subarray",
        "Rotten Oranges"
      ]
    );

    // 3. SQL
    y = drawSectionCard(
      page,
      y,
      "3",
      "SQL",
      "Database & Transaction Management",
      badges.blue,
      [
        "Joining three database tables.",
        "Handling duplicate salaries and retrieving recent records.",
        "Transaction management using COMMIT and ROLLBACK."
      ]
    );
  }

  // ==========================================
  // PAGE 3: SECTIONS 4, 5, 6
  // ==========================================
  {
    const page = createPage();
    let y = PAGE_H - 68;

    page.drawText("Infosys SP/DSE Interview Questions (Part 2)", {
      x: MARGIN_X,
      y,
      size: 15,
      font: fontBold,
      color: cBlack,
    });

    const badgeX = MARGIN_X + fontBold.widthOfTextAtSize("Infosys SP/DSE Interview Questions (Part 2)", 15) + 12;
    page.drawRectangle({
      x: badgeX,
      y: y - 3,
      width: 105,
      height: 18,
      color: badges.red.bg,
    });
    page.drawText("Interview Experience", {
      x: badgeX + 8,
      y: y + 2,
      size: 8,
      font: fontBold,
      color: badges.red.text,
    });

    page.drawLine({
      start: { x: MARGIN_X, y: y - 10 },
      end: { x: PAGE_W - MARGIN_X, y: y - 10 },
      thickness: 1,
      color: cBorder,
    });
    y -= 26;

    // 4. Project and Full-Stack Development
    y = drawSectionCard(
      page,
      y,
      "4",
      "Project and Full-Stack Development",
      "Architecture & Engineering",
      badges.green,
      [
        "Redis integration.",
        "Asynchronous background tasks.",
        "File downloads.",
        "Project architecture."
      ]
    );

    // 5. Object-Oriented Programming
    y = drawSectionCard(
      page,
      y,
      "5",
      "Object-Oriented Programming",
      "OOP Principles",
      badges.purple,
      [
        "Explain the diamond problem.",
        "What is the difference between static and dynamic polymorphism?"
      ]
    );

    // 6. System Design
    y = drawSectionCard(
      page,
      y,
      "6",
      "System Design",
      "High-Level Design & Principles",
      badges.teal,
      [
        "Explain SOLID principles and their practical implementation.",
        "Explain the high-level architecture of your project.",
        "what is CAP theorem"
      ]
    );
  }

  // Render headers and footers across all 3 pages
  drawHeadersAndFooters();

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}

async function main() {
  console.log("Generating Infosys SP/DSE Interview Experience 1 PDF...");
  const pdfBytes = await generatePdf();

  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  if (!fs.existsSync(protectedNotesDir)) {
    fs.mkdirSync(protectedNotesDir, { recursive: true });
  }

  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Interview_Experience_1.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);

  const companyDir = path.resolve(protectedNotesDir, "company");
  if (!fs.existsSync(companyDir)) {
    fs.mkdirSync(companyDir, { recursive: true });
  }
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Interview_Experience_1.pdf");
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch(console.error);
