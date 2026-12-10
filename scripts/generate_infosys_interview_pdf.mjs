import fs from "fs";
import path from "path";
import { createInterviewExperiencePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

async function generatePdf() {
  return await createInterviewExperiencePdf16x9({
    experienceNum: 1,
    subtitle: "Technical Interview Rounds, Candidate Questions & Curated Topic Checklist",
    aboutText:
      "Compiles reported interview questions and core technical topics asked during the Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) interview process, organized by domain.",
    sections: [
      {
        secNum: "1",
        title: "Live Coding",
        badgeText: "Round 1 | Problem Solving",
        questions: ["Bit Manipulation", "Greedy combined with Sliding Window"],
      },
      {
        secNum: "2",
        title: "Data Structures and Algorithms",
        badgeText: "Core DSA Problems",
        questions: ["Maximum Product Subarray", "Rotten Oranges"],
      },
      {
        secNum: "3",
        title: "SQL",
        badgeText: "Database & Transactions",
        questions: [
          "Joining three database tables.",
          "Handling duplicate salaries and retrieving recent records.",
          "Transaction management using COMMIT and ROLLBACK.",
        ],
      },
      {
        secNum: "4",
        title: "Project and Full-Stack Development",
        badgeText: "Architecture & Engineering",
        questions: [
          "Redis integration.",
          "Asynchronous background tasks.",
          "File downloads.",
          "Project architecture.",
        ],
      },
      {
        secNum: "5",
        title: "Object-Oriented Programming",
        badgeText: "OOP Principles",
        questions: [
          "Explain the diamond problem.",
          "What is the difference between static and dynamic polymorphism?",
        ],
      },
      {
        secNum: "6",
        title: "System Design",
        badgeText: "High-Level Design",
        questions: [
          "Explain SOLID principles and their practical implementation.",
          "Explain the high-level architecture of your project.",
          "what is CAP theorem",
        ],
      },
    ],
  });
}

async function main() {
  console.log("Generating Infosys SP/DSE Interview Experience 1 PDF...");
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  const pdfBytes = await generatePdf();
  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Interview_Experience_1.pdf");
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Interview_Experience_1.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
