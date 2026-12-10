import fs from "fs";
import path from "path";
import { createAssessmentExamplePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

async function generatePdf() {
  return await createAssessmentExamplePdf16x9({
    assessmentNum: 4,
    subtitle: "Curated Coding Assessment Problems, Problem Specifications & Test Cases",
    overviewText:
      "Actual technical coding assessment problem statements and worked examples from the Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) hiring tracks.",
    problems: [
      {
        qNumStr: "Q1.",
        title: "Stacking Chairs by Colour",
        diffText: "Easy",
        descriptionParagraphs: [
          "You are given N chairs in an array chair, where chair[i] is the colour of the i-th chair. Arrange the chairs into stacks so that a stack holds chairs of only one colour, except that chairs of colour 0 may be stacked on top of chairs of any other colour. Each stack can hold at most H chairs, and a stack made only of colour 0 chairs is also allowed.",
          "Return the minimum number of stacks required to arrange all the chairs.",
        ],
        example: {
          input: "chair = [1, 1, 2, 0, 0], H = 2",
          output: "3",
          explanation:
            "The two chairs of colour 1 fill one stack. The chair of colour 2 takes a second stack with one spare place, so one colour 0 chair goes on top of it. The last colour 0 chair needs a third stack.",
        },
      },
      {
        qNumStr: "Q2.",
        title: "Choosing Two Advertising Slots",
        diffText: "Medium",
        descriptionParagraphs: [
          "A broadcast lasts N minutes; minute i is worth a[i] to an advertiser, and some minutes are worth less than nothing because the audience switches off. Two advertising slots must be bought, each a run of consecutive minutes of length at least L.",
          "The regulator insists the slots be separated: at least G minutes must lie between the end of the first slot and the start of the second.",
          "Return the largest total worth of two such slots, or -1 if two slots cannot fit.",
        ],
        example: {
          input: "a = [4, 3, -5, 6, 2], L = 2, G = 1",
          output: "15",
          explanation:
            "Choose the first slot containing [4, 3] and the second slot containing [6, 2]. There is one minute between the two slots. The total worth is 7 + 8 = 15.",
        },
      },
      {
        qNumStr: "Q3.",
        title: "Arranging a Duet for Two Songbirds",
        diffText: "Hard",
        descriptionParagraphs: [
          "Two songbirds each have a song, a fixed sequence of notes given by pitch. They perform together beat by beat. On each beat both sing their next notes, costing the absolute difference of the two pitches, or one sings its next note alone while the other rests, costing r.",
          "A bird whose song is not yet finished may not rest on two beats in a row, or it loses its place. Once a bird has sung its whole song it simply listens, and further solo notes by the other bird cost nothing.",
          "Return the least total cost of performing both songs completely, or -1 if it cannot be done.",
        ],
        example: {
          input: "notes = [[0, 5], [1, 5], [0, 9], [1, 2], [1, 9]], r = 2",
          output: "2",
          explanation:
            "Bird 0 sings 5, 9 and bird 1 sings 5, 2, 9. Both sing 5 and 5 (cost 0), then bird 0 sings 9 alone while bird 1 rests (cost 2). Bird 0 has now finished, so bird 1's notes 2 and 9 cost nothing.",
        },
      },
      {
        qNumStr: "Q4.",
        title: "Playing a Frog Game on Lily Pads",
        diffText: "Complex",
        descriptionParagraphs: [
          "A pond has N pads in a row, numbered 0 to N - 1. A frog on pad i may hop back to any pad between i - R[i] and i - L[i], inclusive, but never past pad 0; a frog with no such pad cannot move.",
          "Two players share frogs placed on the pads and move in turn. A move picks one frog and hops it back. A player who cannot move any frog loses. Two frogs are placed on two different pads x and y.",
          "Return the number of pairs of pads x < y on which the second player wins with best play.",
        ],
        example: {
          input: "pads = [[1, 1], [1, 1], [1, 1], [1, 1]]",
          output: "2",
          explanation:
            "Every frog can only hop back one pad, so frogs on pads x and y make exactly x + y moves in total. The second player wins when that total is even: pairs (0, 2) and (1, 3).",
        },
      },
    ],
  });
}

async function main() {
  console.log("Generating Infosys SP/DSE Assessment 4 PDF...");
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  const pdfBytes = await generatePdf();
  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment_4.pdf");
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment_4.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
