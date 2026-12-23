/**
 * Zoho General Campus & Off-Campus Interview Experiences 1 to 4
 * Verified verbatim from GeeksforGeeks.
 * Strictly NO dates, months, or years anywhere outside verbatim source URLs.
 * Strictly QUESTIONS ONLY (zero answers, solutions, hints, or solution code).
 */

export const ZOHO_GEN_DOCS = [
  // 9. Zoho Interview Experience 1 (Pooled Off-Campus)
  {
    filename: "Zoho_Interview_Experience_1.pdf",
    logoSub: "GENERAL TRACK",
    headerPrefix: "ZOHO GENERAL",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "Zoho Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Zoho Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ZOHO POOLED OFF-CAMPUS",
    title: "Zoho Interview Experience 1",
    subtitle: "Pooled Off-Campus  |  L1 to L5  |  5 Exact Coding Samples + E-Commerce + ATM",
    reportTypeBadge: "VERIFIED GFG REPORT  |  5 ROUNDS (L1 to L5)  |  OUTCOME UNDISCLOSED",
    coverStats: [
      { value: "30 Qs", label: "L1 FILL-BLANK" },
      { value: "2.5 hrs", label: "L2 (5 QS, 3 of 5)" },
      { value: "2.5 hrs", label: "L3 E-COMMERCE" },
      { value: "Undisclosed", label: "NO VERDICT" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (pooled off-campus drive; month/year stripped). Features all 5 exact L2 examples (verified mathematically), L3 OOP E-Commerce Console App, L4 wildcard script & puzzles, and L5 ATM reverse-PIN + gold-bar cuts. Final verdict undisclosed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "zg1-ov", num: "01", label: "L1 Aptitude & L2 5 Coding Qs", meta: "2.5 hrs", isActual: true },
      { id: "zg1-ex", num: "02", label: "Verbatim L2 Coding Examples", meta: "5 Samples", isActual: true },
      { id: "zg1-app", num: "03", label: "L3 E-Commerce & L4/L5 Tasks", meta: "12 Items", isActual: true },
      { id: "zg1-src", num: "04", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "zg1-ov",
        num: "1",
        title: "Round 1 (L1) & Round 2 (L2)",
        subtitle: "30 fill-in-the-blank Qs + 5 efficiency-focused problems (no built-ins)",
        isActual: true,
        badge: "L1 + L2 (2.5H)",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Disclosed Format"],
            widths: [26, 74],
            rows: [
              ["L1. Fill-in-Blank", "30 Qs (NO MCQs): 25 C coding/flowcharts (loops, pointers, unary, recursion) + 5 logical."],
              ["L2. Coding (2.5h)", "5 Qs (avoid built-ins; explain intuition). Clearing 3 of 5 advanced to L3."],
              ["L3. App (2.5h)", "OOP E-Commerce app: User, Product, Order mgmt (2 of 4 tasks advanced)."],
            ],
          },
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Strings", text: "Reverse words at odd or even positions based on total word count." },
              { num: "Q2", subLabel: "Math/Str", text: "Multiply two numbers represented as strings without using '*'." },
              { num: "Q3", subLabel: "Arrays", text: "Minimum jumps to traverse a binary (0 or 1) array stepping only on 0s." },
              { num: "Q4", subLabel: "Sorting", text: "Sort array counting passes, ensuring no element moves more than 2 positions (else -1)." },
              { num: "Q5", subLabel: "2D Grid", text: "Count islands in a binary matrix (1 = land, 0 = water)." },
            ],
          },
        ],
      },
      {
        id: "zg1-ex",
        num: "2",
        title: "Verbatim L2 Reported Examples",
        subtitle: "Exact sample inputs and outputs from the candidate report",
        forceNewCol: true,
        isActual: true,
        badge: "EXACT SAMPLES",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "L2 Exact Examples (Q1 to Q5)",
              tag: "VERBATIM",
              statement: "All five input-output pairs reported verbatim by the candidate:",
              rules: [],
              constraints: [],
              samples: [
                { label: "Q1", input: '"dhoni kohli rahul bumrah"', output: '"ilhko harmub dhoni rahul"' },
                { label: "Q2", input: '"0031", "2"', output: "62" },
                { label: "Q3", input: "0100010", output: "3" },
                { label: "Q4", input: "5 1 2 3 4", output: "-1" },
                { label: "Q5", input: "[[1,1,1,1,0],[1,1,0,1,0],[1,1,0,0,0],[0,0,0,0,0]]", output: "1" },
              ],
            },
          },
        ],
      },
      {
        id: "zg1-app",
        num: "3",
        title: "L4 Tech & L5 Tech-HR Questions",
        subtitle: "Wildcard filename script, Linux/OS/DOM Qs, puzzles & ATM reverse PIN",
        forceNewPage: true,
        isActual: true,
        badge: "L4 & L5 (12)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Linux", text: "How do you rename a file in Linux?" },
              { num: "T2", subLabel: "OS", text: "What is thrashing?" },
              { num: "T3", subLabel: "OS", text: "What is threading?" },
              { num: "T4", subLabel: "DOM / JS", text: "Difference between querySelector and getElementById." },
              { num: "T5", subLabel: "OS", text: "What is paging?" },
              { num: "T6", subLabel: "Script", text: "List filenames matching wildcard patterns: e* (starts with e), *e (ends with e), *e* (contains e)." },
              { num: "T7", subLabel: "Puzzle", text: "Maximum runs a batsman can score in a T20 match." },
              { num: "T8", subLabel: "Puzzle", text: "Measure exactly 4 liters using 3-liter and 5-liter jugs." },
              { num: "H1", subLabel: "L5 Personal", text: "Family background, achievements, favorite sports & problem-solving strategy." },
              { num: "H2", subLabel: "L5 App", text: "How you used OOP in projects + enhance earlier e-commerce app with new features & edge cases." },
              { num: "H3", subLabel: "L5 Puzzle", text: "Gold Distribution: pay 1 unit daily for 5 days — minimum cuts on the gold bar." },
              { num: "H4", subLabel: "L5 Security", text: "Reverse PIN for ATM Security: show zero balance if a user enters their reversed PIN to prevent theft." },
            ],
          },
        ],
      },
      {
        id: "zg1-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/zoho-interview-experience-2024-december-pooled-off-campus/"],
            ],
          },
        ],
      },
    ],
  },

  // 10. Zoho Interview Experience 2 (Call Taxi Booking App)
  {
    filename: "Zoho_Interview_Experience_2.pdf",
    logoSub: "GENERAL TRACK",
    headerPrefix: "ZOHO GENERAL",
    headerShort: "EXPERIENCE 2",
    pdfSubject: "Zoho Interview Experience 2 - Questions Only",
    footerBottom: "BEENEXT  |  Zoho Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ZOHO OFF-CAMPUS",
    title: "Zoho Interview Experience 2",
    subtitle: "Off-Campus (600 -> 60 -> 19 -> 9)  |  Call Taxi Booking (3h)  |  Intern Offer",
    reportTypeBadge: "VERIFIED GFG REPORT  |  6 ROUNDS  |  INTERNSHIP OFFER",
    coverStats: [
      { value: "600 -> 9", label: "R1 to R3 FUNNEL" },
      { value: "6 Qs", label: "ROUND 2" },
      { value: "3 hrs", label: "CALL TAXI APP" },
      { value: "Intern Offer", label: "FTE CONVERT?" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical off-campus 6-round drive; year stripped). Includes 6 R2 coding problems, 3-hour Call Taxi Booking App (points A to F, 15 km apart), Tech 2 & 3, and HR. Outcome: Internship offer with potential conversion to full-time based on performance. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "zg2-ov", num: "01", label: "Overview & Funnel (600 -> 60 -> 19 -> 9)", meta: "6 Rounds", isActual: true },
      { id: "zg2-r2", num: "02", label: "R2 Coding (6 Qs) + Samples", meta: "19 Passed", isActual: true },
      { id: "zg2-taxi", num: "03", label: "R3 Call Taxi App (3 hrs)", meta: "A to F / 15km", isActual: true },
      { id: "zg2-intv", num: "04", label: "R4 to R6: Tech 2 & 3, HR", meta: "8 Areas", isActual: true },
      { id: "zg2-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "zg2-ov",
        num: "1",
        title: "Overview & 6-Round Funnel",
        subtitle: "Cutoff-based R1 filtering (~600 -> ~60 -> 19 -> 9)",
        isActual: true,
        badge: "INTERN -> FTE?",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Duration / Funnel / Scope"],
            widths: [24, 76],
            rows: [
              ["R1. Apti + C", "1h 20m (20Q apti) + 45m (10Q C output: pointers, strings, matrices). ~600 -> ~60 cutoff."],
              ["R2. Coding 1", "6 programming questions (~60 -> 19 passed)."],
              ["R3. Call Taxi", "3 hours: Call Taxi Booking App (19 -> 9 passed)."],
              ["R4 to R6", "Tech 2 -> Tech 3 -> HR -> Internship offer (potential FTE conversion)."],
            ],
          },
        ],
      },
      {
        id: "zg2-r2",
        num: "2",
        title: "Round 2: 6 Programming Questions",
        subtitle: "Includes exact run-length & recursive word-reversal samples",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 2 (6 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Strings", text: "Run-length expansion (e.g., Input: a1b10 -> Output: abbbbbbbbbb)." },
              { num: "Q2", subLabel: "Sorting", text: "Sort odd-position values descending and even-position values ascending." },
              { num: "Q3", subLabel: "Pattern", text: "Print X-shaped pattern from an odd-length string." },
              { num: "Q4", subLabel: "Strings", text: "Custom substring search: return first index of substring or -1." },
              { num: "Q5", subLabel: "Arrays", text: "Merge two sorted arrays without duplicates." },
              { num: "Q6", subLabel: "Recursion", text: "Reverse words using recursion (Input: 'I love india' -> Output: 'india love I')." },
            ],
          },
        ],
      },
      {
        id: "zg2-taxi",
        num: "3",
        title: "Round 3: Call Taxi Booking App (3 hrs)",
        subtitle: "Interlinked allocation, fare, availability & rejection logic",
        isActual: true,
        badge: "APP DEV (3H)",
        blocks: [
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Taxi Route Topology (6 Points, 15 km Apart)",
              tag: "ROUTE",
              height: 68,
              steps: [
                { title: "A", sub: "0 km" },
                { title: "B", sub: "15 km" },
                { title: "C", sub: "30 km", accent: true },
                { title: "D", sub: "45 km" },
                { title: "E", sub: "60 km" },
                { title: "F", sub: "75 km", accent: true },
              ],
            },
          },
          {
            type: "table",
            headers: ["Rule", "Requirement (Verbatim Scope)"],
            widths: [28, 72],
            rows: [
              ["Points & Distance", "6 locations (A to F); consecutive points are 15 km apart."],
              ["Allocation Logic", "Select taxi using availability, current location, and total earnings."],
              ["Bookings & Fare", "Travel time/fare constraints; multiple customer bookings; reject when unavailable."],
              ["Display", "Display complete taxi details and booking history."],
            ],
          },
        ],
      },
      {
        id: "zg2-intv",
        num: "4",
        title: "Rounds 4 to 6: Tech 2, Tech 3 & HR",
        subtitle: "Systems/threads/OOP/DB + hypothetical HR question",
        forceNewCol: true,
        isActual: true,
        badge: "R4 to R6 (6)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "R4 Core", text: "Projects, core C, OOP, databases, and scenario-based logic puzzles." },
              { num: "T2", subLabel: "R5 Deep", text: "C, C++, and Java depth (threads, synchronization)." },
              { num: "T3", subLabel: "R5 Follow", text: "Follow-ups on earlier coding rounds, live problems & technical puzzles." },
              { num: "H1", subLabel: "HR Profile", text: "Strengths, weaknesses, resume discussion, family background." },
              { num: "H2", subLabel: "HR Fit", text: "Work culture, career expectations, general behavior traits." },
              { num: "H3", subLabel: "Hypothetical", text: "'If you could change 3 things in India, what would they be?'" },
            ],
          },
        ],
      },
      {
        id: "zg2-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/zoho-interview-set-3-off-campus/"],
            ],
          },
        ],
      },
    ],
  },

  // 11. Zoho Interview Experience 3 (Train Reservation System)
  {
    filename: "Zoho_Interview_Experience_3.pdf",
    logoSub: "GENERAL TRACK",
    headerPrefix: "ZOHO GENERAL",
    headerShort: "EXPERIENCE 3",
    pdfSubject: "Zoho Interview Experience 3 - Questions Only",
    footerBottom: "BEENEXT  |  Zoho Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ZOHO OFF-CAMPUS",
    title: "Zoho Interview Experience 3",
    subtitle: "Off-Campus  |  MSD Sort + Train Reservation System + O(1) Duplicates",
    reportTypeBadge: "VERIFIED GFG REPORT  |  5 ROUNDS  |  OUTCOME UNDISCLOSED",
    coverStats: [
      { value: "5", label: "ROUNDS REPORTED" },
      { value: "MSD Sort", label: "EXACT SAMPLE" },
      { value: "Train App", label: "BOOK/CANCEL/WL" },
      { value: "O(n) / O(1)", label: "DUP IN 0..N-1" },
    ],
    noticeTitle: "STRICT ANTI-HINT & DATE NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical off-campus 5-round report; final outcome undisclosed). IMPORTANT: The original article's in-place hashing hint for finding duplicates in 0..n-1 has been strictly STRIPPED. Leap-year logic prompt is retained without adding any calendar dates. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "zg3-ov", num: "01", label: "Rounds 1 to 3: Apti, Coding & Train", meta: "Progressive", isActual: true },
      { id: "zg3-intv", num: "02", label: "Rounds 4 & 5: Tech, Puzzle & Code", meta: "9 Items", isActual: true },
      { id: "zg3-src", num: "03", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "zg3-ov",
        num: "1",
        title: "Rounds 1 to 3: Progressive Tasks",
        subtitle: "Each R2 and R3 task builds upon the previous (modular functions advised)",
        isActual: true,
        badge: "ROUNDS 1 to 3",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Disclosed Prompts & Rules"],
            widths: [26, 74],
            rows: [
              ["R1. Output Apti", "Output-based aptitude focused on logic and loops."],
              ["R2. Coding", "Sequential difficulty: starts with leap-year check; ends with MSD sort: '100 1 11 21 2 3' -> '1 100 11 2 21 3'."],
              ["R3. Train System", "Progressive console Train Reservation System: book ticket, cancel ticket, waitlist management, plus given constraints."],
            ],
          },
          {
            type: "codingSpec",
            spec: {
              title: "R2 Exact Sample: Sort by Most Significant Digits",
              tag: "VERBATIM",
              statement: "Sort integers lexicographically comparing digits from the most significant digit onward.",
              rules: [],
              constraints: [],
              samples: [{ label: "S1", input: "100 1 11 21 2 3", output: "1 100 11 2 21 3" }],
            },
          },
        ],
      },
      {
        id: "zg3-intv",
        num: "2",
        title: "Rounds 4 & 5: Reported Questions (9)",
        subtitle: "Hints strictly removed from Q9 (duplicates in 0 to N-1)",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (9)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "R4 OOP", text: "Classes and private constructors." },
              { num: "Q2", subLabel: "R4 Runtime", text: "Garbage collection concepts." },
              { num: "Q3", subLabel: "R4 DBMS", text: "SQL questions (exact schemas undisclosed)." },
              { num: "Q4", subLabel: "R4 Puzzle", text: "Number sequence puzzle: 1, 7, 26, ?" },
              { num: "Q5", subLabel: "R5 OS", text: "Explain the operating system kernel." },
              { num: "Q6", subLabel: "R5 Puzzles", text: "Additional puzzles (exact statements undisclosed)." },
              { num: "Q7", subLabel: "R5 Pattern", text: "Print letter 'X' using '*' characters." },
              { num: "Q8", subLabel: "R5 DSA", text: "Given an array of length N containing values in 0..N-1, find all duplicate values in O(N) time and O(1) extra space." },
              { num: "Q9", subLabel: "Outcome", text: "Final selection outcome was NOT disclosed in the source post." },
            ],
          },
        ],
      },
      {
        id: "zg3-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/zoho-interview-experience-set-16-off-campus-drive/"],
            ],
          },
        ],
      },
    ],
  },

  // 12. Zoho Interview Experience 4 (Spreadsheet Application)
  {
    filename: "Zoho_Interview_Experience_4.pdf",
    logoSub: "GENERAL TRACK",
    headerPrefix: "ZOHO GENERAL",
    headerShort: "EXPERIENCE 4",
    pdfSubject: "Zoho Interview Experience 4 - Questions Only",
    footerBottom: "BEENEXT  |  Zoho Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ZOHO ON-CAMPUS",
    title: "Zoho Interview Experience 4",
    subtitle: "On-Campus  |  90m Written + 6 Coding Qs (3 to 4 hrs) + Spreadsheet App (4h)",
    reportTypeBadge: "VERIFIED GFG REPORT  |  4 ROUNDS  |  OUTCOME UNDISCLOSED",
    coverStats: [
      { value: "90 min", label: "20Q WRITTEN" },
      { value: "3 to 4 hrs", label: "6 CODING QS" },
      { value: "4 hrs", label: "SPREADSHEET APP" },
      { value: "6 Features", label: "CYCLE + PREC." },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical on-campus Zoho report). Mentors heavily weighted time & space efficiency in both R2 (6 Qs, 3 to 4 hrs) and R3 (4-hr Spreadsheet engine — explain approach before coding). R4 HR was conducted only for selected candidates; others selected directly from R3. Individual verdict undisclosed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "zg4-ov", num: "01", label: "Overview & R1 Written (90m)", meta: "20 Qs", isActual: true },
      { id: "zg4-app", num: "02", label: "R3 Spreadsheet Engine (4 hrs)", meta: "6 Features", isActual: true },
      { id: "zg4-r2", num: "03", label: "R2 Short Coding (6 Qs, 3 to 4h)", meta: "TC / SC", isActual: true },
      { id: "zg4-src", num: "04", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "zg4-ov",
        num: "1",
        title: "Overview & Round 1 Written (90 min)",
        subtitle: "10 C output questions + 10 quantitative aptitude questions",
        isActual: true,
        badge: "ROUND 1 (90M)",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Count", "Disclosed Topics"],
            widths: [24, 14, 62],
            rows: [
              ["C Output", "10 Qs", "Operator precedence, bitwise ops, strings, pointers, structures, recursion."],
              ["Quant Apti", "10 Qs", "Trains, ages, ratio & proportion, boats & streams, partnership, speed & distance."],
              ["R4 Note", "F2F HR", "Conducted only for a few candidates; others selected directly from R3."],
            ],
          },
        ],
      },
      {
        id: "zg4-app",
        num: "2",
        title: "Round 3: Spreadsheet Application (4 hrs)",
        subtitle: "Approach approval required before coding; 6 exact features",
        isActual: true,
        badge: "APP DEV (4H)",
        blocks: [
          {
            type: "table",
            headers: ["#", "Required Spreadsheet Feature"],
            widths: [10, 90],
            rows: [
              ["1", "Print all cells in the spreadsheet."],
              ["2", "Display evaluated cell result WITHOUT operator precedence / order of evaluation."],
              ["3", "Display evaluated cell result WITH operator precedence / order of evaluation."],
              ["4", "Detect and report errors in a given cell expression."],
              ["5", "Detect circular dependencies between referenced cells."],
              ["6", "Update contents across a given range of cells if a specified condition holds."],
            ],
          },
        ],
      },
      {
        id: "zg4-r2",
        num: "3",
        title: "Round 2: 6 Coding Problems (3 to 4 hrs)",
        subtitle: "Mentors strictly evaluated time and space complexity",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 2 (6 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Matrix", text: "Boolean matrix mat[M][N]: if mat[i][j] is 1, set its adjacent cells to 0." },
              { num: "Q2", subLabel: "Arrays", text: "Replace every element with the greatest element on its right side." },
              { num: "Q3", subLabel: "Arrays", text: "Find the equilibrium index of an array." },
              { num: "Q4", subLabel: "Graph/Grid", text: "Implement the Flood Fill algorithm (paint bucket)." },
              { num: "Q5", subLabel: "Matrix", text: "Print a matrix in zig-zag fashion." },
              { num: "Q6", subLabel: "Tree", text: "Find the diameter of a Binary Tree." },
            ],
          },
        ],
      },
      {
        id: "zg4-src",
        num: "4",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/zoho-interview-experience/"],
            ],
          },
        ],
      },
    ],
  },
];
