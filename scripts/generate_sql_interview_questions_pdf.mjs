import fs from "fs";
import path from "path";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

// Strictly Red and Black on White background
const cRed = rgb(0.89, 0.14, 0.19); // #E3242B BeeNext red
const cBlack = rgb(0.05, 0.05, 0.05);
const cWhite = rgb(1, 1, 1);

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN_X = 42;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const TOP_Y = PAGE_H - 64;
const MIN_Y = 58;

function wrapText(text, font, fontSize, maxWidth) {
  const paragraphs = text.split("\n");
  const allLines = [];
  for (const para of paragraphs) {
    if (para.trim() === "") {
      allLines.push("");
      continue;
    }
    const words = para.split(" ");
    let currentLine = "";
    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (font.widthOfTextAtSize(testLine, fontSize) <= maxWidth) {
        currentLine = testLine;
      } else {
        if (currentLine) allLines.push(currentLine);
        currentLine = word;
      }
    }
    if (currentLine) allLines.push(currentLine);
  }
  return allLines;
}

function measurePart(part, fonts) {
  const { fontRegular, fontBold, fontCode } = fonts;
  if (part.type === "text") {
    const lines = wrapText(part.text, fontRegular, 9.2, CONTENT_W - 4);
    return { height: lines.length * 12.5 + 5, lines };
  }
  if (part.type === "subheading") {
    const lines = wrapText(part.text, fontBold, 9.5, CONTENT_W - 4);
    return { height: lines.length * 13 + 4, lines };
  }
  if (part.type === "bullets") {
    let h = 3;
    const itemLines = [];
    for (const item of part.items) {
      const lines = wrapText(item, fontRegular, 9.1, CONTENT_W - 22);
      itemLines.push(lines);
      h += lines.length * 12.2 + 3;
    }
    return { height: h + 3, itemLines };
  }
  if (part.type === "sql") {
    const codeLines = part.code.split("\n");
    const titleH = part.title ? 16 : 0;
    const boxH = titleH + codeLines.length * 11.2 + 12;
    return { height: boxH + 7, boxH, codeLines };
  }
  if (part.type === "table") {
    const numCols = part.headers.length;
    const colWidths =
      part.colWidths || Array.from({ length: numCols }, () => CONTENT_W / numCols);
    const padX = 6;
    const headerWrapped = part.headers.map((h, i) =>
      wrapText(String(h), fontBold, 8.3, colWidths[i] - padX * 2)
    );
    const headerMaxLines = Math.max(...headerWrapped.map((l) => l.length));
    const headerH = headerMaxLines * 11 + 8;

    const rowsWrapped = part.rows.map((row) =>
      row.map((cell, i) =>
        wrapText(String(cell), fontRegular, 8.2, colWidths[i] - padX * 2)
      )
    );
    const rowHeights = rowsWrapped.map(
      (r) => Math.max(...r.map((l) => l.length)) * 10.8 + 7
    );
    const totalTableH = headerH + rowHeights.reduce((a, b) => a + b, 0);
    return {
      height: totalTableH + 8,
      totalTableH,
      colWidths,
      headerWrapped,
      headerH,
      rowsWrapped,
      rowHeights,
    };
  }
  if (part.type === "joinBlock") {
    // Left side: diagram (155w x 82h); Right side: definition + query
    const sqlLines = part.code.split("\n");
    const defLines = wrapText(part.definition, fontRegular, 8.8, CONTENT_W - 172);
    const rightTextH = defLines.length * 11.5 + 8 + sqlLines.length * 10.6 + 14;
    const topSectionH = Math.max(92, rightTextH);

    // Output table below
    const numCols = part.headers.length;
    const colWidths =
      part.colWidths || Array.from({ length: numCols }, () => CONTENT_W / numCols);
    const headerH = 18;
    const rowH = 15.5;
    const tableH = headerH + part.rows.length * rowH;
    const totalH = 22 + topSectionH + 8 + tableH + 12;
    return {
      height: totalH + 10,
      totalH,
      topSectionH,
      defLines,
      sqlLines,
      colWidths,
      headerH,
      rowH,
      tableH,
    };
  }
  return { height: 0 };
}

function drawVennDiagram(page, fonts, x, yTop, joinType) {
  // Draw within box [x, yTop - 88, 152, 88]
  const boxW = 152;
  const boxH = 88;
  page.drawRectangle({
    x,
    y: yTop - boxH,
    width: boxW,
    height: boxH,
    color: cWhite,
    borderColor: cBlack,
    borderWidth: 0.75,
  });

  // Two circles of radius R=24 at (cx - 12, cy) and (cx + 12, cy)
  // Using SVG coordinates: top-down inside drawSvgPath?
  // Note: In pdf-lib, drawSvgPath({ x, y }) treats (x, y) as SVG origin (0,0) with y pointing DOWN in SVG paths!
  // Let's use pure mathematical relative path inside SVG box (0..152, 0..88):
  // Left circle center: (64, 44), Right circle center: (88, 44), R = 24, d = 24
  // Intersection points: x = 76, y = 44 ± 24 * sqrt(3)/2 = 44 ± 20.7846 => 23.2154 and 64.7846
  // Note SVG y goes down: top intersection T = (76, 23.2154), bottom intersection B = (76, 64.7846)
  // Left crescent: M 76 23.2154 A 24 24 0 1 0 76 64.7846 A 24 24 0 0 1 76 23.2154 Z
  //Wait: check sweep flags carefully!
  // From T(76, 23.215) to B(76, 64.785) on Left circle (center 64, 44):
  //   Vector from (64,44) to T is (+12, -20.785). To B is (+12, +20.785).
  //   Going counter-clockwise (sweep=0 in SVG y-down) goes through (-X) outer arc (large-arc=1): M 76 23.215 A 24 24 0 1 0 76 64.785
  //   Going clockwise (sweep=1 in SVG y-down) goes through inner arc (large-arc=0): from T to B is inner right edge of Left circle.
  //   So from B back to T along inner right edge of Left circle is counter-clockwise (sweep=0, large-arc=0): A 24 24 0 0 0 76 23.215?
  //   Let's check! Right circle center is (88, 44). Its inner LEFT edge goes from T(76, 23.215) to B(76, 64.785) via (64, 44):
  //   From (88,44) to T is (-12, -20.785); to B is (-12, +20.785). Counter-clockwise (sweep=0) goes via left (-X) side (small arc: large-arc=0)!
  //   Clockwise (sweep=1) goes via right (+X) outer arc (large-arc=1)!
  // Let's verify all 3 disjoint regions in SVG coordinates (y-down):
  // 1) Left crescent (E only):
  //    T -> B along Left circle outer arc (large=1, sweep=0), then B -> T along Right circle inner-left arc (from B to T is clockwise, sweep=1, large=0).
  const leftCrescentPath =
    "M 76 23.215 A 24 24 0 1 0 76 64.785 A 24 24 0 0 1 76 23.215 Z";
  // 2) Lens (E intersect D):
  //    T -> B along Right circle inner-left arc (ccw: large=0, sweep=0), then B -> T along Left circle inner-right arc (ccw: large=0, sweep=0).
  const lensPath =
    "M 76 23.215 A 24 24 0 0 0 76 64.785 A 24 24 0 0 0 76 23.215 Z";
  // 3) Right crescent (D only):
  //    T -> B along Right circle outer-right arc (cw: large=1, sweep=1), then B -> T along Left circle inner-right arc (ccw: large=0, sweep=0).
  const rightCrescentPath =
    "M 76 23.215 A 24 24 0 1 1 76 64.785 A 24 24 0 0 0 76 23.215 Z";

  const svgOriginX = x;
  const svgOriginY = yTop;

  // Fill selected regions in Red
  if (joinType === "INNER") {
    page.drawSvgPath(lensPath, { x: svgOriginX, y: svgOriginY, color: cRed });
  } else if (joinType === "LEFT") {
    page.drawSvgPath(leftCrescentPath, { x: svgOriginX, y: svgOriginY, color: cRed });
    page.drawSvgPath(lensPath, { x: svgOriginX, y: svgOriginY, color: cRed });
  } else if (joinType === "RIGHT") {
    page.drawSvgPath(lensPath, { x: svgOriginX, y: svgOriginY, color: cRed });
    page.drawSvgPath(rightCrescentPath, { x: svgOriginX, y: svgOriginY, color: cRed });
  } else if (joinType === "FULL") {
    page.drawSvgPath(leftCrescentPath, { x: svgOriginX, y: svgOriginY, color: cRed });
    page.drawSvgPath(lensPath, { x: svgOriginX, y: svgOriginY, color: cRed });
    page.drawSvgPath(rightCrescentPath, { x: svgOriginX, y: svgOriginY, color: cRed });
  }

  // Draw crisp black outlines for both circles
  page.drawCircle({
    x: x + 64,
    y: yTop - 44,
    size: 24,
    borderColor: cBlack,
    borderWidth: 1.2,
  });
  page.drawCircle({
    x: x + 88,
    y: yTop - 44,
    size: 24,
    borderColor: cBlack,
    borderWidth: 1.2,
  });

  // Labels above/under circles in Black
  page.drawText("employees (E)", {
    x: x + 10,
    y: yTop - 13,
    size: 7.5,
    font: fonts.fontBold,
    color: cBlack,
  });
  page.drawText("departments (D)", {
    x: x + 84,
    y: yTop - 13,
    size: 7.5,
    font: fonts.fontBold,
    color: cBlack,
  });
  const legend =
    joinType === "INNER"
      ? "Matched rows only"
      : joinType === "LEFT"
      ? "All E + matched D"
      : joinType === "RIGHT"
      ? "Matched E + all D"
      : "All rows from E and D";
  const lw = fonts.fontRegular.widthOfTextAtSize(legend, 7.2);
  page.drawText(legend, {
    x: x + (boxW - lw) / 2,
    y: yTop - boxH + 7,
    size: 7.2,
    font: fonts.fontRegular,
    color: cBlack,
  });
}

