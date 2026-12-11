import fs from "fs";
import path from "path";
import { createAssessmentTwoPerPagePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

const QUESTIONS = [
  {
    qNumStr: "Q1.",
    title: "Minimum Rounds to Complete Tasks",
    diffText: "Easy",
    description:
      "You are given an integer array tasks where tasks[i] represents the difficulty level of the i-th task. In each round, you may complete either 2 or 3 tasks of the same difficulty level. Return the minimum total rounds needed to finish all tasks, or -1 if impossible.",
    rules: [
      "Each round must process either 2 or 3 tasks sharing the same difficulty value.",
      "Every task must be completed; any difficulty appearing once yields -1.",
      "Different difficulty levels cannot be combined into a single round.",
      "Input: Line 1: N | Line 2: N space-separated integers tasks[0..N-1].",
      "Constraints: 1 <= N <= 10^5; 1 <= tasks[i] <= 10^9.",
    ],
    sampleInput: "10\n2 2 3 3 2 4 4 4 4 4",
    sampleOutput: "4",
  },
  {
    qNumStr: "Q2.",
    title: "Minimum Cost of Water Transfer (Reconstructed)",
    diffText: "Medium",
    description:
      "[Reconstructed] N water tanks sit in a line; tank i initially holds A[i] litres and requires T[i] litres (with sum(A) = sum(T)). Pipe i connects tanks i and i+1 with transfer cost C[i] per litre in either direction. Find the minimum total transfer cost so every tank ends with T[i] litres.",
    rules: [
      "Sending 1 litre across pipe i (between tank i and i+1) costs C[i] units.",
      "Water may move forward or backward through adjacent connecting pipes.",
      "Total initial water equals total target water across all N tanks.",
      "Input: Line 1: N | Line 2: A[0..N-1] | Line 3: T[0..N-1] | Line 4: C[0..N-2].",
      "Constraints: 2 <= N <= 10^5; 0 <= A[i], T[i] <= 10^6; 1 <= C[i] <= 10^4.",
    ],
    sampleInput: "3\n6 0 3\n2 3 4\n2 5",
    sampleOutput: "13",
  },
  {
    qNumStr: "Q3.",
    title: "Minimum Cost Tiling with Variable Widths (Reconstructed)",
    diffText: "Hard",
    description:
      "[Reconstructed] A hallway of length N must be tiled end-to-end with tiles of widths 1, 2, and 3 having costs c1, c2, and c3 respectively. No two adjacent tiles may have the same width. Find the minimum total cost to cover length N, or -1 if no valid tiling exists.",
    rules: [
      "Available tile widths are {1, 2, 3} with positive costs [c1, c2, c3].",
      "Adjacent placed tiles must strictly differ in width (no consecutive equal widths).",
      "Selected tiles must cover total length N without gaps or overlaps.",
      "Input: Line 1: N c1 c2 c3 | Output: Minimum tiling cost, or -1.",
      "Constraints: 1 <= N <= 10^5; 1 <= c1, c2, c3 <= 10^6.",
    ],
    sampleInput: "5 1 4 5",
    sampleOutput: "7",
  },
  {
    qNumStr: "Q4.",
    title: "Lexicographically Smallest Grid Path with One Slip (Reconstructed)",
    diffText: "Complex",
    description:
      "[Reconstructed] Given an R x C grid G of lowercase English letters, start at (0, 0) and reach (R - 1, C - 1). Normally move Right (r, c+1) or Down (r+1, c). At most once, a move may slip diagonally to (r+1, c+1). Return the lexicographically smallest visited letter string.",
    rules: [
      "Start at (0, 0) and end at (R - 1, C - 1); record G[r][c] at every visited cell.",
      "Allowed moves: Right (r, c+1), Down (r+1, c), or at most one Slip (r+1, c+1).",
      "Stay within grid bounds; compare valid paths by standard lexicographic string order.",
      "Input: Line 1: R C | Next R lines: C-character grid rows.",
      "Constraints: 2 <= R, C <= 500; G[r][c] in 'a'..'z'.",
    ],
    sampleInput: "3 3\nazb\nzcz\ndef",
    sampleOutput: "acef",
  },
];

async function main() {
  console.log("Generating Infosys SP/DSE Assessment - 12 PDF (16:9 Landscape, 2 Pages)...");
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  const pdfBytes = await createAssessmentTwoPerPagePdf16x9({
    assessmentNum: 12,
    badgeText: "MEMORY-BASED RECONSTRUCTED PRACTICE ASSESSMENT",
    subtitleText:
      "Memory-based reconstructed practice assessment with adapted difficulty levels  |  No solutions included",
    footerLeft: "BEENEXT  |  Memory-Based Reconstructed Practice Assessment (Adapted Difficulty)",
    questions: QUESTIONS,
  });

  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment_12.pdf");
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment_12.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
