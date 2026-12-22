/**
 * Capgemini Exceller Interview Experiences 1 to 5
 * Verified verbatim from GeeksforGeeks.
 * Strictly NO dates, months, or years anywhere outside verbatim source URLs.
 * Strictly QUESTIONS ONLY (no answers, solutions, hints, correct options, or solution code).
 */

export const CAPGEMINI_EXCELLER_DOCS = [
  // =========================================================================
  // 1. Capgemini Exceller Interview Experience 1 (FREE)
  // =========================================================================
  {
    filename: "Capgemini_Exceller_Interview_Experience_1.pdf",
    logoSub: "EXCELLER TRACK",
    headerPrefix: "CAPGEMINI EXCELLER",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "Capgemini Exceller Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Capgemini Exceller Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CAPGEMINI EXCELLER",
    title: "Capgemini Exceller Interview Experience 1",
    subtitle: "Exceller Program  |  A4 / A4(P) / A5 Tracks  |  Hybrid Campus Drive",
    reportTypeBadge: "VERIFIED GFG REPORT  |  4 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "4", label: "ROUNDS REPORTED" },
      { value: "25Q / 25m", label: "TECH + PSEUDO" },
      { value: "4 Games", label: "COCUBES COGNITIVE" },
      { value: "25 to 30m", label: "INTERVIEW" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks. Preserves the candidate's Capgemini Exceller campus drive: CoCubes Round 1 (Technical Aptitude, Essay Writing, 4 Games), Coding round for A4(P)/A5 tiers (Array + Stack), Aspiring Minds communication assessment, and Superset virtual interview (25 to 30 min). Candidate was SELECTED. Exact OA coding statements, essay rubric, and verbatim pseudocode items were undisclosed; Section 4 practice items are separately labeled. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ce1-ov", num: "01", label: "Role Tiers & Hiring Pipeline", meta: "Selected", isActual: true },
      { id: "ce1-oa", num: "02", label: "Rounds 1 to 3: OA, Coding & Comm", meta: "Reported", isActual: true },
      { id: "ce1-intv", num: "03", label: "Round 4: Reported Interview Qs", meta: "9 Qs", isActual: true },
      { id: "ce1-pr", num: "04", label: "Practice: Pseudocode, Code & ML", meta: "Practice", isActual: false },
      { id: "ce1-src", num: "05", label: "Checklist & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ce1-ov",
        num: "1",
        title: "Role Tiers & Recruitment Overview",
        subtitle: "Capgemini Exceller campus drive (2 rounds on-center, virtual final interview)",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Program", "Capgemini - Exceller Program"],
              ["Role Tiers & CTC", "A4: 4.25 LPA (4 + 25k) | A4(P): 5.75 LPA (5.5 + 25k) | A5: 7.5 LPA (7.25 + 25k)"],
              ["Hiring Mode", "Campus drive (hybrid: initial 2 rounds from college center; interview virtual)"],
              ["Platforms Used", "CoCubes (Round 1) | Aspiring Minds (Round 3) | Superset (Round 4 interview)"],
              ["Interview Duration", "25 to 30 minutes (virtual Superset lobby + 1-on-1 panel)"],
              ["Final Outcome", "Selected in the final round"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 4-Round Exceller Pipeline",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. CoCubes OA", sub: "3 Elim Parts" },
                { title: "2. Coding", sub: "A4(P)/A5 Tier", accent: true },
                { title: "3. Comm Test", sub: "Aspiring Minds" },
                { title: "4. Interview", sub: "25 to 30 min" },
                { title: "Verdict", sub: "Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "ce1-oa",
        num: "2",
        title: "Rounds 1 to 3: Assessments Breakdown",
        subtitle: "Every subsection of Round 1 and Round 3 was an elimination gate",
        forceNewCol: true,
        isActual: true,
        badge: "ROUNDS 1 TO 3",
        blocks: [
          {
            type: "table",
            headers: ["Stage / Subsection", "Pattern & Duration", "Reported Details & Rules"],
            widths: [24, 24, 52],
            rows: [
              [
                "R1a. Technical Aptitude (Elim)",
                "25 Qs | 25 min | CoCubes",
                "Two parts: Pseudocode (Bitwise operators, conditionals, loops) and Computer Fundamentals (Binary Tree, Min-Max Heap, Stack, Computer Networks, Cryptography).",
              ],
              [
                "R1b. Essay Writing (Elim)",
                "180 to 220 words | 25 min | CoCubes",
                "Reported topic: Importance of technology in the education sector. Other reported topics: Pollution, Global Warming. Excessive backspace usage deducts marks.",
              ],
              [
                "R1c. Game-Based Test (Elim)",
                "4 Games | Speed & Accuracy",
                "Randomly assigned games testing speed and accuracy: Grid Challenge, Motion Challenge, Deductive Thinking, and Inductive Thinking.",
              ],
              [
                "R2. Coding Round (Tiering)",
                "2 Questions | Intermediate | Non-Elim",
                "On-center round deciding A4(P) vs A5 eligibility. Q1: Array-based problem. Q2: Stack-based problem. Candidates ineligible for coding remained eligible for A4.",
              ],
              [
                "R3. Communication (Elim)",
                "Aspiring Minds | Mandatory All Tiers",
                "Listen & Repeat (single playback only), Read & Repeat, Fill in the Blanks, and extempore speaking (1 minute on an assigned topic).",
              ],
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "UNDISCLOSED ASSESSMENT STATEMENTS",
            text: "Exact CoCubes pseudocode items, the intermediate Array and Stack OA coding problem statements, and the extempore prompt were not disclosed verbatim. Section 4 practice items are separately labeled and NOT claimed as verbatim questions.",
          },
        ],
      },
      {
        id: "ce1-intv",
        num: "3",
        title: "Round 4: Reported Superset Interview Questions",
        subtitle: "25 to 30 min virtual interview covering projects, AI/ML certifications, and Java",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (9)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Introduce yourself." },
              { num: "Q2", subLabel: "Major Project", text: "Describe your major project in detail.", followUps: ["Explain your specific role in the project and defend the technologies used."] },
              { num: "Q3", subLabel: "Certifications", text: "Discuss technical details from the certifications listed on your resume." },
              { num: "Q4", subLabel: "AI / ML", text: "What are Artificial Intelligence (AI) and Machine Learning (ML)?" },
              { num: "Q5", subLabel: "RL", text: "What is Q-Learning?" },
              { num: "Q6", subLabel: "RL", text: "What is Reinforcement Learning?" },
              { num: "Q7", subLabel: "ML Clustering", text: "Explain K-Means Clustering (one reported conceptual question)." },
              { num: "Q8", subLabel: "Java OOP", text: "What is Inheritance? Write a code snippet demonstrating multilevel inheritance." },
              { num: "Q9", subLabel: "Java Internals", text: "What is a ClassLoader in Java? Explain call-by-reference and whether Java supports call-by-reference." },
            ],
          },
        ],
      },
      {
        id: "ce1-pr",
        num: "4",
        title: "Additional Practice: Pseudocode, Array/Stack & ML",
        subtitle: "Separately labeled practice aligned to reported topics (NO answers or hints)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE",
        blocks: [
          {
            type: "pseudocodeSpec",
            spec: {
              title: "P1. Bitwise XOR & Loop Trace",
              tag: "PRACTICE PSEUDOCODE",
              prompt: "Determine the printed output of the following pseudocode snippet (not a verbatim reported question).",
              code: "Integer a = 5, b = 3, i\nFor i from 1 to 3:\n    a = a ^ (b + i)\n    If (a & 1) == 0:\n        b = b + 2\n    Else:\n        b = b - 1\nPrint a, b",
              options: ["A) 7 4", "B) 5 6", "C) 1 0", "D) 3 6"],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "P2. Next Greater Element (Stack Practice)",
              tag: "PRACTICE - INTERMEDIATE",
              statement: "Aligned to the reported intermediate Stack coding round. Given an integer array A of length N, for every index i find the first element strictly greater than A[i] appearing to its right; print -1 if none exists.",
              rules: [
                "Input Line 1: Integer N.",
                "Input Line 2: N space-separated integers.",
                "Output: N space-separated integers.",
              ],
              constraints: ["1 <= N <= 10^5", "-10^9 <= A[i] <= 10^9"],
              samples: [
                { label: "Sample 1", input: "4\n4 5 2 25", output: "5 25 25 -1" },
                { label: "Sample 2", input: "3\n13 7 6", output: "-1 -1 -1" },
              ],
            },
          },
          {
            type: "questions",
            items: [
              { num: "P3", subLabel: "DSA", text: "Compare min-heap and max-heap insertion and extract-top time complexities across array representations." },
              { num: "P4", subLabel: "Crypto", text: "Contrast symmetric encryption and asymmetric encryption for key distribution in network security." },
              { num: "P5", subLabel: "Java", text: "Explain the delegation hierarchy among Bootstrap, Extension/Platform, and Application ClassLoaders in the JVM." },
            ],
          },
        ],
      },
      {
        id: "ce1-src",
        num: "5",
        title: "Checklist & Verified Source Link",
        subtitle: "Exceller campus verification record",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Keep essay sentences short and proofread cleanly to avoid backspace penalties on CoCubes.",
              "Use wired earphones for Aspiring Minds audio clips — each clip plays exactly once.",
              "Revise multilevel inheritance, polymorphism, Java ClassLoader, and every listed certification.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/capgemini-exceller-interview-experience-on-campus-2023-24/"],
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. Capgemini Exceller Interview Experience 2
  // =========================================================================
  {
    filename: "Capgemini_Exceller_Interview_Experience_2.pdf",
    logoSub: "EXCELLER TRACK",
    headerPrefix: "CAPGEMINI EXCELLER",
    headerShort: "EXPERIENCE 2",
    pdfSubject: "Capgemini Exceller Interview Experience 2 - Questions Only",
    footerBottom: "BEENEXT  |  Capgemini Exceller Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CAPGEMINI EXCELLER",
    title: "Capgemini Exceller Interview Experience 2",
    subtitle: "Exceller On-Campus Diversity Hiring  |  All Rounds Elimination",
    reportTypeBadge: "VERIFIED GFG REPORT  |  4 ROUNDS  |  RESULT AWAITED",
    coverStats: [
      { value: "4", label: "ROUNDS REPORTED" },
      { value: "15+10", label: "PSEUDO + MCQS" },
      { value: "75 Qs", label: "PSYCHOMETRIC" },
      { value: "25 to 30m", label: "INTERVIEW" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks. Preserves the candidate's Capgemini Exceller on-campus diversity hiring (female-only) drive: 25 Technical Qs (15 pseudocode + 10 CS/DSA MCQs), English proficiency, Cognitive games plus 75 psychometric Qs, Coding gate, 4-part Spoken Communication (30s prep, 45s speak), and 25 to 30 min Technical Interview. Final result was awaited at publication. Verbatim OA pseudocode text was undisclosed; Section 4 practice items are separately labeled. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ce2-ov", num: "01", label: "Overview & Elimination Structure", meta: "Reported", isActual: true },
      { id: "ce2-oa", num: "02", label: "Rounds 1 to 3: Tech, Cognitive & Comm", meta: "Reported", isActual: true },
      { id: "ce2-intv", num: "03", label: "Round 4: Reported Interview Qs", meta: "12 Qs", isActual: true },
      { id: "ce2-pr", num: "04", label: "Practice: Pseudocode, Python & SQL", meta: "Practice", isActual: false },
      { id: "ce2-src", num: "05", label: "Checklist & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ce2-ov",
        num: "1",
        title: "Overview & Hiring Structure",
        subtitle: "Every stage operated as an elimination gate in this diversity hiring drive",
        isActual: true,
        badge: "DIVERSITY DRIVE",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Program", "Capgemini - Exceller Program"],
              ["Drive Type", "On-campus diversity hiring drive (female candidates only)"],
              ["Elimination Rule", "Every round was reported as an elimination round"],
              ["Coding Eligibility", "Only top-performing Round 1 scorers attempted Round 2 Coding; others progressed directly to Round 3 Communication"],
              ["Interview Duration", "25 to 30 minutes (resume-heavy technical round)"],
              ["Final Outcome", "Result awaited at time of report publication"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported Exceller Diversity Drive Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. OA + Games", sub: "25Q + Eng + 75Q" },
                { title: "2. Coding", sub: "Top Scorers", accent: true },
                { title: "3. Spoken Comm", sub: "4 Sections" },
                { title: "4. Tech Intv", sub: "25 to 30 min" },
                { title: "Outcome", sub: "Awaited", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "ce2-oa",
        num: "2",
        title: "Rounds 1 to 3: Detailed Assessment Breakdown",
        subtitle: "Technical pseudocode difficulty rated Medium-Hard by the candidate",
        forceNewCol: true,
        isActual: true,
        badge: "ROUNDS 1 TO 3",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Reported Count & Rules", "Disclosed Topics & Difficulty"],
            widths: [24, 24, 52],
            rows: [
              [
                "R1a. Technical Assessment",
                "25 Qs total",
                "15 Pseudocodes (Medium-Hard): arrays, stacks, queues, bitwise & arithmetic operators, pre/post-increment operators. 10 MCQs (Easy): programming language basics and DSA theory.",
              ],
              [
                "R1b. English Proficiency",
                "MCQs (Easy)",
                "Grammar, antonyms, synonyms, and fill-in-the-blanks with correct verb tense.",
              ],
              [
                "R1c. Cognitive Test",
                "Games + 75 Psychometric Qs",
                "Timed puzzle-based cognitive games plus 75 curated individual psychometric response questions.",
              ],
              [
                "R2. Coding Assessment",
                "Top Scorers Only",
                "Candidate did not qualify for this optional/tiered coding gate yet cleared into Round 3 Communication.",
              ],
              [
                "R3. Communication",
                "4 Sections | No Replay",
                "(1) Read and repeat; (2) Hear and repeat; (3) Listen to a conversation and answer questions; (4) Impromptu topic: 30s prep time, 45s speaking time.",
              ],
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "ASSESSMENT NOTE",
            text: "Exact text of the 15 pseudocodes, 10 MCQs, 75 psychometric items, and audio clips was undisclosed. Section 4 provides separately labeled practice aligned to those exact topic areas.",
          },
        ],
      },
      {
        id: "ce2-intv",
        num: "3",
        title: "Round 4: Reported Technical Interview Questions",
        subtitle: "25 to 30 min round testing SQL, OOPs, C++, Python, SDLC, and resume tools",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (12)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Give a self-introduction." },
              { num: "Q2", subLabel: "Projects", text: "Explain your final-year project and other projects built across your academic years." },
              { num: "Q3", subLabel: "Languages", text: "Which programming languages are you most comfortable working with?" },
              { num: "Q4", subLabel: "SQL", text: "Explain the basics of SQL." },
              { num: "Q5", subLabel: "DBMS", text: "What is the difference between a Primary Key and a Foreign Key?" },
              { num: "Q6", subLabel: "SQL", text: "What are UNION and UNION ALL, and how do they differ?" },
              { num: "Q7", subLabel: "OOPs", text: "Explain OOP concepts with a practical example." },
              { num: "Q8", subLabel: "Python", text: "What are break, continue, and pass statements?" },
              { num: "Q9", subLabel: "C++", text: "Explain pointers and friend functions in C++." },
              { num: "Q10", subLabel: "Python Coding", text: "Write a Python program to print palindrome numbers." },
              { num: "Q11", subLabel: "SDLC", text: "Explain Agile methodologies and contrast Waterfall, Spiral, and core SDLC stages." },
              { num: "Q12", subLabel: "Resume Tool", text: "Answer targeted questions on Google Analytics (asked because it appeared on the candidate's resume)." },
            ],
          },
        ],
      },
      {
        id: "ce2-pr",
        num: "4",
        title: "Additional Practice: Pre/Post Increment, Palindrome & SQL",
        subtitle: "Separately labeled practice items (NO answers, hints, or solution code)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE",
        blocks: [
          {
            type: "pseudocodeSpec",
            spec: {
              title: "P1. Queue & Pre/Post-Increment Trace",
              tag: "PRACTICE PSEUDOCODE",
              prompt: "Determine the printed output assuming a FIFO integer queue Q initially empty (practice item, not verbatim).",
              code: "Integer x = 4, y = 0\nEnqueue(Q, x++)\nEnqueue(Q, ++x)\nWhile Q is not empty:\n    y = y + Dequeue(Q)\nPrint x, y",
              options: ["A) 6 10", "B) 5 9", "C) 6 9", "D) 5 10"],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "P2. Print Palindrome Numbers in Range [L, R]",
              tag: "PRACTICE - Q10 SPEC",
              statement: "Reconstructed specification for reported Q10. Given two non-negative integers L and R, output all palindrome numbers between L and R inclusive in ascending order.",
              rules: [
                "Input: Two space-separated integers L and R.",
                "Output: Space-separated palindrome numbers, or 'NONE' if none exist.",
              ],
              constraints: ["0 <= L <= R <= 10^5"],
              samples: [
                { label: "Sample 1", input: "10 35", output: "11 22 33" },
                { label: "Sample 2", input: "12 20", output: "NONE" },
              ],
            },
          },
          {
            type: "questions",
            items: [
              { num: "P3", subLabel: "C++", text: "Explain why a friend function in C++ can access private members yet is not inherited by derived classes." },
              { num: "P4", subLabel: "SQL", text: "When combining two identical-schema tables, what duplicate-handling and performance trade-offs separate UNION from UNION ALL?" },
              { num: "P5", subLabel: "SDLC", text: "Compare the Spiral model's risk-analysis loop with iterative Agile sprints for changing client requirements." },
            ],
          },
        ],
      },
      {
        id: "ce2-src",
        num: "5",
        title: "Checklist & Verified Source Link",
        subtitle: "Exceller diversity drive verification record",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Drill pre/post-increment and bitwise operator precedence for the Medium-Hard pseudocode section.",
              "Expect every tool, framework, or analytics platform listed on your resume to be probed directly.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/capgemini-interview-experience-2025-on-campus/"],
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. Capgemini Exceller Interview Experience 3
  // =========================================================================
  {
    filename: "Capgemini_Exceller_Interview_Experience_3.pdf",
    logoSub: "EXCELLER TRACK",
    headerPrefix: "CAPGEMINI EXCELLER",
    headerShort: "EXPERIENCE 3",
    pdfSubject: "Capgemini Exceller Interview Experience 3 - Questions Only",
    footerBottom: "BEENEXT  |  Capgemini Exceller Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CAPGEMINI EXCELLER",
    title: "Capgemini Exceller Interview Experience 3",
    subtitle: "Exceller Software Engineer Track  |  Compulsory Coding  |  On-Campus",
    reportTypeBadge: "VERIFIED GFG REPORT  |  4 STAGES  |  SELECTED",
    coverStats: [
      { value: "4", label: "STAGES REPORTED" },
      { value: "40 Qs", label: "SCENARIO + PSEUDO" },
      { value: "2 Coding", label: "COMPULSORY OA" },
      { value: "Offer", label: "SELECTED" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks. Preserves the candidate's Capgemini Exceller Software Engineer on-campus process: resume shortlisting, home Communication round, offline CoCubes Technical (40Q pseudocode + scenario IT) + compulsory 2-question Coding (determining A4 / A4(P) / A5 tiers) + Cognitive games + behavioral, and offline interview. Candidate received the offer. Verbatim OA prompts were undisclosed; Section 4 practice items are separately labeled. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ce3-ov", num: "01", label: "Overview & Compulsory Coding Tiers", meta: "Selected", isActual: true },
      { id: "ce3-oa", num: "02", label: "Rounds 1 to 2: Comm & CoCubes OA", meta: "Reported", isActual: true },
      { id: "ce3-intv", num: "03", label: "Round 3: Reported Offline Interview", meta: "6 Qs", isActual: true },
      { id: "ce3-pr", num: "04", label: "Practice: Scenario MCQs & Coding", meta: "Practice", isActual: false },
      { id: "ce3-src", num: "05", label: "Checklist & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ce3-ov",
        num: "1",
        title: "Overview & Compulsory Coding Tier Matrix",
        subtitle: "Unlike earlier drives, Round 2 coding was mandatory for all shortlisted candidates",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Program", "Capgemini - Exceller Software Engineer"],
              ["Hiring Mode", "On-campus (Comm from home; Tech/Coding/Cognitive & Interview offline)"],
              ["Platform", "CoCubes (offline college lab for Tech + Coding + Cognitive)"],
              ["Shortlist Turnaround", "Around 4 days between home Communication round and offline final OA"],
              ["Coding Tier Matrix", "Partial solve -> A4 Analyst | 1 full solve -> A4(P) Analyst | 2 full solves -> A5 Senior Software Engineer"],
              ["Final Outcome", "Offer received (exact band A4/A4(P)/A5 undisclosed)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported Exceller On-Campus Pipeline",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "Shortlist", sub: "Resume Screen" },
                { title: "1. Comm", sub: "Home Online" },
                { title: "2. Tech+Code", sub: "40Q + 2Q + Game", accent: true },
                { title: "3. Interview", sub: "Offline Mix" },
                { title: "Verdict", sub: "Offer", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "ce3-oa",
        num: "2",
        title: "Rounds 1 to 2: Communication & Final CoCubes OA",
        subtitle: "Home communication round followed by offline 3-part technical evaluation",
        forceNewCol: true,
        isActual: true,
        badge: "ROUNDS 1 TO 2",
        blocks: [
          {
            type: "table",
            headers: ["Stage", "Mode & Count", "Reported Content"],
            widths: [24, 24, 52],
            rows: [
              [
                "R1. Communication Round",
                "Home Online | Easy",
                "Written MCQs: Grammar, Business communication writing, Fill in the blanks. Spoken English: Read & repeat, Hear & repeat, speak on a given topic, and conversation-based questions.",
              ],
              [
                "R2a. Technical (Elim)",
                "40 Qs | Offline CoCubes",
                "Pseudocode questions plus scenario-based IT fundamentals covering Databases, Computer Networks, and Cloud Computing.",
              ],
              [
                "R2b. Compulsory Coding",
                "2 Questions | CoCubes",
                "Mandatory coding assessment focused on topics such as Arrays and Strings. Exact statements undisclosed.",
              ],
              [
                "R2c. Cognitive & Behavioral",
                "Puzzle Games + Survey",
                "Interactive puzzle-based games requiring sustained focus, followed by behavior-based psychometric questions.",
              ],
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "KEY CHANGE REPORTED",
            text: "The candidate noted coding shifted to mandatory across the cohort rather than optional, directly mapping solved counts to A4, A4(P), or A5 Senior Software Engineer eligibility.",
          },
        ],
      },
      {
        id: "ce3-intv",
        num: "3",
        title: "Round 3: Reported Offline Interview Questions",
        subtitle: "Combined technical and behavioral conversation",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (6)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Give your self-introduction based on your resume." },
              { num: "Q2", subLabel: "Projects", text: "Walk through your academic and personal projects in detail." },
              { num: "Q3", subLabel: "Resume", text: "Explain specific technologies, coursework, and entries listed on your resume." },
              { num: "Q4", subLabel: "Emerging Tech", text: "Discuss Artificial Intelligence (AI) and its impact in today's world." },
              { num: "Q5", subLabel: "Behavioral", text: "Describe a tough time you experienced in your life and how you overcame it." },
              { num: "Q6", subLabel: "HR / Goals", text: "What is your ultimate goal in life?" },
            ],
          },
        ],
      },
      {
        id: "ce3-pr",
        num: "4",
        title: "Additional Practice: Scenario IT MCQs & Coding",
        subtitle: "Separately labeled practice aligned to reported 40Q + 2Q OA (NO answers/hints)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE",
        blocks: [
          {
            type: "pseudocodeSpec",
            spec: {
              title: "P1. Cloud & Networking Scenario MCQ",
              tag: "PRACTICE MCQ",
              prompt: "A multi-tier web application experiences sudden regional traffic spikes and must remain reachable without manual server provisioning. Which architectural pairing best addresses automatic scaling and failover across zones? (practice item, not verbatim)",
              options: [
                "A) Single VM + Static Public IP",
                "B) Auto Scaling Group + Multi-AZ Load Balancer",
                "C) Local Cron Script + Dedicated FTP Host",
                "D) Single-Node Database + Disabled Caching",
              ],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "P2. Longest Substring Without Repeating Characters",
              tag: "PRACTICE - STRING",
              statement: "Aligned to the reported Array/String compulsory coding round. Given a string S, print the length of the longest contiguous substring containing all distinct characters.",
              rules: [
                "Input: Single line string S (can contain spaces or printable ASCII).",
                "Output: Single integer length.",
              ],
              constraints: ["0 <= |S| <= 10^5"],
              samples: [
                { label: "Sample 1", input: "abcabcbb", output: "3" },
                { label: "Sample 2", input: "bbbbb", output: "1" },
              ],
            },
          },
          {
            type: "questions",
            items: [
              { num: "P3", subLabel: "Cloud", text: "Contrast IaaS, PaaS, and SaaS responsibility boundaries when deploying an enterprise Java API." },
              { num: "P4", subLabel: "Networking", text: "Explain the scenario-level difference between TCP and UDP for real-time video conferencing versus file transfers." },
              { num: "P5", subLabel: "DBMS", text: "Given frequent read-only reporting timeouts on an operational table, compare read replicas, indexing, and denormalization trade-offs." },
            ],
          },
        ],
      },
      {
        id: "ce3-src",
        num: "5",
        title: "Checklist & Verified Source Link",
        subtitle: "Exceller Software Engineer verification record",
        fillCol0: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Prepare Arrays and Strings thoroughly — full solves directly unlock A4(P) and A5 tiers.",
              "Eliminate background distractions during the home spoken English communication round.",
              "Review every bullet on your resume plus a clear viewpoint on real-world AI adoption.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/capgemini-interview-experience-for-software-engineer-2026-on-campus/"],
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. Capgemini Exceller Interview Experience 4
  // =========================================================================
  {
    filename: "Capgemini_Exceller_Interview_Experience_4.pdf",
    logoSub: "EXCELLER TRACK",
    headerPrefix: "CAPGEMINI EXCELLER",
    headerShort: "EXPERIENCE 4",
    pdfSubject: "Capgemini Exceller Interview Experience 4 - Questions Only",
    footerBottom: "BEENEXT  |  Capgemini Exceller Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CAPGEMINI EXCELLER",
    title: "Capgemini Exceller Interview Experience 4",
    subtitle: "Exceller Software Engineer via Superset  |  CSE Fresher Drive",
    reportTypeBadge: "VERIFIED GFG REPORT  |  3 ROUNDS  |  OUTCOME UNDISCLOSED",
    coverStats: [
      { value: "3", label: "ROUNDS REPORTED" },
      { value: "40Q / 40m", label: "TECH MCQ TEST" },
      { value: "30Q / 30m", label: "ENGLISH TEST" },
      { value: "4 Games", label: "RANDOM SET" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks. Preserves the CSE fresher's Capgemini Exceller Software Engineer journey via Superset: 40Q/40m Technical MCQ, 30Q/30m English, 4-game Gaming round, SVAR spoken English assessment, and combined Technical + HR interview. Final selection outcome was not stated in the report. Exact OA MCQ prompts were undisclosed; Section 4 practice items are separately labeled. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ce4-ov", num: "01", label: "Overview & Superset Pipeline", meta: "Reported", isActual: true },
      { id: "ce4-oa", num: "02", label: "Rounds 1 to 2: Tech, Eng, Games & SVAR", meta: "Reported", isActual: true },
      { id: "ce4-intv", num: "03", label: "Round 3: Reported Interview Qs", meta: "7 Qs", isActual: true },
      { id: "ce4-pr", num: "04", label: "Practice: Pseudocode, Prime & CS", meta: "Practice", isActual: false },
      { id: "ce4-src", num: "05", label: "Checklist & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ce4-ov",
        num: "1",
        title: "Overview & Superset Application Flow",
        subtitle: "Fresher Software Engineer hiring via Capgemini Exceller on Superset",
        isActual: true,
        badge: "VERIFIED REPORT",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Program", "Capgemini - Exceller (Software Engineer fresher track)"],
              ["Candidate Profile", "CSE graduate fresher"],
              ["Platform", "Superset application portal"],
              ["Process Shape", "Round 1 (Tech MCQ + English + 4 Games) -> Round 2 (SVAR) -> Round 3 (Tech + HR Interview)"],
              ["Final Outcome", "Not disclosed in the original report"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 3-Round Exceller Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1a. Tech MCQ", sub: "40 Qs | 40 min" },
                { title: "1b. English", sub: "30 Qs | 30 min" },
                { title: "1c. Gaming", sub: "4 Random Games", accent: true },
                { title: "2. SVAR", sub: "Spoken Test" },
                { title: "3. Interview", sub: "Tech + HR", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "ce4-oa",
        num: "2",
        title: "Rounds 1 to 2: Online Tests & SVAR",
        subtitle: "Time management and skip-strategy highlighted by the candidate",
        forceNewCol: true,
        isActual: true,
        badge: "ROUNDS 1 TO 2",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Items & Duration", "Disclosed Scope & Strategy"],
            widths: [24, 24, 52],
            rows: [
              [
                "R1a. Technical Test",
                "40 Qs | 40 min | Easy-Med",
                "MCQs covering Pseudocode, Computer Networks basics, Cloud, Data Structures, Algorithms, and Database Fundamentals. Repeating pseudocode patterns noted.",
              ],
              [
                "R1b. English Test",
                "30 Qs | 30 min | Easy-Med",
                "Standard written English comprehension and grammar evaluation.",
              ],
              [
                "R1c. Gaming Test",
                "4 Random Games",
                "Attempt as many questions accurately as possible under strict timers; skip hard items quickly rather than stalling.",
              ],
              [
                "R2. SVAR Communication",
                "Automated Spoken Test",
                "Spoken English proficiency screening prior to final interview scheduling.",
              ],
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "GAMING ROUND NOTE",
            text: "The candidate noted each applicant receives 4 randomly assigned virtual games; unfamiliar puzzles become manageable after practicing skip-and-move pacing beforehand.",
          },
        ],
      },
      {
        id: "ce4-intv",
        num: "3",
        title: "Round 3: Reported Technical + HR Interview Questions",
        subtitle: "Combined technical basics, internship schedule, and relocation check",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (7)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Introduce yourself." },
              { num: "Q2", subLabel: "Projects", text: "Discuss your academic and personal projects in detail." },
              { num: "Q3", subLabel: "Internship", text: "Explain your daily schedule during your internship.", followUps: ["Walk through your internship project details and your exact role."] },
              { num: "Q4", subLabel: "Comparison", text: "What is the difference between a normal college project and an internship project?" },
              { num: "Q5", subLabel: "Coding Basics", text: "What is the difference between '=' and '==' operators?" },
              { num: "Q6", subLabel: "Live Coding", text: "Write a program to check whether a given number is prime." },
              { num: "Q7", subLabel: "HR", text: "Are you ready to relocate?" },
            ],
          },
        ],
      },
      {
        id: "ce4-pr",
        num: "4",
        title: "Additional Practice: Pseudocode, Prime Spec & CS",
        subtitle: "Separately labeled practice items (NO answers, hints, or solution code)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE",
        blocks: [
          {
            type: "pseudocodeSpec",
            spec: {
              title: "P1. Recursion Call Count Pseudocode",
              tag: "PRACTICE PSEUDOCODE",
              prompt: "Determine how many times function fun(n) is invoked in total (including the initial call) for n = 5 (practice item, not verbatim).",
              code: "Function fun(Integer n):\n    If n <= 1:\n        Return 1\n    Return fun(n - 1) + fun(n - 2)",
              options: ["A) 9", "B) 15", "C) 11", "D) 13"],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "P2. Prime Number Verification (Q6 Spec)",
              tag: "PRACTICE - Q6 SPEC",
              statement: "Reconstructed specification for reported Q6. Given an integer N, print 'Prime' if N is a prime number and 'Not Prime' otherwise. Handle N <= 1 and even values cleanly.",
              rules: [
                "Input: Single integer N.",
                "Output: 'Prime' or 'Not Prime'.",
              ],
              constraints: ["-10^6 <= N <= 10^9"],
              samples: [
                { label: "Sample 1", input: "29", output: "Prime" },
                { label: "Sample 2", input: "1", output: "Not Prime" },
              ],
            },
          },
          {
            type: "questions",
            items: [
              { num: "P3", subLabel: "Operators", text: "Explain how accidental use of '=' inside an if condition behaves differently across C, Java, and Python." },
              { num: "P4", subLabel: "Networking", text: "Contrast the 7-layer OSI model with the 4-layer TCP/IP model across transport and network responsibilities." },
              { num: "P5", subLabel: "SVAR Prep", text: "Describe one realistic workplace conflict in 45 seconds with clear pronunciation, tense consistency, and zero filler words." },
            ],
          },
        ],
      },
      {
        id: "ce4-src",
        num: "5",
        title: "Checklist & Verified Source Link",
        subtitle: "Exceller Superset verification record",
        fillCol0: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "In Gaming tests, skip stalls immediately — maximizing correct attempts beats forcing one tough board.",
              "Contrast your college project vs internship clearly (deadlines, team workflows, deployment, code reviews).",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/capgemini-interview-experience-exceller-2023-2024/"],
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 5. Capgemini Exceller Interview Experience 5 (Analyst A4 Tier)
  // =========================================================================
  {
    filename: "Capgemini_Exceller_Interview_Experience_5.pdf",
    logoSub: "A4 ANALYST TIER",
    headerPrefix: "CAPGEMINI EXCELLER",
    headerShort: "EXPERIENCE 5",
    pdfSubject: "Capgemini Exceller Interview Experience 5 - Questions Only",
    footerBottom: "BEENEXT  |  Capgemini Exceller Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CAPGEMINI EXCELLER",
    title: "Capgemini Exceller Interview Experience 5",
    subtitle: "Analyst (A4) Base Tier  |  GNDU Amritsar  |  On-Campus Drive",
    reportTypeBadge: "VERIFIED GFG REPORT  |  A4 ANALYST TIER  |  52 SHORTLISTED",
    coverStats: [
      { value: "3", label: "PHASES REPORTED" },
      { value: "90Q / 90m", label: "APTITUDE EXAM" },
      { value: "50Q / 75m", label: "CODING MCQS" },
      { value: "15 min", label: "3-PANEL INTV" },
    ],
    noticeTitle: "SOURCE VERIFICATION & ROLE NUANCE NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks. The source article specifically labels the role 'Analyst (A4)' (Capgemini's base Exceller campus tier; 'Exceller' word itself does not appear in the original page text). Discloses a 2-year service bond, camera-proctored Phase 1 (90Q/90m) and Phase 2 (50Q/75m), and a 15-min 3-interviewer panel. 52 students reached the interview; results came 5 days later (final outcome not confirmed). Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ce5-ov", num: "01", label: "Role Profile, Bond & Funnel", meta: "A4 Tier", isActual: true },
      { id: "ce5-oa", num: "02", label: "Phases 1 & 2: Proctored Online Tests", meta: "Reported", isActual: true },
      { id: "ce5-intv", num: "03", label: "Phase 3: 3-Panel Interview Qs", meta: "5 Qs", isActual: true },
      { id: "ce5-pr", num: "04", label: "Practice: Pseudocode, Bubble Sort & CS", meta: "Practice", isActual: false },
      { id: "ce5-src", num: "05", label: "Checklist & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ce5-ov",
        num: "1",
        title: "Role Profile, Service Bond & Hiring Funnel",
        subtitle: "On-campus ECE candidate drive at GNDU Amritsar",
        isActual: true,
        badge: "ANALYST (A4)",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Role", "Capgemini - Analyst (A4) [base Exceller campus band]"],
              ["Candidate Background", "ECE student, GNDU Amritsar (on-campus hiring)"],
              ["Service Bond", "2-year contract bond explicitly disclosed in report"],
              ["Proctoring Mode", "Online camera-monitored exams for Phases 1 and 2"],
              ["Interview Shortlist", "52 students selected for Phase 3 interview (3-interviewer panel, ~15 min)"],
              ["Result Turnaround", "Announced 5 days after the interview (final confirmation not stated)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 3-Phase Analyst (A4) Pipeline",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "Phase 1", sub: "90Q | 90 min" },
                { title: "Phase 2", sub: "50Q | 75 min", accent: true },
                { title: "Phase 3", sub: "3-Panel | 15m" },
                { title: "Result Wait", sub: "5 Days", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "ce5-oa",
        num: "2",
        title: "Phases 1 & 2: Camera-Proctored Assessments",
        subtitle: "High-volume timed objective tests spanning aptitude and CS fundamentals",
        forceNewCol: true,
        isActual: true,
        badge: "PHASES 1 TO 2",
        blocks: [
          {
            type: "table",
            headers: ["Phase", "Questions & Duration", "Reported Topics"],
            widths: [22, 24, 54],
            rows: [
              [
                "Phase 1: Aptitude Written Exam",
                "90 Qs | 90 min | Camera Proctored",
                "English, Quantitative Aptitude, Logical Reasoning, and general basics; mixed easy-to-tough difficulty.",
              ],
              [
                "Phase 2: Coding MCQ Exam",
                "50 Qs | 75 min | Camera Proctored",
                "OOPs, SQL & RDBMS, Cybersecurity, Pseudocoding, and Computer Architecture; mixed difficulty.",
              ],
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "NOTE ON ORIGINAL REPORT",
            text: "Exact wording of the 90 Phase 1 and 50 Phase 2 MCQ questions was not disclosed. Note that the original post briefly repeated the phase overview; all factual details are consolidated cleanly without duplication.",
          },
        ],
      },
      {
        id: "ce5-intv",
        num: "3",
        title: "Phase 3: Reported 3-Panel Interview Questions",
        subtitle: "15-min panel session (each panelist handled one distinct focus area)",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (5)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Panelist 1 - Project", text: "Explain your projects in detail (candidate presented a food-delivery mobile app built using Java and Android Studio)." },
              { num: "Q2", subLabel: "Panelist 1 - Challenges", text: "What challenges did you face while developing your app, and how did you overcome them?" },
              { num: "Q3", subLabel: "Panelist 1 - Experience", text: "Discuss your hands-on experience with coding in Java and Android Studio." },
              { num: "Q4", subLabel: "Panelist 2 - HR", text: "What are your strengths and weaknesses?" },
              { num: "Q5", subLabel: "Panelist 3 - Coding", text: "Solve a coding question implementing Bubble Sort." },
            ],
          },
        ],
      },
      {
        id: "ce5-pr",
        num: "4",
        title: "Additional Practice: Comp Arch, Security & Bubble Sort",
        subtitle: "Separately labeled practice aligned to Phase 2 & Phase 3 (NO answers/hints)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE",
        blocks: [
          {
            type: "pseudocodeSpec",
            spec: {
              title: "P1. Nested Loop Counter Pseudocode",
              tag: "PRACTICE PSEUDOCODE",
              prompt: "Determine the final printed value of count (practice item, not verbatim).",
              code: "Integer count = 0, i, j\nFor i from 1 to 4:\n    For j from i to 4:\n        If (i + j) mod 2 == 0:\n            count = count + 1\nPrint count",
              options: ["A) 5", "B) 6", "C) 4", "D) 8"],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "P2. Bubble Sort Ascending (Q5 Spec)",
              tag: "PRACTICE - Q5 SPEC",
              statement: "Reconstructed specification for reported Q5. Given an array A of N integers, sort A in ascending order using Bubble Sort and print the sorted array plus the exact number of adjacent swaps performed.",
              rules: [
                "Input Line 1: Integer N.",
                "Input Line 2: N space-separated integers.",
                "Output Line 1: Sorted array elements.",
                "Output Line 2: Total adjacent swaps performed.",
              ],
              constraints: ["1 <= N <= 1000", "-10^6 <= A[i] <= 10^6"],
              samples: [
                { label: "Sample 1", input: "5\n5 1 4 2 8", output: "1 2 4 5 8\n4" },
                { label: "Sample 2", input: "3\n3 2 1", output: "1 2 3\n3" },
              ],
            },
          },
          {
            type: "questions",
            items: [
              { num: "P3", subLabel: "Comp Arch", text: "Compare L1, L2, and L3 CPU cache hierarchy with main RAM across latency, capacity, and locality principles." },
              { num: "P4", subLabel: "Security", text: "Contrast SQL Injection and Cross-Site Scripting (XSS) by attack surface and prevention boundary." },
              { num: "P5", subLabel: "RDBMS", text: "Explain the difference between clustered and non-clustered indexes inside a relational table." },
            ],
          },
        ],
      },
      {
        id: "ce5-src",
        num: "5",
        title: "Checklist & Verified Source Link",
        subtitle: "Analyst (A4) GNDU Amritsar verification record",
        fillCol0: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Build stamina for 90Q/90m aptitude plus 50Q/75m technical MCQ camera-monitored exams.",
              "Clarify service bond terms early and prepare a crisp walkthrough of mobile/web project challenges.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/capgemini-interview-experience-for-analyst-a4/"],
            ],
          },
        ],
      },
    ],
  },
];
