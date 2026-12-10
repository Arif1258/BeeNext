import fs from "fs";
import path from "path";
import { createInterviewExperiencePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

async function generatePdf() {
  return await createInterviewExperiencePdf16x9({
    experienceNum: 3,
    subtitle: "Technical Interview Rounds, Candidate Questions & Curated Topic Checklist",
    aboutText:
      "Compiles reported interview questions and core technical topics asked during the Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) interview process, organized by domain.",
    sections: [
      {
        secNum: "1",
        title: "Wingspan Live Coding",
        badgeText: "Live Coding | Platform Task",
        questions: [
          "Assign Cookies with Parity Constraint (Greedy): Assign cookies to students based on their appetite, cookie size and parity compatibility.",
        ],
      },
      {
        secNum: "2",
        title: "Data Structures and Algorithms",
        badgeText: "Stacks, HashMaps & Complexity",
        questions: [
          "Implement a stack using a linked list.",
          "Explain different ways to implement a stack.",
          "Explain the internal working of a HashMap.",
          "How does a HashMap handle hash collisions?",
          "What is the time complexity of retrieving an element from a HashMap?",
        ],
      },
      {
        secNum: "3",
        title: "DBMS and SQL",
        badgeText: "SQL Queries & Normalization",
        questions: [
          "Write an SQL query to find the top three salaries in each department.",
          "What is normalization in DBMS?",
          "Explain Third Normal Form (3NF).",
          "Explain Boyce-Codd Normal Form (BCNF).",
        ],
      },
      {
        secNum: "4",
        title: "JavaScript and React",
        badgeText: "Modern Web Development",
        questions: [
          "What is hoisting in JavaScript?",
          "Explain Virtual DOM in React.",
          "What is the difference between C++ and JavaScript?",
          "Explain ES6 features.",
        ],
      },
    ],
  });
}

async function main() {
  console.log("Generating Infosys SP/DSE Interview Experience 3 PDF...");
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  const pdfBytes = await generatePdf();
  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Interview_Experience_3.pdf");
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Interview_Experience_3.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
