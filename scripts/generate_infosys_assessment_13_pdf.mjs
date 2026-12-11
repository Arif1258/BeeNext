import fs from "fs";
import path from "path";
import { createAssessmentTwoPerPagePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

const QUESTIONS = [
  {
    qNumStr: "Q1.",
    title: "Maximum Subarray Sum with Prime Factor Restrictions (Reconstructed)",
    diffText: "Easy",
    description:
      "[Reconstructed] Given an integer array A of length N and a limit P, find the maximum sum of a non-empty contiguous subarray in which every element has at most P distinct prime factors. Return 0 if no element satisfies the restriction.",
    rules: [
      "Chosen elements must form a contiguous subarray A[l..r] (0 <= l <= r < N).",
      "For every chosen A[k], count of distinct prime divisors must be <= P (note 1 has 0).",
      "Return 0 if every element in A exceeds P distinct prime factors.",
      "Input: Line 1: N P | Line 2: N integers A[0..N-1].",
      "Constraints: 1 <= N <= 10^5; 1 <= A[i] <= 10^6; 0 <= P <= 7.",
    ],
    sampleInput: "6 1\n4 6 9 5 30 7",
    sampleOutput: "14",
  },
  {
    qNumStr: "Q2.",
    title: "Maximum Number of Gates (Reconstructed)",
    diffText: "Medium",
    description:
      "[Reconstructed] There are N gates numbered 0 to N - 1, where gate i stays open during integer seconds [L[i], R[i]] inclusive. Activating a gate takes 1 second, and at most one gate can be activated per second. Return the maximum number of gates you can activate.",
    rules: [
      "Gate i can be activated at any single integer second t satisfying L[i] <= t <= R[i].",
      "At most one gate may be activated at any given second t >= 1.",
      "Each gate may be activated at most once.",
      "Input: Line 1: N | Next N lines: L[i] R[i] for each gate.",
      "Constraints: 1 <= N <= 10^5; 1 <= L[i] <= R[i] <= 10^5.",
    ],
    sampleInput: "4\n1 2\n2 2\n1 3\n1 2",
    sampleOutput: "3",
  },
  {
    qNumStr: "Q3.",
    title: "Maximum Score of Visiting Coordinates (Reconstructed)",
    diffText: "Hard",
    description:
      "[Reconstructed] N checkpoints lie on a 2D grid at coordinates (X[i], Y[i]) with reward V[i]. Start at checkpoint 0 and move along zero or more steps to non-decreasing coordinates (X[j] >= X[i], Y[j] >= Y[i], j != i). Each step deducts K * (|X[j]-X[i]| + |Y[j]-Y[i]|). Maximize net score.",
    rules: [
      "Begin at checkpoint 0 with initial score V[0].",
      "Each step from i to j requires X[j] >= X[i], Y[j] >= Y[i], and j != i.",
      "Moving adds V[j] - K * (|X[j] - X[i]| + |Y[j] - Y[i]|); you may stop at any checkpoint.",
      "Input: Line 1: N K | Next N lines: X[i] Y[i] V[i].",
      "Constraints: 1 <= N <= 2000; 0 <= K <= 10^4; 0 <= X[i], Y[i] <= 10^4; 1 <= V[i] <= 10^6.",
    ],
    sampleInput: "4 2\n0 0 5\n1 1 10\n2 0 4\n2 2 8",
    sampleOutput: "15",
  },
  {
    qNumStr: "Q4.",
    title: "Maximum XOR Path in a Tree (Reconstructed)",
    diffText: "Complex",
    description:
      "[Reconstructed] Given an undirected weighted tree of N nodes (1 to N), where each edge connects U[i] and V[i] with weight W[i], define the XOR value of the unique simple path between nodes u and v as the bitwise XOR of all edge weights along that path. Find the maximum path XOR.",
    rules: [
      "The graph has N nodes and N - 1 edges forming a connected tree.",
      "Path XOR of (u, u) is 0; for u != v, XOR every edge weight on the path u..v.",
      "Both endpoints u and v may be chosen freely across 1..N.",
      "Input: Line 1: N | Next N - 1 lines: U V W.",
      "Constraints: 1 <= N <= 10^5; 1 <= U, V <= N; 0 <= W < 2^30.",
    ],
    sampleInput: "4\n1 2 3\n2 3 4\n3 4 2",
    sampleOutput: "7",
  },
];

async function main() {
  console.log("Generating Infosys SP/DSE Assessment - 13 PDF (16:9 Landscape, 2 Pages)...");
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  const pdfBytes = await createAssessmentTwoPerPagePdf16x9({
    assessmentNum: 13,
    badgeText: "RECONSTRUCTED PRACTICE ASSESSMENT",
    subtitleText:
      "Reconstructed practice assessment based on reported Infosys L3 experience (adapted difficulty)  |  No solutions",
    footerLeft: "BEENEXT  |  Reconstructed Practice Assessment (Adapted Difficulty, Not Official)",
    questions: QUESTIONS,
  });

  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment_13.pdf");
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment_13.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
