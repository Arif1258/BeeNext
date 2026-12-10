import fs from "fs";
import path from "path";
import { createAssessmentSummaryPdf16x9 } from "./lib/infosys16x9Renderer.mjs";

async function generatePdf() {
  return await createAssessmentSummaryPdf16x9({
    assessmentNum: 3,
    subtitle: "Curated Coding Assessment Problems, Algorithmic Tracks & Core Topics",
    overviewText:
      "This specialized guide covers actual technical coding assessment problems encountered in the Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) hiring tracks, outlining core algorithmic problem statements, difficulty classifications, and requisite data structures.",
    cards: [
      {
        qNum: "Q1",
        title: "Count Divisors of Range LCM",
        diff: "Easy",
        topics: "Number Theory, LCM and GCD, Prime Factorization, Range Queries.",
        description: [
          "Given an integer array A and multiple range queries [L, R], calculate the least common multiple (LCM) of all elements within each queried range.",
          "Determine how many divisors each calculated LCM has. Return the sum of the divisor counts across all queries, modulo 10^9 + 7.",
        ],
      },
      {
        qNum: "Q2",
        title: "Minimum String Matching Cost in a Tree",
        diff: "Medium",
        topics: "Trees, DFS, String Matching.",
        description: [
          "Given a rooted tree with a digit assigned to every node, construct strings from the root-to-leaf paths.",
          "For each query string, determine its minimum matching cost against a substring of any root-to-leaf string. The cost depends on character mismatches.",
          "Return the combined minimum cost across all queries.",
        ],
      },
      {
        qNum: "Q3",
        title: "Maximum Profit from Two Sequences",
        diff: "Hard",
        topics: "Dynamic Programming, Arrays, State Transitions.",
        description: [
          "Given two sequences A and B representing product profits, select products from either sequence to maximize total profit while respecting a restriction on consecutive product selections.",
        ],
      },
      {
        qNum: "Q4",
        title: "Binary Tree Path Matching",
        diff: "Complex",
        topics: "Trees, Bit Manipulation, Bitmask Optimization, String Matching.",
        description: [
          "Given a rooted tree containing binary values, generate binary strings corresponding to root-to-leaf paths.",
          "For each query string, determine the minimum number of bit flips required to match a substring of any path. Calculate the total minimum cost across all queries.",
        ],
      },
    ],
  });
}

async function main() {
  console.log("Generating Infosys SP/DSE Assessment 3 PDF...");
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  const pdfBytes = await generatePdf();
  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment_3.pdf");
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment_3.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
