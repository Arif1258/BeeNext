import fs from "fs";
import path from "path";
import { createInterviewExperiencePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

async function generatePdf() {
  return await createInterviewExperiencePdf16x9({
    experienceNum: 2,
    subtitle: "Technical Interview Rounds, Candidate Questions & Curated Topic Checklist",
    aboutText:
      "Compiles reported interview questions and core technical topics asked during the Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) interview process, organized by domain.",
    sections: [
      {
        secNum: "1",
        title: "Data Structures and Algorithms",
        badgeText: "Core Algorithms & Trees",
        questions: [
          "Explain Breadth-First Search (BFS).",
          "Explain inorder tree traversal.",
          "Explain postorder tree traversal.",
          "Draw a tree using preorder traversal",
        ],
      },
      {
        secNum: "2",
        title: "DBMS and SQL",
        badgeText: "Database & Querying",
        questions: [
          "Write an SQL query to find the 10th highest salary.",
          "Explain INNER JOIN with a diagram.",
        ],
      },
      {
        secNum: "3",
        title: "Project-Based Questions",
        badgeText: "ML Implementation & Metrics",
        questions: [
          "Explain your Heart Disease Prediction project.",
          "Which machine learning models did you use in your project?",
          "Why did you choose XGBoost?",
          "Explain recall in machine learning.",
        ],
      },
      {
        secNum: "4",
        title: "Artificial Intelligence and Machine Learning",
        badgeText: "AI, Deep Learning & LLMs",
        questions: [
          "What is supervised learning?",
          "What is unsupervised learning?",
          "What is deep learning?",
          "What is CNN?",
          "What is RNN?",
          "What is LSTM?",
          "What are Transformers?",
          "What are Large Language Models (LLMs)?",
          "What is temperature in Generative AI?",
        ],
      },
    ],
  });
}

async function main() {
  console.log("Generating Infosys SP/DSE Interview Experience 2 PDF...");
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  const pdfBytes = await generatePdf();
  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Interview_Experience_2.pdf");
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Interview_Experience_2.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
