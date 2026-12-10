import fs from "fs";
import path from "path";
import { createAssessmentSummaryPdf16x9 } from "./lib/infosys16x9Renderer.mjs";

async function generatePdf() {
  return await createAssessmentSummaryPdf16x9({
    assessmentNum: 2,
    subtitle: "Curated Coding Assessment Problems, Algorithmic Tracks & Core Topics",
    overviewText:
      "This specialized guide covers actual technical coding assessment problems encountered in the Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) hiring tracks, outlining core algorithmic problem statements, difficulty classifications, and requisite data structures.",
    cards: [
      {
        qNum: "Q1",
        title: "Subarray Min-Max Differences",
        diff: "Easy",
        topics: "Arrays, Prefix Sum.",
        description: "Calculate differences between minimum and maximum elements of subarrays.",
      },
      {
        qNum: "Q2",
        title: "Valid Subset Score Maximization",
        diff: "Medium",
        topics: "Sorting, Two Pointers, Sliding Window.",
        description: "Select a valid subset under specified conditions to maximize its score.",
      },
      {
        qNum: "Q3",
        title: "Alternating Parity Subsequence Matching",
        diff: "Hard",
        topics: "Dynamic Programming, String Manipulation.",
        description: "Perform subsequence matching subject to an alternating parity condition.",
      },
      {
        qNum: "Q4",
        title: "Three Non-Overlapping Subsequences",
        diff: "Complex",
        topics: "Dynamic Programming, Partitioning.",
        description: "Solve the problem involving three non-overlapping subsequences.",
      },
    ],
  });
}

async function main() {
  console.log("Generating Infosys SP/DSE Assessment 2 PDF...");
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  const pdfBytes = await generatePdf();
  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment_2.pdf");
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment_2.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
