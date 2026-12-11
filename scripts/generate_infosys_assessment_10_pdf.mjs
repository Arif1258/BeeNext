import fs from "fs";
import path from "path";
import { createAssessmentTwoPerPagePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

const QUESTIONS = [
  {
    qNumStr: "Q1.",
    title: "Street Painting with Fixed Blocks",
    diffText: "Easy",
    description:
      "A street has N houses in a row and you have K colours numbered 1 to K. A block is a maximal continuous stretch of neighbouring houses painted the same colour. Paint every house so the street has exactly R blocks and every block contains at least 2 houses. Print the lexicographically smallest colouring, or -1 if impossible.",
    rules: [
      "Paint all N houses using colours 1..K so adjacent blocks differ in colour.",
      "Total block count must equal R, and each block must have at least 2 houses.",
      "If multiple valid colourings exist, choose the lexicographically smallest.",
      "Input: Line 1: N K R | Output: N space-separated colours, or -1.",
      "Constraints: 1 <= N <= 10^4; 1 <= K <= 10^5; 1 <= R <= 10^4.",
    ],
    sampleInput: "5 2 2",
    sampleOutput: "1 1 1 2 2",
  },
  {
    qNumStr: "Q2.",
    title: "Minimum Cost of Moving Street Lamps",
    diffText: "Medium",
    description:
      "There are N street lamps on a straight road, with lamp i placed at position P[i]. Relocate the lamps so their final positions become x, x + G, x + 2G, ..., x + (N - 1)G for any integer x (x may be negative). Return the minimum total relocation cost.",
    rules: [
      "Moving a lamp by 1 unit in either direction costs 1.",
      "Lamps may pass each other, and any lamp may occupy any target position.",
      "All N target coordinates must be filled one-to-one after moving.",
      "Input: Line 1: N G | Line 2: N positions P[0..N-1].",
      "Constraints: 1 <= N <= 10^4; 0 <= P[i] <= 10^4; 1 <= G <= 10.",
    ],
    sampleInput: "2 3\n0 5",
    sampleOutput: "2",
  },
  {
    qNumStr: "Q3.",
    title: "Train Pass and Maximum Savings",
    diffText: "Hard",
    description:
      "A student starts with M rupees and travels for N days. Each day i, the student first receives pay[i], then pays hostel fee H and train fare fare[i]. A train pass costing C can be bought at most once on any day. Print the maximum money left after day N, or -1 if the journey cannot be completed.",
    rules: [
      "If bought on day d, pass cost C is paid once on day d.",
      "From day d onward (inclusive), each train fare is halved rounded up: ceil(fare[i] / 2).",
      "Remaining money must never become negative at the end of any day.",
      "Input: Line 1: N M H C | Line 2: N pay values | Line 3: N fares.",
      "Constraints: 1 <= N <= 20000; 0 <= pay[i], fare[i], H <= 10^4; 0 <= M <= 10^6; 0 <= C <= 10^9.",
    ],
    sampleInput: "3 10 2 6\n5 5 5\n8 8 8",
    sampleOutput: "1",
  },
  {
    qNumStr: "Q4.",
    title: "Canoe Weight Balancing",
    diffText: "Complex",
    description:
      "A group of N people is boarding a canoe. Person i has family ID F[i] and weight W[i]. Every person must sit in either the front or the back section. Return the smallest possible absolute difference between the total weight in the front and the total weight in the back.",
    rules: [
      "At most one member from each family F[i] may sit in the front section.",
      "Any number of people from any family may sit in the back section.",
      "All N people must be seated across the two sections.",
      "Input: Line 1: N | Next N lines: F[i] W[i] for each person.",
      "Constraints: 1 <= N <= 200; 1 <= F[i] <= 200; 1 <= W[i] <= 100.",
    ],
    sampleInput: "1\n1 5",
    sampleOutput: "5",
  },
];

async function main() {
  console.log("Generating Infosys SP/DSE Assessment - 10 PDF (16:9 Landscape, 2 Pages)...");
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  const pdfBytes = await createAssessmentTwoPerPagePdf16x9({
    assessmentNum: 10,
    badgeText: "MEMORY-BASED RECONSTRUCTED ASSESSMENT",
    subtitleText:
      "Memory-based reconstructed assessment with adapted difficulty levels (not an official question paper)  |  No solutions included",
    footerLeft: "BEENEXT  |  Memory-Based Reconstructed Assessment (Adapted Difficulty, Not Official)",
    questions: QUESTIONS,
  });

  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment_10.pdf");
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment_10.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
