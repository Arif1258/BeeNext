/**
 * Zoho Software Developer Interview Experiences 1 to 4
 * Verified verbatim from GeeksforGeeks.
 * Strictly NO dates, months, or years anywhere outside verbatim source URLs.
 * Strictly QUESTIONS ONLY (zero answers, solutions, hints, or solution code).
 */

export const ZOHO_SD_DOCS = [
  // 1. Zoho Software Developer Interview Experience 1 (FREE)
  {
    filename: "Zoho_Software_Developer_Interview_Experience_1.pdf",
    logoSub: "SOFTWARE DEV",
    headerPrefix: "ZOHO SD",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "Zoho Software Developer Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Zoho Software Developer Series  |  Questions Only",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ZOHO SOFTWARE DEVELOPER",
    title: "Zoho Software Developer Interview Experience 1",
    subtitle: "Off-Campus  |  5 Rounds (Coding 1 & 2, Web Browser LLD)  |  3-Mo Intern Offer",
    reportTypeBadge: "VERIFIED GFG REPORT  |  5 ROUNDS  |  SELECTED (3-MO INTERN)",
    coverStats: [
      { value: "5", label: "ROUNDS REPORTED" },
      { value: "6 + 4 Qs", label: "CODING 1 & 2" },
      { value: "Browser LLD", label: "3 FEATURES" },
      { value: "3m Intern", label: "SELECTED" },
    ],
    noticeTitle: "SOURCE VERIFICATION & OUTCOME NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical off-campus Software Developer drive; month/year stripped). Covers 5 rounds: Written Aptitude + Java outputs, Hands-On Coding 1 (6 Qs, 5 solved), Hands-On Coding 2 (4 Qs, 3 solved), Advanced Web Browser LLD (3 features), and Techno-Managerial Interview. Outcome: SELECTED as a 3-month Intern (not direct FTE). Author's data-structure hint stripped. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "zs1-ov", num: "01", label: "Overview & 5-Round Pipeline", meta: "3m Intern", isActual: true },
      { id: "zs1-c1", num: "02", label: "Rounds 1 & 2: Written + Coding 1", meta: "6 Qs", isActual: true },
      { id: "zs1-c2", num: "03", label: "Rounds 3 & 4: Coding 2 + LLD", meta: "4 Qs + LLD", isActual: true },
      { id: "zs1-tm", num: "04", label: "Round 5: Techno-Managerial (8 Qs)", meta: "Java/Puzzle", isActual: true },
      { id: "zs1-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "zs1-ov",
        num: "1",
        title: "Overview & 5-Round Structure",
        subtitle: "Off-campus Software Developer process resulting in a 3-month internship",
        isActual: true,
        badge: "3-MO INTERN",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Disclosed Format / Performance"],
            widths: [30, 70],
            rows: [
              ["R1. Written Test", "20 Qs: Aptitude + Java output prediction (10 easy + 10 medium)"],
              ["R2. Hands-On 1", "6 programming problems (5 of 6 solved)"],
              ["R3. Hands-On 2", "4 programming problems (3 of 4 solved)"],
              ["R4. Advanced LLD", "Creative Web Browser LLD — 3 features implemented completely"],
              ["R5. Techno-Mgr", "Projects, Java internals, JVM, puzzles, Tower of Hanoi, hashing"],
              ["Final Outcome", "Selected as an Intern for 3 months"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 5-Round Zoho Off-Campus Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. Written", sub: "20Q Java/Apti" },
                { title: "2. Coding 1", sub: "6 Qs (5 of 6)", accent: true },
                { title: "3. Coding 2", sub: "4 Qs (3 of 4)" },
                { title: "4. Browser LLD", sub: "3 Features" },
                { title: "5. TM -> Intern", sub: "3 Months", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "zs1-c1",
        num: "2",
        title: "Rounds 1 & 2: Written & Hands-On 1",
        subtitle: "20Q Java/aptitude + 6 coding problems (pattern + 5 LeetCode problems)",
        forceNewCol: true,
        isActual: true,
        badge: "CODING 1 (6 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Pattern", text: "Easy pattern-printing problem (exact shape undisclosed)." },
              { num: "Q2", subLabel: "Arrays", text: "Best Time to Buy and Sell Stock (single buy-sell max profit)." },
              { num: "Q3", subLabel: "Arrays", text: "Kth Missing Positive Number from a strictly increasing positive array." },
              { num: "Q4", subLabel: "DP", text: "Climbing Stairs (distinct ways to reach step N using 1 or 2 steps)." },
              { num: "Q5", subLabel: "Arrays", text: "Median of Two Sorted Arrays (brute-force expected as noted by candidate)." },
              { num: "Q6", subLabel: "Stack", text: "Valid Parentheses (check properly matched (), {}, [] brackets)." },
            ],
          },
        ],
      },
      {
        id: "zs1-c2",
        num: "3",
        title: "Rounds 3 & 4: Coding 2 & Browser LLD",
        subtitle: "4 DSA problems + Web Browser LLD specification (hints stripped)",
        forceNewPage: true,
        isActual: true,
        badge: "CODING 2 + LLD",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "C1", subLabel: "Search", text: "Search in Rotated Sorted Array." },
              { num: "C2", subLabel: "Sorting", text: "Sort elements based on the number of factors each integer has." },
              { num: "C3", subLabel: "Strings", text: "Group Anagrams together from a list of strings." },
              { num: "C4", subLabel: "Linked List", text: "Sort List (sort a singly linked list)." },
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "ROUND 4 APPLICATION TASK: WEB BROWSER LLD (3 FEATURES)",
            text: "Design and implement a creative Web Browser supporting 3 required navigation/history features (exact 3 feature names and candidate's chosen data structure omitted to avoid disclosing solutions or inventing unverified specs).",
          },
        ],
      },
      {
        id: "zs1-tm",
        num: "4",
        title: "Round 5: Techno-Managerial (8 Items)",
        subtitle: "Java depth, JVM architecture, Tower of Hanoi, puzzles & hashing",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (8)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Projects", text: "Detailed walkthrough of resume projects." },
              { num: "T2", subLabel: "Java Deep", text: "Multithreading, Lambda expressions, Streams API, and OOP." },
              { num: "T3", subLabel: "Output", text: "Tricky Java output-prediction quiz questions." },
              { num: "T4", subLabel: "JVM", text: "Explain JVM architecture and runtime components." },
              { num: "T5", subLabel: "Puzzle", text: "Find the fastest 3 horses among 25 (5-horse race track puzzle)." },
              { num: "T6", subLabel: "Recursion", text: "Tower of Hanoi — discuss the recursive algorithm." },
              { num: "T7", subLabel: "DSA", text: "Basics of Hashing and collision resolution." },
              { num: "T8", subLabel: "Scenario", text: "Scenario-based question asking which data structure fits best." },
            ],
          },
        ],
      },
      {
        id: "zs1-src",
        num: "5",
        title: "Verification & Source Link",
        subtitle: "Original candidate experience reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform / Status", "GeeksforGeeks (directly fetched, HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/zoho-corporation-interview-experience-software-developer-2024/"],
            ],
          },
        ],
      },
    ],
  },

  // 2. Zoho Software Developer Interview Experience 2
  {
    filename: "Zoho_Software_Developer_Interview_Experience_2.pdf",
    logoSub: "SOFTWARE DEV",
    headerPrefix: "ZOHO SD",
    headerShort: "EXPERIENCE 2",
    pdfSubject: "Zoho Software Developer Interview Experience 2 - Questions Only",
    footerBottom: "BEENEXT  |  Zoho Software Developer Series  |  Questions Only",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ZOHO SOFTWARE DEVELOPER",
    title: "Zoho Software Developer Interview Experience 2",
    subtitle: "On-Campus (2 Days)  |  1500 -> 250  |  Social Media Console App",
    reportTypeBadge: "VERIFIED GFG REPORT  |  5 ROUNDS  |  REJECTED IN ROUND 4",
    coverStats: [
      { value: "2 Days", label: "5-ROUND DRIVE" },
      { value: "1500 -> 250", label: "R1 FILL-BLANK" },
      { value: "5 LC Qs", label: "ROUND 2" },
      { value: "Rejected", label: "ROUND 4 (~40m)" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical on-campus Software Developer drive; year stripped). Day 1: R1 fill-in-the-blank (no MCQs) + R2 (5 LeetCode problems, explain approach after each). Day 2: R3 Social Media Console App (2 sections x 4 modules), R4 Technical HR (~40m — candidate REJECTED here), R5 General HR described. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "zs2-ov", num: "01", label: "Overview & 2-Day Pipeline", meta: "1500 -> 250", isActual: true },
      { id: "zs2-app", num: "02", label: "Round 3: Social Media Console App", meta: "8 Modules", isActual: true },
      { id: "zs2-src", num: "03", label: "Verification & Source Link", meta: "Ref", isActual: false },
      { id: "zs2-r2", num: "04", label: "Round 2: 5 LeetCode Problems", meta: "Any Lang", isActual: true },
      { id: "zs2-intv", num: "05", label: "Rounds 4 & 5: Tech & General HR", meta: "7 Items", isActual: true },
    ],
    sections: [
      {
        id: "zs2-ov",
        num: "1",
        title: "Overview & 2-Day Drive Schedule",
        subtitle: "On-campus 5-round hiring (R1 & R2 Day 1; R3 to R5 Day 2)",
        isActual: true,
        badge: "REJECTED (R4)",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Day / Disclosed Format"],
            widths: [26, 74],
            rows: [
              ["R1. Aptitude", "Day 1: 20 fill-in-the-blank (10 C output + 10 general; NO MCQs); 1500 -> 250"],
              ["R2. Coding", "Day 1: 5 LeetCode problems (any lang); explain approach after each"],
              ["R3. Console App", "Day 2: Social Media App (2 sections x 4 modules; 4 modules = pass)"],
              ["R4. Tech HR", "Day 2 (~40 min): resume 20m + Java/threads/DSA/SQL -> REJECTED"],
              ["R5. General HR", "Day 2: family, location preference, salary expectations"],
            ],
          },
        ],
      },
      {
        id: "zs2-app",
        num: "2",
        title: "Round 3: Social Media Console App",
        subtitle: "2 sections x 4 modules; completing 4 modules advanced candidates",
        isActual: true,
        badge: "APP DEV (R3)",
        blocks: [
          {
            type: "table",
            headers: ["Component", "Disclosed Functional Requirement"],
            widths: [30, 70],
            rows: [
              ["Authentication", "User registration/login and session authentication."],
              ["Social Graph", "Followers / following management and mutual friends discovery."],
              ["Content", "Publishing posts (exact remaining modules not disclosed)."],
              ["Evaluation Rule", "2 sections with 4 modules each; completing 4 modules qualified for R4."],
            ],
          },
        ],
      },
      {
        id: "zs2-src",
        num: "3",
        title: "Verification & Source Link",
        subtitle: "Original candidate experience reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform / Status", "GeeksforGeeks (directly fetched, HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/zoho-interview-experience-for-software-developer-on-campus-2024/"],
            ],
          },
        ],
      },
      {
        id: "zs2-r2",
        num: "4",
        title: "Round 2: 5 Programming Problems",
        subtitle: "Easy, medium & hard problems with live approach explanation",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 2 (5 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Strings", text: "Group Anagrams." },
              { num: "Q2", subLabel: "Stack / Str", text: "Reverse Substrings Between Each Pair of Parentheses." },
              { num: "Q3", subLabel: "Greedy/Heap", text: "IPO (maximize final capital completing at most k projects)." },
              { num: "Q4", subLabel: "DP / Str", text: "Interleaving String (check if s3 interleaves s1 and s2)." },
              { num: "Q5", subLabel: "Graph/Grid", text: "Pacific Atlantic Water Flow." },
            ],
          },
        ],
      },
      {
        id: "zs2-intv",
        num: "5",
        title: "Rounds 4 & 5: Tech & General HR",
        subtitle: "~40m technical HR (candidate rejected) + general HR scope",
        isActual: true,
        badge: "ACTUAL QS (7)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Resume (20m)", text: "In-depth discussion of resume and built projects." },
              { num: "T2", subLabel: "Java", text: "Multithreading and core Java concepts." },
              { num: "T3", subLabel: "Live DSA", text: "Implement a DSA problem (exact problem undisclosed)." },
              { num: "T4", subLabel: "SQL", text: "Write SQL queries (exact schemas undisclosed)." },
              { num: "H1", subLabel: "Family", text: "Family background discussion." },
              { num: "H2", subLabel: "Location", text: "Location preference." },
              { num: "H3", subLabel: "Comp", text: "Salary expectations and general HR questions." },
            ],
          },
        ],
      },
    ],
  },

  // 3. Zoho Software Developer Interview Experience 3
  {
    filename: "Zoho_Software_Developer_Interview_Experience_3.pdf",
    logoSub: "SOFTWARE DEV",
    headerPrefix: "ZOHO SD",
    headerShort: "EXPERIENCE 3",
    pdfSubject: "Zoho Software Developer Interview Experience 3 - Questions Only",
    footerBottom: "BEENEXT  |  Zoho Software Developer Series  |  Questions Only",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ZOHO SOFTWARE DEVELOPER",
    title: "Zoho Software Developer Interview Experience 3",
    subtitle: "Off-Campus  |  90m Written + 90m Coding + Super Store E-Commerce App",
    reportTypeBadge: "VERIFIED GFG REPORT  |  5 ROUNDS  |  OUTCOME UNDISCLOSED",
    coverStats: [
      { value: "90 + 90m", label: "R1 + R2" },
      { value: "5 Qs", label: "BASIC CODING" },
      { value: "2 to 3 hrs", label: "SUPER STORE" },
      { value: "4 Services", label: "OOP / LLD" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical off-campus offline Software Developer drive; year stripped). Includes exact Goal Parser and Number of Good Pairs examples plus the full Super Store 4-service specification (note: source wrote 'butItem()' for 'buyItem()'). Final outcome was not disclosed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "zs3-ov", num: "01", label: "Overview & R1 Written (90m)", meta: "20 Boxes", isActual: true },
      { id: "zs3-r2", num: "02", label: "Round 2: 5 Problems + Examples", meta: "90 min", isActual: true },
      { id: "zs3-app", num: "03", label: "Round 3: Super Store App (LLD)", meta: "2 to 3 hrs", isActual: true },
      { id: "zs3-hr", num: "04", label: "Rounds 4 & 5: Tech & HR (6 Qs)", meta: "F2F", isActual: true },
      { id: "zs3-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "zs3-ov",
        num: "1",
        title: "Overview & Round 1 Written (90 min)",
        subtitle: "Offline question paper + 20-box answer sheet (NO MCQs)",
        isActual: true,
        badge: "ROUND 1 (90M)",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Count", "Disclosed Topics"],
            widths: [24, 14, 62],
            rows: [
              ["Quant Aptitude", "10 Qs", "Percentage, ratio, profit & loss, speed/time/distance, average, work & wages."],
              ["Java Output", "10 Qs", "Code tracing: recursion, loops, conditional statements, logic."],
              ["R2 Coding", "5 Qs", "90 min offline laptop (easy, medium, hard)."],
              ["R3 App Dev", "4 Svcs", "2 to 3 hrs offline laptop: Super Store e-commerce app."],
            ],
          },
        ],
      },
      {
        id: "zs3-r2",
        num: "2",
        title: "Round 2: 5 Programming Problems",
        subtitle: "Includes verbatim Goal Parser & Number of Good Pairs samples",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 2 (5 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Arrays", text: "Sort an array of 0s, 1s, and 2s (Dutch National Flag)." },
              { num: "Q2", subLabel: "Math/Str", text: "Find Excel column name from a given positive column number." },
              { num: "Q3", subLabel: "Strings", text: "Goal Parser Interpretation ('G'->'G', '()'->'o', '(al)'->'al')." },
              { num: "Q4", subLabel: "Window", text: "Longest Repeating Character Replacement." },
              { num: "Q5", subLabel: "Arrays", text: "Number of Good Pairs (count (i, j) where nums[i]==nums[j] and i<j)." },
            ],
          },
          {
            type: "codingSpec",
            spec: {
              title: "Reported Examples: Q3 Goal Parser & Q5 Good Pairs",
              tag: "VERBATIM SAMPLES",
              statement: "Q3 interprets command tokens; Q5 counts equal-value index pairs (i < j).",
              rules: [],
              constraints: [],
              samples: [
                { label: "Q3 S1", input: 'command = "G()(al)"', output: '"Goal"' },
                { label: "Q3 S2", input: 'command = "G()()()()(al)"', output: '"Gooooal"' },
                { label: "Q5 S1", input: "nums = [1,2,3,1,1,3]", output: "4" },
                { label: "Q5 S2", input: "nums = [1,1,1,1]", output: "6" },
              ],
            },
          },
        ],
      },
      {
        id: "zs3-app",
        num: "3",
        title: "Round 3: Super Store Console App (2 to 3 hrs)",
        subtitle: "4-service OOP/DSA e-commerce shopping platform",
        forceNewPage: true,
        isActual: true,
        badge: "APP DEV (4 SVCS)",
        blocks: [
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Super Store 4-Service Architecture",
              tag: "MODULES",
              height: 76,
              steps: [
                { title: "Profile", sub: "Reg / Login / Enc." },
                { title: "Inventory", sub: "add / updateItem", accent: true },
                { title: "Order", sub: "list / cart / buy" },
                { title: "Payment", sub: "makePayment", accent: true },
              ],
            },
          },
          {
            type: "table",
            headers: ["Role / Requirement", "Operations & Validations (Verbatim)"],
            widths: [30, 70],
            rows: [
              ["Buyers & Sellers", "Registration and login for both user roles."],
              ["Seller Inventory", "Manage products via addItem() and updateItem()."],
              ["Buyer Flow", "listInventory(), buyItem() [source typo: butItem()], addToCart(), makePayment()."],
              ["Validation & Sec.", "Validate orders against available inventory; password validation & encryption."],
            ],
          },
        ],
      },
      {
        id: "zs3-hr",
        num: "4",
        title: "Rounds 4 & 5: F2F Tech & HR",
        subtitle: "DSA/OS/project interview + 5 standard HR prompts",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (6)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "F2F Tech", text: "DSA, Operating Systems, and project deep-dive (sub-prompts undisclosed)." },
              { num: "H1", subLabel: "Intro", text: "Tell me about yourself." },
              { num: "H2", subLabel: "Family", text: "Family background." },
              { num: "H3", subLabel: "Company", text: "Why did you come to Zoho?" },
              { num: "H4", subLabel: "Fit", text: "Why should we hire you?" },
              { num: "H5", subLabel: "Comp", text: "Salary expectations." },
            ],
          },
        ],
      },
      {
        id: "zs3-src",
        num: "5",
        title: "Verification & Source Link",
        subtitle: "Original candidate experience reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform / Status", "GeeksforGeeks (directly fetched, HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/zoho-interview-experience-for-a-software-developer-off-campus-2024/"],
            ],
          },
        ],
      },
    ],
  },

  // 4. Zoho Software Developer Interview Experience 4 (BOTH attempts in 1 PDF)
  {
    filename: "Zoho_Software_Developer_Interview_Experience_4.pdf",
    logoSub: "SOFTWARE DEV",
    headerPrefix: "ZOHO SD",
    headerShort: "EXPERIENCE 4",
    pdfSubject: "Zoho Software Developer Interview Experience 4 - Questions Only",
    footerBottom: "BEENEXT  |  Zoho Software Developer Series  |  Questions Only",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ZOHO SOFTWARE DEVELOPER",
    title: "Zoho Software Developer Interview Experience 4",
    subtitle: "Chennai Off-Campus (2 Team Attempts)  |  KV Store Tx + LFU Cache  |  Selected",
    reportTypeBadge: "VERIFIED GFG REPORT  |  2 ATTEMPTS (1 PDF)  |  SELECTED",
    coverStats: [
      { value: "3000+ -> 60", label: "R1 TO R2" },
      { value: "8 Tx Ops", label: "ATTEMPT 1 KV" },
      { value: "LFU Cache", label: "ATTEMPT 2" },
      { value: "Selected", label: "RANK 2ND" },
    ],
    noticeTitle: "TWO-ATTEMPT INTEGRITY & DATE-STRIPPING NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (physical off-campus drive, Chennai office; ALL calendar dates and holiday references stripped). Both recruitment attempts belong to the SAME candidate and remain together in this PDF: Attempt 1 reached Advanced Programming (8-operation transactional KV store -> not shortlisted); HR invited candidate to Attempt 2 for another team (Rank 2nd in HackerRank + LFU Cache -> SELECTED). Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "zs4-ov", num: "01", label: "Overview: Both Team Attempts", meta: "Selected", isActual: true },
      { id: "zs4-a1", num: "02", label: "Attempt 1: Coding & Tx KV Store", meta: "8 Ops", isActual: true },
      { id: "zs4-a2", num: "03", label: "Attempt 2: LFU Cache + Tech & HR", meta: "Selected", isActual: true },
      { id: "zs4-src", num: "04", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "zs4-ov",
        num: "1",
        title: "Overview: Both Recruitment Attempts",
        subtitle: "Same candidate re-invited by HR for a second team opening",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Attempt / Stage", "Disclosed Funnel & Outcome"],
            widths: [30, 70],
            rows: [
              ["A1 - Written Test", "3000+ -> 60 shortlisted. 15 Apti + 10 C pseudocode (fill-blank, ~20+ est. cutoff)."],
              ["A1 - HackerRank", "2h 45m (6 Qs, 4 solved); 11 reached Advanced Programming."],
              ["A1 - Advanced App", "Transactional KV Store (8 ops) -> NOT shortlisted (commit opt. asked)."],
              ["A2 - HackerRank", "6 Qs (3 solved + explained unsolved w/ TC & SC) -> Rank 2nd!"],
              ["A2 - Advanced App", "LFU Cache (LeetCode Hard) -> impressed panel -> advanced!"],
              ["A2 - Tech & HR", "2 tech interviewers + HR -> SELECTED (call ~9 days later)."],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Two-Attempt Selection Journey",
              tag: "FLOW",
              height: 76,
              steps: [
                { title: "A1: R1+R2", sub: "3000+ -> 60 -> 11" },
                { title: "A1: KV Store", sub: "8 Ops (Stop)", accent: true },
                { title: "A2: HRank", sub: "Rank 2nd (3 of 6)" },
                { title: "A2: LFU", sub: "Hard LLD" },
                { title: "Verdict", sub: "Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "zs4-a1",
        num: "2",
        title: "Attempt 1: Coding & Transactional KV Store",
        subtitle: "HackerRank 6-problem set + 8-operation in-memory transaction app",
        forceNewCol: true,
        isActual: true,
        badge: "ATTEMPT 1",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R2a", subLabel: "Stack", text: "Balanced Parentheses check." },
              { num: "R2b", subLabel: "Logic", text: "Find the missing operator problem." },
              { num: "R2c", subLabel: "Arrays", text: "Minimum and maximum consecutive ones in a binary array." },
              { num: "R2d", subLabel: "DP", text: "Beautiful Pairs problem (DP-based)." },
              { num: "R2e", subLabel: "BST", text: "Binary Search Tree problem (+ 6th hard problem undisclosed)." },
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "A1 ADVANCED APP: TRANSACTIONAL KEY-VALUE STORE (8 OPS)",
            text: "Build an application supporting: (1) Set, (2) Get, (3) Unset, (4) Count, (5) Update, (6) Begin (new transaction), (7) Commit, and (8) Rollback (recent transaction). Follow-up: optimize the Commit case. Talk through approach frequently while building.",
          },
        ],
      },
      {
        id: "zs4-a2",
        num: "3",
        title: "Attempt 2: LFU Cache, Tech & HR",
        subtitle: "Second team opportunity leading to final selection",
        forceNewPage: true,
        isActual: true,
        badge: "ATTEMPT 2 (9 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "A2-1", subLabel: "Adv. LLD", text: "Design and implement an LFU Cache (explain approach before coding; cross-questions asked)." },
              { num: "T1", subLabel: "Resume", text: "Resume walkthrough and projects (interviewer 1)." },
              { num: "T2", subLabel: "OOPs/C", text: "Basic OOPs concepts, theoretical DSA, puzzles & C questions (interviewer 2)." },
              { num: "T3", subLabel: "Coding", text: "One coding question (explain approach only; exact statement undisclosed)." },
              { num: "T4", subLabel: "Personal", text: "Technologies known, hometown, and family background." },
              { num: "H1", subLabel: "Intro", text: "Self-introduction." },
              { num: "H2", subLabel: "Company", text: "Why Zoho?" },
              { num: "H3", subLabel: "Comp", text: "Salary expectations." },
              { num: "H4", subLabel: "Plans", text: "Interest in higher studies and managerial questions (results ~2 weeks est.)." },
            ],
          },
        ],
      },
      {
        id: "zs4-src",
        num: "4",
        title: "Verification & Source Link",
        subtitle: "Original candidate experience reference",
        forceNewCol: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform / Status", "GeeksforGeeks (directly fetched, HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/zoho-interview-experience-software-developer-off-campus-2024/"],
            ],
          },
        ],
      },
    ],
  },
];
