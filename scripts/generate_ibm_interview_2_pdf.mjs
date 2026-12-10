import fs from "fs";
import path from "path";
import { PDFDocument } from "pdf-lib";
import {
  COLORS,
  embedStandardFonts,
  createWhite16x9Page,
  draw16x9CoverPage,
  stampHeadersAndFooters16x9,
  TwoColFlow16x9,
} from "./lib/beenextPdf16x9.mjs";

const EXP2 = {
  title: "IBM Interview Experience 2 | Associate System Engineer | 2027 Campus Recruitment",
  subtitle: "IBM Consulting  |  On-Campus Drive  |  November 2026",
  pdfFile: "IBM_Associate_System_Engineer_Experience_2.pdf",
  overviewRows: [
    { label: "Company", value: "IBM Consulting" },
    { label: "Role", value: "Associate System Engineer (ASE)" },
    { label: "Batch & Recruitment Type", value: "2027 Batch  |  On-Campus  |  November 2026" },
    { label: "Round 1 (4 Nov 2026)", value: "Online Coding Assessment (HackerRank) - 2 DSA problems" },
    { label: "Round 2 (24 Nov 2026)", value: "On-Campus Coding Assessment (HackerRank) - 1 DSA + 1 Dev Debugging task" },
    { label: "Round 3 (24 Nov 2026)", value: "Behavioural Assessment (Knockri) - Situational & workplace prompts" },
    { label: "Round 4 (24 Nov 2026)", value: "English Communication Assessment (SHL) - Listening & speaking" },
    { label: "Round 5 (25 Nov 2026)", value: "Technical Interview (One-to-One) - Resume & project deep dive" },
    { label: "Final Result (27 Nov 2026)", value: "Reportedly received Letter of Intent (LOI) from IBM Talent Acquisition" },
  ],
  coverRounds: [
    "Round 1: Online Coding Assessment (4 Nov 2026 - HackerRank)",
    "Round 2: On-Campus Coding Assessment (24 Nov 2026 - HackerRank)",
    "Round 3: Behavioural Assessment (24 Nov 2026 - Knockri)",
    "Round 4: English Communication Assessment (24 Nov 2026 - SHL)",
    "Round 5: Technical Interview (25 Nov 2026 - One-to-One)",
    "Final Selection Result (27 Nov 2026 - Letter of Intent)",
  ],
  sections: [
    {
      heading: "Round 1: Online Coding Assessment",
      meta: "Date: 4 November 2026   |   Platform: HackerRank",
      intro: "The first assessment consisted of two DSA coding problems.",
      blocks: [
        {
          label: "Q1.",
          title: "Question 1: Sliding Window",
          lines: [
            "The candidate received a sliding window problem involving additional edge cases. The exact problem statement was not disclosed.",
          ],
        },
        {
          label: "Q2.",
          title: "Question 2: Next Permutation of a String",
          lines: [
            "Problem Statement: Given a string, find its next lexicographically greater permutation.",
            "[Illustrative Example 1]  Input: s = \"abc\"   ->   Output: \"acb\"",
            "[Illustrative Example 2]  Input: s = \"abdc\"   ->   Output: \"acbd\"",
            "[Illustrative Example 3]  Input: s = \"aab\"   ->   Output: \"aba\"",
            "Reported Outcome: Passed all 30 test cases and qualified for the next round.",
          ],
        },
      ],
    },
    {
      heading: "Round 2: On-Campus Coding Assessment",
      meta: "Date: 24 November 2026   |   Platform: HackerRank",
      intro: "The assessment consisted of one DSA problem and one development task.",
      blocks: [
        {
          label: "Q3.",
          title: "Question 1: Two Sum",
          lines: [
            "Problem Statement: Given an integer array nums and an integer target, return the indices of two elements whose sum equals the target.",
            "[Illustrative Example 1]  Input: nums = [2,7,11,15], target = 9   ->   Output: [0,1]",
            "[Illustrative Example 2]  Input: nums = [3,2,4], target = 6   ->   Output: [1,2]",
            "Additional Scope: The assessment reportedly included an additional edge case that was not disclosed.",
            "Reported Result: 6 out of 10 test cases passed.",
          ],
        },
        {
          label: "Q4.",
          title: "Question 2: Web Development and Debugging",
          lines: [
            "The candidate was provided with an existing e-commerce application containing a relatively large codebase.",
            "Task: Understand the existing application, identify incorrect logic, and modify approximately four to five lines of code across two files.",
            "Reported Result: All 4 test cases passed. The candidate qualified for the next round.",
          ],
        },
      ],
    },
    {
      heading: "Round 3: Behavioural Assessment",
      meta: "Date: 24 November 2026   |   Platform: Knockri",
      intro: "This round consisted of situational and behavioural questions focusing on the following areas (exact questions were not disclosed):",
      blocks: [
        {
          label: "1.",
          lines: ["Workplace decision-making."],
        },
        {
          label: "2.",
          lines: ["Problem-solving ability."],
        },
        {
          label: "3.",
          lines: ["Professional behaviour."],
        },
        {
          label: "4.",
          lines: ["Handling challenging situations."],
        },
        {
          label: "5.",
          lines: ["Communication skills."],
        },
      ],
    },
    {
      heading: "Round 4: English Communication Assessment",
      meta: "Date: 24 November 2026   |   Platform: SHL",
      intro: "",
      blocks: [
        {
          label: "Summary:",
          lines: [
            "The assessment focused primarily on English listening and speaking abilities. Candidates were evaluated on their ability to understand spoken English and communicate effectively.",
          ],
        },
      ],
    },
    {
      heading: "Round 5: Technical Interview",
      meta: "Date: 25 November 2026   |   Mode: One-to-One Interview",
      intro: "The interview was primarily resume-based. Reported interview topics:",
      blocks: [
        { label: "1.", lines: ["Self-introduction and educational background."] },
        { label: "2.", lines: ["Explanation of projects mentioned on the resume."] },
        { label: "3.", lines: ["Complete project architecture."] },
        { label: "4.", lines: ["Technical decisions made during project development."] },
        { label: "5.", lines: ["Reasoning behind technical implementation choices."] },
        { label: "6.", lines: ["Generative AI fundamentals."] },
        { label: "7.", lines: ["Situational questions."] },
        { label: "8.", lines: ["Previous interview experiences."] },
      ],
      outro: "The interviewer focused on understanding the candidate's projects and the reasoning behind their technical decisions.",
    },
    {
      heading: "Final Selection Result",
      meta: "Outcome Date: 27 November 2026",
      intro: "",
      blocks: [
        {
          label: "LOI:",
          lines: [
            "On 27 November 2026, the candidate reportedly received a Letter of Intent (LOI) from IBM Talent Acquisition.",
          ],
        },
      ],
    },
  ],
};

