/**
 * Wipro Elite Interview Experiences 1 to 5
 * Verified verbatim from GeeksforGeeks.
 * Strictly NO dates, months, or years anywhere outside verbatim source URLs.
 * Strictly QUESTIONS ONLY (no answers, solutions, hints, correct options, or solution code).
 */

export const WIPRO_ELITE_DOCS = [
  // 1. Wipro Elite Interview Experience 1 (FREE)
  {
    filename: "Wipro_Elite_Interview_Experience_1.pdf",
    logoSub: "ELITE TRACK",
    headerPrefix: "WIPRO ELITE",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "Wipro Elite Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Wipro Elite Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  WIPRO ELITE",
    title: "Wipro Elite Interview Experience 1",
    subtitle: "Project Engineer  |  AMCAT 5-Section OA  |  On-Campus Drive",
    reportTypeBadge: "VERIFIED GFG REPORT  |  4 ELIMINATION ROUNDS  |  SELECTED",
    coverStats: [
      { value: "4", label: "ROUNDS REPORTED" },
      { value: "AMCAT", label: "5-SECTION OA" },
      { value: "2 Coding", label: "MATRIX + PAREN" },
      { value: "Selected", label: "PROJECT ENGINEER" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks. Preserves the candidate's on-campus Project Engineer hiring pattern (historical report, not a guarantee of current hiring patterns): AMCAT 5-section OA (English, LR, Quant, 20m Essay, 2 Coding: Matrix Transpose & Balanced Parentheses), 5-section Communication round, Business/Technical Interview (Java, SQL, DSA, OS), and HR Interview. Candidate was SELECTED. Section 4 practice items are separately labeled. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "we1-ov", num: "01", label: "Overview & 4-Round Pipeline", meta: "Selected", isActual: true },
      { id: "we1-oa", num: "02", label: "Rounds 1 & 2: AMCAT OA & Comm", meta: "Reported", isActual: true },
      { id: "we1-intv", num: "03", label: "Rounds 3 & 4: Tech & HR Qs", meta: "10 Qs", isActual: true },
      { id: "we1-pr", num: "04", label: "Coding Specs & Practice Qs", meta: "Practice", isActual: false },
      { id: "we1-src", num: "05", label: "Checklist & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "we1-ov",
        num: "1",
        title: "Overview & Hiring Structure",
        subtitle: "On-campus Project Engineer recruitment; every round acted as an elimination gate",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Role", "Wipro - Project Engineer (Elite track)"],
              ["Hiring Mode", "On-campus recruitment (4 elimination rounds)"],
              ["OA Platform", "AMCAT (5 sections incl. 20m essay & 2 coding questions)"],
              ["Communication Round", "5 sections (listening, reading, spoken fluency, articulation)"],
              ["Interview Structure", "Technical (Business Round) + HR Interview (bond discussed)"],
              ["Final Outcome", "Selected"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 4-Round Wipro Elite Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. AMCAT OA", sub: "5 Sections" },
                { title: "2. Comm Round", sub: "5 Spoken Parts", accent: true },
                { title: "3. Tech / Biz", sub: "Java, SQL, OS" },
                { title: "4. HR Round", sub: "Values & Bond" },
                { title: "Verdict", sub: "Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "we1-oa",
        num: "2",
        title: "Rounds 1 & 2: AMCAT OA & Communication",
        subtitle: "All 5 OA subsections and 5 spoken communication parts disclosed",
        forceNewCol: true,
        isActual: true,
        badge: "ROUNDS 1 & 2",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Disclosed Topics / Duration"],
            widths: [28, 72],
            rows: [
              ["R1a. English", "Sentence arrangement, antonyms/synonyms, comprehension passages, fill-in-the-blanks (articles, prepositions, grammar rules)."],
              ["R1b. Logical Ability", "Coding-decoding, blood relations, directions, missing terms in number sequences, clocks, and calendars."],
              ["R1c. Quantitative Ability", "HCF-LCM, time and speed, profit and loss, ratio and proportion, percentages."],
              ["R1d. Writing Ability (WET)", "20 min essay (100 to 400 words) evaluated for grammar, spelling, and punctuation."],
              ["R1e. Coding Test", "2 coding problems: (1) Matrix Transpose; (2) Balanced Parentheses check."],
              ["R2. Communication", "5 sections testing listening, reading comprehension, spoken fluency, and articulation clarity."],
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "SOURCE OVERLAP NOTE",
            text: "This article shares core AMCAT coding and interview items with Wipro Elite Interview Experience 2 while additionally disclosing the 5-section Communication round plus Java and SQL interview topics. Both are preserved accurately.",
          },
        ],
      },
      {
        id: "we1-intv",
        num: "3",
        title: "Rounds 3 & 4: Reported Tech & HR Questions",
        subtitle: "Business/Technical round focused on practical concepts plus HR fit",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (10)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Java OOP", text: "Explain inheritance and polymorphism in Java with real-life applications." },
              { num: "T2", subLabel: "Java Core", text: "Explain exception handling and file handling concepts in Java." },
              { num: "T3", subLabel: "SQL", text: "Write basic SQL queries using JOINs, GROUP BY, and aggregate functions (schema undisclosed)." },
              { num: "T4", subLabel: "DSA", text: "Compare linked lists and arrays across memory layout, access, and insertion trade-offs." },
              { num: "T5", subLabel: "OS", text: "Explain paging in operating systems and its practical motivation." },
              { num: "H1", subLabel: "HR", text: "Tell me about yourself." },
              { num: "H2", subLabel: "HR", text: "What are your strengths and weaknesses?" },
              { num: "H3", subLabel: "HR", text: "Why Wipro?" },
              { num: "H4", subLabel: "HR", text: "Are you willing to relocate?" },
              { num: "H5", subLabel: "HR", text: "Discuss future career aspirations, team collaboration, and acceptance of Wipro's bond terms." },
            ],
          },
        ],
      },
      {
        id: "we1-pr",
        num: "4",
        title: "Coding Specs & Additional SQL Practice",
        subtitle: "Reconstructed specs for reported OA coding tasks + SQL practice (NO solutions)",
        forceNewCol: true,
        isActual: false,
        badge: "SPECS & PRACTICE",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Reported OA Q1 Spec: Transpose of a Matrix",
              tag: "REPORTED TASK",
              statement: "Given an R x C integer matrix M, construct and print its C x R transpose matrix where output[j][i] = M[i][j].",
              rules: ["Input Line 1: Integers R and C.", "Next R lines: C integers each.", "Output: C lines with R integers each."],
              constraints: ["1 <= R, C <= 500", "-10^6 <= M[i][j] <= 10^6"],
              samples: [
                { label: "Sample 1", input: "2 3\n1 2 3\n4 5 6", output: "1 4\n2 5\n3 6" },
              ],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "Reported OA Q2 Spec: Balanced Parentheses",
              tag: "REPORTED TASK",
              statement: "Given an expression string containing brackets '(', ')', '{', '}', '[', ']' (other chars ignored), print 'Balanced' if every bracket matches in LIFO order, else 'Not Balanced'.",
              rules: ["Input: Single line string S.", "Output: 'Balanced' or 'Not Balanced'."],
              constraints: ["1 <= |S| <= 10^5"],
              samples: [
                { label: "Sample 1", input: "{a+(b*c)-[d]}", output: "Balanced" },
                { label: "Sample 2", input: "((a+b]", output: "Not Balanced" },
              ],
            },
          },
          {
            type: "sqlSpec",
            spec: {
              title: "P1. Department Salary Aggregation",
              tag: "PRACTICE SQL",
              context: "Aligned to reported JOIN + GROUP BY + aggregate question (write query independently).",
              tables: [
                { headers: ["dept (dept_id, name)", "emp (emp_id, dept_id, salary)"], widths: [48, 52], rows: [["1, Cloud", "10, 1, 60000"], ["2, Data", "11, 1, 80000"]] },
              ],
              requirements: ["List each department with employee count and average salary, including departments with zero staff."],
              expectedCols: "dept_name | emp_count | avg_salary",
            },
          },
        ],
      },
      {
        id: "we1-src",
        num: "5",
        title: "Checklist & Verified Source Link",
        subtitle: "Wipro Elite on-campus verification record",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/wipro-elite-interview-experience/"],
            ],
          },
        ],
      },
    ],
  },

  // 2. Wipro Elite Interview Experience 2
  {
    filename: "Wipro_Elite_Interview_Experience_2.pdf",
    logoSub: "ELITE TRACK",
    headerPrefix: "WIPRO ELITE",
    headerShort: "EXPERIENCE 2",
    pdfSubject: "Wipro Elite Interview Experience 2 - Questions Only",
    footerBottom: "BEENEXT  |  Wipro Elite Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  WIPRO ELITE",
    title: "Wipro Elite Interview Experience 2",
    subtitle: "Project Engineer  |  AMCAT Written Test  |  Telephonic HR",
    reportTypeBadge: "VERIFIED GFG REPORT  |  3 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "3", label: "ROUNDS REPORTED" },
      { value: "AMCAT", label: "5-SECTION OA" },
      { value: "C / OS", label: "TECH INTERVIEW" },
      { value: "Telephonic", label: "HR ROUND" },
    ],
    noticeTitle: "SOURCE VERIFICATION & OVERLAP NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks (historical report). Preserves the 3-round on-campus Project Engineer drive: AMCAT 5-section test, Technical Interview (C storage classes, structure size, structure vs union, array vs linked list, OS paging), and friendly telephonic HR interview. Candidate was SELECTED. Note: shares AMCAT & core questions with Experience 1 while adding C-specific items and telephonic HR details. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "we2-ov", num: "01", label: "Overview & 3-Round Flow", meta: "Selected", isActual: true },
      { id: "we2-oa", num: "02", label: "Round 1: AMCAT 5 Sections", meta: "Reported", isActual: true },
      { id: "we2-intv", num: "03", label: "Rounds 2 & 3: Tech & Telephonic HR", meta: "10 Qs", isActual: true },
      { id: "we2-pr", num: "04", label: "Additional Practice: C & OS", meta: "Practice", isActual: false },
      { id: "we2-src", num: "05", label: "Checklist & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "we2-ov",
        num: "1",
        title: "Overview & Hiring Structure",
        subtitle: "On-campus Project Engineer recruitment with heavy written-test filtering",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Role", "Wipro - Project Engineer (Elite track)"],
              ["Hiring Mode", "On-campus drive (3 rounds total)"],
              ["Written Platform", "AMCAT (5 sections; primary elimination filter)"],
              ["Tech Interview Note", "Straightforward because very few cleared the AMCAT written test"],
              ["HR Mode", "Friendly telephonic HR interview covering bond terms"],
              ["Final Outcome", "Selected"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 3-Round On-Campus Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. AMCAT OA", sub: "5 Sections" },
                { title: "2. Tech Intv", sub: "C / DSA / OS", accent: true },
                { title: "3. HR Call", sub: "Telephonic" },
                { title: "Verdict", sub: "Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "we2-oa",
        num: "2",
        title: "Round 1: AMCAT Written Assessment",
        subtitle: "5 timed sections including 20-min essay and 2 coding tasks",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Reported Syllabus & Difficulty"],
            widths: [28, 72],
            rows: [
              ["S1. English", "Sentence arrangement, antonym/synonym, unseen comprehension passage (2 to 3 Qs), fill-in-the-blanks (articles, prepositions)."],
              ["S2. Logical Ability", "Coding-decoding, blood relations, directions, number sequences (missing term), clocks, and calendars."],
              ["S3. Quantitative Ability", "HCF-LCM, time and speed, profit and loss, ratio and proportion, percentages."],
              ["S4. Writing Ability (20m)", "Essay of 100 to 400 words scored on grammar, spelling, capitalization, and punctuation."],
              ["S5. Coding Test (2 Qs)", "Q1 (Easy): Transpose a matrix. Q2 (Harder): Check balanced parentheses in an expression."],
            ],
          },
        ],
      },
      {
        id: "we2-intv",
        num: "3",
        title: "Rounds 2 & 3: Reported Tech & HR Questions",
        subtitle: "Exact C, DSA, OS, and telephonic HR prompts (NO answers provided)",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (10)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "DSA", text: "What is the difference between a linked list and an array?" },
              { num: "T2", subLabel: "C Core", text: "Explain storage classes in C (auto, register, static, extern)." },
              { num: "T3", subLabel: "OS", text: "Explain paging in operating systems." },
              { num: "T4", subLabel: "C Memory", text: "How is the size of a structure determined in C?" },
              { num: "T5", subLabel: "C Core", text: "What is the difference between a structure and a union in C?" },
              { num: "H1", subLabel: "HR Call", text: "Tell me about yourself." },
              { num: "H2", subLabel: "HR Call", text: "What are your co-curricular activities?" },
              { num: "H3", subLabel: "HR Call", text: "Are you happy to relocate?" },
              { num: "H4", subLabel: "HR Call", text: "Why Wipro?" },
              { num: "H5", subLabel: "HR Call", text: "What skills do you want to improve before joining the company?" },
            ],
          },
        ],
      },
      {
        id: "we2-pr",
        num: "4",
        title: "Additional Practice: C Struct Padding & OS",
        subtitle: "Separately labeled practice aligned to Round 2 (NO answers/hints)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE",
        blocks: [
          {
            type: "pseudocodeSpec",
            spec: {
              title: "P1. C Struct Size Alignment Check",
              tag: "PRACTICE MCQ",
              prompt: "On a 64-bit platform with standard alignment (char=1B, int=4B, double=8B), what is sizeof(struct S) for { char a; int b; char c; }? (practice item, not verbatim)",
              options: ["A) 6 bytes", "B) 9 bytes", "C) 12 bytes", "D) 16 bytes"],
            },
          },
          {
            type: "questions",
            items: [
              { num: "P2", subLabel: "C Storage", text: "Contrast scope, lifetime, and default initial value across auto, static, extern, and register variables." },
              { num: "P3", subLabel: "OS", text: "Explain how a Translation Lookaside Buffer (TLB) accelerates virtual-to-physical address translation during paging." },
              { num: "P4", subLabel: "C Union", text: "Describe one embedded or packet-parsing scenario where a union saves memory over a struct." },
            ],
          },
        ],
      },
      {
        id: "we2-src",
        num: "5",
        title: "Verified Source Link",
        subtitle: "Historical on-campus verification record",
        fillCol0: true,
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/wipro-elite-interview-experience-on-campus/"],
            ],
          },
        ],
      },
    ],
  },

  // 3. Wipro Elite Interview Experience 3 (Ajith Kumar Reddy)
  {
    filename: "Wipro_Elite_Interview_Experience_3.pdf",
    logoSub: "ELITE TRACK",
    headerPrefix: "WIPRO ELITE",
    headerShort: "EXPERIENCE 3",
    pdfSubject: "Wipro Elite Interview Experience 3 - Questions Only",
    footerBottom: "BEENEXT  |  Wipro Elite Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  WIPRO ELITE",
    title: "Wipro Elite Interview Experience 3",
    subtitle: "Project Engineer  |  Ajith Kumar Reddy (Vel Tech, Chennai)  |  CoCubes",
    reportTypeBadge: "VERIFIED GFG REPORT  |  3 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "3", label: "ROUNDS REPORTED" },
      { value: "100 to 120m", label: "COCUBES OA" },
      { value: "60 min", label: "VOICE TEST" },
      { value: "20 to 30m", label: "SUPSET BDR" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks (historical report). Candidate: Ajith Kumar Reddy, B.Tech CSE, Vel Tech Chennai (applied on-campus via Superset; 3 to 4 month end-to-end timeline). Covers CoCubes 2-hour OA (Aptitude + Essay + 2 Coding), 60-min Voice Assessment, and 20 to 30 min Superset Business Discussion (Python, SQL, ML, Data Science, projects, HR). Candidate was SELECTED. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "we3-ov", num: "01", label: "Candidate Profile & Timeline", meta: "Selected", isActual: true },
      { id: "we3-oa", num: "02", label: "Rounds 1 & 2: CoCubes & Voice", meta: "Reported", isActual: true },
      { id: "we3-intv", num: "03", label: "Round 3: Business Discussion", meta: "8 Areas", isActual: true },
      { id: "we3-pr", num: "04", label: "Practice: Python, SQL, ML & Voice", meta: "Practice", isActual: false },
      { id: "we3-src", num: "05", label: "Checklist & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "we3-ov",
        num: "1",
        title: "Candidate Profile & Overall Timeline",
        subtitle: "Vel Tech Chennai on-campus Project Engineer drive via Superset",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Candidate", "Ajith Kumar Reddy (B.Tech CSE, Vel Tech, Chennai)"],
              ["Company / Role", "Wipro - Project Engineer (Elite track)"],
              ["Portal & Hiring Mode", "On-campus via Superset portal"],
              ["Overall Timeline", "Roughly 3 to 4 months (OA -> couple weeks -> Voice -> ~1 month -> BDR)"],
              ["Elimination Policy", "All 3 rounds were elimination-based"],
              ["Reported Difficulty", "Intermediate | Verdict: Selected"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 3-Round CoCubes Elite Pipeline",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. CoCubes OA", sub: "100 to 120m" },
                { title: "2. Voice Test", sub: "60 min", accent: true },
                { title: "3. Superset BDR", sub: "20 to 30m" },
                { title: "Verdict", sub: "Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "we3-oa",
        num: "2",
        title: "Rounds 1 & 2: CoCubes OA & Voice Test",
        subtitle: "Full 2-hour technical screening followed by 1-hour spoken English test",
        forceNewCol: true,
        isActual: true,
        badge: "ROUNDS 1 & 2",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Duration & Platform", "Reported Sections"],
            widths: [24, 24, 52],
            rows: [
              [
                "R1. Online Assessment",
                "100 to 120 min | CoCubes",
                "S1: Aptitude (Logical Reasoning, Quant, Verbal English). S2: Written communication essay. S3: 2 Coding questions (C, C++, Java, or Python; Arrays & Strings emphasized in advice).",
              ],
              [
                "R2. Voice Assessment",
                "60 min | Online Audio",
                "Read & speak, listen & speak, short Q&A conversations, fill-in-the-blanks, sentence correction, and a free-speech task assessing pronunciation, fluency, and clarity.",
              ],
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "CANDIDATE QUESTION TO PANEL",
            text: "At the end of the BDR, the candidate asked about the day-to-day responsibilities and activities expected of a Project Engineer.",
          },
        ],
      },
      {
        id: "we3-intv",
        num: "3",
        title: "Round 3: Superset Business Discussion Topics",
        subtitle: "Single interviewer | 20 to 30 min | Resume-driven Tech + HR",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL AREAS (8)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Quick self-introduction." },
              { num: "Q2", subLabel: "Resume", text: "Detailed walkthrough of final-year project, internships, and certifications." },
              { num: "Q3", subLabel: "Python", text: "Python programming questions aligned to skills listed on resume (verbatim prompts undisclosed)." },
              { num: "Q4", subLabel: "SQL", text: "SQL querying and database questions (verbatim prompts undisclosed)." },
              { num: "Q5", subLabel: "ML & Data Science", text: "Machine learning and data science conceptual questions (verbatim prompts undisclosed)." },
              { num: "Q6", subLabel: "HR - Background", text: "Questions on education background and challenges faced during projects." },
              { num: "Q7", subLabel: "HR - Fit", text: "What are your strengths and weaknesses?" },
              { num: "Q8", subLabel: "HR - Interest", text: "Why are you interested in Wipro and the Project Engineer role?" },
            ],
          },
        ],
      },
      {
        id: "we3-pr",
        num: "4",
        title: "Additional Practice: Python, SQL & ML/DS",
        subtitle: "Separately labeled practice aligned to reported domains (NO answers/hints)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Python", text: "Contrast Python dict comprehension with list comprehension by memory and lookup speed." },
              { num: "P2", subLabel: "ML", text: "Explain overfitting vs underfitting and contrast L1 (Lasso) and L2 (Ridge) regularization penalties." },
              { num: "P3", subLabel: "Data Science", text: "When evaluating an imbalanced fraud classifier, why are precision, recall, and F1 preferred over raw accuracy?" },
              { num: "P4", subLabel: "Voice Prep", text: "Practice speaking clearly for 60 seconds on a real-world tech challenge with steady pacing and zero filler pauses." },
            ],
          },
          {
            type: "codingSpec",
            spec: {
              title: "P5. First Non-Repeating Character (String Practice)",
              tag: "PRACTICE - STRING",
              statement: "Aligned to candidate's Arrays & Strings prep note. Given a string S, print the first character occurring exactly once, or '-1' if none exists.",
              rules: ["Input: Single string S.", "Output: Single character or '-1'."],
              constraints: ["1 <= |S| <= 10^5"],
              samples: [
                { label: "Sample 1", input: "wiproelite", output: "w" },
                { label: "Sample 2", input: "aabbcc", output: "-1" },
              ],
            },
          },
        ],
      },
      {
        id: "we3-src",
        num: "5",
        title: "Verified Source Link",
        subtitle: "Ajith Kumar Reddy Wipro Elite record",
        fillCol0: true,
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/company-name-interview-experience-for-job-title-100/"],
            ],
          },
        ],
      },
    ],
  },

  // 4. Wipro Elite Interview Experience 4 (NTH)
  {
    filename: "Wipro_Elite_Interview_Experience_4.pdf",
    logoSub: "ELITE NTH",
    headerPrefix: "WIPRO ELITE",
    headerShort: "EXPERIENCE 4",
    pdfSubject: "Wipro Elite Interview Experience 4 - Questions Only",
    footerBottom: "BEENEXT  |  Wipro Elite Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  WIPRO ELITE",
    title: "Wipro Elite Interview Experience 4",
    subtitle: "Elite National Talent Hunt  |  AMCAT 128-Min OA  |  On-Campus",
    reportTypeBadge: "VERIFIED GFG REPORT  |  ECE TO IT  |  SELECTED",
    coverStats: [
      { value: "128 min", label: "AMCAT OA TOTAL" },
      { value: "2 Coding", label: "PAIR SUM + FREQ" },
      { value: "30 min", label: "BIZ DISCUSSION" },
      { value: "Selected", label: "ECE BRANCH" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks (historical Elite NTH report; dates removed). Discloses exact AMCAT section counts & timers (22Q/18m Verbal, 14Q/14m LR, 16Q/16m Quant, 2Q/60m Coding, 20m Essay), 1.5 out of 2 coding solves, and a 30-min single-interviewer Business Discussion covering bond, relocation, ECE-to-IT, team-leader 5-member/7-day scenario, C++ memory/stack/heap, Python tuple, character count, and reverse-difference problem. Selected. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "we4-ov", num: "01", label: "Overview & Exact 128m AMCAT Split", meta: "Selected", isActual: true },
      { id: "we4-intv", num: "02", label: "Reported Business Discussion Qs", meta: "10 Qs", isActual: true },
      { id: "we4-code", num: "03", label: "Reported OA & Interview Code Specs", meta: "4 Specs", isActual: false },
      { id: "we4-src", num: "04", label: "Practice & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "we4-ov",
        num: "1",
        title: "Overview & Exact 128-Min AMCAT Breakdown",
        subtitle: "Elite National Talent Hunt on-campus drive (PPT -> Shortlist -> AMCAT -> BDR)",
        isActual: true,
        badge: "128 MIN TOTAL",
        blocks: [
          {
            type: "table",
            headers: ["AMCAT Section", "Questions", "Duration", "Reported Notes"],
            widths: [24, 15, 14, 47],
            rows: [
              ["Verbal Ability", "22 Qs", "18 min", "Medium overall difficulty."],
              ["Logical Reasoning", "14 Qs", "14 min", "1 minute per question pace."],
              ["Quantitative Aptitude", "16 Qs", "16 min", "1 minute per question pace."],
              ["Coding", "2 Qs", "60 min", "Q1: Pair-sum indices in array. Q2: Difference between max & min element frequencies. (Others got char count / toggle case.) Candidate solved 1.5 out of 2."],
              ["Essay Writing", "1 Essay", "20 min", "Written communication evaluation."],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported Elite NTH Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "PPT + Screen", sub: "Resume" },
                { title: "AMCAT OA", sub: "128m (5 Parts)", accent: true },
                { title: "Superset BDR", sub: "30m Tech+HR" },
                { title: "Verdict", sub: "Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "we4-intv",
        num: "2",
        title: "Reported Business Discussion Questions (30m)",
        subtitle: "Single interviewer covering HR, scenario, C++, Python, and 2 coding tasks",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (10)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Introduce yourself." },
              { num: "Q2", subLabel: "Bond", text: "Are you aware of the bond and ready to sign it?" },
              { num: "Q3", subLabel: "HR", text: "Are you willing to relocate? Do you have any active backlog or educational gap?" },
              { num: "Q4", subLabel: "Branch Switch", text: "You are from the ECE branch — why are you choosing an IT job?" },
              { num: "Q5", subLabel: "Scenario", text: "What are the qualities of a team leader? Suppose you lead 5 members to deliver a project in 7 days — how will you manage it?" },
              { num: "Q6", subLabel: "C++ Memory", text: "Explain static vs dynamic memory allocation, stack vs heap memory, and how to release unused memory." },
              { num: "Q7", subLabel: "Live Coding", text: "Write code to count the number of characters and alphabets in a given string." },
              { num: "Q8", subLabel: "Project", text: "Explain your recent project (brief intro, technologies used, and challenges faced)." },
              { num: "Q9", subLabel: "Python", text: "What is a tuple in Python? Why and where is it used?" },
              { num: "Q10", subLabel: "Coding Logic", text: "Explain the logic to print the difference between a number and the reverse of that number." },
            ],
          },
        ],
      },
      {
        id: "we4-code",
        num: "3",
        title: "Reconstructed Specs for Reported Coding Tasks",
        subtitle: "Questions-only specs for disclosed OA + Interview problems (NO solutions)",
        forceNewPage: true,
        isActual: false,
        badge: "4 SPECS",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "OA Q1 Spec: Array Pair Sum Indices",
              tag: "REPORTED OA",
              statement: "Given an integer array A of length N and a target sum T, return 0-based indices (i, j) with i < j such that A[i] + A[j] == T.",
              rules: ["Input: N, T on line 1; N integers on line 2.", "Output: 'i j' or '-1'."],
              constraints: ["2 <= N <= 10^5"],
              samples: [{ label: "Sample 1", input: "4 9\n2 7 11 15", output: "0 1" }],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "OA Q2 Spec: Max Minus Min Frequency Difference",
              tag: "REPORTED OA",
              statement: "Given an array A of N integers, find the difference between the highest element frequency and the lowest non-zero element frequency.",
              rules: ["Input: N on line 1; N integers on line 2.", "Output: Single non-negative integer."],
              constraints: ["1 <= N <= 10^5"],
              samples: [{ label: "Sample 1", input: "6\n1 1 1 2 2 3", output: "2" }],
            },
          },
        ],
      },
      {
        id: "we4-src",
        num: "4",
        title: "Interview Coding Specs & Verified Source Link",
        subtitle: "Q7 & Q10 reconstructed specs + original report record",
        forceNewCol: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Q7 Spec: Count Characters & Alphabets",
              tag: "INTERVIEW TASK",
              statement: "Given a line of text S, print the total character count (excluding newline) and the count of ASCII alphabetic letters (A to Z, a to z).",
              rules: ["Output: Two integers separated by a space."],
              constraints: ["1 <= |S| <= 10^4"],
              samples: [{ label: "Sample 1", input: "Wipro-123!", output: "10 5" }],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "Q10 Spec: Difference of Number and Its Reverse",
              tag: "INTERVIEW TASK",
              statement: "Given a non-negative integer N, reverse its decimal digits to form R and print N - R (or absolute difference if requested).",
              rules: ["Output: Integer N - R."],
              constraints: ["0 <= N <= 10^9"],
              samples: [{ label: "Sample 1", input: "521", output: "396" }],
            },
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/wipro-elite-national-talent-hunt-interview-experience-on-campus/"],
            ],
          },
        ],
      },
    ],
  },

  // 5. Wipro Elite Interview Experience 5 (NTH)
  {
    filename: "Wipro_Elite_Interview_Experience_5.pdf",
    logoSub: "ELITE NTH",
    headerPrefix: "WIPRO ELITE",
    headerShort: "EXPERIENCE 5",
    pdfSubject: "Wipro Elite Interview Experience 5 - Questions Only",
    footerBottom: "BEENEXT  |  Wipro Elite Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  WIPRO ELITE",
    title: "Wipro Elite Interview Experience 5",
    subtitle: "Elite National Talent Hunt  |  128-Min OA  |  25-Min BDR",
    reportTypeBadge: "VERIFIED GFG REPORT  |  2 ROUNDS  |  RESULT AWAITED",
    coverStats: [
      { value: "128 min", label: "OA DURATION" },
      { value: "60 min", label: "2 CODING PROBS" },
      { value: "25 min", label: "BDR INTERVIEW" },
      { value: "Awaited", label: "OUTCOME" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks (historical Elite NTH report). Covers 128-min Online Assessment (48m Aptitude/LR/Verbal + 20m Essay + 60m 2 Coding in Java/C/C++/Python) and 25-min Business Discussion (bond, relocate, primes 1 to N, QuickSort logic & complexity, Quick vs Bubble Sort, DS types, C vs DBMS integration, complexity calculation, JEE Mains/CGPA). Final result was awaited. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "we5-ov", num: "01", label: "Overview & 128m OA Sections", meta: "Reported", isActual: true },
      { id: "we5-intv", num: "02", label: "Round 2: Business Discussion Qs", meta: "12 Qs", isActual: true },
      { id: "we5-pr", num: "03", label: "Specs & Practice: Primes, QS & DBMS", meta: "Practice", isActual: false },
      { id: "we5-src", num: "04", label: "Checklist & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "we5-ov",
        num: "1",
        title: "Overview & Round 1 Online Assessment",
        subtitle: "Registration -> 128-min OA -> Business Discussion -> LOI -> Offer",
        isActual: true,
        badge: "128 MIN OA",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Duration", "Reported Scope"],
            widths: [26, 16, 58],
            rows: [
              ["S1. Aptitude, LR & Verbal", "48 min", "Combined Logical, Quantitative, and English Verbal assessment."],
              ["S2. Written Comm Test", "20 min", "Essay writing evaluation."],
              ["S3. Online Programming", "60 min", "2 coding programs (allowed languages: Java, C, C++, or Python)."],
              ["R2. Business Discussion", "25 min", "Candidate's session lasted 25m (typical 30 to 60m). Result awaited."],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported Elite NTH Selection Path",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "Portal Reg", sub: "Wipro Elite" },
                { title: "1. OA (128m)", sub: "48+20+60 min", accent: true },
                { title: "2. BDR (25m)", sub: "Tech + HR" },
                { title: "LOI / Offer", sub: "Awaited", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "we5-intv",
        num: "2",
        title: "Round 2: Reported Business Discussion Questions",
        subtitle: "25-minute combined Technical and HR interview (NO answers provided)",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (12)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Introduce yourself." },
              { num: "Q2", subLabel: "Bond", text: "Are you aware of the Wipro bond, and will you sign it?" },
              { num: "Q3", subLabel: "HR", text: "Are you willing to relocate?" },
              { num: "Q4", subLabel: "Coding", text: "Explain the program and logic to find all prime numbers from 1 to N." },
              { num: "Q5", subLabel: "Project", text: "Explain your project." },
              { num: "Q6", subLabel: "Algorithms", text: "Explain the logic and time complexity of Quick Sort." },
              { num: "Q7", subLabel: "Comparison", text: "Which sorting method is faster: Quick Sort or Bubble Sort?" },
              { num: "Q8", subLabel: "DSA", text: "What are the different types of data structures?" },
              { num: "Q9", subLabel: "C & DBMS", text: "What is the difference between C and DBMS, and how can we combine and use C with DBMS?" },
              { num: "Q10", subLabel: "Complexity", text: "Explain how time complexity is calculated." },
              { num: "Q11", subLabel: "Internship", text: "Have you done any internships?" },
              { num: "Q12", subLabel: "Academics", text: "What were your JEE Mains score, B.Tech subjects, and CGPA?" },
            ],
          },
        ],
      },
      {
        id: "we5-pr",
        num: "3",
        title: "Reconstructed Spec & Additional Practice",
        subtitle: "Practice aligned to Q4, Q6, and Q9 (NO answers, hints, or solution code)",
        forceNewPage: true,
        isActual: false,
        badge: "PRACTICE",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Q4 Spec: Prime Numbers from 1 to N",
              tag: "INTERVIEW TASK",
              statement: "Given integer N, print all prime numbers between 1 and N inclusive in ascending order.",
              rules: ["Input: Integer N.", "Output: Space-separated primes, or 'NONE' if N < 2."],
              constraints: ["1 <= N <= 10^6"],
              samples: [{ label: "Sample 1", input: "15", output: "2 3 5 7 11 13" }],
            },
          },
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Sorting", text: "Describe an input distribution that triggers Quick Sort's O(n^2) worst case and explain mitigation strategies." },
              { num: "P2", subLabel: "C + DBMS", text: "Describe the role of database client libraries or ODBC/C connectors when executing parameterized queries from C." },
              { num: "P3", subLabel: "Complexity", text: "Contrast Big-O, Big-Theta, and Big-Omega notation when characterizing an algorithm's growth rate." },
            ],
          },
        ],
      },
      {
        id: "we5-src",
        num: "4",
        title: "Checklist & Verified Source Link",
        subtitle: "Historical Elite NTH verification record",
        forceNewCol: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Prepare sorting trade-offs, prime-generation logic, and exact Big-O analysis.",
              "Keep exact academic metrics (CGPA, exam ranks) ready for quick verification questions.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/wipro-elite-national-talent-hunt-interview-experience-on-campus-2022/"],
            ],
          },
        ],
      },
    ],
  },
];
