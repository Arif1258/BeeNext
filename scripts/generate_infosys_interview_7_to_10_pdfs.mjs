import fs from "fs";
import path from "path";
import { createInterviewExperiencePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

const EXPERIENCES = [
  {
    experienceNum: 7,
    subtitle: "3 December 2026 | Wingspan Coding & Technical Interview Questions",
    aboutText:
      "Compiles candidate-reported details from the 3 December 2026 Infosys SP/DSE interview experience, covering the Wingspan coding round (Maximum Tasks with Mandatory Cooldown) and technical discussion questions.",
    sections: [
      {
        secNum: "1",
        title: "Interview Overview & Wingspan Coding",
        badgeText: "3 Dec 2026 | Wingspan",
        entries: [
          {
            type: "note",
            text: "Interview Date: 3 December 2026 | Platform: Wingspan + Conversational Technical Discussion.",
          },
          "The candidate solved Question 1 completely with all test cases passing and was transitioned midway through Question 2 into the technical interview.",
          { type: "subheading", text: "Wingspan Q1: Maximum Tasks with Mandatory Cooldown" },
          "Problem Description: A machine can process at most D tasks consecutively before requiring 1 unit of cooling time. Given D and arrival time slots arr[], each task takes 1 unit of processing time and cooling requires 1 unit. Find the maximum number of tasks that can be completed respecting arrival and cooling requirements.",
          "Rules: Process at most D tasks consecutively; after D consecutive tasks, insert 1 unit of mandatory cooldown before the next task.",
          "Sample Input: D = 2, arr = [1, 2, 3]  |  Sample Output: 3",
          { type: "subheading", text: "Wingspan Q2" },
          "Exact coding problem statement for the second Wingspan question was not disclosed in the candidate report.",
        ],
      },
      {
        secNum: "2",
        title: "DBMS and SQL",
        badgeText: "Indexing & Keys",
        entries: [
          "What is the difference between Clustered and Non-Clustered indexes?",
          "Discuss Object-Relational DBMS concepts, schemas, and normalization.",
          "Explain Candidate Keys, Composite Keys, and Foreign Keys with examples.",
          "Write SQL queries discussed during the database evaluation.",
        ],
      },
      {
        secNum: "3",
        title: "Operating Systems & Computer Networks",
        badgeText: "OS & Networking",
        entries: [
          "What is the difference between a Process and a Thread?",
          "Discuss CPU scheduling algorithms, deadlock conditions, and memory management.",
          "Explain the OSI model layers and the protocols used at each layer.",
          "What is the difference between a Session and a Socket?",
        ],
      },
      {
        secNum: "4",
        title: "Project & Resume Discussion",
        badgeText: "Architecture & Stack",
        entries: [
          "Draw and explain the architecture diagram of your project and how components interact.",
          "Why did you select specific tech stacks, frameworks, or databases over alternatives?",
          "Explain your individual contributions, module ownership, data flow, and edge-case handling.",
        ],
      },
    ],
  },
  {
    experienceNum: 8,
    subtitle: "11 December 2026 (Noida) | Wingspan Coding & Core CS Interview",
    aboutText:
      "Compiles candidate-reported details from the 11 December 2026 Infosys SP/DSE interview held in Noida, covering the Wingspan coding round outcomes and core CS questions across OOPs, APIs, SQL, OS, and Networking.",
    sections: [
      {
        secNum: "1",
        title: "Interview Overview & Wingspan Coding",
        badgeText: "11 Dec 2026 | Noida",
        entries: [
          {
            type: "note",
            text: "Interview Date: 11 December 2026 | Location: Noida | Platform: Wingspan.",
          },
          "The candidate was given two coding questions on the Wingspan platform: passed 8 out of 12 test cases on one problem, while test cases did not pass for the second problem.",
          "The exact coding problem statements were not disclosed in the candidate report.",
        ],
      },
      {
        secNum: "2",
        title: "Object-Oriented Programming (OOPs)",
        badgeText: "Core OOP Concepts",
        entries: [
          "Explain the four pillars of Object-Oriented Programming.",
          "What is the exact difference between Encapsulation and Abstraction?",
        ],
      },
      {
        secNum: "3",
        title: "APIs and REST Architecture",
        badgeText: "Web Services",
        entries: [
          "What are the different types of APIs?",
          "Explain the key features and principles of REST APIs.",
        ],
      },
      {
        secNum: "4",
        title: "SQL",
        badgeText: "Database Queries",
        entries: ["Write and explain an SQL query using the GROUP BY clause."],
      },
      {
        secNum: "5",
        title: "Operating Systems (OS)",
        badgeText: "Concurrency & Memory",
        entries: [
          "What is the difference between Multiprocessing and Multithreading?",
          "Compare Mutex and Semaphore synchronization mechanisms.",
          "What is Deadlock in Operating Systems?",
          "Explain Paging in OS memory management.",
        ],
      },
      {
        secNum: "6",
        title: "Computer Networking",
        badgeText: "Protocols & Browser Flow",
        entries: [
          "Explain step by step what networking protocols and events execute when you enter a URL (such as Google.com) in a browser.",
        ],
      },
    ],
  },
  {
    experienceNum: 9,
    subtitle: "11 December 2026 (Delhi) | Wingspan Coding & Technical Interview",
    aboutText:
      "Compiles candidate-reported details from the 11 December 2026 Infosys SP/DSE interview held in Delhi, documenting the Wingspan coding round and technical questions on System Design, AI/GenAI, React, JavaScript, and SQL.",
    sections: [
      {
        secNum: "1",
        title: "Interview Overview & Wingspan Coding",
        badgeText: "11 Dec 2026 | Delhi",
        entries: [
          {
            type: "note",
            text: "Interview Date: 11 December 2026 | Location: Delhi | Platform: Wingspan.",
          },
          "After clearing the online assessment cutoff, the candidate solved both Wingspan DSA coding problems during the interview within 17 minutes.",
          "The exact coding problem statements were not disclosed in the candidate report.",
        ],
      },
      {
        secNum: "2",
        title: "System Design",
        badgeText: "Design Fundamentals",
        entries: [
          "Explain foundational System Design concepts and key architectural definitions.",
        ],
      },
      {
        secNum: "3",
        title: "AI & Generative AI",
        badgeText: "GenAI Foundations",
        entries: [
          "Discuss general foundational questions covering Artificial Intelligence and Generative AI.",
        ],
      },
      {
        secNum: "4",
        title: "React & JavaScript",
        badgeText: "Frontend & Snippets",
        entries: [
          "What are React Hooks and how are they used?",
          "Explain closures in JavaScript.",
          "Determine the expected output of JavaScript output-based questions.",
        ],
      },
      {
        secNum: "5",
        title: "SQL",
        badgeText: "Window Functions",
        entries: [
          "What are SQL Window Functions? Explain their concept without writing full queries.",
        ],
      },
    ],
  },
  {
    experienceNum: 10,
    subtitle: "3 December 2026 (Hyderabad) | Wingspan Coding & Technical Interview",
    aboutText:
      "Compiles candidate-reported details from the 3 December 2026 Infosys SP/DSE interview in Hyderabad (Vardhaman College of Engineering), covering Wingspan coding, DBMS, FastAPI, REST APIs, React, HTTP, and C++ output questions.",
    sections: [
      {
        secNum: "1",
        title: "Interview Overview & Wingspan Coding",
        badgeText: "3 Dec 2026 | Hyderabad",
        entries: [
          {
            type: "note",
            text: "Interview Date: 3 December 2026 | Location: Vardhaman College of Engineering, Hyderabad | OA Date: 29 Nov 2026.",
          },
          "The interview began with the Wingspan coding round (requiring solving at least one coding question), followed by resume and core technical questioning.",
          "The exact Wingspan coding problem statements were not disclosed in the candidate report.",
        ],
      },
      {
        secNum: "2",
        title: "DBMS and SQL",
        badgeText: "Normalization & Commands",
        entries: [
          "Explain Boyce-Codd Normal Form (BCNF).",
          "What is the difference between DELETE and TRUNCATE in SQL?",
        ],
      },
      {
        secNum: "3",
        title: "FastAPI, REST APIs & HTTP",
        badgeText: "Backend & Protocols",
        entries: [
          "What is FastAPI and why is it used for Python backend APIs?",
          "What makes an API RESTful?",
          "Discuss standard HTTP methods and the difference between POST and PUT.",
        ],
      },
      {
        secNum: "4",
        title: "React",
        badgeText: "Frontend Concepts",
        entries: ["Explain state management approaches and concepts in React."],
      },
      {
        secNum: "5",
        title: "C++ Output-Based Questions",
        badgeText: "Code Tracing",
        entries: [
          { type: "subheading", text: "Determine the output of the following C++ snippet:" },
          "int a = 10; int &b = a; b = 50; cout << a;",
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
