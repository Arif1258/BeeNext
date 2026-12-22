/**
 * HCLTech Software Engineer Interview Experience 1
 * HCLTech Off-Campus Interview Experience 1
 * Verified verbatim from GeeksforGeeks.
 * Strictly NO dates, months, or years anywhere outside verbatim source URLs.
 * Strictly QUESTIONS ONLY (no answers, solutions, hints, correct options, or solution code).
 */

export const HCLTECH_SE_OFF_DOCS = [
  // 9. HCLTech Software Engineer Interview Experience 1
  {
    filename: "HCLTech_Software_Engineer_Interview_Experience_1.pdf",
    logoSub: "SOFTWARE ENG",
    headerPrefix: "HCLTECH SE",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "HCLTech Software Engineer Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  HCLTech Software Engineer Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  HCLTECH SOFTWARE ENGINEER",
    title: "HCLTech Software Engineer Interview Experience 1",
    subtitle: "Software Engineer  |  On-Campus Drive  |  NO Separate Technical Interview",
    reportTypeBadge: "VERIFIED GFG REPORT  |  2 ACTIVE ROUNDS (NO TECH)  |  40 OF 300-400 SELECTED",
    coverStats: [
      { value: "2", label: "ACTIVE ROUNDS" },
      { value: "0 min", label: "TECH INTERVIEW" },
      { value: "15 min", label: "HR INTERVIEW" },
      { value: "40 Selected", label: "OF 300-400" },
    ],
    noticeTitle: "SOURCE VERIFICATION & PROCESS INTEGRITY NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical on-campus report for CS/IT/ECE students). IMPORTANT: The candidate explicitly reported NO separate Technical Interview (Round 2: Time 0 mins); 120 of 300-400 candidates advanced directly from the Online Test to the 15-minute HR Interview, and 40 overall were selected. Individual outcome was not explicitly stated as 'I was selected'. Note: original article skipped 'Round 3' numbering and labelled HR as 'Round 4'. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "hse1-ov", num: "01", label: "Overview & Funnel Statistics", meta: "No Tech", isActual: true },
      { id: "hse1-oa", num: "02", label: "Round 1: Online Test (3 Sections)", meta: "2 Coding", isActual: true },
      { id: "hse1-hr", num: "03", label: "HR Interview (15 min) Questions", meta: "10 Qs", isActual: true },
      { id: "hse1-pr", num: "04", label: "Reconstructed Coding Specs & Drills", meta: "Specs", isActual: false },
      { id: "hse1-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "hse1-ov",
        num: "1",
        title: "Overview & Funnel Statistics",
        subtitle: "On-campus Software Engineer recruitment (CS/IT/ECE) with direct OA-to-HR flow",
        isActual: true,
        badge: "NO TECH ROUND",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Role", "HCL (HCLTech) - Software Engineer"],
              ["Hiring Mode", "On-campus recruitment (CS / IT / ECE branches)"],
              ["Cohort Funnel", "300 to 400 appeared -> 120 qualified for HR -> 40 selected"],
              ["Technical Interview", "NONE (0 mins) - OA qualifiers went directly to HR"],
              ["HR Interview", "~15 minutes (friendly, discussion-style; Service Agreement explained)"],
              ["Personal Verdict", "Not explicitly stated for the author personally (40 cohort offers)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported On-Campus Funnel (No Tech Round)",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "Eligible", sub: "300-400 Pool" },
                { title: "1. Online Test", sub: "3 Sections", accent: true },
                { title: "Tech Round", sub: "0 min (None)" },
                { title: "HR Interview", sub: "120 / ~15m", accent: true },
                { title: "Cohort", sub: "40 Selected" },
              ],
            },
          },
        ],
      },
      {
        id: "hse1-oa",
        num: "2",
        title: "Round 1: Online Test (3 Sections)",
        subtitle: "Aptitude, computer/Excel fundamentals, and two easy coding prompts",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Disclosed Content"],
            widths: [28, 72],
            rows: [
              ["Section 1", "Aptitude covering Quantitative topics (exact question count and duration not disclosed)."],
              ["Section 2", "Computer Fundamentals, basic Microsoft Excel, computer shortcuts, programming concepts, Data Structures, and DBMS."],
              ["Section 3 (Coding Q1)", "Easy Armstrong-type number checking problem (exact format/constraints not disclosed)."],
              ["Section 3 (Coding Q2)", "Easy array problem: given an array and an integer K, count how many elements are divisible by K."],
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "DIRECT OA-TO-HR PROGRESSION",
            text: "This report explicitly documents zero minutes of technical interview: shortlisted OA candidates went directly into a ~15-minute HR interview where one basic OOP question ('what is a constructor?') appeared.",
          },
        ],
      },
      {
        id: "hse1-hr",
        num: "3",
        title: "Reported HR Interview Questions (~15 min)",
        subtitle: "Discussion-style HR round (labelled Round 4 by original author)",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (10)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "H1", subLabel: "Intro", text: "Tell me about yourself (candidate introduced their project during self-introduction)." },
              { num: "H2", subLabel: "Project", text: "Briefly explain your project and describe how it is different from existing projects." },
              { num: "H3", subLabel: "Profile", text: "Questions about the hobbies mentioned on your resume." },
              { num: "H4", subLabel: "Company", text: "What do you know about our company?" },
              { num: "H5", subLabel: "Company", text: "What is the annual income (revenue) of the company, and who is the CEO?" },
              { num: "H6", subLabel: "Availability", text: "Would you be willing to work on weekends and put in extra hours on working days if needed?" },
              { num: "H7", subLabel: "Work Style", text: "How do you handle work pressure?" },
              { num: "H8", subLabel: "Mobility", text: "Are you willing to relocate to the assigned job location?" },
              { num: "H9", subLabel: "Surprise OOP", text: "What is a constructor?" },
              { num: "H10", subLabel: "Briefing", text: "HR concluded by briefing on company overview, technologies used, training period, and the Service Agreement." },
            ],
          },
        ],
      },
      {
        id: "hse1-pr",
        num: "4",
        title: "Reconstructed Coding Specs & Practice",
        subtitle: "Verified I/O specs for reported OA coding tasks + Excel drill (NO solutions)",
        forceNewCol: true,
        isActual: false,
        badge: "SPECS & PRACTICE",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Reconstructed OA Q1: Armstrong Number Check",
              tag: "RECONSTRUCTED",
              statement: "Print YES if sum of digits^D equals N (D = digit count), else NO.",
              rules: ["Input: N. Output: YES or NO."],
              constraints: ["0 <= N <= 10^9"],
              samples: [
                { label: "S1", input: "153", output: "YES" },
                { label: "S2", input: "120", output: "NO" },
              ],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "Reconstructed OA Q2: Count Divisible by K",
              tag: "RECONSTRUCTED",
              statement: "Count elements A[i] in array A of size N where A[i] mod K == 0.",
              rules: ["L1: N K. L2: N ints. Out: count."],
              constraints: ["1 <= N <= 10^5", "1 <= K <= 10^9"],
              samples: [
                { label: "S1", input: "6 3\n3 5 9 0 7 -6", output: "4" },
              ],
            },
          },
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Excel", text: "Review Excel lookup/conditional formulas and OS shortcuts." },
            ],
          },
        ],
      },
      {
        id: "hse1-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/hcl-interview-experience-for-software-engineer/"],
            ],
          },
        ],
      },
    ],
  },

  // 10. HCLTech Off-Campus Interview Experience 1
  {
    filename: "HCLTech_Off_Campus_Interview_Experience_1.pdf",
    logoSub: "OFF-CAMPUS",
    headerPrefix: "HCLTECH OFF-CAMPUS",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "HCLTech Off-Campus Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  HCLTech Off-Campus Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  HCLTECH OFF-CAMPUS",
    title: "HCLTech Off-Campus Interview Experience 1",
    subtitle: "Role Title Undisclosed  |  HackerRank 95m OA (2D Matrix + SQL)  |  MS Teams Tech",
    reportTypeBadge: "VERIFIED GFG REPORT  |  2 ROUNDS  |  ROLE & VERDICT UNDISCLOSED",
    coverStats: [
      { value: "2", label: "ROUNDS REPORTED" },
      { value: "95 min", label: "HACKERRANK OA" },
      { value: "20 Cases", label: "MATRIX CODING" },
      { value: "2yr + 1.5yr", label: "BOND / PROBATION" },
    ],
    noticeTitle: "ROLE & OUTCOME TRANSPARENCY NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical off-campus website application). The exact job title and final selection outcome were NOT disclosed in the source post, so this PDF is filed under Off-Campus without assigning an unverified role. Covers HackerRank OA (95 min: Aptitude, Verbal/Logical, 7 MCQs, 2 character-matrix coding problems, 1 SQL query) and virtual MS Teams Technical Interview. Notes a 2-year service agreement and 1.5-year probation period. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "hoc1-ov", num: "01", label: "Overview & Hiring Terms", meta: "Off-Campus", isActual: true },
      { id: "hoc1-oa", num: "02", label: "Round 1: HackerRank OA (95 min)", meta: "Matrix+SQL", isActual: true },
      { id: "hoc1-tech", num: "03", label: "Round 2: MS Teams Tech Questions", meta: "18 Qs", isActual: true },
      { id: "hoc1-pr", num: "04", label: "Coding & SQL Specs (No Solutions)", meta: "Specs", isActual: false },
      { id: "hoc1-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "hoc1-ov",
        num: "1",
        title: "Overview & Disclosed Terms",
        subtitle: "Off-campus recruitment via HCL website; exact job title undisclosed",
        isActual: true,
        badge: "OFF-CAMPUS",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Role", "HCL (HCLTech) - Exact job title NOT disclosed in source report"],
              ["Hiring Mode", "Off-campus (applied directly on HCL careers website)"],
              ["OA Platform", "HackerRank (95 minutes total; moderate difficulty)"],
              ["Shortlisting", "Email after 3 days -> document submission -> MS Teams virtual interview"],
              ["Service Terms", "2-year service agreement and 1.5-year probation period (reported)"],
              ["Final Outcome", "Not explicitly disclosed in candidate report"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported Off-Campus Selection Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "Portal Apply", sub: "HCL Website" },
                { title: "1. HackerRank", sub: "95 min OA", accent: true },
                { title: "Doc Check", sub: "After 3 Days" },
                { title: "2. Tech Round", sub: "MS Teams", accent: true },
                { title: "Terms", sub: "2y Bond/1.5y Prob" },
              ],
            },
          },
        ],
      },
      {
        id: "hoc1-oa",
        num: "2",
        title: "Round 1: HackerRank OA (95 min)",
        subtitle: "MCQs, two 2D character-matrix coding prompts (20 test cases), and 1 SQL query",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "table",
            headers: ["Component", "Disclosed Details"],
            widths: [28, 72],
            rows: [
              ["Aptitude / Verbal / LR", "General quantitative aptitude, verbal, and logical reasoning sections."],
              ["7 Technical / GK MCQs", "Covered general knowledge (language evolution pre-C, RAM), DBMS/SQL (keys, ER diagrams, conceptual schema, normalization, relational algebra, joins, DDL, TCL), and OOPs (classes, interfaces)."],
              ["Coding (2 Matrix Qs)", "Moderately tough 2D character-matrix problems with 20 test cases checking null matrix, word length > rows/cols, repeating words, 1-char words, and time/space optimization: (1) Check word exist; (2) Search in 2D grid."],
              ["SQL Query (1 Q)", "Candidate's prompt: return distinct employee IDs arranged in ascending order by employee name. Other candidates reportedly received harder join + average-salary queries."],
            ],
          },
        ],
      },
      {
        id: "hoc1-tech",
        num: "3",
        title: "Round 2: MS Teams Technical Interview",
        subtitle: "Projects, web/CSS, puzzles, C/C++/Java comparisons, DSA, sorting & trees",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (18)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Intro & Proj", text: "Introduce yourself and explain the functionality of your projects." },
              { num: "T2", subLabel: "Web / jQuery", text: "Project follow-up: explain the jQuery extension file used in your project." },
              { num: "T3", subLabel: "Algorithm", text: "Explain the algorithm used for pivoting tables." },
              { num: "T4", subLabel: "CSS", text: "Explain CSS positioning and alignment techniques." },
              { num: "T5", subLabel: "Puzzles", text: "Analytical puzzles to evaluate problem-solving and how you would translate a puzzle approach into code (exact puzzles undisclosed)." },
              { num: "T6", subLabel: "OOPs C/C++", text: "In which language(s) can you overload functions - C, C++, or both?" },
              { num: "T7", subLabel: "C++", text: "What is the scope resolution operator (::) in C++?" },
              { num: "T8", subLabel: "C++", text: "How are friend functions and virtual functions different in C++?" },
              { num: "T9", subLabel: "C Memory", text: "Explain the difference between malloc and calloc in C." },
              { num: "T10", subLabel: "C I/O", text: "What are the return types of scanf and printf in C?" },
              { num: "T11", subLabel: "C++ / OOP", text: "Differentiate between struct and class." },
              { num: "T12", subLabel: "Java", text: "Why is Java platform-independent?" },
              { num: "T13", subLabel: "Java", text: "Explain the Java String Pool." },
              { num: "T14", subLabel: "Java OOP", text: "Explain multiple inheritance and how Java handles it." },
              { num: "T15", subLabel: "DSA", text: "Reverse a linked list." },
              { num: "T16", subLabel: "DSA", text: "Given a string, find its first non-repeating character." },
              { num: "T17", subLabel: "DSA", text: "Find the largest sum contiguous subarray." },
              { num: "T18", subLabel: "Complexity", text: "Analyze worst-case and average-case time complexities of sorting algorithms, and explain the types of tree traversals." },
            ],
          },
        ],
      },
      {
        id: "hoc1-pr",
        num: "4",
        title: "Reconstructed Coding & SQL Specs",
        subtitle: "Verified I/O specs for OA matrix & SQL tasks (NO solutions)",
        forceNewCol: true,
        isActual: false,
        badge: "SPECS (3)",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Reconstructed OA Q1: Check If Word Exists in 2D Grid",
              tag: "RECONSTRUCTED",
              statement: "Given an R x C character matrix and a target word W, print YES if W can be formed by sequentially adjacent cells (up, down, left, right) without reusing any cell; else print NO.",
              rules: ["Handle empty/null matrix, 1-char words, and |W| > R * C.", "Output: YES or NO."],
              constraints: ["0 <= R, C <= 50", "1 <= |W| <= 20"],
              samples: [
                { label: "Sample 1", input: "3 4\nABCE\nSFCS\nADEE\nABCCED", output: "YES" },
                { label: "Sample 2", input: "3 4\nABCE\nSFCS\nADEE\nABCB", output: "NO" },
              ],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "Reconstructed OA Q2: Search Word in 2D Grid (8 Directions)",
              tag: "RECONSTRUCTED",
              statement: "Given an R x C grid and word W, list all starting (row, col) positions (0-indexed) where W matches in any straight line among the 8 directions, or print -1 if absent.",
              rules: ["Match strictly along one fixed direction per start cell.", "Handle |W| > max(R, C) cleanly."],
              constraints: ["1 <= R, C <= 100", "1 <= |W| <= 50"],
              samples: [
                { label: "Sample 1", input: "3 3\nHCL\nABT\nXYZ\nHCL", output: "(0,0)" },
              ],
            },
          },
          {
            type: "sqlSpec",
            spec: {
              title: "Reconstructed OA SQL: Distinct Employee IDs Ordered by Name",
              tag: "RECONSTRUCTED SQL",
              context: "Matches reported SQL task (exact table/column names undisclosed; write query independently).",
              tables: [
                {
                  headers: ["emp_id", "emp_name", "dept_id"],
                  widths: [28, 44, 28],
                  rows: [
                    ["104", "Zara", "2"],
                    ["101", "Aarav", "1"],
                    ["101", "Aarav", "3"],
                    ["109", "Meera", "1"],
                  ],
                },
              ],
              requirements: [
                "Return distinct employee IDs arranged in ascending alphabetical order of employee name (resolve whether name must appear in ordering output per SQL dialect).",
                "Variant drill: extend with department join to compute average salary per department.",
              ],
              expectedCols: "emp_id",
            },
          },
        ],
      },
      {
        id: "hoc1-src",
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
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Role / Mode", "Exact Role Undisclosed - Off-Campus (Website Application)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/hcl-interview-experience-off-campus/"],
            ],
          },
        ],
      },
    ],
  },
];
