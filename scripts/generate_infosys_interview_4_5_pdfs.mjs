import fs from "fs";
import path from "path";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

// Colors matching BeeNext design
const cBrandRed = rgb(0.89, 0.14, 0.19); // #E3242B BeeNext signature red
const cBlack = rgb(0.1, 0.1, 0.12);
const cDark = rgb(0.18, 0.18, 0.22);
const cMuted = rgb(0.42, 0.42, 0.48);
const cLightBg = rgb(0.97, 0.97, 0.98);
const cBorder = rgb(0.88, 0.88, 0.91);
const cWhite = rgb(1, 1, 1);

// Badges
const badges = {
  red: { bg: rgb(0.99, 0.92, 0.92), text: rgb(0.86, 0.15, 0.15) },
  yellow: { bg: rgb(0.99, 0.96, 0.89), text: rgb(0.78, 0.45, 0.04) },
  blue: { bg: rgb(0.92, 0.95, 0.99), text: rgb(0.12, 0.42, 0.78) },
  green: { bg: rgb(0.91, 0.97, 0.93), text: rgb(0.08, 0.50, 0.24) },
  purple: { bg: rgb(0.95, 0.92, 0.99), text: rgb(0.50, 0.22, 0.78) },
  teal: { bg: rgb(0.91, 0.97, 0.97), text: rgb(0.08, 0.52, 0.52) },
};

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN_X = 45;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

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

