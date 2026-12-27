/**
 * Oracle Interview Experiences (11 unique PDFs)
 * SDE / IC2 (3 — 1st FREE), IC3 (3), SMTS / Senior SE (5)
 * Simple English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO = {
  companyName: "Oracle",
  logoChar: "O",
  brandA: "ORA",
  brandB: "CLE",
  headerPrefix: "ORACLE",
};

export const ORACLE_DOCS = [
  // 1. SDE 4 Rounds (FREE — 1st Oracle PDF)
  {
    ...LOGO,
    filename: "Oracle_SDE_Interview_Experience_1.pdf",
    logoSub: "SDE TRACK",
    headerShort: "SDE  EXP 1",
    pdfSubject: "Oracle SDE Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Oracle Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Oracle Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ORACLE SDE",
    title: "Oracle SDE Interview Experience 1",
    subtitle: "4 Rounds (DSA, Transactional KV Store, Puzzle/Java/VMs, Bar Raiser)",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  SDE",
    coverStats: [
      { value: "SDE", label: "ROLE" },
      { value: "4 Rounds", label: "TECH + BR" },
      { value: "7+ Qs", label: "DSA / JAVA / SYS" },
      { value: "Not Shared", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Oracle SDE 4-round interview. All solution hints (binary search, greedy, HashMap design) have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "or1-r12", num: "01", label: "Round 1 (DSA) & Round 2 (HM + KV Store)", meta: "3 Tasks", isActual: true },
      { id: "or1-r34", num: "02", label: "Round 3 (Senior SE) & Round 4 (Bar Raiser)", meta: "7 Qs", isActual: true },
      { id: "or1-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "or1-r12",
        num: "1",
        title: "Round 1 (DSA) & Round 2 (Hiring Manager)",
        subtitle: "Array partitioning, cow placement, and transactional KV store",
        isActual: true,
        badge: "ROUNDS 1 & 2",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "Round 1 — Split Array Largest Sum", text: "Divide an integer array into exactly k non-empty contiguous subarrays so that the largest subarray sum is as small as possible." },
              { num: "Q2", subLabel: "Round 1 — Aggressive Cows", text: "Place k cows in given stall positions so that the minimum distance between any two cows is as large as possible." },
              {
                num: "Q3",
                subLabel: "Round 2 — In-Memory Key-Value Store (with Transactions)",
                text: "Implement get(key), set(key, value), commit(), and rollback() (undo only changes made after the last commit). Example: set(x,1) -> commit() -> set(x,2) -> rollback() leaves x = 1. Follow-up: what defines a transaction, and how would multiple concurrent users change the design?",
              },
            ],
          },
        ],
      },
      {
        id: "or1-r34",
        num: "2",
        title: "Round 3 (Senior Engineer) & Round 4 (Bar Raiser)",
        subtitle: "Coding, puzzle, Java HashMap internals, distributed sharing, and behavioral",
        isActual: true,
        badge: "ROUNDS 3 & 4",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q4", subLabel: "Round 3 — Array", text: "Sort an array containing only 0s and 1s so all 0s appear on the left and all 1s on the right." },
              { num: "Q5", subLabel: "Round 3 — Puzzle (Two Ropes)", text: "Two ropes burn unevenly in 20 min and 10 min respectively. Using only a matchbox, measure exactly 7.5 minutes. (Bonus: find a second method.)" },
              { num: "Q6", subLabel: "Round 3 — Java HashMap Keys", text: "Two distinct Employee objects share the same ID and name. If used as keys in a Java HashMap, how many entries are stored by default? What changes if equals() and hashCode() are overridden? What if a key field changes after insertion?" },
              { num: "Q7", subLabel: "Round 3 — Sharing Data Across 3 VMs", text: "Three VMs in different cities need access to the same data with concurrent updates. How would you design sharing, consistency, and caching?" },
              { num: "Q8", subLabel: "Round 4 — Bar Raiser (3 Behavioral Qs)", text: "1) Resolving a conflict with a colleague. 2) Biggest failure and lesson learned. 3) Depending on an unresponsive colleague — how did you handle it?" },
            ],
          },
        ],
      },
      {
        id: "or1-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Oracle Interview Experience | SDE | 4 Rounds (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/oracle-interview-experience-sde-4-rounds",
          },
        ],
      },
    ],
  },

  // 2. IC2 OCI 3 YOE (Selected)
  {
    ...LOGO,
    filename: "Oracle_SDE_Interview_Experience_2.pdf",
    logoSub: "IC2 / OCI",
    headerShort: "SDE / IC2  EXP 2",
    pdfSubject: "Oracle IC2 OCI Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Oracle Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Oracle Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ORACLE IC2 (OCI)",
    title: "Oracle SDE Interview Experience 2",
    subtitle: "IC2 OCI (3 YOE)  |  5 Rounds (DSA, Behavioral, KV LLD, Queue, Topo DP)  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  5 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "IC2 (OCI)", label: "ROLE" },
      { value: "3 YOE", label: "EXPERIENCE" },
      { value: "5 Rounds", label: "TECH + HM" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Oracle OCI IC2 selection process. Solution hints (optimistic locking/ArrayDeque) removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "or2-q", num: "01", label: "All 5 Rounds & Questions", meta: "5 Rounds", isActual: true },
      { id: "or2-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "or2-q",
        num: "1",
        title: "All 5 Rounds — Questions & Tasks",
        subtitle: "LinkedIn outreach followed by HR screen and five interview rounds",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "R1-a", subLabel: "DSA & Behavioral", text: "Maximum Sum of Non-Adjacent Elements in an array. Behavioral: handling on-call issues, preventing repeat problems, and project deadlines." },
              { num: "R1-b", subLabel: "Behavioral (Senior EM)", text: "Work challenges, conflict resolution, lessons learned, growth areas, career plans, and why Oracle." },
              { num: "R2", subLabel: "HM + LLD: Transactional Key-Value Store", text: "30m behavioral + design a KV store supporting LRU/LFU eviction, TTL expiry, and transactions. Follow-up: two threads updating the same key in separate transactions." },
              { num: "R3", subLabel: "Coding: Circular Queue (Array)", text: "Implement add, delete, update, print, and search. Discuss array vs linked list and printing errors vs throwing exceptions." },
              { num: "R4", subLabel: "DSA: Task Scheduling", text: "Hard variation: find minimum time to complete tasks with a given gap between dependent tasks." },
            ],
          },
        ],
      },
      {
        id: "or2-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Oracle IC2 Interview Experience (OCI) | 3 YOE (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/oracle-ic2-interview-experience-oci-3-yoe",
          },
        ],
      },
    ],
  },

  // 3. Software Engineer 5 Rounds
  {
    ...LOGO,
    filename: "Oracle_SDE_Interview_Experience_3.pdf",
    logoSub: "SWE TRACK",
    headerShort: "SWE  EXP 3",
    pdfSubject: "Oracle Software Engineer Interview Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  Oracle Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Oracle Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ORACLE SWE",
    title: "Oracle SDE Interview Experience 3",
    subtitle: "Software Engineer  |  5 Rounds (DSA, Java/SQL, HLD, Behavioral, Microservices)",
    reportTypeBadge: "PUBLIC REPORT  |  5 ROUNDS  |  PENDING",
    coverStats: [
      { value: "SWE", label: "ROLE" },
      { value: "5 Rounds", label: "FULL LOOP" },
      { value: "Mixed", label: "DSA / JAVA / HLD" },
      { value: "Pending", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported 5-round Oracle Software Engineer interview loop. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "or3-q", num: "01", label: "All 5 Rounds Summary", meta: "5 Rounds", isActual: true },
      { id: "or3-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "or3-q",
        num: "1",
        title: "All 5 Rounds — Questions & Scope",
        subtitle: "Broad coverage across CI/CD, Java, SQL, auth, microservices, and DSA",
        isActual: true,
        badge: "5 ROUNDS",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Reported Topics & Questions"],
            widths: [28, 72],
            rows: [
              ["Round 1: Tech + DSA", "CI/CD and idempotency questions, plus Cheapest Flights Within K Stops (with edge-case checks)."],
              ["Round 2: Java/SQL/Code", "Java fundamentals, SQL questions, and a string manipulation problem (exact prompt not disclosed)."],
              ["Round 3: HM + HLD", "Design a Log-Ingestion System (ingestion, storage, APIs, scaling as volume grows); AuthN vs AuthZ, JWT, and project dive."],
              ["Round 4: Behavioral", "Resume/projects, past decisions, challenges faced, and situational questions."],
              ["Round 5: Microservices", "Microservices concepts, 2 Java snippets (spot bugs & fixes), and a pick/not-pick DP problem."],
            ],
          },
        ],
      },
      {
        id: "or3-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Oracle Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/oracle-interview-experience",
          },
        ],
      },
    ],
  },

  // 4. IC3 Exp 1 — Balanced Parentheses N-ary Tree
  {
    ...LOGO,
    filename: "Oracle_IC3_Interview_Experience_1.pdf",
    logoSub: "IC3 TRACK",
    headerShort: "IC3  EXP 1",
    pdfSubject: "Oracle IC3 Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Oracle Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Oracle Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ORACLE IC3",
    title: "Oracle IC3 Interview Experience 1",
    subtitle: "Round 1 Coding  |  Construct N-ary Tree from Parentheses String",
    reportTypeBadge: "PUBLIC REPORT  |  1 ROUND  |  CODING",
    coverStats: [
      { value: "IC3", label: "ROLE" },
      { value: "1 Round", label: "COMPLETED" },
      { value: "1 Problem", label: "TREES / PARSING" },
      { value: "Ongoing", label: "STATUS" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise summary of a publicly reported Oracle IC3 Round 1 problem. Stack solution details have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "or4-q", num: "01", label: "Round 1 Coding Specification", meta: "1 Problem", isActual: true },
      { id: "or4-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "or4-q",
        num: "1",
        title: "Round 1 — Coding Specification",
        subtitle: "First completed round of the IC3 process",
        isActual: true,
        badge: "ACTUAL Q1",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Build an N-ary Tree from a Balanced-Parentheses String",
              difficulty: "ROUND 1",
              statement:
                "You are given a balanced-parentheses string where each matching pair () represents one node of an N-ary tree. If another pair appears directly inside a node's parentheses, it represents a child of that node. Build the corresponding N-ary tree and return its root. Dry-run your solution.",
              examples: ["Input: (()()(()))"],
            },
          },
        ],
      },
      {
        id: "or4-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Oracle IC3 Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/oracle-ic3-interview-experience",
          },
        ],
      },
    ],
  },

  // 5. IC3 Exp 2 — 5 Rounds Full Loop
  {
    ...LOGO,
    filename: "Oracle_IC3_Interview_Experience_2.pdf",
    logoSub: "IC3 TRACK",
    headerShort: "IC3  EXP 2",
    pdfSubject: "Oracle IC3 Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Oracle Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Oracle Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ORACLE IC3",
    title: "Oracle IC3 Interview Experience 2",
    subtitle: "5 Rounds (Screen, DSA/OOP, DSA/HLD, HM, Bar Raiser)  |  No Offer",
    reportTypeBadge: "PUBLIC REPORT  |  5 ROUNDS  |  NO OFFER",
    coverStats: [
      { value: "IC3", label: "ROLE" },
      { value: "5 Rounds", label: "SCREEN TO BR" },
      { value: "5 DSA + HLD", label: "MED - HARD" },
      { value: "No Offer", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported 5-round Oracle IC3 loop. Data-structure hints removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "or5-q", num: "01", label: "All 5 Rounds & Questions", meta: "5 Rounds", isActual: true },
      { id: "or5-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "or5-q",
        num: "1",
        title: "All 5 Rounds — Questions & Tasks",
        subtitle: "Screening + four loop rounds",
        isActual: true,
        badge: "NO OFFER",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "R1", subLabel: "Initial Technical Screen (1 - 1.5 hr)", text: "Project contribution; Course Schedule II (cycle detection & when no valid order exists); basic system design questions." },
              { num: "R2", subLabel: "DSA + OOP", text: "1) Insert Interval. 2) LFU Cache (efficient get/put). Followed by OOP, class design, and project decision questions." },
              { num: "R3", subLabel: "DSA + HLD", text: "Coding: Design Hit Counter (events in recent time window). HLD (team domain): APIs, DB choice, caching, scalability, failure handling, and trade-offs." },
              { num: "R4", subLabel: "Hiring Manager", text: "Draw full project architecture and trace request flow; production issues, decisions, impact; behavioral prompts on ownership, disagreements, and accountability." },
              { num: "R5", subLabel: "Bar Raiser", text: "Coding: Design Browser History (visit, back, forward). HLD: URL Shortener (short codes, schema, redirect, caching, duplicates, read-heavy scaling)." },
            ],
          },
        ],
      },
      {
        id: "or5-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Oracle IC3 Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/oracle-ic3-interview-experience-1",
          },
        ],
      },
    ],
  },

  // 6. IC3 Exp 3 — Oracle Health Screening (5 YOE)
  {
    ...LOGO,
    filename: "Oracle_IC3_Interview_Experience_3.pdf",
    logoSub: "IC3 SCREEN",
    headerShort: "IC3  EXP 3",
    pdfSubject: "Oracle IC3 Interview Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  Oracle Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Oracle Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ORACLE IC3",
    title: "Oracle IC3 Interview Experience 3",
    subtitle: "Bangalore (Oracle Health, 5 YOE)  |  HackerRank Screening Round",
    reportTypeBadge: "PUBLIC REPORT  |  SCREENING  |  2 PROBLEMS",
    coverStats: [
      { value: "IC3", label: "ROLE" },
      { value: "5 YOE", label: "EXPERIENCE" },
      { value: "2 Problems", label: "HACKERRANK" },
      { value: "Screen", label: "STAGE" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Oracle Health IC3 HackerRank screen. Stack hint removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "or6-q", num: "01", label: "HackerRank Screening Problems", meta: "2 Problems", isActual: true },
      { id: "or6-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "or6-q",
        num: "1",
        title: "HackerRank Screening Round — 2 Problems",
        subtitle: "Resume walkthrough followed by live coding on HackerRank",
        isActual: true,
        badge: "ACTUAL SCREEN",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "String Problem", text: "Remove All Adjacent Duplicates in String II (framed as a story in the interview)." },
            ],
          },
          {
            type: "codingSpec",
            spec: {
              title: "Q2 — Consecutive Days with Full Employee Attendance",
              difficulty: "ACTUAL Q2",
              statement:
                "Given m (number of employees) and a list of n daily attendance strings (where 'Y' means present and 'N' means absent), find the maximum number of consecutive days on which ALL employees were present.",
              examples: ["m = 3, n = 5, records = ['YYY', 'YYY', 'YNN', 'NNN', 'YNY']  ->  Output: 2"],
            },
          },
        ],
      },
      {
        id: "or6-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Oracle Screening Round: Experience: 5 years | Role: IC3 | Location: Bangalore (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/oracle-screening-round-experience-5-years-role-ic3-location-bangalore",
          },
        ],
      },
    ],
  },

  // 7. SMTS / Senior SE Exp 1 — Oracle Cloud (6y 8m)
  {
    ...LOGO,
    filename: "Oracle_SMTS_Interview_Experience_1.pdf",
    logoSub: "CLOUD SENIOR SE",
    headerShort: "SMTS  EXP 1",
    pdfSubject: "Oracle Cloud Senior SE Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Oracle Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Oracle Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ORACLE CLOUD",
    title: "Oracle SMTS Interview Experience 1",
    subtitle: "Oracle Cloud Senior SE (6y 8m)  |  4 Rounds (DSA, HLD, BR, HM Linux/Net)",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  ORACLE CLOUD",
    coverStats: [
      { value: "Senior SE", label: "ORACLE CLOUD" },
      { value: "6y 8m", label: "EXPERIENCE" },
      { value: "4 Rounds", label: "DSA TO HM" },
      { value: "Not Shared", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Oracle Cloud Senior Software Engineer loop. Monotonic-stack hint removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "or7-q", num: "01", label: "All 4 Rounds & Questions", meta: "4 Rounds", isActual: true },
      { id: "or7-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "or7-q",
        num: "1",
        title: "All 4 Rounds — Questions & Scope",
        subtitle: "HM round went unusually deep into networking and Linux troubleshooting",
        isActual: true,
        badge: "4 ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "R1", subLabel: "DSA", text: "Next Greater Element (dry-run, edge cases, and explain how to improve time complexity)." },
              { num: "R2", subLabel: "HLD: Message Scheduler", text: "Schedule messages for a target time and deliver to 1 to 10,000 users within 1 second of the scheduled time. Cover queues, workers, storage, scaling, bursts of due messages, failures, and retries." },
              { num: "R3", subLabel: "Bar Raiser", text: "Deep dive into one project (decisions & personal role) + 2 to 3 standard behavioral questions." },
              { num: "R4", subLabel: "HM — Networking & Linux", text: "\"What exactly happens when you ping a server?\" Follow-ups: ICMP, DNS/IP resolution, packet flow, TCP vs UDP, and Linux troubleshooting." },
            ],
          },
        ],
      },
      {
        id: "or7-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Oracle (Cloud) Senior Software Engineer Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/oracle-cloud-senior-software-engineer-interview-experience",
          },
        ],
      },
    ],
  },

  // 8. SMTS Exp 2 — IC3 (SMTS) Bangalore, 5+ YOE
  {
    ...LOGO,
    filename: "Oracle_SMTS_Interview_Experience_2.pdf",
    logoSub: "IC3 / SMTS",
    headerShort: "SMTS  EXP 2",
    pdfSubject: "Oracle IC3 SMTS Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Oracle Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Oracle Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ORACLE SMTS",
    title: "Oracle SMTS Interview Experience 2",
    subtitle: "IC3 (SMTS) Bangalore (5+ YOE)  |  Screen + 4 Rounds",
    reportTypeBadge: "PUBLIC REPORT  |  5 ROUNDS  |  BANGALORE",
    coverStats: [
      { value: "IC3 / SMTS", label: "ROLE" },
      { value: "5+ YOE", label: "EXPERIENCE" },
      { value: "5 x 1 hr", label: "ROUNDS" },
      { value: "Not Shared", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Oracle Bangalore IC3 (SMTS) loop. Candidate concurrency implementation primitives removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "or8-q", num: "01", label: "All 5 Rounds & Questions", meta: "5 Rounds", isActual: true },
      { id: "or8-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "or8-q",
        num: "1",
        title: "All 5 Rounds — Questions & Tasks",
        subtitle: "Architecture, DSA, repo debugging, multithreading, data modeling, and security",
        isActual: true,
        badge: "5 ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "R1", subLabel: "HackerRank Screen (1 hr)", text: "1) Explain current product architecture. 2) Find the Kth Smallest Element in a BST. 3) Debug an API issue inside an existing code repository." },
              { num: "R2", subLabel: "System Design (HLD + LLD, 1 hr)", text: "Current product architecture: component interactions, edge cases, state consistency, distributed locking, bottlenecks, and optimizations." },
              { num: "R3", subLabel: "Behavioral & Technical", text: "Experience, decision-making, ownership, collaboration, and handling disagreements." },
              { num: "R4", subLabel: "DSA & Multithreading (1 hr)", text: "1) Divide array jobs into at most K non-empty contiguous batches minimizing maximum batch sum. 2) Design a fixed-capacity Thread-Safe Shared Queue for multiple producers and multiple consumers." },
              { num: "R5", subLabel: "Hiring Manager (1 hr)", text: "1) Current product HLD. 2) Data-model classes with annotations and relationships: Employee, Department, Address. 3) Explain XSS and SQL Injection." },
            ],
          },
        ],
      },
      {
        id: "or8-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Oracle | IC3 (SMTS) | Software Engineer | Bangalore (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/oracle-ic3-smts-software-engineer-bangalore",
          },
        ],
      },
    ],
  },

  // 9. SMTS Exp 3 — Backend & Data SMTS (4 YOE)
  {
    ...LOGO,
    filename: "Oracle_SMTS_Interview_Experience_3.pdf",
    logoSub: "DATA SMTS",
    headerShort: "SMTS  EXP 3",
    pdfSubject: "Oracle Backend & Data SMTS Interview Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  Oracle Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Oracle Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ORACLE SMTS",
    title: "Oracle SMTS Interview Experience 3",
    subtitle: "Backend & Data SMTS (4 YOE)  |  5 Rounds (Streaming, Top K, DSA, HM)",
    reportTypeBadge: "PUBLIC REPORT  |  5 ROUNDS  |  PENDING",
    coverStats: [
      { value: "Data SMTS", label: "ROLE" },
      { value: "4 YOE", label: "EXPERIENCE" },
      { value: "5 Rounds", label: "STREAM + DSA" },
      { value: "Pending", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Oracle Backend & Data SMTS loop. Solution approaches removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "or9-q", num: "01", label: "All 5 Rounds & Questions", meta: "5 Rounds", isActual: true },
      { id: "or9-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "or9-q",
        num: "1",
        title: "All 5 Rounds — Questions & Scope",
        subtitle: "Heavy focus on large-scale streaming and sliding-window analytics",
        isActual: true,
        badge: "5 ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "R1", subLabel: "Screening (Data Processing)", text: "Find Top K most accessed URLs from a stream too large for memory. Follow-ups: Top K in last 24 hours; scaling when data exceeds one machine." },
              { num: "R2", subLabel: "Streaming + Coding", text: "Given continuous stream (userId, eventType, timestamp), find Top 100 users in the last 1 hour. Topics: batch vs streaming, sliding windows, Flink vs Spark Streaming, late events, scale, and window state." },
              { num: "R3", subLabel: "DSA + Resume", text: "1) Longest Subarray with Sum K (follow-up: what if all numbers are positive?). 2) Count Inversions in an Array. Plus resume/project choices." },
              { num: "R4", subLabel: "HM Design + Coding", text: "Design a microservice log monitor returning Top K services with the most errors in the last 5 minutes (volume, partitioning, windowing, fault tolerance, HA, duplicates, scaling). Code count-update and Top K methods." },
              { num: "R5", subLabel: "Behavioral + Technical", text: "Hard production issue, engineering disagreement, design that failed, alternatives considered, and 10x traffic redesign." },
            ],
          },
        ],
      },
      {
        id: "or9-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Oracle SMTS Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/oracle-smts-interview-experience",
          },
        ],
      },
    ],
  },

  // 10. SMTS Exp 4 — 4 YOE FinTech
  {
    ...LOGO,
    filename: "Oracle_SMTS_Interview_Experience_4.pdf",
    logoSub: "SMTS TRACK",
    headerShort: "SMTS  EXP 4",
    pdfSubject: "Oracle SMTS Interview Experience 4 - Questions Only",
    footerLeft: "BEENEXT  |  Oracle Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Oracle Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ORACLE SMTS",
    title: "Oracle SMTS Interview Experience 4",
    subtitle: "4 YOE  |  Phone Screen + 4 Rounds (LLD, Banking, Kafka, Concurrency)",
    reportTypeBadge: "PUBLIC REPORT  |  5 STAGES  |  PENDING",
    coverStats: [
      { value: "SMTS", label: "ROLE" },
      { value: "4 YOE", label: "EXPERIENCE" },
      { value: "5 Stages", label: "SCREEN + 4" },
      { value: "Pending", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise summary of a publicly reported Oracle SMTS interview loop. Dates omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "or10-q", num: "01", label: "All 5 Stages Summary", meta: "5 Stages", isActual: true },
      { id: "or10-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "or10-q",
        num: "1",
        title: "All 5 Stages — Reported Topics",
        subtitle: "Heavy emphasis on Java LLD, concurrency, and streaming",
        isActual: true,
        badge: "5 STAGES",
        blocks: [
          {
            type: "table",
            headers: ["Stage", "Reported Focus"],
            widths: [26, 74],
            rows: [
              ["Phone Screen", "Intro, resume, behavioral Qs, and a variation of Minimum Window Substring."],
              ["Round 1: Coding", "Resume, behavioral Qs, and a Java LLD task using provided template code."],
              ["Round 2: Coding", "Projects, leadership/behavioral Qs, and LLD: Banking System."],
              ["Round 3: HM", "Current project LLD/HLD, Kafka and real-time stream processing, and behavioral Qs."],
              ["Round 4: Bar Raiser", "Resume deep dive, LLD, Java multithreading & concurrency, edge cases, and behavioral Qs."],
            ],
          },
        ],
      },
      {
        id: "or10-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Oracle SMTS Interview Experience | 4 YOE (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/oracle-smts-interview-experience-4-yoe",
          },
        ],
      },
    ],
  },

  // 11. SMTS Exp 5 — OCI
  {
    ...LOGO,
    filename: "Oracle_SMTS_Interview_Experience_5.pdf",
    logoSub: "SMTS OCI",
    headerShort: "SMTS  EXP 5",
    pdfSubject: "Oracle SMTS OCI Interview Experience 5 - Questions Only",
    footerLeft: "BEENEXT  |  Oracle Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Oracle Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ORACLE OCI",
    title: "Oracle SMTS Interview Experience 5",
    subtitle: "Cloud Infrastructure (OCI)  |  Screen + 4 Rounds (tail, Retail AI, DR HLD)",
    reportTypeBadge: "PUBLIC REPORT  |  5 STAGES  |  PENDING",
    coverStats: [
      { value: "SMTS OCI", label: "ROLE" },
      { value: "5 Stages", label: "SCREEN TO HM" },
      { value: "DSA + HLD", label: "CORE FOCUS" },
      { value: "Pending", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Oracle Cloud Infrastructure (OCI) SMTS loop. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "or11-q", num: "01", label: "All 5 Stages Summary", meta: "5 Stages", isActual: true },
      { id: "or11-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "or11-q",
        num: "1",
        title: "All 5 Stages — Reported Topics",
        subtitle: "Core system design concepts, Unix tooling, and disaster recovery",
        isActual: true,
        badge: "5 STAGES",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "R1", subLabel: "Initial Screening", text: "1) Medium-hard DSA problem involving bracket operations (two stacks). 2) HLD fundamentals: design an AI chatbot for a retail domain." },
              { num: "R2", subLabel: "Technical Interview", text: "Implement the Unix tail command. Plus detailed project contributions, ownership, and experience-based questions." },
              { num: "R3", subLabel: "Technical / System Design", text: "1) DSA problem similar to Course Schedule II. 2) Precise core HLD/system design fundamentals (not just a full diagram)." },
              { num: "R4", subLabel: "Bar Raiser / Techno-Managerial", text: "Career transitions, reasons for switching, long-term goals, and role expectations." },
              { num: "R5", subLabel: "Hiring Manager", text: "Managerial discussion + challenging Disaster Recovery HLD covering failure scenarios, recovery strategies, and architectural trade-offs." },
            ],
          },
        ],
      },
      {
        id: "or11-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Oracle SMTS Interview Experience | Cloud Infrastructure (OCI) (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/oracle-smts-interview-experience-cloud-infrastructure-oci",
          },
        ],
      },
    ],
  },
];
