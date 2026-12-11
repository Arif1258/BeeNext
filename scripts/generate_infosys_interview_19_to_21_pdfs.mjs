import fs from "fs";
import path from "path";
import { createInterviewExperiencePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

const EXPERIENCES = [
  {
    experienceNum: 19,
    subtitle: "4 December 2026 | Off-Campus SP Shortlist | Wingspan Cooldown & Technical",
    aboutText:
      "Compiles candidate-reported details from the 4 December 2026 Infosys SP/DSE off-campus experience (OA: 30/36 test cases across 3/4 attempted questions), featuring Wingspan coding (Maximum Processes with Mandatory Cooldown) and follow-up technical discussion.",
    sections: [
      {
        secNum: "1",
        title: "Wingspan Coding: Maximum Processes with Cooldown",
        badgeText: "4 Dec 2026 | Greedy",
        entries: [
          {
            type: "note",
            text: "Interview Date: 4 December 2026 | OA Background: Attempted 3 of 4 coding questions (30/36 test cases) -> shortlisted for Specialist Programmer.",
          },
          "Round Format: Two coding problems presented on Wingspan (~25-30 minutes) with the goal of solving at least one cleanly and explaining the logic.",
          "[Reconstructed Statement]: Given N processes (each requiring 1 unit of execution time starting at t = 1), deadlines[] where process i must finish by t <= deadlines[i], and integer K, find the maximum number of processes that can be completed.",
          "Rules: At most K processes can run consecutively. After running K processes in a row, a mandatory 1-unit cooldown interval resets the consecutive streak to 0.",
          "[Illustrative Sample 1]: Input: N = 4, K = 2, deadlines = [2, 2, 4, 4]  |  Output: 3",
          "[Illustrative Sample 2]: Input: N = 5, K = 2, deadlines = [1, 2, 3, 4, 5]  |  Output: 4",
        ],
      },
      {
        secNum: "2",
        title: "Technical Interview & Project Discussion",
        badgeText: "Core CS & Projects",
        entries: [
          "Projects: Explain the architecture, tech stack, and technical design decisions behind the projects listed on your resume.",
          "Core CS & Databases: Technical discussion covering OOPs concepts, DBMS/SQL queries, and Operating Systems fundamentals.",
          "Note: Specific verbatim technical interview questions beyond the live coding round and topic summary were not itemized in the candidate report.",
        ],
      },
    ],
  },
  {
    experienceNum: 20,
    subtitle: "Published 4 December 2026 | Wingspan Matrix Transpose, SQL, DSA, Design & AI/RAG",
    aboutText:
      "Compiles reported questions from the 4 December 2026 secondary student interview report (RK Tech Edge), covering the 20-minute Wingspan live coding round (In-Place Matrix Transpose), SQL Joins, QuickSort, Binary Trees/BST, Dynamic Programming, System Design, Generative AI, and RAG.",
    sections: [
      {
        secNum: "1",
        title: "Wingspan Coding: In-Place Matrix Transpose",
        badgeText: "4 Dec 2026 | Secondary Report",
        entries: [
          {
            type: "note",
            text: "Published 4 December 2026 (Secondary Report via RK Tech Edge) | Platform: Wingspan (2 questions, 20-minute time limit; interview continued even when initial coding remained incomplete).",
          },
          "Reported Coding Question 1: In-Place Matrix Transpose - Compute the transpose of a square N x N matrix in O(N^2) time and O(1) extra space.",
          "[Illustrative Sample]: Input: matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]  |  Output: [[1, 4, 7], [2, 5, 8], [3, 6, 9]]",
          "Coding Process Follow-ups: Clarify input, output, constraints, and algorithm before coding; compare laptop-based coding vs. pen-and-paper coding.",
          "Note: The second Wingspan coding problem statement was not disclosed in the report.",
        ],
      },
      {
        secNum: "2",
        title: "SQL, DBMS & DSA Questions",
        badgeText: "Queries, Sorting & DP",
        entries: [
          "SQL Queries: Write and explain queries using LEFT JOIN, GROUP BY, COALESCE, subqueries, and aggregate functions.",
          "QuickSort: Analyze best-case, average-case, and worst-case time complexities of QuickSort.",
          "Binary Trees & BST: Differentiate between a Binary Tree and a Binary Search Tree (BST), and explain BST Inorder Traversal.",
          "Dynamic Programming: Explain Overlapping Subproblems and Optimal Substructure.",
        ],
      },
      {
        secNum: "3",
        title: "System Design, Generative AI, RAG & Projects",
        badgeText: "Design, AI & Resume",
        entries: [
          "System Design: Discuss System Design approaches for Large File Handling and Rate Limiting.",
          "Generative AI & RAG: Explain core concepts of Artificial Intelligence, Generative AI, and Retrieval-Augmented Generation (RAG).",
          "Core CS & Projects: Questions on OOPs, DBMS, Operating Systems, and project-based technical architecture from the resume.",
        ],
      },
    ],
  },
  {
    experienceNum: 21,
    subtitle: "November 2026 | Live Coding, Operating Systems, AWS & DevOps (Anonymized)",
    aboutText:
      "Compiles candidate-reported details from the November 2026 DSE/SP onsite interview (AI-anonymized and lightly edited secondary report via Interview Query / PracHub #36701), covering a 25-minute live medium-hard coding round, AWS CV questions, Operating Systems, and DevOps.",
    sections: [
      {
        secNum: "1",
        title: "Screening & Live Coding Round",
        badgeText: "Nov 2026 | Anonymized Report",
        entries: [
          {
            type: "note",
            text: "Reported Nov 2026 (Secondary Report via PracHub #36701 | Source: Interview Query, AI-anonymized & lightly edited) | Outcome: Rejected | Screening: Cleared ~2 online questions.",
          },
          "Live Coding Format: Given two LeetCode medium-hard live coding problems involving multiple data structures on the browser portal; asked to solve one within 25 minutes (~15 minutes lost to slow portal loading).",
          "Note: The exact live coding problem statements were not disclosed in the anonymized report.",
        ],
      },
      {
        secNum: "2",
        title: "Operating Systems, AWS & DevOps Questions",
        badgeText: "Core OS, Cloud & DevOps",
        entries: [
          "AWS (Resume-Based): Technical questions on AWS concepts and services listed on the candidate's CV.",
          "Operating Systems (Out-of-Resume): Unexpected conceptual and advanced questions on Operating Systems even though OS was not listed on the resume.",
          "DevOps (Out-of-Resume): Advanced technical questions on DevOps concepts asked independently of the resume (interviewer did not review the resume).",
          "Note: Specific verbatim OS, AWS, and DevOps questions were not itemized in the anonymized secondary report.",
        ],
      },
    ],
  },
];

async function main() {
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  for (const exp of EXPERIENCES) {
    console.log(`Generating Infosys SP/DSE Interview Experience ${exp.experienceNum} PDF...`);
    const pdfBytes = await createInterviewExperiencePdf16x9(exp);
    const filename = `Infosys_SP_DSE_Interview_Experience_${exp.experienceNum}.pdf`;
    fs.writeFileSync(path.resolve(protectedNotesDir, filename), pdfBytes);
    fs.writeFileSync(path.resolve(companyDir, filename), pdfBytes);
    console.log(`Saved ${filename} (${(pdfBytes.length / 1024).toFixed(1)} KB)`);
  }
}

main().catch((err) => {
  console.error("Failed to generate Interview Experience PDFs:", err);
  process.exit(1);
});
