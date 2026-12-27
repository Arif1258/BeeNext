/**
 * Cisco Interview Experiences (7 unique PDFs)
 * SWE Intern (4 — 1st FREE), SDE (2), Senior SE (1)
 * Simple English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO = {
  companyName: "Cisco",
  logoChar: "C",
  brandA: "CIS",
  brandB: "CO",
  headerPrefix: "CISCO",
};

export const CISCO_DOCS = [
  // 1. Campus SDE Internship + PPO (FREE — 1st Cisco PDF)
  {
    ...LOGO,
    filename: "Cisco_SWE_Intern_Interview_Experience_1.pdf",
    logoSub: "INTERN + PPO",
    headerShort: "SWE INTERN  EXP 1",
    pdfSubject: "Cisco SWE Intern Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Cisco Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Cisco Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CISCO INTERNSHIP",
    title: "Cisco SWE Intern Interview Experience 1",
    subtitle: "Campus Placement (Bengaluru)  |  OA + 3 Rounds  |  6M Intern -> PPO",
    reportTypeBadge: "PUBLIC REPORT  |  4 STAGES  |  SELECTED",
    coverStats: [
      { value: "Intern -> PPO", label: "ROLE" },
      { value: "60 min", label: "OA (1 Q + MCQ)" },
      { value: "3 x 60 min", label: "TECH / HLD / HR" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Cisco campus internship-to-PPO experience (stipend/CTC omitted). Zero answers, solutions, or hints. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ci1-q", num: "01", label: "OA & 3 Interview Rounds", meta: "4 Stages", isActual: true },
      { id: "ci1-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ci1-q",
        num: "1",
        title: "OA & 3 Interview Rounds (~60 min each)",
        subtitle: "Converted 6-month spring internship into a full-time PPO",
        isActual: true,
        badge: "SELECTED (PPO)",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "OA", subLabel: "Online Assessment (60 min)", text: "1 DSA coding problem: Snake and Ladders. Plus technical MCQs on OOP, DSA, DBMS, OS, and Digital System Design." },
              { num: "R1", subLabel: "Technical Round 1 — Projects & DSA", text: "Deep project discussion. Coding: Lowest Common Ancestor of a Binary Tree (LeetCode 236) plus a variation (exact variation not recalled)." },
              { num: "R2", subLabel: "Technical Round 2 — Managerial / HLD", text: "Design a system that converts data from one format into another. Discuss API design, HLD, data transformation, system-to-system communication, and request/response flow." },
              { num: "R3", subLabel: "Round 3 — HR / Leadership", text: "Tell me about a time you disagreed with a teammate. How do you express your thoughts during a disagreement? What are your extracurricular activities?" },
            ],
          },
        ],
      },
      {
        id: "ci1-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Cisco Internship (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/cisco-internship",
          },
        ],
      },
    ],
  },

  // 2. SWE Intern — New Delhi On-Campus
  {
    ...LOGO,
    filename: "Cisco_SWE_Intern_Interview_Experience_2.pdf",
    logoSub: "SWE INTERN",
    headerShort: "SWE INTERN  EXP 2",
    pdfSubject: "Cisco SWE Intern Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Cisco Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Cisco Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CISCO INTERNSHIP",
    title: "Cisco SWE Intern Interview Experience 2",
    subtitle: "New Delhi (Campus Recruiting)  |  3 Rounds (Tech, Managerial, HR)  |  Easy",
    reportTypeBadge: "PUBLIC REPORT  |  3 ROUNDS  |  EASY",
    coverStats: [
      { value: "SWE Intern", label: "ROLE" },
      { value: "New Delhi", label: "LOCATION" },
      { value: "3 Rounds", label: "TECH / MGR / HR" },
      { value: "Easy", label: "DIFFICULTY" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Cisco campus internship interview. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ci2-q", num: "01", label: "3 Rounds Summary", meta: "3 Stages", isActual: true },
      { id: "ci2-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ci2-q",
        num: "1",
        title: "3 Rounds — Questions & Scope",
        subtitle: "Fast transition from coding to core CS and resume defense",
        isActual: true,
        badge: "3 ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "R1", subLabel: "Technical Round", text: "Coding: Detect a cycle in a linked list. Plus questions on OS, DBMS, Computer Networks, AI basics, and deep resume discussion." },
              { num: "R2", subLabel: "Managerial Round", text: "How will you use this internship to learn? How do you handle team conflict? What did you build in hackathons?" },
              { num: "R3", subLabel: "HR Round (15 - 20 min)", text: "Discussion of the role, perks, and why you chose software engineering." },
            ],
          },
        ],
      },
      {
        id: "ci2-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Cisco Software Engineer Internship Interview Experience (New Delhi, 2025) (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/cisco-software-engineer-internship-interview-experience-new-delhi-2025",
          },
        ],
      },
    ],
  },

  // 3. SWE Intern — India Pre-Final Year
  {
    ...LOGO,
    filename: "Cisco_SWE_Intern_Interview_Experience_3.pdf",
    logoSub: "SWE INTERN",
    headerShort: "SWE INTERN  EXP 3",
    pdfSubject: "Cisco SWE Intern Interview Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  Cisco Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Cisco Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CISCO INTERNSHIP",
    title: "Cisco SWE Intern Interview Experience 3",
    subtitle: "India On-Campus  |  OA (40+ MCQs + 2 Qs) + Tech + HR/Mgr  |  Medium",
    reportTypeBadge: "PUBLIC REPORT  |  3 STAGES  |  MEDIUM",
    coverStats: [
      { value: "SWE Intern", label: "ROLE" },
      { value: "40+ & 2", label: "OA MCQ + CODE" },
      { value: "2 Rounds", label: "TECH + HR" },
      { value: "Medium", label: "DIFFICULTY" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Cisco pre-final year internship process. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ci3-q", num: "01", label: "OA, Technical & HR Rounds", meta: "3 Stages", isActual: true },
      { id: "ci3-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ci3-q",
        num: "1",
        title: "OA, Technical & HR / Managerial Rounds",
        subtitle: "Strong focus on OS, Computer Networks, DSA, and projects",
        isActual: true,
        badge: "3 STAGES",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "OA", subLabel: "Online Assessment", text: "~40 MCQs covering CN, OS, OOPs, DBMS, aptitude, and computer fundamentals. Plus 2 coding problems (one Trie-based; DP and graph questions also appear across drives)." },
              { num: "R1", subLabel: "Technical Interview (Medium)", text: "Project discussion. Coding: problem similar to Frequency of Characters in Alphabetical Order (clarify output format & debug). OS & CN: OSI model, network topologies, file systems, and how the NIC connects the OS and network." },
              { num: "R2", subLabel: "HR / Managerial (Easy)", text: "Why Cisco? Who are Cisco's competitors? Strengths and weaknesses, teamwork experiences, and location preference." },
            ],
          },
        ],
      },
      {
        id: "ci3-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Cisco Software Engineering Intern Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/cisco-software-engineering-intern-interview-experience",
          },
        ],
      },
    ],
  },

  // 4. SWE Intern Summer — Bangalore, Selected
  {
    ...LOGO,
    filename: "Cisco_SWE_Intern_Interview_Experience_4.pdf",
    logoSub: "SWE INTERN",
    headerShort: "SWE INTERN  EXP 4",
    pdfSubject: "Cisco SWE Intern Interview Experience 4 - Questions Only",
    footerLeft: "BEENEXT  |  Cisco Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Cisco Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CISCO INTERNSHIP",
    title: "Cisco SWE Intern Interview Experience 4",
    subtitle: "Bangalore (Campus)  |  OA + 3 Tech + HR  |  Hard  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  5 STAGES  |  SELECTED",
    coverStats: [
      { value: "SWE Intern", label: "ROLE" },
      { value: "40 + 2", label: "OA MCQ + CODE" },
      { value: "3 + HR", label: "INTERVIEWS" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Cisco Bangalore summer internship selection. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ci4-q", num: "01", label: "OA & 4 Interview Rounds", meta: "5 Stages", isActual: true },
      { id: "ci4-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ci4-q",
        num: "1",
        title: "OA & 4 Interview Rounds",
        subtitle: "Resume-driven rounds covering networks, security, B-Trees, and modern AI",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "OA", subLabel: "Online Assessment", text: "40 MCQs: basic aptitude, OOP, OS, C programming, and advanced computer networking. Plus 2 Medium DSA problems (similar patterns mentioned: Buy Flowers, Meeting Rooms)." },
              { num: "R1", subLabel: "Technical Round 1", text: "Projects (10 - 15m), Computer Networks, DBMS, B-Trees and database indexing, XSS attacks and prevention (plus other security questions linked to resume)." },
              { num: "R2", subLabel: "Technical Round 2 (Lead Engineer)", text: "Draw and explain architecture of a previous internship project. Concepts: MCP, RAG, agentic AI system architecture, published research discussion, and leadership experience." },
              { num: "R3", subLabel: "Technical Round 3 & HR", text: "Round 3: resume concepts, projects, and technical problem solving. Final round: standard HR questions." },
            ],
          },
        ],
      },
      {
        id: "ci4-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Cisco SWE Intern Summer 2026 Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/cisco-swe-intern-summer-2026-interview-experience",
          },
        ],
      },
    ],
  },

  // 5. SDE-1 (1-2 YOE, Offer Accepted)
  {
    ...LOGO,
    filename: "Cisco_SDE_Interview_Experience_1.pdf",
    logoSub: "SDE-1 TRACK",
    headerShort: "SDE-1  EXP 1",
    pdfSubject: "Cisco SDE-1 Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Cisco Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Cisco Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CISCO SDE-1",
    title: "Cisco SDE Interview Experience 1",
    subtitle: "SDE-1 (1 - 2 YOE)  |  OA + Technical + Behavioral  |  Offer Accepted",
    reportTypeBadge: "PUBLIC REPORT  |  4 STAGES  |  SELECTED",
    coverStats: [
      { value: "SDE-1", label: "ROLE" },
      { value: "1 - 2 YOE", label: "EXPERIENCE" },
      { value: "DSA + CN", label: "CORE FOCUS" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Cisco SDE-1 selection (salary band omitted). DFS/BFS hints removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ci5-q", num: "01", label: "OA, Technical & Behavioral Rounds", meta: "4 Stages", isActual: true },
      { id: "ci5-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ci5-q",
        num: "1",
        title: "OA, Technical & Behavioral Rounds",
        subtitle: "Recruiter screen -> OA -> Technical (DSA + CN) -> Behavioral",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "OA", subLabel: "Online Assessment (Medium)", text: "Patterns reported: Longest Substring Without Repeating Characters, and Merge Intervals." },
              { num: "R1-a", subLabel: "Technical — DSA (Med-Hard)", text: "Variation of Number of Islands on a grid." },
              { num: "R1-b", subLabel: "Technical — Computer Networks", text: "TCP vs UDP; TCP 3-way handshake; HTTP vs HTTPS; DNS; routing and networking basics." },
              { num: "R2", subLabel: "Behavioral", text: "Projects, teamwork, communication, challenges faced, and handling disagreements." },
            ],
          },
        ],
      },
      {
        id: "ci5-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Cisco SDE 1 Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/cisco-sde-1-interview-experience-1",
          },
        ],
      },
    ],
  },

  // 6. SDE (3+ YOE, Go Developer, Rejected)
  {
    ...LOGO,
    filename: "Cisco_SDE_Interview_Experience_2.pdf",
    logoSub: "SDE (GO) TRACK",
    headerShort: "SDE  EXP 2",
    pdfSubject: "Cisco SDE Go Developer Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Cisco Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Cisco Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CISCO SDE",
    title: "Cisco SDE Interview Experience 2",
    subtitle: "3+ YOE (Go Developer)  |  HM Screen + Coding/Go + Managerial  |  Rejected",
    reportTypeBadge: "PUBLIC REPORT  |  3 ROUNDS  |  NOT SELECTED",
    coverStats: [
      { value: "SDE (Go)", label: "ROLE" },
      { value: "3+ YOE", label: "EXPERIENCE" },
      { value: "3 Rounds", label: "DSA + GO + HM" },
      { value: "Rejected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Cisco Go Developer SDE interview. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ci6-q", num: "01", label: "All 3 Rounds & Questions", meta: "3 Rounds", isActual: true },
      { id: "ci6-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ci6-q",
        num: "1",
        title: "All 3 Rounds — Questions & Topics",
        subtitle: "Resume, core DB/security, tree coding, and Go concurrency",
        isActual: true,
        badge: "NOT SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "SC", subLabel: "HM Phone Screen — Fundamentals & Coding", text: "What are database transactions and why are they used? SSH vs TLS. Types of SQL JOINs. Explain ACID properties. Coding: Maximum Path Sum (Medium)." },
              { num: "R1", subLabel: "Round 1 — Golang & Concurrency", text: "Topics: Go syntax/fundamentals, goroutines, buffered vs unbuffered channels, Mutex, WaitGroups. Coding: Generate Fibonacci numbers using goroutines and channels in Go." },
              { num: "R2", subLabel: "Round 2 — Managerial", text: "Previous projects, tech stack, day-to-day duties, and role expectations. Outcome: positive feedback, but offer went to a candidate with closer stack match." },
            ],
          },
        ],
      },
      {
        id: "ci6-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Cisco SDE Interview Experience | 3+ Years of Experience | Rejected (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/cisco-sde-interview-experience-3-years-of-experience-rejected",
          },
        ],
      },
    ],
  },

  // 7. Senior Software Engineer (Oranmore, Declined Offer)
  {
    ...LOGO,
    filename: "Cisco_Senior_SE_Interview_Experience_1.pdf",
    logoSub: "SENIOR SE",
    headerShort: "SENIOR SE  EXP 1",
    pdfSubject: "Cisco Senior Software Engineer Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Cisco Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Cisco Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CISCO SENIOR SE",
    title: "Cisco Senior Software Engineer Interview Experience 1",
    subtitle: "Oranmore  |  3 Rounds (HR, HM Java/SQL, Whiteboard HLD + Code Review)  |  Offer Declined",
    reportTypeBadge: "PUBLIC REPORT  |  3 ROUNDS  |  OFFER DECLINED",
    coverStats: [
      { value: "Senior SE", label: "ROLE" },
      { value: "3 Rounds", label: "HR + HM + HLD" },
      { value: "Average", label: "DIFFICULTY" },
      { value: "Offer", label: "DECLINED" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Cisco Senior Software Engineer process. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ci7-q", num: "01", label: "All 3 Rounds & Topics", meta: "3 Rounds", isActual: true },
      { id: "ci7-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ci7-q",
        num: "1",
        title: "All 3 Rounds — Questions & Scope",
        subtitle: "Broad practical coverage ending with a live IntelliJ code review",
        isActual: true,
        badge: "OFFER DECLINED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "R1", subLabel: "HR Screening", text: "Background, prior experience, and expectations from the role." },
              { num: "R2", subLabel: "Hiring Manager (Webex)", text: "OOP & Java fundamentals, SQL, design patterns you have used, AI concepts, project decision justification, and STAR behavioral questions." },
              { num: "R3", subLabel: "Onsite — System Design & Code Review", text: "Whiteboard design of a prior system you worked on. Follow-ups: QPS/traffic, rate limiting, circuit breakers, failure handling, queues, sync vs async, REST vs gRPC vs GraphQL. Plus reviewing a small IntelliJ project to spot potential code flaws." },
            ],
          },
        ],
      },
      {
        id: "ci7-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Cisco Senior Software Engineer Interview Experience (Oranmore) (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/cisco-senior-software-engineer-interview-experience-oranmore",
          },
        ],
      },
    ],
  },
];
