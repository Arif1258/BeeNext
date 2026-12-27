/**
 * Goldman Sachs Interview Experiences (11 unique PDFs)
 * Intern / Summer Analyst (2 — 1st FREE), Associate (8), Software Engineer (1)
 * Simple English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO_DEFAULTS = {
  companyName: "Goldman Sachs",
  logoChar: "G",
  brandA: "GOLDMAN ",
  brandB: "SACHS",
  headerPrefix: "GOLDMAN SACHS",
};

export const GS_DOCS = [
  // 1. Intern / PPO India (FREE — 1st GS PDF)
  {
    ...LOGO_DEFAULTS,
    filename: "Goldman_Sachs_Intern_Interview_Experience_1.pdf",
    logoSub: "INTERN / PPO",
    headerShort: "INTERN  EXP 1",
    pdfSubject: "Goldman Sachs Intern Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Goldman Sachs Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Goldman Sachs Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOLDMAN SACHS INTERN",
    title: "Goldman Sachs Intern Interview Experience 1",
    subtitle: "Fresher Intern (PPO)  |  OA (1 hr) + 3 Technical Rounds",
    reportTypeBadge: "PUBLIC REPORT  |  OA + 3 ROUNDS  |  INTERN",
    coverStats: [
      { value: "Intern (PPO)", label: "ROLE" },
      { value: "3 + 10", label: "OA CODE + MCQS" },
      { value: "3 Rounds", label: "TECH ON PAPER" },
      { value: "Not Shared", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Goldman Sachs India fresher internship interview. Zero answers, solutions, hints, or dates. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "gs1-oa", num: "01", label: "Online Assessment (~1 hr)", meta: "3 Qs + 10 MCQ", isActual: true },
      { id: "gs1-r", num: "02", label: "Rounds 1 - 3 (OOP, CS, DSA)", meta: "3 Rounds", isActual: true },
      { id: "gs1-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "gs1-oa",
        num: "1",
        title: "Online Assessment (~1 Hour)",
        subtitle: "Three coding questions and ten multiple-choice questions",
        isActual: true,
        badge: "OA",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Reported Scope"],
            widths: [26, 74],
            rows: [
              ["Coding (3 Qs)", "Easy to Medium problems covering strings, hashing, and graph traversal (exact statements not disclosed)."],
              ["MCQs (10 Qs)", "Aptitude, logical reasoning, OOPs, OS, DBMS, Computer Networks, and Java/Python output questions."],
            ],
          },
        ],
      },
      {
        id: "gs1-r",
        num: "2",
        title: "Technical Rounds 1, 2 & 3",
        subtitle: "Strong focus on thinking aloud and writing code on paper",
        isActual: true,
        badge: "3 ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Round 1 — Resume, OOPs & LLD (30 - 40 min)",
                text: "Explain past internships and projects (why you built them and key decisions). Design a Parking Lot system using OOP/LLD concepts and the Builder Pattern. Write code on paper and dry-run test cases.",
              },
              {
                num: "Q2",
                subLabel: "Round 2 — Projects, CS & Puzzle (~40 min)",
                text: "Detailed project and tech-stack choices, deep questions on your favorite CS subject, and one classic logical puzzle (exact puzzle not disclosed).",
              },
              {
                num: "Q3",
                subLabel: "Round 3 — DSA (30 - 40 min)",
                text: "Find the Minimum Spanning Tree (MST) weight (Medium). Explain a basic approach first, optimize it, write code on paper, dry-run test cases, and handle added edge cases.",
              },
            ],
          },
        ],
      },
      {
        id: "gs1-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Goldman Sachs India Interview Experience | Internship (Fresher) (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/goldman-sachs-india-interview-experience-internship",
          },
        ],
      },
    ],
  },

  // 2. Summer Analyst On-Campus
  {
    ...LOGO_DEFAULTS,
    filename: "Goldman_Sachs_Intern_Interview_Experience_2.pdf",
    logoSub: "SUMMER ANALYST",
    headerShort: "INTERN  EXP 2",
    pdfSubject: "Goldman Sachs Summer Analyst Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Goldman Sachs Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Goldman Sachs Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOLDMAN SACHS SUMMER ANALYST",
    title: "Goldman Sachs Intern Interview Experience 2",
    subtitle: "Summer Analyst (On-Campus, Bengaluru)  |  OA + 3 Tech Rounds",
    reportTypeBadge: "PUBLIC REPORT  |  ON-CAMPUS  |  MEDIUM",
    coverStats: [
      { value: "Analyst", label: "SUMMER INTERN" },
      { value: "90 min", label: "OA (3 Qs + 10)" },
      { value: "3 Rounds", label: "TECH" },
      { value: "Medium", label: "DIFFICULTY" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Goldman Sachs Summer Analyst campus drive. All candidate approaches, race eliminations, and Trie answers have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "gs2-oa", num: "01", label: "Online Assessment (90 min)", meta: "3 Qs + 10 MCQ", isActual: true },
      { id: "gs2-r", num: "02", label: "Technical Rounds 1 - 3", meta: "System + Puzzle + Code", isActual: true },
      { id: "gs2-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "gs2-oa",
        num: "1",
        title: "Online Assessment (90 min, HackerRank)",
        subtitle: "Three coding problems and ten MCQs",
        isActual: true,
        badge: "OA",
        blocks: [
          {
            type: "bullets",
            items: [
              "Coding Q1 (Easy-Medium): Exact statement not remembered by candidate.",
              "Coding Q2 (Easy): Rearrange characters of a string so the sum of absolute ASCII differences between adjacent characters is minimized.",
              "Coding Q3 (Hard): Exact statement not remembered by candidate.",
              "MCQs (10 Qs): Mostly AI/RAG, plus Java OOPs and decorators.",
            ],
          },
        ],
      },
      {
        id: "gs2-r",
        num: "2",
        title: "Technical Rounds 1, 2 & 3",
        subtitle: "In-person placement rounds",
        isActual: true,
        badge: "3 ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Round 1 (60 min) — Parking Garage System",
                text: "Discuss resume internships and projects (5 - 10 min each). Then design a Parking Garage System for small, medium, and large cars arriving and leaving. Track the count of each size parked and notify when the garage is full.",
              },
              {
                num: "Q2",
                subLabel: "Round 2 (45 min) — 25 Horses Puzzle & DBMS",
                text: "Puzzle: You have 25 horses and no timer. At most 5 horses can race at once, giving only their relative ranking. Find the minimum number of races to identify the top 3 fastest horses. Also: tech-stack justification for projects, favorite CS subject, DBMS basics, and SQL vs NoSQL.",
              },
              {
                num: "Q3",
                subLabel: "Round 3 (50 min) — Word Search / Autocomplete",
                text: "Given a dictionary of words, design a system that suggests matching words whenever a user types a word or prefix. If no word matches, show \"word not available\". Explain both a basic and an optimal solution and write code on paper with time/space complexity.",
              },
            ],
          },
        ],
      },
      {
        id: "gs2-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Summer Analyst : Goldman Sachs (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/summer-analyst-goldman-sachs",
          },
        ],
      },
    ],
  },

  // 3. Associate Exp 1 — CoderPad & DSA
  {
    ...LOGO_DEFAULTS,
    filename: "Goldman_Sachs_Associate_Interview_Experience_1.pdf",
    logoSub: "ASSOCIATE TRACK",
    headerShort: "ASSOCIATE  EXP 1",
    pdfSubject: "Goldman Sachs Associate Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Goldman Sachs Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Goldman Sachs Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOLDMAN SACHS ASSOCIATE",
    title: "Goldman Sachs Associate Interview Experience 1",
    subtitle: "CoderPad + DSA & Implementation  |  4 Detailed Problems",
    reportTypeBadge: "PUBLIC REPORT  |  2 ROUNDS  |  4 PROBLEMS",
    coverStats: [
      { value: "Associate", label: "ROLE" },
      { value: "2 Rounds", label: "CODERPAD + DSA" },
      { value: "4 Problems", label: "FULL SPECS" },
      { value: "Not Shared", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Goldman Sachs Associate interview. All solution formulas, traversals, data-structure choices, and complexity answers have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "gs3-r1", num: "01", label: "Round 1: CoderPad DSA", meta: "2 Problems", isActual: true },
      { id: "gs3-r2", num: "02", label: "Round 2: Design & Expected Value", meta: "2 Problems", isActual: true },
      { id: "gs3-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "gs3-r1",
        num: "1",
        title: "Round 1 — CoderPad DSA",
        subtitle: "Two classic array problems with examples",
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Problem 1 — Trapping Rain Water",
              difficulty: "ACTUAL Q1",
              statement: "Given an array of non-negative integers representing building heights, find the total amount of rainwater trapped between them after rainfall.",
              examples: ["Input: [4, 2, 0, 3, 2, 5]  ->  Output: 9"],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "Problem 2 — Count Inversions in an Array",
              difficulty: "ACTUAL Q2",
              statement: "Given an integer array arr, count the total number of inversions. An inversion is a pair (i, j) where i < j and arr[i] > arr[j].",
              examples: ["Input: [8, 4, 2, 1, 6]  ->  Output: 8"],
            },
          },
        ],
      },
      {
        id: "gs3-r2",
        num: "2",
        title: "Round 2 — Implementation & Tree Probability",
        subtitle: "Expiring key-value store and expected powered substations",
        isActual: true,
        badge: "ROUND 2",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q3",
                subLabel: "Design an Expiring Key-Value Store (TTL + Capacity)",
                text: "Build an in-memory key-value store with limited capacity where every key has a time-to-live (TTL). Support get(key), put(key, value, ttl), size() (valid entries only), and delete(key). Key scenarios: already-expired keys, efficient expiry cleanup, capacity limits, updating an existing key with a new TTL, and keeping internal structures consistent.",
              },
              {
                num: "Q4",
                subLabel: "Expected Number of Powered Substations After 1 Edge Failure",
                text: "A tree models N substations numbered 1 to N, with node 1 as the central power station. Exactly one edge fails and disconnects its entire subtree from power. An edge between root and depth 1 has exposure 1; depth 1 to 2 has exposure 2; depth 2 to 3 has exposure 3; and so on. Failure probability of each edge is proportional to its exposure. Find the expected number of substations that stay powered.",
              },
            ],
          },
        ],
      },
      {
        id: "gs3-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Associate Interview Experience | CoderPad & DSA | Goldman Sachs (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/associate-interview-experience-coderpad-dsa-goldman-sachs",
          },
        ],
      },
    ],
  },

  // 4. Associate Exp 2 — Bengaluru 3 Rounds
  {
    ...LOGO_DEFAULTS,
    filename: "Goldman_Sachs_Associate_Interview_Experience_2.pdf",
    logoSub: "ASSOCIATE TRACK",
    headerShort: "ASSOCIATE  EXP 2",
    pdfSubject: "Goldman Sachs Associate Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Goldman Sachs Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Goldman Sachs Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOLDMAN SACHS ASSOCIATE",
    title: "Goldman Sachs Associate Interview Experience 2",
    subtitle: "Bengaluru  |  Technical + Managerial + HR  |  Medium-Hard  |  No Offer",
    reportTypeBadge: "PUBLIC REPORT  |  3 ROUNDS  |  NO OFFER",
    coverStats: [
      { value: "Associate", label: "ROLE" },
      { value: "Bengaluru", label: "LOCATION" },
      { value: "3 Rounds", label: "TECH + MGR + HR" },
      { value: "No Offer", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Goldman Sachs Bengaluru Associate interview. Solution approaches have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "gs4-r1", num: "01", label: "Round 1: DSA, CS Fundamentals & SQL", meta: "11 Items", isActual: true },
      { id: "gs4-r23", num: "02", label: "Round 2 (Managerial) & Round 3 (HR)", meta: "Behavioral", isActual: true },
      { id: "gs4-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "gs4-r1",
        num: "1",
        title: "Round 1 — DSA, CS Fundamentals & SQL",
        subtitle: "Resume intro followed by coding, core CS, and SQL questions",
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "DSA", text: "Trapping Rain Water (with space-optimization follow-up)." },
              { num: "Q2", subLabel: "Design", text: "LRU Cache." },
              { num: "Q3", subLabel: "DSA", text: "Find the first missing positive integer without extra space." },
              { num: "Q4", subLabel: "OS", text: "Difference between a process and a thread." },
              { num: "Q5", subLabel: "OS", text: "What is a deadlock and what are its necessary conditions?" },
              { num: "Q6", subLabel: "CN", text: "Difference between TCP and UDP." },
              { num: "Q7", subLabel: "OOP", text: "Difference between abstraction and encapsulation." },
              { num: "Q8", subLabel: "SQL", text: "Find the second-highest salary using SQL." },
              { num: "Q9", subLabel: "SQL", text: "Find the top three salaries in each department." },
              { num: "Q10", subLabel: "SQL", text: "Difference between RANK(), DENSE_RANK(), and ROW_NUMBER()." },
              { num: "Q11", subLabel: "DBMS", text: "Explain database indexes and normalization." },
            ],
          },
        ],
      },
      {
        id: "gs4-r23",
        num: "2",
        title: "Round 2 (Managerial) & Round 3 (HR)",
        subtitle: "Analytical puzzles, behavioral scenarios, and role alignment",
        isActual: true,
        badge: "ROUNDS 2 & 3",
        blocks: [
          {
            type: "bullets",
            items: [
              "Managerial puzzles: Logical/analytical puzzles focused on how you break down a problem (exact puzzles not disclosed).",
              "Behavioral prompts: Handling a teammate disagreement, owning a difficult task, working under a tight deadline, and deciding with incomplete information.",
              "HR discussion: Background, career plans, why Goldman Sachs, and role expectations. Final result: No offer.",
            ],
          },
        ],
      },
      {
        id: "gs4-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Goldman Sachs Associate Interview (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/goldman-sachs-associate-interview",
          },
        ],
      },
    ],
  },

  // 5. Associate Exp 3 — CoderPad + Superday
  {
    ...LOGO_DEFAULTS,
    filename: "Goldman_Sachs_Associate_Interview_Experience_3.pdf",
    logoSub: "ASSOCIATE TRACK",
    headerShort: "ASSOCIATE  EXP 3",
    pdfSubject: "Goldman Sachs Associate Interview Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  Goldman Sachs Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Goldman Sachs Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOLDMAN SACHS ASSOCIATE",
    title: "Goldman Sachs Associate Interview Experience 3",
    subtitle: "CoderPad + Superday (2 Rounds)  |  Not Selected",
    reportTypeBadge: "PUBLIC REPORT  |  3 ROUNDS  |  NOT SELECTED",
    coverStats: [
      { value: "Associate", label: "ROLE" },
      { value: "CoderPad", label: "ROUND 1" },
      { value: "2 Rounds", label: "SUPERDAY" },
      { value: "Not Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Goldman Sachs Associate CoderPad and Superday process. All algorithm hints (BFS/HashMap/sliding window) have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "gs5-q", num: "01", label: "CoderPad & Superday Questions", meta: "3 Problems", isActual: true },
      { id: "gs5-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "gs5-q",
        num: "1",
        title: "CoderPad & Superday Questions",
        subtitle: "Three problems across grid search, design, and subarrays",
        isActual: true,
        badge: "ACTUAL ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Round 1 — CoderPad",
                text: "Shortest Path in Binary Matrix (variation): Given a grid with blocked and open cells, find the shortest valid path between two points where every move has equal cost. Follow-ups covered visited-state handling, edge cases, and choosing the right traversal strategy.",
              },
              {
                num: "Q2",
                subLabel: "Superday Round 1 — Practical Design",
                text: "Design an in-memory notification deduplication system: treat a notification ID as duplicate if the same ID appeared within the last 10 minutes. Handle high traffic (~10,000 notifications/sec) without keeping old IDs in memory forever. Follow-ups covered concurrency and memory usage.",
              },
              {
                num: "Q3",
                subLabel: "Superday Round 2 — DSA",
                text: "Minimum Size Subarray Sum (variation): Given an array of positive numbers and a target value, find the smallest contiguous subarray whose sum is at least target.",
              },
            ],
          },
          {
            type: "bullets",
            items: ["Final outcome: Not moving forward after Superday."],
          },
        ],
      },
      {
        id: "gs5-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Goldman Sachs Associate Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/goldman-sachs-associate-interview-experience",
          },
        ],
      },
    ],
  },

  // 6. Associate Exp 4 — 3.3 YOE, HackerRank + Superday
  {
    ...LOGO_DEFAULTS,
    filename: "Goldman_Sachs_Associate_Interview_Experience_4.pdf",
    logoSub: "ASSOCIATE TRACK",
    headerShort: "ASSOCIATE  EXP 4",
    pdfSubject: "Goldman Sachs Associate Interview Experience 4 - Questions Only",
    footerLeft: "BEENEXT  |  Goldman Sachs Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Goldman Sachs Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOLDMAN SACHS ASSOCIATE",
    title: "Goldman Sachs Associate Interview Experience 4",
    subtitle: "3y 4m Exp  |  HackerRank OA + DSA + Superday (2 Rounds)  |  Pending",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  PENDING",
    coverStats: [
      { value: "Associate", label: "ROLE" },
      { value: "3y 4m", label: "EXPERIENCE" },
      { value: "4 Rounds", label: "OA + SUPERDAY" },
      { value: "Pending", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Goldman Sachs Associate loop. Solution hints (binary exponentiation, backtracking, topo sort, sliding window) have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "gs6-r12", num: "01", label: "Round 1 (OA) & Round 2 (DSA)", meta: "2 Problems", isActual: true },
      { id: "gs6-r34", num: "02", label: "Round 3 & 4 (Superday: DSA + HLD)", meta: "2 Rounds", isActual: true },
      { id: "gs6-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "gs6-r12",
        num: "1",
        title: "Round 1 (HackerRank OA) & Round 2 (DSA)",
        subtitle: "OA had 1 Easy + 2 Medium problems (exact statements not disclosed)",
        isActual: true,
        badge: "ROUNDS 1 & 2",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Round 2 — Problem 1",
                text: "Implement pow(base, exp). Discuss starting from the basic approach and optimizing time complexity.",
              },
              {
                num: "Q2",
                subLabel: "Round 2 — Problem 2 (Generate Character Combinations)",
                text: "Each digit maps to letters (e.g., 2 -> [a,b,c], 3 -> [d,e,f]). For input \"23\", generate all possible combinations (ad, ae, af, bd, be, bf, ...). Handle edge cases: empty input, digits with no mapping, and duplicate characters.",
              },
            ],
          },
        ],
      },
      {
        id: "gs6-r34",
        num: "2",
        title: "Round 3 & Round 4 (Superday)",
        subtitle: "Search internals, two coding problems, and Notification System HLD",
        isActual: true,
        badge: "SUPERDAY",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q3",
                subLabel: "Round 3 — Search Internals (Resume)",
                text: "Because the candidate listed Elasticsearch: explain how search works internally (inverted indexes, IDF, ranking basics, and project usage).",
              },
              {
                num: "Q4",
                subLabel: "Round 3 — Coding 1: Service Deployment Order",
                text: "Given multiple services with dependencies between them, return a valid deployment order. Follow-up: What if the dependency graph contains a cycle?",
              },
              {
                num: "Q5",
                subLabel: "Round 3 — Coding 2: Maximum Transactions in 24 Hours",
                text: "Given financial transactions with (timestamp, amount), find the maximum total amount within any continuous 24-hour window.",
              },
              {
                num: "Q6",
                subLabel: "Round 4 — HLD: Notification System",
                text: "Design a Notification System for multiple apps sending email and SMS. Cover requirements, APIs, data model, delivery status, retries, reporting, adding new channels, Kafka partitioning/scaling/failure handling, API Gateway, and cloud deployment. Scenario follow-up: how to detect and prevent an infinite event-publishing loop.",
              },
            ],
          },
        ],
      },
      {
        id: "gs6-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Goldman Sachs Associate Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/goldman-sachs-associate-interview-experience-1",
          },
        ],
      },
    ],
  },

  // 7. Associate Exp 5 — OA + CoderPad Strings
  {
    ...LOGO_DEFAULTS,
    filename: "Goldman_Sachs_Associate_Interview_Experience_5.pdf",
    logoSub: "ASSOCIATE TRACK",
    headerShort: "ASSOCIATE  EXP 5",
    pdfSubject: "Goldman Sachs Associate Interview Experience 5 - Questions Only",
    footerLeft: "BEENEXT  |  Goldman Sachs Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Goldman Sachs Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOLDMAN SACHS ASSOCIATE",
    title: "Goldman Sachs Associate Interview Experience 5",
    subtitle: "OA (2 String Qs) + CoderPad Technical Interview (2 String Qs)",
    reportTypeBadge: "PUBLIC REPORT  |  OA + CODERPAD  |  PENDING",
    coverStats: [
      { value: "Associate", label: "ROLE" },
      { value: "2 Qs", label: "OA (STRINGS)" },
      { value: "2 Qs", label: "CODERPAD" },
      { value: "Pending", label: "NEXT ROUND" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Goldman Sachs Associate OA and CoderPad round. Zero solutions or hints. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "gs7-q", num: "01", label: "OA & CoderPad Problems", meta: "4 Items", isActual: true },
      { id: "gs7-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "gs7-q",
        num: "1",
        title: "OA & CoderPad Problems",
        subtitle: "Focused entirely on string manipulation",
        isActual: true,
        badge: "ACTUAL ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "OA — Problem 1", text: "Concept similar to Permutations of a String (Easy)." },
              { num: "Q2", subLabel: "OA — Problem 2", text: "Easy string manipulation problem (exact wording not remembered)." },
              { num: "Q3", subLabel: "CoderPad — Problem 1", text: "Lexicographically Smallest String After Reverse II." },
              { num: "Q4", subLabel: "CoderPad — Problem 2", text: "Find the Word with the Highest Number of Repeated Letters in a String." },
            ],
          },
        ],
      },
      {
        id: "gs7-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Goldman Sachs Associate Interview Experience | Online Assessment and Coding Rounds (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/goldman-sachs-associate-interview-experience-online-assessment-and-coding-rounds",
          },
        ],
      },
    ],
  },

  // 8. Associate Exp 6 — 5-Round Process Overview
  {
    ...LOGO_DEFAULTS,
    filename: "Goldman_Sachs_Associate_Interview_Experience_6.pdf",
    logoSub: "ASSOCIATE TRACK",
    headerShort: "ASSOCIATE  EXP 6",
    pdfSubject: "Goldman Sachs Associate Interview Experience 6 - Questions Only",
    footerLeft: "BEENEXT  |  Goldman Sachs Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Goldman Sachs Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOLDMAN SACHS ASSOCIATE",
    title: "Goldman Sachs Associate Interview Experience 6",
    subtitle: "5 Rounds (CoderPad, DSA, SE Principles, System Design, HM)  |  Pending",
    reportTypeBadge: "PUBLIC REPORT  |  5 ROUNDS  |  SCOPE",
    coverStats: [
      { value: "Associate", label: "ROLE" },
      { value: "5 Rounds", label: "END-TO-END" },
      { value: "Mixed", label: "DSA + SE + HLD" },
      { value: "Pending", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise summary of a publicly reported 5-round Goldman Sachs Associate process. Exact verbatim coding prompts were not published in the source, so none have been invented. Date omitted.",
    tocEntries: [
      { id: "gs8-ov", num: "01", label: "5-Round Process Breakdown", meta: "5 Stages", isActual: true },
      { id: "gs8-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "gs8-ov",
        num: "1",
        title: "5-Round Process Breakdown",
        subtitle: "Format moved from coding toward software engineering, design, and HM fit",
        isActual: true,
        badge: "REPORTED SCOPE",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Reported Focus & Expectations"],
            widths: [30, 70],
            rows: [
              ["Round 1: CoderPad", "Live coding round requiring explaining your thought process while writing code."],
              ["Round 2: DSA", "Dedicated problem-solving round covering approach, implementation, and edge cases (exact prompt not disclosed)."],
              ["Round 3: SE Principles", "Practical software engineering concepts (not just textbook definitions)."],
              ["Round 4: System Design", "Clarifying requirements, overall architecture, data flow, scalability, bottlenecks, failure cases, and trade-offs."],
              ["Round 5: Hiring Manager", "Conversational discussion of past experience, ownership, challenges, conflicts, mistakes, and hard decisions."],
            ],
          },
        ],
      },
      {
        id: "gs8-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Goldman Sachs Associate Interview Results (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/goldman-sachs-associate-interview-results",
          },
        ],
      },
    ],
  },

  // 9. Associate Exp 7 — Associate SWE Superday
  {
    ...LOGO_DEFAULTS,
    filename: "Goldman_Sachs_Associate_Interview_Experience_7.pdf",
    logoSub: "ASSOCIATE SWE",
    headerShort: "ASSOCIATE  EXP 7",
    pdfSubject: "Goldman Sachs Associate Interview Experience 7 - Questions Only",
    footerLeft: "BEENEXT  |  Goldman Sachs Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Goldman Sachs Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOLDMAN SACHS ASSOCIATE",
    title: "Goldman Sachs Associate Interview Experience 7",
    subtitle: "Associate SWE Superday  |  3 Rounds (DSA, DP/Cache, HLD)  |  Not Selected",
    reportTypeBadge: "PUBLIC REPORT  |  SUPERDAY  |  NOT SELECTED",
    coverStats: [
      { value: "Assoc. SWE", label: "ROLE" },
      { value: "3 Rounds", label: "SUPERDAY" },
      { value: "4 DSA + HLD", label: "PROBLEMS" },
      { value: "Not Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Goldman Sachs Associate SWE Superday. Solution hints (corner search, swap-delete, DP) have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "gs9-r12", num: "01", label: "Superday Rounds 1 & 2 (DSA & Cache)", meta: "4 Problems", isActual: true },
      { id: "gs9-r3", num: "02", label: "Superday Round 3 (Work + URL Shortener)", meta: "HLD", isActual: true },
      { id: "gs9-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "gs9-r12",
        num: "1",
        title: "Superday Rounds 1 & 2",
        subtitle: "Two matrices/design problems in R1; grid path + LFU Cache in R2",
        isActual: true,
        badge: "ROUNDS 1 & 2",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Round 1, Q1 — Search in Row- & Column-Sorted Matrix",
              difficulty: "ACTUAL Q1",
              statement: "Given a matrix where every row and column is sorted in ascending order, check if target exists.",
              examples: ["Matrix: [[1,4,7,11],[2,5,8,12],[3,6,9,16],[10,13,14,17]], target = 8  ->  Output: true"],
            },
          },
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q2", subLabel: "Round 1 — Design", text: "Insert Delete GetRandom O(1): design a structure supporting insert(), remove(), and getRandom() all in O(1) time." },
              { num: "Q3", subLabel: "Round 2 — Minimum Path Sum", text: "Given a grid of non-negative numbers, find the minimum cost from top-left to bottom-right moving only right or down. Example: [[1,3,1],[1,5,1],[4,2,1]] -> Output: 7." },
              { num: "Q4", subLabel: "Round 2 — Design", text: "Design an LFU (Least Frequently Used) Cache with efficient get() and put()." },
            ],
          },
        ],
      },
      {
        id: "gs9-r3",
        num: "2",
        title: "Superday Round 3 — Work Discussion & System Design",
        subtitle: "URL Shortening Service with changing requirements",
        isActual: true,
        badge: "ROUND 3",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q5",
                subLabel: "URL Shortening Service (HLD)",
                text: "Design a service that turns a long URL into a short URL and redirects users. Discuss: short URL generation, redirect API, database schema, unique IDs, collisions, caching popular URLs, read-heavy traffic, DB scaling, URL expiration, and availability/failure handling. Requirements changed during the discussion.",
              },
            ],
          },
          {
            type: "bullets",
            items: ["Final outcome: Not selected after Superday."],
          },
        ],
      },
      {
        id: "gs9-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Goldman Sachs Associate Superday SWE Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/goldman-sachs-associate-superday-swe-interview-experience",
          },
        ],
      },
    ],
  },

  // 10. Associate Exp 8 — Selected (OA + CoderPad + 4-Round Superday)
  {
    ...LOGO_DEFAULTS,
    filename: "Goldman_Sachs_Associate_Interview_Experience_8.pdf",
    logoSub: "ASSOCIATE TRACK",
    headerShort: "ASSOCIATE  EXP 8",
    pdfSubject: "Goldman Sachs Associate Interview Experience 8 - Questions Only",
    footerLeft: "BEENEXT  |  Goldman Sachs Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Goldman Sachs Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOLDMAN SACHS ASSOCIATE",
    title: "Goldman Sachs Associate Interview Experience 8",
    subtitle: "OA + CoderPad + 4-Round Superday (DSA, Puzzles, Fintech HLD)  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  6 STAGES  |  SELECTED",
    coverStats: [
      { value: "Associate", label: "ROLE" },
      { value: "135 min", label: "OA (3 Qs)" },
      { value: "1 + 4", label: "CP + SUPERDAY" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Goldman Sachs Associate selection journey (LinkedIn outreach). Zero answers, solutions, or hints. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "gs10-pre", num: "01", label: "OA (135 min) & CoderPad Round", meta: "5 Problems", isActual: true },
      { id: "gs10-sd", num: "02", label: "Superday (4 Rounds: DSA, Puzzles, HLD, HM)", meta: "4 Rounds", isActual: true },
      { id: "gs10-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "gs10-pre",
        num: "1",
        title: "Online Assessment & CoderPad Interview",
        subtitle: "HackerRank OA (135 min) followed by Associate CoderPad round",
        isActual: true,
        badge: "OA + CODERPAD",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "OA-1", subLabel: "HackerRank OA", text: "Maximum Subarray Sum." },
              { num: "OA-2", subLabel: "HackerRank OA", text: "Jump Game." },
              { num: "OA-3", subLabel: "HackerRank OA", text: "N Meetings in One Room." },
              { num: "CP-1", subLabel: "CoderPad", text: "Median of Two Sorted Arrays." },
              { num: "CP-2", subLabel: "CoderPad", text: "Shortest Subarray with Sum at Least K." },
            ],
          },
        ],
      },
      {
        id: "gs10-sd",
        num: "2",
        title: "Superday — 4 Interview Rounds",
        subtitle: "Associate & VP panels covering DSA, classic puzzles, and financial system design",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "R1", subLabel: "DSA & Puzzle (2 Associates)", text: "1) 25 Horses Puzzle (find fastest horses with limited races). 2) LRU Cache. 3) Fraction to Recurring Decimal." },
              {
                num: "R2",
                subLabel: "System Design — HLD + LLD (Associate + VP)",
                text: "Design a stock brokerage platform similar to Zerodha handling ~20 million orders per day. Cover complete order-processing flow, components, and reliable scaling.",
              },
              { num: "R3", subLabel: "DSA, Puzzles & HLD (2 VPs)", text: "1) H-Index II (sorted citations). 2) 8 Balls Puzzle. 3) First to 100 Puzzle. 4) Design a Portfolio Management System (HLD, database design, components)." },
              { num: "R4", subLabel: "Hiring Manager (2 VPs)", text: "End-to-end resume projects, technical decisions and trade-offs, design follow-ups, and behavioral questions." },
            ],
          },
        ],
      },
      {
        id: "gs10-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: How I Got Selected at Goldman Sachs for the Associate Role (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/how-i-got-selected-at-goldman-sachs-for-the-associate-role",
          },
        ],
      },
    ],
  },

  // 11. Software Engineer (CoderPad)
  {
    ...LOGO_DEFAULTS,
    filename: "Goldman_Sachs_SWE_Interview_Experience_1.pdf",
    logoSub: "SWE CODERPAD",
    headerShort: "SWE  EXP 1",
    pdfSubject: "Goldman Sachs SWE Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Goldman Sachs Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Goldman Sachs Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOLDMAN SACHS SWE",
    title: "Goldman Sachs SWE Interview Experience 1",
    subtitle: "CoderPad Round  |  2 Classic DSA Problems",
    reportTypeBadge: "PUBLIC REPORT  |  CODERPAD  |  2 PROBLEMS",
    coverStats: [
      { value: "SWE", label: "ROLE" },
      { value: "CoderPad", label: "FORMAT" },
      { value: "2 Problems", label: "DSA" },
      { value: "Not Shared", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Goldman Sachs SWE CoderPad round. Solution approaches have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "gs11-q", num: "01", label: "CoderPad Questions", meta: "2 Problems", isActual: true },
      { id: "gs11-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "gs11-q",
        num: "1",
        title: "CoderPad Round — 2 DSA Problems",
        subtitle: "Candidate explained reasoning, dry-ran examples, and analyzed complexity",
        isActual: true,
        badge: "ACTUAL ROUND",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Question 1 — First Non-Repeating Character",
              difficulty: "ACTUAL Q1",
              statement: "Find the first character in a string that appears only once.",
              examples: ["Input: \"aabbcddee\"  ->  Output: \"c\""],
            },
          },
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q2",
                subLabel: "Question 2 — Optimal Path (Rock Collection)",
                text: "Find an optimal path that maximizes the number of rocks collected. (Exact grid layout and movement rules were not published in the original report.)",
              },
            ],
          },
        ],
      },
      {
        id: "gs11-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Goldman Sachs SWE CoderPad Round Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/goldman-sachs-swe-coderpad-interview-experience",
          },
        ],
      },
    ],
  },
];
