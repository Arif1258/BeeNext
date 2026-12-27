/**
 * Salesforce Interview Experiences — Batch 1 (6 PDFs)
 * AMTS (2 — 1st FREE), MTS (4)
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

export const SF_BATCH_1 = [
  // 1. AMTS Exp 1 — Hyderabad, Offer (FREE — 1st Salesforce PDF)
  {
    ...LOGO_DEFAULTS,
    filename: "Salesforce_AMTS_Interview_Experience_1.pdf",
    logoSub: "AMTS TRACK",
    headerShort: "AMTS  EXP 1",
    pdfSubject: "Salesforce AMTS Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Salesforce Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Salesforce Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SALESFORCE AMTS",
    title: "Salesforce AMTS Interview Experience 1",
    subtitle: "Hyderabad (~1 YOE)  |  OA + 3 Rounds  |  Offer Received",
    reportTypeBadge: "PUBLIC REPORT  |  4 STAGES  |  SELECTED",
    coverStats: [
      { value: "AMTS", label: "ROLE" },
      { value: "120 min", label: "OA (2 Qs)" },
      { value: "3 Rounds", label: "TECH + HM" },
      { value: "Offer", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Salesforce Hyderabad AMTS interview (referral, offer received). Solution hints (BFS/DFS/PQ/topo sort) have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sf1-oa", num: "01", label: "OA (120 min) & Round 1 (Virtual)", meta: "4 Tasks", isActual: true },
      { id: "sf1-r23", num: "02", label: "Round 2 (Paper) & Round 3 (HM)", meta: "DSA/LLD/SQL/HM", isActual: true },
      { id: "sf1-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sf1-oa",
        num: "1",
        title: "Online Assessment (120 min) & Round 1 (Virtual)",
        subtitle: "Medium-Hard OA followed by OOPs/CS fundamentals and 2 DSA questions",
        isActual: true,
        badge: "OA + ROUND 1",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "OA-1", subLabel: "DSA", text: "Shortest Subarray with Sum at Least K (array may contain positive and negative numbers; return -1 if none exists)." },
              { num: "OA-2", subLabel: "Repository Debugging", text: "Given an existing inventory search/filtering codebase (attributes, availability, price range, sorting), find and fix bugs without breaking other features." },
              { num: "Q1", subLabel: "Round 1 — DSA", text: "Merge Intervals (merge all overlapping intervals and handle edge cases)." },
              { num: "Q2", subLabel: "Round 1 — DSA", text: "Kth Largest Element in an unsorted array (discuss time/space trade-offs)." },
            ],
          },
        ],
      },
      {
        id: "sf1-r23",
        num: "2",
        title: "Round 2 (In-Person Paper Coding) & Round 3 (HM)",
        subtitle: "Graphs, extensible notification LLD, DBMS/SQL, and behavioral prompts",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q3", subLabel: "Round 2 — Graph 1", text: "Shortest Path in an Unweighted Graph between source and destination." },
              { num: "Q4", subLabel: "Round 2 — Graph 2", text: "Detect a Cycle in a Directed Graph." },
              { num: "Q5", subLabel: "Round 2 — LLD", text: "Design an extensible Notification Delivery System (Email, SMS, Push) where new channels can be added without modifying existing code." },
              { num: "Q6", subLabel: "Round 2 — DBMS & SQL", text: "Transaction isolation & concurrency issues; crash handling; role of Write-Ahead Logging (WAL); SQL query for the latest order per customer; handling duplicates and grouping." },
              { num: "Q7", subLabel: "Round 3 — HM Behavioral", text: "Explain a complex technical concept to a non-technical person; completing a task with an unfamiliar tech; managing multiple tight deadlines; handling an unresponsive teammate; feature breaking during a live demo; hardest technical problem solved; projects and Salesforce AI roadmap." },
            ],
          },
        ],
      },
      {
        id: "sf1-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Salesforce AMTS Interview Experience | Hyderabad (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/salesforce-amts-interview-experience-hyderabad",
          },
        ],
      },
    ],
  },

  // 2. AMTS Exp 2 — Hyderabad, Off-Campus, Selected
  {
    ...LOGO_DEFAULTS,
    filename: "Salesforce_AMTS_Interview_Experience_2.pdf",
    logoSub: "AMTS TRACK",
    headerShort: "AMTS  EXP 2",
    pdfSubject: "Salesforce AMTS Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Salesforce Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Salesforce Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SALESFORCE AMTS",
    title: "Salesforce AMTS Interview Experience 2",
    subtitle: "Hyderabad (Off-Campus)  |  OA + 2 Tech + HM  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  4 STAGES  |  SELECTED",
    coverStats: [
      { value: "AMTS", label: "ROLE" },
      { value: "90 min", label: "OA (HRANK)" },
      { value: "3 x 60 min", label: "INTERVIEWS" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise summary of a publicly reported Salesforce AMTS off-campus process. Exact OA/DSA statements and N-ary tree design hints were omitted/stripped. Date omitted.",
    tocEntries: [
      { id: "sf2-ov", num: "01", label: "Process & Disclosed Topics", meta: "4 Stages", isActual: true },
      { id: "sf2-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sf2-ov",
        num: "1",
        title: "Process & Disclosed Topics",
        subtitle: "Career portal off-campus hiring in Hyderabad (Medium difficulty)",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Stage", "Duration / Platform / Reported Scope"],
            widths: [30, 70],
            rows: [
              ["Online Assessment", "90 min on HackerRank (exact problems not disclosed)."],
              ["Technical Round 1 (Virtual)", "60 min on HackerRank; Binary Search problem (exact prompt not disclosed)."],
              ["Technical Round 2 (On-Site)", "60 min; Priority Queue / Heap coding problem + LLD: Design a Browser Bookmarking System."],
              ["Hiring Manager (On-Site)", "60 min with Senior Director; resume, projects, and internship experience."],
            ],
          },
        ],
      },
      {
        id: "sf2-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Salesforce AMTS role | Septermber 2026 | Selected (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/salesforce-amts-role-septermber-2026-selected",
          },
        ],
      },
    ],
  },

  // 3. MTS Exp 1 — Bangalore 2 YOE
  {
    ...LOGO_DEFAULTS,
    filename: "Salesforce_MTS_Interview_Experience_1.pdf",
    logoSub: "MTS TRACK",
    headerShort: "MTS  EXP 1",
    pdfSubject: "Salesforce MTS Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Salesforce Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Salesforce Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SALESFORCE MTS",
    title: "Salesforce MTS Interview Experience 1",
    subtitle: "Bangalore (2 YOE)  |  3 Rounds (DSA, BookMyShow LLD, Director HM)",
    reportTypeBadge: "PUBLIC REPORT  |  3 ROUNDS  |  PENDING",
    coverStats: [
      { value: "MTS", label: "ROLE" },
      { value: "2 YOE", label: "EXPERIENCE" },
      { value: "3 Rounds", label: "DSA + LLD + HM" },
      { value: "Not Shared", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Salesforce Bangalore MTS interview. Solution hints have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sf3-r12", num: "01", label: "Round 1 (DSA) & Round 2 (Intervals + LLD)", meta: "4 Tasks", isActual: true },
      { id: "sf3-r3", num: "02", label: "Round 3: Director HM (Resume + AI)", meta: "7 Qs", isActual: true },
      { id: "sf3-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sf3-r12",
        num: "1",
        title: "Round 1 (DSA) & Round 2 (DSA + BookMyShow LLD)",
        subtitle: "Medium-to-hard coding problems plus movie ticket booking design",
        isActual: true,
        badge: "ROUNDS 1 & 2",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "Round 1 — Coding 1 (Med-Hard)", text: "Find the maximum number of requests within a given time window (exact statement not remembered)." },
              { num: "Q2", subLabel: "Round 1 — Coding 2 (Med-Hard)", text: "Minimum Window Substring pattern problem (exact statement not remembered)." },
              { num: "Q3", subLabel: "Round 2 — DSA", text: "Merge overlapping intervals and return non-overlapping intervals." },
              {
                num: "Q4",
                subLabel: "Round 2 — LLD: Movie Ticket Booking System",
                text: "Design a platform like BookMyShow (select city, movie, showtime, seats, and pay). Cover classes (users, movies, theatres, shows, bookings, seats), availability, seat locking against double booking, failed payments, expired holds, and consistency.",
              },
            ],
          },
        ],
      },
      {
        id: "sf3-r3",
        num: "2",
        title: "Round 3 — Director Hiring Manager",
        subtitle: "Line-by-line resume review and practical AI usage",
        isActual: true,
        badge: "ROUND 3",
        blocks: [
          {
            type: "bullets",
            items: [
              "How did you build your listed projects? Why choose Kafka and your specific database?",
              "Technical challenges faced and how you resolved them; what you would redesign today.",
              "How do you use AI in day-to-day development (productivity, what you trust, what you verify manually)?",
              "Why do you want to join Salesforce?",
            ],
          },
        ],
      },
      {
        id: "sf3-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: My Salesforce MTS Interview Experience | Bangalore | 2 YOE (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/my-salesforce-mts-interview-experience-bangalore-2-yoe",
          },
        ],
      },
    ],
  },

  // 4. MTS Exp 2 — 5 Stages (Position Closed)
  {
    ...LOGO_DEFAULTS,
    filename: "Salesforce_MTS_Interview_Experience_2.pdf",
    logoSub: "MTS TRACK",
    headerShort: "MTS  EXP 2",
    pdfSubject: "Salesforce MTS Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Salesforce Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Salesforce Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SALESFORCE MTS",
    title: "Salesforce MTS Interview Experience 2",
    subtitle: "OA + 4 Rounds (DSA, LRU, Work/AI, HM)  |  Role Closed",
    reportTypeBadge: "PUBLIC REPORT  |  5 STAGES  |  ROLE CLOSED",
    coverStats: [
      { value: "MTS", label: "ROLE" },
      { value: "OA + 4", label: "STAGES" },
      { value: "5 DSA", label: "PROBLEMS" },
      { value: "Closed", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Salesforce MTS 5-stage loop (position later closed). Algorithm hints (stack/DP/HashMap+DLL) have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sf4-q", num: "01", label: "Rounds 1 - 5 Summary & Questions", meta: "5 Stages", isActual: true },
      { id: "sf4-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sf4-q",
        num: "1",
        title: "Rounds 1 - 5 — Questions & Discussion Areas",
        subtitle: "OA on HackerRank followed by four interview rounds",
        isActual: true,
        badge: "5 STAGES",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "R1", subLabel: "HackerRank OA", text: "Completed within time (exact questions not remembered)." },
              { num: "Q1", subLabel: "Round 2 — Technical", text: "Valid Parentheses (check if bracket string is valid)." },
              { num: "Q2", subLabel: "Round 2 — Technical", text: "Budget / Project Selection (choose best subset under limited budget — 0/1 Knapsack variant)." },
              { num: "Q3", subLabel: "Round 3 — Technical", text: "Path With Maximum Probability between two nodes in a weighted graph." },
              { num: "Q4", subLabel: "Round 3 — Technical", text: "House Robber." },
              { num: "Q5", subLabel: "Round 4 — Tech + Work", text: "LRU Cache (get() and put() in O(1) time), plus current work, duties, and experience." },
              { num: "R5", subLabel: "Round 5 — Hiring Manager", text: "No coding. Projects, team duties, difficult technical issues handled, and AI-related work." },
            ],
          },
          {
            type: "bullets",
            items: ["Outcome: Completed all rounds; hiring did not proceed because the role was closed."],
          },
        ],
      },
      {
        id: "sf4-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Salesforce MTS Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/salesforce-mts-interview-experience-1",
          },
        ],
      },
    ],
  },

  // 5. MTS Exp 3 — 3 YOE (Ludo LLD + DP + Graph)
  {
    ...LOGO_DEFAULTS,
    filename: "Salesforce_MTS_Interview_Experience_3.pdf",
    logoSub: "MTS TRACK",
    headerShort: "MTS  EXP 3",
    pdfSubject: "Salesforce MTS Interview Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  Salesforce Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Salesforce Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SALESFORCE MTS",
    title: "Salesforce MTS Interview Experience 3",
    subtitle: "3 YOE  |  OA + Screen + 2 Tech (Hire) + HM (No Hire)",
    reportTypeBadge: "PUBLIC REPORT  |  5 STAGES  |  NO OFFER",
    coverStats: [
      { value: "MTS", label: "ROLE" },
      { value: "3 YOE", label: "EXPERIENCE" },
      { value: "5 DSA + LLD", label: "LUDO GAME" },
      { value: "No Hire", label: "HM ROUND" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Salesforce MTS interview (LinkedIn outreach). All solution hints (sliding window, interval DP, reachability) have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sf5-q", num: "01", label: "OA, Screen & Technical Rounds", meta: "6 Tasks", isActual: true },
      { id: "sf5-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sf5-q",
        num: "1",
        title: "OA, Screen, Technical Rounds & HM",
        subtitle: "Received Hire feedback on R1 and R2; No Hire on HM round",
        isActual: true,
        badge: "ACTUAL ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "OA-1", subLabel: "OA", text: "Longest Subarray with At Most K Distinct Elements." },
              { num: "OA-2", subLabel: "OA", text: "Minimum Number of Platforms required for a railway station." },
              { num: "SC", subLabel: "Virtual Screen", text: "Explain OA solutions, then solve Insert Interval." },
              { num: "R1", subLabel: "Round 1 — DSA (Hire)", text: "Minimum Cost to Cut a Stick (explain state, complexity, and why greedy fails)." },
              { num: "R2-a", subLabel: "Round 2 — Graph (Hire)", text: "Course Schedule IV (answer multiple prerequisite queries)." },
              {
                num: "R2-b",
                subLabel: "Round 2 — LLD: Design a Ludo Game",
                text: "Design core entities (Game, Board, Player, Token, Dice), movement path representation, player turns, token movement, valid moves, and extensibility.",
              },
              { num: "R3", subLabel: "Round 3 — HM (No Hire)", text: "Deep dive into resume, current projects, and older listed work experience." },
            ],
          },
        ],
      },
      {
        id: "sf5-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Salesforce MTS Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/salesforce-mts-interview-experience-2",
          },
        ],
      },
    ],
  },

  // 6. MTS Exp 4 — 3.5 YOE (AI-Assisted OA + Monitoring HLD)
  {
    ...LOGO_DEFAULTS,
    filename: "Salesforce_MTS_Interview_Experience_4.pdf",
    logoSub: "MTS TRACK",
    headerShort: "MTS  EXP 4",
    pdfSubject: "Salesforce MTS Interview Experience 4 - Questions Only",
    footerLeft: "BEENEXT  |  Salesforce Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Salesforce Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SALESFORCE MTS",
    title: "Salesforce MTS Interview Experience 4",
    subtitle: "3.5 YOE  |  HackerRank + AI Coding OA + 3 Tech Rounds  |  Waiting HR",
    reportTypeBadge: "PUBLIC REPORT  |  OA + 3 ROUNDS  |  PENDING HR",
    coverStats: [
      { value: "MTS", label: "ROLE" },
      { value: "3.5 YOE", label: "EXPERIENCE" },
      { value: "AI + DSA", label: "OA FORMAT" },
      { value: "HR Next", label: "STATUS" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Salesforce MTS interview featuring an AI-assisted codebase debugging OA. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sf6-q", num: "01", label: "OA & 3 Technical Rounds", meta: "4 Stages", isActual: true },
      { id: "sf6-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sf6-q",
        num: "1",
        title: "OA & 3 Technical Rounds",
        subtitle: "Referral process; waiting for HR round after completing all 3 tech rounds",
        isActual: true,
        badge: "ACTUAL ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "OA-1", subLabel: "HackerRank OA — DSA", text: "Two variations based on Trapping Rainwater and Palindrome Permutation." },
              { num: "OA-2", subLabel: "HackerRank OA — AI-Assisted Coding", text: "Given an existing codebase, use the platform's AI agent to understand the code, find and fix bugs, and pass all test cases." },
              { num: "R1", subLabel: "Round 1 — DSA", text: "1) N Meetings in One Room. 2) Search in 2D Matrix II." },
              { num: "R2", subLabel: "Round 2 — Project HLD -> LLD", text: "Walk through HLD of your current project; interviewer then turned a part of that project into an on-the-spot LLD design problem." },
              { num: "R3", subLabel: "Round 3 — HLD: Monitoring System", text: "Cover functional/non-functional requirements, overall architecture, APIs, and entities/relationships for a scalable monitoring system." },
            ],
          },
        ],
      },
      {
        id: "sf6-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Salesforce MTS Interview Experience | 3.5 Years of Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/salesforce-mts-interview-experience-35-years-of-experience",
          },
        ],
      },
    ],
  },
];