function drawPart(page, y, part, measured, fonts) {
  const { fontRegular, fontBold, fontCode } = fonts;

  if (part.type === "text") {
    for (const line of measured.lines) {
      if (line !== "") {
        page.drawText(line, {
          x: MARGIN_X + 2,
          y: y - 9,
          size: 9.2,
          font: fontRegular,
          color: cBlack,
        });
      }
      y -= 12.5;
    }
    return y - 5;
  }

  if (part.type === "subheading") {
    for (const line of measured.lines) {
      page.drawText(line, {
        x: MARGIN_X + 2,
        y: y - 9.5,
        size: 9.5,
        font: fontBold,
        color: cBlack,
      });
      y -= 13;
    }
    return y - 4;
  }

  if (part.type === "bullets") {
    y -= 3;
    for (const lines of measured.itemLines) {
      page.drawCircle({
        x: MARGIN_X + 9,
        y: y - 6,
        size: 1.9,
        color: cBlack,
      });
      for (const line of lines) {
        page.drawText(line, {
          x: MARGIN_X + 18,
          y: y - 9,
          size: 9.1,
          font: fontRegular,
          color: cBlack,
        });
        y -= 12.2;
      }
      y -= 3;
    }
    return y - 3;
  }

  if (part.type === "sql") {
    const boxH = measured.boxH;
    page.drawRectangle({
      x: MARGIN_X,
      y: y - boxH,
      width: CONTENT_W,
      height: boxH,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.75,
    });
    // Red left accent strip
    page.drawRectangle({
      x: MARGIN_X,
      y: y - boxH,
      width: 2.8,
      height: boxH,
      color: cRed,
    });

    let cy = y - 13;
    if (part.title) {
      page.drawText(part.title, {
        x: MARGIN_X + 10,
        y: cy,
        size: 8.2,
        font: fontBold,
        color: cBlack,
      });
      page.drawLine({
        start: { x: MARGIN_X + 10, y: cy - 4 },
        end: { x: PAGE_W - MARGIN_X - 8, y: cy - 4 },
        thickness: 0.5,
        color: cBlack,
      });
      cy -= 15;
    }

    for (const cline of measured.codeLines) {
      page.drawText(cline, {
        x: MARGIN_X + 10,
        y: cy,
        size: 8.3,
        font: fontCode,
        color: cBlack,
      });
      cy -= 11.2;
    }
    return y - boxH - 7;
  }

  if (part.type === "table") {
    const {
      totalTableH,
      colWidths,
      headerWrapped,
      headerH,
      rowsWrapped,
      rowHeights,
    } = measured;
    const padX = 6;

    // Outer table border
    page.drawRectangle({
      x: MARGIN_X,
      y: y - totalTableH,
      width: CONTENT_W,
      height: totalTableH,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.85,
    });

    // Header bottom rule
    page.drawLine({
      start: { x: MARGIN_X, y: y - headerH },
      end: { x: PAGE_W - MARGIN_X, y: y - headerH },
      thickness: 1.2,
      color: cBlack,
    });

    // Vertical column dividers
    let vx = MARGIN_X;
    for (let c = 0; c < colWidths.length - 1; c++) {
      vx += colWidths[c];
      page.drawLine({
        start: { x: vx, y },
        end: { x: vx, y: y - totalTableH },
        thickness: 0.5,
        color: cBlack,
      });
    }

    // Header text
    let cx = MARGIN_X;
    for (let c = 0; c < headerWrapped.length; c++) {
      let hy = y - 12;
      for (const hline of headerWrapped[c]) {
        page.drawText(hline, {
          x: cx + padX,
          y: hy,
          size: 8.3,
          font: fontBold,
          color: cBlack,
        });
        hy -= 11;
      }
      cx += colWidths[c];
    }

    // Data rows
    let ry = y - headerH;
    for (let r = 0; r < rowsWrapped.length; r++) {
      const rh = rowHeights[r];
      if (r < rowsWrapped.length - 1) {
        page.drawLine({
          start: { x: MARGIN_X, y: ry - rh },
          end: { x: PAGE_W - MARGIN_X, y: ry - rh },
          thickness: 0.5,
          color: cBlack,
        });
      }
      let rcx = MARGIN_X;
      for (let c = 0; c < rowsWrapped[r].length; c++) {
        let cellY = ry - 11.5;
        for (const line of rowsWrapped[r][c]) {
          page.drawText(line, {
            x: rcx + padX,
            y: cellY,
            size: 8.2,
            font: fontRegular,
            color: cBlack,
          });
          cellY -= 10.8;
        }
        rcx += colWidths[c];
      }
      ry -= rh;
    }

    return y - totalTableH - 8;
  }

  if (part.type === "joinBlock") {
    const { totalH, topSectionH, defLines, sqlLines, colWidths, headerH, rowH, tableH } =
      measured;

    // Outer card
    page.drawRectangle({
      x: MARGIN_X,
      y: y - totalH,
      width: CONTENT_W,
      height: totalH,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.85,
    });

    // Join Title bar
    page.drawLine({
      start: { x: MARGIN_X, y: y - 20 },
      end: { x: PAGE_W - MARGIN_X, y: y - 20 },
      thickness: 0.75,
      color: cBlack,
    });
    page.drawText(part.title, {
      x: MARGIN_X + 10,
      y: y - 14,
      size: 10,
      font: fontBold,
      color: cBlack,
    });

    const bodyTopY = y - 26;

    // Venn diagram on left
    drawVennDiagram(page, fonts, MARGIN_X + 8, bodyTopY, part.joinType);

    // Definition + SQL on right
    let rx = MARGIN_X + 168;
    let ry = bodyTopY - 8;
    for (const dline of defLines) {
      page.drawText(dline, {
        x: rx,
        y: ry,
        size: 8.8,
        font: fontRegular,
        color: cBlack,
      });
      ry -= 11.5;
    }
    ry -= 3;
    const sqlBoxH = sqlLines.length * 10.6 + 10;
    page.drawRectangle({
      x: rx,
      y: ry - sqlBoxH + 8,
      width: CONTENT_W - 176,
      height: sqlBoxH,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.65,
    });
    page.drawRectangle({
      x: rx,
      y: ry - sqlBoxH + 8,
      width: 2.2,
      height: sqlBoxH,
      color: cRed,
    });
    let sy = ry - 3;
    for (const sline of sqlLines) {
      page.drawText(sline, {
        x: rx + 7,
        y: sy,
        size: 7.9,
        font: fontCode,
        color: cBlack,
      });
      sy -= 10.6;
    }

    // Example Output table below
    const tableTopY = bodyTopY - topSectionH - 4;
    const tblX = MARGIN_X + 8;
    const tblW = CONTENT_W - 16;
    const scaledWidths = colWidths.map((w) => (w / CONTENT_W) * tblW);

    page.drawRectangle({
      x: tblX,
      y: tableTopY - tableH,
      width: tblW,
      height: tableH,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.7,
    });
    page.drawLine({
      start: { x: tblX, y: tableTopY - headerH },
      end: { x: tblX + tblW, y: tableTopY - headerH },
      thickness: 1,
      color: cBlack,
    });

    let vx = tblX;
    for (let c = 0; c < scaledWidths.length - 1; c++) {
      vx += scaledWidths[c];
      page.drawLine({
        start: { x: vx, y: tableTopY },
        end: { x: vx, y: tableTopY - tableH },
        thickness: 0.5,
        color: cBlack,
      });
    }

    let hx = tblX;
    for (let c = 0; c < part.headers.length; c++) {
      page.drawText(part.headers[c], {
        x: hx + 6,
        y: tableTopY - 12,
        size: 8.1,
        font: fontBold,
        color: cBlack,
      });
      hx += scaledWidths[c];
    }

    let trY = tableTopY - headerH;
    for (let r = 0; r < part.rows.length; r++) {
      if (r < part.rows.length - 1) {
        page.drawLine({
          start: { x: tblX, y: trY - rowH },
          end: { x: tblX + tblW, y: trY - rowH },
          thickness: 0.5,
          color: cBlack,
        });
      }
      let cx = tblX;
      for (let c = 0; c < part.rows[r].length; c++) {
        page.drawText(String(part.rows[r][c]), {
          x: cx + 6,
          y: trY - 11,
          size: 8.0,
          font: fontRegular,
          color: cBlack,
        });
        cx += scaledWidths[c];
      }
      trY -= rowH;
    }

    return y - totalH - 10;
  }

  return y;
}

