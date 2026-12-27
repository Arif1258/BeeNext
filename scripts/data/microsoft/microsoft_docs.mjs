/**
 * Microsoft Interview Experiences (8 PDFs)
 * SWE Intern (1), Software Engineer / L61 (2), SDE-2 / L62 (5)
 * Simple, clear English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO_DEFAULTS = {
  companyName: "Microsoft",
  logoChar: "M",
  brandA: "MICRO",
  brandB: "SOFT",
  headerPrefix: "MICROSOFT",
};

export const MICROSOFT_DOCS = [
  // 1. Microsoft SWE Intern Interview Experience 1 (FREE — 1st Microsoft PDF)
  {
    ...LOGO_DEFAULTS,
    filename: "Microsoft_SWE_Intern_Interview_Experience_1.pdf",
    logoSub: "SWE INTERN TRACK",
    headerShort: "SWE INTERN  EXP 1",
    pdfSubject: "Microsoft SWE Intern Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Microsoft Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Microsoft Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  MICROSOFT SWE INTERN",
    title: "Microsoft SWE Intern Interview Experience 1",
    subtitle: "Campus Hiring (India)  |  OA + 3 Rounds  |  Medium-Hard  |  Rejected",
    reportTypeBadge: "PUBLIC REPORT  |  OA + 3 ROUNDS  |  NOT SELECTED",
    coverStats: [
      { value: "SWE Intern", label: "ROLE" },
      { value: "OA (2 Qs)", label: "ONLINE TEST" },
      { value: "3 Rounds", label: "TECH + HR" },
      { value: "Rejected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Microsoft India SWE Intern campus process. All solution hints and algorithm choices have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "m1-ov", num: "01", label: "Process Overview", meta: "4 Stages", isActual: true },
      { id: "m1-q", num: "02", label: "Reported Questions by Round", meta: "6 Items", isActual: true },
      { id: "m1-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "m1-ov",
        num: "1",
        title: "Process Overview",
        subtitle: "3rd-year campus hiring drive in India",
        isActual: true,
        badge: "NOT SELECTED",
        blocks: [
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported Microsoft SWE Intern Campus Flow",
              tag: "STAGE FLOW",
              height: 58,
              steps: [
                { title: "OA", sub: "2 Coding Qs", accent: true },
                { title: "Tech 1", sub: "Med-Hard" },
                { title: "Tech 2", sub: "Med-Hard", accent: true },
                { title: "Tech + HR", sub: "Projects + Q" },
                { title: "Result", sub: "Rejected" },
              ],
            },
          },
          {
            type: "table",
            headers: ["Round", "Reported Focus"],
            widths: [28, 72],
            rows: [
              ["Online Assessment", "2 medium coding problems with edge cases."],
              ["Technical Round 1", "Array coding problem with optimization follow-up."],
              ["Technical Round 2", "Linked list, lock problem, and tree traversal. Focus on debugging and reasoning."],
              ["Technical + Behavioral", "Coding problem plus deep discussion of project work and decisions."],
            ],
          },
        ],
      },
      {
        id: "m1-q",
        num: "2",
        title: "Reported Questions by Round",
        subtitle: "Exact sample cases and constraints were not disclosed in the source",
        isActual: true,
        badge: "ACTUAL SCOPE",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Online Assessment — Coding Problem",
                text: "Grid optimization problem: Move from the top-left cell to the bottom-right cell while maximizing the total collected value. (Second OA problem was not disclosed.)",
              },
              {
                num: "Q2",
                subLabel: "Technical Round 1 — Array Problem",
                text: "Longest Subarray with Consecutive Elements. Start with a basic solution and then optimize it to O(n) time.",
                followUps: ["Can you solve this in a single pass through the array?"],
              },
              {
                num: "Q3",
                subLabel: "Technical Round 2 — Linked List",
                text: "Reverse a Linked List.",
              },
              {
                num: "Q4",
                subLabel: "Technical Round 2 — Lock Problem",
                text: "Open the Lock. Discuss edge cases, reasoning, debugging, and time/space complexity.",
              },
              {
                num: "Q5",
                subLabel: "Technical Round 2 — Trees",
                text: "Tree traversal problems (exact variants were not disclosed).",
              },
              {
                num: "Q6",
                subLabel: "Technical + Behavioral Round",
                text: "Gas Station problem (discuss a basic solution before coding). Also answer questions about your personal contribution and technical choices in your projects.",
              },
            ],
          },
        ],
      },
      {
        id: "m1-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Microsoft SWE Intern Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/microsoft-swe-intern-interview-experience-india",
          },
        ],
      },
    ],
  },

  // 2. Microsoft Software Engineer Interview Experience 1 (L61)
  {
    ...LOGO_DEFAULTS,
    filename: "Microsoft_Software_Engineer_Interview_Experience_1.pdf",
    logoSub: "SWE (L61) TRACK",
    headerShort: "SWE L61  EXP 1",
    pdfSubject: "Microsoft Software Engineer Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Microsoft Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Microsoft Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  MICROSOFT SOFTWARE ENGINEER",
    title: "Microsoft Software Engineer Interview Experience 1",
    subtitle: "L61  |  45-Min HackerRank Live Coding Round  |  Rejected",
    reportTypeBadge: "PUBLIC REPORT  |  LIVE CODING  |  REJECTED",
    coverStats: [
      { value: "L61 SWE", label: "ROLE LEVEL" },
      { value: "45 min", label: "ROUND DURATION" },
      { value: "1 Problem", label: "HACKERRANK" },
      { value: "Rejected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Microsoft L61 live coding round. All algorithm and graph-ordering hints have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "m2-ov", num: "01", label: "Round Format & Problem Statement", meta: "45 min", isActual: true },
      { id: "m2-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "m2-ov",
        num: "1",
        title: "Round Format & Problem Statement",
        subtitle: "10 to 15 min intro/projects followed by ~30 min coding on HackerRank",
        isActual: true,
        badge: "ACTUAL ROUND",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Alien Dictionary (Character Order Problem)",
              difficulty: "LIVE CODING",
              statement:
                "You are given a list of words that are already sorted according to an unknown alphabet order. Find a valid ordering of characters in that language. Also handle invalid word orderings where no valid order exists.",
              examples: [
                "[\"baa\", \"abcd\"] -> first differing characters show 'b' must come before 'a'.",
                "Invalid prefix edge case: [\"abcd\", \"abc\"] -> longer word appears before its own prefix (invalid ordering).",
              ],
              constraints: [
                "Note: Full input list, expected complete output string, and numeric bounds were not disclosed in the original report.",
              ],
            },
          },
          {
            type: "bullets",
            items: [
              "Final outcome: Rejected (candidate ran out of time after ~30 minutes of coding).",
            ],
          },
        ],
      },
      {
        id: "m2-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Microsoft L61 Software Engineer HackerRank Interview Experience (2026) (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/microsoft-l61-software-engineer-hackerrank-interview-experience-2026",
          },
        ],
      },
    ],
  },

  // 3. Microsoft Software Engineer Interview Experience 2 (4 YOE)
  {
    ...LOGO_DEFAULTS,
    filename: "Microsoft_Software_Engineer_Interview_Experience_2.pdf",
    logoSub: "SWE (4 YOE) TRACK",
    headerShort: "SWE  EXP 2",
    pdfSubject: "Microsoft Software Engineer Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Microsoft Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Microsoft Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  MICROSOFT SOFTWARE ENGINEER",
    title: "Microsoft Software Engineer Interview Experience 2",
    subtitle: "4 YOE  |  OA + DSA + LLD + HLD (Cleared All)  |  Awaiting HM Round",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  WAITING FOR HM",
    coverStats: [
      { value: "SWE (4 YOE)", label: "ROLE" },
      { value: "OA + 3", label: "COMPLETED ROUNDS" },
      { value: "DSA+LLD+HLD", label: "TOPICS" },
      { value: "Cleared", label: "WAITING HM" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Microsoft Software Engineer loop (4 YOE). Candidate-proposed ID generation and design solutions have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "m3-ov", num: "01", label: "Round Overview", meta: "4 Stages", isActual: true },
      { id: "m3-q", num: "02", label: "Questions by Round (OA, DSA, LLD, HLD)", meta: "5 Items", isActual: true },
      { id: "m3-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "m3-ov",
        num: "1",
        title: "Round Overview",
        subtitle: "All virtual rounds held on the same day after clearing HackerRank OA",
        isActual: true,
        badge: "CLEARED (WAIT HM)",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Format & Result"],
            widths: [28, 72],
            rows: [
              ["Round 1: OA", "HackerRank; 2 medium DSA coding problems. Result: Cleared."],
              ["Round 2: DSA", "Live coding in Java (matched resume stack) + 1 follow-up. Result: Cleared."],
              ["Round 3: LLD", "Object-oriented design; pseudocode allowed. Result: Cleared."],
              ["Round 4: HLD", "Scalable distributed system design. Result: Cleared. Waiting for HM round."],
            ],
          },
        ],
      },
      {
        id: "m3-q",
        num: "2",
        title: "Questions by Round",
        subtitle: "Reported coding and design tasks",
        isActual: true,
        badge: "ACTUAL ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "Round 1 — OA (HackerRank)", text: "Maximum XOR of Two Numbers in an Array (Medium)." },
              { num: "Q2", subLabel: "Round 1 — OA (HackerRank)", text: "Buy Flowers (Medium)." },
              {
                num: "Q3",
                subLabel: "Round 2 — DSA (Java)",
                text: "A variation of Maximum Number of Intersections on the Chart, plus one follow-up question. (Exact variation details were not disclosed.)",
              },
              {
                num: "Q4",
                subLabel: "Round 3 — Low-Level Design (LLD)",
                text: "Design a music streaming application similar to Spotify. Cover core classes and responsibilities, interfaces and enums, component interactions, and modular, extensible design. Full code was not required; pseudocode was fine.",
              },
              {
                num: "Q5",
                subLabel: "Round 4 — High-Level Design (HLD)",
                text: "Design a URL Shortener service. Discussion areas: multi-region deployments, generating unique IDs at scale, comparing ID generation strategies, and distributed trade-offs.",
              },
            ],
          },
        ],
      },
      {
        id: "m3-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Microsoft Software Engineer Interview Experience (4 YOE) (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/microsoft-software-engineer-interview-experience-4-yoe",
          },
        ],
      },
    ],
  },

  // 4. Microsoft SDE-2 Interview Experience 1 (3+ YOE)
  {
    ...LOGO_DEFAULTS,
    filename: "Microsoft_SDE_2_Interview_Experience_1.pdf",
    logoSub: "SDE-2 TRACK",
    headerShort: "SDE-2  EXP 1",
    pdfSubject: "Microsoft SDE-2 Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Microsoft Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Microsoft Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  MICROSOFT SDE-2",
    title: "Microsoft SDE-2 Interview Experience 1",
    subtitle: "3+ YOE  |  3 Virtual Rounds (HLD, LLD, Coding)  |  Rejected",
    reportTypeBadge: "PUBLIC REPORT  |  3 ROUNDS  |  REJECTED",
    coverStats: [
      { value: "SDE-2", label: "ROLE LEVEL" },
      { value: "3+ YOE", label: "EXPERIENCE" },
      { value: "3 Virtual", label: "ROUNDS" },
      { value: "Rejected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Microsoft SDE-2 interview process. Proposed architectures, class hierarchies, and algorithm approaches have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "m4-ov", num: "01", label: "Round Overview", meta: "3 Rounds", isActual: true },
      { id: "m4-r12", num: "02", label: "Round 1 (HLD) & Round 2 (LLD)", meta: "Design Qs", isActual: true },
      { id: "m4-r3", num: "03", label: "Round 3 (Coding)", meta: "2 Disclosed", isActual: true },
      { id: "m4-src", num: "04", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "m4-ov",
        num: "1",
        title: "Round Overview",
        subtitle: "Three virtual rounds for SDE-2 (3+ years experience)",
        isActual: true,
        badge: "REJECTED",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Duration & Reported Focus"],
            widths: [28, 72],
            rows: [
              ["Round 1: Architecture", "70 min; 40m resume/distributed systems deep dive + 30m HLD."],
              ["Round 2: LLD + Code", "60 min; 30m RBAC domain modeling + 30m access-evaluation method."],
              ["Round 3: Coding", "60 min; 3 coding problems noted in header (2 disclosed in report)."],
            ],
          },
        ],
      },
      {
        id: "m4-r12",
        num: "2",
        title: "Round 1 (HLD) & Round 2 (LLD)",
        subtitle: "Architecture and role-based access control prompts",
        isActual: true,
        badge: "DESIGN ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Round 1, Part 1 — Work History & Distributed Systems (~40 min)",
                text: "Explain operational metrics, throughput limits, and latency SLAs of systems you built. Discuss trade-offs between strong and eventual consistency, handling production incidents, monitoring/telemetry, and graceful degradation under heavy load.",
              },
              {
                num: "Q2",
                subLabel: "Round 1, Part 2 — High-Level Design (~30 min)",
                text: "Design a scalable Notification and Alerting System (SMS, Email, Push Notifications) for millions of concurrent users. Cover non-functional requirements (throughput, availability, latency, deduplication), scaling, provider rate limits, and storing notification status and history.",
              },
              {
                num: "Q3",
                subLabel: "Round 2 — Low-Level Design & Coding (60 min)",
                text: "Model an Authorization and Role-Based Access Control (RBAC) system with dynamic policy rules. Determine if a user or service principal can run an action on a protected resource using inherited roles, resource attributes, and runtime context (e.g., IP or time of day). Follow-up: Implement evaluateAccess(Subject user, Resource resource, Action action, Context context) returning ALLOW or DENY.",
              },
            ],
          },
        ],
      },
      {
        id: "m4-r3",
        num: "3",
        title: "Round 3 (Coding — 2 Disclosed Problems)",
        subtitle: "Third coding problem was not disclosed in the original report",
        isActual: true,
        badge: "CODING ROUND",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q4",
                subLabel: "Task 1 — Medium",
                text: "Given a string s and an integer k, return the length of the longest substring that contains at most k distinct characters.",
              },
              {
                num: "Q5",
                subLabel: "Task 2 — Medium",
                text: "Given the root of a binary tree, a startValue, and a destValue, find the shortest path from the start node to the destination node using the direction letters 'L' (left), 'R' (right), and 'U' (up).",
              },
            ],
          },
        ],
      },
      {
        id: "m4-src",
        num: "4",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Microsoft Interview Experience | 3+ Years Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/microsoft-interview-experience-3-years-experience",
          },
        ],
      },
    ],
  },

  // 5. Microsoft SDE-2 Interview Experience 2 (3+ YOE, Attack Path OOD + 3 DSA)
  {
    ...LOGO_DEFAULTS,
    filename: "Microsoft_SDE_2_Interview_Experience_2.pdf",
    logoSub: "SDE-2 TRACK",
    headerShort: "SDE-2  EXP 2",
    pdfSubject: "Microsoft SDE-2 Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Microsoft Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Microsoft Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  MICROSOFT SDE-2",
    title: "Microsoft SDE-2 Interview Experience 2",
    subtitle: "3+ YOE  |  HM + HLD, Attack-Path OOD & 3 DSA Problems  |  Rejected",
    reportTypeBadge: "PUBLIC REPORT  |  3 ROUNDS  |  REJECTED",
    coverStats: [
      { value: "3+ YOE", label: "EXPERIENCE" },
      { value: "3 Rounds", label: "HM + OOD + DSA" },
      { value: "3 DSA", label: "60 MIN ROUND" },
      { value: "Rejected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Microsoft interview (3+ YOE). All algorithm choices, data structures, and complexity answers have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "m5-r12", num: "01", label: "Round 1 (HM + HLD) & Round 2 (OOD)", meta: "Design Qs", isActual: true },
      { id: "m5-r3", num: "02", label: "Round 3 (DSA — 60 min)", meta: "3 Problems", isActual: true },
      { id: "m5-src", num: "03", label: "Feedback & Source", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "m5-r12",
        num: "1",
        title: "Round 1 (HM + HLD) & Round 2 (OOD)",
        subtitle: "Work history, system scaling, and attack-path modeling",
        isActual: true,
        badge: "ROUNDS 1 & 2",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Round 1 — Hiring Manager (~50 min) & System Design (~30 min)",
                text: "Discuss resume, past projects, current duties, and technical decisions. Then design a system starting from a single client and expand it to handle load balancing, horizontal scaling, database sharding, and growing traffic. (Exact service topic was not specified in the report.)",
              },
              {
                num: "Q2",
                subLabel: "Round 2, Part 1 — Object-Oriented Design: Attack Path System",
                text: "Design a system that represents attack paths across infrastructure components. Key entities: Node (ID, name, criticality), VirtualMachine (extends Node, internet-connectivity flag), Database (extends Node, sensitive-data flag), Edge (source, target, criticality), and AttackPath (nodes, edges, overall severity).",
              },
              {
                num: "Q3",
                subLabel: "Round 2, Part 2 — Implementation",
                text: "Write a function to validate and build an attack path using the given nodes and edges.",
              },
            ],
          },
        ],
      },
      {
        id: "m5-r3",
        num: "2",
        title: "Round 3 — Data Structures & Algorithms (60 min)",
        subtitle: "Three coding problems reported in full",
        isActual: true,
        badge: "3 CODING QS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q4",
                subLabel: "Question 1 — Maximum Consecutive Ones After K Flips",
                text: "Given a binary array, find the maximum number of consecutive 1s you can get by flipping at most K zeros.",
              },
              {
                num: "Q5",
                subLabel: "Question 2 — Minimum Time to Burn a Binary Tree",
                text: "Given a binary tree (with parent pointers) and a target node, find the minimum time needed to burn the whole tree if fire spreads to adjacent nodes every second.",
              },
              {
                num: "Q6",
                subLabel: "Question 3 — Message Filtering Within a K-Second Window",
                text: "Given a list of messages with timestamps and a time window K, return a boolean array showing whether each message should be accepted or suppressed. A message is accepted only if it was not accepted within the previous K seconds.",
                followUps: ["What changes if you need to track every occurrence instead of only accepted occurrences?"],
              },
            ],
          },
        ],
      },
      {
        id: "m5-src",
        num: "3",
        title: "Outcome, Feedback & Source Attribution",
        subtitle: "Interviewer feedback and public report link",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            items: [
              "Final result: Rejected. Feedback noted strong DSA and OOD design discussion, but the Round 2 code was unfinished and Round 1 needed more practical system-design depth.",
            ],
          },
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Microsoft Interview Experience (3+ YOE) (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/microsoft-interview-experience-3-yoe",
          },
        ],
      },
    ],
  },

  // 6. Microsoft SDE-2 Interview Experience 3 (L62, Selected)
  {
    ...LOGO_DEFAULTS,
    filename: "Microsoft_SDE_2_Interview_Experience_3.pdf",
    logoSub: "L62 TRACK",
    headerShort: "L62  EXP 3",
    pdfSubject: "Microsoft SDE-2 Interview Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  Microsoft Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Microsoft Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  MICROSOFT SDE-2 (L62)",
    title: "Microsoft SDE-2 Interview Experience 3",
    subtitle: "L62 Software Engineer  |  4 Rounds (Careers Page)  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "L62", label: "ROLE LEVEL" },
      { value: "4 Rounds", label: "HM TO AA" },
      { value: "3 Coding + 1", label: "ROUND SPLIT" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Microsoft L62 selection process. Solution approaches (stack, heap, buckets, backtracking) have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "m6-r12", num: "01", label: "Round 1 (HM) & Round 2 (Architecture)", meta: "2 Rounds", isActual: true },
      { id: "m6-r34", num: "02", label: "Round 3 (Backups) & Round 4 (AA)", meta: "2 Rounds", isActual: true },
      { id: "m6-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "m6-r12",
        num: "1",
        title: "Round 1 (HM Screening) & Round 2 (Architecture)",
        subtitle: "45-min coding screen and deep dive into current project design",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Round 1 — Decode String (45 min)",
              difficulty: "ACTUAL Q1",
              statement: "Given an encoded string with nested counts and brackets, return its decoded string. Dry-run your solution and explain time and space complexity.",
              examples: ["Input: \"3[a2[c]]\"  ->  Output: \"accaccacc\""],
            },
          },
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q2",
                subLabel: "Round 2 — Project Architecture & HLD Follow-Ups",
                text: "Draw the architecture of your current project and answer these follow-ups:",
                followUps: [
                  "Why did you choose this architecture?",
                  "How do different services communicate?",
                  "Where is caching used?",
                  "What happens if one service goes down?",
                  "How does the system handle growing traffic?",
                  "What would you redesign if traffic became 10x larger?",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "m6-r34",
        num: "2",
        title: "Round 3 (Production Coding) & Round 4 (AA Round)",
        subtitle: "Database backup retention policy and Combination Sum",
        isActual: true,
        badge: "ROUNDS 3 & 4",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q3",
                subLabel: "Round 3 — Database Backup Retention System",
                text: "Given a list of database backups (each with backup_id, metadata, and createdTime), keep the 7 most recent backups and return all backups that should be deleted.",
                followUps: [
                  "Make the retention count configurable.",
                  "Keep the latest backup for each day of a week.",
                  "Keep the latest backup for each week of a month.",
                  "Keep the latest backup for each month of the previous four months.",
                  "Handle invalid or incomplete backup data and keep the code easy to extend for future rules.",
                  "Discuss edge cases, fault tolerance, and making the code production-ready.",
                ],
              },
            ],
          },
          {
            type: "codingSpec",
            spec: {
              title: "Round 4 (AA) — Combination Sum + Behavioral",
              difficulty: "ACTUAL Q4",
              statement:
                "Given an array of distinct integers candidates and a target integer, return all combinations whose sum equals target. The same number may be chosen multiple times. Discuss complexity. Also answer behavioral questions on ownership, disagreements, learning from mistakes, and major technical decisions.",
              examples: ["candidates = [2, 3, 6, 7], target = 7  ->  Output: [[2, 2, 3], [7]]"],
            },
          },
        ],
      },
      {
        id: "m6-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Microsoft L62 Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/microsoft-l62-interview-experience",
          },
        ],
      },
    ],
  },

  // 7. Microsoft SDE-2 Interview Experience 4 (L62 India, 6+ YOE)
  {
    ...LOGO_DEFAULTS,
    filename: "Microsoft_SDE_2_Interview_Experience_4.pdf",
    logoSub: "L62 INDIA TRACK",
    headerShort: "L62  EXP 4",
    pdfSubject: "Microsoft SDE-2 Interview Experience 4 - Questions Only",
    footerLeft: "BEENEXT  |  Microsoft Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Microsoft Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  MICROSOFT SDE-2 (L62)",
    title: "Microsoft SDE-2 Interview Experience 4",
    subtitle: "India  |  6+ YOE  |  4 Rounds (LLD, HLD, Data Telemetry, HM)  |  Positive Feedback",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  OFFER IN PROCESS",
    coverStats: [
      { value: "SDE-2 (L62)", label: "ROLE LEVEL" },
      { value: "6+ YOE", label: "EXPERIENCE" },
      { value: "4 Rounds", label: "DESIGN + HM" },
      { value: "Positive", label: "OFFER PROCESS" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Microsoft L62 India loop (direct careers portal). All candidate answers and implementation hints have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "m7-r12", num: "01", label: "Round 1 (LRU Cache) & Round 2 (URL Shortener)", meta: "LLD + HLD", isActual: true },
      { id: "m7-r34", num: "02", label: "Round 3 (Telemetry) & Round 4 (HM — 1.5 hr)", meta: "Design + DB", isActual: true },
      { id: "m7-src", num: "03", label: "Post-Interview & Source", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "m7-r12",
        num: "1",
        title: "Round 1 (Coding & LLD) & Round 2 (System Design)",
        subtitle: "Caching design, OOP concepts, and URL Shortener HLD",
        isActual: true,
        badge: "ROUNDS 1 & 2",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Round 1 — LRU Cache & OOP Follow-Ups",
                text: "Discuss caching types you have used, then implement an LRU Cache (explain data structures, class methods, test examples, and time/space complexity).",
                followUps: [
                  "How would you make the LRU Cache thread-safe?",
                  "Can you implement the LRU Cache class as a Singleton?",
                  "What are some reasons to make an LRU Cache a Singleton?",
                  "What is the difference between inheritance and composition?",
                ],
              },
              {
                num: "Q2",
                subLabel: "Round 2 — High-Level Design: URL Shortener",
                text: "Design a URL Shortener (functional and non-functional requirements, capacity estimation, API design, high-level diagram, and component interactions).",
                followUps: ["How would you prevent DDoS attacks in this system?"],
              },
            ],
          },
        ],
      },
      {
        id: "m7-r34",
        num: "2",
        title: "Round 3 (Data Team / HLD) & Round 4 (HM — 1.5 Hours)",
        subtitle: "Rescheduled with CPC team under WSD org; deep database and behavioral round",
        isActual: true,
        badge: "ROUNDS 3 & 4",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q3",
                subLabel: "Round 3 — Data Telemetry System & Team Fit",
                text: "Original round asked to redesign your current project with changed requirements (rescheduled after call drops). Rescheduled round asked: (1) How would you adjust to a data-heavy team from a backend background? (2) What strengths do you bring as a Software Engineer? (3) Design a Data Telemetry System.",
              },
              {
                num: "Q4",
                subLabel: "Round 4 — Hiring Manager: Project & Car Parking System",
                text: "Explain a challenging project end-to-end (your role, major design choices, challenges, and what you would do differently today). Then design a Car Parking System (high-level diagram and component choices).",
              },
              {
                num: "Q5",
                subLabel: "Round 4 — Database Topics & Behavioral Prompts",
                text: "Database topics asked: selection strategies, indexing, partitioning, query optimization, writing SQL queries for different use cases, and handling transactions.",
                followUps: [
                  "How do you work with people who are difficult to collaborate with?",
                  "Tell me about a time you disagreed with a co-worker and how you handled it.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "m7-src",
        num: "3",
        title: "Post-Interview Status & Source Attribution",
        subtitle: "Document verification and public report link",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            items: [
              "Positive feedback received across all rounds; documents submitted and compensation/location discussed (offer generation delayed by internal job-ID migration).",
            ],
          },
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Microsoft (L62) SDE 2 Interview Experience | India (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/microsoft-l62-sde-2-interview-experience-india",
          },
        ],
      },
    ],
  },

  // 8. Microsoft SDE-2 Interview Experience 5 (Software Engineer 2 — DSA + Chess)
  {
    ...LOGO_DEFAULTS,
    filename: "Microsoft_SDE_2_Interview_Experience_5.pdf",
    logoSub: "SDE-2 TRACK",
    headerShort: "SDE-2  EXP 5",
    pdfSubject: "Microsoft SDE-2 Interview Experience 5 - Questions Only",
    footerLeft: "BEENEXT  |  Microsoft Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Microsoft Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  MICROSOFT SDE-2",
    title: "Microsoft SDE-2 Interview Experience 5",
    subtitle: "Virtual Round (50 min)  |  1 DSA Problem + Design Chess  |  Rejected",
    reportTypeBadge: "PUBLIC REPORT  |  50 MIN VIRTUAL  |  REJECTED",
    coverStats: [
      { value: "SE-2", label: "ROLE" },
      { value: "50 min", label: "ROUND DURATION" },
      { value: "DSA + LLD", label: "2 TASKS" },
      { value: "Rejected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Microsoft Software Engineer 2 virtual interview (two interviewers). Binary-search solution hints have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "m8-dsa", num: "01", label: "DSA Problem: Koko Eating Bananas", meta: "3 Examples", isActual: true },
      { id: "m8-sd", num: "02", label: "System Design: Design Chess", meta: "LLD + DB", isActual: true },
      { id: "m8-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "m8-dsa",
        num: "1",
        title: "DSA Problem — Koko Eating Bananas",
        subtitle: "Asked to write and run working code in JavaScript and explain complexity",
        isActual: true,
        badge: "ACTUAL Q1",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Koko Eating Bananas",
              difficulty: "DSA (LIVE RUN)",
              statement:
                "There are n piles of bananas, where the i-th pile has piles[i] bananas. Guards return in h hours. Koko chooses a constant eating speed k bananas per hour. Each hour she picks one pile and eats k bananas (or the whole pile if it has fewer than k bananas). Return the minimum integer k so Koko finishes all bananas within h hours.",
              examples: [
                "Input: piles = [3, 6, 7, 11], h = 8  ->  Output: 4",
                "Input: piles = [30, 11, 23, 4, 20], h = 5  ->  Output: 30",
                "Input: piles = [30, 11, 23, 4, 20], h = 6  ->  Output: 23",
              ],
            },
          },
        ],
      },
      {
        id: "m8-sd",
        num: "2",
        title: "System Design — Design Chess from Scratch",
        subtitle: "Expected areas to cover during the same 50-minute session",
        isActual: true,
        badge: "ACTUAL Q2",
        blocks: [
          {
            type: "bullets",
            items: [
              "Core classes and their relationships.",
              "Interfaces and abstractions.",
              "Game and player models.",
              "Chess pieces and their behavior.",
              "Database design.",
              "Overall system architecture.",
            ],
          },
          {
            type: "bullets",
            items: [
              "Final result: Rejected (candidate could not finish the Chess design discussion in time).",
            ],
          },
        ],
      },
      {
        id: "m8-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Microsoft Software Engineer 2 (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/microsoft-software-engineer-2",
          },
        ],
      },
    ],
  },
];
