import fs from "fs";
import path from "path";
import { createAssessmentExamplePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

async function generatePdf() {
  return await createAssessmentExamplePdf16x9({
    assessmentNum: 8,
    subtitle: "Curated Coding Assessment Problems, Problem Specifications & Test Cases",
    overviewText:
      "Actual technical coding assessment problem statements and worked examples from the Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) hiring tracks.",
    problems: [
      {
        qNumStr: "Q1.",
        title: "Serving Coffee in a Circular Queue",
        diffText: "Easy",
        descriptionParagraphs: [
          "In an office, N employees stand in a circle around a coffee machine. They are numbered 0 to N - 1. The machine starts with B grams of coffee beans.",
          "Employees are served one cup at a time, in the order 0, 1, ..., N - 1, and then the order starts again from employee 0, round after round.",
          "Every time employee i is served, the machine uses cups[i] grams of beans.",
          "As soon as the beans left are not enough for the employee whose turn it is, the machine stops completely.",
          "Return the total number of cups the machine serves.",
        ],
        example: {
          input: "cups = [3, 2, 4], B = 14",
          output: "5",
          explanation: [
            "The first round consumes 3 + 2 + 4 = 9 grams, leaving 5 grams. The next two employees consume 3 and 2 grams, respectively. No beans remain for the next employee. Therefore, a total of 5 cups are served.",
          ],
        },
      },
      {
        qNumStr: "Q2.",
        title: "Minimizing Student Waiting Time",
        diffText: "Medium",
        descriptionParagraphs: [
          "After a placement drive, N students are waiting to leave the campus. Student i reaches the gate at minute arrivals[i].",
          "The college has buses shuttle buses, and each bus can carry at most capacity students.",
          "Every bus makes at most one trip, and you may choose the minute at which it leaves.",
          "A student can board a bus only if they have reached the gate by the time it leaves. Arriving exactly at the departure minute is allowed.",
          "Every student must board exactly one bus.",
          "The waiting time of a student is the departure minute of their bus minus their arrival minute.",
          "Return the minimum possible maximum waiting time among all students, or -1 if transporting all students is impossible.",
        ],
        example: {
          input: "arrivals = [1, 2, 5, 6, 10], buses = 3, capacity = 2",
          output: "1",
          explanation: [
            "- Bus 1 departs at minute 2 with students arriving at minutes 1 and 2.",
            "- Bus 2 departs at minute 6 with students arriving at minutes 5 and 6.",
            "- Bus 3 departs at minute 10 with the remaining student.",
            "The maximum waiting time is 1 minute, which is the minimum possible.",
          ],
        },
      },
      {
        qNumStr: "Q3.",
        title: "Maximum Freelancer Earnings with Rest Days",
        diffText: "Hard",
        descriptionParagraphs: [
          "A freelancer has received N gig offers. Gig i runs from day start to day end, both days included, and pays pay rupees.",
          "It is given as gigs[i] = [start, end, pay].",
          "The freelancer can work on only one gig at a time. After finishing a gig, they must rest for at least R full days before starting the next one.",
          "In other words, after a gig that ends on day e, the next gig can start only on day e + R + 1 or later.",
          "A gig must be done completely or not at all.",
          "Return the maximum total pay the freelancer can earn.",
        ],
        example: {
          input: "gigs = [[1, 3, 50], [4, 6, 60], [8, 9, 40]], R = 1",
          output: "100",
          explanation: [
            "Select the second gig from day 4 to day 6, rest on day 7, and complete the third gig from day 8 to day 9.",
            "Maximum total pay = 60 + 40 = 100 rupees.",
          ],
        },
      },
      {
        qNumStr: "Q4.",
        title: "Counting Secure Locker Codes",
        diffText: "Complex",
        descriptionParagraphs: [
          "A bank issues secret locker codes. A code is a positive integer between 1 and N, both included.",
          "A code is called secure only if both rules hold:",
          "- The sum of its digits is divisible by K.",
          "- No two neighbouring digits are the same.",
          "The limit N can be very large, so it is given to you as a string.",
          "Return the number of secure codes between 1 and N. Since the answer can be huge, return it modulo 1000000007.",
        ],
        example: {
          input: 'N = "30", K = 3',
          output: "10",
          explanation: [
            "The valid secure codes are 3, 6, 9, 12, 15, 18, 21, 24, 27 and 30.",
            "All these numbers have digit sums divisible by 3, and no two neighbouring digits are identical.",
          ],
        },
      },
    ],
  });
}

async function main() {
  console.log("Generating Infosys SP/DSE Assessment 8 PDF...");
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  const pdfBytes = await generatePdf();
  const outPath1 = path.resolve(protectedNotesDir, "Infosys_SP_DSE_Assessment_8.pdf");
  const outPath2 = path.resolve(companyDir, "Infosys_SP_DSE_Assessment_8.pdf");
  fs.writeFileSync(outPath1, pdfBytes);
  fs.writeFileSync(outPath2, pdfBytes);
  console.log(`Saved locally to: ${outPath1} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);
  console.log(`Saved locally to: ${outPath2}`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