const QUESTIONS = [
  {
    num: 1,
    tocTitle: "Employees earning above average salary",
    heading: "1. Write a query to find employees whose salary is greater than the average salary.",
    parts: [
      {
        type: "sql",
        title: "PostgreSQL Query",
        code: `SELECT emp_id, emp_name, dept_id, salary
FROM employees
WHERE salary > (
    SELECT AVG(salary)
    FROM employees
)
ORDER BY salary DESC;`,
      },
      {
        type: "text",
        text: "Explanation: The scalar subquery computes the company-wide average salary (AVG ignores NULL salaries). The outer query keeps only rows where salary exceeds that average; any employee with a NULL salary evaluates to UNKNOWN and is safely excluded. An alternative single-pass approach uses a window function: AVG(salary) OVER ().",
      },
      {
        type: "table",
        headers: ["emp_id", "emp_name", "dept_id", "salary (avg = 893.75)"],
        colWidths: [80, 140, 90, 201.28],
        rows: [
          ["1", "Aarav", "10", "1200"],
          ["3", "Kabir", "10", "1050"],
          ["2", "Diya", "10", "1000"],
          ["4", "Meera", "20", "1000"],
          ["7", "Vikram", "30", "900"],
        ],
      },
    ],
  },
  {
    num: 2,
    tocTitle: "Highest salary in each department",
    heading: "2. Write a query to find the highest salary in each department.",
    parts: [
      {
        type: "sql",
        title: "PostgreSQL Query",
        code: `SELECT d.dept_id, d.dept_name, MAX(e.salary) AS highest_salary
FROM departments d
INNER JOIN employees e ON d.dept_id = e.dept_id
GROUP BY d.dept_id, d.dept_name
ORDER BY highest_salary DESC;`,
      },
      {
        type: "text",
        text: "Explanation: Joining departments with employees and grouping by both dept_id and dept_name returns the maximum salary per valid department (while preventing departments with identical names from collapsing). To also display empty departments (such as Operations) with NULL as highest_salary, replace INNER JOIN with LEFT JOIN.",
      },
      {
        type: "table",
        headers: ["dept_id", "dept_name", "highest_salary"],
        colWidths: [110, 220, 181.28],
        rows: [
          ["10", "Engineering", "1200"],
          ["20", "Product", "1000"],
          ["30", "Analytics", "900"],
        ],
      },
    ],
  },
  {
    num: 3,
    tocTitle: "Employees with highest salary per department",
    heading: "3. Write a query to find employees with the highest salary in each department.",
    parts: [
      {
        type: "sql",
        title: "PostgreSQL Query",
        code: `WITH ranked_employees AS (
    SELECT
        e.emp_id,
        e.emp_name,
        d.dept_name,
        e.salary,
        DENSE_RANK() OVER (
            PARTITION BY e.dept_id
            ORDER BY e.salary DESC
        ) AS rnk
    FROM employees e
    INNER JOIN departments d ON e.dept_id = d.dept_id
    WHERE e.salary IS NOT NULL
)
SELECT emp_id, emp_name, dept_name, salary
FROM ranked_employees
WHERE rnk = 1
ORDER BY dept_name, emp_id;`,
      },
      {
        type: "text",
        text: "Explanation: DENSE_RANK() partitions rows by dept_id and ranks salaries descending inside each partition. Filtering rnk = 1 returns all tied top earners in every department and avoids the NULL-matching bugs of (dept_id, salary) IN (SELECT ...) subqueries. WHERE e.salary IS NOT NULL ensures NULL salaries are never ranked first.",
      },
      {
        type: "table",
        headers: ["emp_id", "emp_name", "dept_name", "salary"],
        colWidths: [90, 140, 160, 121.28],
        rows: [
          ["7", "Vikram", "Analytics", "900"],
          ["1", "Aarav", "Engineering", "1200"],
          ["4", "Meera", "Product", "1000"],
        ],
      },
    ],
  },
  {
    num: 4,
    tocTitle: "Find duplicate salaries",
    heading: "4. Write a query to find duplicate salaries.",
    parts: [
      {
        type: "sql",
        title: "PostgreSQL Query",
        code: `SELECT salary, COUNT(*) AS occurrence_count
FROM employees
WHERE salary IS NOT NULL
GROUP BY salary
HAVING COUNT(*) > 1
ORDER BY salary DESC;`,
      },
      {
        type: "text",
        text: "Explanation: GROUP BY salary aggregates identical salaries and HAVING COUNT(*) > 1 keeps only values shared by two or more employees. Adding WHERE salary IS NOT NULL before grouping prevents multiple NULL values from being grouped together as a fake duplicate salary.",
      },
      {
        type: "table",
        headers: ["salary", "occurrence_count"],
        colWidths: [255.64, 255.64],
        rows: [["1000", "2"]],
      },
    ],
  },
  {
    num: 5,
    tocTitle: "Count employees in each department",
    heading: "5. Write a query to count employees in each department.",
    parts: [
      {
        type: "sql",
        title: "PostgreSQL Query",
        code: `SELECT d.dept_id, d.dept_name, COUNT(e.emp_id) AS employee_count
FROM departments d
LEFT JOIN employees e ON d.dept_id = e.dept_id
GROUP BY d.dept_id, d.dept_name
ORDER BY d.dept_id;`,
      },
      {
        type: "text",
        text: "Explanation: Starting from departments with a LEFT JOIN preserves departments that have zero employees (Operations). Using COUNT(e.emp_id) instead of COUNT(*) is essential: COUNT(e.emp_id) ignores NULLs from unmatched rows and returns 0 for Operations, whereas COUNT(*) would wrongly return 1.",
      },
      {
        type: "table",
        headers: ["dept_id", "dept_name", "employee_count"],
        colWidths: [120, 220, 171.28],
        rows: [
          ["10", "Engineering", "3"],
          ["20", "Product", "2"],
          ["30", "Analytics", "2"],
          ["40", "Operations", "0"],
        ],
      },
    ],
  },
  {
    num: 6,
    tocTitle: "Employees without a department",
    heading: "6. Write a query to find employees who do not belong to any department.",
    parts: [
      {
        type: "sql",
        title: "PostgreSQL Query",
        code: `SELECT e.emp_id, e.emp_name, e.dept_id
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.dept_id
WHERE d.dept_id IS NULL;`,
      },
      {
        type: "text",
        text: "Explanation: A LEFT JOIN anti-join keeps employees whose dept_id is NULL as well as any row referencing a non-existent dept_id (orphaned foreign key). If foreign-key integrity is strictly enforced, WHERE e.dept_id IS NULL also works directly. Here, Sara (emp_id = 8, dept_id = NULL) is returned.",
      },
    ],
  },
  {
    num: 7,
    tocTitle: "Display employee and manager name",
    heading: "7. Write a query to display each employee and their manager's name.",
    parts: [
      {
        type: "sql",
        title: "PostgreSQL Query",
        code: `SELECT
    e.emp_name AS employee_name,
    COALESCE(m.emp_name, 'No Manager') AS manager_name
FROM employees e
LEFT JOIN employees m ON e.manager_id = m.emp_id
ORDER BY e.emp_id;`,
      },
      {
        type: "text",
        text: "Explanation: A self LEFT JOIN links each employee row e to their manager row m via e.manager_id = m.emp_id. Using LEFT JOIN (rather than INNER JOIN) ensures top-level employees whose manager_id is NULL (such as Aarav) remain in the output, with COALESCE displaying a readable fallback.",
      },
    ],
  },
  {
    num: 8,
    tocTitle: "Engineering employees ordered by salary",
    heading: "8. Write a query to display all Engineering department employees ordered by salary from highest to lowest.",
    parts: [
      {
        type: "sql",
        title: "PostgreSQL Query",
        code: `SELECT e.emp_id, e.emp_name, e.salary
FROM employees e
INNER JOIN departments d ON e.dept_id = d.dept_id
WHERE d.dept_name = 'Engineering'
ORDER BY e.salary DESC NULLS LAST;`,
      },
      {
        type: "text",
        text: "Explanation: Joins employees with departments, filters to Engineering, and sorts descending by salary. In PostgreSQL, NULL values sort before non-NULL numbers under DESC by default, so NULLS LAST guarantees employees with missing salaries appear at the bottom.",
      },
      {
        type: "table",
        headers: ["emp_id", "emp_name", "salary"],
        colWidths: [120, 220, 171.28],
        rows: [
          ["1", "Aarav", "1200"],
          ["3", "Kabir", "1050"],
          ["2", "Diya", "1000"],
        ],
      },
    ],
  },
  {
    num: 9,
    tocTitle: "Employees earning more than manager",
    heading: "9. Write a query to find employees whose salary is higher than their manager's salary.",
    parts: [
      {
        type: "sql",
        title: "PostgreSQL Query",
        code: `SELECT
    e.emp_name AS employee_name,
    e.salary   AS employee_salary,
    m.emp_name AS manager_name,
    m.salary   AS manager_salary
FROM employees e
INNER JOIN employees m ON e.manager_id = m.emp_id
WHERE e.salary > m.salary;`,
      },
      {
        type: "text",
        text: "Explanation: An INNER self-join pairs each employee who has a manager with their manager's record. Filtering e.salary > m.salary ignores rows where either salary or manager_id is NULL and returns Kabir (1050 > Diya 1000) and Vikram (900 > Neha 800).",
      },
    ],
  },
  {
    num: 10,
    tocTitle: "Display each order with customer name",
    heading: "10. Write a query to display each order along with the customer name.",
    parts: [
      {
        type: "sql",
        title: "PostgreSQL Query (Tables: orders, customers)",
        code: `SELECT o.order_id, o.order_date, o.total_amount, c.customer_name
FROM orders o
INNER JOIN customers c ON o.customer_id = c.customer_id
ORDER BY o.order_id;`,
      },
      {
        type: "text",
        text: "Explanation: Joins orders to customers on customer_id = c.customer_id so every order displays its customer's name. If orphaned orders without a matching customer could exist, use LEFT JOIN orders -> customers so those orders are not dropped.",
      },
      {
        type: "table",
        headers: ["order_id", "order_date", "total_amount", "customer_name"],
        colWidths: [95, 130, 120, 166.28],
        rows: [
          ["101", "2026-01-10", "2500.00", "Ananya"],
          ["102", "2026-01-18", "1800.00", "Ananya"],
          ["103", "2026-01-20", "3200.00", "Bharat"],
          ["104", "2026-01-22", "950.00", "Charu"],
        ],
      },
    ],
  },
  {
    num: 11,
    tocTitle: "Customers with more than one order",
    heading: "11. Write a query to find customers who have placed more than one order.",
    parts: [
      {
        type: "sql",
        title: "PostgreSQL Query",
        code: `SELECT c.customer_id, c.customer_name, COUNT(o.order_id) AS order_count
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.customer_name
HAVING COUNT(o.order_id) > 1
ORDER BY order_count DESC, c.customer_id;`,
      },
      {
        type: "text",
        text: "Explanation: Grouping by the primary key c.customer_id alongside c.customer_name ensures two different customers with the same name are counted separately. HAVING filters the grouped counts to customers with strictly more than 1 order (Charu: 3, Ananya: 2).",
      },
    ],
  },
  {
    num: 12,
    tocTitle: "GRANT & REVOKE read-only intern access",
    heading: "12. A new intern should only be able to view the Employees table but should not modify it. Write the appropriate SQL permission queries using GRANT and REVOKE.",
    parts: [
      {
        type: "sql",
        title: "PostgreSQL Permission Queries",
        code: `-- 1. Remove any write or administrative privileges on employees
REVOKE ALL PRIVILEGES ON TABLE employees FROM intern_role;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON TABLE employees FROM PUBLIC;

-- 2. Grant schema usage (required in PostgreSQL) and read-only SELECT access
GRANT USAGE ON SCHEMA public TO intern_role;
GRANT SELECT ON TABLE employees TO intern_role;`,
      },
      {
        type: "text",
        text: "Explanation: Following least-privilege principles, REVOKE strips modification rights (INSERT, UPDATE, DELETE, TRUNCATE) from the role and PUBLIC if previously granted, and GRANT SELECT permits read-only viewing. In MySQL, use REVOKE ALL PRIVILEGES ON db.employees FROM 'intern'@'host'; GRANT SELECT ON db.employees TO 'intern'@'host';.",
      },
    ],
  },
  {
    num: 13,
    tocTitle: "Difference between DDL and DML",
    heading: "13. What is the difference between DDL and DML? Include definitions, commands and examples.",
    parts: [
      {
        type: "table",
        headers: ["Aspect", "DDL (Data Definition Language)", "DML (Data Manipulation Language)"],
        colWidths: [110, 200.64, 200.64],
        rows: [
          ["Definition", "Defines, modifies, or removes database schema and table structures.", "Reads or modifies actual data rows stored inside tables."],
          ["Core Commands", "CREATE, ALTER, DROP, TRUNCATE, RENAME", "SELECT*, INSERT, UPDATE, DELETE, MERGE (*SELECT is also called DQL)"],
          ["WHERE Clause", "Does not use WHERE (operates on full objects).", "Supports WHERE to target specific rows."],
          ["Transactions", "Auto-committed in MySQL/Oracle; transactional in PostgreSQL.", "Transactional (COMMIT / ROLLBACK supported)."],
        ],
      },
      {
        type: "sql",
        title: "Examples (PostgreSQL)",
        code: `-- DDL: Define and alter table structure
ALTER TABLE employees ADD COLUMN phone VARCHAR(20);
TRUNCATE TABLE temp_logs;

-- DML: Insert and update row data inside a transaction
INSERT INTO departments (dept_id, dept_name) VALUES (50, 'Security');
UPDATE employees SET salary = salary + 100 WHERE dept_id = 30;`,
      },
    ],
  },
  {
    num: 14,
    tocTitle: "Logical execution order of SQL clauses",
    heading: "14. Explain the logical execution order of SQL clauses.",
    parts: [
      {
        type: "text",
        text: "Although SQL queries are written starting with SELECT, the database engine logically evaluates clauses in the sequence below:",
      },
      {
        type: "table",
        headers: ["Step", "Clause", "Logical Operation Performed"],
        colWidths: [48, 120, 343.28],
        rows: [
          ["1", "FROM / JOIN", "Identifies source tables, joins them via ON predicates, and builds the working row set."],
          ["2", "WHERE", "Filters individual rows before grouping (cannot use aggregate functions or SELECT aliases)."],
          ["3", "GROUP BY", "Groups surviving rows by shared grouping keys into summary buckets."],
          ["4", "HAVING", "Filters entire groups based on aggregate conditions (e.g., HAVING COUNT(*) > 1)."],
          ["5", "SELECT", "Evaluates output expressions, aggregates, window functions, and defines column aliases."],
          ["6", "DISTINCT", "Eliminates duplicate rows from the projected SELECT output."],
          ["7", "ORDER BY", "Sorts the final result set (can reference SELECT aliases and window results)."],
          ["8", "LIMIT", "Restricts the number of sorted rows returned (along with optional OFFSET)."],
        ],
      },
      {
        type: "text",
        text: "Interview Note: Standard SQL forbids SELECT aliases inside WHERE because step 2 runs before step 5. While PostgreSQL permits output aliases in GROUP BY and ORDER BY as extensions, standard behavior executes FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT.",
      },
    ],
  },
  {
    num: 15,
    tocTitle: "ROW_NUMBER(), RANK(), and DENSE_RANK()",
    heading: "15. Explain how ROW_NUMBER(), RANK() and DENSE_RANK() assign values differently when duplicate salaries exist. Include a SQL query and an example output table showing all three rankings.",
    parts: [
      {
        type: "bullets",
        items: [
          "ROW_NUMBER(): Assigns a strictly unique sequential integer (1, 2, 3, 4...) to every row, even on ties.",
          "RANK(): Assigns the same rank to tied values, then skips subsequent numbers equal to the tie count (e.g., 3, 3, 5).",
          "DENSE_RANK(): Assigns the same rank to tied values with zero gaps in the sequence (e.g., 3, 3, 4).",
        ],
      },
      {
        type: "sql",
        title: "PostgreSQL Query",
        code: `SELECT
    emp_name,
    salary,
    ROW_NUMBER() OVER (ORDER BY salary DESC) AS row_num,
    RANK()       OVER (ORDER BY salary DESC) AS rnk,
    DENSE_RANK() OVER (ORDER BY salary DESC) AS dense_rnk
FROM employees
ORDER BY salary DESC, emp_id;`,
      },
      {
        type: "table",
        headers: ["emp_name", "salary", "row_num", "rnk", "dense_rnk"],
        colWidths: [120, 100, 97, 97, 97.28],
        rows: [
          ["Aarav", "1200", "1", "1", "1"],
          ["Kabir", "1050", "2", "2", "2"],
          ["Diya", "1000", "3", "3", "3"],
          ["Meera", "1000", "4", "3 (tie)", "3 (tie)"],
          ["Vikram", "900", "5", "5 (skips 4)", "4 (no gap)"],
          ["Neha", "800", "6", "6", "5"],
          ["Rohan", "750", "7", "7", "6"],
          ["Sara", "450", "8", "8", "7"],
        ],
      },
    ],
  },
  {
    num: 16,
    tocTitle: "COUNT(*), COUNT(email), COUNT(DISTINCT)",
    heading: "16. Explain the difference between COUNT(*), COUNT(email) and COUNT(DISTINCT email), with examples involving duplicate and NULL values.",
    parts: [
      {
        type: "bullets",
        items: [
          "COUNT(*): Counts every row in the result set, including rows where all columns or email are NULL.",
          "COUNT(email): Counts rows where email is NOT NULL; duplicate non-NULL emails are counted each time.",
          "COUNT(DISTINCT email): Counts unique non-NULL email values, ignoring both NULLs and duplicates.",
        ],
      },
      {
        type: "sql",
        title: "PostgreSQL Query (Meera & Rohan share 'meera@corp.com'; Neha has email = NULL)",
        code: `SELECT
    COUNT(*)              AS total_rows,
    COUNT(email)          AS non_null_emails,
    COUNT(DISTINCT email) AS unique_non_null_emails
FROM employees;`,
      },
      {
        type: "table",
        headers: ["total_rows", "non_null_emails", "unique_non_null_emails"],
        colWidths: [170, 170, 171.28],
        rows: [["8 (all 8 rows)", "7 (excludes Neha's NULL)", "6 (excludes NULL and 1 duplicate)"]],
      },
    ],
  },
  {
    num: 17,
    tocTitle: "Categorize salaries using CASE",
    heading: "17. Write a SQL query using CASE to categorize employee salaries into High, Medium and Low.",
    parts: [
      {
        type: "sql",
        title: "PostgreSQL Query (High: >= 800 | Medium: > 500 | Otherwise: Low)",
        code: `SELECT
    emp_name,
    salary,
    CASE
        WHEN salary >= 800 THEN 'High'
        WHEN salary > 500  THEN 'Medium'
        ELSE 'Low'
    END AS salary_band
FROM employees
ORDER BY emp_id;`,
      },
      {
        type: "text",
        text: "Explanation: CASE evaluates WHEN branches top-to-bottom and stops at the first true condition. Testing salary >= 800 before salary > 500 is mandatory so values >= 800 are not captured as Medium. If NULL salaries can exist, add WHEN salary IS NULL THEN 'Unknown' before ELSE so NULLs are not labeled Low.",
      },
      {
        type: "table",
        headers: ["emp_name", "salary", "salary_band"],
        colWidths: [170, 170, 171.28],
        rows: [
          ["Aarav", "1200", "High"],
          ["Diya", "1000", "High"],
          ["Rohan", "750", "Medium"],
          ["Neha", "800", "High (boundary >= 800)"],
          ["Sara", "450", "Low"],
        ],
      },
    ],
  },
  {
    num: 18,
    tocTitle: "Nth highest distinct salary (3 approaches)",
    heading: "18. Write a query to find the Nth highest distinct salary using three different approaches.",
    parts: [
      {
        type: "subheading",
        text: "Approach 1: Using DISTINCT, ORDER BY, LIMIT and OFFSET (shown for N = 3)",
      },
      {
        type: "sql",
        code: `SELECT DISTINCT salary AS nth_highest_salary
FROM employees
WHERE salary IS NOT NULL
ORDER BY salary DESC
LIMIT 1 OFFSET 2;  -- Use OFFSET (N - 1)`,
      },
      {
        type: "text",
        text: "Explanation: DISTINCT deduplicates tied salaries, WHERE salary IS NOT NULL avoids NULL sorting first in PostgreSQL, and OFFSET N - 1 skips the top N - 1 distinct values before LIMIT 1 returns the Nth. (MySQL also supports LIMIT 2, 1.)",
      },
      {
        type: "subheading",
        text: "Approach 2: Using DENSE_RANK()",
      },
      {
        type: "sql",
        code: `WITH ranked_salaries AS (
    SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
    FROM employees
    WHERE salary IS NOT NULL
)
SELECT DISTINCT salary AS nth_highest_salary
FROM ranked_salaries
WHERE rnk = 3;`,
      },
      {
        type: "text",
        text: "Explanation: DENSE_RANK() assigns identical ranks to tied salaries without gaps, so rnk = N directly identifies the Nth highest salary; SELECT DISTINCT collapses ties into a single scalar value.",
      },
      {
        type: "subheading",
        text: "Approach 3: Using a Correlated Subquery (N - 1 distinct greater salaries)",
      },
      {
        type: "sql",
        code: `SELECT DISTINCT e1.salary AS nth_highest_salary
FROM employees e1
WHERE e1.salary IS NOT NULL
  AND (
      SELECT COUNT(DISTINCT e2.salary)
      FROM employees e2
      WHERE e2.salary > e1.salary
  ) = 2;  -- Equal to (N - 1)`,
      },
      {
        type: "text",
        text: "Explanation: For each non-NULL salary e1.salary, the inner query counts how many distinct salaries are strictly greater than it. Exactly N - 1 greater distinct salaries means e1.salary is the Nth highest (1000 for N = 3, with 1200 and 1050 strictly greater).",
      },
    ],
  },
  {
    num: 19,
    tocTitle: "SQL Joins with diagrams and outputs",
    heading: "19. Define and explain INNER JOIN, LEFT JOIN, RIGHT JOIN and FULL OUTER JOIN with diagrams, queries and example outputs.",
    parts: [
      {
        type: "joinBlock",
        joinType: "INNER",
        title: "A. INNER JOIN",
        definition: "Returns only rows where the join condition matches in both employees (E) and departments (D). Sara (dept_id NULL) and Operations (no employees) are excluded.",
        code: `SELECT e.emp_name, d.dept_name
FROM employees e
INNER JOIN departments d
  ON e.dept_id = d.dept_id;`,
        headers: ["emp_name", "dept_name"],
        colWidths: [255.64, 255.64],
        rows: [
          ["Aarav / Diya / Kabir", "Engineering"],
          ["Meera / Rohan", "Product"],
          ["Neha / Vikram", "Analytics"],
        ],
      },
      {
        type: "joinBlock",
        joinType: "LEFT",
        title: "B. LEFT JOIN (LEFT OUTER JOIN)",
        definition: "Returns all rows from the left table (employees E) and matching rows from departments D. Unmatched left rows (Sara) keep NULL for department columns.",
        code: `SELECT e.emp_name, d.dept_name
FROM employees e
LEFT JOIN departments d
  ON e.dept_id = d.dept_id;`,
        headers: ["emp_name", "dept_name"],
        colWidths: [255.64, 255.64],
        rows: [
          ["Aarav / Diya / Kabir", "Engineering"],
          ["Meera / Rohan / Neha / Vikram", "Product / Analytics"],
          ["Sara", "NULL"],
        ],
      },
      {
        type: "joinBlock",
        joinType: "RIGHT",
        title: "C. RIGHT JOIN (RIGHT OUTER JOIN)",
        definition: "Returns all rows from the right table (departments D) and matching rows from employees E. Unmatched right rows (Operations) appear with NULL employee columns.",
        code: `SELECT e.emp_name, d.dept_name
FROM employees e
RIGHT JOIN departments d
  ON e.dept_id = d.dept_id;`,
        headers: ["emp_name", "dept_name"],
        colWidths: [255.64, 255.64],
        rows: [
          ["Aarav / Diya / Kabir", "Engineering"],
          ["Meera / Rohan / Neha / Vikram", "Product / Analytics"],
          ["NULL", "Operations"],
        ],
      },
      {
        type: "joinBlock",
        joinType: "FULL",
        title: "D. FULL OUTER JOIN",
        definition: "Combines LEFT and RIGHT joins: returns all matched rows plus unmatched rows from both E (Sara) and D (Operations). Supported natively in PostgreSQL; MySQL emulates via LEFT JOIN UNION RIGHT JOIN.",
        code: `SELECT e.emp_name, d.dept_name
FROM employees e
FULL OUTER JOIN departments d
  ON e.dept_id = d.dept_id;`,
        headers: ["emp_name", "dept_name"],
        colWidths: [255.64, 255.64],
        rows: [
          ["Aarav / Diya / Kabir / Meera / Rohan / Neha / Vikram", "Engineering / Product / Analytics"],
          ["Sara", "NULL"],
          ["NULL", "Operations"],
        ],
      },
    ],
  },
  {
    num: 20,
    tocTitle: "Comprehensive multi-clause SQL query",
    heading: "20. Write a comprehensive SQL query demonstrating JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY and LIMIT together. Explain how the query executes.",
    parts: [
      {
        type: "sql",
        title: "PostgreSQL Query (Top department with >= 2 earners earning >= 800)",
        code: `SELECT
    d.dept_name,
    COUNT(e.emp_id)         AS high_earner_count,
    ROUND(AVG(e.salary), 2) AS avg_salary
FROM employees e
INNER JOIN departments d ON e.dept_id = d.dept_id
WHERE e.salary >= 800
GROUP BY d.dept_id, d.dept_name
HAVING COUNT(e.emp_id) >= 2
ORDER BY avg_salary DESC
LIMIT 1;`,
      },
      {
        type: "subheading",
        text: "Step-by-Step Execution Walkthrough:",
      },
      {
        type: "bullets",
        items: [
          "1. FROM / INNER JOIN: Pairs employees 1-7 with Engineering, Product, and Analytics; excludes Sara (dept_id NULL) and Operations (no employees).",
          "2. WHERE e.salary >= 800: Filters out Rohan (750), leaving 6 rows (Engineering: 3, Product: 1, Analytics: 2).",
          "3. GROUP BY d.dept_id, d.dept_name: Collapses the 6 rows into 3 department groups.",
          "4. HAVING COUNT(e.emp_id) >= 2: Discards Product (count = 1), retaining Engineering (3) and Analytics (2).",
          "5. SELECT: Computes high_earner_count and ROUND(AVG(e.salary), 2) (Engineering: 1083.33, Analytics: 850.00).",
          "6. ORDER BY avg_salary DESC -> LIMIT 1: Sorts Engineering first and returns only the top 1 department.",
        ],
      },
      {
        type: "table",
        headers: ["dept_name", "high_earner_count", "avg_salary"],
        colWidths: [190, 160, 161.28],
        rows: [["Engineering", "3", "1083.33"]],
      },
    ],
  },
];

