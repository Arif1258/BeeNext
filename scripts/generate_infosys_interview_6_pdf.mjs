import fs from "fs";
import path from "path";
import { createInterviewExperiencePdf16x9 } from "./lib/infosys16x9Renderer.mjs";

async function generateInterview6Pdf() {
  return await createInterviewExperiencePdf16x9({
    experienceNum: 6,
    subtitle: "Technical Interview Rounds, Candidate Questions & Curated Topic Checklist",
    aboutText:
      "Compiles reported interview questions and core technical topics asked during the Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) interview process, organized by domain.",
    sections: [
      {
        secNum: "1",
        title: "DSA Round",
        badgeText: "Wingspan & Live Coding",
        entries: [
          {
            type: "note",
            text: "The candidate was given two DSA problems on the Wingspan portal, followed by another DSA problem during the technical discussion.",
          },
          { type: "subheading", text: "Wingspan Coding" },
          "Bit Manipulation - You have an array of integers, count bits 0 and 1 of every element, and if it is less than N (number of elements), it is a bad number; count the total number of bad numbers in the array.",
          { type: "subheading", text: "Reported coding question:" },
          "Longest Substring Without Repeating Characters",
          { type: "subheading", text: "Follow-up questions:" },
          "Explain the sliding window approach.",
          "Explain the time and space complexity of your solution.",
          "Explain a Binary Search Tree using preorder traversal.",
        ],
      },
      {
        secNum: "2",
        title: "SQL Round",
        badgeText: "Database Queries",
        entries: [
          {
            type: "note",
            text: "The candidate was asked to write three SQL queries involving the following concepts:",
          },
          "DENSE_RANK()",
          "GROUP BY",
          "ORDER BY",
          "Monthly salary-related data",
        ],
      },
      {
        secNum: "3",
        title: "Core Java",
        badgeText: "Java Internals & Design Patterns",
        entries: [
          "What is Garbage Collection in Java?",
          "What is the difference between Stack and Heap Memory?",
          "What is the difference between ArrayList and LinkedList?",
          "Explain the differences between JVM, JRE and JDK.",
          "What is the Singleton Design Pattern?",
          "How do you implement the Singleton Design Pattern in Java?",
        ],
      },
      {
        secNum: "4",
        title: "DBMS",
        badgeText: "Database Concepts",
        entries: [
          "What is the difference between a Primary Key and a Unique Key?",
          "Explain the ACID properties of a database.",
        ],
      },
      {
        secNum: "5",
        title: "Computer Fundamentals",
        badgeText: "Memory & Architecture",
        entries: [
          "What is caching?",
          "Why is caching required?",
          "What is the difference between Primary and Secondary Memory?",
          "Give examples of primary and secondary storage.",
        ],
      },
      {
        secNum: "6",
        title: "Generative AI",
        badgeText: "GenAI & RAG",
        entries: [
          "What is Generative AI?",
          "What is RAG (Retrieval-Augmented Generation)?",
        ],
      },
      {
        secNum: "7",
        title: "Project Discussion",
        badgeText: "Architecture & Implementation",
        entries: [
          {
            type: "note",
            text: "The interviewer conducted a detailed discussion about the candidate's final-year projects, covering:",
          },
          "Project architecture.",
          "Project implementation.",
          "Technologies used in the projects.",
        ],
      },
    ],
  });
}

async function main() {
  console.log("Generating Infosys SP/DSE Interview Experience 6 PDF...");
  const protectedNotesDir = path.resolve(process.cwd(), "protected_notes");
  const companyDir = path.resolve(protectedNotesDir, "company");
  fs.mkdirSync(companyDir, { recursive: true });

  const bytes6 = await generateInterview6Pdf();
  fs.writeFileSync(path.resolve(protectedNotesDir, "Infosys_SP_DSE_Interview_Experience_6.pdf"), bytes6);
  fs.writeFileSync(path.resolve(companyDir, "Infosys_SP_DSE_Interview_Experience_6.pdf"), bytes6);
  console.log(`Saved Experience 6 (${(bytes6.length / 1024).toFixed(1)} KB)`);
}

main().catch((err) => {
  console.error("Failed to generate PDF:", err);
  process.exit(1);
});
