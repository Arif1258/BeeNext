import fs from "fs";
import path from "path";
import { createAssessmentExamplePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

async function generatePdf() {
  return await createAssessmentExamplePdf16x9({
    assessmentNum: 7,
    subtitle: "Curated Coding Assessment Problems, Problem Specifications & Test Cases",
    overviewText:
      "Actual technical coding assessment problem statements and worked examples from the Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) hiring tracks.",
    problems: [
      {
        qNumStr: "Q1.",
        title: "Buying Pastries Before the Rush",
        diffText: "Easy",
        descriptionParagraphs: [
          "A bakery has N pastries, and pastry i costs prices[i]. Mira wants to buy exactly K pastries.",
          "1. First, Mira may buy any number of pastries at their full price.",
          "2. Then R customers arrive one by one. Each buys the cheapest pastry that is still available.",
          "3. Finally, Mira buys the rest of her K pastries, each at half its price, rounded down.",
          "Return the minimum total amount Mira must spend.",
        ],
        example: {
          input: "prices = [5, 10, 20, 40, 60, 80], K = 3, R = 2",
          output: "35",
          explanation: [
            "Mira buys the pastries costing 5, 10 and 20 at full price, spending 35. Waiting would cost more: for example, buying nothing first costs 10 + 20 + 30 = 60.",
          ],
        },
      },
      {
        qNumStr: "Q2.",
        title: "Reactor Strain Stabilization",
        diffText: "Medium",
        descriptionParagraphs: [
          "A reactor starts with a strain of 0 and can safely hold a strain of at most T. You switch on N modules in order. Module i is described by modules[i] = [a, b].",
          "- Switching on module i adds a to the strain and unlocks a stabilizer of strength b.",
          "- Using a stabilizer lowers the strain by its strength. The strain never goes below 0.",
          "- Each stabilizer can be used once, at any time after it is unlocked.",
          "- After each module is switched on, the strain must be brought to at most T before the next module is switched on. This also applies after the last module.",
          "Return the minimum number of stabilizers you must use to switch on all the modules, or -1 if it is impossible.",
        ],
        example: {
          input: "modules = [[3,3], [2,1], [4,1]], T = 6",
          output: "1",
          explanation: [
            "The strain becomes 3, then 5, then 9. Using the stabilizer of strength 3 brings it to 6.",
          ],
        },
      },
      {
        qNumStr: "Q3.",
        title: "Maximum Value Cake Packing",
        diffText: "Hard",
        descriptionParagraphs: [
          "Cakes arrive on a conveyor belt in a fixed order. Cake i is described by cakes[i] = [colour, value], where colour is 0 or 1.",
          "You pack some of the cakes into a box line, keeping their original order.",
          "In the line of packed cakes, at most K pairs of neighbouring cakes may have the same colour. You may skip any cake.",
          "Return the largest total value you can pack.",
        ],
        example: {
          input: "cakes = [[0,5], [0,6], [1,1], [1,7]], K = 0",
          output: "13",
          explanation: [
            "No two neighbours may share a colour, so pack the cake of value 6 (colour 0) and then the cake of value 7 (colour 1).",
            "The maximum total value is 6 + 7 = 13.",
          ],
        },
      },
      {
        qNumStr: "Q4.",
        title: "Song Partitioning into Choruses and Helm Notes",
        diffText: "Complex",
        descriptionParagraphs: [
          "A song is written as a string s of lowercase letters. You must cut it into one or more contiguous pieces that together make up the whole song.",
          "Every piece must be one of these:",
          "- Chorus: A palindrome of length at least 2.",
          "- Helm Note: A single vowel (a, e, i, o or u).",
          "A single consonant cannot be a piece on its own. In addition, two Helm Notes may not be next to each other.",
          "Return the number of different valid ways to cut the song, modulo 10^9 + 7.",
        ],
        example: {
          input: 's = "abba"',
          output: "2",
          explanation: [
            "The two valid splits are:",
            "- abba - one Chorus.",
            "- a | bb | a - one Helm Note, one Chorus and one Helm Note.",
          ],
        },
      },
    ],
  });
}

async function main() {
  console.log("Generating Infosys SP/DSE Assessment 7 PDF...");
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  const pdfBytes = await generatePdf();
  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment_7.pdf");
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment_7.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
