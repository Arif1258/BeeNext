/**
 * Tech Mahindra: On-Campus 4, On-Campus 5, On-Campus 6
 * Verified verbatim from GeeksforGeeks.
 * Strictly NO dates, months, or years anywhere outside verbatim source URLs.
 * Strictly QUESTIONS ONLY (zero answers, solutions, hints, or solution code).
 */

export const TM_PART3_DOCS = [
  // 8. Tech Mahindra On-Campus Interview Experience 4
  {
    filename: "Tech_Mahindra_On_Campus_Interview_Experience_4.pdf",
    logoSub: "ON-CAMPUS",
    headerPrefix: "TECH MAHINDRA OC",
    headerShort: "EXPERIENCE 4",
    pdfSubject: "Tech Mahindra On-Campus Interview Experience 4 - Questions Only",
    footerBottom: "BEENEXT  |  Tech Mahindra On-Campus Series  |  Questions Only",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ON-CAMPUS (AMCAT/SHL)",
    title: "Tech Mahindra On-Campus Interview Experience 4",
    subtitle: "AMCAT/SHL 5-Round Drive  |  Picture Perception + 7m Tech + 7-8m HR",
    reportTypeBadge: "VERIFIED GFG REPORT  |  5 ROUNDS  |  OUTCOME UNDISCLOSED",
    coverStats: [
      { value: "90 + 90m", label: "R1 + R2 OA" },
      { value: "30 min", label: "7-PART CONV." },
      { value: "7 min", label: "TECH ROUND" },
      { value: "7 to 8m", label: "HR ROUND" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical AMCAT/SHL campus drive; candidate's sample relocation answer stripped). Five rounds: 90m Grammar/Aptitude + Picture Perception, 90m Tech & Psychometric (same day; tip: clear >= 90% test cases), 30m 7-section Conversational, 7m project-focused Technical Interview, and 7 to 8m HR Interview. Final verdict was NOT disclosed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "to4-ov", num: "01", label: "Overview & 5-Round Pipeline", meta: "AMCAT/SHL", isActual: true },
      { id: "to4-oa", num: "02", label: "Rounds 1 to 3: Assessments", meta: "90+90+30m", isActual: true },
      { id: "to4-intv", num: "03", label: "Rounds 4 & 5: Tech & HR (9 Qs)", meta: "7m + 7-8m", isActual: true },
      { id: "to4-pr", num: "04", label: "Additional Practice Drills", meta: "Practice", isActual: false },
      { id: "to4-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "to4-ov",
        num: "1",
        title: "Overview & Hiring Structure",
        subtitle: "Five-round AMCAT/SHL campus drive with concise project-only TI",
        isActual: true,
        badge: "5 ROUNDS",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Mode", "Tech Mahindra - On-campus placement drive"],
              ["Platform", "AMCAT / SHL across Rounds 2 and 3"],
              ["R1 -> R2 Timing", "Round 2 held on the same day after clearing Round 1"],
              ["Interview Durations", "Technical: ~7 minutes  |  HR: 7 to 8 minutes"],
              ["Final Outcome", "Not disclosed in candidate report"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 5-Round Campus Drive",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. Gram+Pic", sub: "90 min" },
                { title: "2. Tech+Psy", sub: "90m (Same Day)", accent: true },
                { title: "3. Conv.", sub: "30m / 7 Parts" },
                { title: "4. Tech", sub: "7m Projects" },
                { title: "5. HR", sub: "7-8m Fit", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "to4-oa",
        num: "2",
        title: "Rounds 1 to 3: Assessments",
        subtitle: "Picture perception gate, coding/psychometric, and 7-section speech test",
        forceNewCol: true,
        isActual: true,
        badge: "ROUNDS 1 to 3",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Disclosed Scope & Tips"],
            widths: [27, 73],
            rows: [
              ["R1 (90 min)", "Grammar & Aptitude sections unlock Picture Perception (briefly describe thoughts about an on-screen picture; exact image undisclosed)."],
              ["R2 (90 min)", "AMCAT/SHL: 2 easy-to-moderate coding Qs, pseudocode, DSA, CS fundamentals + straightforward psychometric test. Tip: aim for >= 90% test cases passed."],
              ["R3 (30 min)", "AMCAT/SHL Conversational test: 7 sections testing listening comprehension and spoken responses."],
            ],
          },
        ],
      },
      {
        id: "to4-intv",
        num: "3",
        title: "Rounds 4 & 5: Tech & HR Questions",
        subtitle: "7m project-focused TI + 7 to 8m HR (sample relocation answer stripped)",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (9)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Project", text: "What is the most recent project you have worked on?" },
              { num: "T2", subLabel: "Problem", text: "What problem statement does your project solve?" },
              { num: "T3", subLabel: "Team Role", text: "What was your individual contribution to the group project?" },
              { num: "T4", subLabel: "Adaptability", text: "How flexible are you with switching between technologies?" },
              { num: "H1", subLabel: "HR Intro", text: "Give a quick introduction and share your family background." },
              { num: "H2", subLabel: "Project", text: "Provide a brief overview of your recent project and the challenges faced." },
              { num: "H3", subLabel: "Mobility", text: "Are you open to relocating to another city?" },
              { num: "H4", subLabel: "Teamwork", text: "Describe yourself in a group setting." },
              { num: "H5", subLabel: "Company", text: "What do you know about Tech Mahindra?" },
            ],
          },
        ],
      },
      {
        id: "to4-pr",
        num: "4",
        title: "Additional Practice Questions",
        subtitle: "NOT reported verbatim - picture perception & rapid project pitch drills",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE (3)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Pitch", text: "Summarize your flagship project in 60 seconds: problem, architecture, your exact PRs/modules, and one measurable outcome." },
              { num: "P2", subLabel: "Picture", text: "Draft a structured 150-word story covering characters, conflict, action taken, and resolution for a workplace photograph." },
              { num: "P3", subLabel: "CS Check", text: "Revise pseudocode tracing loops, pointer swaps, and basic Big-O growth comparisons before R2." },
            ],
          },
        ],
      },
      {
        id: "to4-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/tech-mahindra-interview-experience-on-campus-2024-25/"],
            ],
          },
        ],
      },
    ],
  },

  // 9. Tech Mahindra On-Campus Interview Experience 5
  {
    filename: "Tech_Mahindra_On_Campus_Interview_Experience_5.pdf",
    logoSub: "ON-CAMPUS",
    headerPrefix: "TECH MAHINDRA OC",
    headerShort: "EXPERIENCE 5",
    pdfSubject: "Tech Mahindra On-Campus Interview Experience 5 - Questions Only",
    footerBottom: "BEENEXT  |  Tech Mahindra On-Campus Series  |  Questions Only",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ON-CAMPUS",
    title: "Tech Mahindra On-Campus Interview Experience 5",
    subtitle: "90m 4-Section Written OA  |  Web Dev (React vs Angular, Node) + DSA + HR",
    reportTypeBadge: "VERIFIED GFG REPORT  |  3 ROUNDS DETAILED  |  OUTCOME UNDISCLOSED",
    coverStats: [
      { value: "90 min", label: "4-PART WRITTEN" },
      { value: "Web Dev", label: "REACT/ANGULAR/NODE" },
      { value: "DSA", label: "LIST + ARRAYS" },
      { value: "Undisclosed", label: "FINAL VERDICT" },
    ],
    noticeTitle: "SOURCE VERIFICATION & ROUND COUNT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical campus drive). Candidate stated '4 different rounds' in the opening line and then documented 3 rounds (90m Written Test, Technical Interview, HR Interview). Final outcome was NOT disclosed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "to5-ov", num: "01", label: "Overview & 90-min Written OA", meta: "4 Sections", isActual: true },
      { id: "to5-intv", num: "02", label: "Rounds 2 & 3: Tech & HR Scope", meta: "12 Items", isActual: true },
      { id: "to5-pr", num: "03", label: "Coding Spec & Web/DBMS Drills", meta: "Spec + 2 Q", isActual: false },
      { id: "to5-src", num: "04", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "to5-ov",
        num: "1",
        title: "Overview & Round 1 Written Test (90 min)",
        subtitle: "Four written test sections reported (exact counts undisclosed)",
        isActual: true,
        badge: "ROUND 1 (90M)",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Disclosed Topics"],
            widths: [30, 70],
            rows: [
              ["Quantitative Aptitude", "Arithmetic, algebra, and data interpretation."],
              ["Logical Reasoning", "Problem-solving puzzles and pattern recognition."],
              ["Verbal Ability", "Grammar, reading comprehension, and vocabulary."],
              ["Technical Knowledge", "Basic programming and computer science fundamentals."],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported Campus Flow (3 Detailed Rounds)",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. Written", sub: "90m / 4 Parts" },
                { title: "2. Tech", sub: "Web + DSA + DB", accent: true },
                { title: "3. HR", sub: "Goals & Fit" },
                { title: "Note", sub: "4th Undisclosed", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "to5-intv",
        num: "2",
        title: "Rounds 2 & 3: Reported Tech & HR Questions",
        subtitle: "Web development (React/Angular/Node), linked list, binary search, map & DBMS",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (12)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Project", text: "Walk through your web development project in detail." },
              { num: "T2", subLabel: "Frontend", text: "Why did you prefer React instead of Angular?" },
              { num: "T3", subLabel: "Full-Stack", text: "How did you integrate the frontend and backend?" },
              { num: "T4", subLabel: "Backend", text: "Questions about Node.js architecture and usage (sub-prompts undisclosed)." },
              { num: "T5", subLabel: "Coding", text: "Reverse a linked list (plus array-based coding challenges)." },
              { num: "T6", subLabel: "DSA", text: "What is Binary Search?" },
              { num: "T7", subLabel: "DSA", text: "What is a Map data structure?" },
              { num: "T8", subLabel: "DBMS", text: "Explain Normal Forms in DBMS." },
              { num: "H1", subLabel: "HR Profile", text: "Discuss your background, strengths, and weaknesses." },
              { num: "H2", subLabel: "HR Goals", text: "What are your career goals?" },
              { num: "H3", subLabel: "Company", text: "Why are you choosing Tech Mahindra?" },
              { num: "H4", subLabel: "Situational", text: "Situational prompts assessing problem-solving and decision-making." },
            ],
          },
        ],
      },
      {
        id: "to5-pr",
        num: "3",
        title: "Coding Spec & Web/DBMS Practice",
        subtitle: "Verified spec for T5 + targeted practice drills (NO solutions)",
        forceNewPage: true,
        isActual: false,
        badge: "SPEC + PRACTICE",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "T5 Spec: Reverse a Singly Linked List",
              tag: "RECONSTRUCTED",
              statement: "Given head of a singly linked list of N nodes, reverse all next pointers and output values from new head to tail.",
              rules: ["Target O(N) time and O(1) auxiliary space."],
              constraints: ["0 <= N <= 10^5"],
              samples: [{ label: "S1", input: "1 -> 2 -> 3 -> 4", output: "4 -> 3 -> 2 -> 1" }],
            },
          },
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "React/Ang", text: "Compare React's library approach and Virtual DOM against Angular's full MVC/framework ecosystem and TypeScript tooling." },
              { num: "P2", subLabel: "Map / Hash", text: "Contrast ordered balanced-tree maps against hash-table maps across lookup complexity and key ordering." },
            ],
          },
        ],
      },
      {
        id: "to5-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/tech-mahindra-interview-experience-on-campus-6/"],
            ],
          },
        ],
      },
    ],
  },

  // 10. Tech Mahindra On-Campus Interview Experience 6
  {
    filename: "Tech_Mahindra_On_Campus_Interview_Experience_6.pdf",
    logoSub: "ON-CAMPUS",
    headerPrefix: "TECH MAHINDRA OC",
    headerShort: "EXPERIENCE 6",
    pdfSubject: "Tech Mahindra On-Campus Interview Experience 6 - Questions Only",
    footerBottom: "BEENEXT  |  Tech Mahindra On-Campus Series  |  Questions Only",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ON-CAMPUS (SHL VIRTUAL)",
    title: "Tech Mahindra On-Campus Interview Experience 6",
    subtitle: "Virtual SHL 5-Round Drive  |  70% Cut-off  |  2-Year Bond  |  30-35m TI + 15-20m HR",
    reportTypeBadge: "VERIFIED GFG REPORT  |  5 SHL ROUNDS  |  OUTCOME UNDISCLOSED",
    coverStats: [
      { value: "70%", label: "NEW CUT-OFF" },
      { value: "2 Years", label: "BOND TERM" },
      { value: "1.5 hrs", label: "SHL SPEECH" },
      { value: "Undisclosed", label: "FINAL VERDICT" },
    ],
    noticeTitle: "SOURCE VERIFICATION & UNDISCLOSED ITEMS NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical SHL virtual campus drive). Cut-off noted as increased from 60% to 70% throughout (10th/SSC to Graduation/PG); bond of 2 years from joining date. Exact coding exercise in Round 4 and exact 2-min extempore topic in Round 5 were NOT disclosed — none are fabricated. Final verdict undisclosed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "to6-ov", num: "01", label: "Overview, 70% Cut-off & Bond", meta: "2-Yr Bond", isActual: true },
      { id: "to6-oa", num: "02", label: "Rounds 1 to 3: SHL Assessments", meta: "Elimination", isActual: true },
      { id: "to6-intv", num: "03", label: "Rounds 4 & 5: Tech & HR (11 Qs)", meta: "30-35m+15-20m", isActual: true },
      { id: "to6-pr", num: "04", label: "Additional Practice Drills", meta: "Practice", isActual: false },
      { id: "to6-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "to6-ov",
        num: "1",
        title: "Overview, Cut-off & Bond",
        subtitle: "Five elimination rounds hosted entirely on the SHL platform",
        isActual: true,
        badge: "SHL VIRTUAL",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Platform", "Tech Mahindra - SHL platform across all 5 virtual rounds"],
              ["Academic Cut-off", "70% throughout (10th/SSC through UG/PG), raised from earlier 60%"],
              ["Service Bond", "2 years from the date of joining the company"],
              ["Interview Times", "Technical: 30 to 35 min  |  HR: 15 to 20 min (note: source typo wrote 'technical' for HR duration)"],
              ["Final Outcome", "Not disclosed in candidate report"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 5-Round Virtual SHL Drive",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. MCQ+Story", sub: "45m + 25m" },
                { title: "2. Code+Psy", sub: "45m + 15m", accent: true },
                { title: "3. SHL Conv.", sub: "1.5 Hours" },
                { title: "4. Tech", sub: "30 to 35m" },
                { title: "5. HR", sub: "15 to 20m", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "to6-oa",
        num: "2",
        title: "Rounds 1 to 3: SHL Assessments",
        subtitle: "Every online round acted as an elimination gate",
        forceNewCol: true,
        isActual: true,
        badge: "ROUNDS 1 to 3",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Duration", "Disclosed Content"],
            widths: [20, 18, 62],
            rows: [
              ["R1. Apti+Eng", "45 min", "Aptitude & English MCQs (no negative marking, SHL)."],
              ["R1. Story", "25 min", "Story writing on given medium-difficulty topic (topic undisclosed)."],
              ["R2. Coding", "45 min", "2 coding problems (1 easy, 1 medium; statements undisclosed)."],
              ["R2. Psych", "15 min", "70 to 75 MCQ-based psychometric questions."],
              ["R3. Speech", "1.5 hrs", "Boot-style SHL conversational test: listen & repeat sentences, fill-in-the-blanks, etc."],
            ],
          },
        ],
      },
      {
        id: "to6-intv",
        num: "3",
        title: "Rounds 4 & 5: Tech & HR Questions",
        subtitle: "SHL virtual interviews (undisclosed coding task & extempore topic kept blank)",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (11)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Intro", text: "Tell me about yourself." },
              { num: "T2", subLabel: "Strength", text: "Which technical subject are you most confident in?" },
              { num: "T3", subLabel: "Project", text: "Tell me about your project." },
              { num: "T4", subLabel: "Role", text: "What was your specific role in the project?" },
              { num: "T5", subLabel: "Language", text: "What is your favorite programming language, and why?" },
              { num: "T6", subLabel: "Coding", text: "Write a basic program (exact programming exercise NOT disclosed)." },
              { num: "T7", subLabel: "Closing", text: "Do you have any questions for me?" },
              { num: "H1", subLabel: "HR Intro", text: "Tell me about yourself." },
              { num: "H2", subLabel: "Extempore", text: "Speak for 2 minutes on an assigned topic (exact topic NOT disclosed)." },
              { num: "H3", subLabel: "Scenario", text: "Condition-based questions requesting your opinion (exact scenarios undisclosed)." },
              { num: "H4", subLabel: "Closing", text: "Do you have any questions for me?" },
            ],
          },
        ],
      },
      {
        id: "to6-pr",
        num: "4",
        title: "Additional Practice Questions",
        subtitle: "NOT reported verbatim - warm-up drills for SHL coding & extempore",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE (3)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Extempore", text: "Practice structuring a 2-minute impromptu talk using Point -> Example -> Trade-off -> Conclusion." },
              { num: "P2", subLabel: "Basic Code", text: "Drill clean, bug-free implementations of prime checking, frequency counting, and palindrome checks in your preferred language." },
              { num: "P3", subLabel: "SHL Audio", text: "Practice sentence-repeat fluency with headphones in a quiet room to minimize speech-recognition errors." },
            ],
          },
        ],
      },
      {
        id: "to6-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/tech-mahindra-interview-experience-on-campus-2/"],
            ],
          },
        ],
      },
    ],
  },
];
