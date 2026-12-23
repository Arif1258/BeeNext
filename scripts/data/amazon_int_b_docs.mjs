/**
 * Amazon: SDE Intern Experiences 4, 5, 6 + AmazeWow Experience 1
 * Verified verbatim from GeeksforGeeks.
 * Strictly NO dates, months, or years anywhere outside verbatim source URLs.
 * Strictly QUESTIONS ONLY (zero answers, solutions, hints, or solution code).
 */

export const AMAZON_INT_B_DOCS = [
  // 9. Amazon SDE Intern Interview Experience 4 (6m AMCAT, 200 -> 12)
  {
    filename: "Amazon_SDE_Intern_Interview_Experience_4.pdf",
    logoSub: "SDE INTERN",
    headerPrefix: "AMAZON INTERN",
    headerShort: "EXPERIENCE 4",
    pdfSubject: "Amazon SDE Intern Interview Experience 4 - Questions Only",
    footerBottom: "BEENEXT  |  Amazon SDE Intern Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  AMAZON SDE INTERN",
    title: "Amazon SDE Intern Interview Experience 4",
    subtitle: "6-Month Intern (AMCAT, 200 -> 32 -> 19 -> 12)  |  2 Chime Rounds  |  Selected",
    reportTypeBadge: "VERIFIED GFG REPORT  |  AMCAT + 2 F2F  |  SELECTED (12/200)",
    coverStats: [
      { value: "200 -> 12", label: "SELECTION FUNNEL" },
      { value: "2 + 4", label: "OWN vs OTHER SETS" },
      { value: "60 to 70m", label: "ROUND 1 + LRU" },
      { value: "Selected", label: "6-MO INTERN" },
    ],
    noticeTitle: "SOURCE SEPARATION & HINTS NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (on-campus 6-month intern via AMCAT). Separates the candidate's OWN 2 OA coding problems from the 4 OTHER-SET peer questions mentioned in the article. R1 graph-algorithm spoilers (DFS/BFS/topological sort) stripped from the candidate's specific prompt. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ai4-oa", num: "01", label: "AMCAT OA: Own vs Other Sets", meta: "200 -> 32", isActual: true },
      { id: "ai4-r", num: "02", label: "Rounds 1 & 2 (Chime, ~1 hr each)", meta: "Graph + LRU", isActual: true },
      { id: "ai4-src", num: "03", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ai4-oa",
        num: "1",
        title: "Round 1: AMCAT OA (Own vs Other Sets)",
        subtitle: "4 sections: Debug, Coding, Work-Life, Aptitude & LR (200 -> 32)",
        isActual: true,
        badge: "FUNNEL: 200->32",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "OWN.1", subLabel: "Candidate OA", text: "Merge two sorted linked lists." },
              { num: "OWN.2", subLabel: "Candidate OA", text: "Check whether one binary tree is a subtree of another binary tree." },
              { num: "OTH.1", subLabel: "Other Set", text: "Critical Connections in a Network (reported from other test sets)." },
              { num: "OTH.2", subLabel: "Other Set", text: "Copy / clone a linked list with next and random/arbitrary pointers." },
              { num: "OTH.3", subLabel: "Other Set", text: "Search in a row-wise and column-wise sorted matrix." },
              { num: "OTH.4", subLabel: "Other Set", text: "Two Sum." },
            ],
          },
        ],
      },
      {
        id: "ai4-r",
        num: "2",
        title: "Rounds 1 & 2: Amazon Chime",
        subtitle: "32 -> 19 -> 12 selected for 6-month internship",
        forceNewCol: true,
        isActual: true,
        badge: "R1 + R2",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R1.1", subLabel: "60 to 70m", text: "Single graph-based problem discussed for ~40 minutes (approach, trade-offs, TC/SC), then clean code with proper naming conventions and fixing one missed edge case. (Exact problem statement undisclosed; algorithm hint stripped.)" },
              { num: "R1.2", subLabel: "Peer Scope", text: "Friends reportedly received 2 to 3 problems drawn from graphs, stacks, trees, and heaps." },
              { num: "R2.1", subLabel: "Behavioral", text: "Brief intro + behavioral questions assessing Amazon company principles (exact prompts undisclosed)." },
              { num: "R2.2", subLabel: "Design (~1h)", text: "LRU Cache: explain design, discuss test cases, implement completely, and state time and space complexity for each approach considered." },
            ],
          },
        ],
      },
      {
        id: "ai4-src",
        num: "3",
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
              ["Role / Verdict", "SDE-1 6-Month Intern  |  Selected (12 of ~200)"],
              ["Stripped Hints", "Removed DFS/BFS & topological-sort hints for candidate's R1 question"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-sde-1-internship/"],
            ],
          },
        ],
      },
    ],
  },

  // 10. Amazon SDE Intern Interview Experience 5 (Rejected, Dates Stripped)
  {
    filename: "Amazon_SDE_Intern_Interview_Experience_5.pdf",
    logoSub: "SDE INTERN",
    headerPrefix: "AMAZON INTERN",
    headerShort: "EXPERIENCE 5",
    pdfSubject: "Amazon SDE Intern Interview Experience 5 - Questions Only",
    footerBottom: "BEENEXT  |  Amazon SDE Intern Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  AMAZON SDE INTERN",
    title: "Amazon SDE Intern Interview Experience 5",
    subtitle: "6-Month SDE Intern  |  90m OA + 1 Online Interview  |  Not Selected",
    reportTypeBadge: "VERIFIED GFG REPORT  |  OA + 1 ROUND  |  NOT SELECTED",
    coverStats: [
      { value: "90 min", label: "OA WINDOW" },
      { value: "45 to 60m", label: "1 ONLINE ROUND" },
      { value: "3 Projects", label: "RESUME DIVE" },
      { value: "Rejected", label: "FINAL VERDICT" },
    ],
    noticeTitle: "DATE REMOVAL & VERIFICATION NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (6-month Amazon India SDE Intern process). ALL calendar dates, months, and years from the original application/OA/interview/result timeline have been strictly stripped. Candidate's search-algorithm spoiler removed. Outcome: NOT selected (rejected). Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ai5-oa", num: "01", label: "Application & 90m OA Breakdown", meta: "3 Parts", isActual: true },
      { id: "ai5-int", num: "02", label: "Interview: Projects & Coding Q", meta: "45 to 60m", isActual: true },
      { id: "ai5-src", num: "03", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ai5-oa",
        num: "1",
        title: "Application & OA Breakdown (90 min)",
        subtitle: "Hiring Interest Form -> 30m app form -> immediate 90m OA link",
        isActual: true,
        badge: "OA (90 MIN)",
        blocks: [
          {
            type: "table",
            headers: ["Component", "Duration / Notes"],
            widths: [32, 68],
            rows: [
              ["Hiring Interest Form", "Submitted first to receive OA scheduling communication."],
              ["Application Form", "Estimated ~30 min (no time limit); triggered OA link immediately."],
              ["Coding Assessment", "70 minutes (exact problems undisclosed)."],
              ["Workstyles Assessment", "15 minutes."],
              ["Feedback Survey", "5 minutes."],
              ["Interview Format", "1 online round, 45 to 60 min (any language; Java preferred)."],
            ],
          },
        ],
      },
      {
        id: "ai5-int",
        num: "2",
        title: "Single Online Interview (45 to 60m)",
        subtitle: "3 parts: intro, 3 resume projects, and 1 coding question",
        forceNewCol: true,
        isActual: true,
        badge: "NOT SELECTED",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Intro", text: "Introduce yourself: education, interests, and aspirations." },
              { num: "P2.1", subLabel: "Project", text: "Mental Health Prediction App — technologies used, challenges faced, and personal contributions." },
              { num: "P2.2", subLabel: "Project", text: "Chat Application — technologies used, challenges faced, and personal contributions." },
              { num: "P2.3", subLabel: "Project", text: "Music Web App — technologies used, challenges faced, and personal contributions." },
              { num: "P3", subLabel: "Coding", text: "In a given sorted array, find the index of a specified target element (discuss logic, edge cases, and time complexity)." },
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "OUTCOME",
            text: "Following the online interview, the candidate received an email stating they were NOT selected for the role.",
          },
        ],
      },
      {
        id: "ai5-src",
        num: "3",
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
              ["Role / Verdict", "SDE Intern (6-Month)  |  Not Selected (Rejected)"],
              ["Stripped Items", "All timeline dates/months/years + search-algorithm spoiler"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/amazon-india-interview-experience-sde-intern/"],
            ],
          },
        ],
      },
    ],
  },

  // 11. Amazon SDE Intern Interview Experience 6 (6m, 2 OAs + 2 DSA)
  {
    filename: "Amazon_SDE_Intern_Interview_Experience_6.pdf",
    logoSub: "SDE INTERN",
    headerPrefix: "AMAZON INTERN",
    headerShort: "EXPERIENCE 6",
    pdfSubject: "Amazon SDE Intern Interview Experience 6 - Questions Only",
    footerBottom: "BEENEXT  |  Amazon SDE Intern Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  AMAZON SDE INTERN",
    title: "Amazon SDE Intern Interview Experience 6",
    subtitle: "6-Month Intern  |  OA1 (40 MCQ + 1 Code) + OA2 (2 Code) + Interview (2 DSA)",
    reportTypeBadge: "VERIFIED GFG REPORT  |  2 OAs + 1 INTV  |  OUTCOME UNDISCLOSED",
    coverStats: [
      { value: "40 MCQs", label: "8 TOPICS × 5 QS" },
      { value: "1 + 2", label: "OA1 & OA2 CODING" },
      { value: "2 DSA", label: "EXACT MATRIX" },
      { value: "Undisclosed", label: "NO VERDICT" },
    ],
    noticeTitle: "MISSING-RULES & DATE-STRIPPING NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (6-month SDE-1 internship report; month/year stripped from text). Final verdict was NOT disclosed. For Problem 1, the exact matrix [[1,2,4,8],[3,0,2,1],[1,2,4,9]] is preserved, but movement directions, cell-revisit rules, and sample output were NOT given by the source and are NOT invented. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ai6-oa", num: "01", label: "OA1 (40 MCQs + 1) & OA2 (2)", meta: "8 Topics", isActual: true },
      { id: "ai6-int", num: "02", label: "Interview: 2 Reported DSA Problems", meta: "Exact Grid", isActual: true },
      { id: "ai6-src", num: "03", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ai6-oa",
        num: "1",
        title: "OA1 & OA2 Reported Structure",
        subtitle: "2 online assessments prior to the technical interview",
        isActual: true,
        badge: "2 OAs",
        blocks: [
          {
            type: "table",
            headers: ["Assessment", "Disclosed Content"],
            widths: [24, 76],
            rows: [
              ["OA1 Coding", "1 coding question (exact statement undisclosed)."],
              ["OA1 MCQs (40)", "5 MCQs from each of 8 topics: Data Structures, Algorithms, Pseudocode, Computer Networks, Database Query Languages, Linux, Software Methodologies, Software Testing."],
              ["OA2 Coding", "2 coding questions: 1 hard + 1 easy (statements undisclosed)."],
            ],
          },
        ],
      },
      {
        id: "ai6-int",
        num: "2",
        title: "Interview: 2 DSA Problems",
        subtitle: "Exact matrix preserved without inventing unstated constraints",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (2)",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Problem 1: Maximum Fruits Harvested in k Steps",
              tag: "RULES INCOMPLETE*",
              statement:
                "Given the 2D array below where each element represents the number of fruits harvested, a starting position (row, column), and an integer k representing the number of steps, find the maximum number of fruits harvested in k steps.",
              rules: [
                "Input grid reported verbatim: [[1, 2, 4, 8], [3, 0, 2, 1], [1, 2, 4, 9]]",
                "(*Missing in source: allowed movement directions, whether cells can be revisited/double-counted, starting cell rule, and sample output were NOT stated and are not fabricated.)",
              ],
              constraints: [],
              samples: [],
            },
          },
          {
            type: "questions",
            items: [
              { num: "P2", subLabel: "Binary Tree", text: "Root-to-leaf path sum: given a binary tree and an integer target, check whether there exists a root-to-leaf path whose node values sum to target." },
            ],
          },
        ],
      },
      {
        id: "ai6-src",
        num: "3",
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
              ["Role / Verdict", "SDE-1 6-Month Intern  |  Final outcome not disclosed"],
              ["Disclosed Limits", "OA statements & P1 movement/revisit rules omitted in source"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-sde-1-6m-internship-october-2025/"],
            ],
          },
        ],
      },
    ],
  },

  // 12. Amazon AmazeWow Interview Experience 1 (FTE + 6m Intern)
  {
    filename: "Amazon_AmazeWow_Interview_Experience_1.pdf",
    logoSub: "AMAZEWOW",
    headerPrefix: "AMAZON AMAZEWOW",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "Amazon AmazeWow Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Amazon AmazeWow Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  AMAZON AMAZEWOW",
    title: "Amazon AmazeWow Interview Experience 1",
    subtitle: "FTE + 6-Month Intern  |  28 MCQ + 2 Code  |  4 Chime Rounds  |  Selected",
    reportTypeBadge: "VERIFIED GFG REPORT  |  OA + 4 CHIME  |  OFFER RECEIVED",
    coverStats: [
      { value: "28 MCQs", label: "C/C++ OUTPUT + CS" },
      { value: "4 Chime", label: "1h, 1h, 1.5h, 1h" },
      { value: "8 + 12 Qs", label: "DSA + CS / HR" },
      { value: "FTE + 6m", label: "OFFER (2 DAYS)" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (Amazon AmazeWow FTE + 6-month internship). Candidate noted C/C++ output MCQs were the hardest part of OA. Preserves unique Box Stacking assumption ('only one box of each dimension') and exact linked-list example. Candidate's BFS and reverse-in-groups hints stripped. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "aw1-oa", num: "01", label: "OA (28 MCQs + 2) & Pipeline", meta: "AmazeWow", isActual: true },
      { id: "aw1-r123", num: "02", label: "R1 to R3 Coding + 5 CS Qs", meta: "1h / 1h / 1.5h", isActual: true },
      { id: "aw1-r4", num: "03", label: "R4 Tech + HR + LL Words", meta: "1h Round", isActual: true },
      { id: "aw1-src", num: "04", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "aw1-oa",
        num: "1",
        title: "Online Test & 4-Round Pipeline",
        subtitle: "28 MCQs + 2 coding -> 4 Chime interviews -> FTE + 6m offer (2 days)",
        isActual: true,
        badge: "FTE + 6M OFFER",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Duration / Reported Focus"],
            widths: [26, 74],
            rows: [
              ["Online Test", "28 MCQs (C/C++ outputs [hardest part], DS, OOP) + 2 coding questions."],
              ["R1. Coding 1", "~1 hour (Chime); 2 string problems."],
              ["R2. Coding 2", "~1 hour (Chime); grid path + refactor using structs."],
              ["R3. Tech", "~1 hr 30 min (Chime); 2 coding Qs + 5 CS fundamental Qs."],
              ["R4. Tech + HR", "~1 hour (Chime); projects, 2 HR, 5 CS Qs, 1 LL coding Q."],
              ["Outcome", "Result 2 days later: offered FTE + 6-month internship."],
            ],
          },
          {
            type: "questions",
            items: [
              { num: "OA.1", subLabel: "Stats", text: "Find the mean, median, and mode." },
              { num: "OA.2", subLabel: "Arrays", text: "Each element represents chocolates held by a child; find the number of steps to equalize chocolates across all children when one child can pass chocolates to the next." },
            ],
          },
        ],
      },
      {
        id: "aw1-r123",
        num: "2",
        title: "Rounds 1 to 3: Coding & CS Fundamentals",
        subtitle: "Includes unique Box Stacking constraint (BFS hint stripped)",
        forceNewCol: true,
        isActual: true,
        badge: "R1 to R3",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R1.1", subLabel: "Strings", text: "Rearrange characters in a string so that no two adjacent characters are the same." },
              { num: "R1.2", subLabel: "Strings", text: "Given two strings representing numbers, add them together." },
              { num: "R2.1", subLabel: "Geometry", text: "Path in a Rectangle with Circles — print the valid path. Follow-up: refactor the code using structs to improve readability." },
              { num: "R3.1", subLabel: "DP/Variant", text: "Box Stacking problem (unique constraint: only ONE box of each dimension is available)." },
              { num: "R3.2", subLabel: "Floors", text: "A person at floor A wants to reach floor B using a lift that can move either x floors up or y floors down. Find the minimum number of steps." },
              { num: "CS.1", subLabel: "OOP", text: "Features of OOP." },
              { num: "CS.2", subLabel: "OOP", text: "Where should OOP concepts NOT be used?" },
              { num: "CS.3", subLabel: "OS", text: "Deadlock, its necessary conditions, and avoidance." },
              { num: "CS.4", subLabel: "CN", text: "Which OSI layer do you consider most important, and why?" },
              { num: "CS.5", subLabel: "DB", text: "Difference between SQL and NoSQL." },
            ],
          },
        ],
      },
      {
        id: "aw1-r4",
        num: "3",
        title: "Round 4: Tech + HR (1 hour)",
        subtitle: "Projects, DNS, ACID, OOP, NoSQL + linked-list word reversal",
        forceNewPage: true,
        isActual: true,
        badge: "ROUND 4 (9)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "HR.0", subLabel: "Projects", text: "Walk through projects listed on the resume." },
              { num: "HR.1", subLabel: "HR", text: "A technical problem you faced during any project." },
              { num: "HR.2", subLabel: "HR", text: "Something you learned completely on your own." },
              { num: "T4.1", subLabel: "Networking", text: "What happens when we type www.amazon.com in a browser (DNS resolution flow)?" },
              { num: "T4.2", subLabel: "OS", text: "Deadlock and its conditions." },
              { num: "T4.3", subLabel: "OOP", text: "OOP and its features explained using real-life examples." },
              { num: "T4.4", subLabel: "DB", text: "NoSQL databases." },
              { num: "T4.5", subLabel: "DBMS", text: "ACID properties." },
              { num: "T4.6", subLabel: "Linked List", text: "Reverse words in a string represented as a linked list, e.g.: g->e->e->k->s->' '->f->o->r->' '->g->e->e->k->s (approach hint stripped)." },
            ],
          },
        ],
      },
      {
        id: "aw1-src",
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
              ["Role / Verdict", "AmazeWow FTE + 6-Month Intern  |  Offer Received"],
              ["Stripped Hints", "Removed BFS & reverse-in-groups linked-list spoilers"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-sde-1-fte-6-months-internship-amazewow/"],
            ],
          },
        ],
      },
    ],
  },
];
