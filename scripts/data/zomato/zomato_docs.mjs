/**
 * Zomato Interview Experiences (5 unique PDFs)
 * SDE Intern (1 — 1st FREE), SDE-1 / SDE (4)
 * Simple English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO = {
  companyName: "Zomato",
  logoChar: "Z",
  brandA: "ZOM",
  brandB: "ATO",
  headerPrefix: "ZOMATO",
};

export const ZOMATO_DOCS = [
  // 1. SDE Internship — 6M, Referral, 4 Rounds, Offer (FREE — 1st Zomato PDF)
  {
    ...LOGO,
    filename: "Zomato_Intern_Interview_Experience_1.pdf",
    logoSub: "SDE INTERN",
    headerShort: "INTERN  EXP 1",
    pdfSubject: "Zomato SDE Intern Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Zomato Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Zomato Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ZOMATO INTERN",
    title: "Zomato Intern Interview Experience 1",
    subtitle: "6-Month SDE Intern (Referral, Gurugram)  |  4 Rounds  |  Offer",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  OFFER",
    coverStats: [
      { value: "SDE Intern", label: "ROLE" },
      { value: "Gurugram", label: "LOCATION" },
      { value: "2 On + 2 In", label: "4 ROUNDS" },
      { value: "Selected", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Zomato SDE internship offer. Joining date, compensation, and candidate solutions are omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "zm1-q", num: "01", label: "All 4 Interview Rounds", meta: "4 Rounds", isActual: true },
      { id: "zm1-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "zm1-q",
        num: "1",
        title: "All 4 Rounds — Questions & Scope",
        subtitle: "Resume-driven backend depth, concurrency, databases, and DSA",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Online Technical (1h 45m) — Projects & DSA",
                text: "Projects/architecture: custom subdomains, Caddy reverse proxy, payment failures after inventory reduction, handling 10K concurrent requests, Kafka, Redis Pub/Sub, locking, API Gateway, gRPC vs REST, and key rotation. DSA: Maximum Frequency Stack (remove most frequent element; ties break by most recent).",
              },
              {
                num: "R2",
                subLabel: "Online Technical — Backend, DB, Concurrency & Design",
                text: "Kafka partitions, consumers, consumer groups, offsets, broker failures; SQL vs NoSQL and DB choice for a chat app; DB scaling, sharding, PostgreSQL MVCC, row-level locking; thundering herd problem; goroutines, channels, concurrent requests in Go; access vs refresh tokens. Design: concurrency-safe agent assignment system using group IDs.",
              },
              {
                num: "R3",
                subLabel: "Onsite Technical (Gurugram)",
                text: "Go channels and how multiple readers work internally; Redis RDB snapshotting and handling failures during snapshot creation; RSA key rotation in an auth platform without breaking active logins.",
              },
              {
                num: "R4",
                subLabel: "VP Tech Round",
                text: "Conversational round covering company culture, day-to-day responsibilities, and internship duration.",
              },
            ],
          },
        ],
      },
      {
        id: "zm1-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: SDE Internship Interview Experience | Zomato (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/sde-internship-interview-experience-zomato",
          },
        ],
      },
    ],
  },

  // 2. District by Zomato — SDE-1 Backend, Gurugram, Rejected
  {
    ...LOGO,
    filename: "Zomato_SDE_1_Interview_Experience_1.pdf",
    logoSub: "DISTRICT SDE-1",
    headerShort: "SDE-1  EXP 1",
    pdfSubject: "District by Zomato SDE-1 Backend Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Zomato Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Zomato Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ZOMATO SDE-1",
    title: "Zomato SDE-1 Interview Experience 1",
    subtitle: "District by Zomato (Backend, Gurugram)  |  2 Rounds  |  Rejected",
    reportTypeBadge: "PUBLIC REPORT  |  2 ROUNDS  |  REJECTED",
    coverStats: [
      { value: "SDE-1 BE", label: "ROLE" },
      { value: "Gurugram", label: "LOCATION" },
      { value: "2 Rounds", label: "NO AI TOOLS" },
      { value: "Rejected", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported District by Zomato SDE-1 Backend interview. Algorithm hints and candidate SQL/code solutions are omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "zm2-q", num: "01", label: "DSA, Backend & API Design", meta: "2 Rounds", isActual: true },
      { id: "zm2-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "zm2-q",
        num: "1",
        title: "Round 1 & Round 2 — Questions & Scope",
        subtitle: "Required clean independent backend code and SQL without AI tools",
        isActual: true,
        badge: "REJECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1-DSA",
                subLabel: "DSA Problem",
                text: "Given an integer array and k, find the maximum length of a contiguous segment where every number appears at most k times.",
              },
              {
                num: "R1-BE",
                subLabel: "Backend Engineering Topics",
                text: "PostgreSQL indexes and query performance; finding slow queries with EXPLAIN ANALYZE; batching to cut DB overhead; stateful vs stateless services; REST endpoints returning large datasets; Kafka vs SQS; Kafka partitioning and message ordering; safe handling of duplicate messages; Prometheus & Grafana monitoring; high-cardinality metrics issues.",
              },
              {
                num: "R2",
                subLabel: "API Design & Implementation (No AI Tools)",
                text: "Build a paginated District Money transaction history API (write both backend logic and SQL): compare offset-based vs cursor-based pagination, composite indexes, and request/response structure. Follow-up 1: transactions are split across 3 separate tables — JOIN vs UNION ALL, independent fetching and merging in app code, preserving order, and keeping pagination valid at scale. Follow-up 2: what pagination approach exists besides offset and cursor?",
              },
            ],
          },
        ],
      },
      {
        id: "zm2-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: District by Zomato | SDE-1 Backend | Gurugram (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/district-by-zomato-sde-1-backend-gurugram",
          },
        ],
      },
    ],
  },

  // 3. Zomato SDE-1 Hiring Experience — 4 Rounds, Offer
  {
    ...LOGO,
    filename: "Zomato_SDE_1_Interview_Experience_2.pdf",
    logoSub: "SDE-1 BE",
    headerShort: "SDE-1  EXP 2",
    pdfSubject: "Zomato SDE-1 Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Zomato Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Zomato Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ZOMATO SDE-1",
    title: "Zomato SDE-1 Interview Experience 2",
    subtitle: "SDE-1 Backend (Referral)  |  4 Rounds (Tech, SD, AI/Prod, VP)  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "SDE-1 BE", label: "ROLE" },
      { value: "Referral", label: "SOURCE" },
      { value: "4 Rounds", label: "1 MONTH" },
      { value: "Selected", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Zomato SDE-1 hiring process. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "zm3-q", num: "01", label: "All 4 Interview Rounds", meta: "4 Rounds", isActual: true },
      { id: "zm3-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "zm3-q",
        num: "1",
        title: "All 4 Rounds — Questions & Scope",
        subtitle: "Distributed messaging, food delivery HLD, AI backend reliability, and VP round",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Technical Interview — Projects & DSA",
                text: "Project architecture and implementation details, scenario-based debugging/issue handling, and a DSA problem similar to Maximum Frequency Score of a Subarray.",
              },
              {
                num: "R2",
                subLabel: "Technical & System Design",
                text: "Caching strategies & trade-offs; Kafka internals (partition keys, hot partitions, ordering, consumer parallelism, consumer lag); RabbitMQ and quorum queues. HLD: large-scale food delivery order management system — handling sudden order spikes, preventing duplicate orders on retries, cross-service consistency, and downstream service failures.",
              },
              {
                num: "R3",
                subLabel: "Technical — Production & AI Backends",
                text: "Development/production debugging, HLD of a personal project, and production scenarios. AI-powered backend challenges: managing context in long conversations, handling concurrent requests and resource limits, and designing fallbacks when an AI service is unavailable.",
              },
              {
                num: "R4",
                subLabel: "Cultural Fit (VP of Technology)",
                text: "Zomato engineering culture, SDE-1 expectations, working in a fast-paced environment, ownership, adaptability, and handling responsibilities.",
              },
            ],
          },
        ],
      },
      {
        id: "zm3-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Zomato SDE-1 Hiring Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/zomato-sde-1-hiring-experience",
          },
        ],
      },
    ],
  },

  // 4. Zomato SDE-1 — 1.5 YOE, 4 Rounds, Offer (Friend Circles + Ad Pacing HLD)
  {
    ...LOGO,
    filename: "Zomato_SDE_1_Interview_Experience_3.pdf",
    logoSub: "SDE-1 (1.5Y)",
    headerShort: "SDE-1  EXP 3",
    pdfSubject: "Zomato SDE-1 Interview Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  Zomato Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Zomato Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ZOMATO SDE-1",
    title: "Zomato SDE-1 Interview Experience 3",
    subtitle: "SDE-1 (1.5 YOE)  |  4 Rounds (DSA+SD, HLD, EM, VP)  |  Offer",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  OFFER",
    coverStats: [
      { value: "SDE-1", label: "ROLE" },
      { value: "1.5 YOE", label: "EXPERIENCE" },
      { value: "4 Rounds", label: "2 ON + 2 IN" },
      { value: "Selected", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Zomato SDE-1 offer. Currency figures, algorithm hints, and candidate architecture choices are omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "zm4-q", num: "01", label: "All 4 Interview Rounds", meta: "4 Rounds", isActual: true },
      { id: "zm4-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "zm4-q",
        num: "1",
        title: "All 4 Rounds — Questions & Scope",
        subtitle: "Graph components, Ad Pacing Service HLD, and leadership rounds",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "DSA + System Design (SDE-III)",
                text: "Stack/projects (FFmpeg scripts, Salesforce API). DSA: Count the Number of Friend Circles (n = 5, friendships = [[0,1],[2,3],[3,4]] -> 2). Follow-up: identify redundant edges that can be removed without changing the number of connected components. Brief HLD/schema: online chess platform (matchmaking, tournaments, leaderboards).",
              },
              {
                num: "R2",
                subLabel: "System Design — Ad Pacing Service (SDE-III)",
                text: "Design an Ad Pacing Service for restaurant ad campaigns. A campaign buys a fixed click budget (e.g., 1,000 total clicks at a fixed cost per click). Ensure the budget lasts across the full campaign instead of burning out in the first few hours. Scope: traffic patterns, peak-hour demand, async click processing, DB architecture, caching, and scaling.",
              },
              {
                num: "R3",
                subLabel: "Managerial Discussion (Sr Engineering Manager, Gurgaon)",
                text: "Career choices, recent features (implementation logic, architecture, DB selection, trade-offs), ownership, and comfort with demanding work schedules.",
              },
              {
                num: "R4",
                subLabel: "Final Leadership Round (VP)",
                text: "Background, team expectations, ownership/startup mindset, and work-from-office policy.",
              },
            ],
          },
        ],
      },
      {
        id: "zm4-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Zomato SDE-1 Interview Experience | 1.5 YOE | 4 Rounds (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/zomato-sde-1-interview-experience-15-yoe-4-rounds",
          },
        ],
      },
    ],
  },

  // 5. Zomato SDE (1-2 YOE) — Fundamentals, LLD, HLD, Not Selected (package stripped)
  {
    ...LOGO,
    filename: "Zomato_SDE_Interview_Experience_1.pdf",
    logoSub: "SDE (1-2 YOE)",
    headerShort: "SDE  EXP 1",
    pdfSubject: "Zomato SDE Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Zomato Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Zomato Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ZOMATO SDE",
    title: "Zomato SDE Interview Experience 1",
    subtitle: "SDE (1-2 YOE)  |  3 Stages (CS+DSA, LLD, HLD)  |  Not Selected",
    reportTypeBadge: "PUBLIC REPORT  |  MEDIUM-HARD  |  NOT SELECTED",
    coverStats: [
      { value: "SDE", label: "ROLE" },
      { value: "1-2 YOE", label: "EXPERIENCE" },
      { value: "Med-Hard", label: "DIFFICULTY" },
      { value: "Not Selected", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Zomato SDE interview (compensation package omitted). Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "zm5-q", num: "01", label: "CS, DSA, LLD & HLD Rounds", meta: "3 Stages", isActual: true },
      { id: "zm5-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "zm5-q",
        num: "1",
        title: "All 3 Stages — Questions & Scope",
        subtitle: "Emphasis on depth across CS fundamentals and object-oriented design",
        isActual: true,
        badge: "NOT SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Fundamentals, Projects & DSA",
                text: "Core CS: what is deadlock in OS, HTTPS vs WebSockets, OOP concepts and practical usage, DBMS fundamentals (with deep follow-ups). Similar DSA problems reported: Construct an Array Having Two Given Subsequences, and Remove K Digits.",
              },
              {
                num: "R2",
                subLabel: "Low-Level Design — Food Delivery System",
                text: "Deep dive into projects (why each architecture/API/DB/tech choice was made, entities/relationships, scaling changes). LLD problem: Design a Food Delivery System focusing on classes, responsibilities, relationships, and component interactions.",
              },
              {
                num: "R3",
                subLabel: "High-Level Design & Experience",
                text: "Conversational HLD covering scaling services, databases, caching, APIs, and inter-service communication, plus general experience and problem-solving approach.",
              },
            ],
          },
        ],
      },
      {
        id: "zm5-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Zomato SDE Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/zomato-sde-interview-experience",
          },
        ],
      },
    ],
  },
];
