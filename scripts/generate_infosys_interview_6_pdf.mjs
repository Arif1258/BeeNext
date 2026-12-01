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

/**
 * Draws a section card supporting plain string bullet items as well as structured entries:
 * - { type: "note", text: string }
 * - { type: "subheading", text: string }
 * - { type: "bullet", text: string } or plain string
 */
function drawSectionCard(page, fontBold, fontRegular, y, secNum, title, badgeText, badgeColors, entries) {
  const cardPadding = 12;
  const headerH = 28;

  const formattedEntries = [];
  let calculatedCardH = headerH + cardPadding;

  for (const raw of entries) {
    const entry = typeof raw === "string" ? { type: "bullet", text: raw } : raw;

    if (entry.type === "note") {
      const lines = wrapText(entry.text, fontRegular, 9, CONTENT_W - 28);
      const itemH = lines.length * 12.5 + 8;
      formattedEntries.push({ type: "note", lines, h: itemH });
      calculatedCardH += itemH;
    } else if (entry.type === "subheading") {
      const itemH = 18;
      formattedEntries.push({ type: "subheading", text: entry.text, h: itemH });
      calculatedCardH += itemH;
    } else {
      const lines = wrapText(entry.text, fontRegular, 9.5, CONTENT_W - 48);
      const itemH = lines.length === 1 ? 20 : lines.length * 13 + 7;
      formattedEntries.push({ type: "bullet", lines, h: itemH });
      calculatedCardH += itemH;
    }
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

  // Render Entries
  let itemY = y - headerH - 16;
  for (const item of formattedEntries) {
    if (item.type === "note") {
      for (let l = 0; l < item.lines.length; l++) {
        page.drawText(item.lines[l], {
          x: MARGIN_X + 14,
          y: itemY - l * 12.5,
          size: 9,
          font: fontRegular,
          color: cMuted,
        });
      }
      itemY -= item.h;
    } else if (item.type === "subheading") {
      page.drawText(item.text, {
        x: MARGIN_X + 14,
        y: itemY,
        size: 9.5,
        font: fontBold,
        color: cBlack,
      });
      itemY -= item.h;
    } else {
      // Bullet dot in red
      page.drawCircle({
        x: MARGIN_X + 18,
        y: itemY + 3,
        size: 2.2,
        color: cBrandRed,
      });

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

  return y - calculatedCardH - 14;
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

async function generateInterview6Pdf() {
  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const pages = [];

  function createPage() {
    const page = pdfDoc.addPage([PAGE_W, PAGE_H]);
    pages.push(page);
    return page;
  }

  // ==========================================
  // PAGE 1: COVER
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

    // Exact Title:
    page.drawText("Infosys SP/DSE", {
      x: MARGIN_X,
      y: PAGE_H - 188,
      size: 26,
      font: fontBold,
      color: cBlack,
    });
    page.drawText("Interview Experience 6", {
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
      y: PAGE_H - 332,
      width: CONTENT_W,
      height: 68,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 1,
    });
    page.drawText("ABOUT THIS INTERVIEW EXPERIENCE", {
      x: MARGIN_X + 15,
      y: PAGE_H - 278,
      size: 9,
      font: fontBold,
      color: cDark,
    });
    page.drawText("This specialized document compiles the exact interview questions and technical topics asked during", {
      x: MARGIN_X + 15,
      y: PAGE_H - 294,
      size: 8.5,
      font: fontRegular,
      color: cMuted,
    });
    page.drawText("the Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) technical interview.", {
      x: MARGIN_X + 15,
      y: PAGE_H - 307,
      size: 8.5,
      font: fontRegular,
      color: cMuted,
    });
    page.drawText("It serves as an authentic question checklist covering all 7 technical sections for focused preparation.", {
      x: MARGIN_X + 15,
      y: PAGE_H - 320,
      size: 8.5,
      font: fontRegular,
      color: cMuted,
    });

    // Table of contents / Topics Overview
    page.drawText("INTERVIEW ROUNDS & TOPICS INCLUDED", {
      x: MARGIN_X,
      y: PAGE_H - 356,
      size: 11,
      font: fontBold,
      color: cBlack,
    });

    const rounds = [
      {
        num: "01",
        title: "DSA Round",
        items: "Wingspan Bit Manipulation, Longest Substring Without Repeating Characters, Sliding Window, BST",
        badge: "Live Coding & DSA",
        bColor: badges.red,
      },
      {
        num: "02",
        title: "SQL Round",
        items: "Three SQL queries using DENSE_RANK(), GROUP BY, ORDER BY, monthly salary-related data",
        badge: "SQL",
        bColor: badges.blue,
      },
      {
        num: "03",
        title: "Core Java",
        items: "Garbage Collection, Stack vs Heap, ArrayList vs LinkedList, JVM/JRE/JDK, Singleton Pattern",
        badge: "Core Java",
        bColor: badges.yellow,
      },
      {
        num: "04",
        title: "DBMS",
        items: "Primary Key vs Unique Key, ACID properties of a database",
        badge: "DBMS",
        bColor: badges.teal,
      },
      {
        num: "05",
        title: "Computer Fundamentals",
        items: "Caching and its requirement, Primary vs Secondary Memory and storage examples",
        badge: "Core CS",
        bColor: badges.purple,
      },
      {
        num: "06",
        title: "Generative AI",
        items: "Generative AI fundamentals, Retrieval-Augmented Generation (RAG)",
        badge: "GenAI",
        bColor: badges.green,
      },
      {
        num: "07",
        title: "Project Discussion",
        items: "Final-year project architecture, implementation details, technologies used",
        badge: "Projects",
        bColor: badges.red,
      },
    ];

    let rY = PAGE_H - 380;
    for (const r of rounds) {
      page.drawRectangle({
        x: MARGIN_X,
        y: rY - 37,
        width: CONTENT_W,
        height: 43,
        color: cWhite,
        borderColor: cBorder,
        borderWidth: 1,
      });

      // Number badge
      page.drawRectangle({
        x: MARGIN_X + 10,
        y: rY - 30,
        width: 28,
        height: 29,
        color: cLightBg,
      });
      page.drawText(r.num, {
        x: MARGIN_X + 17,
        y: rY - 19,
        size: 10.5,
        font: fontBold,
        color: cBrandRed,
      });

      // Title & topics
      page.drawText(r.title, {
        x: MARGIN_X + 48,
        y: rY - 14,
        size: 9.5,
        font: fontBold,
        color: cBlack,
      });
      page.drawText(r.items, {
        x: MARGIN_X + 48,
        y: rY - 27,
        size: 7.5,
        font: fontRegular,
        color: cMuted,
      });

      // Right pill badge
      const badgeW = fontBold.widthOfTextAtSize(r.badge, 7.2) + 14;
      page.drawRectangle({
        x: PAGE_W - MARGIN_X - badgeW - 10,
        y: rY - 21,
        width: badgeW,
        height: 16,
        color: r.bColor.bg,
      });
      page.drawText(r.badge, {
        x: PAGE_W - MARGIN_X - badgeW - 3,
        y: rY - 15,
        size: 7.2,
        font: fontBold,
        color: r.bColor.text,
      });

      rY -= 47;
    }

    // Bottom note box
    page.drawRectangle({
      x: MARGIN_X,
      y: 56,
      width: CONTENT_W,
      height: 44,
      color: cLightBg,
      borderColor: cBorder,
      borderWidth: 0.75,
    });
    page.drawText("STRUCTURED REVISION GUIDE FOR INFOSYS CANDIDATES", {
      x: MARGIN_X + 15,
      y: 85,
      size: 8,
      font: fontBold,
      color: cBrandRed,
    });
    page.drawText("This checklist contains exclusively the authentic questions and topics discussed across all technical", {
      x: MARGIN_X + 15,
      y: 74,
      size: 7.5,
      font: fontRegular,
      color: cDark,
    });
    page.drawText("interview rounds of the Infosys SP / DSE selection process.", {
      x: MARGIN_X + 15,
      y: 63,
      size: 7.5,
      font: fontRegular,
      color: cDark,
    });
  }

  // ==========================================
  // PAGE 2: SECTIONS 1, 2 & 3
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

    // 1. DSA Round
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "1",
      "DSA Round",
      "Wingspan & Live Coding",
      badges.red,
      [
        {
          type: "note",
          text: "The candidate was given two DSA problems on the Wingspan portal, followed by another DSA problem during the technical discussion.",
        },
        { type: "subheading", text: "Wingspan Coding" },
        "Bit Manipulation - You have an array of integers, count bits 0 and 1 of every element, and if it is less than N (number of elements), it is a bad number; count the total number of bad numbers in the array.",
        { type: "subheading", text: "Reported coding question:" },
        "Longest Substring Without Repeating Characters",
        { type: "subheading", text: "Follow-up questions:" },
        "Explain the sliding window approach.",
        "Explain the time and space complexity of your solution.",
        "Explain a Binary Search Tree using preorder traversal.",
      ]
    );

    // 2. SQL Round
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "2",
      "SQL Round",
      "Database Queries",
      badges.blue,
      [
        {
          type: "note",
          text: "The candidate was asked to write three SQL queries involving the following concepts:",
        },
        "DENSE_RANK()",
        "GROUP BY",
        "ORDER BY",
        "Monthly salary-related data",
      ]
    );

    // 3. Core Java
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "3",
      "Core Java",
      "Java Internals & Design Patterns",
      badges.yellow,
      [
        "What is Garbage Collection in Java?",
        "What is the difference between Stack and Heap Memory?",
        "What is the difference between ArrayList and LinkedList?",
        "Explain the differences between JVM, JRE and JDK.",
        "What is the Singleton Design Pattern?",
        "How do you implement the Singleton Design Pattern in Java?",
      ]
    );

    if (y < 52) {
      throw new Error(`Page 2 content overflowed near footer (y=${y})`);
    }
  }

  // ==========================================
  // PAGE 3: SECTIONS 4, 5, 6 & 7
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

    // 4. DBMS
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "4",
      "DBMS",
      "Database Concepts",
      badges.teal,
      [
        "What is the difference between a Primary Key and a Unique Key?",
        "Explain the ACID properties of a database.",
      ]
    );

    // 5. Computer Fundamentals
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "5",
      "Computer Fundamentals",
      "Memory & Architecture",
      badges.purple,
      [
        "What is caching?",
        "Why is caching required?",
        "What is the difference between Primary and Secondary Memory?",
        "Give examples of primary and secondary storage.",
      ]
    );

    // 6. Generative AI
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "6",
      "Generative AI",
      "GenAI & RAG",
      badges.green,
      [
        "What is Generative AI?",
        "What is RAG (Retrieval-Augmented Generation)?",
      ]
    );

    // 7. Project Discussion
    y = drawSectionCard(
      page,
      fontBold,
      fontRegular,
      y,
      "7",
      "Project Discussion",
      "Architecture & Implementation",
      badges.red,
      [
        {
          type: "note",
          text: "The interviewer conducted a detailed discussion about the candidate's final-year projects, covering:",
        },
        "Project architecture.",
        "Project implementation.",
        "Technologies used in the projects.",
      ]
    );

    if (y < 52) {
      throw new Error(`Page 3 content overflowed near footer (y=${y})`);
    }
  }

  drawHeadersAndFooters(pages, fontBold, fontRegular, 6);

  return await pdfDoc.save();
}

async function main() {
  console.log("Generating Infosys SP/DSE Interview Experience 6 PDF...");

  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  if (!fs.existsSync(companyDir)) {
    fs.mkdirSync(companyDir, { recursive: true });
  }

  const bytes6 = await generateInterview6Pdf();
  const out6Local = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Interview_Experience_6.pdf");
  const out6Company = path.resolve(companyDir, "Infosys_SP_DSE_Interview_Experience_6.pdf");
  fs.writeFileSync(out6Local, bytes6);
  fs.writeFileSync(out6Company, bytes6);
  console.log(`✓ Generated Interview Experience 6: ${(bytes6.length / 1024).toFixed(1)} KB`);
}

main().catch((err) => {
  console.error("PDF generation failed:", err);
  process.exit(1);
});
