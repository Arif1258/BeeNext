import fs from "fs";
import path from "path";
import { createAssessmentExamplePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

async function generatePdf() {
  return await createAssessmentExamplePdf16x9({
    assessmentNum: 6,
    subtitle: "Curated Coding Assessment Problems, Problem Specifications & Test Cases",
    overviewText:
      "Actual technical coding assessment problem statements and worked examples from the Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) hiring tracks.",
    problems: [
      {
        qNumStr: "Q1.",
        title: "Hanging Clothes on a Rope",
        diffText: "Easy",
        descriptionParagraphs: [
          "You have a rope of length L, a box of P clips and N clothes, where clothes[i] is the length of the i-th cloth.",
          "Every cloth hung on the rope needs a clip at both of its ends, but two clothes hung right next to each other share the clip between them. So k clothes hung side by side need k + 1 clips.",
          "The total length of the hung clothes cannot exceed L.",
          "Return the largest number of clothes you can hang in one row.",
        ],
        example: {
          input: "clothes = [4, 2, 7, 3, 5], L = 10, P = 4",
          output: "3",
          explanation: [
            "Hang the clothes of length 2, 3 and 4. They use 9 units of rope and 3 + 1 = 4 clips.",
          ],
        },
      },
      {
        qNumStr: "Q2.",
        title: "Hallway Tiling with Adjacent Tiles",
        diffText: "Medium",
        descriptionParagraphs: [
          "A hallway of length L metres must be covered completely, in one row, using tiles of length 1 metre and 3 metres.",
          "There is one rule: every 3-metre tile must have at least one 1-metre tile directly next to it, either just before it or just after it.",
          "Return the number of different valid tilings, modulo 10^9 + 7.",
        ],
        example: {
          input: "L = 4",
          output: "3",
          explanation: ["The valid tilings are:", "- 1 1 1 1", "- 1 3", "- 3 1"],
        },
      },
      {
        qNumStr: "Q3.",
        title: "Minimum Hedge Trimming",
        diffText: "Hard",
        descriptionParagraphs: [
          "A hedge is made of N plants in a row. Plant i is described by hedge[i] = [height, post]. If post is 1, the plant is tied to a post and cannot be trimmed.",
          "The hedge looks neat only if the heights of every two neighbouring plants differ by at most S.",
          "You can only trim plants, making them shorter by whole units, down to 0. Plants never grow.",
          "Return the minimum total height that must be trimmed to make the hedge neat, or -1 if it is impossible.",
        ],
        example: {
          input: "hedge = [[5,0], [9,0], [2,1], [8,0]], S = 2",
          output: "9",
          explanation: [
            "Plant 2, with height 2, cannot change. Plant 1 must come down from 9 to 4, requiring 5 units of trimming. Plant 3 must come down from 8 to 4, requiring 4 units of trimming.",
            "Plant 0 is already within 2 units of the new height of plant 1.",
            "The final heights are [5, 4, 2, 4].",
            "Total trimming = 5 + 4 = 9.",
          ],
        },
      },
      {
        qNumStr: "Q4.",
        title: "Minimum Cost Snowplow Path",
        diffText: "Complex",
        descriptionParagraphs: [
          "A snowy field is a grid with C columns. Its cells are listed row by row in cells, where cells[k] = [snow, icy] describes the cell in row k / C (rounded down) and column k % C.",
          "A snowplow starts on the top-left cell and must reach the bottom-right cell, moving only right or down, one cell at a time.",
          "The following rules apply:",
          "- Every cell the plow visits, including the first and the last, costs its snow value.",
          "- Each time the plow changes direction, from right to down or from down to right, it pays an extra cost T.",
          "- Choosing the first direction is free.",
          "- On an icy cell (icy = 1), the plow cannot turn. It must leave in the same direction in which it entered.",
          "- The starting cell never forces a direction.",
          "Return the minimum total cost to reach the bottom-right cell, or -1 if it cannot be reached.",
        ],
        example: {
          input: "cells = [[1,0], [1,0], [9,0], [1,0]], C = 2, T = 2",
          output: "5",
          explanation: [
            "The grid is 2 x 2. Going right and then down visits cells costing 1, 1 and 1, with one direction change costing 2.",
            "Total cost = 1 + 1 + 1 + 2 = 5.",
          ],
        },
      },
    ],
  });
}

async function main() {
  console.log("Generating Infosys SP/DSE Assessment 6 PDF...");
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  const pdfBytes = await generatePdf();
  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment_6.pdf");
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment_6.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
