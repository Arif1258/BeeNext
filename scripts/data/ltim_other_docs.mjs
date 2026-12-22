/**
 * LTIMindtree Software Engineer 1 (Historical Pre-Merger LTI)
 * LTIMindtree Java Developer Trainee 1 (Off-Campus, Jaipur)
 * LTIMindtree Fresher 1 (On-Campus, 120m OA)
 * Verified verbatim from GeeksforGeeks.
 * Strictly NO dates, months, or years anywhere outside verbatim source URLs.
 * Strictly QUESTIONS ONLY (no answers, solutions, hints, correct options, or solution code).
 */

export const LTIM_OTHER_DOCS = [
  // 10. LTIMindtree Software Engineer Interview Experience 1 (Historical Pre-Merger LTI)
  {
    filename: "LTIMindtree_Software_Engineer_Interview_Experience_1.pdf",
    logoSub: "SOFTWARE ENG",
    headerPrefix: "LTIMINDTREE SE",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "LTIMindtree Software Engineer Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  LTIMindtree SE Series (Historical LTI)  |  Questions Only",
    categoryLabel: "COMPANY PREPARATION SERIES  |  HISTORICAL LTI (NOW LTIMINDTREE)",
    title: "LTIMindtree Software Engineer Interview Experience 1",
    subtitle: "Historical Pre-Merger LTI Campus Drive  |  L0 / L1 / L2 Level Hiring  |  Rapid-Fire Tech",
    reportTypeBadge: "HISTORICAL LTI REPORT  |  5 ROUNDS  |  SELECTED (LEVEL 1)",
    coverStats: [
      { value: "L0/L1/L2", label: "HIRING LEVELS" },
      { value: "2 Coding", label: "STRING + DP" },
      { value: "18 to 20 Qs", label: "RAPID-FIRE" },
      { value: "Level 1", label: "SELECTED + LOI" },
    ],
    noticeTitle: "HISTORICAL PRE-MERGER LTI PROCESS NOTICE",
    noticeText:
      "Verified from GeeksforGeeks. IMPORTANT: This experience relates strictly to the FORMER LTI (Larsen & Toubro Infotech) campus recruitment process BEFORE its merger with Mindtree (now LTIMindtree). Do NOT treat this as a guaranteed current LTIMindtree hiring pattern. Features L0/L1/L2 level mapping driven by Aptitude + Coding scores, 18 to 20 rapid-fire technical questions (20 to 25 min), and ~20-min HR. Candidate solved 1 full + 3 of 10 DP cases -> SELECTED at Level 1 with LOI. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "lse1-ov", num: "01", label: "Historical Context & L0/L1/L2 Map", meta: "Pre-Merger", isActual: true },
      { id: "lse1-oa", num: "02", label: "Rounds 1 to 3: Apti, Comm & Coding", meta: "3 Stages", isActual: true },
      { id: "lse1-tech", num: "03", label: "Round 4: Rapid-Fire Tech (18 Qs)", meta: "20-25m", isActual: true },
      { id: "lse1-hr", num: "04", label: "Round 5: HR (8 Items) & SQL Practice", meta: "~20m HR", isActual: true },
      { id: "lse1-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "lse1-ov",
        num: "1",
        title: "Historical Context & Level Mapping",
        subtitle: "Former LTI pre-merger fresher hiring tiers (not guaranteed current pattern)",
        isActual: true,
        badge: "LEVEL 1 LOI",
        blocks: [
          {
            type: "table",
            headers: ["Level / Aspect", "Disclosed Former LTI Rule"],
            widths: [28, 72],
            rows: [
              ["Historical Era", "Former LTI (Larsen & Toubro Infotech) prior to merger with Mindtree"],
              ["Prior vs This Drive", "Previously hired Levels 1, 2, 3; this campus drive hired Levels 0, 1, 2"],
              ["Level 2 Mapping", "Solved both coding questions + strong interviews"],
              ["Level 1 Mapping", "Solved 1 full coding question + partial second (candidate: 1 full + 3 of 10 DP cases)"],
              ["Level 0 Mapping", "Strong aptitude score even with 0 coding problems solved (intake-dependent)"],
              ["Final Outcome", "Selected at Level 1; Letter of Intent (LOI) issued a few weeks later"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Former LTI 5-Round Level-Mapped Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. Aptitude", sub: "MCQ (Elim.)" },
                { title: "2. Comm", sub: "Threshold Only", accent: true },
                { title: "3. Coding", sub: "String + DP" },
                { title: "4. Tech", sub: "18 to 20 Rapid" },
                { title: "5. HR", sub: "~20m -> L1 LOI", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "lse1-oa",
        num: "2",
        title: "Rounds 1 to 3: Pre-Interview Rounds",
        subtitle: "Aptitude scoring, non-elimination communication, and level-determining coding",
        forceNewCol: true,
        isActual: true,
        badge: "ROUNDS 1 to 3",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Rule", "Disclosed Details"],
            widths: [22, 18, 60],
            rows: [
              ["1. Aptitude & LR", "Elimination", "Easy-to-medium MCQs (aptitude, logic, reasoning); heavy elimination; score fed L0/L1/L2 mapping."],
              ["2. Communication", "Threshold", "Compulsory, non-elimination, excluded from final score: listening paragraph Qs + grammar fill-in-the-blanks."],
              ["3. Coding (2 Qs)", "Tier Driver", "10 test cases each: (1) Easy String question (solved fully); (2) Dynamic Programming question (3 of 10 test cases passed). Exact statements undisclosed."],
            ],
          },
        ],
      },
      {
        id: "lse1-tech",
        num: "3",
        title: "Round 4: Rapid-Fire Technical (20 to 25 min)",
        subtitle: "18 disclosed rapid-fire questions (answers stripped strictly!)",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (18)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "DSA", text: "Which is faster: Linear Search or Binary Search?" },
              { num: "T2", subLabel: "Follow-up", text: "Follow-up: Why? (Justify in terms of time complexity.)" },
              { num: "T3", subLabel: "DSA", text: "State the differences between Stack and Queue." },
              { num: "T4", subLabel: "DSA", text: "What is Dequeue / Deque (double-ended queue)?" },
              { num: "T5", subLabel: "Language", text: "Which programming language do you code in? (Candidate chose C++.)" },
              { num: "T6", subLabel: "C++ Trivia", text: "How many keywords are there in C++?" },
              { num: "T7", subLabel: "Sorting", text: "Explain Bubble Sort briefly." },
              { num: "T8", subLabel: "OOPs", text: "Explain polymorphism." },
              { num: "T9", subLabel: "OOPs", text: "Name the types of polymorphism." },
              { num: "T10", subLabel: "OOPs", text: "State differences between method overloading and method overriding." },
              { num: "T11", subLabel: "C++ OOP", text: "List the types of inheritance in C++." },
              { num: "T12", subLabel: "OOPs", text: "What is a constructor?" },
              { num: "T13", subLabel: "OOPs", text: "What is a destructor?" },
              { num: "T14", subLabel: "C++ OOP", text: "Can a destructor be overloaded?" },
              { num: "T15", subLabel: "SQL", text: "Do you know SQL?" },
              { num: "T16", subLabel: "SQL", text: "State the differences between DROP, TRUNCATE, and DELETE." },
              { num: "T17", subLabel: "SQL", text: "Why is the HAVING clause used?" },
              { num: "T18", subLabel: "SQL Live", text: "Read out a SQL query combining WHERE, GROUP BY, and HAVING." },
            ],
          },
        ],
      },
      {
        id: "lse1-hr",
        num: "4",
        title: "Round 5: HR (~20 min) & SQL Drill",
        subtitle: "8 reported HR items (incl. project follow-up) + SQL schema (NO solutions)",
        forceNewPage: true,
        isActual: true,
        badge: "HR (8) + SPEC",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "H1", subLabel: "Intro", text: "Introduce yourself." },
              { num: "H2", subLabel: "Career", text: "Why did you choose engineering?" },
              { num: "H3", subLabel: "Branch", text: "Why ECE? (Candidate's degree branch.)" },
              { num: "H4", subLabel: "Project", text: "Final-year project? Follow-up: your contribution?" },
              { num: "H5", subLabel: "Family", text: "Tell me about your family." },
              { num: "H6", subLabel: "Certs", text: "Do you hold any certifications?" },
              { num: "H7", subLabel: "Mobility", text: "Open to all locations and technologies?" },
              { num: "H8", subLabel: "Closing", text: "Any questions? (Asked about fresher training tech.)" },
            ],
          },
          {
            type: "sqlSpec",
            spec: {
              title: "Practice Schema for T18 (NOT Reported Verbatim)",
              tag: "PRACTICE SQL",
              context: "Construct WHERE + GROUP BY + HAVING query independently.",
              tables: [
                {
                  headers: ["order_id", "region", "status", "amount"],
                  widths: [20, 26, 26, 28],
                  rows: [["1", "West", "PAID", "1200"], ["2", "East", "CANCEL", "500"]],
                },
              ],
              requirements: ["Filter PAID orders, group by region, keep total > 1500."],
              expectedCols: "region | total_amount",
            },
          },
        ],
      },
      {
        id: "lse1-src",
        num: "5",
        title: "Verification & Source Link",
        subtitle: "Former LTI pre-merger source record",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform / Status", "GeeksforGeeks (directly fetched, HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/ltimindtree-interview-experience-for-software-engineer-2/"],
            ],
          },
        ],
      },
    ],
  },

  // 11. LTIMindtree Java Developer Trainee Interview Experience 1
  {
    filename: "LTIMindtree_Java_Developer_Trainee_Interview_Experience_1.pdf",
    logoSub: "JAVA TRAINEE",
    headerPrefix: "LTIMINDTREE JDT",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "LTIMindtree Java Developer Trainee Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  LTIMindtree Java Trainee Series  |  Questions Only",
    categoryLabel: "COMPANY PREPARATION SERIES  |  JAVA DEVELOPER TRAINEE",
    title: "LTIMindtree Java Developer Trainee Interview Experience 1",
    subtitle: "Off-Campus (Jaipur)  |  7-Section OA (135 min)  |  Spring Boot & Histogram",
    reportTypeBadge: "VERIFIED GFG REPORT  |  3 ROUNDS  |  OUTCOME UNDISCLOSED",
    coverStats: [
      { value: "7 Parts", label: "135 MIN OA" },
      { value: "40-45m", label: "MS TEAMS TECH" },
      { value: "20 min", label: "HR INTERVIEW" },
      { value: "Jaipur", label: "OFF-CAMPUS" },
    ],
    noticeTitle: "CANDIDATE PROFILE & SOURCE NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (off-campus Java Developer Trainee drive, Jaipur). Candidate background: 3-month Salesforce Intern at IBirds Software Services. Features a 7-section timed OA (135 min total incl. AI camera communication & Largest Rectangle in Histogram coding), 40 to 45-min MS Teams Technical Interview (15 days later; Spring Bean Lifecycle, DI, REST API, Pascal's Triangle), and 20-min HR Interview (2 days later). Note: header reads 'Role Offered: Graduate Trainee - Java Developer Trainee' without an explicit final verdict sentence. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ljd1-ov", num: "01", label: "Overview & Candidate Profile", meta: "Off-Campus", isActual: true },
      { id: "ljd1-oa", num: "02", label: "Round 1: 7-Section OA (135 min)", meta: "7 Parts", isActual: true },
      { id: "ljd1-intv", num: "03", label: "Rounds 2 & 3: Tech & HR Questions", meta: "11 Qs", isActual: true },
      { id: "ljd1-pr", num: "04", label: "Histogram & Pascal Specs", meta: "Specs", isActual: false },
      { id: "ljd1-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ljd1-ov",
        num: "1",
        title: "Overview & Candidate Profile",
        subtitle: "Off-campus Graduate Trainee - Java Developer Trainee (Jaipur)",
        isActual: true,
        badge: "OFF-CAMPUS",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Role / Location", "Graduate Trainee - Java Developer Trainee (Jaipur, India)"],
              ["Candidate Background", "Salesforce Intern at IBirds Software Services (3 months exp.)"],
              ["Round Gaps", "OA -> Tech: 15 days  |  Tech -> HR: 2 days"],
              ["Tech Platform / Time", "Microsoft Teams video call (40 to 45 minutes)"],
              ["Extra Round Note", "Report mentions some candidates face an extra Managerial AI round"],
              ["Explicit Verdict", "Role listed as 'Role Offered'; no separate explicit final-email sentence"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 3-Round Off-Campus JDT Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. 7-Part OA", sub: "135m + Hist.", accent: true },
                { title: "Gap", sub: "15 Days" },
                { title: "2. Tech Round", sub: "40-45m Spring" },
                { title: "3. HR Round", sub: "20m Fit", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "ljd1-oa",
        num: "2",
        title: "Round 1: 7-Section Timed OA (135 min)",
        subtitle: "Individual section timers covering aptitude, AI camera, and coding",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Size / Time", "Disclosed Topics"],
            widths: [27, 20, 53],
            rows: [
              ["1. Quant Aptitude", "10 Q / 10m", "Time & Work, Profit & Loss, Simple Interest, Speed & Distance, Pipes & Cisterns (intermediate)."],
              ["2. Logical Reasoning", "10 Q / 10m", "Blood relations, Directions, and Syllogisms (some time-consuming)."],
              ["3. Verbal Ability", "10 Q / 10m", "Error detection, sentence correction, basic tenses (easy)."],
              ["4. Technical MCQs", "20 Q / 20m", "Basic coding & theory across DBMS, OOPs, OS, Computer Networks."],
              ["5. Writing Task", "1 / 10m", "Short paragraph (~200 words; topic undisclosed)."],
              ["6. AI Communication", "20 min", "Camera-recorded situational/personality prompts (AI checks tone, confidence, body language)."],
              ["7. Coding Round", "1 Q / 45m", "Medium array/stack problem: Largest Rectangle in Histogram."],
            ],
          },
        ],
      },
      {
        id: "ljd1-intv",
        num: "3",
        title: "Rounds 2 & 3: Reported Tech & HR Questions",
        subtitle: "Spring Boot, C++ memory management, Pascal's Triangle, projects & HR fit",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (11)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Intro", text: "Give a brief introduction including certifications and technical skills." },
              { num: "T2", subLabel: "Databases", text: "Explain the difference between SQL and NoSQL databases." },
              { num: "T3", subLabel: "Spring", text: "What are the Spring Bean lifecycle phases and what is Dependency Injection?" },
              { num: "T4", subLabel: "Spring Boot", text: "What are the steps to create a REST API using Spring Boot?" },
              { num: "T5", subLabel: "C++", text: "What is smart memory management in C++ (smart pointers), and explain polymorphism?" },
              { num: "T6", subLabel: "Live Coding", text: "Print Pascal's Triangle pattern (candidate presented brute force then optimized)." },
              { num: "T7", subLabel: "Projects", text: "Walk through any 2 of your major recent technical projects." },
              { num: "H1", subLabel: "HR Intro", text: "Tell me something about yourself." },
              { num: "H2", subLabel: "HR Goals", text: "Why do you want to join LTIMindtree, and where do you see yourself in 5 years?" },
              { num: "H3", subLabel: "HR Profile", text: "What are your greatest strengths and weaknesses, and how do you overcome weaknesses?" },
              { num: "H4", subLabel: "HR Mobility", text: "Are you open to relocation and flexible working hours?" },
            ],
          },
        ],
      },
      {
        id: "ljd1-pr",
        num: "4",
        title: "Reconstructed Coding Specs",
        subtitle: "Verified I/O specs for OA Coding & T6 Pascal's Triangle (NO solutions)",
        forceNewCol: true,
        isActual: false,
        badge: "SPECS (2)",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Spec for OA Q: Largest Rectangle in Histogram",
              tag: "REPORTED TASK",
              statement: "Given N bar heights (width = 1), return maximum rectangular area.",
              rules: [],
              constraints: ["1 <= N <= 10^5", "0 <= H[i] <= 10^4"],
              samples: [{ label: "S1", input: "6\n2 1 5 6 2 3", output: "10" }],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "Spec for T6: Pascal's Triangle (N Rows)",
              tag: "REPORTED TASK",
              statement: "Given N, print the first N rows of Pascal's Triangle where each interior value sums the two values above it.",
              rules: ["Row i (0-indexed) has i + 1 integers."],
              constraints: ["1 <= N <= 30"],
              samples: [{ label: "S1", input: "4", output: "1\n1 1\n1 2 1\n1 3 3 1" }],
            },
          },
        ],
      },
      {
        id: "ljd1-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/company-name-interview-experience-for-job-title-140/"],
            ],
          },
        ],
      },
    ],
  },

  // 12. LTIMindtree Fresher Interview Experience 1
  {
    filename: "LTIMindtree_Fresher_Interview_Experience_1.pdf",
    logoSub: "FRESHER",
    headerPrefix: "LTIMINDTREE FRESHER",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "LTIMindtree Fresher Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  LTIMindtree Fresher Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  LTIMINDTREE FRESHER",
    title: "LTIMindtree Fresher Interview Experience 1",
    subtitle: "On-Campus Fresher  |  120m 6-Section OA  |  In-Person Tech + Online HR",
    reportTypeBadge: "VERIFIED GFG REPORT  |  3 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "3", label: "ROUNDS REPORTED" },
      { value: "120 min", label: "6-PART OA" },
      { value: "3 Coding", label: "IN-PERSON TR" },
      { value: "Selected", label: "FINAL VERDICT" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical on-campus fresher report). Three rounds: 120-minute 6-section Online Assessment (24-hour completion window), ~30-minute in-person Technical Interview at LTIMindtree's office (originally scheduled online, ~2 months after OA), and 5 to 7-minute online HR Interview. Includes the exact word-frequency sample and star-pyramid shape reported. Result: SELECTED. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "lfr1-ov", num: "01", label: "Overview & 3-Round Pipeline", meta: "Selected", isActual: true },
      { id: "lfr1-oa", num: "02", label: "Round 1: 120-min OA (6 Sections)", meta: "24h Window", isActual: true },
      { id: "lfr1-tech", num: "03", label: "Round 2: In-Person Tech (16 Qs)", meta: "~30 min", isActual: true },
      { id: "lfr1-hr", num: "04", label: "Round 3: HR (9 Qs) & Coding Specs", meta: "5-7m HR", isActual: true },
      { id: "lfr1-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "lfr1-ov",
        num: "1",
        title: "Overview & Hiring Structure",
        subtitle: "On-campus fresher drive with hybrid offline office technical interview",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Role", "LTIMindtree - Fresher (On-Campus)"],
              ["Round 1 (OA)", "120 minutes total across 6 sections (24-hour completion window)"],
              ["Round 2 (Tech)", "~30 min, in-person at LTIMindtree office (shifted from online; ~2-month gap)"],
              ["Round 3 (HR)", "5 to 7 minutes, online conversational interview"],
              ["Final Outcome", "Selected"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported On-Campus Fresher Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. Online OA", sub: "120m / 6 Parts" },
                { title: "2. Office TR", sub: "~30m In-Person", accent: true },
                { title: "3. Online HR", sub: "5-7m Conv." },
                { title: "Verdict", sub: "Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "lfr1-oa",
        num: "2",
        title: "Round 1: 120-Minute Online Assessment",
        subtitle: "Six sections completed within a 24-hour access window",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Duration", "Focus Area"],
            widths: [40, 18, 42],
            rows: [
              ["English Comprehension", "15 min", "Reading and comprehension"],
              ["Logical Ability", "15 min", "Logical reasoning"],
              ["Quantitative Ability", "15 min", "Numerical aptitude"],
              ["Computer Programming", "35 min", "Programming fundamentals & coding"],
              ["Computer Science", "20 min", "DBMS, OS, Networks, OOPs, DSA"],
              ["Spoken English", "20 min", "Spoken fluency & clarity"],
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "CUT-OFF OBSERVATION",
            text: "Advancing past Round 1 required clearing cut-off scores that reportedly varied by location.",
          },
        ],
      },
      {
        id: "lfr1-tech",
        num: "3",
        title: "Round 2: In-Person Technical (~30 min)",
        subtitle: "3 coding problems, Python/Java ratings, ML vs traditional & DBMS SQL task",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (16)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Warmup", text: "Where are you currently staying, and tell me about your family." },
              { num: "T2", subLabel: "Skills", text: "Favorite programming language (Python & Java) and rate yourself out of 10 in both." },
              { num: "T3", subLabel: "Coding", text: "Reverse the digits of a given number." },
              { num: "T4", subLabel: "Pattern", text: "Print increasing then decreasing star rows: 1, 2, 3, 4, 5, 4, 3, 2, 1 stars (max width 5)." },
              { num: "T5", subLabel: "Coding", text: "Given string S and word list arr, count occurrences of each word of arr inside S." },
              { num: "T6", subLabel: "OS", text: "What is the difference between a program and a process?" },
              { num: "T7", subLabel: "DSA / Py", text: "What is the difference between a list and an array?" },
              { num: "T8", subLabel: "Python", text: "What is the difference between a list and a tuple?" },
              { num: "T9", subLabel: "Python", text: "If a tuple is immutable, can we add new elements? If yes, how?" },
              { num: "T10", subLabel: "Python", text: "Do you know file handling in Python?" },
              { num: "T11", subLabel: "ML", text: "What is the difference between traditional programming and Machine Learning?" },
              { num: "T12", subLabel: "ML", text: "When is Machine Learning primarily used?" },
              { num: "T13", subLabel: "DBMS", text: "Rate yourself in DBMS (favorite subject)." },
              { num: "T14", subLabel: "SQL", text: "Given Table A (current student data) and Table B (updated student data), find the names of students who left the school." },
              { num: "T15", subLabel: "Learning", text: "What new technology would you like to learn after this?" },
              { num: "T16", subLabel: "Closing", text: "Do you have any questions for the interviewer?" },
            ],
          },
        ],
      },
      {
        id: "lfr1-hr",
        num: "4",
        title: "Round 3: HR (9 Qs) & Coding/SQL Specs",
        subtitle: "5 to 7m conversational HR + verified T5 example & SQL schema (NO solutions)",
        forceNewCol: true,
        isActual: true,
        badge: "HR + SPECS",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "H1", subLabel: "HR Intro", text: "Tell me about yourself (excluding projects)." },
              { num: "H2", subLabel: "College", text: "Why did you choose your college?" },
              { num: "H3", subLabel: "Hobbies", text: "Tell me about your hobbies (candidate mentioned watching movies)." },
              { num: "H4", subLabel: "Follow-up", text: "What movie have you watched recently?" },
              { num: "H5", subLabel: "Follow-up", text: "Tell me more about that movie." },
              { num: "H6", subLabel: "Behavior", text: "Have you faced any challenging situations, and how did you handle them?" },
              { num: "H7", subLabel: "Profile", text: "Define yourself in three words." },
              { num: "H8", subLabel: "Mobility", text: "Are you flexible with relocation?" },
              { num: "H9", subLabel: "Closing", text: "Do you have any questions for me?" },
            ],
          },
          {
            type: "codingSpec",
            spec: {
              title: "Original Reported Example for T5: Word Frequency",
              tag: "REPORTED EXAMPLE",
              statement: "Given space-separated string S and list arr, return the count of each word in arr occurring in S.",
              rules: ["Preserve order matching arr."],
              constraints: ["1 <= |arr| <= 10^4"],
              samples: [
                {
                  label: "Original Example",
                  input: 'S = "apple banana apple orange banana apple grape banana"\narr = ["apple", "banana", "orange", "grape"]',
                  output: "[3, 3, 1, 1]",
                },
              ],
            },
          },
          {
            type: "sqlSpec",
            spec: {
              title: "Practice Schema for T14: Students Who Left",
              tag: "RECONSTRUCTED SQL",
              context: "Table A holds prior/current roster; Table B holds updated roster (write query independently).",
              tables: [
                {
                  headers: ["Table A (id, name)", "Table B (id, name)"],
                  widths: [50, 50],
                  rows: [["1, Kabir", "1, Kabir"], ["2, Nisha", "3, Mira"]],
                },
              ],
              requirements: ["List names present in Table A that are missing from Table B."],
              expectedCols: "name",
            },
          },
        ],
      },
      {
        id: "lfr1-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/ltimindtree-interview-experience-2024-on-campus-fresher/"],
            ],
          },
        ],
      },
    ],
  },
];
