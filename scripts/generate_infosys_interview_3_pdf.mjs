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
  const cBorder = rgb(0.88, 0.88, 0.91);
  const cWhite = rgb(1, 1, 1);

  // Category Accent Badges
  const badges = {
    red: { bg: rgb(0.99, 0.92, 0.92), text: rgb(0.86, 0.15, 0.15) },
    yellow: { bg: rgb(0.99, 0.96, 0.89), text: rgb(0.78, 0.45, 0.04) },
    blue: { bg: rgb(0.92, 0.95, 0.99), text: rgb(0.12, 0.42, 0.78) },
    green: { bg: rgb(0.91, 0.97, 0.93), text: rgb(0.08, 0.50, 0.24) },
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

      const headerTitle = "INFOSYS • SP/DSE INTERVIEW EXPERIENCE 3";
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

    // Exact Title (two lines):
    // Line 1: Infosys SP/DSE
    // Line 2: Interview Experience 3
    page.drawText("Infosys SP/DSE", {
      x: MARGIN_X,
      y: PAGE_H - 188,
      size: 26,
      font: fontBold,
      color: cBlack,
    });
    page.drawText("Interview Experience 3", {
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
    page.drawText("It serves as an authentic question checklist covering all 4 technical sections for focused preparation.", {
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
        items: "Assign Cookies with Parity Constraint (Greedy allocation)",
        badge: "Live Coding",
        bColor: badges.red,
      },
      {
        num: "02",
        title: "Data Structures and Algorithms",
        items: "Stack via Linked List, Stack implementations, HashMap internals, Collision resolution, Retrieval TC",
        badge: "DSA",
        bColor: badges.yellow,
      },
      {
        num: "03",
        title: "DBMS and SQL",
        items: "Top three salaries per department query, Normalization theory, 3NF, BCNF",
        badge: "DBMS & SQL",
        bColor: badges.blue,
      },
      {
        num: "04",
        title: "JavaScript and React",
        items: "Hoisting in JS, Virtual DOM in React, C++ vs JavaScript comparison, ES6 features",
        badge: "JS & React",
        bColor: badges.green,
      },
    ];

    let rY = PAGE_H - 395;
    for (const r of rounds) {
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
      page.drawText(r.num, {
        x: MARGIN_X + 17,
        y: rY - 25,
        size: 12,
        font: fontBold,
        color: cBrandRed,
      });

      // Title & topics
      page.drawText(r.title, {
        x: MARGIN_X + 50,
        y: rY - 18,
        size: 10.5,
        font: fontBold,
        color: cBlack,
      });
      page.drawText(r.items, {
        x: MARGIN_X + 50,
        y: rY - 34,
        size: 8,
        font: fontRegular,
        color: cMuted,
      });

      // Right pill badge
      const badgeW = fontBold.widthOfTextAtSize(r.badge, 7.5) + 16;
      page.drawRectangle({
        x: PAGE_W - MARGIN_X - badgeW - 10,
        y: rY - 26,
        width: badgeW,
        height: 18,
        color: r.bColor.bg,
      });
      page.drawText(r.badge, {
        x: PAGE_W - MARGIN_X - badgeW - 2,
        y: rY - 19,
        size: 7.5,
        font: fontBold,
        color: r.bColor.text,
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

    // Estimate item height: wrap long questions if needed
    let calculatedCardH = headerH + cardPadding;
    const formattedItems = [];

    for (const q of questions) {
      // Check if text exceeds line width (~440 pt)
      const textW = fontRegular.widthOfTextAtSize(q, 9.5);
      if (textW > CONTENT_W - 40) {
        // Split into 2 lines
        const words = q.split(" ");
        let line1 = "";
        let line2 = "";
        for (const w of words) {
          if (fontRegular.widthOfTextAtSize(line1 + " " + w, 9.5) < CONTENT_W - 45) {
            line1 += (line1 ? " " : "") + w;
          } else {
            line2 += (line2 ? " " : "") + w;
          }
        }
        formattedItems.push({ lines: [line1, line2], h: 32 });
        calculatedCardH += 32;
      } else {
        formattedItems.push({ lines: [q], h: 22 });
        calculatedCardH += 22;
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
        itemY -= 22;
      } else {
        page.drawText(item.lines[0], {
          x: MARGIN_X + 28,
          y: itemY,
          size: 9.5,
          font: fontRegular,
          color: cDark,
        });
        page.drawText(item.lines[1], {
          x: MARGIN_X + 28,
          y: itemY - 12,
          size: 9.5,
          font: fontRegular,
          color: cDark,
        });
        itemY -= 32;
      }
    }

    return y - calculatedCardH - 16;
  }

  // ==========================================
  // PAGE 2: SECTIONS 1 & 2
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

    // 1. Wingspan Live Coding
    y = drawSectionCard(
      page,
      y,
      "1",
      "Wingspan Live Coding",
      "Live Coding • Platform Task",
      badges.red,
      [
        "Assign Cookies with Parity Constraint (Greedy): Assign cookies to students based on their appetite, cookie size and parity compatibility."
      ]
    );

    // 2. Data Structures and Algorithms
    y = drawSectionCard(
      page,
      y,
      "2",
      "Data Structures and Algorithms",
      "Stacks, HashMaps & Complexity",
      badges.yellow,
      [
        "Implement a stack using a linked list.",
        "Explain different ways to implement a stack.",
        "Explain the internal working of a HashMap.",
        "How does a HashMap handle hash collisions?",
        "What is the time complexity of retrieving an element from a HashMap?"
      ]
    );
  }

  // ==========================================
  // PAGE 3: SECTIONS 3 & 4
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

    // 3. DBMS and SQL
    y = drawSectionCard(
      page,
      y,
      "3",
      "DBMS and SQL",
      "SQL Queries & Normalization",
      badges.blue,
      [
        "Write an SQL query to find the top three salaries in each department.",
        "What is normalization in DBMS?",
        "Explain Third Normal Form (3NF).",
        "Explain Boyce-Codd Normal Form (BCNF)."
      ]
    );

    // 4. JavaScript and React
    y = drawSectionCard(
      page,
      y,
      "4",
      "JavaScript and React",
      "Modern Web Development",
      badges.green,
      [
        "What is hoisting in JavaScript?",
        "Explain Virtual DOM in React.",
        "What is the difference between C++ and JavaScript?",
        "Explain ES6 features."
      ]
    );
  }

  // Render headers and footers across all 3 pages
  drawHeadersAndFooters();

  const pdfBytes = await pdfDoc.save();
  return pdfBytes;
}

async function main() {
  console.log("Generating Infosys SP/DSE Interview Experience 3 PDF...");
  const pdfBytes = await generatePdf();

  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  if (!fs.existsSync(protectedNotesDir)) {
    fs.mkdirSync(protectedNotesDir, { recursive: true });
  }

  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Interview_Experience_3.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);

  const companyDir = path.resolve(protectedNotesDir, "company");
  if (!fs.existsSync(companyDir)) {
    fs.mkdirSync(companyDir, { recursive: true });
  }
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Interview_Experience_3.pdf");
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch(console.error);
