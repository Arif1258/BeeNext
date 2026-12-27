/**
 * Google Interview Experiences — Batch 1 (6 PDFs)
 * L3 / SDE-1 (4 PDFs), SWE Internship (1 PDF), Apprenticeship (1 PDF)
 * Concise original summaries. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO_DEFAULTS = {
  companyName: "Google",
  logoChar: "G",
  brandA: "GOO",
  brandB: "GLE",
  headerPrefix: "GOOGLE",
};

export const GOOGLE_BATCH_1 = [
  // 1. Google L3 / SDE-1 Interview Experience 1 (FREE — 1st Google PDF)
  {
    ...LOGO_DEFAULTS,
    filename: "Google_L3_SDE_1_Interview_Experience_1.pdf",
    logoSub: "L3 / SDE-1 TRACK",
    headerShort: "L3 / SDE-1  EXP 1",
    pdfSubject: "Google L3 / SDE-1 Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Google Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Google Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOOGLE L3 / SDE-1",
    title: "Google L3 / SDE-1 Interview Experience 1",
    subtitle: "Google India  |  4 Rounds (Virtual + Onsite)  |  Offer Accepted",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "L3 / SDE-1", label: "ROLE LEVEL" },
      { value: "4", label: "INTERVIEW ROUNDS" },
      { value: "3 Coding + 1", label: "ROUND SPLIT" },
      { value: "Offer Accepted", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise original summary based on a publicly reported Google India L3 Software Engineer interview experience. All solution hints, algorithmic approaches, and dates have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "g1-ov", num: "01", label: "Overview & Hiring Process", meta: "4 Rounds", isActual: true },
      { id: "g1-r12", num: "02", label: "Round 1 & Round 2 (Virtual)", meta: "Coding + Googlyness", isActual: true },
      { id: "g1-r34", num: "03", label: "Round 3 & Round 4 (Onsite)", meta: "2 Coding Qs", isActual: true },
      { id: "g1-src", num: "04", label: "Post-Interview Stages & Source", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "g1-ov",
        num: "1",
        title: "Overview & Hiring Process",
        subtitle: "Four interview rounds followed by team matching and hiring committee review",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Stage", "Mode & Reported Focus"],
            widths: [26, 74],
            rows: [
              ["Round 1: Technical", "Virtual coding round; modified version of Maximum Good Subarray Sum."],
              ["Round 2: Googlyness", "Virtual behavioral and hypothetical workplace questions."],
              ["Round 3: Technical", "Onsite (same day as Round 4); story-based string partitioning problem."],
              ["Round 4: Technical", "Onsite (back-to-back); story-based array removal and equal-sum split."],
              ["Post-Interview", "Recruiter update -> Team Matching -> Hiring Committee -> Compensation -> Offer."],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported Google L3 Hiring Flow",
              tag: "STAGE FLOW",
              height: 60,
              steps: [
                { title: "R1: Virtual", sub: "Coding", accent: true },
                { title: "R2: Virtual", sub: "Googlyness" },
                { title: "R3: Onsite", sub: "String Cut", accent: true },
                { title: "R4: Onsite", sub: "Array Split" },
                { title: "Offer", sub: "Accepted", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "g1-r12",
        num: "2",
        title: "Round 1 & Round 2 (Virtual)",
        subtitle: "Coding variation and behavioral discussion",
        isActual: true,
        badge: "VIRTUAL ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Round 1 — Coding (Modified Problem)",
                text: "Maximum Good Subarray Sum (Modified): Instead of returning the maximum sum of a valid subarray, return any valid pair of indices (i, j) that satisfies the given conditions of a good subarray. Note: Exact numeric constraints and sample input/output were not disclosed in the original report.",
              },
              {
                num: "Q2",
                subLabel: "Round 2 — Googlyness (Behavioral)",
                text: "Behavioral and hypothetical questions exploring how you think, handle different workplace situations, and approach non-coding problems. Verbatim prompts were not disclosed.",
              },
            ],
          },
        ],
      },
      {
        id: "g1-r34",
        num: "3",
        title: "Round 3 & Round 4 (Onsite)",
        subtitle: "Back-to-back onsite technical coding problems",
        isActual: true,
        badge: "ONSITE ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q3",
                subLabel: "Round 3 — String Partitioning",
                text: "Given a string containing only the characters 'a' and 'b', where both the total count of 'a' and the total count of 'b' are guaranteed to be even: make at most two cuts in the string and distribute the resulting parts between Alice and Bob so that both receive the exact same number of 'a' characters and the exact same number of 'b' characters. Return the cut index or indices. Note: No sample test cases were disclosed.",
              },
              {
                num: "Q4",
                subLabel: "Round 4 — Array Removal & Equal Sum",
                text: "Given an integer array, you may remove exactly one element of your choice. Determine whether the remaining elements can be split into two contiguous subarrays with equal sums. Return whether such a split is possible. Note: No sample test cases or constraints were disclosed.",
              },
            ],
          },
        ],
      },
      {
        id: "g1-src",
        num: "4",
        title: "Post-Interview Stages, Feedback & Source",
        subtitle: "Hiring progression and attribution",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            items: [
              "Recruiter reported positive feedback across all four rounds within two days, with advice to improve time management.",
              "Cleared team matching (with a hiring manager conversation), Hiring Committee review, and compensation discussion to receive and accept the offer.",
            ],
          },
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Google India L3 Software Engineer Interview Experience | Offer Accepted (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/google-india-l3-software-engineer-interview-experience-offer-accepted",
          },
        ],
      },
    ],
  },

  // 2. Google L3 / SDE-1 Interview Experience 2
  {
    ...LOGO_DEFAULTS,
    filename: "Google_L3_SDE_1_Interview_Experience_2.pdf",
    logoSub: "L3 / SDE-1 TRACK",
    headerShort: "L3 / SDE-1  EXP 2",
    pdfSubject: "Google L3 / SDE-1 Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Google Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Google Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOOGLE L3 / SDE-1",
    title: "Google L3 / SDE-1 Interview Experience 2",
    subtitle: "Google India  |  GHA + OA + Phone Screen + Googlyness",
    reportTypeBadge: "PUBLIC REPORT  |  PHONE SCREEN & GOOGLYNESS",
    coverStats: [
      { value: "L3 / SDE-1", label: "ROLE LEVEL" },
      { value: "OA + 2", label: "ASSESSMENT & ROUNDS" },
      { value: "1 Coding + 3", label: "DISCLOSED PROMPTS" },
      { value: "Not Shared", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise original summary of a publicly reported Google India L3 process covering recruiter outreach, GHA, online assessment, phone screen, and Googlyness. Dates and solution hints have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "g2-ov", num: "01", label: "Process Overview", meta: "Stages", isActual: true },
      { id: "g2-ps", num: "02", label: "Phone Screen (Virtual)", meta: "1 Coding Q", isActual: true },
      { id: "g2-gl", num: "03", label: "Googlyness Round (Virtual)", meta: "3 Qs", isActual: true },
      { id: "g2-src", num: "04", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "g2-ov",
        num: "1",
        title: "Process Overview",
        subtitle: "Recruiter outreach through virtual screening rounds",
        isActual: true,
        badge: "PROCESS",
        blocks: [
          {
            type: "table",
            headers: ["Stage", "Reported Details"],
            widths: [28, 72],
            rows: [
              ["Recruiter Outreach", "Initial contact from a Google recruiter on LinkedIn."],
              ["Hiring Assessment (GHA)", "Online agree/disagree behavioral assessment."],
              ["Online Assessment (OA)", "2 DSA coding questions (exact statements not disclosed)."],
              ["Phone Screen", "Virtual coding interview with 1 interval-merging problem."],
              ["Googlyness", "Virtual behavioral interview with 3 to 4 situational questions."],
            ],
          },
        ],
      },
      {
        id: "g2-ps",
        num: "2",
        title: "Phone Screen (Virtual)",
        subtitle: "Employee shift interval merging problem",
        isActual: true,
        badge: "CODING ROUND",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Interval Timeline Problem",
                text: "You are given employee work shifts where each shift is represented as [name, startTime, endTime]. Merge the shifts into a timeline of non-overlapping intervals, splitting the timeline at the relevant start and end times whenever multiple shifts overlap, and list all active employees working during each resulting time segment. Note: Exact sample input/output and constraints were not disclosed.",
              },
            ],
          },
        ],
      },
      {
        id: "g2-gl",
        num: "3",
        title: "Googlyness Round (Virtual)",
        subtitle: "Behavioral and workplace scenario prompts",
        isActual: true,
        badge: "BEHAVIORAL",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q2", text: "Tell me about a time when project requirements changed midway. How did you handle it?" },
              { num: "Q3", text: "Describe a conflict you had with your manager and how you resolved it." },
              { num: "Q4", text: "Tell me about a time you failed and what you learned from the experience." },
            ],
          },
        ],
      },
      {
        id: "g2-src",
        num: "4",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Google L3 Interview Experience | Phone Screen and Googlyness (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/google-l3-interview-experience-phone-screen-and-googlyness",
          },
        ],
      },
    ],
  },

  // 3. Google L3 / SDE-1 Interview Experience 3
  {
    ...LOGO_DEFAULTS,
    filename: "Google_L3_SDE_1_Interview_Experience_3.pdf",
    logoSub: "L3 / SDE-1 TRACK",
    headerShort: "L3 / SDE-1  EXP 3",
    pdfSubject: "Google L3 / SDE-1 Interview Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  Google Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Google Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOOGLE L3 / SDE-1",
    title: "Google L3 / SDE-1 Interview Experience 3",
    subtitle: "Careers Portal  |  Phone Screen + 3 Virtual Onsite DSA Rounds  |  Rejected",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  NOT SELECTED",
    coverStats: [
      { value: "SDE-1", label: "ROLE LEVEL" },
      { value: "4", label: "CODING ROUNDS" },
      { value: "45 min", label: "ROUND DURATION" },
      { value: "Not Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise original summary of a publicly reported Google SDE-1 process from careers portal application through phone screen and three virtual onsite rounds. Exact verbatim statements were not all published; no content has been invented. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "g3-ov", num: "01", label: "Application & 4-Round Overview", meta: "4 Rounds", isActual: true },
      { id: "g3-r12", num: "02", label: "Phone Screen & Round 2", meta: "Trees / Design", isActual: true },
      { id: "g3-r34", num: "03", label: "Round 3 & Round 4", meta: "Graphs / DP", isActual: true },
      { id: "g3-src", num: "04", label: "Outcome & Source", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "g3-ov",
        num: "1",
        title: "Application & 4-Round Overview",
        subtitle: "Recruiter call followed by four technical coding rounds",
        isActual: true,
        badge: "NOT SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Stage", "Duration & Reported Details"],
            widths: [28, 72],
            rows: [
              ["Recruiter Call", "15 to 20 min; background, projects, current role, expectations, and process overview."],
              ["Round 1: Phone Screen", "45 min (Google Meet); binary tree problem with edge-case constraints (Medium-Hard)."],
              ["Round 2: Virtual Onsite", "Tree / data structure design — file system-like directory structure (Medium)."],
              ["Round 3: Virtual Onsite", "Brief project discussion + dependency graph and cycle detection problem (Hard)."],
              ["Round 4: Virtual Onsite", "Dynamic programming problem with follow-up questions (Hard)."],
            ],
          },
        ],
      },
      {
        id: "g3-r12",
        num: "2",
        title: "Phone Screen & Round 2",
        subtitle: "Binary tree and directory structure design topics",
        isActual: true,
        badge: "ROUNDS 1 & 2",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Round 1 — Preliminary Phone Screen (Trees, Medium-Hard)",
                text: "Find the lowest common ancestor (LCA) of two nodes in a binary tree, with additional constraints around edge cases. Follow-ups explored optimizations and complexity. Note: Exact constraints and extra rules were not disclosed.",
              },
              {
                num: "Q2",
                subLabel: "Round 2 — Data Structure Design (Medium)",
                text: "Design a file system-like directory structure supporting operations to create directories and manage parent-child relationships. Key discussion requirements reported: handling duplicate directory creation, managing nested directories, representing the directory hierarchy, analyzing time/space complexity, and considering additional operations (including one follow-up question).",
              },
            ],
          },
        ],
      },
      {
        id: "g3-r34",
        num: "3",
        title: "Round 3 & Round 4",
        subtitle: "Graph dependencies and dynamic programming rounds",
        isActual: true,
        badge: "ROUNDS 3 & 4",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q3",
                subLabel: "Round 3 — Graphs (Hard)",
                text: "Brief discussion of previous projects, followed by a complex graph problem involving dependency relationships and cycle detection. Note: Exact problem statement and sample cases were not disclosed.",
              },
              {
                num: "Q4",
                subLabel: "Round 4 — Dynamic Programming (Hard)",
                text: "A challenging dynamic programming problem evaluating problem breakdown, state and transition formulation, edge cases, optimization, and complexity analysis, followed by follow-up questions. Note: Exact problem statement was not disclosed.",
              },
            ],
          },
        ],
      },
      {
        id: "g3-src",
        num: "4",
        title: "Outcome & Source Attribution",
        subtitle: "Final decision and reference link",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            items: [
              "Final result: Not selected. Candidate noted the Round 3 implementation could not be finished in time.",
            ],
          },
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Google SDE 1 Interview Experience | From Phone Screen to Final Result (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/google-sde-1-interview-experience-from-phone-screen-to-final-result",
          },
        ],
      },
    ],
  },

  // 4. Google L3 / SDE-1 Interview Experience 4
  {
    ...LOGO_DEFAULTS,
    filename: "Google_L3_SDE_1_Interview_Experience_4.pdf",
    logoSub: "L3 / SDE-1 TRACK",
    headerShort: "L3 / SDE-1  EXP 4",
    pdfSubject: "Google L3 / SDE-1 Interview Experience 4 - Questions Only",
    footerLeft: "BEENEXT  |  Google Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Google Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOOGLE L3 / SDE-1",
    title: "Google L3 / SDE-1 Interview Experience 4",
    subtitle: "Bangalore  |  4 Onsite Rounds (Phone Screen Skipped)  |  Offer Received",
    reportTypeBadge: "PUBLIC REPORT  |  4 ONSITE ROUNDS  |  SELECTED",
    coverStats: [
      { value: "L3", label: "ROLE LEVEL" },
      { value: "~3 YOE", label: "PRIOR EXP." },
      { value: "4 x 45 min", label: "ONSITE ROUNDS" },
      { value: "Offer Received", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise original summary of a publicly reported Google Bangalore L3 interview experience where the phone screen was waived due to prior positive onsite feedback. Exact problem statements were not published; only disclosed topic areas and structure are listed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "g4-ov", num: "01", label: "Round Overview", meta: "4 Rounds", isActual: true },
      { id: "g4-r", num: "02", label: "Reported Round Areas & Follow-Ups", meta: "Topics", isActual: true },
      { id: "g4-src", num: "03", label: "Post-Interview Stages & Source", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "g4-ov",
        num: "1",
        title: "Round Overview",
        subtitle: "Phone screen skipped based on prior positive onsite feedback",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Duration & Reported Topic Areas"],
            widths: [24, 76],
            rows: [
              ["Round 1: Coding", "45 min; DFS, BFS, and hash tables + 2 follow-up questions (1 implemented, 1 explained)."],
              ["Round 2: Coding", "45 min; sliding window, strings, and hash tables + 2 follow-ups + input-format adaptation."],
              ["Round 3: Coding", "45 min; BFS, heaps, matrices, and arrays + test-case walkthrough and complexity analysis."],
              ["Round 4: Googlyness", "45 min; behavioral, decision-making, teamwork, and hypothetical workplace questions."],
            ],
          },
        ],
      },
      {
        id: "g4-r",
        num: "2",
        title: "Reported Round Areas & Follow-Ups",
        subtitle: "Verbatim problem statements were not disclosed in the source",
        isActual: true,
        badge: "TOPIC SCOPE",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Round 1 — Coding (45 min)",
                text: "Problem covering DFS, BFS, and hash tables, including walkthrough of test cases, time complexity analysis, and two follow-up questions (candidate implemented one follow-up and explained the approach for the second).",
              },
              {
                num: "Q2",
                subLabel: "Round 2 — Coding (45 min)",
                text: "Problem covering sliding window techniques, strings, and hash tables. Included two follow-up questions plus a follow-up asking how to adapt the design for different input formats.",
              },
              {
                num: "Q3",
                subLabel: "Round 3 — Coding (45 min)",
                text: "Challenging problem combining BFS, heaps, matrices, and arrays, with sample test-case checks and revisiting time/space complexity analysis.",
              },
              {
                num: "Q4",
                subLabel: "Round 4 — Googlyness & Leadership (45 min)",
                text: "Behavioral questions on past experiences, decision-making, teamwork, and hypothetical workplace scenarios. Exact prompts were not disclosed.",
              },
            ],
          },
        ],
      },
      {
        id: "g4-src",
        num: "3",
        title: "Post-Interview Stages & Source Attribution",
        subtitle: "Team matching, Hiring Committee, and offer",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            items: [
              "After positive feedback, the candidate submitted academic/work achievements, awards, promotions, and internal Googler references.",
              "Completed team matching, Hiring Committee approval, and compensation discussion, receiving the official L3 offer in Bangalore.",
            ],
          },
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Google Software Engineer L3 Interview Experience | Bangalore | Offer (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/google-software-engineer-l3-interview-experience-bangalore-offer",
          },
        ],
      },
    ],
  },

  // 5. Google SWE Internship Interview Experience 1
  {
    ...LOGO_DEFAULTS,
    filename: "Google_SWE_Intern_Interview_Experience_1.pdf",
    logoSub: "SWE INTERN TRACK",
    headerShort: "SWE INTERN  EXP 1",
    pdfSubject: "Google SWE Internship Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Google Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Google Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOOGLE SWE INTERNSHIP",
    title: "Google SWE Internship Interview Experience 1",
    subtitle: "Remote  |  1 Telephonic Screen + 2 Coding Rounds  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  3 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "SWE Intern", label: "ROLE" },
      { value: "3", label: "ROUNDS" },
      { value: "60 min", label: "EACH ROUND" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise original summary of a publicly reported Google Software Engineering Internship selection process. Solution hints, complexity clues, and stipend/date figures outside process structure have been omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "g11-ov", num: "01", label: "Overview & 3-Round Structure", meta: "Selected", isActual: true },
      { id: "g11-r", num: "02", label: "Reported Rounds & Problem Scope", meta: "4 Problems", isActual: true },
      { id: "g11-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "g11-ov",
        num: "1",
        title: "Overview & 3-Round Structure",
        subtitle: "Telephonic screen followed by two collaborative Google Docs coding rounds",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Duration & Reported Focus"],
            widths: [28, 72],
            rows: [
              ["Round 1: Telephonic Screen", "60 min; conversational review of past internships, project architecture, tech stacks, competitive coding profiles, and preferred programming language."],
              ["Round 2: Technical Coding", "60 min (Google Doc); 2 problems given without example test cases to test requirement clarification."],
              ["Round 3: Technical Coding", "60 min (Google Doc); 1 matrix/array optimization problem + 1 scalability follow-up."],
            ],
          },
        ],
      },
      {
        id: "g11-r",
        num: "2",
        title: "Reported Rounds & Problem Scope",
        subtitle: "Exact statements were not published verbatim; reported categories and requirements are preserved",
        isActual: true,
        badge: "QUESTIONS SCOPE",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Round 2, Problem 1 — String / Array Manipulation",
                text: "Parse and filter data under custom constraints with hidden edge cases (empty inputs, negative values, and overflow boundaries). No example test cases were provided; the interviewer expected the candidate to clarify requirements and create test cases.",
              },
              {
                num: "Q2",
                subLabel: "Round 2, Problem 2 — Graph Connectivity & Traversal",
                text: "A graph-based path discovery / connectivity problem (finding the shortest unweighted path while avoiding infinite cycles), followed by a line-by-line code walkthrough.",
              },
              {
                num: "Q3",
                subLabel: "Round 3, Problem 1 — Grid / Array Optimization (Medium)",
                text: "A grid or array optimization problem supplied with three concrete test cases (exact problem statement and test cases were not disclosed in the report).",
              },
              {
                num: "Q4",
                subLabel: "Round 3, Problem 2 — Scalability Follow-Up (Medium-Hard)",
                text: "A direct extension of Problem 1 adding real-time constraints or multi-dimensional boundaries under tight space limits. Exact specifications were not disclosed.",
              },
            ],
          },
        ],
      },
      {
        id: "g11-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Selected for Google SWE Internship | My Complete Interview Journey (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/selected-for-google-swe-internship-my-complete-interview-journey",
          },
        ],
      },
    ],
  },

  // 6. Google Apprenticeship Interview Experience 1
  {
    ...LOGO_DEFAULTS,
    filename: "Google_Apprenticeship_Interview_Experience_1.pdf",
    logoSub: "APPRENTICE TRACK",
    headerShort: "APPRENTICE  EXP 1",
    pdfSubject: "Google Apprenticeship Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Google Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Google Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOOGLE APPRENTICESHIP",
    title: "Google Apprenticeship Interview Experience 1",
    subtitle: "Software Application & Development Apprentice  |  OA + Telephonic + 2 DSA  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  EASY TO MEDIUM  |  SELECTED",
    coverStats: [
      { value: "Apprentice", label: "PROGRAM" },
      { value: "120 min", label: "OA (3 Qs)" },
      { value: "1 + 2", label: "HR + LIVE DSA" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise original summary of a publicly reported Google Software Application and Development Apprentice selection process (India, Careers Page). Month-by-month timeline dates and general prep tips are excluded/condensed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "g12-ov", num: "01", label: "Process Pipeline", meta: "4 Stages", isActual: true },
      { id: "g12-hr", num: "02", label: "Telephonic Round (HR & Behavioral)", meta: "3 Areas", isActual: true },
      { id: "g12-dsa", num: "03", label: "Online Assessment & 2 Live DSA Rounds", meta: "Scope", isActual: true },
      { id: "g12-src", num: "04", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "g12-ov",
        num: "1",
        title: "Process Pipeline",
        subtitle: "Four assessment and interview stages after resume shortlisting",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Google Software Application & Development Apprentice Flow",
              tag: "STAGE FLOW",
              height: 60,
              steps: [
                { title: "Resume", sub: "1-Page ATS" },
                { title: "OA", sub: "120m / 3 Qs", accent: true },
                { title: "Telephonic", sub: "30-45m HR" },
                { title: "2 Live DSA", sub: "45-60m Each", accent: true },
                { title: "Offer", sub: "Selected", accent: true },
              ],
            },
          },
          {
            type: "table",
            headers: ["Stage", "Format & Duration"],
            widths: [28, 72],
            rows: [
              ["Resume Shortlist", "Applied through Google Careers Page with a 1-page resume aligned to the job description."],
              ["Online Assessment (OA)", "120 minutes, 3 coding problems on Google Internal / HackerRank platform."],
              ["Telephonic (HR / Behavioral)", "30 to 45 minutes covering background, product thinking, and culture fit."],
              ["Live Technical (2 Rounds)", "45 to 60 minutes each via Google Meet + collaborative doc; 1 to 2 problems + follow-ups per round."],
            ],
          },
        ],
      },
      {
        id: "g12-hr",
        num: "2",
        title: "Telephonic Round (HR & Behavioral)",
        subtitle: "30 to 45 min discussion evaluating communication and product thinking",
        isActual: true,
        badge: "BEHAVIORAL",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "Introduction", text: "Tell me about yourself and your journey into software development." },
              { num: "Q2", subLabel: "Product Thinking", text: "Which Google product is your favorite, why do you like it, and how would you improve it?" },
              { num: "Q3", subLabel: "Self-Awareness & Teamwork", text: "Discuss your personal strengths, weaknesses, and how you handle collaborative conflicts." },
            ],
          },
        ],
      },
      {
        id: "g12-dsa",
        num: "3",
        title: "Online Assessment & 2 Live DSA Rounds",
        subtitle: "Reported question scope (exact coding statements were not disclosed)",
        isActual: true,
        badge: "CODING SCOPE",
        blocks: [
          {
            type: "bullets",
            items: [
              "OA: 3 coding problems in 120 minutes focusing on algorithmic thinking, edge cases, and boundary conditions.",
              "Live DSA Rounds (2 x 45-60 min): Primarily Easy to Medium Arrays and Strings; may also include Trees, Dynamic Programming, or Graphs depending on the interviewer.",
              "Typically 1 to 2 coding problems per live round with mid-round variations and edge-case follow-up questions.",
            ],
          },
        ],
      },
      {
        id: "g12-src",
        num: "4",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Google | Software Application & Development Apprentice | Interview Experience & Comprehensive Guide (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/google-software-application-development-apprentice-interview-experience-comprehe",
          },
        ],
      },
    ],
  },
];