function drawSectionCard(page, fontBold, fontRegular, y, secNum, title, badgeText, badgeColors, questions) {
  const cardPadding = 14;
  const headerH = 28;

  // Format and wrap items
  const formattedItems = [];
  let calculatedCardH = headerH + cardPadding;

  for (const q of questions) {
    const lines = wrapText(q, fontRegular, 9.5, CONTENT_W - 48);
    const itemH = lines.length === 1 ? 22 : lines.length * 13 + 8;
    formattedItems.push({ lines, h: itemH });
    calculatedCardH += itemH;
  }

  // Card background
  page.drawRectangle({
    x: MARGIN_X,
    y: y - calculatedCardH,
    width: CONTENT_W,
    height: calculatedCardH,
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

  // Section Number & Title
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
  for (const item of formattedItems) {
    // Bullet dot in red
    page.drawCircle({
      x: MARGIN_X + 18,
      y: itemY + 3,
      size: 2.2,
      color: cBrandRed,
    });

    if (item.lines.length === 1) {
      page.drawText(item.lines[0], {
        x: MARGIN_X + 28,
        y: itemY,
        size: 9.5,
        font: fontRegular,
        color: cDark,
      });
      itemY -= item.h;
    } else {
      for (let l = 0; l < item.lines.length; l++) {
        page.drawText(item.lines[l], {
          x: MARGIN_X + 28,
          y: itemY - l * 13,
          size: 9.5,
          font: fontRegular,
          color: cDark,
        });
      }
      itemY -= item.h;
    }
  }

  return y - calculatedCardH - 16;
}

function drawHeadersAndFooters(pages, fontBold, fontRegular, experienceNum) {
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

    const headerTitle = `INFOSYS • SP/DSE INTERVIEW EXPERIENCE ${experienceNum}`;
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

// ========================================================
// GENERATOR FOR INTERVIEW EXPERIENCE 4
// ========================================================
async function generateInterview4Pdf() {
  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const pages = [];

  function createPage() {
    const page = pdfDoc.addPage([PAGE_W, PAGE_H]);
    pages.push(page);
    return page;
  }

  // PAGE 1: COVER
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

    // Exact Title:
    page.drawText("Infosys SP/DSE", {
      x: MARGIN_X,
      y: PAGE_H - 188,
      size: 26,
      font: fontBold,
      color: cBlack,
    });
    page.drawText("Interview Experience 4", {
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
    page.drawText("It serves as an authentic question checklist covering all 5 technical sections for focused preparation.", {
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
      {
        num: "01",
        title: "Wingspan Live Coding",
        items: "Parity-Based Maximum Sum, Minimum Cost to Equalize Array Elements",
        badge: "Live Coding",
        bColor: badges.red,
      },
      {
        num: "02",
        title: "Data Structures and Algorithms",
        items: "Find the median of two sorted arrays",
        badge: "DSA",
        bColor: badges.yellow,
      },
      {
        num: "03",
        title: "Theory Questions",
        items: "React, stateless REST, Quick Sort optimization, time complexity reduction, Binary Search, useRef",
        badge: "Theory",
        bColor: badges.blue,
      },
      {
        num: "04",
        title: "SQL",
        items: "Write query for 5th highest salary",
        badge: "SQL",
        bColor: badges.teal,
      },
      {
        num: "05",
        title: "HR Questions",
        items: "Why should we hire you?",
        badge: "HR Round",
        bColor: badges.green,
      },
    ];

    let rY = PAGE_H - 395;
    for (const r of rounds) {
      page.drawRectangle({
        x: MARGIN_X,
        y: rY - 46,
        width: CONTENT_W,
        height: 52,
        color: cWhite,
        borderColor: cBorder,
        borderWidth: 1,
      });

      // Number badge
      page.drawRectangle({
        x: MARGIN_X + 10,
        y: rY - 37,
        width: 30,
        height: 34,
        color: cLightBg,
      });
      page.drawText(r.num, {
        x: MARGIN_X + 17,
        y: rY - 24,
        size: 11.5,
        font: fontBold,
        color: cBrandRed,
      });

      // Title & topics
      page.drawText(r.title, {
        x: MARGIN_X + 50,
        y: rY - 17,
        size: 10,
        font: fontBold,
        color: cBlack,
      });
      page.drawText(r.items, {
        x: MARGIN_X + 50,
        y: rY - 32,
        size: 8,
        font: fontRegular,
        color: cMuted,
      });

      // Right pill badge
      const badgeW = fontBold.widthOfTextAtSize(r.badge, 7.5) + 16;
      page.drawRectangle({
        x: PAGE_W - MARGIN_X - badgeW - 10,
        y: rY - 24,
        width: badgeW,
        height: 18,
        color: r.bColor.bg,
      });
      page.drawText(r.badge, {
        x: PAGE_W - MARGIN_X - badgeW - 2,
        y: rY - 17,
        size: 7.5,
        font: fontBold,
        color: r.bColor.text,
      });

      rY -= 58;
    }

    // Bottom note box
    page.drawRectangle({
      x: MARGIN_X,
      y: 60,
      width: CONTENT_W,
      height: 48,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 0.75,
    });
    page.drawText("STRUCTURED REVISION GUIDE FOR INFOSYS CANDIDATES", {
      x: MARGIN_X + 15,
      y: 92,
      size: 8,
      font: fontBold,
      color: cBrandRed,
    });
    page.drawText("This checklist contains exclusively the authentic questions and topics discussed across all technical", {
      x: MARGIN_X + 15,
      y: 80,
      size: 7.5,
      font: fontRegular,
      color: cDark,
    });
    page.drawText("interview rounds of the Infosys SP / DSE selection process.", {
      x: MARGIN_X + 15,
      y: 69,
      size: 7.5,
      font: fontRegular,
      color: cDark,
    });
  }

  // PAGE 2: SECTIONS 1 & 2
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

    // 1. Wingspan Live Coding
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "1",
      "Wingspan Live Coding",
      "Live Coding • Platform Task",
      badges.red,
      [
        "Parity-Based Maximum Sum: Given an array of integers, determine the maximum odd or even element at each index according to the parity of the current element. Return the sum of the resulting maximum values.",
        "Minimum Cost to Equalize Array Elements: Given an integer array, convert all elements to the maximum element by incrementing them by one. Incrementing an odd number to an even number costs 1, while incrementing an even number to an odd number costs 0. Calculate the total cost.",
      ]
    );

    // 2. Data Structures and Algorithms
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "2",
      "Data Structures and Algorithms",
      "Arrays & Binary Search",
      badges.yellow,
      [
        "Find the median of two sorted arrays.",
      ]
    );
  }

  // PAGE 3: SECTIONS 3, 4 & 5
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
      color: badges.blue.bg,
    });
    page.drawText("Interview Experience", {
      x: badgeX + 8,
      y: y + 2,
      size: 8,
      font: fontBold,
      color: badges.blue.text,
    });

    page.drawLine({
      start: { x: MARGIN_X, y: y - 10 },
      end: { x: PAGE_W - MARGIN_X, y: y - 10 },
      thickness: 1,
      color: cBorder,
    });
    y -= 26;

    // 3. Theory Questions
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "3",
      "Theory Questions",
      "Web, Algorithms & React",
      badges.blue,
      [
        "What is React?",
        "What is stateless REST and what is its use?",
        "How Quick Sort works and how it can be optimized by arranging the elements?",
        "How time complexity can be decreased?",
        "How Binary Search works?",
        "What is useRef?",
      ]
    );

    // 4. SQL
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "4",
      "SQL",
      "Database Queries",
      badges.teal,
      [
        "Write query for 5th highest salary.",
      ]
    );

    // 5. HR Questions
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "5",
      "HR Questions",
      "Behavioral Assessment",
      badges.green,
      [
        "Why should we hire you?",
      ]
    );
  }

  drawHeadersAndFooters(pages, fontBold, fontRegular, 4);

  return await pdfDoc.save();
}

