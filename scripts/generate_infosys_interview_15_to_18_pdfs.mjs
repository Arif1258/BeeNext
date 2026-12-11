import fs from "fs";
import path from "path";
import { createInterviewExperiencePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

const EXPERIENCES = [
  {
    experienceNum: 15,
    subtitle: "Reported 9 December 2026 | Wingspan, Pen-and-Paper Coding & Technical Interview",
    aboutText:
      "Compiles candidate-reported details (reported 9 Dec 2026, resulting in DSE selection) covering OA/offline rounds, Wingspan coding, pen-and-paper LC 1312, and SQL, DBMS, OS, DSA, CN, and System Design questions.",
    sections: [
      {
        secNum: "1",
        title: "OA, Wingspan & Pen-and-Paper Coding",
        badgeText: "DSA & Coding Rounds",
        entries: [
          {
            type: "note",
            text: "Reported 9 December 2026 | Duration: ~1 hr Technical Interview | Outcome: Selected for Digital Specialist Engineer (DSE).",
          },
          "Reported Round 1 OA Topics: Q1 Sliding Window / Two Pointers; Q2 DP Min-Cost Tiling (widths 1, 2, 3); Q3 3D DP Grid Two Walkers / Cherry Pickup.",
          "Reported Round 2 Offline Assessment (15/48 test cases): Q1 Min Rounds to Complete Tasks (LC 2244); Q2 Water Transfer with Pipe Costs; Q3 Lexicographically Smallest Grid Path with One Slip; Q4 unsolved.",
          "Wingspan Coding (Interview): Candidate chose 1 of 2 options (an array-based mathematical problem) and passed 12/12 test cases. Exact problem statement was not disclosed.",
          {
            type: "subheading",
            text: "Pen-and-Paper Coding: Minimum Insertion Steps to Make a String Palindrome (LC 1312)",
          },
          "[Reconstructed Statement]: Given a string s, in one step you can insert any character at any index of s. Return the minimum number of steps needed to make s a palindrome.",
          "[Illustrative Sample 1]: Input: s = \"zzazz\"  |  Output: 0",
          "[Illustrative Sample 2]: Input: s = \"mbadm\"  |  Output: 2",
          "[Illustrative Sample 3]: Input: s = \"leetcode\"  |  Output: 5",
        ],
      },
      {
        secNum: "2",
        title: "SQL & DBMS Questions",
        badgeText: "Queries & Normalization",
        entries: [
          "SQL Query: Write an SQL query to find duplicate names or IDs in a table.",
          "SQL Query: Write an SQL query to delete duplicate records from a table.",
          "DBMS: Explain the difference between WHERE and HAVING clauses.",
          "DBMS: Explain Boyce-Codd Normal Form (BCNF).",
          "DBMS: Differentiate between Primary Key and Candidate Key.",
        ],
      },
      {
        secNum: "3",
        title: "OS, DSA, Networks & System Design",
        badgeText: "Core CS & Design",
        entries: [
          "Operating Systems: Explain CPU Scheduling concepts and how Round Robin scheduling works.",
          "DSA: Compare general Trees, Binary Search Trees (BST), and B-Trees.",
          "Computer Networks: Explain Transport Layer protocols and their characteristics.",
          "System Design: Discuss basic System Design principles and provide a high-level system design overview.",
        ],
      },
    ],
  },
  {
    experienceNum: 16,
    subtitle: "2 December 2026 | Hyderabad | Wingspan Review, SQL & Core CS",
    aboutText:
      "Compiles candidate-reported details from the 2 December 2026 Infosys SP/DSE campus drive at Vardhaman Engineering College, Hyderabad, covering Wingspan coding approaches, SQL, AVL Trees, Graph Shortest Path, and backend concepts.",
    sections: [
      {
        secNum: "1",
        title: "Wingspan Coding Review & Approach",
        badgeText: "2 Dec 2026 | Hyderabad",
        entries: [
          {
            type: "note",
            text: "Interview Date: 2 December 2026 | Location: Vardhaman Engineering College, Hyderabad | Panel emphasis: DSA & Core CS fundamentals.",
          },
          "Wingspan Question 1 (Sorting and Two Pointers): Exact problem statement was not disclosed. Candidate solved it using Sorting followed by Two Pointers.",
          "Wingspan Question 2 (Odd-Even Logic): Exact problem statement was not disclosed. Candidate solved it using odd-even parity logic.",
          "Follow-up Discussion: Explain the implemented logic for both problems and propose alternative approaches.",
        ],
      },
      {
        secNum: "2",
        title: "DSA: AVL Trees & Graph Shortest Path",
        badgeText: "Trees & Graphs",
        entries: [
          "AVL Trees: Questions on AVL tree concepts, self-balancing properties, and rotations.",
          "Graph Shortest Path (Reported Question): Find the shortest path from node 0 to all other nodes in a graph, write pseudocode, and explain the approach.",
          "[Reconstructed Statement]: Given V vertices (0 to V - 1) and directed weighted edges [u, v, w] with w >= 0, compute the shortest distance from node 0 to every vertex (-1 if unreachable).",
          "[Illustrative Sample]: Input: V = 4, edges = [[0,1,4], [0,2,1], [2,1,2], [1,3,1]]  |  Output: [0, 3, 1, 4]",
        ],
      },
      {
        secNum: "3",
        title: "SQL, Networks & Backend Concepts",
        badgeText: "Queries, CN & Servlets",
        entries: [
          "SQL (HackerRank-style): Write a query involving GROUP BY, ORDER BY, and string manipulation functions.",
          "Computer Networks: Core networking fundamentals discussed in the interview.",
          "Backend Flow: Explain how an authentication or request token reaches the backend server.",
          "Java Backend: Questions on Servlets and their role in request handling.",
        ],
      },
    ],
  },
  {
    experienceNum: 17,
    subtitle: "2 December 2026 (Reported 8 Dec 2026) | Live Coding, SQL, React & Python",
    aboutText:
      "Compiles candidate-reported details from the 2 December 2026 interview (reported 8 Dec 2026), covering OA background, live coding format, 9th highest salary SQL query with duplicate handling, React/npm, and Python.",
    sections: [
      {
        secNum: "1",
        title: "Assessment & Live Coding Round",
        badgeText: "2 Dec 2026 | Live IDE",
        entries: [
          {
            type: "note",
            text: "Interview Date: 2 December 2026 (Reported 8 December 2026) | OA Background: Solved 1 coding question (12/12 test cases).",
          },
          "Live Coding Format: Evaluated live coding approach on the IDE/platform (~20-25 min format), focusing on problem breakdown, edge cases, and time/space complexity analysis.",
          "Note: The exact live coding problem statement was not disclosed in the candidate report.",
        ],
      },
      {
        secNum: "2",
        title: "SQL Query: Ninth-Highest Salary",
        badgeText: "SQL & Duplicates",
        entries: [
          "SQL Query (Reported): Write an SQL query to find the 9th highest salary from an employee/salary table.",
          "Follow-up (Reported): How should your SQL query handle duplicate salaries accurately?",
        ],
      },
      {
        secNum: "3",
        title: "DSA & Python Questions",
        badgeText: "Trees & Python",
        entries: [
          "Trees: Differentiate between a Binary Search Tree (BST) and a Balanced Tree.",
          "Python: Explain the difference between == and is operators in Python with code examples.",
        ],
      },
      {
        secNum: "4",
        title: "React, npm & Version Control",
        badgeText: "Frontend & Tooling",
        entries: [
          "React Basics: What is React, and why is it useful for building applications?",
          "State Management: Explain state in React, useContext hook, and alternatives to useContext (such as Redux, including explaining the Redux workflow with diagrams).",
          "Dependencies: Differentiate between package.json and package-lock.json.",
          "Tooling & Git: What is npm, how do global npm installations work, and explain Git and GitHub workflows.",
        ],
      },
    ],
  },
  {
    experienceNum: 18,
    subtitle: "Reported 7 October 2026 | Wingspan Coding, Coin Change, CS & Cloud/AI",
    aboutText:
      "Compiles candidate-reported details from the 7 October 2026 Infosys SP/DSE experience, covering Wingspan coding (Pair Sum, Zero Sum Pair), live Coin Change problem solving, CS fundamentals, SAP Fiori, AWS vs. Azure, Node-cron, and AI/ML.",
    sections: [
      {
        secNum: "1",
        title: "Wingspan Coding Round (2 Questions)",
        badgeText: "7 Oct 2026 | Two Pointers",
        entries: [
          {
            type: "note",
            text: "Reported Date: 7 October 2026 | Q1: Pair Sum (all test cases passed) | Q2: Zero Sum Pair (hidden test cases failed).",
          },
          {
            type: "subheading",
            text: "Wingspan Q1: Pair Sum using Two Pointers",
          },
          "[Reconstructed Statement]: Given a sorted integer array nums and an integer target, determine whether there exists a pair of distinct indices i < j such that nums[i] + nums[j] == target (exact Wingspan phrasing undisclosed).",
          "[Illustrative Sample]: Input: nums = [1, 2, 4, 6, 8, 9], target = 10  |  Output: true (pair 1 + 9 or 2 + 8)",
          {
            type: "subheading",
            text: "Wingspan Q2: Zero Sum Pair",
          },
          "[Reconstructed Statement]: Given an integer array arr, find unique pairs of values (a, b) from distinct elements whose sum equals 0, handling duplicate values and multiple zeros cleanly (exact Wingspan phrasing undisclosed).",
          "[Illustrative Sample 1]: Input: arr = [4, -3, 2, 3, 1]  |  Output: [[-3, 3]]",
          "[Illustrative Sample 2]: Input: arr = [0, 0, 1]  |  Output: [[0, 0]]",
        ],
      },
      {
        secNum: "2",
        title: "Interactive Problem Solving: Coin Change",
        badgeText: "Min Coins | Live",
        entries: [
          "Reported Topic: Coin Change - Minimum Number of Coins (discussed recursive take/not-take approach, edge cases, and pseudocode with the interviewer).",
          "[Reconstructed Statement]: Given integer array coins[] representing available coin denominations (unlimited supply) and a target amount, return the minimum number of coins required to form amount, or -1 if impossible.",
          "[Illustrative Sample 1]: Input: coins = [1, 2, 5], amount = 11  |  Output: 3 (5 + 5 + 1)",
          "[Illustrative Sample 2]: Input: coins = [2], amount = 3  |  Output: -1",
        ],
      },
      {
        secNum: "3",
        title: "Core CS Fundamentals",
        badgeText: "DBMS, OS, CN, OOP, API",
        entries: [
          "DBMS: Explain Database Normalisation forms and purpose.",
          "Operating Systems: Explain Deadlock conditions, prevention, and handling.",
          "Computer Networks: Explain the OSI Model layers and how a Firewall works.",
          "OOPs: Explain Encapsulation, Inheritance, and Method Overloading vs. Method Overriding.",
          "APIs: Explain REST API concepts and core principles.",
        ],
      },
      {
        secNum: "4",
        title: "Resume: SAP Fiori, AWS, Azure, Node-cron & AI/ML",
        badgeText: "Cloud, Dev & AI",
        entries: [
          "SAP & Stack: Questions on SAP Fiori and the project tech stack listed on the resume.",
          "Cloud Services: Explain AWS EC2, AWS S3, AWS Fargate, and AWS RDS; compare AWS vs. Azure.",
          "Job Scheduling: Explain Node-cron and write/interpret a Node-cron scheduling expression.",
          "AI / ML & Feedback: Discuss AI/ML projects and Large Language Models (LLMs); interviewer suggested exploring LLMs and RAG further.",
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
