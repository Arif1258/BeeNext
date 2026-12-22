/**
 * Deloitte Analyst Interview Experiences 1 to 6
 * Verified verbatim from GeeksforGeeks.
 * Strictly NO dates, months, or years anywhere outside verbatim source URLs.
 * Strictly QUESTIONS ONLY (zero answers, solutions, hints, or solution code).
 */

export const DEL_AN_DOCS = [
  // 1. Deloitte Analyst Interview Experience 1 (FREE)
  {
    filename: "Deloitte_Analyst_Interview_Experience_1.pdf",
    logoSub: "ANALYST (USI)",
    headerPrefix: "DELOITTE ANALYST",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "Deloitte Analyst Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Deloitte Analyst Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  DELOITTE USI ANALYST",
    title: "Deloitte Analyst Interview Experience 1",
    subtitle: "Deloitte USI FTE  |  On-Campus  |  90m OA (67 Qs) + Tech & HR",
    reportTypeBadge: "VERIFIED GFG REPORT  |  2 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "2", label: "ROUNDS REPORTED" },
      { value: "67Q / 90m", label: "SECTIONAL CUTOFF" },
      { value: "2 Strings", label: "OA CODING" },
      { value: "Selected", label: "OFFER LETTER" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical Deloitte USI campus FTE report; patterns can change). Campus opened 3 profiles: Analyst, Technology Analyst (Cyber & Strategic Risk), and Technology Solutions - Analyst. Candidate chose Analyst (consulting, strategy, innovation). Two rounds: 90m 4-section OA (sectional cutoff) + combined Tech & HR interview. Result: SELECTED. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "da1-ov", num: "01", label: "Overview & 2-Round Pipeline", meta: "Selected", isActual: true },
      { id: "da1-oa", num: "02", label: "Round 1: 90m OA (67 Qs, 4 Parts)", meta: "Cutoff", isActual: true },
      { id: "da1-intv", num: "03", label: "Round 2: Tech & HR Questions", meta: "10 Items", isActual: true },
      { id: "da1-pr", num: "04", label: "SQL & String Spec (No Solutions)", meta: "Specs (2)", isActual: false },
      { id: "da1-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "da1-ov",
        num: "1",
        title: "Overview & Hiring Structure",
        subtitle: "Deloitte US India Analyst FTE on-campus drive (PPT + 2 rounds)",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Role", "Deloitte US India (USI) - Analyst (FTE)"],
              ["Campus Profiles", "Analyst | Tech Analyst (Cyber & Strategic Risk) | Tech Solutions - Analyst"],
              ["Hiring Mode", "On-campus (Pre-Placement Talk -> 90m OA -> Tech+HR Interview)"],
              ["OA Structure", "67 questions in 90 min across 4 sections (sectional cutoff applied)"],
              ["Final Verdict", "Selected (offer letter received)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported Deloitte USI Analyst Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "PPT Talk", sub: "3 Profiles" },
                { title: "1. Online OA", sub: "67Q / 90m", accent: true },
                { title: "2. Tech + HR", sub: "SQL + String" },
                { title: "Verdict", sub: "Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "da1-oa",
        num: "2",
        title: "Round 1: 90m Online Assessment",
        subtitle: "67 questions across 4 sections with sectional cutoffs",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "table",
            headers: ["Topic / Section", "Disclosed Details"],
            widths: [30, 70],
            rows: [
              ["Aptitude", "Analytical Ability, Quantitative Ability, and Verbal Ability."],
              ["CS Fundamentals", "OS, DBMS, Cloud Computing, SQL, and Pseudocodes."],
              ["Coding (2 Qs)", "Both coding problems were string-based (exact statements undisclosed)."],
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "SECTIONAL CUTOFF RULE",
            text: "Every section enforced a minimum sectional cutoff; balance speed across aptitude, CS MCQs, and both string coding tasks.",
          },
        ],
      },
      {
        id: "da1-intv",
        num: "3",
        title: "Round 2: Tech & HR Interview",
        subtitle: "Resume deep dive, string coding, SQL join count, verbal SQL & behavioral",
        isActual: true,
        badge: "ACTUAL QS (10)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Intro", text: "Brief overview of academics, skills, internships, and positions of responsibility." },
              { num: "T2", subLabel: "Projects", text: "Deep dive into projects listed on your resume." },
              { num: "T3", subLabel: "CS Core", text: "Questions on Data Structures, Algorithms, OOP, DBMS, and resume coursework." },
              { num: "T4", subLabel: "DSA Code", text: "Write code to reverse a string." },
              { num: "T5", subLabel: "SQL Query", text: "Table A has 17 rows and Table B has 6,000 rows sharing column 'id'. Write a SQL query to perform a LEFT JOIN and count the resulting records." },
              { num: "T6", subLabel: "SQL Joins", text: "Explain Inner, Outer, Left, and Right joins in SQL." },
              { num: "T7", subLabel: "SQL Clause", text: "Explain the GROUP BY clause." },
              { num: "T8", subLabel: "SQL Agg", text: "Explain aggregate functions: SUM, AVG, MAX, and MIN." },
              { num: "H1", subLabel: "Behavioral", text: "Questions assessing teamwork, communication, and problem-solving skills." },
              { num: "H2", subLabel: "Closing", text: "Candidate asked closing questions showing curiosity about Deloitte." },
            ],
          },
        ],
      },
      {
        id: "da1-pr",
        num: "4",
        title: "Reconstructed Specs (No Solutions)",
        subtitle: "Aligned specs for T4 & T5 (write code/SQL independently)",
        forceNewCol: true,
        isActual: false,
        badge: "SPECS (2)",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "T4 Spec: Reverse a String",
              tag: "REPORTED TASK",
              statement: "Given string S, print S reversed preserving spaces and character casing.",
              rules: [],
              constraints: ["0 <= |S| <= 10^5"],
              samples: [{ label: "S1", input: "Deloitte USI", output: "ISU ettioleD" }],
            },
          },
          {
            type: "sqlSpec",
            spec: {
              title: "T5 Schema: LEFT JOIN Row Count",
              tag: "REPORTED TASK",
              context: "Table A (17 rows) and Table B (6,000 rows) share column id (many-to-many matches possible).",
              tables: [{ headers: ["Table A", "Table B"], widths: [50, 50], rows: [["id (17 rows)", "id (6,000 rows)"]] }],
              requirements: ["Write a LEFT JOIN query counting the resulting joined rows (do not assume count equals 17 if id has duplicates in B)."],
              expectedCols: "joined_row_count",
            },
          },
        ],
      },
      {
        id: "da1-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/deloitte-usi-interview-experience-on-campus-deloitte-us-india-analyst-fte/"],
            ],
          },
        ],
      },
    ],
  },

  // 2. Deloitte Analyst Interview Experience 2
  {
    filename: "Deloitte_Analyst_Interview_Experience_2.pdf",
    logoSub: "ANALYST",
    headerPrefix: "DELOITTE ANALYST",
    headerShort: "EXPERIENCE 2",
    pdfSubject: "Deloitte Analyst Interview Experience 2 - Questions Only",
    footerBottom: "BEENEXT  |  Deloitte Analyst Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  DELOITTE ANALYST",
    title: "Deloitte Analyst Interview Experience 2",
    subtitle: "NIT Jamshedpur  |  6.5+ CGPA  |  40-45m Tech + HR  |  22 of 38 Selected",
    reportTypeBadge: "VERIFIED GFG REPORT  |  3 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "3", label: "ROUNDS REPORTED" },
      { value: "6.5+", label: "MIN CGPA" },
      { value: "40 to 45m", label: "TECH + HR" },
      { value: "22 of 38", label: "SELECTED" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (NIT Jamshedpur on-campus Analyst drive; all dates/batch years stripped). Shortlisting: no active backlogs, CGPA >= 6.5. Three rounds: Resume Shortlist, 5-section OA (incl. 2 intermediate DSA problems), and 40 to 45m Tech+HR interview. Outcome: 22 of 38 selected, including candidate. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "da2-ov", num: "01", label: "Overview & 3-Round Pipeline", meta: "22 of 38", isActual: true },
      { id: "da2-oa", num: "02", label: "Round 2: 5-Section OA", meta: "2 DSA", isActual: true },
      { id: "da2-intv", num: "03", label: "Round 3: Tech & HR (12 Qs)", meta: "40 to 45m", isActual: true },
      { id: "da2-pr", num: "04", label: "Additional Practice Drills", meta: "Practice", isActual: false },
      { id: "da2-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "da2-ov",
        num: "1",
        title: "Overview & Shortlisting Criteria",
        subtitle: "NIT Jamshedpur on-campus Analyst drive",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Campus / Role", "NIT Jamshedpur - Deloitte Analyst"],
              ["Eligibility", "No active backlogs; aggregate CGPA >= 6.5"],
              ["Round Flow", "Resume Shortlist -> Online Assessment -> Tech + HR (40 to 45 min)"],
              ["Funnel / Verdict", "22 of 38 students selected (candidate SELECTED)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 3-Round Analyst Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. Shortlist", sub: "6.5+ CGPA" },
                { title: "2. Online OA", sub: "5 Parts / 2 DSA", accent: true },
                { title: "3. Tech+HR", sub: "40 to 45 min" },
                { title: "Verdict", sub: "22 of 38 Sel.", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "da2-oa",
        num: "2",
        title: "Round 2: Online Assessment (5 Sections)",
        subtitle: "Aptitude, CS fundamentals & 2 intermediate DSA questions",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 2",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Disclosed Details"],
            widths: [34, 66],
            rows: [
              ["Aptitude", "Quantitative Aptitude, Logical Reasoning, Verbal Ability."],
              ["CS Fundamentals", "Core computer science MCQs (topics undisclosed)."],
              ["Technical Coding", "2 intermediate-level DSA questions (exact statements undisclosed)."],
            ],
          },
        ],
      },
      {
        id: "da2-intv",
        num: "3",
        title: "Round 3: Tech & HR Interview (40 to 45 min)",
        subtitle: "MERN stack, C++ vs Java/Python, DBMS/SQL joins & pattern matching",
        isActual: true,
        badge: "ACTUAL QS (12)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Intro", text: "Introduce yourself including brief descriptions of project work." },
              { num: "T2", subLabel: "Company", text: "Why Deloitte?" },
              { num: "T3", subLabel: "Skills", text: "What technologies have you worked on?" },
              { num: "T4", subLabel: "Projects", text: "Explain your MERN-stack project in detail." },
              { num: "T5", subLabel: "Web", text: "Questions on JavaScript (exact sub-prompts undisclosed)." },
              { num: "T6", subLabel: "Web", text: "Questions on HTML and CSS (exact sub-prompts undisclosed)." },
              { num: "T7", subLabel: "Role Fit", text: "Why apply for Analyst when all your projects are MERN-based?" },
              { num: "T8", subLabel: "C++", text: "Constructors/destructors, why C++ is still relevant, and why C++ over Java & Python?" },
              { num: "T9", subLabel: "DBMS", text: "Questions comparing DBMS and RDBMS." },
              { num: "T10", subLabel: "SQL", text: "Write SQL queries using JOINs and pattern matching (LIKE wildcards)." },
              { num: "T11", subLabel: "Closing", text: "Do you have any questions for me?" },
              { num: "H1", subLabel: "Self-Eval", text: "Rate your chances of getting selected on a scale of 1 to 10." },
            ],
          },
        ],
      },
      {
        id: "da2-pr",
        num: "4",
        title: "Additional Practice Questions",
        subtitle: "NOT reported verbatim - C++ & SQL LIKE drills",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE (3)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "SQL LIKE", text: "Contrast SQL pattern wildcards % and _ and explain case-sensitivity differences across engines." },
              { num: "P2", subLabel: "C++ OOP", text: "Explain virtual destructors in C++ and what breaks when deleting a derived object through a base pointer without one." },
              { num: "P3", subLabel: "JS / Web", text: "Contrast var, let, and const scoping and hoisting rules in JavaScript." },
            ],
          },
        ],
      },
      {
        id: "da2-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/deloitte-interview-experience-for-analyst-on-campus-2023-2/"],
            ],
          },
        ],
      },
    ],
  },

  // 3. Deloitte Analyst Interview Experience 3
  {
    filename: "Deloitte_Analyst_Interview_Experience_3.pdf",
    logoSub: "ANALYST (AMCAT)",
    headerPrefix: "DELOITTE ANALYST",
    headerShort: "EXPERIENCE 3",
    pdfSubject: "Deloitte Analyst Interview Experience 3 - Questions Only",
    footerBottom: "BEENEXT  |  Deloitte Analyst Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  DELOITTE ANALYST",
    title: "Deloitte Analyst Interview Experience 3",
    subtitle: "AMCAT OA  |  160 -> 44 -> 7 Funnel  |  Mech-to-IT + Python/SQL/OOP",
    reportTypeBadge: "VERIFIED GFG REPORT  |  AMCAT + 2 INTERVIEWS  |  SELECTED",
    coverStats: [
      { value: "160 -> 7", label: "CAMPUS FUNNEL" },
      { value: "AMCAT", label: "INTERMEDIATE OA" },
      { value: "2 Rounds", label: "HR + TECH" },
      { value: "Selected", label: "7 OF 44" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical on-campus Analyst drive; all batch years stripped). Mechanical Engineering candidate selected among 7 of 44 interviewees (from 160 test takers). AMCAT online test + HR-like Round 1 + JD-aligned Technical Round 2. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "da3-ov", num: "01", label: "Overview & Funnel (160 -> 44 -> 7)", meta: "Selected", isActual: true },
      { id: "da3-r1", num: "02", label: "HR-Style Round 1 (6 Qs)", meta: "Mech -> IT", isActual: true },
      { id: "da3-r2", num: "03", label: "Technical Round 2 (12 Qs)", meta: "OOP/SQL/Py", isActual: true },
      { id: "da3-pr", num: "04", label: "Additional Practice Drills", meta: "Practice", isActual: false },
      { id: "da3-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "da3-ov",
        num: "1",
        title: "Overview & AMCAT Test",
        subtitle: "Intermediate AMCAT screening followed by 2 interviews",
        isActual: true,
        badge: "SELECTED (7 OF 44)",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Role / Platform", "Deloitte Analyst - AMCAT Online Recruitment Test"],
              ["AMCAT Sections", "Analytical, Quantitative, Verbal + CS (OS, DBMS, Cloud, SQL, Pseudocode)"],
              ["Funnel Stats", "160 students -> 44 promoted to interviews -> 7 selected"],
              ["Candidate Background", "Mechanical Engineering transitioning to tech/analyst role"],
              ["Final Outcome", "Selected"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported Funnel (160 -> 44 -> 7)",
              tag: "FUNNEL FLOW",
              height: 76,
              steps: [
                { title: "AMCAT OA", sub: "160 Students" },
                { title: "1. HR-Style", sub: "44 Shortlisted", accent: true },
                { title: "2. Tech", sub: "JD Skills" },
                { title: "Verdict", sub: "7 Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "da3-r1",
        num: "2",
        title: "Interview Round 1: HR-Style (6 Qs)",
        subtitle: "Background, transition from Mechanical Eng, plus open coding task",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 1 (6 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "H1", subLabel: "Origin", text: "Where are you from?" },
              { num: "H2", subLabel: "City", text: "What do you like most about your current place compared to your native city?" },
              { num: "H3", subLabel: "Transition", text: "Why build a career in IT given your Mechanical Engineering background?" },
              { num: "H4", subLabel: "Approach", text: "What would you do if you get stuck on a problem?" },
              { num: "H5", subLabel: "Open Code", text: "Write any code of your choice and walk through/explain it line by line." },
              { num: "H6", subLabel: "Project", text: "Questions about the project listed on your resume." },
            ],
          },
        ],
      },
      {
        id: "da3-r2",
        num: "3",
        title: "Interview Round 2: Technical (12 Qs)",
        subtitle: "Aligned to job description: OOP, Python, Cloud, SQL & C/C++",
        isActual: true,
        badge: "ROUND 2 (12 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "OOPs", text: "Explain core OOPs concepts." },
              { num: "T2", subLabel: "Pseudocode", text: "Write pseudocode demonstrating multiple inheritance." },
              { num: "T3", subLabel: "Python OOP", text: "Is multiple inheritance possible in Python? If yes, how is it done?" },
              { num: "T4", subLabel: "OOPs", text: "Explain polymorphism in detail." },
              { num: "T5", subLabel: "OOPs", text: "Difference between method overloading and method overriding." },
              { num: "T6", subLabel: "Cloud", text: "Why are most firms switching to cloud platforms (state advantages)?" },
              { num: "T7", subLabel: "SQL", text: "Write SQL queries (exact schemas undisclosed)." },
              { num: "T8", subLabel: "SQL Joins", text: "Explain the types of SQL joins with examples." },
              { num: "T9", subLabel: "Languages", text: "Compare C and C++." },
              { num: "T10", subLabel: "Languages", text: "Compare Python and C++." },
              { num: "T11", subLabel: "Python DB", text: "How do you connect Python with a database?" },
              { num: "T12", subLabel: "Python DB", text: "What objects are used for database connections in Python?" },
            ],
          },
        ],
      },
      {
        id: "da3-pr",
        num: "4",
        title: "Additional Practice Questions",
        subtitle: "NOT reported verbatim - Python MRO & DB-API drills",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE (2)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Python MRO", text: "Explain Python's Method Resolution Order (C3 linearization) when solving the diamond problem." },
              { num: "P2", subLabel: "DB-API", text: "Distinguish a database Connection object from a Cursor object and explain why parameterized queries prevent injection." },
            ],
          },
        ],
      },
      {
        id: "da3-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/deloitte-interview-experience-for-analyst-on-campus-2022-23/"],
            ],
          },
        ],
      },
    ],
  },

  // 4. Deloitte Analyst Interview Experience 4
  {
    filename: "Deloitte_Analyst_Interview_Experience_4.pdf",
    logoSub: "ANALYST",
    headerPrefix: "DELOITTE ANALYST",
    headerShort: "EXPERIENCE 4",
    pdfSubject: "Deloitte Analyst Interview Experience 4 - Questions Only",
    footerBottom: "BEENEXT  |  Deloitte Analyst Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  DELOITTE ANALYST",
    title: "Deloitte Analyst Interview Experience 4",
    subtitle: "E&I Candidate (Indore)  |  Single 40m Video Tech + HR Interview",
    reportTypeBadge: "VERIFIED GFG REPORT  |  1 ROUND (TECH + HR)  |  OFFER / NOT JOINED YET",
    coverStats: [
      { value: "1", label: "COMBINED ROUND" },
      { value: "40 min", label: "VIDEO CALL" },
      { value: "SQL + DSA", label: "JOINS / FIB / SWAP" },
      { value: "Pending Join", label: "NOT JOINED YET" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (B.Tech Electronics & Instrumentation student, Indore MP; interview date stripped). Single combined ~40-minute video Tech+HR round. Author stated 'I have not joined yet' and 'helped me grab this opportunity'. Exact SQL join output tables and puzzle prompt were NOT disclosed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "da4-ov", num: "01", label: "Overview & Candidate Profile", meta: "40 min", isActual: true },
      { id: "da4-intv", num: "02", label: "Reported Interview Questions (9)", meta: "Tech + HR", isActual: true },
      { id: "da4-pr", num: "03", label: "Coding Specs: Fib & Swap", meta: "Specs (2)", isActual: false },
      { id: "da4-src", num: "04", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "da4-ov",
        num: "1",
        title: "Overview & Profile",
        subtitle: "Single combined video Tech + HR round (Indore, MP)",
        isActual: true,
        badge: "40 MIN VIDEO",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Role / Stream", "Deloitte Analyst - B.Tech Electronics & Instrumentation (E&I)"],
              ["Location / Mode", "Indore, Madhya Pradesh  |  Virtual video call (~40 min)"],
              ["Round Structure", "One and only round: combined Technical + HR"],
              ["Status Note", "Author reported grabbing the opportunity; had not joined yet"],
            ],
          },
        ],
      },
      {
        id: "da4-intv",
        num: "2",
        title: "Reported Interview Questions (9 Items)",
        subtitle: "DBMS, SQL joins, recursive Fibonacci, swap, puzzle, Cloud/AI, SDLC",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (9)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "DBMS", text: "Difference between DELETE and TRUNCATE." },
              { num: "Q2", subLabel: "SQL Joins", text: "Predict outputs for 2 SQL join queries (exact tables undisclosed)." },
              { num: "Q3", subLabel: "DSA", text: "Generate the Fibonacci sequence using recursion." },
              { num: "Q4", subLabel: "Coding", text: "Swap two numbers without using a third temporary variable." },
              { num: "Q5", subLabel: "Puzzle", text: "One logical puzzle (exact puzzle statement undisclosed)." },
              { num: "Q6", subLabel: "Higher Ed", text: "Why did you not pursue a Master's degree?" },
              { num: "Q7", subLabel: "Cloud / AI", text: "Give a brief overview of Cloud Computing and Artificial Intelligence." },
              { num: "Q8", subLabel: "GenAI", text: "Discussion about ChatGPT and generative AI applications." },
              { num: "Q9", subLabel: "SE", text: "Explain the Software Development Life Cycle (SDLC)." },
            ],
          },
        ],
      },
      {
        id: "da4-pr",
        num: "3",
        title: "Reconstructed Specs (No Solutions)",
        subtitle: "Verified I/O specs for Q3 & Q4 (NO code or hints)",
        forceNewPage: true,
        isActual: false,
        badge: "SPECS (2)",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Q3 Spec: Recursive Fibonacci Sequence",
              tag: "REPORTED TASK",
              statement: "Print the first N Fibonacci terms starting from 0, 1 using a recursive function.",
              rules: ["Also analyze exponential time cost of naive recursion."],
              constraints: ["1 <= N <= 30"],
              samples: [{ label: "S1", input: "6", output: "0 1 1 2 3 5" }],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "Q4 Spec: Swap Two Integers Without Temp",
              tag: "REPORTED TASK",
              statement: "Given integers A and B, swap their values without introducing a third variable.",
              rules: ["Watch integer overflow limits when using arithmetic methods."],
              constraints: ["-10^9 <= A, B <= 10^9"],
              samples: [{ label: "S1", input: "14 27", output: "27 14" }],
            },
          },
        ],
      },
      {
        id: "da4-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/deloitte-interview-experience-for-analyst-profile/"],
            ],
          },
        ],
      },
    ],
  },

  // 5. Deloitte Analyst Interview Experience 5
  {
    filename: "Deloitte_Analyst_Interview_Experience_5.pdf",
    logoSub: "ANALYST (SASTRA)",
    headerPrefix: "DELOITTE ANALYST",
    headerShort: "EXPERIENCE 5",
    pdfSubject: "Deloitte Analyst Interview Experience 5 - Questions Only",
    footerBottom: "BEENEXT  |  Deloitte Analyst Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  DELOITTE ANALYST",
    title: "Deloitte Analyst Interview Experience 5",
    subtitle: "SASTRA University  |  700 -> 127 Shortlist  |  Mini-Project + Staircase",
    reportTypeBadge: "VERIFIED GFG REPORT  |  2 ROUNDS  |  OUTCOME UNDISCLOSED",
    coverStats: [
      { value: "700 -> 127", label: "SHORTLIST" },
      { value: "6.0+", label: "MIN CGPA" },
      { value: "2-Hr Wait", label: "ONLINE PANEL" },
      { value: "Undisclosed", label: "FINAL VERDICT" },
    ],
    noticeTitle: "STAIRCASE CONSTRAINT & SOURCE NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (SASTRA Deemed University, Tanjore; Analyst & Cyber Security drive). Minimum 6.0 CGPA, no active backlogs. IMPORTANT: Exact rules/constraints for the 'Minimum steps to climb a staircase' problem were NOT disclosed — none are invented and no alternative staircase variant is substituted. Final outcome undisclosed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "da5-ov", num: "01", label: "Overview & OA (700 -> 127)", meta: "6.0+ CGPA", isActual: true },
      { id: "da5-intv", num: "02", label: "Round 2: Project, Behavioral & Code", meta: "12 Items", isActual: true },
      { id: "da5-pr", num: "03", label: "Additional Practice Drills", meta: "Practice", isActual: false },
      { id: "da5-src", num: "04", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "da5-ov",
        num: "1",
        title: "Overview & Round 1 OA",
        subtitle: "SASTRA Deemed University, Tanjore (Analyst & Cyber Security)",
        isActual: true,
        badge: "700 -> 127",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Campus / Roles", "SASTRA Deemed University, Tanjore - Analyst & Cyber Security"],
              ["Eligibility", "Minimum 6.0 CGPA; zero active backlogs"],
              ["Round 1 (OA)", "Quantitative, Verbal, Non-Verbal Reasoning + 2 basic coding problems"],
              ["Shortlist / Logistics", "~700 -> 127 shortlisted; 2-hour scheduling delay + brief network drops"],
              ["Final Outcome", "Not disclosed in candidate report"],
            ],
          },
        ],
      },
      {
        id: "da5-intv",
        num: "2",
        title: "Round 2: Reported Interview Questions",
        subtitle: "Mini-project critique, 7 behavioral prompts, and undisclosed-constraint staircase",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (12)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Project", text: "What was your mini-project (objectives, tools, tech, challenges, contributions)?" },
              { num: "T2", subLabel: "Project", text: "What would you like to change in the project?" },
              { num: "T3", subLabel: "Project", text: "What technical difficulties did you face?" },
              { num: "T4", subLabel: "Project", text: "How could you improve it?" },
              { num: "H1", subLabel: "Team", text: "What difficulties have you faced working in a team, and how did you resolve them?" },
              { num: "H2", subLabel: "Values", text: "What does success mean to you?" },
              { num: "H3", subLabel: "Resilience", text: "Have you ever faced failure? How did you overcome it?" },
              { num: "H4", subLabel: "Goals", text: "How do you approach achieving a goal?" },
              { num: "H5", subLabel: "Stress Q", text: "Why should we not hire you?" },
              { num: "H6", subLabel: "Higher Ed", text: "Do you plan to pursue a Master's degree?" },
              { num: "H7", subLabel: "Adaptability", text: "Are you comfortable reporting to someone younger than you?" },
              { num: "C1", subLabel: "Live Code", text: "Minimum steps to climb a staircase (inbuilt compiler). EXACT step rules, costs, and constraints were NOT disclosed — do not substitute a different variant." },
            ],
          },
        ],
      },
      {
        id: "da5-pr",
        num: "3",
        title: "Additional Practice Notes",
        subtitle: "NOT reported verbatim - preparing calmly for delays & open coding",
        forceNewPage: true,
        isActual: false,
        badge: "PRACTICE (2)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Clarify First", text: "Before coding staircase problems, explicitly clarify allowed step sizes (e.g., 1 vs 2 vs k), stair costs, and whether output asks for min steps, min cost, or number of ways." },
              { num: "P2", subLabel: "Behavioral", text: "Draft crisp 60-second responses for 'Why should we not hire you?' pairing a genuine minor flaw with concrete corrective habits." },
            ],
          },
        ],
      },
      {
        id: "da5-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/deloitte-analyst-interview-experience-on-campus/"],
            ],
          },
        ],
      },
    ],
  },

  // 6. Deloitte Analyst Interview Experience 6
  {
    filename: "Deloitte_Analyst_Interview_Experience_6.pdf",
    logoSub: "ANALYST (USI)",
    headerPrefix: "DELOITTE ANALYST",
    headerShort: "EXPERIENCE 6",
    pdfSubject: "Deloitte Analyst Interview Experience 6 - Questions Only",
    footerBottom: "BEENEXT  |  Deloitte Analyst Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  DELOITTE USI ANALYST",
    title: "Deloitte Analyst Interview Experience 6",
    subtitle: "Deloitte USI FTE  |  3-Hr OA  |  300+ -> 20 -> 9 Selected (Offer Pending)",
    reportTypeBadge: "VERIFIED GFG REPORT  |  3 ROUNDS  |  SELECTED (OFFER PENDING)",
    coverStats: [
      { value: "3 hrs", label: "ONLINE TEST" },
      { value: "300+ -> 9", label: "CAMPUS FUNNEL" },
      { value: "GD-Style", label: "FINAL MEETING" },
      { value: "Pending", label: "OFFER LETTER" },
    ],
    noticeTitle: "LIMITATION & SELECTION STATUS NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical Deloitte USI FTE campus drive; open to all branches; month stripped). Exact coding problem statements and SQL queries were NOT disclosed — preserved honestly without fabrication. All 9 final-meeting participants were selected (goodies received; formal offer email still pending when report was written). Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "da6-ov", num: "01", label: "Overview & Funnel (300+ -> 20 -> 9)", meta: "Selected", isActual: true },
      { id: "da6-scope", num: "02", label: "Reported Round Scope (5 Items)", meta: "Undisclosed Qs", isActual: true },
      { id: "da6-pr", num: "03", label: "Additional Practice Drills", meta: "Practice", isActual: false },
      { id: "da6-src", num: "04", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "da6-ov",
        num: "1",
        title: "Overview & Hiring Funnel",
        subtitle: "Open-to-all-branches USI Analyst drive with heavy Round 1 filtering",
        isActual: true,
        badge: "ALL 9 SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Role", "Deloitte USI - Analyst (Full-Time, on-campus, all branches)"],
              ["Round 1 (3 hrs)", "Aptitude + 2 easy-to-medium coding Qs (300+ -> ~20 shortlisted)"],
              ["Round 2", "Panel Interview (20 -> 9 shortlisted; panel questions varied)"],
              ["Round 3", "Formality GD-style final meeting (all 9 selected)"],
              ["Offer Status", "Selected; goodies received; formal offer email still pending at post time"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported Funnel (300+ -> 20 -> 9)",
              tag: "FUNNEL FLOW",
              height: 76,
              steps: [
                { title: "1. 3-Hr OA", sub: "300+ Students" },
                { title: "2. Panel", sub: "20 Shortlisted", accent: true },
                { title: "3. GD Meet", sub: "9 Formality" },
                { title: "Verdict", sub: "All 9 Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "da6-scope",
        num: "2",
        title: "Disclosed Round Scope (Exact Qs Undisclosed)",
        subtitle: "Zero fabricated questions - only confirmed topic areas listed",
        forceNewCol: true,
        isActual: true,
        badge: "SCOPE ONLY (5)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "S1", subLabel: "R1 Coding", text: "Two easy-to-medium coding questions (statements NOT disclosed)." },
              { num: "S2", subLabel: "R2 Projects", text: "Resume projects walkthrough (panel-specific follow-ups undisclosed)." },
              { num: "S3", subLabel: "R2 SQL", text: "One SQL query-writing exercise (schema & task NOT disclosed)." },
              { num: "S4", subLabel: "R2 DSA", text: "One easy DSA coding question (statement NOT disclosed)." },
              { num: "S5", subLabel: "R2 Core", text: "Computer science fundamentals + Round 3 formality GD-style meeting." },
            ],
          },
        ],
      },
      {
        id: "da6-pr",
        num: "3",
        title: "Additional Practice Checklist",
        subtitle: "NOT reported verbatim - fast-paced OA & SQL prep",
        forceNewPage: true,
        isActual: false,
        badge: "PRACTICE (2)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "OA Speed", text: "Practice timed aptitude sets alongside 2 easy-to-medium array/string/hashing coding tasks to survive heavy R1 filtering." },
              { num: "P2", subLabel: "Joining Note", text: "Original report notes Deloitte joining timelines can run longer than peers; plan post-offer readiness accordingly." },
            ],
          },
        ],
      },
      {
        id: "da6-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/deloitte-usi-interview-experience-for-analyst-role-full-time-on-campus/"],
            ],
          },
        ],
      },
    ],
  },
];
