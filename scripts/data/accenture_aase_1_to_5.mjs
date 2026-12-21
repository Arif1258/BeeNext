/**
 * Accenture AASE (Advanced Associate Software Engineer) & Advanced-Track Interview Experiences 1–5
 * Strictly QUESTIONS ONLY — zero answers, solutions, hints, approaches, SQL answers, or code implementations.
 * Every source URL below was directly fetched (HTTP 200) and read verbatim from GeeksforGeeks.
 * Unreachable Reddit/Taro/LeetCode links (403/429) were transparently replaced with distinct verified GFG reports.
 */

export const AASE_DOCS_1_TO_5 = [
  // =========================================================================
  // AASE 1: 2026 Batch, On-Campus, Selected (December 2025)
  // =========================================================================
  {
    filename: "Accenture_AASE_Interview_Experience_1.pdf",
    logoSub: "AASE TRACK",
    headerPrefix: "ACCENTURE AASE",
    headerShort: "EXPERIENCE 1 (2026 BATCH, DEC 2025)",
    pdfSubject: "Accenture AASE Interview Experience 1 - 2026 Batch (Dec 2025) - Questions Only",
    footerBottom: "BEENEXT  |  Accenture AASE Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ACCENTURE AASE",
    title: "Accenture AASE Interview Experience 1",
    subtitle: "AASE (2026 Batch) | On-Campus | Selected (December 2025)",
    reportTypeBadge: "VERIFIED GFG REPORT  |  NEW 2025-26 PATTERN  |  SELECTED",
    coverStats: [
      { value: "4", label: "STAGES + SCREEN" },
      { value: "50 Q", label: "BEHAVIORAL" },
      { value: "3-PART", label: "FE + SQL + DSA" },
      { value: "03 Dec", label: "SELECTED DATE" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks (published 29 Dec 2025). Exact match for the 2026 Batch AASE on-campus report (note: candidate wrote 'Associate Application Software Engineer' under the AASE profile). Preserves the new 2025-26 pattern: 50 behavioral + gamified cognitive, Tech MCQs, 3-part Coding (HTML/CSS/JS + SQL Joins + Dynamic Sliding Window), Communication (TPO re-attempt after glitch), and 10 Nov interview (2-hr retry). Exact coding/SQL/UI prompts were undisclosed; Sections 5-6 provide separately labeled practice tasks. Strictly QUESTIONS ONLY.",
    footerLeft: "BEENEXT  |  Accenture AASE Interview Experience 1  |  Questions Only",
    tocEntries: [
      { id: "aase1-ov", num: "01", label: "Candidate Timeline & Technical Obstacles", meta: "Dec 2025", isActual: true },
      { id: "aase1-oa", num: "02", label: "Assessment Rounds 1-3 (New Pattern)", meta: "Reported", isActual: true },
      { id: "aase1-comm", num: "03", label: "Comm Glitch, TPO Escalation & Interview Qs", meta: "7 Qs", isActual: true },
      { id: "aase1-dsa", num: "04", label: "Practice Coding: Dynamic Sliding Window", meta: "Practice" },
      { id: "aase1-sql", num: "05", label: "Practice SQL Joins Task (Schema & Data)", meta: "SQL Spec" },
      { id: "aase1-fe", num: "06", label: "Practice Frontend Task (HTML/CSS/JS)", meta: "UI Spec" },
      { id: "aase1-src", num: "07", label: "Checklist & Verified Source Link", meta: "Ref" },
    ],
    sections: [
      {
        id: "aase1-ov",
        num: "1",
        title: "Candidate Information & Exact Timeline",
        subtitle: "On-Campus 2026 Batch | Selected for AASE profile on 03 Dec 2025",
        isActual: true,
        badge: "SELECTED (AASE)",
        blocks: [
          {
            type: "table",
            headers: ["Milestone", "Verified / Disclosed Detail"],
            widths: [35, 65],
            rows: [
              ["Profile Offered", "AASE (candidate wrote 'Associate Application Software Engineer')"],
              ["Batch / Mode", "2026 Batch — On-Campus Recruitment"],
              ["Registration", "17 Sep 2025 on Accenture official portal (PAN upload mandatory)"],
              ["Assessment Venue/Date", "13 Oct 2025 — Conducted inside college labs"],
              ["Communication Round", "Home (faced glitch -> auto-rejection -> TPO escalated -> re-attempt)"],
              ["Slot Selection Mail", "07 Nov 2025"],
              ["Final Interview", "10 Nov 2025, chosen 10:00 AM (joined ~12:00 PM after retries)"],
              ["Result Date / Source", "03 Dec 2025 — Selected list via TPO (SELECTED for AASE)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Verified 2025-26 AASE Campus Timeline",
              tag: "NEW PATTERN",
              height: 86,
              caption: "PAN card mismatches caused portal errors; persistence resolved both Comm & Interview glitches.",
              steps: [
                { title: "Register", sub: "17 Sep (PAN)", accent: true },
                { title: "R1-R3 OA", sub: "13 Oct 2025" },
                { title: "Comm Retry", sub: "Via TPO / HR", accent: true },
                { title: "Interview", sub: "10 Nov (12PM)" },
                { title: "Selected", sub: "03 Dec 2025", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "aase1-oa",
        num: "2",
        title: "Assessment Rounds 1-3 (13 October 2025)",
        subtitle: "Exact new-pattern structure disclosed by the candidate",
        isActual: true,
        badge: "ROUNDS 1-3",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Type & Topics Reported", "Difficulty"],
            widths: [22, 58, 20],
            rows: [
              ["Round 1: Behavioral & Cognitive", "Behavioral: 50 situational/behavioral MCQs (instinct-based, no heavy prep). Cognitive: Game-based aptitude (maze pathfinding, pattern recognition, small calculations).", "Easy"],
              ["Round 2: Technical MCQs", "MCQs covering Computer Networks, Cloud Computing, Pseudocode, and Software Development concepts.", "Moderate (concept)"],
              ["Round 3: Coding — Frontend", "HTML, CSS, and JavaScript web development task. Exact prompt undisclosed.", "Balanced"],
              ["Round 3: Coding — SQL", "SQL query based on joins; required understanding the given database schema. Exact schema undisclosed.", "Balanced"],
              ["Round 3: Coding — DSA", "1 backend problem based on Dynamic Sliding Window. Exact statement undisclosed.", "Balanced"],
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "UNDISCLOSED PROMPTS NOTICE",
            text: "Exact durations, MCQ counts, HTML/CSS/JS specs, SQL table schemas, and the Dynamic Sliding Window statement were not disclosed verbatim in the candidate article. Sections 4-6 are separately labeled practice tasks aligned to those three exact domains.",
          },
        ],
      },
      {
        id: "aase1-comm",
        num: "3",
        title: "Comm Glitch, Interview Retry & 7 Reported Questions",
        subtitle: "How persistence secured the 10 Nov 2025 interview & exact questions asked",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (7)",
        blocks: [
          {
            type: "callout",
            accent: false,
            title: "DOCUMENTED OBSTACLES & RECOVERY",
            text: "Communication Round (Home): Technical error triggered a system-generated rejection mail; candidate contacted TPO -> HR issued a re-attempt mail and cleared it. Final Interview (10 Nov 2025): Could not join at 10:00 AM, retried ~2 hours despite receiving an 'interview cancelled' mail, and finally joined around 12:00 PM.",
          },
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Provide your introduction." },
              { num: "Q2", subLabel: "Project Choice", text: "Why did you choose this project?" },
              { num: "Q3", subLabel: "Tech Stack", text: "Why did you select this particular technology stack?" },
              { num: "Q4", subLabel: "Database / Perf", text: "How did you improve query performance in your project?" },
              { num: "Q5", subLabel: "Architecture", text: "Walk through a deep dive into your project architecture and key technical decisions (exact follow-ups not listed verbatim)." },
              { num: "Q6", subLabel: "HR", text: "Tell me about your family." },
              { num: "Q7", subLabel: "HR & Closing", text: "Why Accenture? Do you have any questions for us?" },
            ],
          },
        ],
      },
      {
        id: "aase1-dsa",
        num: "4",
        title: "Practice Coding: Dynamic Sliding Window",
        subtitle: "Separately labeled practice problem aligned to Round 3 Backend/DSA (NOT verbatim OA)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE ONLY",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "P1. Longest Subarray with Sum At Most K  [PRACTICE]",
              tag: "PRACTICE - MEDIUM",
              statement:
                "Given an array A of N positive integers and an integer budget K, compute the maximum length of any contiguous subarray whose elements sum to at most K. Output 0 if every individual element exceeds K.",
              rules: [
                "Input Line 1: Two integers N and K.",
                "Input Line 2: N positive integers A[0..N-1].",
                "Output: Single integer — maximum valid subarray length.",
              ],
              constraints: ["1 <= N <= 2 * 10^5", "1 <= A[i] <= 10^6", "1 <= K <= 10^12"],
              samples: [
                { label: "Sample 1", input: "6 7\n2 1 5 1 3 2", output: "3" },
                { label: "Sample 2", input: "6 5\n4 2 1 1 1 3", output: "4" },
              ],
            },
          },
          {
            type: "questions",
            items: [
              { num: "P2", subLabel: "Tech MCQ Prep", text: "Explain the difference between synchronous blocking I/O and asynchronous event-driven I/O in networked applications." },
              { num: "P3", subLabel: "SDLC Prep", text: "Compare regression testing, smoke testing, and sanity testing after a hotfix deployment." },
            ],
          },
        ],
      },
      {
        id: "aase1-sql",
        num: "5",
        title: "Practice SQL Joins Task (No Solutions)",
        subtitle: "Separately labeled schema & requirements aligned to Round 3 SQL (NOT verbatim OA)",
        forceNewPage: true,
        isActual: false,
        badge: "SQL PRACTICE",
        blocks: [
          {
            type: "sqlSpec",
            spec: {
              title: "P4. Department Budget Utilization Report",
              tag: "PRACTICE - JOINS",
              context:
                "An enterprise tracks departments and employee project allocations across two tables. Write a SQL query (on your own — zero solutions shown here) matching the requirements below.",
              tables: [
                {
                  headers: ["departments", "Type", "Description"],
                  widths: [28, 22, 50],
                  rows: [
                    ["dept_id", "INT PK", "Unique department identifier"],
                    ["dept_name", "VARCHAR(50)", "e.g., Cloud, Security, Data"],
                    ["budget", "INT", "Quarterly budget in USD"],
                  ],
                },
                {
                  headers: ["dept_id", "dept_name", "budget"],
                  widths: [20, 40, 40],
                  rows: [
                    ["10", "Cloud", "50000"],
                    ["20", "Security", "35000"],
                    ["30", "QA", "20000"],
                  ],
                },
                {
                  headers: ["emp_id", "emp_name", "dept_id (FK)", "salary"],
                  widths: [18, 30, 26, 26],
                  rows: [
                    ["101", "Asha", "10", "22000"],
                    ["102", "Rohan", "10", "31000"],
                    ["103", "Meera", "20", "18000"],
                  ],
                },
              ],
              requirements: [
                "Include EVERY department from departments — even departments with zero assigned employees (e.g., QA).",
                "Calculate the employee count (0 when none) and total salary spend (0 instead of NULL when none) per department.",
                "Compute remaining budget as (budget - total_spend) and flag whether total spend exceeds budget ('OVER' vs 'WITHIN').",
                "Sort rows by remaining budget ascending, then dept_name ascending.",
              ],
              expectedCols: "dept_name | emp_count | total_spend | remaining_budget | budget_status",
            },
          },
        ],
      },
      {
        id: "aase1-fe",
        num: "6",
        title: "Practice Frontend Task (HTML / CSS / JS)",
        subtitle: "Separately labeled task requirements aligned to Round 3 Frontend (zero code solutions)",
        forceNewCol: true,
        isActual: false,
        badge: "UI PRACTICE",
        blocks: [
          {
            type: "frontendSpec",
            spec: {
              title: "P5. Interactive Task Priority Filter Card",
              tag: "PRACTICE - HTML/CSS/JS",
              description:
                "Build a responsive single-page task tracker card allowing users to add tasks with a title and priority (Low, Medium, High), filter visible tasks by priority, toggle completion state, and delete items without page reload.",
              requirements: [
                "Render a labeled form with a text input (#task-title), priority dropdown (#task-priority), and Add button (#add-btn).",
                "Maintain an accessible task list displaying title, priority badge text, completion checkbox, and Remove button.",
                "Provide filter toggle buttons (All, High, Medium, Low) updating visible items and showing an active state styling.",
                "Display a live summary counter formatted as 'Showing X of Y tasks (Z completed)'.",
                "Arrange layout cleanly on both 360px mobile viewports and desktop screens with clear visual hierarchy.",
              ],
              acceptance: [
                "Trim whitespace and block empty/whitespace-only task titles with an inline error message (no browser alert popups).",
                "Switching filters must preserve completion state and task order.",
                "Deleting the final visible task under an active filter should show a clear empty-state message.",
              ],
            },
          },
        ],
      },
      {
        id: "aase1-src",
        num: "7",
        title: "Checklist & Verified Source Link",
        subtitle: "December 2025 AASE 2026-batch reference record",
        forceNewPage: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Ensure PAN card details and photo match portal entries BEFORE the registration deadline.",
              "Prepare all 3 Round 3 tracks simultaneously: HTML/CSS/JS DOM logic, SQL joins/aggregates, and sliding-window DSA.",
              "Document any online assessment or lobby error with screenshots and immediately escalate to your college TPO.",
              "Prepare clear reasoning for how you optimized query performance and chose your project's tech stack.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks — Interview Experiences"],
              ["Article Title", "Accenture Interview Experience (AASE - 2026 Batch On-Campus)"],
              ["Published / Updated", "29 Dec 2025"],
              ["Verification", "Directly fetched HTTP 200 and read verbatim"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/accenture-interview-experience-for-aase-advanced-associate-software-engineer-2026-batch-on-campus/"],
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // AASE 2: New Delhi (MAIT IPU) — Verified Replacement for Chennai Feb 2026
  // =========================================================================
  {
    filename: "Accenture_AASE_Interview_Experience_2.pdf",
    logoSub: "AASE TRACK",
    headerPrefix: "ACCENTURE AASE",
    headerShort: "EXPERIENCE 2 (NEW DELHI, JAN 2025)",
    pdfSubject: "Accenture AASE Interview Experience 2 - New Delhi, MAIT IPU - Questions Only",
    footerBottom: "BEENEXT  |  Accenture AASE Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ACCENTURE AASE",
    title: "Accenture AASE Interview Experience 2",
    subtitle: "AASE Role | New Delhi (MAIT IPU) | Published January 2025",
    reportTypeBadge: "VERIFIED GFG REPLACEMENT  |  AASE ROLE  |  RESULT AWAITED",
    coverStats: [
      { value: "3", label: "STAGES REPORTED" },
      { value: "30 min", label: "SCREENING OA" },
      { value: "15 min", label: "COMM TEST" },
      { value: "20-25m", label: "TECH VIDEO INTV" },
    ],
    noticeTitle: "REPLACEMENT & SOURCE VERIFICATION NOTICE",
    noticeText:
      "The originally referenced Chennai Feb 2026 post on Taro/Reddit could not be directly verified (HTTP 429/403). Per policy, this PDF replaces it with a distinct, directly verified GeeksforGeeks AASE candidate report (MAIT IPU, New Delhi; interview 19 Sep 2024; published 29 Jan 2025). Preserves the candidate's exact 3-stage flow, proprietary-software glitch notes, and 4 interview prompts. Result was awaited at publication. Strictly QUESTIONS ONLY.",
    footerLeft: "BEENEXT  |  Accenture AASE Interview Experience 2  |  Questions Only",
    tocEntries: [
      { id: "aase2-ov", num: "01", label: "Candidate Profile & Verification Note", meta: "New Delhi", isActual: true },
      { id: "aase2-rounds", num: "02", label: "Round-Wise Format & Software Glitches", meta: "Reported", isActual: true },
      { id: "aase2-intv", num: "03", label: "Reported Interview Questions & Reflections", meta: "4 Qs", isActual: true },
      { id: "aase2-pr", num: "04", label: "Practice: Quantitative, AI Projects & Tech Qs", meta: "10 Qs" },
      { id: "aase2-src", num: "05", label: "Checklist & Verified Source Link", meta: "Ref" },
    ],
    sections: [
      {
        id: "aase2-ov",
        num: "1",
        title: "Candidate Profile & Replacement Metadata",
        subtitle: "Verified GFG AASE experience — MAIT IPU, New Delhi",
        isActual: true,
        badge: "VERIFIED AASE",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [35, 65],
            rows: [
              ["Company / Role", "Accenture — Advanced Associate Software Engineer (AASE)"],
              ["Candidate Status", "Final-year student, MAIT IPU (already held a higher-package offer)"],
              ["Location", "New Delhi, India"],
              ["Interview Date", "19 September 2024"],
              ["Published / Updated", "29 January 2025"],
              ["Interest Expressed", "AI-related innovation projects inside Accenture"],
              ["Final Outcome", "Results awaited at time of publication"],
              ["Why Included Here", "Verified replacement for unfetchable Chennai Feb 2026 Taro/Reddit link"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 3-Stage Process (New Delhi AASE)",
              tag: "STAGE FLOW",
              height: 86,
              caption: "Proprietary video call software froze and exited twice due to network/power issues.",
              steps: [
                { title: "1. Screening", sub: "30m Apt + Code", accent: true },
                { title: "2. Comm Test", sub: "15m Recorded" },
                { title: "Slot Pick", sub: "Portal Select", accent: true },
                { title: "3. Tech Call", sub: "20-25m Video" },
                { title: "Status", sub: "Awaited", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "aase2-rounds",
        num: "2",
        title: "Round-Wise Format & Technical Obstacles",
        subtitle: "Exact durations and software reliability observations reported",
        isActual: true,
        badge: "ROUNDS 1-3",
        blocks: [
          {
            type: "table",
            headers: ["Stage", "Duration & Mode", "Disclosed Focus & Obstacles"],
            widths: [20, 26, 54],
            rows: [
              ["1. Initial Screening", "30 min / Online", "Quantitative aptitude, logical reasoning, and basic coding problems. No obstacles faced. Exact statements undisclosed."],
              ["2. Communication", "15 min / Recorded", "English proficiency, fluency, and clarity. Cleared smoothly with no obstacles."],
              ["3. Technical Video", "20-25 min / Proprietary", "Interviewer video froze several times; meeting exited twice due to network/power issues. Initial blame placed on candidate despite connectivity glitch. Candidate could not control call UI. Rushed pacing limited follow-ups."],
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "CANDIDATE REFLECTION SUMMARY",
            text: "Interviewer did not deliver a structured introduction or feedback and appeared rushed. The candidate rejoined promptly after disconnections, kept calm, and asked about AI-focused initiatives. Note: exact coding prompts were not disclosed.",
          },
        ],
      },
      {
        id: "aase2-intv",
        num: "3",
        title: "Reported Interview Questions",
        subtitle: "Verbatim questions disclosed from the 19 Sep 2024 session",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (4)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Introduce yourself." },
              { num: "Q2", subLabel: "Project 1", text: "Explain any one of your projects." },
              { num: "Q3", subLabel: "Project 2", text: "Explain another project." },
              { num: "Q4", subLabel: "Closing", text: "Do you have any questions for me? (Candidate discussed Accenture's ongoing AI-related initiatives and innovation focus.)" },
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "UNDISCLOSED FOLLOW-UPS",
            text: "Because the session suffered disconnections and rushed pacing, no deeper technical follow-up prompts were asked or recorded beyond explaining two projects and candidate questions.",
          },
        ],
      },
      {
        id: "aase2-pr",
        num: "4",
        title: "Additional Practice: Quant, Two-Project Defense & AI",
        subtitle: "Separately labeled unique practice questions (zero answers or hints)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE (10 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Quant", text: "A service API handles 1,200 requests/min at 96% cache hit ratio; if traffic grows 25% and hit ratio drops to 92%, how many more requests/min hit the origin database?" },
              { num: "P2", subLabel: "Logical", text: "Five engineers deploy in sequence (A before C, D immediately after B, E not first or last); determine which valid schedules exist if A is second." },
              { num: "P3", subLabel: "Project Pitch", text: "Contrast two separate projects on your resume by explaining how their data flow, persistence layer, and deployment complexity differ." },
              { num: "P4", subLabel: "Project Tradeoff", text: "If asked to demo a project in strictly 90 seconds during a rushed call, which architecture details do you keep and which do you omit?" },
              { num: "P5", subLabel: "AI Readiness", text: "Explain the operational difference between prompt engineering, Retrieval-Augmented Generation (RAG), and fine-tuning a foundation model for enterprise clients." },
              { num: "P6", subLabel: "AI Evaluation", text: "How do hallucination risks and data-privacy boundaries differ when using a public LLM API versus a private enterprise-hosted endpoint?" },
              { num: "P7", subLabel: "System Reliability", text: "Describe how you verify whether a dropped browser video call was caused by local packet loss, ISP DNS failure, or remote server timeout." },
              { num: "P8", subLabel: "Communication", text: "Record a 60-second self-introduction without hesitations covering degree, two projects, core stack, and target AASE contribution." },
              { num: "P9", subLabel: "Behavioral", text: "How would you respond calmly if a stakeholder prematurely blamed your side for an outage caused by a shared platform glitch?" },
              { num: "P10", subLabel: "Role Fit", text: "Prepare two specific questions comparing Accenture's Applied Intelligence practice with custom software engineering delivery teams." },
            ],
          },
        ],
      },
      {
        id: "aase2-src",
        num: "5",
        title: "Checklist & Verified Source Link",
        subtitle: "Verification metadata for Experience 2",
        forceNewCol: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Prepare crisp 90-second explanations for AT LEAST two distinct resume projects in case the panel jumps straight between them.",
              "Keep backup mobile hotspot power/internet ready — proprietary video software drops are common.",
              "Maintain composure during glitches and steer closing Q&A toward genuine Accenture technology initiatives.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks — Interview Experiences"],
              ["Article Title", "Accenture Interview Experience for AASE Role (2024)"],
              ["Candidate / College", "Final-year student, MAIT IPU, New Delhi"],
              ["Interview / Published", "19 Sep 2024 / 29 Jan 2025"],
              ["Verification", "Directly fetched HTTP 200 and read verbatim"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/accenture-interview-experience-for-aase-role-2024/"],
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // AASE 3: On-Campus Dual-Track ASE/AASE — Verified Replacement for Bengaluru Sep 2026
  // =========================================================================
  {
    filename: "Accenture_AASE_Interview_Experience_3.pdf",
    logoSub: "ASE / AASE TRACK",
    headerPrefix: "ACCENTURE AASE",
    headerShort: "EXPERIENCE 3 (DUAL-TRACK, UPDATED OCT 2024)",
    pdfSubject: "Accenture AASE Interview Experience 3 - Dual-Track ASE/AASE - Questions Only",
    footerBottom: "BEENEXT  |  Accenture AASE Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ACCENTURE AASE",
    title: "Accenture AASE Interview Experience 3",
    subtitle: "ASE & Advanced ASE (AASE) Dual-Track | On-Campus (Updated Oct 2024)",
    reportTypeBadge: "VERIFIED GFG REPLACEMENT  |  AASE MATRIX  |  TWO SUM + STRINGS",
    coverStats: [
      { value: "4", label: "ROUNDS REPORTED" },
      { value: "90 Q", label: "90 MIN (4 PARTS)" },
      { value: "2 Q", label: "TWO SUM + STR" },
      { value: "6 Q", label: "INTERVIEW QS" },
    ],
    noticeTitle: "REPLACEMENT & SOURCE VERIFICATION NOTICE",
    noticeText:
      "The originally referenced Bengaluru Sep 2026 post could not be directly verified (HTTP 429/403). Replaced with a distinct, richly detailed GeeksforGeeks ASE/AASE dual-track report (published 8 Sep 2023; last updated 1 Oct 2024; lists Accenture India hubs incl. Bengaluru, Mumbai, Gurugram, Hyderabad, Pune, Chennai, Noida, Kolkata, New Delhi). Preserves the exact AASE vs ASE coding-outcome matrix, Two Sum + String coding items, and 6 verbatim interview questions. Strictly QUESTIONS ONLY.",
    footerLeft: "BEENEXT  |  Accenture AASE Interview Experience 3  |  Questions Only",
    tocEntries: [
      { id: "aase3-ov", num: "01", label: "Dual-Track Overview & India Offices Note", meta: "Verified", isActual: true },
      { id: "aase3-r12", num: "02", label: "Round 1 (90 Q) & AASE Coding Matrix", meta: "Matrix", isActual: true },
      { id: "aase3-code", num: "03", label: "Coding Specs: Two Sum & String Task", meta: "2 Specs", isActual: true },
      { id: "aase3-intv", num: "04", label: "Round 3 (Comm) & 6 Interview Questions", meta: "6 Qs", isActual: true },
      { id: "aase3-pr", num: "05", label: "Practice: Web, Mock Tests & Full-Stack Qs", meta: "8 Qs" },
      { id: "aase3-src", num: "06", label: "Checklist & Verified Source Link", meta: "Ref" },
    ],
    sections: [
      {
        id: "aase3-ov",
        num: "1",
        title: "Dual-Track Overview & Eligibility Notes",
        subtitle: "ASE vs Advanced ASE (AASE) campus hiring mechanics",
        isActual: true,
        badge: "VERIFIED REPORT",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [35, 65],
            rows: [
              ["Roles Covered", "Associate Software Engineer (ASE) & Advanced ASE (AASE)"],
              ["Published / Updated", "08 Sep 2023 (Last Updated: 01 Oct 2024)"],
              ["Eligibility Factors", "CV quality, active backlogs, and portal eligibility screening"],
              ["India Offices Cited", "Bengaluru, Mumbai, Gurugram, Hyderabad, Pune, Chennai, Noida, Kolkata, New Delhi"],
              ["Round Structure", "4 rounds: Aptitude/Tech MCQs -> Coding -> Comm -> Tech+HR"],
              ["Interview Duration", "25-30 minutes; LOI expected within a few weeks after selection"],
              ["Replacement Note", "Substitutes unfetchable Bengaluru Sep 2026 Reddit/Taro entry"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 4-Round Dual-Track Flow",
              tag: "STAGE FLOW",
              height: 86,
              caption: "Passing all test cases on both Round 2 coding problems strongly increased AASE probability.",
              steps: [
                { title: "1. MCQ Test", sub: "90 Q / 90 min", accent: true },
                { title: "2. Coding", sub: "45m / 2 Qs" },
                { title: "3. Comm Eval", sub: "High Mic Sens", accent: true },
                { title: "4. Tech + HR", sub: "25-30 min" },
                { title: "LOI Mail", sub: "Few Weeks", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "aase3-r12",
        num: "2",
        title: "Round 1 Breakdown & Candidate's AASE Matrix",
        subtitle: "Customizable section order (90 Qs / 90m) + test-case outcome observation",
        isActual: true,
        badge: "AASE VS ASE",
        blocks: [
          {
            type: "table",
            headers: ["Round 1 Section", "Disclosed Content & Difficulty"],
            widths: [34, 66],
            rows: [
              ["Aptitude, Analytical & Logical", "Fundamental-to-intermediate reasoning; choose section order freely."],
              ["Vocabulary & Grammar", "Intermediate-level verbal ability and grammar."],
              ["Pseudocode Challenge", "Identify errors or trace outputs in pseudocode snippets."],
              ["Technical MCQs", "MS Office, Cloud Computing, Networking (tricky; 10 mock tests advised)."],
            ],
          },
          {
            type: "subheading",
            text: "Candidate's Personal Observation: Coding Outcome vs Role Allocation",
          },
          {
            type: "table",
            headers: ["Round 2 Outcome", "Observed Role Likelihood (Not Official Guarantee)"],
            widths: [46, 54],
            rows: [
              ["All test cases passed on BOTH coding Qs", "Comparatively higher chance of AASE after interview"],
              ["1 full pass + 2nd question partial pass", "Lower AASE chance; stronger chance for ASE"],
              ["Only 1 coding question solved", "Either ASE after interview or reduced invite chance"],
            ],
          },
        ],
      },
      {
        id: "aase3-code",
        num: "3",
        title: "Round 2: Coding Problem Specifications (45 Min)",
        subtitle: "Reported Q1 (Two Sum) + Q2 (Strings — exact statement undisclosed, labeled practice)",
        forceNewPage: true,
        isActual: true,
        badge: "ROUND 2 SPECS",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Q1. Two Sum  [REPORTED CLASSIC PROBLEM]",
              tag: "REPORTED - EASY/MED",
              statement:
                "Given an integer array nums of length N and an integer target, return the indices (0-indexed) of two distinct elements in nums whose sum equals target. Assume exactly one valid pair exists for each test input, and you may not reuse the same element twice.",
              rules: [
                "Input Line 1: Integers N and target.",
                "Input Line 2: N integers nums[0..N-1] (may include negatives or duplicates).",
                "Output: Two indices i and j (i < j).",
              ],
              constraints: ["2 <= N <= 10^5", "-10^9 <= nums[i], target <= 10^9"],
              samples: [
                { label: "Sample 1", input: "4 9\n2 7 11 15", output: "0 1" },
                { label: "Sample 2", input: "3 6\n3 2 4", output: "1 2" },
              ],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "Q2. Longest Palindromic Substring Length  [PRACTICE]",
              tag: "UNDISCLOSED STR Q",
              statement:
                "The candidate reported 'Question based on Strings' without disclosing exact wording. As a separately labeled practice item: given a string S, compute the length of the longest contiguous substring of S that reads identically forward and backward.",
              rules: [
                "Input: Single string S of lowercase letters / digits.",
                "Output: Integer length >= 1.",
              ],
              constraints: ["1 <= |S| <= 2000"],
              samples: [
                { label: "Practice Sample 1", input: "babad", output: "3" },
                { label: "Practice Sample 2", input: "cbbd", output: "2" },
              ],
            },
          },
        ],
      },
      {
        id: "aase3-intv",
        num: "4",
        title: "Round 3 (Comm) & Round 4 (6 Verbatim Questions)",
        subtitle: "25-30 min interview + exact microphone sensitivity observations",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (6)",
        blocks: [
          {
            type: "callout",
            accent: false,
            title: "ROUND 3: COMMUNICATION EVALUATION",
            text: "Tasks: (1) Read & comprehend displayed texts; (2) Listen to a narrative and repeat within timeframe; (3) Respond to spoken software inquiries. High sensitivity — even breathing registered as external noise; late-night attempt recommended.",
          },
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Start by introducing yourself briefly." },
              { num: "Q2", subLabel: "Project", text: "Delve into the details of your current project." },
              { num: "Q3", subLabel: "Web Tech", text: "Explain the distinctions between HTML, CSS, and JavaScript in a nutshell." },
              { num: "Q4", subLabel: "Internship", text: "Share your insights from your internship experience." },
              { num: "Q5", subLabel: "Academic", text: "Highlight your least favorite subject during your Bachelor of Engineering (B.Tech)." },
              { num: "Q6", subLabel: "Role Focus", text: "Considering your frontend focus, why not explore opportunities in backend or full-stack development?" },
            ],
          },
        ],
      },
      {
        id: "aase3-pr",
        num: "5",
        title: "Additional Practice: Web, Strings & Full-Stack",
        subtitle: "Unique practice prompts (zero answers, hints, or solutions)",
        forceNewPage: true,
        isActual: false,
        badge: "PRACTICE (8 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "HTML/CSS", text: "Compare semantic HTML elements (<article>, <nav>, <main>) against generic <div> containers for accessibility and SEO." },
              { num: "P2", subLabel: "CSS Layout", text: "When should you choose CSS Grid (2D layout) over Flexbox (1D layout) in a responsive dashboard header and card grid?" },
              { num: "P3", subLabel: "JavaScript", text: "Contrast event capturing, target phase, and event bubbling when handling click listeners on nested DOM buttons." },
              { num: "P4", subLabel: "Full Stack", text: "Explain CORS preflight (OPTIONS) requests when a frontend app calls a backend API hosted on a different origin." },
              { num: "P5", subLabel: "DSA Tradeoff", text: "In Two Sum, discuss how time complexity and auxiliary memory change when input is already sorted versus unsorted." },
              { num: "P6", subLabel: "Testing", text: "What edge cases break naive Two Sum checks when duplicate values equal half the target (e.g., [3, 3], target = 6)?" },
              { num: "P7", subLabel: "Cloud MCQs", text: "Compare public, private, hybrid, and community cloud deployment models using regulatory compliance scenarios." },
              { num: "P8", subLabel: "Interview Tip", text: "Draft two concise, technical closing questions about Accenture's modern cloud/full-stack delivery landscape." },
            ],
          },
        ],
      },
      {
        id: "aase3-src",
        num: "6",
        title: "Checklist & Verified Source Link",
        subtitle: "Verification metadata for Experience 3",
        forceNewCol: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Aim to pass 100% of test cases on BOTH coding problems to maximize AASE consideration.",
              "Complete ~10 timed mock tests covering MS Office, Networking, Cloud, and Pseudocode.",
              "Keep answers concise and direct; ask clarifying questions when a prompt is ambiguous.",
              "Review at least 20 real interview experiences before appearing for your final panel.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks — Interview Experiences"],
              ["Article Title", "Accenture Interview Experience for ASE / Advanced ASE"],
              ["Published / Updated", "08 Sep 2023 / 01 Oct 2024"],
              ["Verification", "Directly fetched HTTP 200 and read verbatim"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/accenture-interview-experience-for-ase-advanced-ase-role/"],
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // AASE 4: NIT Kurukshetra, 2026 Pattern (July 2026) — AAEA 11.89 LPA
  // =========================================================================
  {
    filename: "Accenture_AASE_Interview_Experience_4.pdf",
    logoSub: "ADVANCED TRACK",
    headerPrefix: "ACCENTURE AASE",
    headerShort: "EXPERIENCE 4 (NIT KKR, JUL 2026)",
    pdfSubject: "Accenture Advanced Track Experience 4 - NIT Kurukshetra (Jul 2026) - Questions Only",
    footerBottom: "BEENEXT  |  Accenture AASE/Advanced Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ACCENTURE AASE",
    title: "Accenture AASE Interview Experience 4",
    subtitle: "Advanced Application Engineering Analyst (11.89 LPA) | NIT Kurukshetra (July 2026)",
    reportTypeBadge: "VERIFIED JULY 2026  |  AAEA 11.89 LPA  |  3/3 CODING CUTOFF",
    coverStats: [
      { value: "11.89L", label: "REPORTED CTC" },
      { value: "35/300", label: "INTERVIEW LIST" },
      { value: "3/3", label: "SQL+CODE+WEB" },
      { value: "1 Hour", label: "TECH+HR INTV" },
    ],
    noticeTitle: "ROLE CLARIFICATION & REPLACEMENT NOTICE",
    noticeText:
      "The originally referenced Tier-3 Dec 2026 post on Reddit/LeetCode could not be directly verified (HTTP 403). Replaced with a directly verified July 2026 GeeksforGeeks campus report from NIT Kurukshetra. IMPORTANT: The candidate's exact role was Advanced Application Engineering Analyst (11.89 LPA, NOT 6.5 LPA AASE) — included here because it documents Accenture's latest July 2026 3-part OA pattern (SQL + Java/Python-only + HTML/CSS/JS) with a strict 3/3 shortlist cutoff and 1-hour technical interview. Strictly QUESTIONS ONLY.",
    footerLeft: "BEENEXT  |  Accenture AASE/Advanced Experience 4  |  Questions Only",
    tocEntries: [
      { id: "aase4-ov", num: "01", label: "NIT Kurukshetra Overview & Funnel", meta: "Jul 2026", isActual: true },
      { id: "aase4-oa", num: "02", label: "Single-Sitting OA: Game, MCQs & 3/3 Coding", meta: "Strict", isActual: true },
      { id: "aase4-intv", num: "03", label: "1-Hour Technical + HR Interview Topics", meta: "8 Qs", isActual: true },
      { id: "aase4-dsa", num: "04", label: "Practice Coding (Java/Python Only)", meta: "Easy" },
      { id: "aase4-sql", num: "05", label: "Practice SQL Query Task (Medium)", meta: "SQL Spec" },
      { id: "aase4-fe", num: "06", label: "Practice Web Dev Task (HTML/CSS/JS)", meta: "UI Spec" },
      { id: "aase4-src", num: "07", label: "Checklist & Verified Source Link", meta: "Ref" },
    ],
    sections: [
      {
        id: "aase4-ov",
        num: "1",
        title: "NIT Kurukshetra Overview & Funnel",
        subtitle: "B.Tech IT 4th year | July 2026 campus drive (11.89 LPA role)",
        isActual: true,
        badge: "SELECTED (DECLINED)",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [35, 65],
            rows: [
              ["Exact Reported Role", "Advanced Application Engineering Analyst (FTE) — 11.89 LPA"],
              ["College / Branch", "NIT Kurukshetra — B.Tech Information Technology (4th year)"],
              ["Published / Updated", "13 July 2026"],
              ["OA Format / Venue", "Single sitting, same day in college labs w/ Accenture team present"],
              ["Shortlist Funnel", "300 appeared -> ~35 interviewed -> 15 finally accepted"],
              ["Communication Round", "1 week after OA — Explicitly reported as ELIMINATORY"],
              ["Final Interview", "Online (from campus labs), Technical + HR, 1 FULL HOUR"],
              ["Final Outcome", "Selected after 1 month (declined due to another company offer)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "funnel",
              title: "Reported July 2026 Campus Funnel",
              tag: "FUNNEL",
              height: 92,
              stages: [
                { label: "Total Applicants (Approx.)", value: "300", pct: 100 },
                { label: "Interview Shortlist (3/3 OA)", value: "35", pct: 11.7, accent: true },
                { label: "Final Accepted Offers", value: "15", pct: 5.0, accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "aase4-oa",
        num: "2",
        title: "Single-Sitting OA: Exact 2026 Rules & Cutoffs",
        subtitle: "Critical note for C++ coders: coding task allowed Java & Python ONLY",
        isActual: true,
        badge: "3/3 REQUIRED",
        blocks: [
          {
            type: "table",
            headers: ["Sub-Round", "Disclosed Content & Elimination Status", "Difficulty"],
            widths: [22, 58, 20],
            rows: [
              ["1. Memory Game", "Memory-based gaming round. Reported as NON-ELIMINATORY.", "Easy"],
              ["2. Tech MCQs", "OS, DBMS, DevOps, Networking, and Aptitude. ELIMINATORY.", "Moderate"],
              ["3a. SQL Task", "1 SQL query problem. Exact schema undisclosed. ELIMINATORY.", "Medium"],
              ["3b. Core Coding", "1 coding problem — JAVA or PYTHON ONLY (no C++!). ELIMINATORY.", "Easy"],
              ["3c. Web Dev Task", "1 HTML, CSS, JavaScript task. Exact prompt undisclosed. ELIMINATORY.", "Challenging"],
              ["4. Comm Round", "1 week later. Explicitly reported as ELIMINATORY in this drive.", "Reported"],
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "CRITICAL 3/3 SHORTLIST RULE",
            text: "The candidate noted that ONLY candidates who solved all 3/3 tasks correctly in the coding round were shortlisted for interviews. C++ programmers must practice Java or Python syntax specifically for this pattern!",
          },
        ],
      },
      {
        id: "aase4-intv",
        num: "3",
        title: "1-Hour Technical + HR Interview Topics & Questions",
        subtitle: "Online interview attended from campus labs; 1 month wait for offer mail",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (8)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Introduce yourself." },
              { num: "Q2", subLabel: "Deep Project", text: "Walk through a deep dive into your projects (exact follow-up wording varied by project features)." },
              { num: "Q3", subLabel: "Tech Choice", text: "Why did you select this particular tech stack?" },
              { num: "Q4", subLabel: "Database", text: "Compare MongoDB versus SQL in the context of your project." },
              { num: "Q5", subLabel: "Impact Analysis", text: "Change-impact scenario: 'What if we modify this specific feature — what happens and which code modules get affected?'" },
              { num: "Q6", subLabel: "Managerial", text: "Discuss a teamwork experience and how you collaborated." },
              { num: "Q7", subLabel: "Managerial", text: "Share your key achievements." },
              { num: "Q8", subLabel: "Managerial", text: "What are your future career goals?" },
            ],
          },
        ],
      },
      {
        id: "aase4-dsa",
        num: "4",
        title: "Practice Coding (Java / Python Syntax Target)",
        subtitle: "Separately labeled easy coding spec (NOT verbatim OA prompt)",
        forceNewCol: true,
        isActual: false,
        badge: "JAVA / PYTHON",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "P1. Run-Length String Compression  [PRACTICE]",
              tag: "JAVA / PYTHON ONLY",
              statement:
                "Given a non-empty string S of lowercase English letters, compress consecutive repeating characters by outputting each character immediately followed by the count of its consecutive occurrences in that run (always include the count, even for length 1).",
              rules: [
                "Input: Single line string S (a-z only).",
                "Output: Compressed string.",
              ],
              constraints: ["1 <= |S| <= 10^5"],
              samples: [
                { label: "Sample 1", input: "aaabbbccdaa", output: "a3b3c2d1a2" },
                { label: "Sample 2", input: "abcd", output: "a1b1c1d1" },
              ],
            },
          },
          {
            type: "questions",
            items: [
              { num: "P2", subLabel: "DevOps MCQ", text: "Explain the functional difference between Continuous Integration (CI), Continuous Delivery, and Continuous Deployment." },
              { num: "P3", subLabel: "OS MCQ", text: "Distinguish between thrashing, paging, and swapping in virtual memory systems." },
            ],
          },
        ],
      },
      {
        id: "aase4-sql",
        num: "5",
        title: "Practice SQL Query Task (Medium)",
        subtitle: "Separately labeled SQL task (zero SQL solutions included)",
        forceNewPage: true,
        isActual: false,
        badge: "SQL MEDIUM",
        blocks: [
          {
            type: "sqlSpec",
            spec: {
              title: "P4. Second-Highest Order Per Customer Month",
              tag: "PRACTICE - MEDIUM",
              context:
                "An e-commerce database logs customer purchases. Write a query (independently — no SQL answer given) returning the second-highest distinct order amount per customer for orders placed in 2026.",
              tables: [
                {
                  headers: ["order_id", "customer_id", "order_date", "amount", "status"],
                  widths: [16, 20, 24, 18, 22],
                  rows: [
                    ["1", "C01", "2026-03-10", "500", "PAID"],
                    ["2", "C01", "2026-03-15", "900", "PAID"],
                    ["3", "C01", "2026-04-02", "900", "PAID"],
                    ["4", "C01", "2026-04-12", "300", "CANCELLED"],
                    ["5", "C02", "2026-05-01", "450", "PAID"],
                  ],
                },
              ],
              requirements: [
                "Consider ONLY orders with status = 'PAID' and order_date within calendar year 2026.",
                "Rank DISTINCT amounts per customer so tied maximum amounts (e.g., two 900s) do not hide 500.",
                "Include only customers who have at least two distinct PAID order amounts in 2026 (C02 is excluded).",
                "Sort final output by customer_id ascending.",
              ],
              expectedCols: "customer_id | second_highest_amount | order_count_2026",
            },
          },
        ],
      },
      {
        id: "aase4-fe",
        num: "6",
        title: "Practice Web Dev Task (HTML / CSS / JS)",
        subtitle: "Separately labeled frontend task (zero code solutions included)",
        forceNewCol: true,
        isActual: false,
        badge: "UI CHALLENGING",
        blocks: [
          {
            type: "frontendSpec",
            spec: {
              title: "P5. Live Searchable & Sortable Pricing Table",
              tag: "PRACTICE - HTML/CSS/JS",
              description:
                "Implement a dynamic product catalog table supporting live keyword filtering, category dropdown filtering, ascending/descending price column sorting, and a live subtotal footer of visible items.",
              requirements: [
                "Pre-populate at least 6 products (name, category, price, inStock flag).",
                "Wire search input (case-insensitive substring match on name) combined via AND logic with category selector.",
                "Clicking the Price column header toggles sort direction (unsorted -> asc -> desc) with a clear indicator arrow.",
                "Display total visible item count and formatted sum of visible prices inside a sticky table footer.",
                "Highlight out-of-stock rows visually with muted styling and a clear 'Out of Stock' label.",
              ],
              acceptance: [
                "Combining zero-match search + category must display a single spanned 'No matching products' row and $0.00 subtotal.",
                "Sorting must reorder only currently filtered rows without mutating source inventory order on reset.",
              ],
            },
          },
        ],
      },
      {
        id: "aase4-src",
        num: "7",
        title: "Checklist & Verified Source Link",
        subtitle: "Verification metadata for Experience 4 (July 2026)",
        forceNewPage: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "C++ specialists MUST drill Java or Python syntax before sitting for Accenture's latest 3-part coding round.",
              "Target 3/3 accuracy across SQL (medium), core coding (easy), and HTML/CSS/JS (challenging).",
              "Treat the Communication Assessment seriously — it was explicitly eliminatory in this July 2026 drive.",
              "Rehearse live change-impact questions on your resume projects (which API/schema/file breaks when a feature changes).",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks — Interview Experiences"],
              ["Article Title", "Accenture Interview Experience for Advanced Application Engineering Analyst (FTE)"],
              ["College / Package", "NIT Kurukshetra (B.Tech IT) — 11.89 LPA (not 6.5 LPA AASE)"],
              ["Published / Updated", "13 Jul 2026"],
              ["Verification", "Directly fetched HTTP 200 and read verbatim"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/accenture-interview-experience-for-advanced-application-engineering-analyst-fte/"],
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // AASE 5: NIT Jamshedpur, Selected (Oct 2024) — AAEA 11.89 LPA
  // =========================================================================
  {
    filename: "Accenture_AASE_Interview_Experience_5.pdf",
    logoSub: "ADVANCED TRACK",
    headerPrefix: "ACCENTURE AASE",
    headerShort: "EXPERIENCE 5 (NIT JSR, OCT 2024)",
    pdfSubject: "Accenture Advanced Track Experience 5 - NIT Jamshedpur (Oct 2024) - Questions Only",
    footerBottom: "BEENEXT  |  Accenture AASE/Advanced Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ACCENTURE AASE",
    title: "Accenture AASE Interview Experience 5",
    subtitle: "Advanced Application Engineer Analyst (11.89 LPA) | NIT Jamshedpur (October 2024)",
    reportTypeBadge: "VERIFIED GFG REPLACEMENT  |  6/220 SELECTED  |  12 INTERVIEW QS",
    coverStats: [
      { value: "6/220", label: "FINAL SELECTION" },
      { value: "90+30", label: "MCQ + CODE MARKS" },
      { value: "17/170", label: "CODE SHORTLIST" },
      { value: "12 Q", label: "TECH + HR QS" },
    ],
    noticeTitle: "ROLE CLARIFICATION & REPLACEMENT NOTICE",
    noticeText:
      "The originally referenced Oct 2026 Campus Hiring link could not be directly verified (HTTP 403). Replaced with a distinct, richly detailed GeeksforGeeks campus report from NIT Jamshedpur (Sep-Oct 2024; published 18 Oct 2024). IMPORTANT: Exact role reported was Advanced Application Engineer Analyst (11.89 LPA fixed, NOT 6.5 LPA AASE). Preserves exact eligibility, 90+30 marking, Python bit-manipulation pseudocode note, both coding topics (String + Next Greater Element), 6/220 funnel, and all 12 interview questions. Strictly QUESTIONS ONLY.",
    footerLeft: "BEENEXT  |  Accenture AASE/Advanced Experience 5  |  Questions Only",
    tocEntries: [
      { id: "aase5-ov", num: "01", label: "NIT Jamshedpur Funnel & Marking Scheme", meta: "Oct 2024", isActual: true },
      { id: "aase5-r12", num: "02", label: "MCQs, Python Bit Pseudocode & Coding", meta: "Reported", isActual: true },
      { id: "aase5-code", num: "03", label: "Coding Spec: Next Greater Element + String", meta: "2 Specs", isActual: true },
      { id: "aase5-intv", num: "04", label: "12 Verbatim Tech + HR Interview Questions", meta: "12 Qs", isActual: true },
      { id: "aase5-pr", num: "05", label: "Practice: Bit Manip, DSA, OOPs & Lead Qs", meta: "8 Qs" },
      { id: "aase5-src", num: "06", label: "Checklist & Verified Source Link", meta: "Ref" },
    ],
    sections: [
      {
        id: "aase5-ov",
        num: "1",
        title: "NIT Jamshedpur Drive Overview & Exact Funnel",
        subtitle: "September-October 2024 campus drive | 11.89 LPA fixed | 6/220 selected",
        isActual: true,
        badge: "SELECTED (#1 LIST)",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [35, 65],
            rows: [
              ["Exact Reported Role", "Advanced Application Engineer Analyst (FTE) — 11.89 LPA fixed"],
              ["College / Eligibility", "NIT Jamshedpur | All branches | >=6.5 CGPA | >=65% in 10th & 12th"],
              ["Round 1 + Round 2", "26 September 2024 (220 appeared -> 170 -> 17 shortlisted)"],
              ["Round 3 (Communication)", "30 September 2024 (24-hr window, 6-7 AI sections, non-elim)"],
              ["Slot Selection / R4", "Mail 03 Oct -> Interview 04 Oct 2024 (12:30 PM, 25 min)"],
              ["Final Result Date", "16 October 2024 (12 days later via TAP cell)"],
              ["Final Outcome", "6 students selected total — Candidate ranked TOP of list"],
              ["Scoring Scheme", "R1: 90 marks (no neg.) | R2: Q1 = 10 marks, Q2 = 20 marks (graded)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "funnel",
              title: "Verified NIT Jamshedpur Funnel (Sep-Oct 2024)",
              tag: "FUNNEL",
              height: 92,
              stages: [
                { label: "Round 1 Appeared", value: "220", pct: 100 },
                { label: "Cleared R1 -> Coding", value: "170", pct: 77.3 },
                { label: "Cleared R2 (Solved Both)", value: "17", pct: 7.7, accent: true },
                { label: "Final Offers (TAP List)", value: "6", pct: 2.7, accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "aase5-r12",
        num: "2",
        title: "Round 1 (90 Marks) & Round 2 (10 + 20 Marks)",
        subtitle: "Key tips on bit-manipulation pseudocode & graded optimality cases",
        isActual: true,
        badge: "ROUNDS 1-3",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Date & Format", "Key Observations Reported"],
            widths: [20, 26, 54],
            rows: [
              ["Round 1: MCQs", "26 Sep / 90 Q / 90m", "6 sections w/ unknown sectional cutoffs, 0 negative marking. English, Reasoning, MS Office, Python Pseudocode (heavy bit manipulation!), Networking Security, Cloud. Result on screen in 5-10 min."],
              ["Round 2: Coding", "26 Sep / 2 Q / 45m", "Q1 (10 marks): Easy string manipulation. Q2 (20 marks): Next Greater Element style problem. Candidate solved both optimally in 20 min. Graded test cases reward optimality! Only 17/170 cleared."],
              ["Round 3: Comm", "30 Sep / 24h Window", "6-7 AI sections: read & speak, listen & speak, speak on topic. Non-eliminating but counts toward overall cumulative selection score."],
            ],
          },
        ],
      },
      {
        id: "aase5-code",
        num: "3",
        title: "Round 2 Coding Specs (10 + 20 Marks)",
        subtitle: "Q2 classic reported spec + Q1 separately labeled string practice",
        forceNewPage: true,
        isActual: true,
        badge: "CODING SPECS",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Q2. Next Greater Element  [REPORTED PROBLEM TYPE - 20M]",
              tag: "REPORTED - MEDIUM",
              statement:
                "Given an array A of N integers, for each element A[i] determine the first element strictly greater than A[i] appearing to its right (at some index j > i). If no such element exists to the right of A[i], output -1 for that position. Note: graded test cases penalize inefficient runtimes.",
              rules: [
                "Input Line 1: Integer N.",
                "Input Line 2: N integers A[0..N-1].",
                "Output: N space-separated integers where position i is the next greater element or -1.",
              ],
              constraints: ["1 <= N <= 2 * 10^5", "-10^9 <= A[i] <= 10^9"],
              samples: [
                { label: "Sample 1", input: "4\n4 5 2 25", output: "5 25 25 -1" },
                { label: "Sample 2", input: "4\n13 7 6 12", output: "-1 12 12 -1" },
              ],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "Q1. Reverse Words Preserving Spacing  [PRACTICE - 10M]",
              tag: "UNDISCLOSED STR Q",
              statement:
                "Candidate reported 'easy string manipulation' without verbatim text. As a labeled practice problem: given a sentence S containing words separated by single spaces, reverse the order of characters inside each individual word while keeping the original word order intact.",
              rules: [
                "Input: Single line string S.",
                "Output: String with each word reversed in place.",
              ],
              constraints: ["1 <= |S| <= 10^5"],
              samples: [
                { label: "Practice Sample 1", input: "hello accenture world", output: "olleh erutnecca dlrow" },
                { label: "Practice Sample 2", input: "code fast", output: "edoc tsaf" },
              ],
            },
          },
        ],
      },
      {
        id: "aase5-intv",
        num: "4",
        title: "Round 4: 12 Verbatim Tech + HR Interview Questions",
        subtitle: "04 October 2024 | 12:30 PM | 25 minutes | Selected (#1 on TAP list)",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (12)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Provide your self-introduction." },
              { num: "Q2", subLabel: "Experience", text: "Explain your internship (if any), group projects, and individual projects." },
              { num: "Q3", subLabel: "Role", text: "What was your role in the group project?" },
              { num: "Q4", subLabel: "Teamwork", text: "What challenges did you face while working on the project? What was the team size, and did you have any conflicts with team members? How did you handle them?" },
              { num: "Q5", subLabel: "Preference", text: "Do you prefer working in a team or individually? What differences have you noticed between the two?" },
              { num: "Q6", subLabel: "Feedback", text: "What feedback did you receive from your team members after working together?" },
              { num: "Q7", subLabel: "DSA", text: "What is the difference between an array and a linked list?" },
              { num: "Q8", subLabel: "Self-Rating", text: "How would you rate yourself in Data Structures, Algorithms, and Object-Oriented Programming?" },
              { num: "Q9", subLabel: "DSA / OOP", text: "Can you implement a queue using a stack? (Candidate explained logic conceptually using OOP methods.)" },
              { num: "Q10", subLabel: "OOPs", text: "What is data abstraction? (Explain using real-life examples.)" },
              { num: "Q11", subLabel: "Leadership", text: "Suppose you are a team lead; how would you distribute a project among your team members?" },
              { num: "Q12", subLabel: "Closing", text: "Have you completed any certifications beyond your academics? Do you have any questions for me? (Candidate asked 3 questions on IT challenges & fresher expectations.)" },
            ],
          },
        ],
      },
      {
        id: "aase5-pr",
        num: "5",
        title: "Additional Practice: Bit Manip, DSA & OOPs",
        subtitle: "Separately labeled unique practice prompts (zero answers or hints)",
        forceNewPage: true,
        isActual: false,
        badge: "PRACTICE (8 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Python Pseudocode", text: "Trace the output of bitwise expression (a ^ b) | ((a & b) << 1) for a = 9 and b = 5 in Python pseudocode." },
              { num: "P2", subLabel: "Python Pseudocode", text: "Explain the difference between right-shift (>>) on positive versus negative integers in Python's arbitrary-precision model." },
              { num: "P3", subLabel: "DSA Variant", text: "How does the Next Greater Element problem specification change when the input array is treated as circular?" },
              { num: "P4", subLabel: "DSA", text: "Compare memory locality and CPU cache-line performance when iterating through a contiguous array versus a singly linked list." },
              { num: "P5", subLabel: "OOPs", text: "Contrast encapsulation and data abstraction using a real-world banking ATM interface as your reference scenario." },
              { num: "P6", subLabel: "DSA / Stack", text: "Compare worst-case versus amortized time complexity across enqueue and dequeue in two-stack queue designs." },
              { num: "P7", subLabel: "Team Lead", text: "How do you estimate task effort and prevent single-person bottlenecks when distributing a 4-week sprint across juniors and seniors?" },
              { num: "P8", subLabel: "Closing Qs", text: "Draft three thoughtful closing questions focused on engineering delivery risks and expectations for freshers during quarter one." },
            ],
          },
        ],
      },
      {
        id: "aase5-src",
        num: "6",
        title: "Checklist & Verified Source Link",
        subtitle: "Verification metadata for Experience 5 (NIT Jamshedpur)",
        forceNewCol: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Drill Python bit-manipulation pseudocode snippets before Round 1 — unknown sectional cutoffs apply.",
              "Optimize BOTH coding solutions cleanly because graded test cases determine shortlist cuts (17/170 here).",
              "Treat the first 5 minutes and last 5 minutes of the panel interview as decisive for cumulative scoring.",
              "Prepare concise DSA fundamentals (array vs linked list, abstraction, queue-via-stack) even in HR-heavy panels.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks — Interview Experiences"],
              ["Article Title", "Accenture Interview Experience for Advance Application Engineer Analyst Full Time"],
              ["College / Package", "NIT Jamshedpur — 11.89 LPA fixed (not 6.5 LPA AASE)"],
              ["Drive / Published", "26 Sep - 16 Oct 2024 / 18 Oct 2024"],
              ["Verification", "Directly fetched HTTP 200 and read verbatim"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/accenture-interview-experience-for-advance-application-engineer-analyst-full-time/"],
            ],
          },
        ],
      },
    ],
  },
];
