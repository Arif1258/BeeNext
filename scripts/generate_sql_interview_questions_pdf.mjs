import fs from "fs";
import path from "path";
import { PDFDocument } from "pdf-lib";
import {
  PAGE_W,
  PAGE_H,
  MARGIN_X,
  CONTENT_W,
  COL_GAP,
  COL_W,
  TOP_Y,
  MIN_Y,
  COLORS,
  sanitizeWinAnsi,
  wrapText,
  wrapCodeLine,
  embedStandardFonts,
  createWhite16x9Page,
  stampHeadersAndFooters16x9,
} from "./lib/beenextPdf16x9.mjs";

const cRed = COLORS.red;
const cBlack = COLORS.black;
const cWhite = COLORS.white;
const cLightGrey = COLORS.lightGrey;
const cZebraGrey = COLORS.zebraGrey;
const cBorderGrey = COLORS.borderGrey;
const cCodeBg = COLORS.codeBg;
const cMuted = COLORS.muted;

function measurePart(part, fonts, maxW = COL_W) {
  const { fontRegular, fontBold, fontCode } = fonts;
  if (part.type === "text") {
    const lines = wrapText(part.text, fontRegular, 8.7, maxW - 4);
    return { height: lines.length * 11.4 + 4, lines };
  }
  if (part.type === "subheading") {
    const lines = wrapText(part.text, fontBold, 9.0, maxW - 4);
    return { height: lines.length * 12.0 + 3, lines };
  }
  if (part.type === "bullets") {
    let h = 2;
    const itemLines = [];
    for (const item of part.items) {
      const lines = wrapText(item, fontRegular, 8.5, maxW - 18);
      itemLines.push(lines);
      h += lines.length * 11.2 + 2.5;
    }
    return { height: h + 2, itemLines };
  }
  if (part.type === "sql") {
    const wrappedCode = [];
    for (const rawLine of part.code.split("\n")) {
      const wl = wrapCodeLine(rawLine, fontCode, 7.6, maxW - 16);
      wrappedCode.push(...wl);
    }
    const titleH = part.title ? 14 : 0;
    const boxH = titleH + wrappedCode.length * 9.9 + 10;
    return { height: boxH + 6, boxH, codeLines: wrappedCode };
  }
  if (part.type === "table") {
    const numCols = part.headers.length;
    const rawWidths =
      part.colWidths || Array.from({ length: numCols }, () => maxW / numCols);
    const totalRaw = rawWidths.reduce((a, b) => a + b, 0) || maxW;
    const colWidths = rawWidths.map((w) => (w / totalRaw) * maxW);
    const padX = 5;
    const headerWrapped = part.headers.map((h, i) =>
      wrapText(String(h), fontBold, 7.7, colWidths[i] - padX * 2)
    );
    const headerMaxLines = Math.max(...headerWrapped.map((l) => l.length));
    const headerH = headerMaxLines * 10.2 + 7;

    const rowsWrapped = part.rows.map((row) =>
      row.map((cell, i) =>
        wrapText(String(cell), fontRegular, 7.6, colWidths[i] - padX * 2)
      )
    );
    const rowHeights = rowsWrapped.map(
      (r) => Math.max(...r.map((l) => l.length)) * 9.8 + 6
    );
    const totalTableH = headerH + rowHeights.reduce((a, b) => a + b, 0);
    return {
      height: totalTableH + 6,
      totalTableH,
      colWidths,
      headerWrapped,
      headerH,
      rowsWrapped,
      rowHeights,
    };
  }
  if (part.type === "joinBlock") {
    // Left side: diagram (144w x 82h); Right side: definition + query
    const sqlLines = [];
    for (const rawLine of part.code.split("\n")) {
      const wl = wrapCodeLine(rawLine, fontCode, 7.2, maxW - 168);
      sqlLines.push(...wl);
    }
    const defLines = wrapText(part.definition, fontRegular, 8.2, maxW - 160);
    const rightTextH = defLines.length * 10.6 + 6 + sqlLines.length * 9.4 + 12;
    const topSectionH = Math.max(86, rightTextH);

    // Output table below
    const numCols = part.headers.length;
    const rawWidths =
      part.colWidths || Array.from({ length: numCols }, () => maxW / numCols);
    const totalRaw = rawWidths.reduce((a, b) => a + b, 0) || maxW;
    const tblW = maxW - 12;
    const colWidths = rawWidths.map((w) => (w / totalRaw) * tblW);
    const headerH = 16;
    const rowH = 14;
    const tableH = headerH + part.rows.length * rowH;
    const totalH = 20 + topSectionH + 6 + tableH + 10;
    return {
      height: totalH + 8,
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
  const boxW = 142;
  const boxH = 82;
  page.drawRectangle({
    x,
    y: yTop - boxH,
    width: boxW,
    height: boxH,
    color: cWhite,
    borderColor: cBorderGrey,
    borderWidth: 0.75,
  });

  // Offset by (-5, -3) relative to 152x88 design so SVG fits symmetrically inside 142x82
  const svgOriginX = x - 5;
  const svgOriginY = yTop + 3;

  const leftCrescentPath =
    "M 76 23.215 A 24 24 0 1 0 76 64.785 A 24 24 0 0 1 76 23.215 Z";
  const lensPath =
    "M 76 23.215 A 24 24 0 0 0 76 64.785 A 24 24 0 0 0 76 23.215 Z";
  const rightCrescentPath =
    "M 76 23.215 A 24 24 0 1 1 76 64.785 A 24 24 0 0 0 76 23.215 Z";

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

  page.drawCircle({
    x: svgOriginX + 64,
    y: svgOriginY - 44,
    size: 24,
    borderColor: cBlack,
    borderWidth: 1.1,
  });
  page.drawCircle({
    x: svgOriginX + 88,
    y: svgOriginY - 44,
    size: 24,
    borderColor: cBlack,
    borderWidth: 1.1,
  });

  page.drawText("employees (E)", {
    x: x + 6,
    y: yTop - 12,
    size: 7.0,
    font: fonts.fontBold,
    color: cBlack,
  });
  page.drawText("departments (D)", {
    x: x + 78,
    y: yTop - 12,
    size: 7.0,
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
  const lw = fonts.fontRegular.widthOfTextAtSize(legend, 6.8);
  page.drawText(legend, {
    x: x + (boxW - lw) / 2,
    y: yTop - boxH + 5,
    size: 6.8,
    font: fonts.fontRegular,
    color: cMuted,
  });
}

function drawPart(page, colX, y, part, measured, fonts, maxW = COL_W) {
  const { fontRegular, fontBold, fontCode } = fonts;

  if (part.type === "text") {
    for (const line of measured.lines) {
      if (line !== "") {
        page.drawText(sanitizeWinAnsi(line), {
          x: colX + 2,
          y: y - 8.5,
          size: 8.7,
          font: fontRegular,
          color: cBlack,
        });
      }
      y -= 11.4;
    }
    return y - 4;
  }

  if (part.type === "subheading") {
    for (const line of measured.lines) {
      page.drawText(sanitizeWinAnsi(line), {
        x: colX + 2,
        y: y - 9,
        size: 9.0,
        font: fontBold,
        color: cBlack,
      });
      y -= 12.0;
    }
    return y - 3;
  }

  if (part.type === "bullets") {
    y -= 2;
    for (const lines of measured.itemLines) {
      page.drawCircle({
        x: colX + 7,
        y: y - 5.5,
        size: 1.7,
        color: cRed,
      });
      for (const line of lines) {
        page.drawText(sanitizeWinAnsi(line), {
          x: colX + 15,
          y: y - 8.5,
          size: 8.5,
          font: fontRegular,
          color: cBlack,
        });
        y -= 11.2;
      }
      y -= 2.5;
    }
    return y - 2;
  }

  if (part.type === "sql") {
    const boxH = measured.boxH;
    page.drawRectangle({
      x: colX,
      y: y - boxH,
      width: maxW,
      height: boxH,
      color: cCodeBg,
      borderColor: cBorderGrey,
      borderWidth: 0.7,
    });
    page.drawRectangle({
      x: colX,
      y: y - boxH,
      width: 2.5,
      height: boxH,
      color: cRed,
    });

    let cy = y - 11.5;
    if (part.title) {
      page.drawText(sanitizeWinAnsi(part.title), {
        x: colX + 8,
        y: cy,
        size: 7.7,
        font: fontBold,
        color: cBlack,
      });
      page.drawLine({
        start: { x: colX + 8, y: cy - 3.5 },
        end: { x: colX + maxW - 6, y: cy - 3.5 },
        thickness: 0.45,
        color: cBorderGrey,
      });
      cy -= 13.5;
    }

    for (const cline of measured.codeLines) {
      page.drawText(sanitizeWinAnsi(cline), {
        x: colX + 8,
        y: cy,
        size: 7.6,
        font: fontCode,
        color: cBlack,
      });
      cy -= 9.9;
    }
    return y - boxH - 6;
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
    const padX = 5;

    page.drawRectangle({
      x: colX,
      y: y - totalTableH,
      width: maxW,
      height: totalTableH,
      color: cWhite,
      borderColor: cBorderGrey,
      borderWidth: 0.8,
    });
    page.drawRectangle({
      x: colX,
      y: y - headerH,
      width: maxW,
      height: headerH,
      color: cZebraGrey,
      borderColor: cBorderGrey,
      borderWidth: 0.8,
    });

    let vx = colX;
    for (let c = 0; c < colWidths.length - 1; c++) {
      vx += colWidths[c];
      page.drawLine({
        start: { x: vx, y },
        end: { x: vx, y: y - totalTableH },
        thickness: 0.45,
        color: cBorderGrey,
      });
    }

    let cx = colX;
    for (let c = 0; c < headerWrapped.length; c++) {
      let hy = y - 10.5;
      for (const hline of headerWrapped[c]) {
        page.drawText(sanitizeWinAnsi(hline), {
          x: cx + padX,
          y: hy,
          size: 7.7,
          font: fontBold,
          color: cBlack,
        });
        hy -= 10.2;
      }
      cx += colWidths[c];
    }

    let ry = y - headerH;
    for (let r = 0; r < rowsWrapped.length; r++) {
      const rh = rowHeights[r];
      if (r % 2 === 1) {
        page.drawRectangle({
          x: colX + 0.5,
          y: ry - rh + 0.5,
          width: maxW - 1,
          height: rh - 0.5,
          color: cLightGrey,
        });
      }
      if (r < rowsWrapped.length - 1) {
        page.drawLine({
          start: { x: colX, y: ry - rh },
          end: { x: colX + maxW, y: ry - rh },
          thickness: 0.45,
          color: cBorderGrey,
        });
      }
      let rcx = colX;
      for (let c = 0; c < rowsWrapped[r].length; c++) {
        let cellY = ry - 10.2;
        for (const line of rowsWrapped[r][c]) {
          page.drawText(sanitizeWinAnsi(line), {
            x: rcx + padX,
            y: cellY,
            size: 7.6,
            font: fontRegular,
            color: cBlack,
          });
          cellY -= 9.8;
        }
        rcx += colWidths[c];
      }
      ry -= rh;
    }

    return y - totalTableH - 6;
  }

  if (part.type === "joinBlock") {
    const { totalH, topSectionH, defLines, sqlLines, colWidths, headerH, rowH, tableH } =
      measured;

    page.drawRectangle({
      x: colX,
      y: y - totalH,
      width: maxW,
      height: totalH,
      color: cWhite,
      borderColor: cBorderGrey,
      borderWidth: 0.8,
    });
    page.drawRectangle({
      x: colX,
      y: y - 18,
      width: maxW,
      height: 18,
      color: cLightGrey,
      borderColor: cBorderGrey,
      borderWidth: 0.8,
    });
    page.drawText(sanitizeWinAnsi(part.title), {
      x: colX + 8,
      y: y - 12.5,
      size: 9.0,
      font: fontBold,
      color: cRed,
    });

    const bodyTopY = y - 23;
    drawVennDiagram(page, fonts, colX + 6, bodyTopY, part.joinType);

    const rx = colX + 154;
    let ry = bodyTopY - 7;
    for (const dline of defLines) {
      page.drawText(sanitizeWinAnsi(dline), {
        x: rx,
        y: ry,
        size: 8.2,
        font: fontRegular,
        color: cBlack,
      });
      ry -= 10.6;
    }
    ry -= 2;
    const sqlBoxH = sqlLines.length * 9.4 + 9;
    page.drawRectangle({
      x: rx,
      y: ry - sqlBoxH + 7,
      width: maxW - 160,
      height: sqlBoxH,
      color: cCodeBg,
      borderColor: cBorderGrey,
      borderWidth: 0.6,
    });
    page.drawRectangle({
      x: rx,
      y: ry - sqlBoxH + 7,
      width: 2.0,
      height: sqlBoxH,
      color: cRed,
    });
    let sy = ry - 3;
    for (const sline of sqlLines) {
      page.drawText(sanitizeWinAnsi(sline), {
        x: rx + 6,
        y: sy,
        size: 7.2,
        font: fontCode,
        color: cBlack,
      });
      sy -= 9.4;
    }

    const tableTopY = bodyTopY - topSectionH - 3;
    const tblX = colX + 6;
    const tblW = maxW - 12;

    page.drawRectangle({
      x: tblX,
      y: tableTopY - tableH,
      width: tblW,
      height: tableH,
      color: cWhite,
      borderColor: cBorderGrey,
      borderWidth: 0.65,
    });
    page.drawRectangle({
      x: tblX,
      y: tableTopY - headerH,
      width: tblW,
      height: headerH,
      color: cZebraGrey,
      borderColor: cBorderGrey,
      borderWidth: 0.65,
    });

    let vx = tblX;
    for (let c = 0; c < colWidths.length - 1; c++) {
      vx += colWidths[c];
      page.drawLine({
        start: { x: vx, y: tableTopY },
        end: { x: vx, y: tableTopY - tableH },
        thickness: 0.45,
        color: cBorderGrey,
      });
    }

    let hx = tblX;
    for (let c = 0; c < part.headers.length; c++) {
      page.drawText(sanitizeWinAnsi(part.headers[c]), {
        x: hx + 5,
        y: tableTopY - 11,
        size: 7.5,
        font: fontBold,
        color: cBlack,
      });
      hx += colWidths[c];
    }

    let trY = tableTopY - headerH;
    for (let r = 0; r < part.rows.length; r++) {
      if (r < part.rows.length - 1) {
        page.drawLine({
          start: { x: tblX, y: trY - rowH },
          end: { x: tblX + tblW, y: trY - rowH },
          thickness: 0.45,
          color: cBorderGrey,
        });
      }
      let cx = tblX;
      for (let c = 0; c < part.rows[r].length; c++) {
        page.drawText(sanitizeWinAnsi(String(part.rows[r][c])), {
          x: cx + 5,
          y: trY - 10,
          size: 7.4,
          font: fontRegular,
          color: cBlack,
        });
        cx += colWidths[c];
      }
      trY -= rowH;
    }

    return y - totalH - 8;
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
  const fonts = await embedStandardFonts(pdfDoc);
  const { fontRegular, fontBold } = fonts;

  const pages = [];
  const createPage = () => createWhite16x9Page(pdfDoc, pages);

  const RIGHT_COL_X = MARGIN_X + COL_W + COL_GAP;
  const DIVIDER_X = MARGIN_X + COL_W + COL_GAP / 2;

  function drawColDivider(pg) {
    pg.drawLine({
      start: { x: DIVIDER_X, y: TOP_Y + 4 },
      end: { x: DIVIDER_X, y: MIN_Y + 4 },
      thickness: 0.55,
      color: cBorderGrey,
    });
  }

  // Reserve Page 1 for Cover
  const coverPage = createPage();

  // ==========================================
  // PAGE 2: REFERENCE SCHEMAS & SAMPLE DATA (2-COL)
  // ==========================================
  {
    const page = createPage();
    drawColDivider(page);
    let yLeft = TOP_Y;

    page.drawText("Reference Database Schemas & Sample Data", {
      x: MARGIN_X,
      y: yLeft - 4,
      size: 13.5,
      font: fontBold,
      color: cRed,
    });
    page.drawLine({
      start: { x: MARGIN_X, y: yLeft - 12 },
      end: { x: MARGIN_X + COL_W, y: yLeft - 12 },
      thickness: 1.1,
      color: cRed,
    });
    yLeft -= 22;

    const schemaIntro = {
      type: "text",
      text: "All queries and example outputs throughout this guide use the consistent PostgreSQL-compatible schemas below so every edge case (duplicate salaries, NULL emails, unassigned departments, self-joins, and multi-order customers) is directly verifiable.",
    };
    yLeft = drawPart(page, MARGIN_X, yLeft, schemaIntro, measurePart(schemaIntro, fonts, COL_W), fonts, COL_W);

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
    drawPart(page, MARGIN_X, yLeft, ddlBlock, measurePart(ddlBlock, fonts, COL_W), fonts, COL_W);

    // Right Column: Sample Tables
    let yRight = TOP_Y;
    page.drawText("Verified Sample Tables", {
      x: RIGHT_COL_X,
      y: yRight - 4,
      size: 13.5,
      font: fontBold,
      color: cBlack,
    });
    page.drawLine({
      start: { x: RIGHT_COL_X, y: yRight - 12 },
      end: { x: PAGE_W - MARGIN_X, y: yRight - 12 },
      thickness: 1.0,
      color: cBorderGrey,
    });
    yRight -= 22;

    const empHead = { type: "subheading", text: "Sample employees Table (8 rows)" };
    yRight = drawPart(page, RIGHT_COL_X, yRight, empHead, measurePart(empHead, fonts, COL_W), fonts, COL_W);

    const empTable = {
      type: "table",
      headers: ["emp_id", "emp_name", "email", "dept_id", "manager_id", "salary"],
      colWidths: [44, 62, 118, 48, 62, 64],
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
    yRight = drawPart(page, RIGHT_COL_X, yRight, empTable, measurePart(empTable, fonts, COL_W), fonts, COL_W);

    const deptHead = { type: "subheading", text: "Sample departments, customers & orders Summary" };
    yRight = drawPart(page, RIGHT_COL_X, yRight, deptHead, measurePart(deptHead, fonts, COL_W), fonts, COL_W);

    const deptCustTable = {
      type: "table",
      headers: ["departments (4 rows)", "customers (4 rows)", "orders (6 rows)"],
      colWidths: [115, 130, 175],
      rows: [
        ["(10, 'Engineering')", "(1, 'Ananya', 'Bengaluru')", "(101, cust 1, 2026-01-10, 2500.00)"],
        ["(20, 'Product')", "(2, 'Bharat', 'Mumbai')", "(102, cust 1, 2026-01-18, 1800.00)"],
        ["(30, 'Analytics')", "(3, 'Charu', 'Delhi')", "(103, cust 2, 2026-01-20, 3200.00)"],
        ["(40, 'Operations')", "(4, 'Dev', 'Hyderabad')", "(104..106, cust 3, Jan 22-28, 3 orders)"],
      ],
    };
    yRight = drawPart(page, RIGHT_COL_X, yRight, deptCustTable, measurePart(deptCustTable, fonts, COL_W), fonts, COL_W);
  }

  // ==========================================
  // CONTENT PAGES: QUESTIONS 1 TO 20 (2-COLUMN FLOW)
  // ==========================================
  const questionStartPage = {};
  let page = createPage();
  drawColDivider(page);
  let col = 0;
  let y = TOP_Y;

  function colX() {
    return col === 0 ? MARGIN_X : RIGHT_COL_X;
  }

  function advanceColumn() {
    if (col === 0) {
      col = 1;
      y = TOP_Y;
    } else {
      page = createPage();
      drawColDivider(page);
      col = 0;
      y = TOP_Y;
    }
  }

  for (const q of QUESTIONS) {
    const headingLines = wrapText(q.heading, fontBold, 10.0, COL_W - 2);
    const headingH = headingLines.length * 12.8 + 8;
    const measuredParts = q.parts.map((p) => measurePart(p, fonts, COL_W));
    const totalQHeight =
      headingH + measuredParts.reduce((sum, m) => sum + m.height, 0) + 10;

    // Keep compact single-question blocks together in one column; for tall blocks, ensure heading + first part stay together
    const maxColH = TOP_Y - MIN_Y;
    if (q.num !== 19 && totalQHeight <= maxColH) {
      if (y - totalQHeight < MIN_Y && y < TOP_Y) {
        advanceColumn();
      }
    } else {
      const firstH = headingH + (measuredParts[0]?.height || 0);
      if (y - firstH < MIN_Y && y < TOP_Y) {
        advanceColumn();
      }
    }

    questionStartPage[q.num] = pages.length;

    const x = colX();
    for (const hline of headingLines) {
      page.drawText(sanitizeWinAnsi(hline), {
        x,
        y: y - 9.5,
        size: 10.0,
        font: fontBold,
        color: cRed,
      });
      y -= 12.8;
    }
    page.drawLine({
      start: { x, y: y - 1 },
      end: { x: x + COL_W, y: y - 1 },
      thickness: 0.75,
      color: cRed,
    });
    y -= 9;

    for (let idx = 0; idx < q.parts.length; idx++) {
      const m = measuredParts[idx];
      if (y - m.height < MIN_Y && y < TOP_Y) {
        advanceColumn();
      }
      y = drawPart(page, colX(), y, q.parts[idx], m, fonts, COL_W);
    }

    y -= 10;
  }

  // ==========================================
  // RENDER PAGE 1: 16:9 COVER PAGE WITH EXACT TOC
  // ==========================================
  {
    const totalPages = pages.length;
    const rightPanelX = 416;
    const rightPanelW = PAGE_W - MARGIN_X - rightPanelX;

    // Outer frame + Top red bar
    coverPage.drawRectangle({
      x: 16,
      y: 16,
      width: PAGE_W - 32,
      height: PAGE_H - 32,
      color: cWhite,
      borderColor: cBorderGrey,
      borderWidth: 0.9,
    });
    coverPage.drawRectangle({
      x: 16,
      y: PAGE_H - 20,
      width: PAGE_W - 32,
      height: 4,
      color: cRed,
    });

    // Left Brand & Title Hero
    coverPage.drawText("BEE", { x: 42, y: PAGE_H - 60, size: 23, font: fontBold, color: cBlack });
    coverPage.drawText("NEXT", { x: 90, y: PAGE_H - 60, size: 23, font: fontBold, color: cRed });
    coverPage.drawLine({
      start: { x: 42, y: PAGE_H - 72 },
      end: { x: 382, y: PAGE_H - 72 },
      thickness: 0.75,
      color: cBorderGrey,
    });

    const pill = "POSTGRESQL COMPATIBLE  |  20 QUERIES";
    const pillW = fontBold.widthOfTextAtSize(pill, 7.6) + 18;
    coverPage.drawRectangle({
      x: 42,
      y: PAGE_H - 106,
      width: pillW,
      height: 18,
      color: cLightGrey,
      borderColor: cBorderGrey,
      borderWidth: 0.75,
    });
    coverPage.drawText(pill, {
      x: 51,
      y: PAGE_H - 100,
      size: 7.6,
      font: fontBold,
      color: cRed,
    });

    coverPage.drawText("SQL Interview", {
      x: 42,
      y: PAGE_H - 148,
      size: 27,
      font: fontBold,
      color: cBlack,
    });
    coverPage.drawText("Questions & Answers", {
      x: 42,
      y: PAGE_H - 178,
      size: 22,
      font: fontBold,
      color: cRed,
    });
    const subLines = wrapText(
      "Verified Queries, Window Functions, Joins, Permissions & Execution Semantics",
      fontRegular,
      9.8,
      340
    );
    let subY = PAGE_H - 204;
    for (const sl of subLines) {
      coverPage.drawText(sl, { x: 42, y: subY, size: 9.8, font: fontRegular, color: cMuted });
      subY -= 14;
    }

    coverPage.drawRectangle({ x: 42, y: subY - 8, width: 56, height: 3, color: cRed });

    // Prep Notes Card on bottom-left
    coverPage.drawRectangle({
      x: 42,
      y: 66,
      width: 340,
      height: 68,
      color: cLightGrey,
      borderColor: cBorderGrey,
      borderWidth: 0.75,
    });
    coverPage.drawRectangle({ x: 42, y: 66, width: 3, height: 68, color: cRed });
    coverPage.drawText("INTERVIEW PREPARATION NOTES", {
      x: 52,
      y: 118,
      size: 8.0,
      font: fontBold,
      color: cRed,
    });
    const noteLines = wrapText(
      "Every SQL solution uses standard PostgreSQL syntax, handles NULL and duplicate edge cases explicitly, and follows the shared schemas on Page 2.",
      fontRegular,
      8.0,
      320
    );
    let ny = 104;
    for (const nl of noteLines) {
      coverPage.drawText(nl, { x: 52, y: ny, size: 8.0, font: fontRegular, color: cBlack });
      ny -= 11;
    }

    // Center divider
    coverPage.drawLine({
      start: { x: 398, y: 46 },
      end: { x: 398, y: PAGE_H - 42 },
      thickness: 0.85,
      color: cBorderGrey,
    });

    // Right TOC Container
    const tocTop = PAGE_H - 52;
    const tocH = 428;
    coverPage.drawRectangle({
      x: rightPanelX,
      y: tocTop - tocH,
      width: rightPanelW,
      height: tocH,
      color: cLightGrey,
      borderColor: cBorderGrey,
      borderWidth: 0.85,
    });
    coverPage.drawText("QUESTIONS INDEX (1 - 20)", {
      x: rightPanelX + 14,
      y: tocTop - 22,
      size: 9.2,
      font: fontBold,
      color: cBlack,
    });
    const metaRight = `SCHEMA: p.2  |  ${totalPages} PAGES`;
    const mrw = fontBold.widthOfTextAtSize(metaRight, 7.6);
    coverPage.drawText(metaRight, {
      x: rightPanelX + rightPanelW - 14 - mrw,
      y: tocTop - 21,
      size: 7.6,
      font: fontBold,
      color: cRed,
    });
    coverPage.drawLine({
      start: { x: rightPanelX + 14, y: tocTop - 30 },
      end: { x: rightPanelX + rightPanelW - 14, y: tocTop - 30 },
      thickness: 0.65,
      color: cBorderGrey,
    });

    const subColGap = 10;
    const subColW = (rightPanelW - 28 - subColGap) / 2;
    let ty = tocTop - 48;
    for (let i = 0; i < 10; i++) {
      const pair = [
        { q: QUESTIONS[i], sx: rightPanelX + 14 },
        { q: QUESTIONS[i + 10], sx: rightPanelX + 14 + subColW + subColGap },
      ];
      for (const { q, sx } of pair) {
        coverPage.drawRectangle({
          x: sx,
          y: ty - 14,
          width: subColW,
          height: 29,
          color: cWhite,
          borderColor: cBorderGrey,
          borderWidth: 0.5,
        });
        coverPage.drawText(String(q.num).padStart(2, "0") + ".", {
          x: sx + 6,
          y: ty - 3,
          size: 7.8,
          font: fontBold,
          color: cRed,
        });
        let label = sanitizeWinAnsi(q.tocTitle);
        while (fontRegular.widthOfTextAtSize(label, 7.2) > subColW - 44 && label.length > 8) {
          label = label.slice(0, -4) + "...";
        }
        coverPage.drawText(label, {
          x: sx + 22,
          y: ty - 3,
          size: 7.2,
          font: fontRegular,
          color: cBlack,
        });
        const pgLabel = `p.${questionStartPage[q.num]}`;
        const pw = fontBold.widthOfTextAtSize(pgLabel, 7.2);
        coverPage.drawText(pgLabel, {
          x: sx + subColW - 5 - pw,
          y: ty - 3,
          size: 7.2,
          font: fontBold,
          color: cMuted,
        });
      }
      ty -= 36;
    }
  }

  stampHeadersAndFooters16x9(pages, fonts, {
    headerRight: "SQL INTERVIEW QUESTIONS & ANSWERS",
    footerLeft: "BEENEXT  |  Technical Interview Series",
    skipCoverHeader: true,
  });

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
