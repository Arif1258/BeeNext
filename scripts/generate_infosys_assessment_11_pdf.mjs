import fs from "fs";
import path from "path";
import { createAssessmentTwoPerPagePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

const QUESTIONS = [
  {
    qNumStr: "Q1.",
    title: "Choir Row Arrangement",
    diffText: "Easy",
    description:
      "A choir director has N students where student i has height H[i]. Arrange as many rows as possible of exactly w students each so every student in a row is at least g taller than the tallest student in the row in front of it. Return the maximum number of rows (0 if none fits).",
    rules: [
      "Every row must contain exactly w students; each student is used at most once.",
      "Some students may be left unused.",
      "For consecutive rows, min height in row k must be >= max height in front row + g.",
      "Input: Line 1: N w g | Line 2: N heights H[0..N-1].",
      "Constraints: 1 <= w <= N <= 10^5; 0 <= g <= 10^9; 1 <= H[i] <= 10^9.",
    ],
    sampleInput: "6 2 2\n1 2 3 4 5 6",
    sampleOutput: "2",
  },
  {
    qNumStr: "Q2.",
    title: "Awakening Resonance Crystals",
    diffText: "Medium",
    description:
      "You are given N crystals, where crystal i has resonance threshold A[i], and an integer target K. Starting with a chamber resonance of 0, find the minimum number of external pulses needed to awaken at least K crystals.",
    rules: [
      "Using 1 external pulse permanently increases the chamber resonance by 1.",
      "If chamber resonance >= A[i], crystal i can be awakened for free (0 pulses).",
      "Awakening any crystal permanently increases the chamber resonance by 1.",
      "Crystals may be awakened in any order, at most once each.",
      "Input: N = 3, K = 2 | Thresholds A = [5, 1, 10] (Line 1: N K, Line 2: A[0..N-1]).",
    ],
    sampleInput: "3 2\n5 1 10",
    sampleOutput: "4",
  },
  {
    qNumStr: "Q3.",
    title: "Minimum Change at the Market",
    diffText: "Hard",
    description:
      "A market has N stalls, and you must buy one item from every stall in any order; stall i charges P[i] rupees. You start with unlimited Rs. 5 notes and C coins of Rs. 1. Find the minimum total number of Rs. 1 coins received back as change over all stalls.",
    rules: [
      "At each stall, pay >= P[i] using Rs. 5 notes and any available Rs. 1 coins.",
      "Any excess amount (paid - P[i]) is returned as Rs. 1 coins, reusable at later stalls.",
      "Stalls may be visited in any order to minimize total change received.",
      "Input: Line 1: N C | Line 2: N prices P[0..N-1].",
      "Constraints: 1 <= N <= 20000; 1 <= P[i] <= 10^4; 0 <= C <= 10^5.",
    ],
    sampleInput: "5 4\n9 21 6 11 16",
    sampleOutput: "1",
  },
  {
    qNumStr: "Q4.",
    title: "Valid House Colourings with Run Constraints",
    diffText: "Complex",
    description:
      "There are N houses arranged in a row, K available colours, and a maximum run limit R. Count the total number of valid ways to paint all N houses under the run-length constraints, and return the result modulo 10^9 + 7 (1000000007).",
    rules: [
      "Every maximal contiguous group (run) of same-coloured houses must have length L with 2 <= L <= R.",
      "Isolated single-house runs (length 1) and runs longer than R are not permitted.",
      "Adjacent runs must have different colours (otherwise they merge into one run).",
      "Input: N = 5, K = 2, R = 3 (One line: N K R) | Output: Total valid colourings mod 10^9+7.",
    ],
    sampleInput: "5 2 3",
    sampleOutput: "4",
  },
];

async function main() {
  console.log("Generating Infosys SP/DSE Assessment - 11 PDF (16:9 Landscape, 2 Pages)...");
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  const pdfBytes = await createAssessmentTwoPerPagePdf16x9({
    assessmentNum: 11,
    badgeText: "MEMORY-BASED RECONSTRUCTED ASSESSMENT",
    subtitleText:
      "Memory-based reconstructed assessment with adapted difficulty levels (not an official question paper)  |  No solutions included",
    footerLeft: "BEENEXT  |  Memory-Based Reconstructed Assessment (Adapted Difficulty, Not Official)",
    questions: QUESTIONS,
  });

  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment_11.pdf");
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment_11.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
