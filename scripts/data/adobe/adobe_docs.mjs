/**
 * Adobe Interview Experiences (7 unique genuine PDFs; 1 compensation-only TUF post skipped)
 * Product Intern (1 — FREE), CS1 (2), MTS / MTS-2 (3), SDE-3 (1)
 * Simple English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO_DEFAULTS = {
  companyName: "Adobe",
  logoChar: "A",
  brandA: "ADO",
  brandB: "BE",
  headerPrefix: "ADOBE",
};

export const ADOBE_DOCS = [
  // 1. Adobe Product Intern Interview Experience 1 (FREE — 1st Adobe PDF)
  {
    ...LOGO_DEFAULTS,
    filename: "Adobe_Product_Intern_Interview_Experience_1.pdf",
    logoSub: "INTERN TRACK",
    headerShort: "PRODUCT INTERN  EXP 1",
    pdfSubject: "Adobe Product Intern Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Adobe Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Adobe Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ADOBE INTERNSHIP",
    title: "Adobe Product Intern Interview Experience 1",
    subtitle: "Product Intern  |  OA (3 Coding + 16 MCQs) + Technical Interview",
    reportTypeBadge: "PUBLIC REPORT  |  2 ROUNDS  |  INTERN",
    coverStats: [
      { value: "Product Intern", label: "ROLE" },
      { value: "3 + 16", label: "OA CODE + MCQS" },
      { value: "2 Rounds", label: "OA + TECH" },
      { value: "Not Shared", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Adobe Product Intern interview experience. Zero answers, solutions, hints, or solution code. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ad1-oa", num: "01", label: "Round 1: Online Assessment", meta: "3 Code + 16 MCQ", isActual: true },
      { id: "ad1-ti", num: "02", label: "Round 2: Technical Interview", meta: "4 Areas", isActual: true },
      { id: "ad1-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ad1-oa",
        num: "1",
        title: "Round 1 — Online Assessment",
        subtitle: "Three easy-to-medium coding problems plus multiple-choice questions",
        isActual: true,
        badge: "ROUND 1: OA",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Reported Count & Scope"],
            widths: [30, 70],
            rows: [
              ["Coding Questions", "3 questions (Easy to Medium difficulty). Exact statements not disclosed."],
              ["Probability & Statistics", "15 MCQs covering probability, statistics, and related concepts."],
              ["Aptitude & Logical Reasoning", "Basic aptitude and logical reasoning MCQs (source listed 16 total MCQs alongside 15 Prob/Stat; exact split not clarified)."],
            ],
          },
        ],
      },
      {
        id: "ad1-ti",
        num: "2",
        title: "Round 2 — Technical Interview",
        subtitle: "Conversational round covering projects, API design, DSA, and CS fundamentals",
        isActual: true,
        badge: "ROUND 2: TECH",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Project Architecture",
                text: "Explain your project architecture. Why did you choose each technology in your stack, what does each one do, and how did you design and build the project?",
              },
              {
                num: "Q2",
                subLabel: "API Development",
                text: "Write an API, explain how you implemented it, and justify your API design choices.",
              },
              {
                num: "Q3",
                subLabel: "DSA — Linked List 1",
                text: "Detect a cycle (loop) in a linked list.",
              },
              {
                num: "Q4",
                subLabel: "DSA — Linked List 2",
                text: "Merge two sorted linked lists.",
              },
              {
                num: "Q5",
                subLabel: "CS Fundamentals",
                text: "Basic computer science fundamentals questions (exact wording not disclosed).",
              },
            ],
          },
        ],
      },
      {
        id: "ad1-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Adobe Product Intern Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/adobe-product-intern-interview-experience",
          },
        ],
      },
    ],
  },

  // 2. Adobe CS1 Interview Experience 1 (Bangalore)
  {
    ...LOGO_DEFAULTS,
    filename: "Adobe_CS1_Interview_Experience_1.pdf",
    logoSub: "CS1 TRACK",
    headerShort: "CS1  EXP 1",
    pdfSubject: "Adobe CS1 Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Adobe Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Adobe Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ADOBE CS1",
    title: "Adobe CS1 Interview Experience 1",
    subtitle: "Bangalore Hiring Drive  |  4 Rounds  |  HR Update Pending",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  PENDING",
    coverStats: [
      { value: "CS1", label: "ROLE" },
      { value: "Bangalore", label: "LOCATION" },
      { value: "4 Rounds", label: "TECH TO DIRECTOR" },
      { value: "Pending", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Adobe CS1 hiring drive in Bangalore. Zero answers, solutions, hints, or solution code. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ad2-ov", num: "01", label: "4-Round Overview", meta: "4 Rounds", isActual: true },
      { id: "ad2-q", num: "02", label: "Reported Questions & Design Topics", meta: "5 Items", isActual: true },
      { id: "ad2-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ad2-ov",
        num: "1",
        title: "4-Round Overview",
        subtitle: "Coding, system design, SQL, resume, and Director round",
        isActual: true,
        badge: "PENDING UPDATE",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Reported Focus"],
            widths: [26, 74],
            rows: [
              ["Round 1", "Resume and projects, followed by designing a cache."],
              ["Round 2", "2 coding problems, SQL questions, and system design concepts."],
              ["Round 3", "Resume, previous work, and conversational behavioral questions."],
              ["Round 4 (Director)", "Sales-related high-level system design (HLD) problem + behavioral discussion."],
            ],
          },
        ],
      },
      {
        id: "ad2-q",
        num: "2",
        title: "Reported Questions & Design Topics",
        subtitle: "Exact SQL queries and HLD prompt wording were not disclosed",
        isActual: true,
        badge: "ACTUAL ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Round 1 — Design",
                text: "How would you design a cache? Discuss basic architecture and how the cache behaves in different situations.",
              },
              {
                num: "Q2",
                subLabel: "Round 2 — Coding 1 & Follow-Up",
                text: "Count Collisions. Follow-up: Asteroid Collision.",
              },
              {
                num: "Q3",
                subLabel: "Round 2 — System Design Concept",
                text: "What is idempotency, why does it matter, and how would you handle repeated requests safely in a system?",
              },
              {
                num: "Q4",
                subLabel: "Round 2 — SQL",
                text: "SQL questions were asked (exact queries were not disclosed).",
              },
              {
                num: "Q5",
                subLabel: "Round 4 — Director HLD & Behavioral",
                text: "Sales-related high-level system design problem (exact prompt not disclosed), plus behavioral questions on past work experiences.",
              },
            ],
          },
        ],
      },
      {
        id: "ad2-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Adobe CS1 Bangalore Hiring Drive Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/adobe-cs1-bangalore-hiring-drive-interview-experience",
          },
        ],
      },
    ],
  },

  // 3. Adobe CS1 Interview Experience 2 (Java Backend)
  {
    ...LOGO_DEFAULTS,
    filename: "Adobe_CS1_Interview_Experience_2.pdf",
    logoSub: "CS1 JAVA TRACK",
    headerShort: "CS1  EXP 2",
    pdfSubject: "Adobe CS1 Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Adobe Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Adobe Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ADOBE CS1",
    title: "Adobe CS1 Interview Experience 2",
    subtitle: "CS1 Java Backend  |  2 Rounds (DSA, Backend, LLD)  |  LinkedIn Source",
    reportTypeBadge: "PUBLIC REPORT  |  2 ROUNDS  |  PENDING",
    coverStats: [
      { value: "CS1 Java", label: "ROLE" },
      { value: "2 Rounds", label: "DSA + LLD" },
      { value: "3 + 1 LLD", label: "PROBLEMS" },
      { value: "Pending", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Adobe CS1 Java Backend interview experience. Zero answers, solutions, hints, or solution code. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ad3-r1", num: "01", label: "Round 1: DSA + Backend Topics", meta: "2 Qs + Topics", isActual: true },
      { id: "ad3-r2", num: "02", label: "Round 2: DSA + File Processing LLD", meta: "2 Tasks", isActual: true },
      { id: "ad3-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ad3-r1",
        num: "1",
        title: "Round 1 — DSA & Backend Discussion",
        subtitle: "Two scheduling problems plus project and backend theory",
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Task Scheduling with Cooling Period",
                text: "Given an array of CPU tasks and a cooling period n, find the minimum number of intervals needed to complete all tasks. The same task cannot run again until at least n intervals have passed.",
              },
              {
                num: "Q2",
                subLabel: "Minimum Number of Meeting Rooms",
                text: "Given a list of meeting time intervals, find the minimum number of rooms needed so all meetings run without overlap.",
              },
              {
                num: "Q3",
                subLabel: "Backend & Project Discussion",
                text: "Topics discussed: current project and work experience, Kafka concepts, HTTP status codes, and other backend fundamentals.",
              },
            ],
          },
        ],
      },
      {
        id: "ad3-r2",
        num: "2",
        title: "Round 2 — DSA & Low-Level Design",
        subtitle: "String coding problem and extensible file processing framework",
        isActual: true,
        badge: "ROUND 2",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q4",
                subLabel: "DSA — String Problem",
                text: "Find the Longest Self-Contained Substring.",
              },
              {
                num: "Q5",
                subLabel: "LLD — Design a File Processing Framework",
                text: "Design a flexible framework that processes different file formats (such as CSV, JSON, and XML) through four stages: (1) Parsing — read file and extract data, (2) Validation — check if data is correct, (3) Transformation — apply required changes, and (4) Persistence — save processed data. New file formats should be easy to add without major changes to existing code. Discuss class structure, interfaces, responsibilities, and component interactions.",
              },
            ],
          },
        ],
      },
      {
        id: "ad3-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Adobe CS1 Java Backend Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/adobe-cs1-java-backend-interview-experience",
          },
        ],
      },
    ],
  },

  // 4. Adobe MTS Interview Experience 1 (C++, 3.4 YOE)
  {
    ...LOGO_DEFAULTS,
    filename: "Adobe_MTS_Interview_Experience_1.pdf",
    logoSub: "MTS C++ TRACK",
    headerShort: "MTS  EXP 1",
    pdfSubject: "Adobe MTS Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Adobe Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Adobe Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ADOBE MTS",
    title: "Adobe MTS Interview Experience 1",
    subtitle: "MTS C++  |  3.4 YOE  |  2 x 60-Min Technical Rounds  |  Rejected",
    reportTypeBadge: "PUBLIC REPORT  |  2 ROUNDS  |  REJECTED",
    coverStats: [
      { value: "MTS (C++)", label: "ROLE" },
      { value: "3.4 YOE", label: "EXPERIENCE" },
      { value: "2 x 60 min", label: "TECH ROUNDS" },
      { value: "Rejected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Adobe MTS C++ interview experience. Zero answers, solutions, hints, or solution code. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ad4-r1", num: "01", label: "Round 1: DSA, C++ & Puzzles (60 min)", meta: "6 Qs", isActual: true },
      { id: "ad4-r2", num: "02", label: "Round 2: C++ & LLD (60 min)", meta: "2 Tasks + Qs", isActual: true },
      { id: "ad4-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ad4-r1",
        num: "1",
        title: "Round 1 — DSA, C++ Fundamentals & Puzzles (60 min)",
        subtitle: "Binary tree check, C++ debugging questions, and two classic puzzles",
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "DSA", text: "Check if a binary tree is symmetrical." },
              {
                num: "Q2",
                subLabel: "C++ — Multiple Inheritance",
                text: "What happens when a class inherits from two base classes that share a method name? How do you resolve the ambiguity?",
              },
              {
                num: "Q3",
                subLabel: "C++ — Virtual Destructors",
                text: "Why should a base class have a virtual destructor when derived-class objects are deleted through a base-class pointer?",
              },
              {
                num: "Q4",
                subLabel: "C++ — Memory & Debugging",
                text: "How would you find and fix a memory leak or dangling pointer in a C++ program?",
              },
              {
                num: "Q5",
                subLabel: "Puzzle 1 — Poisoned Bottle",
                text: "Find 1 poisoned bottle among 1,000 identical bottles using the minimum number of prisoners or rats within a given time limit.",
              },
              {
                num: "Q6",
                subLabel: "Puzzle 2 — Defective Ball",
                text: "Given 8 balls where 1 weighs less than the others, find the defective ball in exactly 2 weighings.",
              },
            ],
          },
        ],
      },
      {
        id: "ad4-r2",
        num: "2",
        title: "Round 2 — C++ & Low-Level Design (60 min)",
        subtitle: "Core C++ topics plus two hands-on implementation tasks",
        isActual: true,
        badge: "ROUND 2",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q7",
                subLabel: "C++ Theory Topics",
                text: "Questions covering smart pointers, RAII, the Singleton pattern, constructors, and related C++ concepts.",
              },
              {
                num: "Q8",
                subLabel: "Coding Task 1 (~15 min)",
                text: "Implement the Singleton design pattern in C++.",
              },
              {
                num: "Q9",
                subLabel: "Coding Task 2 (~30 min)",
                text: "Implement Smart Pointers in C++ using low-level design.",
              },
            ],
          },
          {
            type: "bullets",
            items: ["Final outcome: Rejected."],
          },
        ],
      },
      {
        id: "ad4-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Adobe MTS C++ Interview Experience | 3.4 YOE | Rejected (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/adobe-mts-c-interview-experience-34-yoe-rejected",
          },
        ],
      },
    ],
  },

  // 5. Adobe MTS Interview Experience 2 (Remote)
  {
    ...LOGO_DEFAULTS,
    filename: "Adobe_MTS_Interview_Experience_2.pdf",
    logoSub: "MTS TRACK",
    headerShort: "MTS  EXP 2",
    pdfSubject: "Adobe MTS Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Adobe Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Adobe Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ADOBE MTS",
    title: "Adobe MTS Interview Experience 2",
    subtitle: "Remote Technical Round (50 min)  |  Arrays  |  Medium",
    reportTypeBadge: "PUBLIC REPORT  |  1 ROUND  |  NO UPDATE",
    coverStats: [
      { value: "MTS", label: "ROLE" },
      { value: "50 min", label: "REMOTE ROUND" },
      { value: "Medium", label: "DIFFICULTY" },
      { value: "No Update", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported remote Adobe MTS technical round. Sample inputs and constraints were not disclosed in the source. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ad5-r1", num: "01", label: "Technical Round 1 (50 min)", meta: "1 Problem", isActual: true },
      { id: "ad5-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ad5-r1",
        num: "1",
        title: "Technical Round 1 — Arrays (50 min)",
        subtitle: "Remote problem-solving round (medium difficulty)",
        isActual: true,
        badge: "ACTUAL ROUND",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Arrays Problem",
                text: "Subarray Product Less Than K. Candidate was expected to explain the approach clearly and check edge cases. Note: Exact constraints and sample input/output were not disclosed in the original report.",
              },
            ],
          },
          {
            type: "bullets",
            items: ["Final outcome: No final response received after this round."],
          },
        ],
      },
      {
        id: "ad5-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Adobe MTS Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/adobe-mts-interview-experience-remote-2025",
          },
        ],
      },
    ],
  },

  // 6. Adobe MTS Interview Experience 3 (MTS-2 Backend Java)
  {
    ...LOGO_DEFAULTS,
    filename: "Adobe_MTS_Interview_Experience_3.pdf",
    logoSub: "MTS-2 BACKEND",
    headerShort: "MTS-2  EXP 3",
    pdfSubject: "Adobe MTS Interview Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  Adobe Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Adobe Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ADOBE MTS-2",
    title: "Adobe MTS Interview Experience 3",
    subtitle: "MTS-2 Backend Java  |  3.3 YOE  |  4 Rounds  |  Rejected",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  REJECTED",
    coverStats: [
      { value: "MTS-2 Java", label: "ROLE" },
      { value: "3y 4m", label: "EXPERIENCE" },
      { value: "4 Rounds", label: "TECH TO DIRECTOR" },
      { value: "Rejected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Adobe MTS-2 Backend Java interview loop. All solution hints and candidate data-structure choices have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ad6-r12", num: "01", label: "Round 1 (DSA/Java) & Round 2 (Backend Design)", meta: "2 Rounds", isActual: true },
      { id: "ad6-r34", num: "02", label: "Round 3 (HM/HLD) & Round 4 (Director)", meta: "2 Rounds", isActual: true },
      { id: "ad6-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ad6-r12",
        num: "1",
        title: "Round 1 (DSA & Java) & Round 2 (Backend Design)",
        subtitle: "Intervals, caching, rate limiting, sparse matrices, and Java concurrency",
        isActual: true,
        badge: "ROUNDS 1 & 2",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "Round 1 — DSA", text: "Merge Overlapping Intervals." },
              { num: "Q2", subLabel: "Round 1 — Design", text: "Design an LFU Cache, followed by discussion on caching, databases, and SQL." },
              {
                num: "Q3",
                subLabel: "Round 2 — Backend Design",
                text: "Design a sliding-window rate limiter.",
                followUps: [
                  "How do you track requests per user?",
                  "How do you clean up expired entries?",
                  "How do you handle multiple application instances?",
                ],
              },
              {
                num: "Q4",
                subLabel: "Round 2 — Coding",
                text: "Sparse Matrix Multiplication. Discuss representation for large inputs and complexity in terms of non-zero elements.",
              },
              {
                num: "Q5",
                subLabel: "Round 2 — Java Concurrency",
                text: "Questions on locks, synchronization, and protecting shared state across threads.",
              },
            ],
          },
        ],
      },
      {
        id: "ad6-r34",
        num: "2",
        title: "Round 3 (HM & HLD) & Round 4 (Director)",
        subtitle: "Architecture review, URL Shortener, behavioral stories, and 2 coding tasks",
        isActual: true,
        badge: "ROUNDS 3 & 4",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q6",
                subLabel: "Round 3 — Hiring Manager & Project",
                text: "Walk through your current project's architecture, technical trade-offs, and difficult decisions. Why Adobe, and what do you want from your next role?",
              },
              {
                num: "Q7",
                subLabel: "Round 3 — System Design",
                text: "Design a URL Shortener (APIs, short-code generation, storage, collisions, caching, and scaling).",
              },
              {
                num: "Q8",
                subLabel: "Round 4 — Director Behavioral",
                text: "Situational questions on a production incident, past technology choices, and a disagreement with your manager.",
              },
              {
                num: "Q9",
                subLabel: "Round 4 — Coding 1",
                text: "Reverse the words in a file (compare trade-offs between different approaches).",
              },
              {
                num: "Q10",
                subLabel: "Round 4 — Coding 2",
                text: "Flip (invert) a Binary Search Tree, with follow-ups on reference updates and edge cases.",
              },
            ],
          },
          {
            type: "bullets",
            items: ["Final outcome: Rejected."],
          },
        ],
      },
      {
        id: "ad6-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Adobe MTS-2 Backend Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/adobe-mts-2-backend-interview-experience",
          },
        ],
      },
    ],
  },

  // 7. Adobe SDE-3 Interview Experience 1 (Selected)
  {
    ...LOGO_DEFAULTS,
    filename: "Adobe_SDE_3_Interview_Experience_1.pdf",
    logoSub: "SDE-3 TRACK",
    headerShort: "SDE-3  EXP 1",
    pdfSubject: "Adobe SDE-3 Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Adobe Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Adobe Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ADOBE SDE-3",
    title: "Adobe SDE-3 Interview Experience 1",
    subtitle: "5+ YOE  |  4 Remote Rounds (DSA, LLD, HM, Director)  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "SDE-3", label: "ROLE LEVEL" },
      { value: "5+ YOE", label: "EXPERIENCE" },
      { value: "4 Rounds", label: "MEDIUM" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Adobe SDE-3 selection process (via job portal). General prep advice and solution hints have been excluded. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ad7-ov", num: "01", label: "4-Round Schedule & Scope", meta: "Selected", isActual: true },
      { id: "ad7-q", num: "02", label: "Disclosed Coding Questions", meta: "5 Problems", isActual: true },
      { id: "ad7-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ad7-ov",
        num: "1",
        title: "4-Round Schedule & Scope",
        subtitle: "Remote interview loop lasting one to two weeks (medium difficulty)",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Duration & Reported Focus"],
            widths: [28, 72],
            rows: [
              ["Round 1: DSA", "60 min; 2 problem-solving questions."],
              ["Round 2: LLD", "60 min; low-level object-oriented design (exact prompt not disclosed)."],
              ["Round 3: Hiring Manager", "90 min; strings, backend development, and project discussion."],
              ["Round 4: Director", "60 min; behavioral questions, project discussion, and 1 design/coding question."],
            ],
          },
        ],
      },
      {
        id: "ad7-q",
        num: "2",
        title: "Disclosed Coding Questions",
        subtitle: "Exact constraints and sample inputs were not published in the report",
        isActual: true,
        badge: "ACTUAL QUESTIONS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "Round 1 — DSA", text: "Nested List Weight Sum." },
              { num: "Q2", subLabel: "Round 1 — DSA", text: "Valid Palindrome III." },
              { num: "Q3", subLabel: "Round 3 — HM (Strings)", text: "Better Compression of String." },
              { num: "Q4", subLabel: "Round 3 — HM (Strings)", text: "Compare Version Numbers." },
              { num: "Q5", subLabel: "Round 4 — Director", text: "LRU Cache (plus behavioral and project discussion)." },
            ],
          },
        ],
      },
      {
        id: "ad7-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Adobe SDE-3 Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/adobe-sde-3-interview-experience",
          },
        ],
      },
    ],
  },
];
