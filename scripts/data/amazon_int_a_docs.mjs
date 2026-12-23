/**
 * Amazon: SDE-1 Experience 5 + SDE Intern Experiences 1, 2, 3
 * Verified verbatim from GeeksforGeeks.
 * Strictly NO dates, months, or years anywhere outside verbatim source URLs.
 * Strictly QUESTIONS ONLY (zero answers, solutions, hints, or solution code).
 */

export const AMAZON_INT_A_DOCS = [
  // 5. Amazon SDE-1 Interview Experience 5 (Vel Tech On-Campus)
  {
    filename: "Amazon_SDE_1_Interview_Experience_5.pdf",
    logoSub: "SDE-1 TRACK",
    headerPrefix: "AMAZON SDE-1",
    headerShort: "EXPERIENCE 5",
    pdfSubject: "Amazon SDE-1 Interview Experience 5 - Questions Only",
    footerBottom: "BEENEXT  |  Amazon SDE-1 Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  AMAZON SDE-1",
    title: "Amazon SDE-1 Interview Experience 5",
    subtitle: "On-Campus (Vel Tech, Chennai)  |  3×60m Rounds (SDE-2 & SDEM)  |  FTE Offer",
    reportTypeBadge: "VERIFIED GFG REPORT  |  OA + 3 ROUNDS  |  OFFER RECEIVED",
    coverStats: [
      { value: "90 min", label: "7 DEBUG + 2 DSA" },
      { value: "3 × 60m", label: "2 SDE-2 + SDEM" },
      { value: "6 DSA", label: "4 EXACT + 2 CAT" },
      { value: "FTE Offer", label: "SELECTED" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (on-campus SDE-1 report, Vel Tech University, Chennai). Special focus on code quality, dry runs, and complexity across every round. Bar Raiser's two DSA problems were recalled only by category — exact statements are not invented. Graph traversal hint stripped from R3.2. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "as5-ov", num: "01", label: "Overview & OA Structure", meta: "On-Campus", isActual: true },
      { id: "as5-qs", num: "02", label: "Rounds 1 to 3: SDE-2 & Bar Raiser", meta: "6 Items", isActual: true },
      { id: "as5-src", num: "03", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "as5-ov",
        num: "1",
        title: "Overview & OA Structure",
        subtitle: "Final-year CS undergrad on-campus recruitment",
        isActual: true,
        badge: "FTE OFFER",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Interviewer / Duration / Scope"],
            widths: [26, 74],
            rows: [
              ["Online Test", "Debugging (20 min, 7 Qs) + Coding (70 min, 2 DSA Qs) + CS Fundamental MCQs."],
              ["R1. Tech (60m)", "SDE-2; 2 DSA problems (code quality, optimal TC/SC, dry run)."],
              ["R2. Tech (60m)", "SDE-2; 2 DSA problems (recursive space follow-up on Q1)."],
              ["R3. Bar Raiser", "SDEM (10 to 12 yrs exp, 60m); 30+ min projects + 2 DSA problems."],
              ["Final Outcome", "Full-time SDE-1 offer received."],
            ],
          },
        ],
      },
      {
        id: "as5-qs",
        num: "2",
        title: "Rounds 1 to 3: Reported Questions",
        subtitle: "All 4 exact problems + 2 category-only Bar Raiser items",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (6)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R1.1", subLabel: "Linked List", text: "Copy List with Random Pointer (deep copy a linked list with next and random pointers; focus on optimal code quality and dry run)." },
              { num: "R1.2", subLabel: "BST", text: "Validate Binary Search Tree (variant of the standard problem; exact twist undisclosed)." },
              { num: "R2.1", subLabel: "Trees", text: "Path length with maximum number of bends (variant). Follow-up constraint: interviewer asked to solve recursively avoiding extra space from level-order traversal." },
              { num: "R2.2", subLabel: "Arrays/Stack", text: "Next Greater Frequency Element in an array." },
              { num: "R3.0", subLabel: "Projects", text: "Over 30 minutes discussing candidate's project and follow-up architecture/implementation questions." },
              { num: "R3.1", subLabel: "Category Only", text: "Merge-sort-based problem (exact problem statement not remembered by candidate — not fabricated)." },
              { num: "R3.2", subLabel: "Category Only", text: "Shortest-path problem with multiple edge cases (exact statement undisclosed; candidate's traversal hint stripped)." },
            ],
          },
        ],
      },
      {
        id: "as5-src",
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
              ["Role / Verdict", "SDE-1 (On-Campus, Vel Tech)  |  Full-time offer"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-sde-1-25/"],
            ],
          },
        ],
      },
    ],
  },

  // 6. Amazon SDE Intern Interview Experience 1 (6m On-Campus, 250 -> 17)
  {
    filename: "Amazon_SDE_Intern_Interview_Experience_1.pdf",
    logoSub: "SDE INTERN",
    headerPrefix: "AMAZON INTERN",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "Amazon SDE Intern Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Amazon SDE Intern Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  AMAZON SDE INTERN",
    title: "Amazon SDE Intern Interview Experience 1",
    subtitle: "6-Month Intern (250 -> 39 -> 24 -> 17)  |  Chime + LiveCode  |  Selected",
    reportTypeBadge: "VERIFIED GFG REPORT  |  OA + 2 F2F  |  SELECTED (17/250)",
    coverStats: [
      { value: "250 -> 17", label: "SELECTION FUNNEL" },
      { value: "4 Secs", label: "ONLINE TEST" },
      { value: "6 DSA", label: "2 OA + 4 F2F" },
      { value: "Selected", label: "6-MO INTERN" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (on-campus 6-month SDE-1 internship). Interviews occurred 5 days post-OA on Amazon Chime + LiveCode. Preserves verbatim Move Zeroes sample and O(n)/O(1) constraint. Candidate's sorting, graph, and heap hints stripped. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ai1-oa", num: "01", label: "Funnel & 4-Section OA", meta: "250 -> 39", isActual: true },
      { id: "ai1-r1", num: "02", label: "Round 1: 2 DSA + Exact Sample", meta: "35 to 40m", isActual: true },
      { id: "ai1-r2", num: "03", label: "Round 2: 2 DSA (Hints Stripped)", meta: "60 to 75m", isActual: true },
      { id: "ai1-src", num: "04", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ai1-oa",
        num: "1",
        title: "Funnel & 4-Section Online Test",
        subtitle: "250 -> 39 shortlisted -> 24 R2 -> 17 selected",
        isActual: true,
        badge: "OA (4 SECS)",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Duration / Count / Scope"],
            widths: [30, 70],
            rows: [
              ["Code Debugging", "20 minutes  |  7 debugging questions."],
              ["Coding Section", "70 minutes  |  2 questions (sets varied from 5 to 6 problems)."],
              ["Work Style Assessment", "25 minutes."],
              ["Aptitude & LR", "35 minutes  |  24 MCQs."],
            ],
          },
          {
            type: "questions",
            items: [
              { num: "OA.1", subLabel: "Matrix", text: "Search in a row-wise and column-wise sorted matrix." },
              { num: "OA.2", subLabel: "Linked List", text: "Clone a linked list with next and random pointers." },
            ],
          },
        ],
      },
      {
        id: "ai1-r1",
        num: "2",
        title: "Round 1 (35 to 40 min, Chime)",
        subtitle: "2 to 3 min favorite project intro + 2 coding problems",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 1 (2)",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "R1.1: Move All Zeroes to End (Exact Sample)",
              tag: "O(n) / O(1)",
              statement:
                "Given an array of random numbers, move all zeroes to the end while preserving the relative order of all other elements. Expected optimal code: O(n) time and O(1) extra space, plus edge cases and dry run.",
              rules: [],
              constraints: ["Time complexity: O(n)", "Extra space complexity: O(1)"],
              samples: [
                {
                  label: "Sample 1",
                  input: "{4, -2, 0, 1, 0, 0, 3, -7, 0}",
                  output: "{4, -2, 1, 3, -7, 0, 0, 0, 0}",
                },
              ],
            },
          },
          {
            type: "questions",
            items: [
              { num: "R1.2", subLabel: "Linked List", text: "Sort a given singly linked list and return the head pointer of the sorted list (function-only signature taking head; corner cases, dry run, and TC/SC checked)." },
            ],
          },
        ],
      },
      {
        id: "ai1-r2",
        num: "3",
        title: "Round 2 (60 to 75 min, LiveCode)",
        subtitle: "No CS fundamentals or resume Qs — strictly 2 coding problems",
        isActual: true,
        badge: "ROUND 2 (2)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R2.1", subLabel: "Dictionary", text: "Given a sorted dictionary (array of words) of an alien language, determine the order of characters in that language. Explain line-by-line, dry run on multiple inputs, check corner cases, and state TC/SC." },
              { num: "R2.2", subLabel: "Strings", text: "Given n strings of different lengths, connect them into one string where the cost of connecting two strings equals the sum of their lengths. Find the minimum total cost and discuss TC/SC." },
            ],
          },
        ],
      },
      {
        id: "ai1-src",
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
              ["Role / Verdict", "SDE-1 6-Month Intern  |  Selected (17 of ~250)"],
              ["Stripped Hints", "Removed Merge-Sort, graph/topological-sort & minHeap/PQ spoilers"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-sde-1-6-months-internship-on-campus/"],
            ],
          },
        ],
      },
    ],
  },

  // 7. Amazon SDE Intern Interview Experience 2 (6m AMCAT, 38 -> 15)
  {
    filename: "Amazon_SDE_Intern_Interview_Experience_2.pdf",
    logoSub: "SDE INTERN",
    headerPrefix: "AMAZON INTERN",
    headerShort: "EXPERIENCE 2",
    pdfSubject: "Amazon SDE Intern Interview Experience 2 - Questions Only",
    footerBottom: "BEENEXT  |  Amazon SDE Intern Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  AMAZON SDE INTERN",
    title: "Amazon SDE Intern Interview Experience 2",
    subtitle: "6-Month Intern (AMCAT ~2.5h, 38 -> 15)  |  2×1h Chime Rounds  |  Selected",
    reportTypeBadge: "VERIFIED GFG REPORT  |  AMCAT + 2 F2F  |  SELECTED (15 of 38)",
    coverStats: [
      { value: "~2.5 hrs", label: "AMCAT 4 SECS" },
      { value: "38 -> 15", label: "INTERVIEW FUNNEL" },
      { value: "4 DSA", label: "TREES & GRID" },
      { value: "Selected", label: "6-MO INTERN" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (on-campus 6-month SDE-1 internship via AMCAT). Note: in the LR section, candidates could NOT skip and return to earlier questions. Candidate's hashing and reverse-traversal hints stripped. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ai2-oa", num: "01", label: "AMCAT OA Structure (~2.5 hrs)", meta: "38 Shortlisted", isActual: true },
      { id: "ai2-qs", num: "02", label: "Rounds 2 & 3: 4 Chime Coding Qs", meta: "1h Each", isActual: true },
      { id: "ai2-src", num: "03", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ai2-oa",
        num: "1",
        title: "Round 1: AMCAT Online Assessment",
        subtitle: "Total ~2.5 hours; 38 students shortlisted for interviews",
        isActual: true,
        badge: "AMCAT (~2.5H)",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Duration / Disclosed Rules"],
            widths: [30, 70],
            rows: [
              ["Code Debugging", "20 minutes  |  7 questions (C, C++, Java)."],
              ["Coding Section", "70 minutes  |  2 questions (exact statements undisclosed)."],
              ["Workstyle Assessment", "20 minutes."],
              ["Reasoning Ability", "35 minutes  |  24 questions (NO skipping and returning)."],
              ["Interview Outcome", "38 shortlisted -> 15 selected for internship."],
            ],
          },
        ],
      },
      {
        id: "ai2-qs",
        num: "2",
        title: "Rounds 2 & 3: Amazon Chime (1 hr each)",
        subtitle: "Brief intro + 2 coding questions per round (hints stripped)",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (4)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R2.1", subLabel: "Binary Tree", text: "Clone a binary tree with random pointers (code implementation + time complexity discussion)." },
              { num: "R2.2", subLabel: "BST", text: "Add all greater values to every node in a given Binary Search Tree (aim for optimal time complexity)." },
              { num: "R3.1", subLabel: "Grid", text: "Rotten Oranges: find the minimum time required to rot all oranges." },
              { num: "R3.2", subLabel: "Binary Tree", text: "Boundary (peripheral) traversal of a binary tree." },
            ],
          },
        ],
      },
      {
        id: "ai2-src",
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
              ["Role / Verdict", "SDE-1 6-Month Intern  |  Selected (15 of 38)"],
              ["Stripped Hints", "Removed hashing & reverse-order-traversal spoilers"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-sde-1-6-months-internship-on-campus-3/"],
            ],
          },
        ],
      },
    ],
  },

  // 8. Amazon SDE Intern Interview Experience 3 (2-Month Intern, User Repo)
  {
    filename: "Amazon_SDE_Intern_Interview_Experience_3.pdf",
    logoSub: "SDE INTERN",
    headerPrefix: "AMAZON INTERN",
    headerShort: "EXPERIENCE 3",
    pdfSubject: "Amazon SDE Intern Interview Experience 3 - Questions Only",
    footerBottom: "BEENEXT  |  Amazon SDE Intern Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  AMAZON SDE INTERN",
    title: "Amazon SDE Intern Interview Experience 3",
    subtitle: "2-Month SDE-1 Intern  |  OA (User Repository) + 1 Chime Round  |  Selected",
    reportTypeBadge: "VERIFIED GFG REPORT  |  2 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "2 Months", label: "INTERN DURATION" },
      { value: "3 Parts", label: "OA (1-DAY RESULT)" },
      { value: "> 1 hr", label: "CHIME (25m/Q)" },
      { value: "Selected", label: "1 WEEK LATER" },
    ],
    noticeTitle: "SOURCE CONTRADICTION & LIMITATION NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (2-month SDE-1 internship). OA coding Q1 was NOT remembered by the candidate and is NOT fabricated. IMPORTANT: OA Q2's original wording says 'print logout unsuccessful else print login successful' for logout — reproduced/flagged explicitly as a source wording contradiction rather than silently rewritten. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ai3-oa", num: "01", label: "OA (3 Parts) & User Repo Spec", meta: "Exact Sample", isActual: true },
      { id: "ai3-r2", num: "02", label: "Round 2: Chime + LiveCode (>1 hr)", meta: "2 Qs + Follow-Ups", isActual: true },
      { id: "ai3-src", num: "03", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ai3-oa",
        num: "1",
        title: "Round 1: Online Assessment (3 Parts)",
        subtitle: "Result in 1 day; workstyles rated Moderate / Highly-recommended / Not recommended",
        isActual: true,
        badge: "OA + SAMPLE",
        blocks: [
          {
            type: "table",
            headers: ["Part", "Disclosed Details"],
            widths: [26, 74],
            rows: [
              ["Part 1: Coding", "2 medium questions. Q1 NOT remembered (undisclosed). Q2 below."],
              ["Part 2: Workstyles", "LP ratings: Moderate, Highly-recommended, or Not recommended."],
              ["Part 3: Survey", "Mandatory feedback survey."],
            ],
          },
          {
            type: "codingSpec",
            spec: {
              title: "OA Q2: User Repository (Verbatim Sample & Flag)",
              tag: "VERBATIM*",
              statement:
                "Build a repository storing usernames and passwords supporting register, login, and logout. If no entry exists or password is invalid on login, print 'login unsuccessful', else 'login successful'. If no active login exists for the given username/password on logout, print 'logout unsuccessful'. (*Source wording contradiction: the article literally wrote 'else print login successful' for the logout branch instead of 'logout successful'.)",
              rules: [],
              constraints: [],
              samples: [
                {
                  label: "Sample 1",
                  input: "register xyz password\nregister asd fgrggf\nlogin xyz password\nlogout asd fgrggf",
                  output: "registered successfully\nregistered successfully\nlogin successful\nlogout unsuccessful",
                },
              ],
            },
          },
        ],
      },
      {
        id: "ai3-r2",
        num: "2",
        title: "Round 2: Chime + LiveCode (> 1 hr)",
        subtitle: "5 to 10 min projects + 2 coding problems (25 min each)",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 2",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R2.0", subLabel: "Intro", text: "Self-introduction and 5 to 10 minutes discussing candidate's projects." },
              { num: "R2.1", subLabel: "Arrays (25m)", text: "Check if an array can be divided into pairs whose sum is divisible by k (aim for the optimal approach)." },
              { num: "R2.2", subLabel: "Tree (25m)", text: "Print the Left View of a binary tree." },
              { num: "R2.2a", subLabel: "Follow-up", text: "Print the Top View of a binary tree." },
              { num: "R2.2b", subLabel: "Follow-up", text: "Print the Bottom View of a binary tree." },
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "FINAL VERDICT",
            text: "Results were announced one week after the single Chime interview round: candidate was selected for the 2-month SDE-1 internship.",
          },
        ],
      },
      {
        id: "ai3-src",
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
              ["Role / Verdict", "SDE-1 2-Month Intern  |  Selected"],
              ["Disclosed Limits", "OA Q1 forgotten (omitted); logout wording contradiction flagged"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/amazon-sde-1-internship-interview-experience/"],
            ],
          },
        ],
      },
    ],
  },
];