// ========================================================
// GENERATOR FOR INTERVIEW EXPERIENCE 5
// ========================================================
async function generateInterview5Pdf() {
  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const pages = [];

  function createPage() {
    const page = pdfDoc.addPage([PAGE_W, PAGE_H]);
    pages.push(page);
    return page;
  }

  // PAGE 1: COVER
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

    // Exact Title:
    page.drawText("Infosys SP/DSE", {
      x: MARGIN_X,
      y: PAGE_H - 188,
      size: 26,
      font: fontBold,
      color: cBlack,
    });
    page.drawText("Interview Experience 5", {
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
    page.drawText("It serves as an authentic question checklist covering all 6 technical sections for focused preparation.", {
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
      {
        num: "01",
        title: "Wingspan Live Coding",
        items: "Assign Cookies with Parity Constraint, Count Equal Element Pairs Within Distance K",
        badge: "Live Coding",
        bColor: badges.red,
      },
      {
        num: "02",
        title: "Data Structures and Algorithms",
        items: "Generate all subsequences of a given string, Product of Array Except Self",
        badge: "DSA",
        bColor: badges.yellow,
      },
      {
        num: "03",
        title: "DBMS and SQL",
        items: "Successful transactions per department on each date SQL query",
        badge: "DBMS & SQL",
        bColor: badges.blue,
      },
      {
        num: "04",
        title: "Cloud Computing and DevOps",
        items: "AWS, Docker containerization, Troubleshooting server connection issues",
        badge: "Cloud & DevOps",
        bColor: badges.purple,
      },
      {
        num: "05",
        title: "Artificial Intelligence",
        items: "Retrieval-Augmented Generation (RAG), Vector databases, Human-in-the-loop AI agents",
        badge: "AI & GenAI",
        bColor: badges.teal,
      },
      {
        num: "06",
        title: "JavaScript",
        items: "Concurrency model and asynchronous execution in JavaScript",
        badge: "JavaScript",
        bColor: badges.green,
      },
    ];

    let rY = PAGE_H - 392;
    for (const r of rounds) {
      page.drawRectangle({
        x: MARGIN_X,
        y: rY - 42,
        width: CONTENT_W,
        height: 48,
        color: cWhite,
        borderColor: cBorder,
        borderWidth: 1,
      });

      // Number badge
      page.drawRectangle({
        x: MARGIN_X + 10,
        y: rY - 34,
        width: 30,
        height: 32,
        color: cLightBg,
      });
      page.drawText(r.num, {
        x: MARGIN_X + 17,
        y: rY - 22,
        size: 11,
        font: fontBold,
        color: cBrandRed,
      });

      // Title & topics
      page.drawText(r.title, {
        x: MARGIN_X + 50,
        y: rY - 16,
        size: 9.5,
        font: fontBold,
        color: cBlack,
      });
      page.drawText(r.items, {
        x: MARGIN_X + 50,
        y: rY - 30,
        size: 7.5,
        font: fontRegular,
        color: cMuted,
      });

      // Right pill badge
      const badgeW = fontBold.widthOfTextAtSize(r.badge, 7.5) + 16;
      page.drawRectangle({
        x: PAGE_W - MARGIN_X - badgeW - 10,
        y: rY - 23,
        width: badgeW,
        height: 17,
        color: r.bColor.bg,
      });
      page.drawText(r.badge, {
        x: PAGE_W - MARGIN_X - badgeW - 2,
        y: rY - 16,
        size: 7.5,
        font: fontBold,
        color: r.bColor.text,
      });

      rY -= 53;
    }

    // Bottom note box
    page.drawRectangle({
      x: MARGIN_X,
      y: 56,
      width: CONTENT_W,
      height: 46,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 0.75,
    });
    page.drawText("STRUCTURED REVISION GUIDE FOR INFOSYS CANDIDATES", {
      x: MARGIN_X + 15,
      y: 86,
      size: 8,
      font: fontBold,
      color: cBrandRed,
    });
    page.drawText("This checklist contains exclusively the authentic questions and topics discussed across all technical", {
      x: MARGIN_X + 15,
      y: 75,
      size: 7.5,
      font: fontRegular,
      color: cDark,
    });
    page.drawText("interview rounds of the Infosys SP / DSE selection process.", {
      x: MARGIN_X + 15,
      y: 64,
      size: 7.5,
      font: fontRegular,
      color: cDark,
    });
  }

  // PAGE 2: SECTIONS 1, 2 & 3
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

    // 1. Wingspan Live Coding
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "1",
      "Wingspan Live Coding",
      "Live Coding • Platform Task",
      badges.red,
      [
        "Assign Cookies with Parity Constraint: Assign cookies to children while satisfying their greed requirements and ensuring that the cookie size and child's greed have the same parity.",
        "Count Equal Element Pairs Within Distance K: Given an array and an integer K, count all pairs of indices (i, j) satisfying i < j, arr[i] = arr[j] and j - i <= K.",
      ]
    );

    // 2. Data Structures and Algorithms
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "2",
      "Data Structures and Algorithms",
      "Strings & Arrays",
      badges.yellow,
      [
        "Generate all subsequences of a given string.",
        "Product of Array Except Self.",
      ]
    );

    // 3. DBMS and SQL
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "3",
      "DBMS and SQL",
      "Multi-Table Query Analytics",
      badges.blue,
      [
        "Given a Products table and a Transactions table, write an SQL query to calculate the number of successful transactions for each department on each date.",
      ]
    );
  }

  // PAGE 3: SECTIONS 4, 5 & 6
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
      color: badges.blue.bg,
    });
    page.drawText("Interview Experience", {
      x: badgeX + 8,
      y: y + 2,
      size: 8,
      font: fontBold,
      color: badges.blue.text,
    });

    page.drawLine({
      start: { x: MARGIN_X, y: y - 10 },
      end: { x: PAGE_W - MARGIN_X, y: y - 10 },
      thickness: 1,
      color: cBorder,
    });
    y -= 26;

    // 4. Cloud Computing and DevOps
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "4",
      "Cloud Computing and DevOps",
      "Cloud & Containers",
      badges.purple,
      [
        "What is AWS?",
        "What is Docker?",
        "How would you troubleshoot server connection issues?",
      ]
    );

    // 5. Artificial Intelligence
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "5",
      "Artificial Intelligence",
      "RAG & Agent Architecture",
      badges.teal,
      [
        "What is Retrieval-Augmented Generation (RAG)?",
        "What is a vector database?",
        "How would you implement human-in-the-loop functionality in AI agents?",
      ]
    );

    // 6. JavaScript
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "6",
      "JavaScript",
      "Asynchronous Runtime",
      badges.green,
      [
        "How does JavaScript handle concurrency?",
      ]
    );
  }

  drawHeadersAndFooters(pages, fontBold, fontRegular, 5);

  return await pdfDoc.save();
}

