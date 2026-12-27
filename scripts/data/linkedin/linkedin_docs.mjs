/**
 * LinkedIn Interview Experiences (6 unique PDFs)
 * IC2 / Software Engineer (4 — 1st FREE), Senior / Staff Software Engineer (2)
 * Simple English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO = {
  companyName: "LinkedIn",
  logoChar: "in",
  brandA: "LINKED",
  brandB: "IN",
  headerPrefix: "LINKEDIN",
};

export const LINKEDIN_DOCS = [
  // 1. IC2 Apps — Full Loop (FREE — 1st LinkedIn PDF)
  {
    ...LOGO,
    filename: "LinkedIn_SWE_Interview_Experience_1.pdf",
    logoSub: "IC2 APPS",
    headerShort: "SWE  EXP 1",
    pdfSubject: "LinkedIn IC2 Apps Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  LinkedIn Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  LinkedIn Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  LINKEDIN IC2",
    title: "LinkedIn SWE Interview Experience 1",
    subtitle: "IC2 Apps  |  6 Stages (Screen, DSA, AI Coding, HM, Comm, HLD)  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  6 STAGES  |  SELECTED",
    coverStats: [
      { value: "IC2 Apps", label: "ROLE" },
      { value: "6 Stages", label: "FULL LOOP" },
      { value: "AI Coding", label: "4-PART GRAPH" },
      { value: "Selected", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported LinkedIn IC2 Apps selection experience. Third-party prep mentions and tips are omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "li1-q", num: "01", label: "All 6 Interview Stages", meta: "6 Stages", isActual: true },
      { id: "li1-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "li1-q",
        num: "1",
        title: "All 6 Stages — Questions & Scope",
        subtitle: "Covers DSA, AI-assisted coding, communication, and distributed HLD",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "S1",
                subLabel: "Phone Screen",
                text: "Resume/project questions: design decisions, why Cassandra was chosen, what you would redesign. DSA: Sqrt(x), Maximum Subarray. Follow-up: Maximum Product Subarray.",
              },
              {
                num: "S2",
                subLabel: "Technical Coding Round",
                text: "Q1: Rotten Oranges. Q2: Maximum Subarray Sum After One Operation.",
              },
              {
                num: "S3",
                subLabel: "AI Coding Round (4 Parts)",
                text: "Find first-level and second-level connections in a social media graph. Split into four progressive parts, each with its own test cases to pass using AI assistance.",
              },
              {
                num: "S4",
                subLabel: "Hiring Manager Round",
                text: "Deep dive into one technically challenging, impactful past project and decisions made. HLD: Design a Metrics Monitoring System.",
              },
              {
                num: "S5",
                subLabel: "Technical Communication Round",
                text: "Pick one project and explain its architecture, components, workflows, and decisions as if presenting to a new teammate joining the project.",
              },
              {
                num: "S6",
                subLabel: "System Design (HLD) — Calendaring Website",
                text: "Users register, create events, invite others by email, view free/busy status for registered invitees, and check group availability. Topics: AP vs CP, exactly-once vs at-least-once delivery, design trade-offs. Follow-up: support multiple calendars per user (Work, Personal, etc.).",
              },
            ],
          },
        ],
      },
      {
        id: "li1-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: LinkedIn IC2 Apps Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/linkedin-ic2-apps-interview-experience",
          },
        ],
      },
    ],
  },

  // 2. Software Engineer — 5 Rounds, Rejected
  {
    ...LOGO,
    filename: "LinkedIn_SWE_Interview_Experience_2.pdf",
    logoSub: "SOFTWARE ENG",
    headerShort: "SWE  EXP 2",
    pdfSubject: "LinkedIn Software Engineer Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  LinkedIn Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  LinkedIn Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  LINKEDIN SWE",
    title: "LinkedIn SWE Interview Experience 2",
    subtitle: "Software Engineer  |  5 Rounds (Screen, AI Coding, Behavioral, Algo, HLD)  |  Rejected",
    reportTypeBadge: "PUBLIC REPORT  |  5 ROUNDS  |  REJECTED",
    coverStats: [
      { value: "SWE", label: "ROLE" },
      { value: "5 Rounds", label: "FULL LOOP" },
      { value: "CoderPad AI", label: "CODING MODE" },
      { value: "Rejected", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported LinkedIn Software Engineer interview. Algorithm hints and candidate design choices are removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "li2-q", num: "01", label: "All 5 Interview Rounds", meta: "5 Rounds", isActual: true },
      { id: "li2-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "li2-q",
        num: "1",
        title: "All 5 Rounds — Questions & Scope",
        subtitle: "Evaluated technical depth, AI-assisted coding, collaboration, and simplicity",
        isActual: true,
        badge: "REJECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Technical Screening",
                text: "Deep dive into one recently built feature: personal contribution, design choices, alternatives considered, behavior under much higher traffic, and how success was measured.",
              },
              {
                num: "R2",
                subLabel: "AI-Assisted Coding (CoderPad)",
                text: "Add schedules and detect overlapping time intervals efficiently. Follow-ups: duplicate intervals, complete overlaps, and handling larger workloads.",
              },
              {
                num: "R3",
                subLabel: "Behavioral Interview",
                text: "Situational questions on technical disagreements, taking ownership, handling competing priorities, receiving feedback, and unblocking a teammate.",
              },
              {
                num: "R4",
                subLabel: "Algorithms & Problem Solving",
                text: "Minimum Path Cost in a Hidden Grid (find minimum-cost path when the full grid is not directly visible).",
              },
              {
                num: "R5",
                subLabel: "System Design (HLD) — NoSQL Key-Value Store",
                text: "Design a NoSQL key-value store for ~50 million key-value pairs serving ~1 million QPS. Follow-up: defend the complexity of every distributed component compared with a simpler single-node design, and explain when scaling out is actually justified.",
              },
            ],
          },
        ],
      },
      {
        id: "li2-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: LinkedIn Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/linkedin-interview-experience",
          },
        ],
      },
    ],
  },

  // 3. Software Engineer — Phone Screening (2 Coding Qs)
  {
    ...LOGO,
    filename: "LinkedIn_SWE_Interview_Experience_3.pdf",
    logoSub: "PHONE SCREEN",
    headerShort: "SWE  EXP 3",
    pdfSubject: "LinkedIn Software Engineer Phone Screening Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  LinkedIn Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  LinkedIn Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  LINKEDIN SWE",
    title: "LinkedIn SWE Interview Experience 3",
    subtitle: "Software Engineer  |  Phone Screening (2 Coding Problems)  |  Rejected",
    reportTypeBadge: "PUBLIC REPORT  |  PHONE SCREEN  |  REJECTED",
    coverStats: [
      { value: "SWE", label: "ROLE" },
      { value: "Phone Screen", label: "STAGE" },
      { value: "2 Problems", label: "CODING" },
      { value: "Rejected", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported LinkedIn Phone Screening round. Solution steps and traversal explanations are omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "li3-q", num: "01", label: "Phone Screen Coding Problems", meta: "2 Qs", isActual: true },
      { id: "li3-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "li3-q",
        num: "1",
        title: "Phone Screening — 2 Coding Problems",
        subtitle: "One warm-up string validation problem followed by a tree problem",
        isActual: true,
        badge: "REJECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Warm-Up — Valid Number Check",
                text: "Implement isNumber(toTest: string): boolean. Return true if the whole string is a valid number: digits, optional leading '-', and at most one decimal point (no scientific notation or operators). Examples: \"781\" -> true, \"-326\" -> true, \"48.75\" -> true; \"3e5\" -> false, \"17^3\" -> false, \"6.4.9\" -> false.",
              },
              {
                num: "Q2",
                subLabel: "Main Problem — Second Minimum in a Tournament Tree",
                text: "In a Tournament Tree, every internal node has 2 children, its value equals the minimum of its two children, and all leaf values are unique. Find the second-smallest value in the entire tree. Example: leaf values [9, 4, 7, 12] (internal nodes: 4, 7; root: 4) -> Output: 7.",
              },
            ],
          },
        ],
      },
      {
        id: "li3-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: LinkedIn Phone Screening Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/linkedin-phone-screening-interview-experience",
          },
        ],
      },
    ],
  },

  // 4. IC2 Screening — Projects, Core CS & DSA
  {
    ...LOGO,
    filename: "LinkedIn_SWE_Interview_Experience_4.pdf",
    logoSub: "IC2 SCREEN",
    headerShort: "SWE  EXP 4",
    pdfSubject: "LinkedIn IC2 Screening Round Experience 4 - Questions Only",
    footerLeft: "BEENEXT  |  LinkedIn Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  LinkedIn Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  LINKEDIN IC2",
    title: "LinkedIn SWE Interview Experience 4",
    subtitle: "IC2 Screening Round  |  Project, Core CS Fundamentals & DSA",
    reportTypeBadge: "PUBLIC REPORT  |  SCREENING  |  3 PARTS",
    coverStats: [
      { value: "IC2", label: "ROLE" },
      { value: "Screening", label: "ROUND" },
      { value: "4 CS + 1 DSA", label: "QUESTIONS" },
      { value: "Not Stated", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported LinkedIn IC2 screening round. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "li4-q", num: "01", label: "Projects, Core CS & DSA", meta: "3 Parts", isActual: true },
      { id: "li4-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "li4-q",
        num: "1",
        title: "Screening Round — Questions & Scope",
        subtitle: "Balanced mix of current work, OS/CA/DBMS theory, and grid coding",
        isActual: true,
        badge: "3 PARTS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "P1",
                subLabel: "Project Discussion",
                text: "Overview of current project and architecture, role and tech stack, technical challenges faced, how they were resolved, and decision-making process.",
              },
              {
                num: "P2",
                subLabel: "Core CS Fundamentals (OS, Architecture, DBMS)",
                text: "(a) Difference between write-back and write-through cache. (b) Difference between process and thread, especially memory and resource sharing. (c) What is database indexing, how does it speed up queries, and what are its trade-offs? (d) Difference between paging and segmentation in OS.",
              },
              {
                num: "P3",
                subLabel: "DSA Problem",
                text: "Unique Paths II: count possible paths through a grid containing obstacles.",
              },
            ],
          },
        ],
      },
      {
        id: "li4-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: LinkedIn Screening Round Experience | IC2 (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/linkedin-screening-round-experience-ic2",
          },
        ],
      },
    ],
  },

  // 5. Staff Software Engineer — 7 Stages
  {
    ...LOGO,
    filename: "LinkedIn_Senior_Staff_Interview_Experience_1.pdf",
    logoSub: "STAFF SE",
    headerShort: "STAFF  EXP 1",
    pdfSubject: "LinkedIn Staff Software Engineer Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  LinkedIn Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  LinkedIn Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  LINKEDIN STAFF",
    title: "LinkedIn Senior / Staff Interview Experience 1",
    subtitle: "Staff Software Engineer  |  7 Stages (DSA, AI Coding, Applied AI, HLD, HM)",
    reportTypeBadge: "PUBLIC REPORT  |  7 STAGES  |  STAFF",
    coverStats: [
      { value: "Staff SE", label: "ROLE" },
      { value: "7 Stages", label: "FULL LOOP" },
      { value: "Applied AI", label: "PROD LLM" },
      { value: "Not Stated", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported LinkedIn Staff Software Engineer loop. Algorithm hints are omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "li5-q", num: "01", label: "All 7 Interview Stages", meta: "7 Stages", isActual: true },
      { id: "li5-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "li5-q",
        num: "1",
        title: "All 7 Stages — Questions & Scope",
        subtitle: "Covers algorithms, concurrency, AI coding, production LLM systems, and scale",
        isActual: true,
        badge: "7 STAGES",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "S1",
                subLabel: "Recruiter Screen",
                text: "Background, recent projects, architecture at scale, mentoring, cross-team collaboration, and Staff role expectations.",
              },
              {
                num: "S2",
                subLabel: "Technical Screen (Behavioral + Coding)",
                text: "Behavioral: (1) Handling PM disagreement on initial release scope. (2) Avoiding becoming a decision bottleneck. (3) Improving developer productivity/ops readiness. (4) Improving performance without adding infra. Coding: LRU Cache with O(1) get/put; follow-ups on sharding, consistency, concurrency, and load fairness.",
              },
              {
                num: "S3",
                subLabel: "Coding & Algorithms — Max Queue",
                text: "Design a queue supporting enqueue(x), dequeue(), and getMax() efficiently. Follow-ups: thread safety, synchronization approaches, coarse vs fine-grained locking trade-offs, and lock contention impact on throughput/latency.",
              },
              {
                num: "S4",
                subLabel: "Coding With AI (4 Parts)",
                text: "Build a data sync & merge orchestrator pulling from Source A and Source B into a merged DB for downstream consumers, inside a large unfamiliar codebase. Evaluated on clarifying ambiguity, guiding AI, reviewing code, and validating outputs.",
              },
              {
                num: "S5",
                subLabel: "Applied AI / Production LLM Systems",
                text: "No model training/fine-tuning. Focus: production LLM integration into backends, handling failures/unreliable outputs, quality and reliability monitoring, latency and cost management, response evaluation, and production guardrails.",
              },
              {
                num: "S6-S7",
                subLabel: "HLD (Rate Limiter) + Hiring Manager",
                text: "HLD: Distributed API Rate Limiter at LinkedIn scale — algorithms, multi-server counters, distributed storage, race conditions, in-memory caching, failure handling, and multi-region scaling. HM: past work, ownership, leadership, and team roadmap.",
              },
            ],
          },
        ],
      },
      {
        id: "li5-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: LinkedIn | Staff Software Engineer Interview Experience | 2026 (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/linkedin-staff-software-engineer-interview-experience-2026",
          },
        ],
      },
    ],
  },

  // 6. Senior Software Engineer — 6 Rounds, Not Selected
  {
    ...LOGO,
    filename: "LinkedIn_Senior_Staff_Interview_Experience_2.pdf",
    logoSub: "SENIOR SE",
    headerShort: "SENIOR  EXP 2",
    pdfSubject: "LinkedIn Senior Software Engineer Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  LinkedIn Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  LinkedIn Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  LINKEDIN SENIOR",
    title: "LinkedIn Senior / Staff Interview Experience 2",
    subtitle: "Senior Software Engineer  |  6 Rounds (DSA, Comm, AI Coding, HLD, HM)  |  Not Selected",
    reportTypeBadge: "PUBLIC REPORT  |  6 ROUNDS  |  NOT SELECTED",
    coverStats: [
      { value: "Senior SE", label: "ROLE" },
      { value: "6 Rounds", label: "FULL LOOP" },
      { value: "LRU + TTL", label: "AI CODING" },
      { value: "Not Selected", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported LinkedIn Senior Software Engineer interview. Interview months are omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "li6-q", num: "01", label: "All 6 Interview Rounds", meta: "6 Rounds", isActual: true },
      { id: "li6-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "li6-q",
        num: "1",
        title: "All 6 Rounds — Questions & Scope",
        subtitle: "Included 4-part AI-assisted LRU Cache build and IP-blocking HLD",
        isActual: true,
        badge: "NOT SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Phone Screen (60 min)",
                text: "20 min project discussion + 40 min DSA: (1) efficient word-distance queries, (2) single-bracket-type parentheses nesting depth (related to Maximum Nesting Depth of the Parentheses). Follow-up: can you solve it without using a stack?",
              },
              {
                num: "R2",
                subLabel: "DSA & Problem Solving",
                text: "Q1: Serialize and Deserialize Binary Tree. Q2: Distinct Subsequences.",
              },
              {
                num: "R3",
                subLabel: "Technical Communication",
                text: "Detailed walkthrough of a couple of past projects covering technical decisions, implementation details, challenges, and clarity of explanation.",
              },
              {
                num: "R4",
                subLabel: "DSA with AI-Assisted Coding (4 Parts on Boilerplate)",
                text: "Part 1: LRU Cache with fixed capacity. Part 2: add Time-to-Live (TTL). Part 3: track metrics (hits, misses, evictions, expired entries). Part 4: make the cache thread-safe for concurrent requests.",
              },
              {
                num: "R5",
                subLabel: "System Design — Malicious IP Blocking",
                text: "Given an API that checks if an IP is malicious, design a system to identify and block malicious requests before they reach the application server. Follow-ups: which data structure to store IPs, where to keep the list, how to block before the server, and how to generate, maintain, and update the list.",
              },
              {
                num: "R6",
                subLabel: "Managerial Interview",
                text: "Behavioral questions, past projects, technical contributions, challenges handled, and decision-making.",
              },
            ],
          },
        ],
      },
      {
        id: "li6-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Sr. Software Engineer | LinkedIn | Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/sr-software-engineer-linkedin-interview-experience",
          },
        ],
      },
    ],
  },
];
