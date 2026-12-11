import fs from "fs";
import path from "path";
import { createInterviewExperiencePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

const EXPERIENCES = [
  {
    experienceNum: 11,
    subtitle: "10 December 2026 | Wingspan Coding & Technical Interview Questions",
    aboutText:
      "Compiles candidate-reported details from the 10 December 2026 Infosys SP/DSE interview process, including both Wingspan live coding problems (Tyres and Ledgers, Task Completion with Cooling Period) and technical interview topics.",
    sections: [
      {
        secNum: "1",
        title: "Wingspan Q1: Tyres and Ledgers",
        badgeText: "10 Dec 2026 | Greedy",
        entries: [
          {
            type: "note",
            text: "Interview Date: 10 December 2026 | Platform: Wingspan (30-min round to solve at least 1 of 2 questions).",
          },
          "Problem Description: Given N ledgers, limit K items per level, and array freq[] of size N, minimize total cost when grouping up to K items per level with increasing multipliers 1, 2, 3, ...",
          "Sample 1 Input: N = 5, K = 2, freq = [10, 20, 30, 40, 50]  |  Sample 1 Output: 220",
          "Sample 2 Input: N = 3, K = 3, freq = [10, 10, 10]  |  Sample 2 Output: 30",
        ],
      },
      {
        secNum: "2",
        title: "Wingspan Q2: Task Completion with Cooling Period",
        badgeText: "Greedy | Deadlines",
        entries: [
          "Problem Description: Given N tasks, streak limit C, and deadlines d[] starting at time = 1. Complete at most C tasks consecutively (each increments time by 1). On reaching streak C, cooldown triggers (streak resets to 0 and time increments by 1). Tasks need current_time <= d[i]. Return max tasks completed.",
          "Sample Input: N = 4, C = 2, d = [2, 2, 4, 4]  |  Sample Output: 3",
        ],
      },
      {
        secNum: "3",
        title: "Java, Python & OOPs",
        badgeText: "Languages & Design",
        entries: [
          "Discuss core OOPs principles and their real-world implementation.",
          "Compare Java and Python across runtime architecture, typing, and memory management.",
        ],
      },
      {
        secNum: "4",
        title: "DSA, DBMS & SQL",
        badgeText: "Core CS & Queries",
        entries: [
          "Explain DSA logic and complexity choices from the Wingspan problems.",
          "Write SQL queries and explain database normalization and ACID properties.",
        ],
      },
      {
        secNum: "5",
        title: "Generative AI & Machine Learning",
        badgeText: "AI / ML Resume",
        entries: [
          "Discuss ML model evaluation metrics (such as accuracy and recall) and NLP workflows.",
          "Explain Large Language Models (LLMs) and Generative AI fundamentals based on your projects.",
        ],
      },
    ],
  },
  {
    experienceNum: 12,
    subtitle: "3 December 2026 | Wingspan Stock Parity & Backend Security Interview",
    aboutText:
      "Compiles candidate-reported questions from the 3 December 2026 Infosys SP/DSE process covering Stock Buy and Sell with Parity Constraints, linked lists, internship experience, OTP rate limiting, JWT, bcrypt, CAP theorem, Docker, and AI.",
    sections: [
      {
        secNum: "1",
        title: "Wingspan: Stock Buy and Sell with Parity Constraints",
        badgeText: "3 Dec 2026 | Reconstructed",
        entries: [
          {
            type: "note",
            text: "Interview Date: 3 December 2026 | Exact full prompt was reconstructed from candidate summary; sample below is illustrative.",
          },
          "[Reconstructed Statement] Given daily stock prices[], buy once on day i and sell once on later day j (i < j) to maximize profit prices[j] - prices[i] (or 0 if none), under the parity rule that buy and sell prices must have opposite parity (odd/even).",
          "[Illustrative Sample] Input: prices = [3, 8, 5, 10, 4]  |  Output: 7",
        ],
      },
      {
        secNum: "2",
        title: "DSA & Internship Discussion",
        badgeText: "Linked List & Work",
        entries: [
          "Solve and explain Linked List operations (reversal, cycle detection, and pointer traversal).",
          "Discuss your internship work, engineering contributions, and technical problem-solving challenges.",
        ],
      },
      {
        secNum: "3",
        title: "OTP Verification, JWT & Security",
        badgeText: "Backend & Auth",
        entries: [
          "How do you handle users repeatedly clicking Resend OTP and prevent direct API abuse via Postman or curl?",
          "Where should a JWT be stored securely on the client side (HttpOnly cookies vs browser storage) and why?",
          "Why is bcrypt preferred over plaintext storage, reversible encryption, or plain hashes for passwords?",
        ],
      },
      {
        secNum: "4",
        title: "CAP Theorem, Docker & AI",
        badgeText: "Systems, Containers & AI",
        entries: [
          "Explain the CAP Theorem (Consistency, Availability, Partition Tolerance) and distributed trade-offs.",
          "What is Docker and how do containers improve application packaging and deployment?",
          "Discuss Artificial Intelligence concepts aligned with your resume experience.",
        ],
      },
    ],
  },
  {
    experienceNum: 13,
    subtitle: "4 December 2026 (Hyderabad) | Lemonade VIP & Full-Stack Technical Round",
    aboutText:
      "Compiles candidate-reported details from the 4 December 2026 Infosys SP/DSE off-campus interview in Hyderabad (Vardhaman College), covering Lemonade Change with VIP Customers and DSA, SQL, DBMS, OOPs, and AI topics.",
    sections: [
      {
        secNum: "1",
        title: "Wingspan: Lemonade Change with VIP Customers",
        badgeText: "4 Dec 2026 | Hyderabad",
        entries: [
          {
            type: "note",
            text: "Interview Date: 4 December 2026 | Location: Hyderabad (Vardhaman College Off-Campus Drive). Exact output format reconstructed.",
          },
          "[Reconstructed Statement] Customers pay for Rs. 5 lemonade with bills[i] (5, 10, or 20) and have type[i] in {VIP, Normal}. Starting with 0 change, if a VIP customer cannot be given change return -1; if a Normal customer cannot be given change, skip them. Return total customers served (or -1 on VIP failure).",
          "[Illustrative Sample] Input: bills = [5, 20, 10], types = [VIP, Normal, VIP]  |  Output: 2",
        ],
      },
      {
        secNum: "2",
        title: "Data Structures and Algorithms",
        badgeText: "Lists, BST & HashMap",
        entries: [
          "Explain Linked List operations and node pointer manipulation.",
          "Discuss Binary Search Tree (BST) structure, search, and traversal properties.",
          "Check if two strings are Anagrams using frequency counting with a HashMap.",
          "Explain how a HashMap works internally (hashing, collisions, and lookup complexity).",
        ],
      },
      {
        secNum: "3",
        title: "SQL, DBMS & OOPs",
        badgeText: "Databases & Design",
        entries: [
          "Write practical SQL queries involving customer/location or transactional tables.",
          "Explain ACID properties and normalization principles in DBMS.",
          "Discuss core OOPs concepts and their application in code design.",
        ],
      },
      {
        secNum: "4",
        title: "Artificial Intelligence",
        badgeText: "AI Discussion",
        entries: [
          "Answer conceptual questions on Artificial Intelligence and project applications.",
        ],
      },
    ],
  },
  {
    experienceNum: 14,
    subtitle: "Reported 6 December 2026 | Wingspan Coding & Rapid-Fire Technical Round",
    aboutText:
      "Compiles the candidate report shared on 6 December 2026 detailing an intense rapid-fire Infosys SP/DSE technical interview spanning Wingspan coding, System Design, Graphs, MST, Heaps, Hashing, Trees, SQL, and Operating Systems.",
    sections: [
      {
        secNum: "1",
        title: "Interview Overview & Wingspan Coding",
        badgeText: "Reported 6 Dec 2026",
        entries: [
          {
            type: "note",
            text: "Reported Date: 6 December 2026 | Platform: Wingspan + Rapid-Fire Technical Panel.",
          },
          "After introductions, the candidate logged into the Wingspan portal to solve a timed coding problem, followed by discussion on code optimization and SQL queries.",
          "The exact Wingspan coding problem statement was not disclosed in the candidate report.",
        ],
      },
      {
        secNum: "2",
        title: "Project Architecture & System Design",
        badgeText: "HLD & Workflows",
        entries: [
          "Explain System Design concepts and scalability considerations.",
          "Walk through the end-to-end architecture and workflow of your previous projects.",
        ],
      },
      {
        secNum: "3",
        title: "Rapid-Fire Data Structures & Algorithms",
        badgeText: "Graphs, MST, Heaps & Trees",
        entries: [
          "How do you detect a cycle in a Graph?",
          "Detect a cycle in a Linked List using slow and fast pointers.",
          "Explain Minimum Spanning Tree (MST) concepts and algorithms.",
          "Explain the internal mechanics and implementation of Heaps and Hashing.",
          "Discuss Tree data structures and traversals.",
        ],
      },
      {
        secNum: "4",
        title: "SQL & Operating Systems",
        badgeText: "Queries & OS Internals",
        entries: [
          "Write and optimize SQL queries as part of the technical follow-up.",
          "Discuss Operating Systems fundamentals (Processes vs Threads, Mutex vs Semaphore, Deadlocks, CPU Scheduling, and Paging).",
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
