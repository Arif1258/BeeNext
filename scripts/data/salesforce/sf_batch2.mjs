/**
 * Salesforce Interview Experiences — Batch 2 (7 PDFs)
 * SDE-2 (1), Software Engineer (1), SMTS / Senior SE (4), TSE (1)
 * Simple English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO_DEFAULTS = {
  companyName: "Salesforce",
  logoChar: "S",
  brandA: "SALES",
  brandB: "FORCE",
  headerPrefix: "SALESFORCE",
};

export const SF_BATCH_2 = [
  // 7. SDE-2 Backend Engineer (Selected)
  {
    ...LOGO_DEFAULTS,
    filename: "Salesforce_SDE_2_Interview_Experience_1.pdf",
    logoSub: "SDE-2 BACKEND",
    headerShort: "SDE-2  EXP 1",
    pdfSubject: "Salesforce SDE-2 Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Salesforce Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Salesforce Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SALESFORCE SDE-2",
    title: "Salesforce SDE-2 Interview Experience 1",
    subtitle: "Backend Engineer  |  5 Rounds (OA, DSA/CS, LLD, HLD, HM)  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  5 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "SDE-2", label: "BACKEND" },
      { value: "90 min", label: "OA (2 Qs)" },
      { value: "4 Rounds", label: "TECH + HM" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Salesforce SDE-2 Backend Engineer selection process. Study-resource links and design solutions omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sf7-r12", num: "01", label: "Round 1 (OA) & Round 2 (DSA + CS)", meta: "7 Items", isActual: true },
      { id: "sf7-r35", num: "02", label: "Rounds 3 - 5 (LLD, HLD, HM)", meta: "3 Rounds", isActual: true },
      { id: "sf7-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sf7-r12",
        num: "1",
        title: "Round 1 (OA, 90m) & Round 2 (DSA + CS, 60m)",
        subtitle: "HackerRank OA followed by live coding and backend fundamentals",
        isActual: true,
        badge: "ROUNDS 1 & 2",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "OA", subLabel: "Round 1 — HackerRank (90 min)", text: "2 DSA problems: 1) Sliding Window (Medium). 2) Tree DP (Medium-Hard). (Exact statements not disclosed.)" },
              { num: "Q1", subLabel: "Round 2 — DSA", text: "Minimum Window Substring." },
              { num: "Q2", subLabel: "Round 2 — Design", text: "LRU Cache." },
              { num: "Q3", subLabel: "Round 2 — CS Fundamentals", text: "How HashMap works internally in Java; multithreading, synchronization, and thread safety; database indexing and transaction management; backend project trade-offs." },
            ],
          },
        ],
      },
      {
        id: "sf7-r35",
        num: "2",
        title: "Rounds 3 - 5 — LLD, HLD & Hiring Manager",
        subtitle: "Notification system LLD, distributed job scheduler HLD, and HM questions",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "R3", subLabel: "Round 3 — LLD (60 min): Notification System", text: "Support Email, SMS, and Push with multiple providers, failed retries, concurrency safety, deduplication, SOLID principles, and flexible design for future channels/providers (Strategy & Factory discussed)." },
              { num: "R4", subLabel: "Round 4 — HLD (60 min): Distributed Job Scheduler", text: "Schedule and process millions of jobs reliably. Cover requirements, APIs, DB schema, distributing jobs to workers, queues (Redis/Kafka), horizontal scaling, preventing duplicate runs, worker failures, retries, and high availability." },
              { num: "R5", subLabel: "Round 5 — HM (45 - 60 min)", text: "Hardest backend project; production issue resolved; handling design disagreements; investigating/optimizing a slow API; why Salesforce; taking ownership of a feature." },
            ],
          },
        ],
      },
      {
        id: "sf7-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Salesforce SDE-2 Backend Engineer | Interview Experience | Selected (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/salesforce-sde-2-backend-engineer-interview-experience-selected",
          },
        ],
      },
    ],
  },

  // 8. Software Engineer (OA + AI Assessment + 3 Rounds)
  {
    ...LOGO_DEFAULTS,
    filename: "Salesforce_SWE_Interview_Experience_1.pdf",
    logoSub: "SWE TRACK",
    headerShort: "SWE  EXP 1",
    pdfSubject: "Salesforce SWE Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Salesforce Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Salesforce Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SALESFORCE SWE",
    title: "Salesforce Software Engineer Interview Experience 1",
    subtitle: "HackerRank OA + AI Debugging Assessment + 3 Technical Rounds",
    reportTypeBadge: "PUBLIC REPORT  |  5 STAGES  |  PENDING",
    coverStats: [
      { value: "SWE", label: "ROLE" },
      { value: "OA + AI", label: "ASSESSMENTS" },
      { value: "3 Rounds", label: "DSA + LLD + HLD" },
      { value: "Not Shared", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Salesforce SWE hiring loop. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sf8-q", num: "01", label: "Assessments & 3 Technical Rounds", meta: "5 Stages", isActual: true },
      { id: "sf8-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sf8-q",
        num: "1",
        title: "Assessments & 3 Technical Rounds",
        subtitle: "Traditional coding OA paired with an AI-agent debugging assessment",
        isActual: true,
        badge: "5 STAGES",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "OA", subLabel: "HackerRank OA (2 Variations)", text: "1) Single Number II (find element appearing once when others appear three times). 2) Palindrome Partitioning II (minimum cuts into palindromic substrings)." },
              { num: "AI", subLabel: "AI-Based Assessment", text: "Given an existing codebase, use the platform's AI agent to identify and fix bugs so all test cases pass." },
              { num: "R1", subLabel: "Round 1 — DSA", text: "1) Search in 2D Matrix II (row- & column-sorted). 2) Aggressive Cows (maximize minimum distance between cows in stalls)." },
              { num: "R2", subLabel: "Round 2 — Project HLD -> LLD", text: "Present HLD of a previous project, then design classes, responsibilities, and component interactions for a scenario built on top of it." },
              { num: "R3", subLabel: "Round 3 — HLD: Monitoring System", text: "Functional/non-functional requirements, high-level architecture, API design, and entities/relationships." },
            ],
          },
        ],
      },
      {
        id: "sf8-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Salesforce Software Engineer Hiring Process | OA, AI Assessment and 3 Rounds (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/salesforce-software-engineer-hiring-process-oa-ai-assessment-and-3-rounds",
          },
        ],
      },
    ],
  },

  // 9. SMTS Exp 1 — Bangalore, 4 Rounds, Selected
  {
    ...LOGO_DEFAULTS,
    filename: "Salesforce_SMTS_Interview_Experience_1.pdf",
    logoSub: "SMTS TRACK",
    headerShort: "SMTS  EXP 1",
    pdfSubject: "Salesforce SMTS Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Salesforce Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Salesforce Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SALESFORCE SMTS",
    title: "Salesforce SMTS Interview Experience 1",
    subtitle: "Bangalore  |  4 Rounds (DSA, LLD, HLD, Onsite HM)  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "SMTS", label: "ROLE" },
      { value: "Bangalore", label: "LOCATION" },
      { value: "4 Rounds", label: "DSA TO HM" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Salesforce Bangalore SMTS selection process (OA preceded the 4 rounds). Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sf9-q", num: "01", label: "4 Interview Rounds", meta: "DSA/LLD/HLD/HM", isActual: true },
      { id: "sf9-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sf9-q",
        num: "1",
        title: "4 Interview Rounds — Questions & Tasks",
        subtitle: "3 technical rounds on consecutive days + onsite HM round",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "R1", subLabel: "Round 1 — DSA (2 Problems)", text: "1) Vertical Order Traversal of a Binary Tree (group by column, order by row and value). 2) Meeting Rooms II. Explain basic then optimal approach with complexity." },
              {
                num: "R2",
                subLabel: "Round 2 — LLD: News Alert & Subscription System",
                text: "Projects/cloud discussion, then design: news ingestion, user preferences, matching articles to preferences, and notification delivery. Follow-up: What happens when a user changes preferences, and which components update?",
              },
              { num: "R3", subLabel: "Round 3 — HLD: Design Uber", text: "Current projects & leadership, then design Uber (requirements, high-level architecture, deep dive into driver matching and maps)." },
              { num: "R4", subLabel: "Round 4 — Onsite Hiring Manager", text: "Resume/leadership, explain a complex project and what made it hard (STAR), and team culture fit." },
            ],
          },
        ],
      },
      {
        id: "sf9-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: 4 Rounds, | How I Got Selected as an SMTS Salesforce (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/4-rounds-how-i-got-selected-as-an-smts-salesforce",
          },
        ],
      },
    ],
  },

  // 10. SMTS / Senior SE Exp 2 — 6y 9m, 5 Rounds
  {
    ...LOGO_DEFAULTS,
    filename: "Salesforce_SMTS_Interview_Experience_2.pdf",
    logoSub: "SENIOR SE",
    headerShort: "SMTS  EXP 2",
    pdfSubject: "Salesforce SMTS Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Salesforce Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Salesforce Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SALESFORCE SENIOR SE",
    title: "Salesforce SMTS Interview Experience 2",
    subtitle: "Senior Software Engineer (6y 9m)  |  5 Rounds (Hard)  |  Pending",
    reportTypeBadge: "PUBLIC REPORT  |  5 ROUNDS  |  PENDING",
    coverStats: [
      { value: "Senior SE", label: "ROLE" },
      { value: "6y 9m", label: "EXPERIENCE" },
      { value: "5 Rounds", label: "HARD" },
      { value: "Pending", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Salesforce Senior Software Engineer loop. Algorithm hints (such as Dijkstra twice) have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sf10-r13", num: "01", label: "Rounds 1 - 3 (OA, Screen, Connect Four)", meta: "DSA + LLD", isActual: true },
      { id: "sf10-r45", num: "02", label: "Rounds 4 - 5 (Notification HLD & HM)", meta: "HLD + HM", isActual: true },
      { id: "sf10-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sf10-r13",
        num: "1",
        title: "Rounds 1 - 3 — OA, Screening & Onsite DSA/LLD",
        subtitle: "Escalates from coding problems to extensible game design",
        isActual: true,
        badge: "ROUNDS 1 - 3",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "R1", subLabel: "Round 1 — OA (2 Qs)", text: "1 Medium DSA problem + 1 harder bitmasking problem (exact statements not disclosed)." },
              { num: "R2", subLabel: "Round 2 — Screening (1.5 hr)", text: "30m: 2 Medium DSA problems. 60m: LLD focusing on classes, responsibilities, and interactions (exact prompt not disclosed)." },
              { num: "R3-a", subLabel: "Round 3 — Onsite DSA (1.5 hr total)", text: "Graph nodes 1 to n, where each node has x = shortest distance from node n. Find all paths from node 1 to node n where x strictly decreases at each step. Follow-ups: property justification and large-graph scaling." },
              { num: "R3-b", subLabel: "Round 3 — LLD: Connect Four", text: "Model Game, Board, Player, Move, move validation, turn management, winner detection, and keeping game logic clean and extensible." },
            ],
          },
        ],
      },
      {
        id: "sf10-r45",
        num: "2",
        title: "Rounds 4 & 5 — Notification HLD & Hiring Manager",
        subtitle: "Kafka deep dive, string hashing, messaging HLD, and Temporal",
        isActual: true,
        badge: "ROUNDS 4 & 5",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "R4", subLabel: "Round 4 — HLD: Notification Service", text: "Support high/low priorities, templates, user preferences, DND, scalability, availability, failure recovery, and resilience. Deep Kafka topics: partitions, consumer groups, ordering, retries, duplicates, consumer lag, scaling, and slow consumers." },
              { num: "R5", subLabel: "Round 5 — HM (1 hr 15 min)", text: "Biggest accomplishment, major project, conflict with teammate/manager, project that went off track, lessons learned. Technical: implement hashing for a String & discuss good hash functions; design a scalable Messaging System; architecture of Temporal (resume-based)." },
            ],
          },
        ],
      },
      {
        id: "sf10-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Salesforce Senior Software Engineer Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/salesforce-senior-software-engineer-interview-experience",
          },
        ],
      },
    ],
  },

  // 11. SMTS Exp 3 — 5+ YOE, Elevator System LLD
  {
    ...LOGO_DEFAULTS,
    filename: "Salesforce_SMTS_Interview_Experience_3.pdf",
    logoSub: "SMTS TRACK",
    headerShort: "SMTS  EXP 3",
    pdfSubject: "Salesforce SMTS Interview Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  Salesforce Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Salesforce Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SALESFORCE SMTS",
    title: "Salesforce SMTS Interview Experience 3",
    subtitle: "5+ YOE  |  4 Rounds (OA, DSA, Elevator LLD, HM)  |  Pending",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  PENDING",
    coverStats: [
      { value: "SMTS", label: "ROLE" },
      { value: "5+ YOE", label: "EXPERIENCE" },
      { value: "60 min", label: "OA (2 Qs)" },
      { value: "Pending", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Salesforce SMTS loop. Solution hints (sliding window/backtracking) removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sf11-q", num: "01", label: "All 4 Rounds & Questions", meta: "4 Rounds", isActual: true },
      { id: "sf11-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sf11-q",
        num: "1",
        title: "All 4 Rounds — Questions & Scope",
        subtitle: "OA, coding + engineering trade-offs, Elevator LLD, and HM",
        isActual: true,
        badge: "ACTUAL ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "R1", subLabel: "OA (60 min, 2 Qs)", text: "1) Smallest contiguous sequence containing all required words (handle repeated words). 2) Generate all permutations of a word with unique characters." },
              { num: "R2", subLabel: "DSA + Engineering Discussion", text: "1) Balls moving in opposite directions colliding by strength — determine remaining balls (Asteroid Collision style). 2) Climbing mountain peaks using limited climbing kits and helicopter rides (reach as far as possible). Plus a work trade-off discussion comparing two technical approaches." },
              { num: "R3", subLabel: "LLD: Design an Elevator System", text: "Model elevators, floors, requests, and a controller. Decide which elevator serves each new request considering distance, direction, existing stops, and pending requests to reduce wait time across multiple elevators." },
              { num: "R4", subLabel: "Hiring Manager", text: "Project architecture, ownership, alternatives considered, scaling at high traffic, redesign ideas, conflict with another engineer, mentoring juniors, strengths, and growth areas." },
            ],
          },
        ],
      },
      {
        id: "sf11-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Salesforce SMTS Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/salesforce-smts-interview-experience",
          },
        ],
      },
    ],
  },

  // 12. SMTS Exp 4 — 5+ YOE, Grafana HLD, Selected
  {
    ...LOGO_DEFAULTS,
    filename: "Salesforce_SMTS_Interview_Experience_4.pdf",
    logoSub: "SMTS TRACK",
    headerShort: "SMTS  EXP 4",
    pdfSubject: "Salesforce SMTS Interview Experience 4 - Questions Only",
    footerLeft: "BEENEXT  |  Salesforce Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Salesforce Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SALESFORCE SMTS",
    title: "Salesforce SMTS Interview Experience 4",
    subtitle: "5+ YOE  |  5 Rounds (HM Screen, DSA, Grafana HLD, Director, Onsite)  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  5 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "SMTS", label: "ROLE" },
      { value: "5+ YOE", label: "EXPERIENCE" },
      { value: "5 Rounds", label: "HLD HEAVY" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Salesforce SMTS selection process. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sf12-q", num: "01", label: "All 5 Rounds Summary", meta: "5 Rounds", isActual: true },
      { id: "sf12-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sf12-q",
        num: "1",
        title: "All 5 Rounds — Questions & Scope",
        subtitle: "First-principles architecture reasoning across five rounds",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "R1", subLabel: "Managerial + Technical Screen", text: "Current role, projects, microservices architecture, scaling under growing traffic, and architectural decisions." },
              { num: "R2", subLabel: "DSA (2 Problems)", text: "1) Maximum of Minimums for Every Window Size (with extra constraints). 2) Sliding Window Maximum." },
              { num: "R3", subLabel: "HLD: Observability Platform (Grafana-like)", text: "Design a monitoring and observability platform. Expect first-principles questioning (including justifying why a database is needed over a flat file)." },
              { num: "R4", subLabel: "Director / Managerial + Technical", text: "Resume across prior organizations; Kafka, Inbox/Outbox patterns, scalability, distributed systems, team charter, and motivation to join Salesforce." },
              { num: "R5", subLabel: "Onsite Managerial", text: "Conversational managerial wrap-up with the Round 1 hiring manager." },
            ],
          },
        ],
      },
      {
        id: "sf12-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Salesforce SMTS Interview Experience | Senior Software Engineer (5+ YOE) (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/salesforce-smts-interview-experience-senior-software-engineer-5-yoe",
          },
        ],
      },
    ],
  },

  // 13. Technical Support Engineer (TSE)
  {
    ...LOGO_DEFAULTS,
    filename: "Salesforce_TSE_Interview_Experience_1.pdf",
    logoSub: "TSE TRACK",
    headerShort: "TSE  EXP 1",
    pdfSubject: "Salesforce TSE Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Salesforce Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Salesforce Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SALESFORCE TSE",
    title: "Salesforce TSE Interview Experience 1",
    subtitle: "Technical Support Engineer (Hyderabad In-Person)  |  2+ YOE  |  Java Code Review",
    reportTypeBadge: "PUBLIC REPORT  |  IN-PERSON  |  NOT SELECTED",
    coverStats: [
      { value: "TSE", label: "ROLE" },
      { value: "No OA", label: "IN-PERSON" },
      { value: "30 - 45m", label: "ROUND 1" },
      { value: "Not Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Salesforce Hyderabad TSE in-person drive. The exact missing-code solution (try-catch implementation) has been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sf13-q", num: "01", label: "Technical Round 1 (30 - 45 min)", meta: "Code Review", isActual: true },
      { id: "sf13-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sf13-q",
        num: "1",
        title: "Technical Round 1 (In-Person, 30 - 45 min)",
        subtitle: "No online assessment; live Java debugging and production failure review",
        isActual: true,
        badge: "ACTUAL ROUND",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "Intro & Experience", text: "Self-introduction and evaluation of Java experience." },
              { num: "Q2", subLabel: "Code Review & Bug Identification", text: "Given a snippet of application code, find what is wrong and explain what could fail in a production environment." },
              { num: "Q3", subLabel: "Live Fix", text: "Implement the missing error/exception-handling logic from scratch in Java. (Exact snippet was not disclosed.)" },
            ],
          },
          {
            type: "bullets",
            items: ["Outcome: Round ended after the live Java implementation could not be completed."],
          },
        ],
      },
      {
        id: "sf13-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Salesforce TSE Technical Support Engineer 2+ Year Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/salesforce-tse-technical-support-engineer-2-yrs-exp",
          },
        ],
      },
    ],
  },
];
