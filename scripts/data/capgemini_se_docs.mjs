/**
 * Capgemini Software Engineer Interview Experiences 1 to 5
 * Verified verbatim from GeeksforGeeks.
 * Strictly NO dates, months, or years anywhere outside verbatim source URLs.
 * Strictly QUESTIONS ONLY (no answers, solutions, hints, correct options, or solution code).
 */

export const CAPGEMINI_SE_DOCS = [
  // =========================================================================
  // 1. Capgemini Software Engineer Interview Experience 1
  // =========================================================================
  {
    filename: "Capgemini_Software_Engineer_Interview_Experience_1.pdf",
    logoSub: "SOFTWARE ENGINEER",
    headerPrefix: "CAPGEMINI SE",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "Capgemini Software Engineer Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Capgemini Software Engineer Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CAPGEMINI SOFTWARE ENGINEER",
    title: "Capgemini Software Engineer Interview Experience 1",
    subtitle: "Software Engineer / Senior SE / Lead SE  |  AON Platform  |  On-Campus",
    reportTypeBadge: "VERIFIED GFG REPORT  |  PYTHON, SQL & SHELL  |  SELECTED",
    coverStats: [
      { value: "30+45", label: "ENG + TECH MCQS" },
      { value: "4 of 24", label: "WEIGHTED GAMES" },
      { value: "30 min", label: "TECH INTERVIEW" },
      { value: "10 to 15m", label: "HR ROUND" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks. Preserves the candidate's on-campus Software Engineer selection via Superset + AON platform: 30 English + 45 Technical MCQs (Python, SQL, Shell Scripting, pseudocode), 4 of 24 weighted-point Games, optional Coding + Spoken English (5.75 / 7.5 LPA), 30-min online Tech Interview, and 10 to 15 min HR round. Candidate was SELECTED. Exact OA prompts were undisclosed; Section 5 practice items are separately labeled. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "cs1-ov", num: "01", label: "Overview & Role Progression", meta: "Selected", isActual: true },
      { id: "cs1-oa", num: "02", label: "Round 1: AON Online Test Sections", meta: "Reported", isActual: true },
      { id: "cs1-tech", num: "03", label: "Round 2a: Tech Interview Qs (30m)", meta: "8 Qs", isActual: true },
      { id: "cs1-hr", num: "04", label: "Round 2b: HR Interview Qs (10 to 15m)", meta: "6 Qs", isActual: true },
      { id: "cs1-pr", num: "05", label: "Practice: Shell, SQL & Coding Specs", meta: "Practice", isActual: false },
      { id: "cs1-src", num: "06", label: "Checklist & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "cs1-ov",
        num: "1",
        title: "Overview & Compensation Bands",
        subtitle: "On-campus Software Engineer drive using Superset registration and AON testing",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Roles Offered", "Capgemini - Software Engineer, Senior Software Engineer, Lead Software Engineer"],
              ["Hiring Mode & Portals", "On-campus | Superset registration -> AON online assessment credentials"],
              ["Higher Package Bands", "5.75 LPA or 7.5 LPA unlocked via optional Section 3 (Coding + Spoken English)"],
              ["Tech / HR Timing", "30 min online Tech Interview; 10 to 15 min online HR Interview (2 days later)"],
              ["Preferred Stack", "Python, SQL, and Shell Scripting"],
              ["Final Outcome", "Selected - Software Engineer offer extended"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported AON + Two-Interview Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1a. 75 MCQs", sub: "30 Eng + 45 Tech" },
                { title: "1b. Games", sub: "4 of 24 Weighted" },
                { title: "1c. Optional", sub: "Code + Spoken", accent: true },
                { title: "2a. Tech Intv", sub: "30 min Online" },
                { title: "2b. HR Intv", sub: "10 to 15m -> Offer", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "cs1-oa",
        num: "2",
        title: "Round 1: AON Online Assessment Breakdown",
        subtitle: "Sections 1 and 2 eliminated candidates; Section 3 decided enhanced CTC only",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Count & Rule", "Disclosed Topics"],
            widths: [22, 24, 54],
            rows: [
              [
                "S1. English + Tech MCQs",
                "30 Eng + 45 Tech (Elim)",
                "English: synonyms, antonyms, voice changes, speech, comprehension. Technical: Python, SQL, Shell Scripting, output-tracing pseudocode.",
              ],
              [
                "S2. Game-Based Aptitude",
                "4 of 24 Games (Elim)",
                "Non-binary scoring reported: certain games assign different point values across choices rather than one strictly right answer.",
              ],
              [
                "S3. Coding + Spoken Eng",
                "Optional (Non-Elim)",
                "For high-performing S1+S2 scorers seeking 5.75 or 7.5 LPA interviews. Not completing this section did not eliminate candidates from base SE.",
              ],
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "ASSESSMENT NOTE",
            text: "Exact text of the 30 English MCQs, 45 Python/SQL/Shell MCQs, and Section 3 coding problems was not disclosed. Section 5 provides separately labeled practice aligned to Python, SQL, Factorial, and Leap Year.",
          },
        ],
      },
      {
        id: "cs1-tech",
        num: "3",
        title: "Round 2a: Reported Technical Interview Questions",
        subtitle: "30-minute online round focused on Python, OOP, and SQL fundamentals",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (8)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Introduce yourself briefly." },
              { num: "Q2", subLabel: "Projects", text: "Discuss your projects in detail." },
              { num: "Q3", subLabel: "Stack Choice", text: "Which programming language do you prefer among Python, SQL, and Shell Scripting? (Candidate selected Python.)" },
              { num: "Q4", subLabel: "Python", text: "Distinguish between a List and a Tuple in Python." },
              { num: "Q5", subLabel: "Python", text: "Explain Decorators and Generators in Python." },
              { num: "Q6", subLabel: "OOP", text: "Define Encapsulation." },
              { num: "Q7", subLabel: "Logic Trace", text: "Explain the logic behind two code snippets: Factorial calculation and Leap Year check." },
              { num: "Q8", subLabel: "SQL", text: "Answer SQL questions on Primary Key, fetching unique values from a database, and syntax for deleting values from a table." },
            ],
          },
        ],
      },
      {
        id: "cs1-hr",
        num: "4",
        title: "Round 2b: Reported HR Interview Questions",
        subtitle: "Conducted 2 days later online (10 to 15 minutes)",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL HR (6)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "H1", subLabel: "Opening", text: "Introduce yourself." },
              { num: "H2", subLabel: "Location", text: "What is your current city, and what are your location preferences?" },
              { num: "H3", subLabel: "Resume Hobby", text: "Discuss the foreign language hobby listed on your resume: which language are you proficient in and what is your practice regimen?" },
              { num: "H4", subLabel: "Career", text: "What are your future plans?" },
              { num: "H5", subLabel: "Background", text: "Do you have any family members in the IT sector, and if so, which companies?" },
              { num: "H6", subLabel: "Skills", text: "Discuss your technical skills and preferred technologies to work with." },
            ],
          },
        ],
      },
      {
        id: "cs1-pr",
        num: "5",
        title: "Additional Practice: Coding Specs, Shell & SQL",
        subtitle: "Separately labeled practice items (NO answers, hints, or solution code)",
        forceNewPage: true,
        isActual: false,
        badge: "PRACTICE",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "P1. Leap Year & Factorial Check (Q7 Spec)",
              tag: "PRACTICE - Q7 SPEC",
              statement: "Reconstructed specification for reported Q7. Read an integer N: output 'Leap' or 'Not Leap' for Gregorian leap-year rules (divisible by 400, or divisible by 4 and not 100); separately compute N! for small non-negative N.",
              rules: [
                "Input: Single integer N (test Case A: leap check; Case B: factorial).",
                "Output: Boolean status or exact factorial integer.",
              ],
              constraints: ["0 <= N <= 20 for factorial"],
              samples: [
                { label: "Sample 1 (Leap)", input: "2400", output: "Leap" },
                { label: "Sample 2 (Factorial)", input: "5", output: "120" },
              ],
            },
          },
          {
            type: "pseudocodeSpec",
            spec: {
              title: "P2. Python Tuple Immutability Trace",
              tag: "PRACTICE MCQ",
              prompt: "Consider a Python tuple containing a nested list: t = (1, [2, 3]). What happens when attempting t[1].append(4)? (practice item, not verbatim)",
              options: [
                "A) Raises TypeError because tuples are completely immutable",
                "B) Succeeds and updates the nested list inside t to [2, 3, 4]",
                "C) Silently ignores the append operation",
                "D) Creates a brand new tuple and leaves t unchanged",
              ],
            },
          },
        ],
      },
      {
        id: "cs1-src",
        num: "6",
        title: "Additional Practice Qs & Verified Source Link",
        subtitle: "Shell, SQL, and Python revision record",
        forceNewCol: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P3", subLabel: "Shell", text: "Contrast chmod numeric permissions (e.g., 755 vs 644) and explain how pipelines chain stdout to stdin." },
              { num: "P4", subLabel: "SQL", text: "Compare DELETE, TRUNCATE, and DROP by transaction rollback, WHERE filtering, and schema retention." },
              { num: "P5", subLabel: "Python", text: "Explain how a generator function saves memory compared to returning a list when streaming multi-gigabyte log files." },
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/capgemini-interview-experience-for-software-engineer/"],
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. Capgemini Software Engineer Interview Experience 2
  // =========================================================================
  {
    filename: "Capgemini_Software_Engineer_Interview_Experience_2.pdf",
    logoSub: "SOFTWARE ENGINEER",
    headerPrefix: "CAPGEMINI SE",
    headerShort: "EXPERIENCE 2",
    pdfSubject: "Capgemini Software Engineer Interview Experience 2 - Questions Only",
    footerBottom: "BEENEXT  |  Capgemini Software Engineer Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CAPGEMINI SOFTWARE ENGINEER",
    title: "Capgemini Software Engineer Interview Experience 2",
    subtitle: "Software Engineer Campus Drive  |  Coding, SQL & Web Basics",
    reportTypeBadge: "VERIFIED GFG REPORT  |  ARMSTRONG + SQL + HTML/CSS",
    coverStats: [
      { value: "3 + 1", label: "OA + INTERVIEW" },
      { value: "C Coding", label: "ARMSTRONG TASK" },
      { value: "DDL/DML", label: "SQL COMMANDS" },
      { value: "HTML/CSS", label: "WEB BASICS" },
    ],
    noticeTitle: "SOURCE VERIFICATION & ANTI-SOLUTION NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks (original slug spells 'capegemini'). Preserves the candidate's campus Software Engineer rounds: Aptitude, Technical OA, Gamified round, and Interview covering Armstrong Number coding, SQL DDL/DML/DQL commands, and HTML/CSS styling fundamentals. Note: source article included solution code/SQL snippets; ALL solution code and SQL answers are deliberately REMOVED here and converted into QUESTIONS/SPECS ONLY.",
    tocEntries: [
      { id: "cs2-ov", num: "01", label: "Overview & OA Rounds Summary", meta: "Reported", isActual: true },
      { id: "cs2-intv", num: "02", label: "Reported Interview Questions", meta: "5 Qs", isActual: true },
      { id: "cs2-spec", num: "03", label: "Reconstructed Specs (No Solutions)", meta: "Practice", isActual: false },
      { id: "cs2-pr", num: "04", label: "Additional Practice: C, SQL & Web", meta: "Practice", isActual: false },
      { id: "cs2-src", num: "05", label: "Checklist & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "cs2-ov",
        num: "1",
        title: "Overview & Assessment Rounds",
        subtitle: "Final-year campus Software Engineer recruitment process",
        isActual: true,
        badge: "VERIFIED REPORT",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Disclosed Focus & Format"],
            widths: [30, 70],
            rows: [
              ["Role / Hiring Mode", "Capgemini - Software Engineer (on-campus placement drive)"],
              ["OA 1: Aptitude Round", "Logical reasoning, quantitative aptitude, and verbal ability; mixed simple-to-tricky questions requiring tight pacing."],
              ["OA 2: Technical Assessment", "Mix of coding problems and MCQs covering data structures, algorithms, and core programming concepts."],
              ["OA 3: Gamified Round", "Interactive cognitive games assessing problem-solving, memory, and adaptability."],
              ["Final Interview", "Coding challenge, SQL command taxonomy & query task, plus HTML & CSS fundamentals."],
              ["Final Outcome", "Not explicitly stated in the original report"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported Campus SE Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. Aptitude", sub: "LR + QA + VA" },
                { title: "2. Technical", sub: "Code + MCQs" },
                { title: "3. Gamified", sub: "Cognitive", accent: true },
                { title: "4. Interview", sub: "Code/SQL/Web", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "cs2-intv",
        num: "2",
        title: "Reported Technical Interview Questions",
        subtitle: "Exact topics questioned (solution code and SQL queries omitted by design)",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (5)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Coding Challenge", text: "Write a program to check whether a given integer is an Armstrong number.", followUps: ["Explain the loop condition and modular arithmetic digit extraction used."] },
              { num: "Q2", subLabel: "SQL Taxonomy", text: "Explain the differences and example commands across DDL (Data Definition Language), DML (Data Manipulation Language), and DQL (Data Query Language)." },
              { num: "Q3", subLabel: "SQL Task", text: "Write a basic SQL query requirement to retrieve every column and record from a specified relational table (query text omitted)." },
              { num: "Q4", subLabel: "HTML Basics", text: "Explain the document structure of an HTML page and the purpose of core structural tags (html, head, body, div)." },
              { num: "Q5", subLabel: "CSS Basics", text: "Define inline, internal, and external CSS styles, and demonstrate how CSS properties control background color, borders, padding, and margin." },
            ],
          },
        ],
      },
      {
        id: "cs2-spec",
        num: "3",
        title: "Problem Specs: Armstrong, SQL & Web Card",
        subtitle: "Questions-only specifications (zero solution code or queries)",
        forceNewPage: true,
        isActual: false,
        badge: "SPECS ONLY",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Reported Q1 Spec: Armstrong Number Check",
              tag: "INTERVIEW TASK",
              statement: "Given a non-negative integer N, determine whether N equals the sum of its digits each raised to the power of the total number of digits (for 3-digit numbers, sum of cubes). Print 'Armstrong' or 'Not Armstrong'.",
              rules: [
                "Input: Single integer N.",
                "Output: 'Armstrong' or 'Not Armstrong'.",
              ],
              constraints: ["0 <= N <= 10^9"],
              samples: [
                { label: "Sample 1", input: "153", output: "Armstrong" },
                { label: "Sample 2", input: "123", output: "Not Armstrong" },
              ],
            },
          },
          {
            type: "frontendSpec",
            spec: {
              title: "P1. Styled Profile Box (Q4/Q5 Practice)",
              tag: "PRACTICE - HTML/CSS",
              description: "Build a clean minimal HTML5 page containing a styled container card using external or internal CSS (do not copy solution snippets).",
              requirements: [
                "Use semantic document structure with html, head, body, and a main div card.",
                "Apply border, padding, margin, and subtle background styling cleanly via CSS box-model rules.",
              ],
              acceptance: [
                "Explain CSS specificity precedence across inline, internal, and external stylesheets.",
              ],
            },
          },
        ],
      },
      {
        id: "cs2-pr",
        num: "4",
        title: "Additional Practice: C, SQL & Box Model",
        subtitle: "Unique practice questions aligned to SE 2 (NO answers or hints)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE (5 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P2", subLabel: "C Basics", text: "Explain what happens to a 3-digit Armstrong check if generalized to 4-digit numbers such as 9474 without hardcoding cubes." },
              { num: "P3", subLabel: "SQL", text: "Classify GRANT, REVOKE, COMMIT, and ROLLBACK across DCL and TCL and contrast them with DDL/DML." },
              { num: "P4", subLabel: "CSS", text: "Contrast box-sizing: content-box against box-sizing: border-box when computing the rendered width of a div with padding and border." },
              { num: "P5", subLabel: "HTML", text: "Contrast block-level tags (div, section) with inline tags (span, strong) for layout flow and margin behavior." },
              { num: "P6", subLabel: "SQL Perf", text: "Why should production SQL queries avoid fetching every column unconditionally on wide high-traffic tables?" },
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200; original slug spells 'capegemini')"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/capegemini-interview-experience-software-engineer/"],
            ],
          },
        ],
      },
      {
        id: "cs2-src",
        num: "5",
        title: "Revision Checklist",
        subtitle: "Quick check before attending SE interviews",
        isActual: false,
        badge: "CHECKLIST",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Drill digit-extraction loops (Armstrong, palindrome, reverse integer) and modular arithmetic.",
              "Memorize exact DDL, DML, DQL, DCL, and TCL boundaries plus HTML/CSS box-model behavior.",
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. Capgemini Software Engineer Interview Experience 3
  // =========================================================================
  {
    filename: "Capgemini_Software_Engineer_Interview_Experience_3.pdf",
    logoSub: "SOFTWARE ENGINEER",
    headerPrefix: "CAPGEMINI SE",
    headerShort: "EXPERIENCE 3",
    pdfSubject: "Capgemini Software Engineer Interview Experience 3 - Questions Only",
    footerBottom: "BEENEXT  |  Capgemini Software Engineer Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CAPGEMINI SOFTWARE ENGINEER",
    title: "Capgemini Software Engineer Interview Experience 3",
    subtitle: "Software Engineer  |  Capgemini India  |  On-Campus PPT Drive",
    reportTypeBadge: "VERIFIED GFG REPORT  |  6 STAGES  |  SELECTED",
    coverStats: [
      { value: "6", label: "STAGES REPORTED" },
      { value: "20Q / 20m", label: "TECH MCQS" },
      { value: "200w+", label: "ESSAY MIN" },
      { value: "3 Bands", label: "4.5 / 5.5 / 7.5" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks (authored by a currently employed Capgemini India Software Engineer). Preserves the 6-stage campus process: 20Q/20m Tech MCQs & Pseudocode, 200+ word Essay, Gamified Aptitude (gating the coding round), 2 easy-medium Coding questions, English Verbal round, and resume-focused Interview. Compensation bands: 4.5, 5.5, and 7.5 LPA. Candidate was SELECTED. Specific interview prompts were undisclosed; Section 3 practice items are separately labeled. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "cs3-ov", num: "01", label: "Overview & Package Bands", meta: "Selected", isActual: true },
      { id: "cs3-oa", num: "02", label: "6-Stage Process & Gate Rules", meta: "Reported", isActual: true },
      { id: "cs3-pr", num: "03", label: "Practice: Pseudocode, Code & Verbal", meta: "Practice", isActual: false },
      { id: "cs3-src", num: "04", label: "Checklist & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "cs3-ov",
        num: "1",
        title: "Overview & Package Structure",
        subtitle: "On-campus hiring initiated with Capgemini India Pre-Placement Talk (PPT)",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Role", "Capgemini India Pvt. Ltd. - Software Engineer"],
              ["Hiring Mode", "On-campus recruitment following Pre-Placement Talk (PPT)"],
              ["Package Bands", "4.5 LPA | 5.5 LPA | 7.5 LPA"],
              ["Key Gate Rule", "Gamified Aptitude score determines eligibility for the Coding round; lower scores stay at base package"],
              ["Pattern Note", "Author highlighted that Capgemini frequently varies exam section ordering across drives"],
              ["Final Outcome", "Selected (author currently employed as Software Engineer at Capgemini)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 6-Stage Campus Sequence",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. Tech MCQ", sub: "20Q | 20 min" },
                { title: "2. Essay", sub: "Min 200 words" },
                { title: "3. Gamified", sub: "Coding Gate", accent: true },
                { title: "4. Coding", sub: "2 Easy-Med Qs" },
                { title: "5 & 6. Verbal+Intv", sub: "Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "cs3-oa",
        num: "2",
        title: "Reported Stage-by-Stage Breakdown",
        subtitle: "Exact timings, essay topics, and gate mechanics disclosed",
        forceNewCol: true,
        isActual: true,
        badge: "STAGES 1 TO 6",
        blocks: [
          {
            type: "table",
            headers: ["Stage", "Pattern & Length", "Reported Details"],
            widths: [24, 24, 52],
            rows: [
              ["1. Technical MCQs", "20 Qs | 20 min", "Core CS topics and pseudocode output tracing (1 minute per question)."],
              ["2. Essay Writing", "Min 200 words", "Topics centered on current issues such as AI and the environment; accuracy in grammar emphasized."],
              ["3. Gamified Aptitude", "Cognitive Gate", "High score unlocks Coding round; otherwise candidate remains capped at base package."],
              ["4. Coding Round", "2 Problems | Easy-Med", "Standard DSA/programming problems rewarding consistent coding practice."],
              ["5. English Verbal", "Listed Stage", "English verbal evaluation prior to/alongside final interview scheduling."],
              ["6. Interview", "Resume-Based", "Centered on resume contents, projects, and personal presentation quality."],
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "UNDISCLOSED INTERVIEW PROMPTS",
            text: "The author did not disclose verbatim coding problem statements, essay wording, or specific interviewer questions. Section 3 practice items are separately labeled and NOT claimed as verbatim prompts.",
          },
        ],
      },
      {
        id: "cs3-pr",
        num: "3",
        title: "Additional Practice: Pseudocode, Array Code & Essay",
        subtitle: "Separately labeled practice items aligned to Stages 1 to 4 (NO answers/hints)",
        forceNewPage: true,
        isActual: false,
        badge: "PRACTICE",
        blocks: [
          {
            type: "pseudocodeSpec",
            spec: {
              title: "P1. Bitwise Shift & Mask Pseudocode",
              tag: "PRACTICE PSEUDOCODE",
              prompt: "Determine the printed output (practice item aligned to 20Q/20m speed round, not verbatim).",
              code: "Integer x = 12, y = 5\nInteger z = (x >> 1) | (y << 1)\nIf (z & 2) > 0:\n    z = z - 3\nPrint z",
              options: ["A) 11", "B) 14", "C) 13", "D) 10"],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "P2. Equilibrium Index in Array",
              tag: "PRACTICE - EASY/MED",
              statement: "Aligned to the easy-medium 2-question Coding round. Given an array A of N integers, find the smallest 0-based index i where sum(A[0..i-1]) equals sum(A[i+1..N-1]); print -1 if none exists.",
              rules: [
                "Input Line 1: Integer N.",
                "Input Line 2: N space-separated integers.",
                "Output: Single integer index or -1.",
              ],
              constraints: ["1 <= N <= 10^5", "-10^4 <= A[i] <= 10^4"],
              samples: [
                { label: "Sample 1", input: "6\n1 7 3 6 5 6", output: "3" },
                { label: "Sample 2", input: "3\n1 2 3", output: "-1" },
              ],
            },
          },
        ],
      },
      {
        id: "cs3-src",
        num: "4",
        title: "Practice Questions, Checklist & Source Link",
        subtitle: "Verified GFG Connect Software Engineer record",
        forceNewCol: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P3", subLabel: "Essay Drill", text: "Draft a 210-word structured essay on balancing rapid AI adoption with environmental energy footprints (zero grammar mistakes)." },
              { num: "P4", subLabel: "Resume Defense", text: "For your strongest project, explain one architectural trade-off you would redesign if traffic grew 100x." },
              { num: "P5", subLabel: "Core CS", text: "Compare process scheduling algorithms (FCFS, SJF, Round Robin) by average waiting time and starvation risk." },
            ],
          },
          {
            type: "bullets",
            accent: true,
            items: [
              "Do not underestimate Gamified Aptitude — treat it as the direct unlock key for higher CTC bands.",
              "Keep pseudocode pace near 60 seconds per question during the 20Q/20m sprint.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/capgemini-interview-experience-2025-batch/"],
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. Capgemini Software Engineer Interview Experience 4
  // =========================================================================
  {
    filename: "Capgemini_Software_Engineer_Interview_Experience_4.pdf",
    logoSub: "SOFTWARE ENGINEER",
    headerPrefix: "CAPGEMINI SE",
    headerShort: "EXPERIENCE 4",
    pdfSubject: "Capgemini Software Engineer Interview Experience 4 - Questions Only",
    footerBottom: "BEENEXT  |  Capgemini Software Engineer Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CAPGEMINI SOFTWARE ENGINEER",
    title: "Capgemini Software Engineer Interview Experience 4",
    subtitle: "Software Engineer  |  Bangalore  |  Career Portal Off-Campus",
    reportTypeBadge: "VERIFIED GFG REPORT  |  3 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "3", label: "ROUNDS REPORTED" },
      { value: "Portal", label: "OFF-CAMPUS" },
      { value: "2 Coding", label: "JAVA LIVE CODING" },
      { value: "Selected", label: "BANGALORE" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks. Preserves the off-campus Software Engineer (Bangalore) hiring experience via Capgemini's career portal: 1-week resume shortlist, timed Online Aptitude Test (Quant, Logical, Verbal), video Technical Interview (CS fundamentals + Java sorting & DS live coding), and next-day HR Interview. Candidate was SELECTED. Exact problem statements were undisclosed; Section 4 practice items are separately labeled. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "cs4-ov", num: "01", label: "Application & Round 1 Aptitude", meta: "Selected", isActual: true },
      { id: "cs4-tech", num: "02", label: "Round 2: Video Tech Interview Qs", meta: "7 Qs", isActual: true },
      { id: "cs4-hr", num: "03", label: "Round 3: Next-Day HR Interview Qs", meta: "4 Qs", isActual: true },
      { id: "cs4-pr", num: "04", label: "Practice: Sorting, DS & Behavioral", meta: "Practice", isActual: false },
      { id: "cs4-src", num: "05", label: "Checklist & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "cs4-ov",
        num: "1",
        title: "Overview & Round 1 Online Aptitude",
        subtitle: "Direct career portal application for Software Engineer, Bangalore",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Role", "Capgemini - Software Engineer (Bangalore)"],
              ["Application Channel", "Capgemini career portal with updated resume and cover letter"],
              ["Initial Response", "Online aptitude invite received within 1 week"],
              ["Round 1 Sections", "Timed Quantitative Aptitude (reported hardest), Logical Reasoning, and Verbal Ability; easy-to-moderate difficulty"],
              ["Round 2 Mode", "Professional video-call technical interview (Java chosen for coding)"],
              ["Final Outcome", "Selected (offer confirmation call received a few days after HR)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported Off-Campus Bangalore Pipeline",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "Portal Apply", sub: "1 Week Invite" },
                { title: "1. Aptitude", sub: "QA / LR / VA" },
                { title: "2. Video Tech", sub: "CS + 2 Coding", accent: true },
                { title: "3. HR Next Day", sub: "Culture Fit" },
                { title: "Verdict", sub: "Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "cs4-tech",
        num: "2",
        title: "Round 2: Reported Technical Interview Questions",
        subtitle: "Fundamental CS probing plus live Java problem-solving",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL TECH (7)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Resume", text: "Walk through your academic background and resume highlights." },
              { num: "Q2", subLabel: "DSA", text: "Answer conceptual questions on Data Structures and Algorithms." },
              { num: "Q3", subLabel: "OOPs", text: "Explain core Object-Oriented Programming concepts." },
              { num: "Q4", subLabel: "DBMS", text: "Answer fundamental Database Management Systems questions." },
              { num: "Q5", subLabel: "Project", text: "Explain your final-year project architecture and implementation details." },
              { num: "Q6", subLabel: "Coding 1", text: "Implement a sorting algorithm live (candidate used Java; exact algorithm name undisclosed)." },
              { num: "Q7", subLabel: "Coding 2", text: "Solve a data-structures-based coding problem live while explaining your thought process clearly." },
            ],
          },
        ],
      },
      {
        id: "cs4-hr",
        num: "3",
        title: "Round 3: Reported HR Interview Questions",
        subtitle: "Scheduled the following day; relaxed culture-fit discussion",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL HR (4)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "H1", subLabel: "Career Goals", text: "What are your long-term career goals?" },
              { num: "H2", subLabel: "Motivation", text: "Why do you want to join Capgemini?" },
              { num: "H3", subLabel: "Self-Check", text: "What are your strengths and weaknesses?" },
              { num: "H4", subLabel: "Work Ethic", text: "How do you handle workplace stress and tight deadlines?" },
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "CANDIDATE FEEDBACK",
            text: "HR also walked through work environment, employee benefits, and growth opportunities. Articulating thought process aloud during coding and showing honest enthusiasm in HR stood out.",
          },
        ],
      },
      {
        id: "cs4-pr",
        num: "4",
        title: "Additional Practice: Merge Sort & Valid Parentheses",
        subtitle: "Separately labeled Java/DSA practice for Q6/Q7 (NO answers or code)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "P1. Sort Array Using Merge Sort (Q6 Practice)",
              tag: "PRACTICE - SORTING",
              statement: "Given N integers, sort them in non-decreasing order using a divide-and-conquer sorting algorithm (e.g., Merge Sort) and state worst-case time and auxiliary space complexity verbally.",
              rules: [
                "Input Line 1: Integer N.",
                "Input Line 2: N space-separated integers.",
                "Output: N sorted space-separated integers.",
              ],
              constraints: ["1 <= N <= 10^5", "-10^9 <= A[i] <= 10^9"],
              samples: [
                { label: "Sample 1", input: "6\n38 27 43 3 9 82", output: "3 9 27 38 43 82" },
                { label: "Sample 2", input: "4\n-5 0 -1 4", output: "-5 -1 0 4" },
              ],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "P2. Balanced Brackets Check (Q7 Practice)",
              tag: "PRACTICE - DS",
              statement: "Given a string containing only '(', ')', '{', '}', '[', and ']', determine whether every opening bracket is closed by the matching type in proper LIFO order.",
              rules: [
                "Input: Single string S.",
                "Output: 'Valid' or 'Invalid'.",
              ],
              constraints: ["1 <= |S| <= 10^5"],
              samples: [
                { label: "Sample 1", input: "{[()]}", output: "Valid" },
                { label: "Sample 2", input: "([)]", output: "Invalid" },
              ],
            },
          },
        ],
      },
      {
        id: "cs4-src",
        num: "5",
        title: "Additional Practice Qs & Verified Source Link",
        subtitle: "Off-campus Bangalore verification record",
        fillCol0: true,
        forceNewPage: false,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P3", subLabel: "Sorting", text: "Compare Merge Sort, Quick Sort, and Heap Sort across stability, in-place memory, and worst-case guarantees." },
              { num: "P4", subLabel: "DBMS", text: "Contrast ACID transaction properties using a concurrent fund-transfer failure scenario." },
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/capgemini-interview-experience-as-a-software-engineer/"],
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 5. Capgemini Software Engineer Interview Experience 5
  // =========================================================================
  {
    filename: "Capgemini_Software_Engineer_Interview_Experience_5.pdf",
    logoSub: "CAMPUS TRACK",
    headerPrefix: "CAPGEMINI SE",
    headerShort: "EXPERIENCE 5",
    pdfSubject: "Capgemini Software Engineer Interview Experience 5 - Questions Only",
    footerBottom: "BEENEXT  |  Capgemini Software Engineer Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CAPGEMINI SOFTWARE ENGINEER",
    title: "Capgemini Software Engineer Interview Experience 5",
    subtitle: "Campus Mass-Recruitment Track  |  Java Trick Qs & Situational Prompts",
    reportTypeBadge: "VERIFIED GFG REPORT  |  4 ROUNDS  |  ZERO HR REJECTIONS",
    coverStats: [
      { value: "4", label: "ROUNDS REPORTED" },
      { value: "30 min", label: "APT + ESSAY" },
      { value: "20 min", label: "2-SEC TECH OA" },
      { value: "90+", label: "R1 SHORTLIST" },
    ],
    noticeTitle: "SOURCE VERIFICATION & ROLE NUANCE NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks. The original campus placement article does not print an explicit role title string; it documents Capgemini's standard mass-recruitment Software Engineer/Analyst track (4 rounds: 30m Aptitude/DI/Essay, 20m 2-section Pseudocode OA, Java-focused Technical Interview with trick & rhetorical Qs, and HR round with zero rejections). Exact OA snippets were undisclosed; Section 4 practice items are separately labeled. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "cs5-ov", num: "01", label: "Overview & Rounds 1 to 2 Timing", meta: "Reported", isActual: true },
      { id: "cs5-tech", num: "02", label: "Round 3: Java Trick & Rhetorical Qs", meta: "11 Qs", isActual: true },
      { id: "cs5-hr", num: "03", label: "Round 4: HR Questions (3 Qs)", meta: "Actual", isActual: true },
      { id: "cs5-pr", num: "04", label: "Practice: Pseudocode & Prime Range", meta: "Practice", isActual: false },
      { id: "cs5-src", num: "05", label: "Checklist & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "cs5-ov",
        num: "1",
        title: "Overview & Rounds 1 to 2 Breakdown",
        subtitle: "On-campus placement drive with sectional cutoffs across every test part",
        isActual: true,
        badge: "ROUNDS 1 TO 2",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Timing & Funnel", "Disclosed Content & Rules"],
            widths: [22, 24, 54],
            rows: [
              [
                "R1. Aptitude + Essay",
                "30 min | 90+ Shortlisted (in 30m)",
                "Simple Aptitude, Data Interpretation, Reasoning, and Verbal (high cutoffs). Essay Writing checked grammar/vocab, penalized backspace count, and required spaces after ',' and '.'.",
              ],
              [
                "R2. Technical OA",
                "20 min | 2 Sections | 2d Result",
                "Two subsections: (a) predict output of a program; (b) select pseudocode matching a given output. Almost all R1 qualifiers cleared R2.",
              ],
              [
                "R3. Tech Interview",
                "Heavy Elimination",
                "Focused on preferred language (Java), OOPs, CV details, live program, and rhetorical situational questions.",
              ],
              [
                "R4. HR Interview",
                "Zero Rejections Reported",
                "Every candidate reaching HR was selected (mass-recruitment drive).",
              ],
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "SECTIONAL CUTOFF STRATEGY REPORTED",
            text: "Complete roughly 60 to 65% of one section first, move to the next section to secure minimum cutoffs across every section, then return with leftover time.",
          },
        ],
      },
      {
        id: "cs5-tech",
        num: "2",
        title: "Round 3: Reported Technical & Rhetorical Questions",
        subtitle: "Java-heavy probing plus attitude checks (NO answers provided)",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (11)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Tell me about yourself." },
              { num: "Q2", subLabel: "Projects", text: "Tell us about your projects (plus deep cross-questions on resume entries)." },
              { num: "Q3", subLabel: "Live Program", text: "Write any non-trivial program in your preferred language and explain it (e.g., prime check, Armstrong number, or print primes in a given range)." },
              { num: "Q4", subLabel: "Java OOP", text: "What is the difference between an interface and an abstract class?" },
              { num: "Q5", subLabel: "Java Trick Q", text: "How can constructors be overridden?" },
              { num: "Q6", subLabel: "Java Trick Q", text: "What happens if we replace 'public' with 'private' in 'public static void main'?" },
              { num: "Q7", subLabel: "Java Core", text: "What is the purpose of 'static' in 'public static void main'?" },
              { num: "Q8", subLabel: "Java Core", text: "Can you overload functions from another package or API?" },
              { num: "Q9", subLabel: "Rhetorical", text: "What would you do if your manager bullies you?" },
              { num: "Q10", subLabel: "Rhetorical", text: "What would you do if we place you in the testing department?" },
              { num: "Q11", subLabel: "Rhetorical", text: "What if we assign you to a project that is not interesting?" },
            ],
          },
        ],
      },
      {
        id: "cs5-hr",
        num: "3",
        title: "Round 4: Reported HR Interview Questions",
        subtitle: "Short final discussion; English-only communication advised",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL HR (3)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "H1", subLabel: "Opening", text: "Tell me about yourself." },
              { num: "H2", subLabel: "Fit", text: "Why should we hire you?" },
              { num: "H3", subLabel: "Motivation", text: "Why Capgemini? (Prepare basic awareness of company & recent technologies.)" },
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "INTERVIEW CONDUCT NOTES",
            text: "Respond strictly in English (pause briefly rather than switching languages), maintain calm eye contact, and avoid trivial 'Hello World' examples during open-ended coding prompts.",
          },
        ],
      },
      {
        id: "cs5-pr",
        num: "4",
        title: "Additional Practice: Select Pseudocode & Primes in Range",
        subtitle: "Separately labeled practice aligned to R2 and Q3 (NO answers or code)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE",
        blocks: [
          {
            type: "pseudocodeSpec",
            spec: {
              title: "P1. Reverse Match Output Trace",
              tag: "PRACTICE PSEUDOCODE",
              prompt: "Aligned to R2b ('select pseudocode for given output'). Which pseudocode loop produces the output '2 4 6 8'? (practice item, not verbatim)",
              options: [
                "A) For i = 1 to 4: Print i * 2",
                "B) For i = 0 to 4: Print i * 2",
                "C) For i = 2 to 8 step 3: Print i",
                "D) For i = 1 to 8: If i mod 2 == 1 Print i",
              ],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "P2. Print All Primes in Range [L, R] (Q3 Spec)",
              tag: "PRACTICE - Q3 SPEC",
              statement: "Reconstructed specification for reported Q3. Given two integers L and R, output all prime numbers in the closed interval [L, R] in ascending order.",
              rules: [
                "Input: Two space-separated integers L and R.",
                "Output: Space-separated primes, or 'NONE' if none exist.",
              ],
              constraints: ["0 <= L <= R <= 10^5"],
              samples: [
                { label: "Sample 1", input: "10 25", output: "11 13 17 19 23" },
                { label: "Sample 2", input: "24 28", output: "NONE" },
              ],
            },
          },
        ],
      },
      {
        id: "cs5-src",
        num: "5",
        title: "Revision Qs & Verified Source Link",
        subtitle: "Campus mass-recruitment verification record",
        fillCol0: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P3", subLabel: "Compiler", text: "List the classic compilation phases from lexical analysis through target code generation." },
              { num: "P4", subLabel: "OS", text: "Contrast paging and segmentation by external fragmentation, logical addressing, and protection." },
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/capgemini-interview-experience/"],
            ],
          },
        ],
      },
    ],
  },
];
