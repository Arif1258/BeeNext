/**
 * PhonePe Interview Experiences (7 unique PDFs)
 * Backend Engineer (3 — 1st FREE), SDE-2 / Software Engineer (4)
 * Simple English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO = {
  companyName: "PhonePe",
  logoChar: "P",
  brandA: "PHONE",
  brandB: "PE",
  headerPrefix: "PHONEPE",
};

export const PHONEPE_DOCS = [
  // 1. Backend Engineer — Referral, Machine Coding + DSA (FREE — 1st PhonePe PDF)
  {
    ...LOGO,
    filename: "PhonePe_Backend_Interview_Experience_1.pdf",
    logoSub: "BACKEND ENG",
    headerShort: "BACKEND  EXP 1",
    pdfSubject: "PhonePe Backend Engineer Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  PhonePe Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  PhonePe Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  PHONEPE BACKEND",
    title: "PhonePe Backend Engineer Interview Experience 1",
    subtitle: "Referral  |  2 Rounds (Machine Coding + DSA)  |  Ghosted After R2",
    reportTypeBadge: "PUBLIC REPORT  |  2 ROUNDS  |  NO UPDATE",
    coverStats: [
      { value: "Backend Eng", label: "ROLE" },
      { value: "Referral", label: "SOURCE" },
      { value: "2 Rounds", label: "MC + DSA" },
      { value: "No Update", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported PhonePe Backend Engineer interview. Dates and candidate approaches are omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "pp1-q", num: "01", label: "Machine Coding & DSA Rounds", meta: "2 Rounds", isActual: true },
      { id: "pp1-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "pp1-q",
        num: "1",
        title: "Round 1 & Round 2 — Questions & Scope",
        subtitle: "Applied through referral; received HR callback for two technical rounds",
        isActual: true,
        badge: "2 ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Machine Coding (90 min) + Review (30 min)",
                text: "Build a Customer Issue Resolution System with agents, customer issues, and issue categories (such as payment failures and general queries). Focus on the strategy for assigning issues to available agents. Review covered concurrency handling, potential race conditions, design patterns used, assignment-strategy decisions, and possible improvements.",
              },
              {
                num: "R2-Q1",
                subLabel: "DSA — Graph",
                text: "The Most Similar Path in a Graph (presented as a longer story-based problem statement with extra constraints).",
              },
              {
                num: "R2-Q2",
                subLabel: "DSA — Array",
                text: "Majority Element II: find all elements in an array that appear more than floor(n / 3) times.",
              },
            ],
          },
        ],
      },
      {
        id: "pp1-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: How My PhonePe Backend Engineer Interview Went (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/how-my-phonepe-backend-engineer-interview-went",
          },
        ],
      },
    ],
  },

  // 2. Backend Engineer (3-4 YOE) — Logger Library + Black-Box Group Testing
  {
    ...LOGO,
    filename: "PhonePe_Backend_Interview_Experience_2.pdf",
    logoSub: "BACKEND 3-4Y",
    headerShort: "BACKEND  EXP 2",
    pdfSubject: "PhonePe Backend Engineer Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  PhonePe Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  PhonePe Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  PHONEPE BACKEND",
    title: "PhonePe Backend Engineer Interview Experience 2",
    subtitle: "Backend (3-4 YOE)  |  2 Rounds (LLD Take-Home + DSA)  |  Not Cleared",
    reportTypeBadge: "PUBLIC REPORT  |  2 ROUNDS  |  NOT CLEARED",
    coverStats: [
      { value: "3-4 YOE", label: "EXPERIENCE" },
      { value: "6h + 1h", label: "MC / REVIEW" },
      { value: "Group Test", label: "DSA TOPIC" },
      { value: "Not Cleared", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported PhonePe Backend Engineer interview. Algorithm hints and candidate approaches are removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "pp2-q", num: "01", label: "LLD Assignment & DSA Problem", meta: "2 Rounds", isActual: true },
      { id: "pp2-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "pp2-q",
        num: "1",
        title: "Round 1 & Round 2 — Questions & Scope",
        subtitle: "Heavy focus on runnable LLD code, live edits, and edge-case reasoning",
        isActual: true,
        badge: "NOT CLEARED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Machine Coding / LLD (6h take-home + 1h review)",
                text: "Design and implement a Logger Library and submit runnable code in ZIP format. Review discussion covered overall design, class structure and responsibilities, trade-offs, edge cases, live code modifications suggested by the interviewer, and future extensions.",
              },
              {
                num: "R2",
                subLabel: "DSA — Black-Box Group Testing",
                text: "You have N test cases, and exactly 2 unknown test cases are failing. You may call testSuite(list_of_test_ids), which returns FAIL if both failing test cases are present in the list, and PASS if one or both are missing. Identify the 2 failing test cases while minimizing calls to testSuite(). Follow-up: can you reduce the number of calls further and handle all edge cases?",
              },
            ],
          },
        ],
      },
      {
        id: "pp2-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: PhonePe | Backend Engineer | Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/phonepe-backend-engineer-interview-experience",
          },
        ],
      },
    ],
  },

  // 3. Backend Engineer (5 YOE) — Journey Service + DSA + Feature Flag HLD + HM
  {
    ...LOGO,
    filename: "PhonePe_Backend_Interview_Experience_3.pdf",
    logoSub: "BACKEND 5Y",
    headerShort: "BACKEND  EXP 3",
    pdfSubject: "PhonePe Backend Engineer Interview Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  PhonePe Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  PhonePe Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  PHONEPE BACKEND",
    title: "PhonePe Backend Engineer Interview Experience 3",
    subtitle: "Backend (5 YOE)  |  4 Rounds (MC, DSA, HLD, HM)  |  Rejected",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  REJECTED",
    coverStats: [
      { value: "5 YOE", label: "EXPERIENCE" },
      { value: "4 Rounds", label: "MC/DSA/HLD/HM" },
      { value: "2 Problems", label: "DSA ROUND" },
      { value: "Rejected", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported PhonePe Backend Engineer interview. External video links are omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "pp3-q", num: "01", label: "All 4 Rounds & Questions", meta: "4 Rounds", isActual: true },
      { id: "pp3-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "pp3-q",
        num: "1",
        title: "All 4 Rounds — Questions & Scope",
        subtitle: "Cleared Machine Coding and DSA; rejected after System Design and HM",
        isActual: true,
        badge: "REJECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Machine Coding — Journey Service",
                text: "Design a Journey Service with multiple journeys, each having multiple stages. A user starts at the first stage and moves to the next stage when an incoming event meets that stage's criteria. Evaluation included follow-ups and concurrency questions.",
              },
              {
                num: "R2",
                subLabel: "DSA Round (2 Problems)",
                text: "Q1: Kth Smallest Element in a Sorted Matrix. Q2: Evaluate Division.",
              },
              {
                num: "R3",
                subLabel: "System Design (HLD) — Feature Flags",
                text: "Design a Feature Flag system for PhonePe where any change to a flag reflects across millions of users almost instantly.",
              },
              {
                num: "R4",
                subLabel: "Hiring Manager",
                text: "Previous projects, day-to-day behavioral questions, and a deep dive into the design of a project from a prior company.",
              },
            ],
          },
        ],
      },
      {
        id: "pp3-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Phonepe Interview experience [YOE 5] [Backend] (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/phonepe-interview-experience-yoe-5-backend",
          },
        ],
      },
    ],
  },

  // 4. SDE-2 Backend — 4 Rounds (To-Do MC, Story DSA, Shazam HLD, HM)
  {
    ...LOGO,
    filename: "PhonePe_SWE_Interview_Experience_1.pdf",
    logoSub: "SDE-2 BACKEND",
    headerShort: "SWE  EXP 1",
    pdfSubject: "PhonePe SDE-2 Backend Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  PhonePe Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  PhonePe Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  PHONEPE SDE-2",
    title: "PhonePe SWE Interview Experience 1",
    subtitle: "SDE-2 Backend  |  4 Rounds (MC, DSA, HLD, HM)  |  Rejected After HM",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  REJECTED",
    coverStats: [
      { value: "SDE-2", label: "ROLE" },
      { value: "4 Rounds", label: "FULL LOOP" },
      { value: "No AI Tools", label: "MC RULE" },
      { value: "Rejected", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported PhonePe SDE-2 Backend interview. Candidate approaches are omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "pp4-q", num: "01", label: "All 4 Rounds & Questions", meta: "4 Rounds", isActual: true },
      { id: "pp4-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "pp4-q",
        num: "1",
        title: "All 4 Rounds — Questions & Scope",
        subtitle: "Process: Machine Coding -> DSA -> HLD -> Hiring Manager",
        isActual: true,
        badge: "REJECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Machine Coding — To-Do List App (45-60 min review)",
                text: "Build a To-Do List application with clean LLD (no camera monitoring; AI tools explicitly disallowed). Review acted as a code review: design choices, logic and edge cases, trade-offs, and live optimization of a couple of slower functions.",
              },
              {
                num: "R2",
                subLabel: "DSA Round (Story-Based, 2 Medium Problems)",
                text: "Two real-world story-based problems (exact statements not recalled): one Medium graph problem and one Medium set-based problem. Discussion emphasized problem interpretation and complexity analysis.",
              },
              {
                num: "R3",
                subLabel: "System Design (HLD) — Shazam-Like Song Identifier",
                text: "Design a music identification system where a user sends a sound sample and gets the matching song. Scope: audio input processing and representation, storing binary/audio data, sample matching, service architecture, and scalability.",
              },
              {
                num: "R4",
                subLabel: "Hiring Manager (1h 15m)",
                text: "Previous projects (with deep dive into one), hard technical problems solved, on-call experience, production systems, CI/CD pipelines, team workflow, role/responsibilities, and engineering ownership.",
              },
            ],
          },
        ],
      },
      {
        id: "pp4-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: PhonePe SDE-2 Backend Interview Experience | 4 Rounds (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/phonepe-sde-2-backend-interview-experience-4-rounds",
          },
        ],
      },
    ],
  },

  // 5. Software Engineer (3 YOE, Bangalore, Selected)
  {
    ...LOGO,
    filename: "PhonePe_SWE_Interview_Experience_2.pdf",
    logoSub: "SWE (3 YOE)",
    headerShort: "SWE  EXP 2",
    pdfSubject: "PhonePe Software Engineer Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  PhonePe Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  PhonePe Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  PHONEPE SWE",
    title: "PhonePe SWE Interview Experience 2",
    subtitle: "Software Engineer (3 YOE, Bangalore)  |  4 Rounds  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "3 YOE", label: "EXPERIENCE" },
      { value: "Bangalore", label: "LOCATION" },
      { value: "4 Rounds", label: "MC/DSA/SD/HM" },
      { value: "Selected", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported PhonePe Software Engineer selection experience. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "pp5-q", num: "01", label: "All 4 Rounds & Questions", meta: "4 Rounds", isActual: true },
      { id: "pp5-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "pp5-q",
        num: "1",
        title: "All 4 Rounds — Questions & Scope",
        subtitle: "Cleared all four rounds for Bangalore Software Engineer role",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Machine Coding (1.5h + 30m review)",
                text: "Design a simplified PhonePe Wallet system where users can add money and transfer money to other users. Review covered code structure, design choices, edge cases, scalability, and maintainability.",
              },
              {
                num: "R2",
                subLabel: "Problem Solving & DSA (1h)",
                text: "Q1: Merging K sorted arrays / Merge Intervals concept. Q2: Minimize Max Distance to Gas Station. Focus was on reasoning and complexity.",
              },
              {
                num: "R3",
                subLabel: "System Design — Stock Exchange (1h, HLD + LLD)",
                text: "Design a Stock Exchange covering both HLD and LLD: database selection, network protocols, Kafka and asynchronous communication, sharding/partitioning, scalability, performance, and trade-off follow-ups.",
              },
              {
                num: "R4",
                subLabel: "Hiring Manager (1h)",
                text: "Deep dive into prior projects, roles and responsibilities, technical decisions, project impact, engineering excellence, design reviews, reason for switching, and why PhonePe.",
              },
            ],
          },
        ],
      },
      {
        id: "pp5-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: PhonePe Software Engineer Interview Experience | 3 Years Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/phonepe-software-engineer-interview-experience-3-years-experience",
          },
        ],
      },
    ],
  },

  // 6. Software Engineer (6 YOE, Referral, Waiting)
  {
    ...LOGO,
    filename: "PhonePe_SWE_Interview_Experience_3.pdf",
    logoSub: "SWE (6 YOE)",
    headerShort: "SWE  EXP 3",
    pdfSubject: "PhonePe Software Engineer Interview Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  PhonePe Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  PhonePe Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  PHONEPE SWE",
    title: "PhonePe SWE Interview Experience 3",
    subtitle: "Software Engineer (6 YOE, Referral)  |  2 Rounds So Far  |  No AI Tools",
    reportTypeBadge: "PUBLIC REPORT  |  2 ROUNDS  |  WAITING",
    coverStats: [
      { value: "6 YOE", label: "EXPERIENCE" },
      { value: "Referral", label: "SOURCE" },
      { value: "No AI Tools", label: "RULE" },
      { value: "Pending", label: "STATUS" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported PhonePe Software Engineer interview. Interview month/year and algorithm hints are removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "pp6-q", num: "01", label: "Machine Coding & DSA Problems", meta: "2 Rounds", isActual: true },
      { id: "pp6-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "pp6-q",
        num: "1",
        title: "Round 1 & Round 2 — Questions & Scope",
        subtitle: "AI tools were disallowed in all rounds; awaiting further rounds",
        isActual: true,
        badge: "WAITING",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Machine Coding — To-Do Task Tracking App (+45m walkthrough)",
                text: "Requirements: create and maintain To-Do lists; update existing tasks; schedule tasks to appear at a future date; filter and query tasks by criteria; maintain an activity log; view task completion statistics. Followed by a 45-minute walkthrough.",
              },
              {
                num: "R2-Q1",
                subLabel: "DSA — Max Sum Non-Adjacent with Gap K",
                text: "Given integer array arr of size n and integer k, at each index you can either select arr[i] and skip the next k elements, or skip arr[i]. Return both the maximum possible sum AND the selected elements. Example: arr = [5, 1, 2, 10, 6, 2], k = 1 -> Maximum Sum = 17, Selected Elements = [5, 10, 2].",
              },
              {
                num: "R2-Q2",
                subLabel: "DSA — Array / Optimization",
                text: "Minimum Days to Make M Bouquets: find the minimum number of days required to form m bouquets.",
              },
            ],
          },
        ],
      },
      {
        id: "pp6-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: PhonePe Software Engineer Interview Experience | 6 Years of Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/phonepe-software-engineer-interview-experience-6-years-of-experience",
          },
        ],
      },
    ],
  },

  // 7. Software Engineer (3y4m, Bangalore, Selected)
  {
    ...LOGO,
    filename: "PhonePe_SWE_Interview_Experience_4.pdf",
    logoSub: "SWE (3.3 YOE)",
    headerShort: "SWE  EXP 4",
    pdfSubject: "PhonePe Software Engineer Interview Experience 4 - Questions Only",
    footerLeft: "BEENEXT  |  PhonePe Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  PhonePe Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  PHONEPE SWE",
    title: "PhonePe SWE Interview Experience 4",
    subtitle: "Software Engineer (3y4m, Bangalore)  |  4 Rounds  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "3y 4m", label: "EXPERIENCE" },
      { value: "Bangalore", label: "LOCATION" },
      { value: "4 Rounds", label: "FULL LOOP" },
      { value: "Selected", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported PhonePe Software Engineer selection experience. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "pp7-q", num: "01", label: "All 4 Rounds & Questions", meta: "4 Rounds", isActual: true },
      { id: "pp7-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "pp7-q",
        num: "1",
        title: "All 4 Rounds — Questions & Scope",
        subtitle: "Final confirmation received four days after completing all rounds",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Machine Coding — PhonePe Wallet (1.5h + 30m review)",
                text: "Design a PhonePe Wallet System supporting adding money and transferring funds between users (plus additional functional requirements not fully recalled). Followed by a 30-minute implementation and design review.",
              },
              {
                num: "R2",
                subLabel: "Problem Solving & DSA (1h)",
                text: "Q1: Variation of Minimum Window Substring (exact extra constraints not recalled). Q2: Job Sequencing Problem.",
              },
              {
                num: "R3",
                subLabel: "System Design — Ticket Handling System (1h, HLD + LLD)",
                text: "Design a Customer Issue Resolution / Ticket Handling System covering both high-level architecture and detailed low-level components and interactions.",
              },
              {
                num: "R4",
                subLabel: "Hiring Manager (1h)",
                text: "Deep dive into projects, team, and daily work: technical decisions vs alternatives, measurable project impact, engineering excellence and code quality initiatives, design review involvement, career goals, and why PhonePe.",
              },
            ],
          },
        ],
      },
      {
        id: "pp7-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: PhonePe | Software Engineer | Interview Experience | Selected (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/phonepe-software-engineer-interview-experience-selected",
          },
        ],
      },
    ],
  },
];