async function generatePdf() {
  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontCode = await pdfDoc.embedFont(StandardFonts.Courier);
  const fonts = { fontRegular, fontBold, fontCode };

  const pages = [];
  function createPage() {
    const page = pdfDoc.addPage([PAGE_W, PAGE_H]);
    // Ensure crisp pure white page background
    page.drawRectangle({ x: 0, y: 0, width: PAGE_W, height: PAGE_H, color: cWhite });
    pages.push(page);
    return page;
  }

  // Reserve Page 1 for Cover (filled after knowing exact question page numbers)
  const coverPage = createPage();

  // ==========================================
  // PAGE 2: REFERENCE SCHEMAS & SAMPLE DATA
  // ==========================================
  {
    const page = createPage();
    let y = TOP_Y;

    page.drawText("Reference Database Schemas & Sample Data", {
      x: MARGIN_X,
      y: y - 4,
      size: 15,
      font: fontBold,
      color: cRed,
    });
    page.drawLine({
      start: { x: MARGIN_X, y: y - 13 },
      end: { x: PAGE_W - MARGIN_X, y: y - 13 },
      thickness: 1.2,
      color: cRed,
    });
    y -= 26;

    const schemaIntro = {
      type: "text",
      text: "All queries and example outputs throughout this guide use the consistent PostgreSQL-compatible schemas below so every edge case (duplicate salaries, NULL emails, unassigned departments, self-joins, and multi-order customers) is directly verifiable.",
    };
    const mIntro = measurePart(schemaIntro, fonts);
    y = drawPart(page, y, schemaIntro, mIntro, fonts);

    const ddlBlock = {
      type: "sql",
      title: "Core Table Definitions (PostgreSQL)",
      code: `CREATE TABLE departments (
    dept_id   INT PRIMARY KEY,
    dept_name VARCHAR(50) NOT NULL
);

CREATE TABLE employees (
    emp_id     INT PRIMARY KEY,
    emp_name   VARCHAR(100) NOT NULL,
    email      VARCHAR(120),
    dept_id    INT REFERENCES departments(dept_id),
    manager_id INT REFERENCES employees(emp_id),
    salary     NUMERIC(10, 2)
);

CREATE TABLE customers (
    customer_id   INT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    city          VARCHAR(50)
);

CREATE TABLE orders (
    order_id     INT PRIMARY KEY,
    customer_id  INT REFERENCES customers(customer_id),
    order_date   DATE NOT NULL,
    total_amount NUMERIC(10, 2) NOT NULL
);`,
    };
    const mDdl = measurePart(ddlBlock, fonts);
    y = drawPart(page, y, ddlBlock, mDdl, fonts);

    const empHead = { type: "subheading", text: "Sample employees Table (8 rows)" };
    y = drawPart(page, y, empHead, measurePart(empHead, fonts), fonts);

    const empTable = {
      type: "table",
      headers: ["emp_id", "emp_name", "email", "dept_id", "manager_id", "salary"],
      colWidths: [48, 72, 136, 58, 74, 123.28],
      rows: [
        ["1", "Aarav", "aarav@corp.com", "10", "NULL", "1200"],
        ["2", "Diya", "diya@corp.com", "10", "1", "1000"],
        ["3", "Kabir", "kabir@corp.com", "10", "2", "1050"],
        ["4", "Meera", "meera@corp.com", "20", "1", "1000"],
        ["5", "Rohan", "meera@corp.com", "20", "4", "750"],
        ["6", "Neha", "NULL", "30", "1", "800"],
        ["7", "Vikram", "vikram@corp.com", "30", "6", "900"],
        ["8", "Sara", "sara@corp.com", "NULL", "4", "450"],
      ],
    };
    y = drawPart(page, y, empTable, measurePart(empTable, fonts), fonts);

    const deptHead = { type: "subheading", text: "Sample departments, customers & orders Summary" };
    y = drawPart(page, y, deptHead, measurePart(deptHead, fonts), fonts);

    const deptCustTable = {
      type: "table",
      headers: ["departments (4 rows)", "customers (4 rows)", "orders (6 rows)"],
      colWidths: [148, 165, 198.28],
      rows: [
        ["(10, 'Engineering')", "(1, 'Ananya', 'Bengaluru')", "(101, cust 1, 2026-01-10, 2500.00)"],
        ["(20, 'Product')", "(2, 'Bharat', 'Mumbai')", "(102, cust 1, 2026-01-18, 1800.00)"],
        ["(30, 'Analytics')", "(3, 'Charu', 'Delhi')", "(103, cust 2, 2026-01-20, 3200.00)"],
        ["(40, 'Operations')", "(4, 'Dev', 'Hyderabad')", "(104..106, cust 3, Jan 22-28, 3 orders)"],
      ],
    };
    y = drawPart(page, y, deptCustTable, measurePart(deptCustTable, fonts), fonts);
  }

  // ==========================================
  // CONTENT PAGES: QUESTIONS 1 TO 20
  // ==========================================
  const questionStartPage = {};
  let page = createPage();
  let y = TOP_Y;

  for (const q of QUESTIONS) {
    const headingLines = wrapText(q.heading, fontBold, 11.2, CONTENT_W);
    const headingH = headingLines.length * 14.5 + 8;

    // For normal questions, measure entire question block to keep it together on one page
    if (q.num !== 19) {
      const measuredParts = q.parts.map((p) => measurePart(p, fonts));
      const totalQHeight =
        headingH + measuredParts.reduce((sum, m) => sum + m.height, 0) + 12;

      if (y - totalQHeight < MIN_Y && y < TOP_Y) {
        page = createPage();
        y = TOP_Y;
      }

      questionStartPage[q.num] = pages.length;

      // Render Question Heading in RED
      for (const hline of headingLines) {
        page.drawText(hline, {
          x: MARGIN_X,
          y: y - 10,
          size: 11.2,
          font: fontBold,
          color: cRed,
        });
        y -= 14.5;
      }
      page.drawLine({
        start: { x: MARGIN_X, y: y - 2 },
        end: { x: PAGE_W - MARGIN_X, y: y - 2 },
        thickness: 0.75,
        color: cRed,
      });
      y -= 10;

      for (let idx = 0; idx < q.parts.length; idx++) {
        y = drawPart(page, y, q.parts[idx], measuredParts[idx], fonts);
      }

      y -= 10;
    } else {
      // Q19: keep heading + first join together, then paginate cleanly between join cards
      const firstJoinMeasured = measurePart(q.parts[0], fonts);
      if (y - (headingH + firstJoinMeasured.height) < MIN_Y && y < TOP_Y) {
        page = createPage();
        y = TOP_Y;
      }

      questionStartPage[q.num] = pages.length;

      for (const hline of headingLines) {
        page.drawText(hline, {
          x: MARGIN_X,
          y: y - 10,
          size: 11.2,
          font: fontBold,
          color: cRed,
        });
        y -= 14.5;
      }
      page.drawLine({
        start: { x: MARGIN_X, y: y - 2 },
        end: { x: PAGE_W - MARGIN_X, y: y - 2 },
        thickness: 0.75,
        color: cRed,
      });
      y -= 10;

      for (const part of q.parts) {
        const m = measurePart(part, fonts);
        if (y - m.height < MIN_Y) {
          page = createPage();
          y = TOP_Y;
        }
        y = drawPart(page, y, part, m, fonts);
      }
      y -= 8;
    }
  }

  // ==========================================
  // RENDER PAGE 1: COVER PAGE WITH EXACT TOC
  // ==========================================
  {
    const totalPages = pages.length;

    // Clean double border cover frame
    coverPage.drawRectangle({
      x: MARGIN_X - 8,
      y: 62,
      width: CONTENT_W + 16,
      height: PAGE_H - 104,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 1,
    });
    coverPage.drawRectangle({
      x: MARGIN_X - 8,
      y: PAGE_H - 46,
      width: CONTENT_W + 16,
      height: 4,
      color: cRed,
    });

    // Brand row
    coverPage.drawText("BEE", {
      x: MARGIN_X + 12,
      y: PAGE_H - 86,
      size: 26,
      font: fontBold,
      color: cBlack,
    });
    coverPage.drawText("NEXT", {
      x: MARGIN_X + 66,
      y: PAGE_H - 86,
      size: 26,
      font: fontBold,
      color: cRed,
    });

    const tagText = "TECHNICAL INTERVIEW SERIES";
    const tagW = fontBold.widthOfTextAtSize(tagText, 8.5) + 18;
    coverPage.drawRectangle({
      x: PAGE_W - MARGIN_X - 12 - tagW,
      y: PAGE_H - 89,
      width: tagW,
      height: 20,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.9,
    });
    coverPage.drawText(tagText, {
      x: PAGE_W - MARGIN_X - 12 - tagW + 9,
      y: PAGE_H - 82,
      size: 8.5,
      font: fontBold,
      color: cBlack,
    });

    coverPage.drawLine({
      start: { x: MARGIN_X + 12, y: PAGE_H - 104 },
      end: { x: PAGE_W - MARGIN_X - 12, y: PAGE_H - 104 },
      thickness: 0.75,
      color: cBlack,
    });

    // Pill label
    const pill = "POSTGRESQL COMPATIBLE  •  20 ESSENTIAL QUERIES & CONCEPTS";
    const pillW = fontBold.widthOfTextAtSize(pill, 8.5) + 20;
    coverPage.drawRectangle({
      x: MARGIN_X + 12,
      y: PAGE_H - 140,
      width: pillW,
      height: 20,
      color: cWhite,
      borderColor: cRed,
      borderWidth: 1,
    });
    coverPage.drawText(pill, {
      x: MARGIN_X + 22,
      y: PAGE_H - 133,
      size: 8.5,
      font: fontBold,
      color: cRed,
    });

    // Main PDF Title
    coverPage.drawText("SQL Interview", {
      x: MARGIN_X + 12,
      y: PAGE_H - 182,
      size: 30,
      font: fontBold,
      color: cBlack,
    });
    coverPage.drawText("Questions & Answers", {
      x: MARGIN_X + 12,
      y: PAGE_H - 216,
      size: 26,
      font: fontBold,
      color: cRed,
    });
    coverPage.drawText(
      "Verified Queries, Window Functions, Joins, Permissions & Execution Semantics",
      {
        x: MARGIN_X + 12,
        y: PAGE_H - 240,
        size: 9.8,
        font: fontRegular,
        color: cBlack,
      }
    );

    coverPage.drawLine({
      start: { x: MARGIN_X + 12, y: PAGE_H - 256 },
      end: { x: PAGE_W - MARGIN_X - 12, y: PAGE_H - 256 },
      thickness: 1.5,
      color: cRed,
    });

    // Table of Contents Container
    const tocTop = PAGE_H - 274;
    const tocH = 408;
    coverPage.drawRectangle({
      x: MARGIN_X + 12,
      y: tocTop - tocH,
      width: CONTENT_W - 24,
      height: tocH,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.9,
    });

    coverPage.drawText("QUESTIONS INDEX (1 - 20)", {
      x: MARGIN_X + 24,
      y: tocTop - 20,
      size: 10,
      font: fontBold,
      color: cRed,
    });
    const metaRight = `REFERENCE SCHEMA: p. 2  •  ${totalPages} PAGES TOTAL`;
    const mrw = fontBold.widthOfTextAtSize(metaRight, 8.2);
    coverPage.drawText(metaRight, {
      x: PAGE_W - MARGIN_X - 24 - mrw,
      y: tocTop - 19,
      size: 8.2,
      font: fontBold,
      color: cBlack,
    });
    coverPage.drawLine({
      start: { x: MARGIN_X + 24, y: tocTop - 28 },
      end: { x: PAGE_W - MARGIN_X - 24, y: tocTop - 28 },
      thickness: 0.75,
      color: cBlack,
    });

    // 2 columns x 10 rows
    const colW = (CONTENT_W - 48 - 16) / 2;
    let ty = tocTop - 48;
    for (let i = 0; i < 10; i++) {
      const leftQ = QUESTIONS[i];
      const rightQ = QUESTIONS[i + 10];

      // Left entry
      const leftX = MARGIN_X + 24;
      coverPage.drawText(String(leftQ.num).padStart(2, "0") + ".", {
        x: leftX,
        y: ty,
        size: 8.6,
        font: fontBold,
        color: cRed,
      });
      coverPage.drawText(leftQ.tocTitle, {
        x: leftX + 18,
        y: ty,
        size: 8.0,
        font: fontRegular,
        color: cBlack,
      });
      const lp = `p.${questionStartPage[leftQ.num]}`;
      coverPage.drawText(lp, {
        x: leftX + colW - fontBold.widthOfTextAtSize(lp, 8),
        y: ty,
        size: 8,
        font: fontBold,
        color: cBlack,
      });

      // Right entry
      const rightX = leftX + colW + 16;
      coverPage.drawText(String(rightQ.num).padStart(2, "0") + ".", {
        x: rightX,
        y: ty,
        size: 8.5,
        font: fontBold,
        color: cRed,
      });
      coverPage.drawText(rightQ.tocTitle, {
        x: rightX + 18,
        y: ty,
        size: 8.0,
        font: fontRegular,
        color: cBlack,
      });
      const rp = `p.${questionStartPage[rightQ.num]}`;
      coverPage.drawText(rp, {
        x: rightX + colW - fontBold.widthOfTextAtSize(rp, 8),
        y: ty,
        size: 8,
        font: fontBold,
        color: cBlack,
      });

      if (i < 9) {
        coverPage.drawLine({
          start: { x: leftX, y: ty - 11 },
          end: { x: PAGE_W - MARGIN_X - 24, y: ty - 11 },
          thickness: 0.35,
          color: cBlack,
        });
      }
      ty -= 35;
    }

    // Bottom study note box inside cover frame
    coverPage.drawRectangle({
      x: MARGIN_X + 12,
      y: 78,
      width: CONTENT_W - 24,
      height: 46,
      color: cWhite,
      borderColor: cBlack,
      borderWidth: 0.75,
    });
    coverPage.drawRectangle({
      x: MARGIN_X + 12,
      y: 78,
      width: 3,
      height: 46,
      color: cRed,
    });
    coverPage.drawText("INTERVIEW PREPARATION NOTES", {
      x: MARGIN_X + 22,
      y: 109,
      size: 8.2,
      font: fontBold,
      color: cRed,
    });
    coverPage.drawText(
      "Every SQL solution uses standard PostgreSQL syntax, handles NULL and duplicate edge cases explicitly,",
      {
        x: MARGIN_X + 22,
        y: 97,
        size: 8,
        font: fontRegular,
        color: cBlack,
      }
    );
    coverPage.drawText(
      "and follows the shared schemas detailed on Page 2. Database-specific alternatives are noted inline.",
      {
        x: MARGIN_X + 22,
        y: 86,
        size: 8,
        font: fontRegular,
        color: cBlack,
      }
    );
  }

  // ==========================================
  // HEADERS & FOOTERS ON ALL PAGES
  // ==========================================
  const totalPages = pages.length;
  for (let i = 0; i < totalPages; i++) {
    const p = pages[i];
    const pageNum = i + 1;

    if (i > 0) {
      // Top Header
      p.drawText("BEE", {
        x: MARGIN_X,
        y: PAGE_H - 35,
        size: 11.5,
        font: fontBold,
        color: cBlack,
      });
      p.drawText("NEXT", {
        x: MARGIN_X + 24,
        y: PAGE_H - 35,
        size: 11.5,
        font: fontBold,
        color: cRed,
      });

      const headerTitle = "SQL INTERVIEW QUESTIONS & ANSWERS";
      const hw = fontBold.widthOfTextAtSize(headerTitle, 8.5);
      p.drawText(headerTitle, {
        x: PAGE_W - MARGIN_X - hw,
        y: PAGE_H - 34,
        size: 8.5,
        font: fontBold,
        color: cBlack,
      });

      p.drawLine({
        start: { x: MARGIN_X, y: PAGE_H - 44 },
        end: { x: PAGE_W - MARGIN_X, y: PAGE_H - 44 },
        thickness: 0.75,
        color: cBlack,
      });
    }

    // Footer rule
    p.drawLine({
      start: { x: MARGIN_X, y: 46 },
      end: { x: PAGE_W - MARGIN_X, y: 46 },
      thickness: 0.75,
      color: cBlack,
    });

    p.drawText("BEENEXT • Technical Interview Series", {
      x: MARGIN_X,
      y: 32,
      size: 8,
      font: fontRegular,
      color: cBlack,
    });

    const pageStr = `Page ${pageNum} of ${totalPages}`;
    const pw = fontBold.widthOfTextAtSize(pageStr, 8);
    p.drawText(pageStr, {
      x: PAGE_W - MARGIN_X - pw,
      y: 32,
      size: 8,
      font: fontBold,
      color: cBlack,
    });
  }

  return await pdfDoc.save();
}

async function main() {
  console.log("Generating SQL Interview Questions & Answers PDF...");
  const bytes = await generatePdf();

  const rootDir = path.resolve(process.cwd(), "protected_notes");
  const subDir = path.resolve(rootDir, "SQL_Interview_Questions");
  if (!fs.existsSync(subDir)) {
    fs.mkdirSync(subDir, { recursive: true });
  }

  const outFlat = path.resolve(rootDir, "SQL_Interview_Questions.pdf");
  const outSub = path.resolve(subDir, "SQL_Interview_Questions.pdf");
  fs.writeFileSync(outFlat, bytes);
  fs.writeFileSync(outSub, bytes);

  console.log(`✓ Saved locally to: ${outFlat} (${(bytes.length / 1024).toFixed(1)} KB)`);
  console.log(`✓ Saved locally to: ${outSub}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
