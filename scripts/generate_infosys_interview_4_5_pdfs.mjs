import fs from "fs";
import path from "path";
import { createInterviewExperiencePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

async function generateInterview4Pdf() {
  return await createInterviewExperiencePdf16x9({
    experienceNum: 4,
    subtitle: "Technical Interview Rounds, Candidate Questions & Curated Topic Checklist",
    aboutText:
      "Compiles reported interview questions and core technical topics asked during the Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) interview process, organized by domain.",
    sections: [
      {
        secNum: "1",
        title: "Wingspan Live Coding",
        badgeText: "Live Coding | Platform Task",
        questions: [
          "Parity-Based Maximum Sum: Given an array of integers, determine the maximum odd or even element at each index according to the parity of the current element. Return the sum of the resulting maximum values.",
          "Minimum Cost to Equalize Array Elements: Given an integer array, convert all elements to the maximum element by incrementing them by one. Incrementing an odd number to an even number costs 1, while incrementing an even number to an odd number costs 0. Calculate the total cost.",
        ],
      },
      {
        secNum: "2",
        title: "Data Structures and Algorithms",
        badgeText: "Arrays & Binary Search",
        questions: ["Find the median of two sorted arrays."],
      },
      {
        secNum: "3",
        title: "Theory Questions",
        badgeText: "Web, Algorithms & React",
        questions: [
          "What is React?",
          "What is stateless REST and what is its use?",
          "How Quick Sort works and how it can be optimized by arranging the elements?",
          "How time complexity can be decreased?",
          "How Binary Search works?",
          "What is useRef?",
        ],
      },
      {
        secNum: "4",
        title: "SQL",
        badgeText: "Database Queries",
        questions: ["Write query for 5th highest salary."],
      },
      {
        secNum: "5",
        title: "HR Questions",
        badgeText: "Behavioral Assessment",
        questions: ["Why should we hire you?"],
      },
    ],
  });
}

async function generateInterview5Pdf() {
  return await createInterviewExperiencePdf16x9({
    experienceNum: 5,
    subtitle: "Technical Interview Rounds, Candidate Questions & Curated Topic Checklist",
    aboutText:
      "Compiles reported interview questions and core technical topics asked during the Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) interview process, organized by domain.",
    sections: [
      {
        secNum: "1",
        title: "Wingspan Live Coding",
        badgeText: "Live Coding | Platform Task",
        questions: [
          "Assign Cookies with Parity Constraint: Assign cookies to children while satisfying their greed requirements and ensuring that the cookie size and child's greed have the same parity.",
          "Count Equal Element Pairs Within Distance K: Given an array and an integer K, count all pairs of indices (i, j) satisfying i < j, arr[i] = arr[j] and j - i <= K.",
        ],
      },
      {
        secNum: "2",
        title: "Data Structures and Algorithms",
        badgeText: "Strings & Arrays",
        questions: [
          "Generate all subsequences of a given string.",
          "Product of Array Except Self.",
        ],
      },
      {
        secNum: "3",
        title: "DBMS and SQL",
        badgeText: "Multi-Table Query Analytics",
        questions: [
          "Given a Products table and a Transactions table, write an SQL query to calculate the number of successful transactions for each department on each date.",
        ],
      },
      {
        secNum: "4",
        title: "Cloud Computing and DevOps",
        badgeText: "Cloud & Containers",
        questions: [
          "What is AWS?",
          "What is Docker?",
          "How would you troubleshoot server connection issues?",
        ],
      },
      {
        secNum: "5",
        title: "Artificial Intelligence",
        badgeText: "RAG & Agent Architecture",
        questions: [
          "What is Retrieval-Augmented Generation (RAG)?",
          "What is a vector database?",
          "How would you implement human-in-the-loop functionality in AI agents?",
        ],
      },
      {
        secNum: "6",
        title: "JavaScript",
        badgeText: "Asynchronous Runtime",
        questions: ["How does JavaScript handle concurrency?"],
      },
    ],
  });
}

async function main() {
  console.log("Generating Infosys SP/DSE Interview Experience 4 & 5 PDFs...");
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  const bytes4 = await generateInterview4Pdf();
  fs.writeFileSync(path.resolve(protectedNotesDir, "Infosys_SP_DSE_Interview_Experience_4.pdf"), bytes4);
  fs.writeFileSync(path.resolve(companyDir, "Infosys_SP_DSE_Interview_Experience_4.pdf"), bytes4);
  console.log(`Saved Experience 4 (${(bytes4.length / 1024).toFixed(1)} KB)`);

  const bytes5 = await generateInterview5Pdf();
  fs.writeFileSync(path.resolve(protectedNotesDir, "Infosys_SP_DSE_Interview_Experience_5.pdf"), bytes5);
  fs.writeFileSync(path.resolve(companyDir, "Infosys_SP_DSE_Interview_Experience_5.pdf"), bytes5);
  console.log(`Saved Experience 5 (${(bytes5.length / 1024).toFixed(1)} KB)`);
}

main().catch((err) => {
  console.error("Failed to generate PDFs:", err);
  process.exit(1);
});