function wrapText(text, font, fontSize, maxWidth) {
  const paragraphs = String(text).replace(/\r\n/g, "\n").split("\n");
  const allLines = [];
  for (const para of paragraphs) {
    if (para === "") {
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
        if (currentLine) {
          allLines.push(currentLine);
          currentLine = "";
        }
        if (font.widthOfTextAtSize(word, fontSize) <= maxWidth) {
          currentLine = word;
        } else {
          let chunk = "";
          for (let i = 0; i < word.length; i++) {
            const ch = word[i];
            if (font.widthOfTextAtSize(chunk + ch, fontSize) <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) allLines.push(chunk);
              chunk = ch;
            }
          }
          currentLine = chunk;
        }
      }
    }
    if (currentLine) allLines.push(currentLine);
  }
  return allLines;
}

async function generatePdf(exp) {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(exp.title);
  pdfDoc.setAuthor("BeeNext");
  const fonts = await embedStandardFonts(pdfDoc);
  const pages = [];

  // PAGE 1: 16:9 TWO-COLUMN HERO COVER
  const cover = createWhite16x9Page(pdfDoc, pages);
  draw16x9CoverPage(cover, fonts, {
    categoryLabel: "COMPANY PREPARATION SERIES • IBM",
    title: exp.title,
    subtitle: exp.subtitle,
    summaryBoxTitle: "VERIFICATION & ILLUSTRATIVE EXAMPLE NOTE",
    summaryBoxText:
      "This is a candidate-reported interview experience. The coding examples are illustrative, and the reported details should be verified against the original candidate account before publication.",
    tocHeading: "COVERED ROUNDS & SELECTION STAGES",
    tocItems: exp.coverRounds.map((cr, idx) => ({
      num: String(idx + 1).padStart(2, "0"),
      title: cr,
    })),
    footerLeft: "BEENEXT • IBM Placement Preparation",
  });

  // PAGE 2+: 2-COLUMN ROUND-BY-ROUND CONTENT
  const flow = new TwoColFlow16x9(pdfDoc, pages, fonts);
  flow.drawSectionBanner("Recruitment Process Overview", exp.subtitle);
  for (const row of exp.overviewRows) {
    flow.drawBullet(`${row.label}: ${row.value}`, { size: 9.0, gapAfter: 4 });
  }
  flow.y -= 6;

  for (const sec of exp.sections) {
    flow.drawSubheading(sec.heading);
    if (sec.meta) {
      flow.drawParagraph(sec.meta, { bold: true, size: 8.6, color: COLORS.muted, gapAfter: 3 });
    }
    if (sec.intro) {
      flow.drawParagraph(sec.intro, { size: 9.1, gapAfter: 4 });
    }
    for (const blk of sec.blocks) {
      if (blk.title) {
        flow.drawParagraph(`${blk.label} ${blk.title}`, { bold: true, size: 9.4, color: COLORS.red, gapAfter: 3 });
      }
      for (let li = 0; li < blk.lines.length; li++) {
        const text = !blk.title && li === 0 ? `${blk.label} ${blk.lines[li]}` : blk.lines[li];
        flow.drawBullet(text, { size: 9.0, gapAfter: 3 });
      }
      flow.y -= 3;
    }
    if (sec.outro) {
      flow.drawParagraph(sec.outro, { size: 9.0, color: COLORS.darkText, gapAfter: 4 });
    }
    flow.y -= 5;
  }

  flow.drawSubheading("Candidate Report Verification Notice");
  flow.drawParagraph(
    "This is a candidate-reported interview experience. The coding examples are illustrative, and the reported details should be verified against the original candidate account before publication.",
    { size: 8.6, color: COLORS.muted, gapAfter: 0 }
  );

  stampHeadersAndFooters16x9(pages, fonts, {
    headerRight: "IBM • ASSOCIATE SYSTEM ENGINEER • EXPERIENCE 2",
    footerLeft: "BEENEXT • IBM Placement Preparation",
  });

  return { bytes: await pdfDoc.save(), totalPages: pages.length };
}

async function main() {
  const rootDir = path.resolve(process.cwd(), "protected_notes");
  const ibmDir = path.resolve(rootDir, "ibm");
  fs.mkdirSync(ibmDir, { recursive: true });

  const { bytes, totalPages } = await generatePdf(EXP2);
  const outSub = path.resolve(ibmDir, EXP2.pdfFile);
  const outFlat = path.resolve(rootDir, EXP2.pdfFile);
  fs.writeFileSync(outSub, bytes);
  fs.writeFileSync(outFlat, bytes);

  console.log(
    `[OK] ${EXP2.title} | Pages: ${totalPages} | Size: ${bytes.length} bytes (${(bytes.length / 1024).toFixed(2)} KB) | File: ${outSub}`
  );
}

main().catch((err) => {
  console.error("IBM Experience 2 PDF generation failed:", err);
  process.exit(1);
});
