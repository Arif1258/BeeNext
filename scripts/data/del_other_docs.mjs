/**
 * Deloitte: BTA 1 & 2, Technology Analyst 1 & 2, Technology & Transformation 1, NLA 1
 * Verified verbatim from GeeksforGeeks.
 * Strictly NO dates, months, or years anywhere outside verbatim source URLs.
 * Strictly QUESTIONS ONLY (zero answers, solutions, hints, or solution code).
 */

export const DEL_OTHER_DOCS = [
  // 7. Deloitte Business Technology Analyst Interview Experience 1
  {
    filename: "Deloitte_Business_Technology_Analyst_Interview_Experience_1.pdf",
    logoSub: "BTA (USI)",
    headerPrefix: "DELOITTE BTA",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "Deloitte Business Technology Analyst Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Deloitte BTA Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  BUSINESS TECHNOLOGY ANALYST",
    title: "Deloitte Business Technology Analyst Interview Experience 1",
    subtitle: "Deloitte USI  |  OA + Versant  |  45m Tech + 45m Managerial + 30m HR",
    reportTypeBadge: "VERIFIED GFG REPORT  |  5 STAGES  |  OUTCOME UNDISCLOSED",
    coverStats: [
      { value: "45m + 45m", label: "TECH + MANAGERIAL" },
      { value: "30 min", label: "HR ROUND" },
      { value: "Versant", label: "ELIM. SPEECH" },
      { value: "Undisclosed", label: "FINAL VERDICT" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical Deloitte USI BTA campus report; month/year stripped). OA (Apti, Tech MCQs, 1 SQL, 1 easy coding) + Versant (both elimination; 5 days later interviews): 45m Technical, 45m Managerial, and 30m HR. Final outcome was not disclosed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "db1-ov", num: "01", label: "Overview & 5-Stage Pipeline", meta: "120m Intvs", isActual: true },
      { id: "db1-t", num: "02", label: "R1 Tech (~45m) - 6 Items", meta: "Python/Web", isActual: true },
      { id: "db1-m", num: "03", label: "R2 Managerial (~45m) - 6 Items", meta: "Distributed", isActual: true },
      { id: "db1-h", num: "04", label: "R3 HR (~30m) + Pyramid Spec", meta: "8 Qs + Spec", isActual: true },
      { id: "db1-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "db1-ov",
        num: "1",
        title: "Overview & Pre-Interview Rounds",
        subtitle: "OA + Versant elimination gates followed by 3 full-length interviews",
        isActual: true,
        badge: "5 STAGES",
        blocks: [
          {
            type: "table",
            headers: ["Stage", "Duration / Notes"],
            widths: [30, 70],
            rows: [
              ["Pre-Intv OA", "Aptitude + Technical MCQs + 1 SQL query + 1 easy coding (elimination)"],
              ["Versant Test", "Spoken communication elimination round; interviews held 5 days later"],
              ["R1 Technical", "~45 minutes (interviewer interrupted purposely to test composure)"],
              ["R2 Managerial", "~45 minutes (deep dive on a DIFFERENT project + scripting + scenarios)"],
              ["R3 HR", "~30 minutes (hackathons, leadership, goals, 'purpose of life')"],
            ],
          },
        ],
      },
      {
        id: "db1-t",
        num: "2",
        title: "Round 1: Technical Interview (~45 min)",
        subtitle: "Project defense under interruption, Python patterns/sorting, OOP & Bootstrap",
        forceNewCol: true,
        isActual: true,
        badge: "TECH (6)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Project", text: "Explain a resume project (purpose, stack choices over alternatives) under rapid follow-ups for 10 to 15 min." },
              { num: "T2", subLabel: "Python", text: "Code an inverted full star pyramid in Python on the interviewer's laptop." },
              { num: "T3", subLabel: "OOPs", text: "Answer OOPs questions simultaneously while writing the Python code." },
              { num: "T4", subLabel: "Sorting", text: "Sort a random integer array: discuss Bubble Sort vs Merge Sort complexities and code Merge Sort in Python." },
              { num: "T5", subLabel: "HTML", text: "What is the use of the HTML <marquee> tag?" },
              { num: "T6", subLabel: "Bootstrap", text: "State the advantages of using Bootstrap (+ closing Q&A)." },
            ],
          },
        ],
      },
      {
        id: "db1-m",
        num: "3",
        title: "Round 2: Managerial (~45 min)",
        subtitle: "Distributed compute, concurrency, Excel automation & deadline conflicts",
        isActual: true,
        badge: "MANAGERIAL (6)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "M1", subLabel: "Project DB", text: "Database migration strategy for a second resume project (distinct from R1)." },
              { num: "M2", subLabel: "Systems", text: "Scope of parallel/distributed computing and concurrency control in that project." },
              { num: "M3", subLabel: "Automation", text: "Write/explain Python scripting to automate simple Excel input and output." },
              { num: "M4", subLabel: "Deadline", text: "If a colleague needs help close to their deadline while your own team also faces a tight deadline, how will you handle it?" },
              { num: "M5", subLabel: "Team", text: "Describe one difficult team situation you faced and how you managed it." },
              { num: "M6", subLabel: "Adaptability", text: "What if we assign a role outside your domain? What will you do if rejected?" },
            ],
          },
        ],
      },
      {
        id: "db1-h",
        num: "4",
        title: "Round 3: HR (~30 min) & Pattern Spec",
        subtitle: "Hackathons, goals, 'purpose of life' + Python pyramid spec (NO solutions)",
        forceNewCol: true,
        isActual: true,
        badge: "HR (8) + SPEC",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "H1", subLabel: "Hackathons", text: "How many hackathons did you win, key learnings, and team leadership style?" },
              { num: "H2", subLabel: "Strengths", text: "What are your biggest strengths?" },
              { num: "H3", subLabel: "Goals", text: "What are your career objectives?" },
              { num: "H4", subLabel: "Company", text: "What do you know about Deloitte, and why Deloitte?" },
              { num: "H5", subLabel: "Higher Ed", text: "Do you have plans for higher education?" },
              { num: "H6", subLabel: "5-Yr Plan", text: "Where do you see yourself in 5 years?" },
              { num: "H7", subLabel: "Unique Q", text: "What is the purpose of your life?" },
              { num: "H8", subLabel: "Closing", text: "Any questions for the interviewer?" },
            ],
          },
          {
            type: "codingSpec",
            spec: {
              title: "T2 Spec: Inverted Full Pyramid (N Rows)",
              tag: "REPORTED TASK",
              statement: "For row i = N down to 1, print (N - i) leading spaces then (2*i - 1) stars.",
              rules: [],
              constraints: ["1 <= N <= 20"],
              samples: [{ label: "S1 (N=3)", input: "3", output: "*****\n ***\n  *" }],
            },
          },
        ],
      },
      {
        id: "db1-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/deloitte-usi-interview-experience-business-technology-analyst-on-campus/"],
            ],
          },
        ],
      },
    ],
  },

  // 8. Deloitte Business Technology Analyst Interview Experience 2
  {
    filename: "Deloitte_Business_Technology_Analyst_Interview_Experience_2.pdf",
    logoSub: "BTA TRACK",
    headerPrefix: "DELOITTE BTA",
    headerShort: "EXPERIENCE 2",
    pdfSubject: "Deloitte Business Technology Analyst Interview Experience 2 - Questions Only",
    footerBottom: "BEENEXT  |  Deloitte BTA Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  BUSINESS TECHNOLOGY ANALYST",
    title: "Deloitte Business Technology Analyst Interview Experience 2",
    subtitle: "Campus Drive  |  6.5 CGPA  |  129m OA + 30m GD/JAM + 25m Video",
    reportTypeBadge: "VERIFIED GFG REPORT  |  3 ROUNDS  |  OUTCOME UNDISCLOSED",
    coverStats: [
      { value: "3", label: "ROUNDS REPORTED" },
      { value: "6.5+", label: "MIN CGPA" },
      { value: "129 min", label: "ONLINE TEST" },
      { value: "25 min", label: "VIDEO INTV" },
    ],
    noticeTitle: "CODING VARIANT & SOURCE NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (university campus BTA drive; final outcome undisclosed). Minimum CGPA: 6.5. IMPORTANT: Candidate described the live coding task as 'similar to the Bursting Balloons problem' — do NOT assume it was identical to the standard LeetCode 312 Burst Balloons specification. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "db2-ov", num: "01", label: "Overview & 3-Round Flow", meta: "6.5 CGPA", isActual: true },
      { id: "db2-intv", num: "02", label: "Video Interview Questions (8)", meta: "25 min", isActual: true },
      { id: "db2-pr", num: "03", label: "Additional Practice Notes", meta: "Practice", isActual: false },
      { id: "db2-src", num: "04", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "db2-ov",
        num: "1",
        title: "Overview & Pre-Interview Stages",
        subtitle: "129-minute assessment + 30-minute JAM/GD + 25-minute video interview",
        isActual: true,
        badge: "3 ROUNDS",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Duration & Disclosed Details"],
            widths: [28, 72],
            rows: [
              ["Eligibility", "University campus drive; minimum CGPA of 6.5"],
              ["R1. Online Test", "129 min (labeled 'Online Coding Interview'): aptitude, reasoning, verbal skills."],
              ["R2. GD / JAM", "30 min: pick from list of topics, speak ~2 min each (extempore style)."],
              ["R3. Video Call", "25 min friendly interview (OOP, SQL, Java, live coding, HR fit)."],
              ["Final Outcome", "Not disclosed in candidate report"],
            ],
          },
        ],
      },
      {
        id: "db2-intv",
        num: "2",
        title: "Round 3: Reported Questions (8 Items)",
        subtitle: "Resume skills (Java, OOP, SQL), Bursting-Balloons-like prompt & HR",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (8)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Intro", text: "Background, self-introduction, and interest in the BTA role." },
              { num: "T2", subLabel: "OOPs", text: "Object-Oriented Programming questions (exact prompts undisclosed)." },
              { num: "T3", subLabel: "SQL", text: "SQL query-writing questions (exact schemas undisclosed)." },
              { num: "T4", subLabel: "Java", text: "Java fundamentals based on resume skills." },
              { num: "T5", subLabel: "Live Code", text: "Problem described as similar to 'Bursting Balloons' (exact rules/constraints NOT disclosed — do NOT assume identical to LeetCode 312)." },
              { num: "H1", subLabel: "Role Fit", text: "Why do you think you are a good fit for the BTA role?" },
              { num: "H2", subLabel: "PPT / Co.", text: "What did you learn about Deloitte from the Pre-Placement Talk?" },
              { num: "H3", subLabel: "Hobbies", text: "Share hobbies, extracurriculars, and interests outside academics." },
            ],
          },
        ],
      },
      {
        id: "db2-pr",
        num: "3",
        title: "Additional Practice Notes",
        subtitle: "NOT reported verbatim - JAM & DP/greedy clarification",
        forceNewPage: true,
        isActual: false,
        badge: "PRACTICE (2)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "JAM Drill", text: "Practice speaking 2 minutes clearly on a chosen tech/business topic with zero filler words (opening -> 2 points -> crisp summary)." },
              { num: "P2", subLabel: "Clarify Code", text: "Whenever an interviewer cites a classic puzzle name ('balloons'), confirm scoring rules, boundary values, and whether balloons can pop sequentially or together." },
            ],
          },
        ],
      },
      {
        id: "db2-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/deloitte-interview-experience-for-fresher/"],
            ],
          },
        ],
      },
    ],
  },

  // 9. Deloitte Technology Analyst Interview Experience 1
  {
    filename: "Deloitte_Technology_Analyst_Interview_Experience_1.pdf",
    logoSub: "TECH ANALYST",
    headerPrefix: "DELOITTE TA",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "Deloitte Technology Analyst Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Deloitte Tech Analyst Series  |  Questions Only",
    categoryLabel: "COMPANY PREPARATION SERIES  |  CYBER & STRATEGIC RISK",
    title: "Deloitte Technology Analyst Interview Experience 1",
    subtitle: "Cyber & Strategic Risk  |  90m 5-Part OA (75% Cutoff)  |  20 of 206 Selected",
    reportTypeBadge: "VERIFIED GFG REPORT  |  2 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "90 min", label: "5 TIMED PARTS" },
      { value: "75%", label: "EACH SECTION" },
      { value: "206 -> 20", label: "CAMPUS FUNNEL" },
      { value: "Selected", label: "SAME DAY" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (on-campus Cyber & Strategic Risk drive; dates stripped). Profile 1: Technology Analyst (Cyber & Strategic Risk); Profile 2: Analytics Specialist Assistant (Audit & Assurance). 90m own-platform OA enforced 75% cutoff per section + 75% overall. Funnel: 206 -> 66 -> 20 selected (same day). Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "dt1-ov", num: "01", label: "Overview & 90m Timed OA Table", meta: "75% Cutoff", isActual: true },
      { id: "dt1-intv", num: "02", label: "Round 2: Tech & HR (11 Qs)", meta: "Cyber Focus", isActual: true },
      { id: "dt1-pr", num: "03", label: "Additional Practice: Cyber Drills", meta: "Practice", isActual: false },
      { id: "dt1-src", num: "04", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "dt1-ov",
        num: "1",
        title: "Overview & 90m OA Section Timers",
        subtitle: "75% sectional AND overall cutoff on Deloitte's own platform (206 -> 66 -> 20)",
        isActual: true,
        badge: "SELECTED (20/206)",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Questions", "Duration"],
            widths: [54, 22, 24],
            rows: [
              ["1. Verbal Ability", "13", "13 min"],
              ["2. Reasoning Ability", "12", "12 min"],
              ["3. Quantitative Ability", "10", "10 min"],
              ["4. Technical (OOP/OS/DBMS/SQL/Excel)", "30", "30 min"],
              ["5. Coding (Easy-Medium)", "2", "25 min"],
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "HARD TIMING & CUTOFF",
            text: "Strict per-section timers (90 min total) with 75% required in EACH section and 75% overall. Results in 2 days (66 of 206 shortlisted; 20 selected same day).",
          },
        ],
      },
      {
        id: "dt1-intv",
        num: "2",
        title: "Round 2: Combined Tech + HR (11 Qs)",
        subtitle: "Project defense, cybersecurity fundamentals, internship & teammate scenarios",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (11)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Intro", text: "Self-introduction, projects, and certifications listed on resume." },
              { num: "T2", subLabel: "Stack Choice", text: "What alternatives existed, and why did you pick that technology for your project?" },
              { num: "T3", subLabel: "Challenges", text: "What development challenges did you face, and how did you overcome them?" },
              { num: "T4", subLabel: "Impact", text: "What is the real-world scope and application of your project?" },
              { num: "T5", subLabel: "Cyber", text: "What do you know about cybersecurity?" },
              { num: "T6", subLabel: "Attacks", text: "Name and describe common cyber attacks." },
              { num: "T7", subLabel: "Detection", text: "How can we identify unauthorized access or hacking on a system?" },
              { num: "T8", subLabel: "Tools", text: "What common tools are used in cybersecurity (or categories of tools)?" },
              { num: "H1", subLabel: "Internship", text: "Internship experience, team coordination, and key learnings." },
              { num: "H2", subLabel: "Goals", text: "Career aspirations and how Deloitte can help you achieve them." },
              { num: "H3", subLabel: "Scenario", text: "How would you handle team members who are not contributing, impacting your work?" },
            ],
          },
        ],
      },
      {
        id: "dt1-pr",
        num: "3",
        title: "Additional Practice Questions",
        subtitle: "NOT reported verbatim - Cyber & Strategic Risk drills",
        forceNewPage: true,
        isActual: false,
        badge: "PRACTICE (2)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Risk Controls", text: "Map SIEM, EDR, WAF, and vulnerability scanners to Preventive, Detective, and Corrective control types." },
              { num: "P2", subLabel: "MS Excel", text: "Review lookup formulas, pivot tables, and conditional formatting tested alongside SQL in the 30Q Technical section." },
            ],
          },
        ],
      },
      {
        id: "dt1-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/deloitte-interview-experience-for-technology-analyst-or-equivalentcyber-strategic-risk-on-campus-2024/"],
            ],
          },
        ],
      },
    ],
  },

  // 10. Deloitte Technology Analyst Interview Experience 2
  {
    filename: "Deloitte_Technology_Analyst_Interview_Experience_2.pdf",
    logoSub: "TECH ANALYST",
    headerPrefix: "DELOITTE TA",
    headerShort: "EXPERIENCE 2",
    pdfSubject: "Deloitte Technology Analyst Interview Experience 2 - Questions Only",
    footerBottom: "BEENEXT  |  Deloitte Tech Analyst Series  |  Questions Only",
    categoryLabel: "COMPANY PREPARATION SERIES  |  DELOITTE USI TECH ANALYST",
    title: "Deloitte Technology Analyst Interview Experience 2",
    subtitle: "Deloitte USI Virtual  |  AMCAT OA  |  186 -> 64 Funnel  |  Notepad Pattern",
    reportTypeBadge: "VERIFIED GFG REPORT  |  2 ROUNDS  |  TIMING DISCREPANCY FLAGGED",
    coverStats: [
      { value: "2", label: "ROUNDS REPORTED" },
      { value: "AMCAT", label: "75 QUESTIONS" },
      { value: "186 -> 64", label: "CAMPUS FUNNEL" },
      { value: "GMeet", label: "NOTEPAD CODE" },
    ],
    noticeTitle: "TIMING DISCREPANCY & SOURCE NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical USI virtual campus drive, open to all branches; dates/years stripped). CRITICAL: The original post writes '70 minutes' as the overall AMCAT duration while listing section timers summing to 95 minutes (25m + 35m + 35m). Neither contradictory total is presented as a confirmed fact. Personal outcome was not explicitly stated (64 selected overall). Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "dt2-ov", num: "01", label: "Overview & Timing Discrepancy", meta: "186 -> 64", isActual: true },
      { id: "dt2-intv", num: "02", label: "Round 2: GMeet Interview (6 Qs)", meta: "Notepad", isActual: true },
      { id: "dt2-pr", num: "03", label: "Additional Practice Note", meta: "Practice", isActual: false },
      { id: "dt2-src", num: "04", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "dt2-ov",
        num: "1",
        title: "Overview & AMCAT Timing Note",
        subtitle: "Explicitly flags inconsistent timing reported by original author",
        isActual: true,
        badge: "ALL BRANCHES",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Reported Count", "Reported Time*"],
            widths: [42, 28, 30],
            rows: [
              ["Verbal Ability", "25 questions", "25 min"],
              ["Logical Reasoning", "25 questions", "35 min"],
              ["Quantitative Aptitude", "25 questions", "35 min"],
              ["Stated Total (inconsistent)*", "75 questions", "'70 min' written*"],
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "DISCREPANCY FLAGGED (DO NOT ASSUME)",
            text: "*25 + 35 + 35 = 95 minutes, conflicting with the author's stated '70 minutes' total. Funnel: ~186 shortlisted -> 64 selected overall (personal outcome not stated).",
          },
        ],
      },
      {
        id: "dt2-intv",
        num: "2",
        title: "Round 2: GMeet Technical Interview",
        subtitle: "Projects, scenario prompt, Notepad pattern code & HR questions",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (6)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Intro", text: "Introduce yourself." },
              { num: "Q2", subLabel: "Projects", text: "Discussion on internships and projects listed on your resume." },
              { num: "Q3", subLabel: "Scenario", text: "Scenario-based question grounded in your projects (exact scenario undisclosed)." },
              { num: "Q4", subLabel: "Notepad Code", text: "Write code in Notepad to print a pyramid/star pattern (exact shape undisclosed)." },
              { num: "Q5", subLabel: "HR Goals", text: "Where do you see yourself after 5 years?" },
              { num: "Q6", subLabel: "HR Fit", text: "Why should we hire you?" },
            ],
          },
        ],
      },
      {
        id: "dt2-pr",
        num: "3",
        title: "Additional Practice Drill",
        subtitle: "NOT reported verbatim - Notepad coding readiness",
        forceNewPage: true,
        isActual: false,
        badge: "PRACTICE (1)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "No-IDE Drill", text: "Practice typing clean nested-loop pyramid patterns in a plain editor without autocomplete, double-checking off-by-one spaces." },
            ],
          },
        ],
      },
      {
        id: "dt2-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/deloitte-usi-technology-analyst-interview-experience-on-campus-2021/"],
            ],
          },
        ],
      },
    ],
  },

  // 11. Deloitte Technology & Transformation Interview Experience 1
  {
    filename: "Deloitte_Technology_Transformation_Interview_Experience_1.pdf",
    logoSub: "TECH & TRANS.",
    headerPrefix: "DELOITTE T&T",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "Deloitte Technology & Transformation Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Deloitte T&T Series  |  Questions Only",
    categoryLabel: "COMPANY PREPARATION SERIES  |  TECHNOLOGY & TRANSFORMATION",
    title: "Deloitte Technology & Transformation Interview Experience 1",
    subtitle: "Deloitte India (Intern + FTE)  |  60m NO-Coding OA + Auto Case Study",
    reportTypeBadge: "VERIFIED GFG REPORT  |  3 ROUNDS  |  NOT SELECTED",
    coverStats: [
      { value: "9 Roles", label: "T&T PROFILES" },
      { value: "60 min", label: "NO-CODING OA" },
      { value: "15 to 20m", label: "CASE STUDY" },
      { value: "Rejected", label: "2 HRS POST PI" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (Deloitte India intern-cum-FTE campus drive; year stripped). Explicitly confirms NO coding questions in Round 1 OA. Includes all 9 disclosed Technology & Transformation profiles, the automobile sales group case study (7 to 9 students, 1 moderator), and Round 3 Personal Interview. Verdict: NOT SELECTED (rejection email after 2 hours). Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "dtt-ov", num: "01", label: "Overview & 9 T&T Profiles", meta: "No Coding OA", isActual: true },
      { id: "dtt-rounds", num: "02", label: "All 3 Rounds & Case Study", meta: "Auto Sales", isActual: true },
      { id: "dtt-pr", num: "03", label: "Case Study Practice Drills", meta: "Practice", isActual: false },
      { id: "dtt-src", num: "04", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "dtt-ov",
        num: "1",
        title: "Overview & 9 Disclosed T&T Profiles",
        subtitle: "Deloitte India internship-cum-FTE campus recruitment",
        isActual: true,
        badge: "NOT SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Offered Profile Group", "Profile Names (Verbatim)"],
            widths: [30, 70],
            rows: [
              ["EAD Profiles", "EAD-ADMM | EAD_AI Data_IA | EAD-A"],
              ["ETP Profiles", "ETP TST | ETP Oracle | ETP_SAP"],
              ["Customer & Other", "PDICMS | Customer M&C | Customer Sales and Service"],
              ["Verdict / Timing", "Rejected 2 hours after Round 3 Personal Interview"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 3-Round Deloitte India T&T Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. 60m OA", sub: "NO Coding Qs" },
                { title: "2. Case Study", sub: "200-250 / 7 to 9 grp", accent: true },
                { title: "3. Personal PI", sub: "Projects+Skills" },
                { title: "Verdict", sub: "Rejected (2h)", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "dtt-rounds",
        num: "2",
        title: "Reported Round Details (5 Items)",
        subtitle: "60m MCQ OA, 15 to 20m automobile case study, and resume PI",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL ITEMS (5)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R1a", subLabel: "Cognitive", text: "60m OA Section 1: Quantitative Aptitude, Logical Reasoning, Verbal Ability (Easy to Medium)." },
              { num: "R1b", subLabel: "Technical", text: "60m OA Section 2 (NO coding questions): Computer Networks, Network Security, OOPs, DSA, OS, Pseudocode, Flowchart, and SQL." },
              { num: "R2", subLabel: "Case Study", text: "Business scenario (200 to 250 shortlisted; groups of 7 to 9; 1 moderator; 15 to 20 min): Propose strategies to improve sales for an automobile company." },
              { num: "R3a", subLabel: "PI Intro", text: "Self-introduction (exact follow-up prompts undisclosed)." },
              { num: "R3b", subLabel: "PI Core", text: "Project and technical-skills discussion based strictly on the resume." },
            ],
          },
        ],
      },
      {
        id: "dtt-pr",
        num: "3",
        title: "Additional Case Study Practice",
        subtitle: "NOT reported verbatim - structuring auto-sales consulting discussions",
        forceNewPage: true,
        isActual: false,
        badge: "PRACTICE (2)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Case Frame", text: "Break 'improve automobile sales' into Volume vs Price drivers: product mix/EVs, dealership financing, digital lead funnel, after-sales loyalty, and regional targeting." },
              { num: "P2", subLabel: "Group Role", text: "In a 7 to 9 person moderated case, time-box speaking slots, synthesize conflicting ideas, and tie recommendations to measurable KPIs." },
            ],
          },
        ],
      },
      {
        id: "dtt-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/deloitte-india-interview-experience-on-campus-2024/"],
            ],
          },
        ],
      },
    ],
  },

  // 12. Deloitte NLA Interview Experience 1
  {
    filename: "Deloitte_NLA_Interview_Experience_1.pdf",
    logoSub: "NLA TRACK",
    headerPrefix: "DELOITTE NLA",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "Deloitte NLA Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Deloitte NLA Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  NATIONAL LEVEL ASSESSMENT",
    title: "Deloitte NLA Interview Experience 1",
    subtitle: "HirePro 90m OA (65 MCQ + 2 Code)  |  30 to 40m Video  |  Not Qualified",
    reportTypeBadge: "VERIFIED GFG REPORT  |  2 ROUNDS  |  NOT QUALIFIED",
    coverStats: [
      { value: "HirePro", label: "OA PLATFORM" },
      { value: "67Q / 90m", label: "NO NEG. MARK" },
      { value: "30 to 40m", label: "VIDEO ROUND" },
      { value: "Not Qual.", label: "FINAL STATUS" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (Deloitte National Level Assessment, Analyst/Associate; date stripped). Platform: HirePro Test Anatomy (90 min, 5 sections, 67 Qs = 65 MCQs + 2 easy coding, NO negative marking, free navigation). Combined 30 to 40m online video interview. Status: NOT QUALIFIED (results announced within a few days). Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "dn1-ov", num: "01", label: "Overview & HirePro OA Anatomy", meta: "67Q / 90m", isActual: true },
      { id: "dn1-intv", num: "02", label: "Round 2: Tech & Behavioral (7 Qs)", meta: "30 to 40m", isActual: true },
      { id: "dn1-pr", num: "03", label: "Coding Spec: Missing Number", meta: "Spec", isActual: false },
      { id: "dn1-src", num: "04", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "dn1-ov",
        num: "1",
        title: "Overview & HirePro Test Anatomy",
        subtitle: "Entry-level fresher NLA process (0 yrs exp, India)",
        isActual: true,
        badge: "NOT QUALIFIED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Role / Track", "Deloitte NLA - Analyst / Associate (Fresher, 0 yrs experience)"],
              ["OA Platform", "HirePro Test Anatomy (free navigation between sections)"],
              ["OA Breakdown", "90 min, 5 sections, 67 Qs (65 MCQs + 2 easy coding), NO negative marking"],
              ["Round 2 Format", "30 to 40 min online video interview (tech + live code + behavioral)"],
              ["Outcome", "Not Qualified (results announced within a few days)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported Deloitte NLA Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. HirePro OA", sub: "65 MCQ + 2 Code" },
                { title: "2. Video Intv", sub: "30 to 40m Live", accent: true },
                { title: "Verdict", sub: "Not Qualified", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "dn1-intv",
        num: "2",
        title: "Round 2: Reported Questions (7 Items)",
        subtitle: "Projects, deadline cancellation, missing number 1..N + complexity & OOP",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (7)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Intro", text: "Self-introduction and background overview." },
              { num: "Q2", subLabel: "Projects", text: "Detailed discussion on academic and personal projects." },
              { num: "Q3", subLabel: "Scenario", text: "How would you handle a situation where a project is canceled close to the deadline?" },
              { num: "Q4", subLabel: "Live Code", text: "Find the missing number from a sequence containing integers 1 to N." },
              { num: "Q5", subLabel: "Follow-up", text: "Analyze time and space complexity (and alternative approaches)." },
              { num: "Q6", subLabel: "OOPs", text: "Explain Inheritance, Polymorphism, Encapsulation, and Abstraction." },
              { num: "Q7", subLabel: "Soft Skills", text: "Questions evaluating teamwork, adaptability, and communication." },
            ],
          },
        ],
      },
      {
        id: "dn1-pr",
        num: "3",
        title: "Reconstructed Spec (No Solutions)",
        subtitle: "Verified I/O spec for Q4 Missing Number (NO approach or code)",
        forceNewPage: true,
        isActual: false,
        badge: "SPEC (1)",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Q4 Spec: Missing Number in 1 to N",
              tag: "REPORTED TASK",
              statement: "Given N and an unsorted array of (N - 1) distinct integers from 1..N, output the single missing integer.",
              rules: ["Compare overflow safety across approaches for large N."],
              constraints: ["2 <= N <= 10^6"],
              samples: [{ label: "S1", input: "5\n4 1 5 2", output: "3" }],
            },
          },
        ],
      },
      {
        id: "dn1-src",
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
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/deloitte-interview-experience-through-nla/"],
            ],
          },
        ],
      },
    ],
  },
];
