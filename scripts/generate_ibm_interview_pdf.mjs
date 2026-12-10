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

const IBM_INTERVIEW_EXPERIENCE = {
  id: "ibm-ase-interview-experience-1",
  companyName: "IBM",
  title: "IBM Associate System Engineer \u2014 Interview Experience 1",
  shortTitle: "Associate System Engineer Experience 1",
  roleName: "Associate System Engineer",
  pdfFile: "IBM_Associate_System_Engineer_Experience_1.pdf",
  summary: "Reported 2027 Campus Recruitment Drive (On-Campus) | Assessments + Technical & HR Interview",
  processOverview: [
    { label: "Recruitment Drive", value: "2027 Campus Recruitment (On-Campus Fresher Drive)" },
    { label: "Target Role & Location", value: "Associate System Engineer (Entry-level; PAN-India business requirement)" },
    { label: "Reported Compensation", value: "Approx. Rs. 4.5 LPA with a Rs. 25,000 relocation bonus" },
    {
      label: "Round 1 - Online Coding Assessment (Remote)",
      value: "Remote coding round featuring 2 DSA problems covering intervals and string palindrome checks.",
    },
    {
      label: "Round 2 - On-Campus Coding Assessment",
      value: "Supervised on-campus round with 1 fixed-size sliding window array DSA problem and 1 two-file conditional logic (if-else) development task.",
    },
    {
      label: "Round 3 - AI-Based Writing Assessment",
      value: "5 scenario-based workplace communication, teamwork, and leadership questions (~7.5 minutes allocated per question).",
    },
    {
      label: "Round 4 - Verbal Communication & Grammar",
      value: "Spoken English assessment testing sentence error correction, audio phrase repetition, speech clarity, and pronunciation.",
    },
    {
      label: "Round 5 - Technical & HR Interview",
      value: "Panel interview evaluating DBMS/SQL, OOP, Web/HTTP fundamentals, resume projects, and general HR readiness.",
    },
  ],
  sections: [
    {
      heading: "Round 1: Online Coding Assessment (Remote)",
      questions: [
        "Merge Overlapping Intervals: Given a collection of intervals, merge all overlapping intervals and return the resulting non-overlapping intervals (Example: [[1,5],[3,6],[8,10],[15,18]] -> [[1,6],[8,10],[15,18]]).",
        "Check Palindrome String: Determine whether a given string reads identically forward and backward (Examples: \"madam\" -> true; \"hello\" -> false).",
      ],
    },
    {
      heading: "Round 2: On-Campus Coding Assessment (Supervised)",
      questions: [
        "Fixed-Size Sliding Window DSA Task: Solve an array-based problem requiring fixed-size sliding window logic under supervised on-campus test conditions.",
        "Conditional Logic Programming Task: Complete a development exercise implementing if-else decision rules split across two source files.",
      ],
    },
    {
      heading: "Round 3: AI-Based Writing Assessment",
      questions: [
        "Written Workplace Scenarios (5 Prompts, ~7.5 min each): Compose structured, concise written answers demonstrating teamwork, communication, and leadership judgment.",
        "Sample Prompt - Team Coordination: As a team leader, how would you improve communication and coordination within your team?",
      ],
    },
    {
      heading: "Round 4: Verbal Communication & Grammar Assessment",
      questions: [
        "Spoken Sentence Correction: Listen to or read grammatically incorrect English sentences and state the corrected version verbally.",
        "Audio Phrase Repetition & Pronunciation: Listen closely to spoken words or short phrases and repeat them clearly with accurate pronunciation.",
        "Assessment Caution: Follow official test instructions carefully, avoid unnecessary clicks or retries during the session, and report technical issues to the recruitment team.",
      ],
    },
    {
      heading: "Round 5: Technical Interview - DBMS & SQL",
      questions: [
        "What is the difference between DELETE, TRUNCATE, and DROP?",
        "What is the difference between a primary key and a foreign key?",
        "What are the different types of SQL joins?",
      ],
    },
    {
      heading: "Round 5: Technical Interview - Object-Oriented Programming",
      questions: [
        "What is the difference between inheritance and composition?",
        "What is the difference between abstraction and polymorphism?",
        "What are the four pillars of Object-Oriented Programming (OOP)?",
      ],
    },
    {
      heading: "Round 5: Technical Interview - Web Development & HTTP",
      questions: [
        "What is a REST API?",
        "What are HTTP methods such as GET, POST, PUT, and DELETE?",
        "What is the difference between HTTP and HTTPS?",
      ],
    },
    {
      heading: "Round 5: Project Discussion & Key Preparation Takeaways",
      questions: [
        "Explain the projects mentioned on your resume.",
        "Which technologies did you choose for your projects, and why?",
        "What challenges did you face during project development, and how would you improve your project if given more time?",
        "Candidate Preparation Summary: Practice arrays, strings, intervals, and sliding window DSA problems; revise OOP, DBMS/SQL, and networking; prepare clear project walkthroughs and spoken English responses.",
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

async function generateIbmPdf(exp) {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(exp.title);
  pdfDoc.setAuthor("BeeNext");
  const fonts = await embedStandardFonts(pdfDoc);
  const pages = [];

  const totalItems = exp.sections.reduce((acc, s) => acc + s.questions.length, 0);

  // PAGE 1: 16:9 TWO-COLUMN HERO COVER
  const cover = createWhite16x9Page(pdfDoc, pages);
  draw16x9CoverPage(cover, fonts, {
    categoryLabel: "COMPANY PREPARATION SERIES • IBM",
    title: exp.title,
    subtitle: `${exp.roleName} (${exp.summary})`,
    summaryBoxTitle: "EDITORIAL FORMAT & ATTRIBUTION",
    summaryBoxText:
      "Compiled in original wording preserving factual round structure, interview questions, and candidate takeaways from externally reported community experience on takeuforward.org.",
    tocHeading: `INTERVIEW SECTIONS (${exp.sections.length} ROUNDS • ${totalItems} ITEMS)`,
    tocItems: exp.sections.map((s, idx) => ({
      num: String(idx + 1).padStart(2, "0"),
      title: s.heading,
      meta: `${s.questions.length} ${s.questions.length === 1 ? "item" : "items"}`,
    })),
    footerLeft: "BEENEXT • IBM Placement Preparation",
  });

  // PAGE 2+: 2-COLUMN RECRUITMENT & QUESTIONS
  const flow = new TwoColFlow16x9(pdfDoc, pages, fonts);
  flow.drawSectionBanner("Assessment & Interview Round Details", exp.summary);
  for (const row of exp.processOverview) {
    flow.drawBullet(`${row.label}: ${row.value}`, { size: 9.0, gapAfter: 4 });
  }
  flow.y -= 6;

  let qCounter = 1;
  for (const sec of exp.sections) {
    flow.drawSubheading(sec.heading);
    for (const q of sec.questions) {
      flow.drawBullet(`Q${qCounter}. ${q}`, { size: 9.3, gapAfter: 4 });
      qCounter++;
    }
    flow.y -= 5;
  }

  flow.drawSubheading("Source Attribution");
  flow.drawParagraph(
    "Compiled and structured in BeeNext's preparation format using original wording for interview revision. Reference Source: Externally reported community interview experience on takeuforward.org. This document does not claim firsthand BeeNext interview authorship.",
    { size: 8.6, color: COLORS.muted, gapAfter: 0 }
  );

  stampHeadersAndFooters16x9(pages, fonts, {
    headerRight: "IBM • ASSOCIATE SYSTEM ENGINEER • EXPERIENCE 1",
    footerLeft: "BEENEXT • IBM Placement Preparation",
  });

  return { bytes: await pdfDoc.save(), totalPages: pages.length, totalItems };
}

async function main() {
  const rootDir = path.resolve(process.cwd(), "protected_notes");
  const ibmDir = path.resolve(rootDir, "ibm");
  fs.mkdirSync(ibmDir, { recursive: true });

  const { bytes, totalPages, totalItems } = await generateIbmPdf(IBM_INTERVIEW_EXPERIENCE);
  const outSub = path.resolve(ibmDir, IBM_INTERVIEW_EXPERIENCE.pdfFile);
  const outFlat = path.resolve(rootDir, IBM_INTERVIEW_EXPERIENCE.pdfFile);
  fs.writeFileSync(outSub, bytes);
  fs.writeFileSync(outFlat, bytes);

  console.log(
    `[OK] ${IBM_INTERVIEW_EXPERIENCE.title} | Items: ${totalItems} | Pages: ${totalPages} | Size: ${bytes.length} bytes (${(bytes.length / 1024).toFixed(2)} KB) | File: ${outSub}`
  );
}

main().catch((err) => {
  console.error("IBM PDF generation failed:", err);
  process.exit(1);
});