async function main() {
  console.log("Generating Infosys SP/DSE Interview Experience 4 & 5 PDFs...");

  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  if (!fs.existsSync(companyDir)) {
    fs.mkdirSync(companyDir, { recursive: true });
  }

  // Generate 4
  const bytes4 = await generateInterview4Pdf();
  const out4Local = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Interview_Experience_4.pdf");
  const out4Company = path.resolve(companyDir, "Infosys_SP_DSE_Interview_Experience_4.pdf");
  fs.writeFileSync(out4Local, bytes4);
  fs.writeFileSync(out4Company, bytes4);
  console.log(`✓ Generated Interview Experience 4: ${(bytes4.length / 1024).toFixed(1)} KB`);

  // Generate 5
  const bytes5 = await generateInterview5Pdf();
  const out5Local = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Interview_Experience_5.pdf");
  const out5Company = path.resolve(companyDir, "Infosys_SP_DSE_Interview_Experience_5.pdf");
  fs.writeFileSync(out5Local, bytes5);
  fs.writeFileSync(out5Company, bytes5);
  console.log(`✓ Generated Interview Experience 5: ${(bytes5.length / 1024).toFixed(1)} KB`);
}

main().catch((err) => {
  console.error("PDF generation failed:", err);
  process.exit(1);
});
