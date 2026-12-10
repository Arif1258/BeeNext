import fs from "fs";
import path from "path";
import { createAssessmentExamplePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

async function generatePdf() {
  return await createAssessmentExamplePdf16x9({
    assessmentNum: 5,
    subtitle: "Curated Coding Assessment Problems, Problem Specifications & Test Cases",
    overviewText:
      "Actual technical coding assessment problem statements and worked examples from the Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) hiring tracks.",
    problems: [
      {
        qNumStr: "Q1.",
        title: "Nurse Shift Rotation",
        diffText: "Easy",
        descriptionParagraphs: [
          "There are N nurses, each with an initial shift. Every day the shifts rotate in this order: Day -> Night -> Off -> Day, and so on.",
          "A shift is written as a single letter: D for Day, N for Night and O for Off. You are given the initial shifts of all nurses as a string shifts, where shifts[i] is the shift of nurse i, and an integer days.",
          "Return a string with the shift of each nurse after days days.",
        ],
        example: {
          input: 'shifts = "DNO", days = 1',
          output: '"NOD"',
          explanation:
            "After 1 day, Day becomes Night, Night becomes Off, and Off becomes Day.",
        },
      },
      {
        qNumStr: "Q2.",
        title: "Cutting Strips into Equal Flag Pieces",
        diffText: "Medium",
        descriptionParagraphs: [
          "You are given N fabric strips of lengths strips[0..N-1], a required flag piece length K, and a budget of at most C cuts across all strips.",
          "Each cut removes one piece of length K from a strip, and any leftover shorter than K is thrown away. If a strip's length is an exact multiple of K, its last piece needs no cut, because it is already a full piece.",
          "Find the maximum number of flag pieces of length K you can obtain using at most C cuts.",
        ],
        example: {
          input: "strips = [9, 10], K = 3, C = 2",
          output: "3",
          explanation:
            "The strip of length 9 is an exact multiple of 3, so 2 cuts give all 3 pieces. The strip of length 10 would need 3 cuts for 3 pieces, so it is better to spend both cuts on the first strip.",
        },
      },
      {
        qNumStr: "Q3.",
        title: "Maximum Free Coffees",
        diffText: "Hard",
        descriptionParagraphs: [
          "A coffee shop owner wants to reward loyal customers with free coffees using a stamp card promotion.",
          "There are N customers, given as a 2D array arr of size N x 2. For the i-th customer, arr[i][0] is the number of stamps they currently have, and arr[i][1] is the maximum number of bonus stamps the owner may give to them.",
          "Redeeming one free coffee takes R stamps, and a customer can redeem several coffees. For example, 2R stamps give 2 coffees.",
          "The owner has a total pool of B bonus stamps to share across all customers.",
          "Return the maximum total number of free coffees all customers can redeem together after distributing at most B bonus stamps.",
        ],
        example: {
          input: "arr = [[8, 4], [9, 2], [3, 7]], R = 10, B = 3",
          output: "2",
          explanation:
            "Give 2 bonus stamps to the first customer and 1 bonus stamp to the second customer. Both customers now have 10 stamps and can redeem one free coffee each. The third customer cannot redeem a coffee. Therefore, the maximum total is 2 free coffees.",
        },
      },
      {
        qNumStr: "Q4.",
        title: "Non-Adjacent Monomino Grid Tiling",
        diffText: "Complex",
        descriptionParagraphs: [
          "You are given a grid with 2 rows and N columns and an unlimited supply of two kinds of tiles:",
          "- Dominoes, which cover 2 cells and may be placed vertically or horizontally.",
          "- Monominoes, which are single 1 x 1 tiles.",
          "Find the number of ways to completely tile the grid such that no two monominoes share an edge. They cannot be next to each other horizontally or vertically.",
          "Two tilings are different if at least one cell is covered by a different type or orientation of tile.",
          "Return the answer modulo 10^9 + 7.",
        ],
        example: {
          input: "N = 1",
          output: "1",
          explanation:
            "Only one vertical domino fits. Two monominoes would share an edge, which is not allowed.",
        },
      },
    ],
  });
}

async function main() {
  console.log("Generating Infosys SP/DSE Assessment 5 PDF...");
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  const pdfBytes = await generatePdf();
  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment_5.pdf");
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment_5.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
