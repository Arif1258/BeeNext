/**
 * Google Interview Experiences — Batch 2 (7 PDFs)
 * L4 / SWE-3 (5 PDFs), SDE-3 (1 PDF), Software Engineer General (1 PDF)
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

export const GOOGLE_BATCH_2 = [
  // 7. Google L4 / SWE-3 Interview Experience 1
  {
    ...LOGO_DEFAULTS,
    filename: "Google_L4_SWE_3_Interview_Experience_1.pdf",
    logoSub: "L4 / SWE-3 TRACK",
    headerShort: "L4 / SWE-3  EXP 1",
    pdfSubject: "Google L4 / SWE-3 Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Google Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Google Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOOGLE L4 / SWE-3",
    title: "Google L4 / SWE-3 Interview Experience 1",
    subtitle: "DSA Round 1  |  1 Base Graph Question + 3 Progressive Follow-Ups  |  45 min",
    reportTypeBadge: "PUBLIC REPORT  |  DSA ROUND 1  |  45 MIN",
    coverStats: [
      { value: "L4 / SWE-3", label: "ROLE LEVEL" },
      { value: "45 min", label: "ROUND DURATION" },
      { value: "1 + 3", label: "BASE + FOLLOW-UPS" },
      { value: "Not Shared", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise original summary of a publicly reported Google L4 DSA Round 1 featuring a progressive graph/tree problem with three follow-up constraints. All algorithmic hints, traversals, and optimization clues have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "g5-q", num: "01", label: "Base Question & 3 Progressive Follow-Ups", meta: "4 Parts", isActual: true },
      { id: "g5-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "g5-q",
        num: "1",
        title: "Base Question & 3 Progressive Follow-Ups",
        subtitle: "Each follow-up adds a new constraint to the previous requirement (45 minutes total)",
        isActual: true,
        badge: "ACTUAL ROUND 1",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Base",
                subLabel: "Find a Valid Root (~15 min spent)",
                text: "You are given a connected, acyclic graph where every node has at most three neighbors. Find a node that can serve as the root of a valid binary tree. Analyze the time and space complexity of your solution.",
              },
              {
                num: "FU-1",
                subLabel: "Alternating Node Colors (~15 min spent)",
                text: "Now each node is colored either black or white. Find a valid root such that the node colors strictly alternate at every depth level of the rooted tree. Analyze time and space complexity.",
              },
              {
                num: "FU-2",
                subLabel: "Disconnected Graph (~10 min spent)",
                text: "The graph may now contain multiple disconnected components. Adapt your logic to handle disconnected graphs and discuss the updated time and space complexity.",
              },
              {
                num: "FU-3",
                subLabel: "Three-Color Repeating Pattern (~7 min remaining)",
                text: "Each node can now be red (R), white (W), or black (B). The colors across consecutive depth levels must follow the repeating cycle R -> W -> B -> R -> W -> B -> ... The root can start at any color. Provide an efficient solution better than trying every node as the root. Note: Exact constraints and sample inputs were not disclosed.",
              },
            ],
          },
        ],
      },
      {
        id: "g5-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Google L4 Interview Experience | DSA Round 1 (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/google-l4-interview-experience-dsa-round-1",
          },
        ],
      },
    ],
  },

  // 8. Google L4 / SWE-3 Interview Experience 2
  {
    ...LOGO_DEFAULTS,
    filename: "Google_L4_SWE_3_Interview_Experience_2.pdf",
    logoSub: "L4 / SWE-3 TRACK",
    headerShort: "L4 / SWE-3  EXP 2",
    pdfSubject: "Google L4 / SWE-3 Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Google Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Google Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOOGLE L4 / SWE-3",
    title: "Google L4 / SWE-3 Interview Experience 2",
    subtitle: "Bangalore Onsite  |  4 Technical Rounds  |  Hard  |  Awaiting Update",
    reportTypeBadge: "PUBLIC REPORT  |  4 TECHNICAL ROUNDS  |  PENDING",
    coverStats: [
      { value: "L4", label: "ROLE LEVEL" },
      { value: "4", label: "TECHNICAL ROUNDS" },
      { value: "Hard", label: "DIFFICULTY" },
      { value: "Pending", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise original summary of a publicly reported Google L4 onsite interview loop in Bangalore. All algorithm, data-structure, and optimization hints (such as specific traversal or DP state choices) have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "g6-ov", num: "01", label: "Onsite Loop Overview", meta: "4 Rounds", isActual: true },
      { id: "g6-r12", num: "02", label: "Round 1 & Round 2", meta: "Words & Trees", isActual: true },
      { id: "g6-r34", num: "03", label: "Round 3 & Round 4", meta: "Movies & F1", isActual: true },
      { id: "g6-src", num: "04", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "g6-ov",
        num: "1",
        title: "Onsite Loop Overview",
        subtitle: "Four technical onsite rounds reported in Bangalore",
        isActual: true,
        badge: "4 TECHNICAL ROUNDS",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Reported Problem Theme"],
            widths: [24, 76],
            rows: [
              ["Round 1", "Shortest single-character transformation sequence between two words using a dictionary."],
              ["Round 2", "Lowest Common Ancestor (LCA) in a binary tree when one or both nodes may be missing."],
              ["Round 3", "Movie similarity grouping, Top-K recommendations, and dynamic relationship updates."],
              ["Round 4", "F1 racing and tyre-quality optimization involving three changing variables and memory optimization."],
            ],
          },
        ],
      },
      {
        id: "g6-r12",
        num: "2",
        title: "Round 1 & Round 2",
        subtitle: "Word transformation and binary tree edge-case verification",
        isActual: true,
        badge: "ROUNDS 1 & 2",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Round 1 — Shortest Word Transformation",
                text: "Given a start word, an end word, and a dictionary of valid words, find the shortest transformation sequence where each step changes exactly one character and every intermediate word exists in the dictionary. Follow-up: How can you find valid neighboring words efficiently instead of comparing every word with every other word?",
              },
              {
                num: "Q2",
                subLabel: "Round 2 — Lowest Common Ancestor (with Missing Nodes)",
                text: "Given a binary tree and two target nodes, find their Lowest Common Ancestor (LCA). Follow-up modification: Handle the cases where (a) both nodes exist, (b) only one node exists, or (c) neither node exists in the tree. Dry-run and analyze time and space complexity.",
              },
            ],
          },
        ],
      },
      {
        id: "g6-r34",
        num: "3",
        title: "Round 3 & Round 4",
        subtitle: "Movie recommendations and multi-variable optimization",
        isActual: true,
        badge: "ROUNDS 3 & 4",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q3",
                subLabel: "Round 3 — Similar Movie Grouping & Top-K Recommendations",
                text: "Given multiple lists describing similarity relationships between movies, treat movies connected directly or indirectly as part of the same group. Follow-up 1: Use those groups to support a Top-K recommendation query. Follow-up 2: How should your solution handle new similarity relationships being continuously added over time?",
              },
              {
                num: "Q4",
                subLabel: "Round 4 — F1 Racing & Tyre Quality Optimization",
                text: "An optimization problem based on F1 racing and tyre quality where three changing state variables affect the final result. Discuss formulation, base cases, transitions, avoiding repeated work, time/space complexity, and how to reduce memory usage. Note: Exact numeric rules and sample test cases were not disclosed.",
              },
            ],
          },
        ],
      },
      {
        id: "g6-src",
        num: "4",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Google L4 Onsite Bangalore Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/google-l4-onsite-bangalore-experience",
          },
        ],
      },
    ],
  },

  // 9. Google L4 / SWE-3 Interview Experience 3
  {
    ...LOGO_DEFAULTS,
    filename: "Google_L4_SWE_3_Interview_Experience_3.pdf",
    logoSub: "L4 / SWE-3 TRACK",
    headerShort: "L4 / SWE-3  EXP 3",
    pdfSubject: "Google L4 / SWE-3 Interview Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  Google Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Google Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOOGLE L4 / SWE-3",
    title: "Google L4 / SWE-3 Interview Experience 3",
    subtitle: "Bangalore, India  |  3.5 YOE (C++)  |  4 Rounds  |  Not Selected",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  NOT SELECTED",
    coverStats: [
      { value: "SWE-III (L4)", label: "ROLE LEVEL" },
      { value: "3.5 YOE", label: "EXPERIENCE" },
      { value: "3 DSA + 1", label: "ROUND SPLIT" },
      { value: "Rejected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise original summary of a publicly reported Google Software Engineer III (L4) interview loop in Bangalore with concrete sample inputs and outputs preserved verbatim. Complexity targets mentioned as interviewer follow-ups are preserved without solution code or approaches. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "g7-ov", num: "01", label: "Overview", meta: "4 Rounds", isActual: true },
      { id: "g7-r12", num: "02", label: "Round 1 (Coding) & Round 2 (Behavioral)", meta: "LIS + 4 Qs", isActual: true },
      { id: "g7-r34", num: "03", label: "Round 3 & Round 4 (Coding)", meta: "2 Pair Qs", isActual: true },
      { id: "g7-src", num: "04", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "g7-ov",
        num: "1",
        title: "Overview",
        subtitle: "Four rounds for SWE-III (L4) in Bangalore (language used: C++)",
        isActual: true,
        badge: "NOT SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Reported Focus"],
            widths: [24, 76],
            rows: [
              ["Round 1: DSA", "Longest Increasing Subsequence (LIS) with dynamic point-update queries."],
              ["Round 2: Googlyness", "Previous projects, teamwork, disagreements, learning, and ownership."],
              ["Round 3: DSA", "Counting valid pairs (i, j) across two integer arrays satisfying an inequality."],
              ["Round 4: DSA", "Counting index pairs whose sum falls within [lower, upper]."],
            ],
          },
        ],
      },
      {
        id: "g7-r12",
        num: "2",
        title: "Round 1 (Coding) & Round 2 (Behavioral)",
        subtitle: "Dynamic LIS problem with sample updates and Googlyness prompts",
        isActual: true,
        badge: "ROUNDS 1 & 2",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Round 1 — LIS with Multiple Point Updates",
              difficulty: "ACTUAL Q1",
              statement:
                "Given an integer array nums, find the length of the Longest Increasing Subsequence (LIS). The solution must also support multiple update operations: each update changes one element of the array, and you must return the length of the LIS after every update.",
              examples: [
                "nums = [3, 1, 5, 2, 6] | Updates: (1) Change index 1 to 4, (2) Change index 3 to 7 | Output: [3, 3]",
              ],
              followUps: [
                "Can you solve the basic LIS problem in O(n log n) time?",
                "How would you handle frequent updates without recalculating the entire LIS after every change?",
                "Can you optimize the solution using suitable data structures?",
                "What would change if the updates arrived as a continuous stream?",
              ],
            },
          },
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q2a", subLabel: "Round 2 — Googlyness", text: "Tell me about a complex project you worked on with your team." },
              { num: "Q2b", subLabel: "Round 2 — Googlyness", text: "Tell me about a disagreement you had with another engineer." },
              { num: "Q2c", subLabel: "Round 2 — Googlyness", text: "Describe a situation where you had to learn something new to complete a project." },
              { num: "Q2d", subLabel: "Round 2 — Googlyness", text: "Have you worked on something outside your immediate responsibilities?" },
            ],
          },
        ],
      },
      {
        id: "g7-r34",
        num: "3",
        title: "Round 3 & Round 4 (Coding)",
        subtitle: "Two pair-counting coding problems with reported examples",
        isActual: true,
        badge: "ROUNDS 3 & 4",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Round 3 — Count Valid Pairs Across Two Arrays",
              difficulty: "ACTUAL Q3",
              statement:
                "Given two integer arrays nums1 and nums2 of length n and an integer diff, count the number of index pairs (i, j) such that 0 <= i < j < n and nums1[i] - nums1[j] <= nums2[i] - nums2[j] + diff. Return the total count of valid pairs.",
              examples: ["nums1 = [3, 2, 5], nums2 = [2, 2, 1], diff = 1  ->  Output: 3"],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "Round 4 — Count Pairs with Sum in Range",
              difficulty: "ACTUAL Q4",
              statement:
                "Given an integer array nums and two integers lower and upper, count the number of index pairs (i, j) such that i < j and lower <= nums[i] + nums[j] <= upper. Each index pair is counted separately, even if the array contains duplicate values.",
              examples: ["nums = [2, 5, 1, 4], lower = 5, upper = 7  ->  Output: 4 (valid pair sums: 7, 6, 6, 5)"],
            },
          },
        ],
      },
      {
        id: "g7-src",
        num: "4",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Google L4 Software Engineer Interview Experience | India (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/google-l4-software-engineer-interview-experience-india",
          },
        ],
      },
    ],
  },

  // 10. Google L4 / SWE-3 Interview Experience 4
  {
    ...LOGO_DEFAULTS,
    filename: "Google_L4_SWE_3_Interview_Experience_4.pdf",
    logoSub: "L4 / SWE-3 TRACK",
    headerShort: "L4 / SWE-3  EXP 4",
    pdfSubject: "Google L4 / SWE-3 Interview Experience 4 - Questions Only",
    footerLeft: "BEENEXT  |  Google Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Google Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOOGLE L4 / SWE-3",
    title: "Google L4 / SWE-3 Interview Experience 4",
    subtitle: "Google India  |  GHA + OA + 2 Virtual Rounds  |  Rejected",
    reportTypeBadge: "PUBLIC REPORT  |  2 VIRTUAL ROUNDS  |  REJECTED",
    coverStats: [
      { value: "L4", label: "ROLE LEVEL" },
      { value: "Virtual", label: "FORMAT" },
      { value: "2 Rounds", label: "TECH + GOOGLYNESS" },
      { value: "Rejected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise original summary of a publicly reported Google India L4 virtual interview process (after GHA and coding assessment). Solution ideas and post-interview guesses about algorithms have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "g8-ov", num: "01", label: "Process Summary", meta: "Stages", isActual: true },
      { id: "g8-r12", num: "02", label: "Round 1 (Grid) & Round 2 (Googlyness)", meta: "2 Qs + FU", isActual: true },
      { id: "g8-src", num: "03", label: "Recruiter Feedback & Source", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "g8-ov",
        num: "1",
        title: "Process Summary",
        subtitle: "Recruiter outreach -> GHA -> OA -> 2 Virtual Rounds",
        isActual: true,
        badge: "REJECTED",
        blocks: [
          {
            type: "table",
            headers: ["Stage", "Reported Details"],
            widths: [28, 72],
            rows: [
              ["Pre-Screening", "Recruiter connection, Google Hiring Assessment (GHA), and online coding assessment (details not disclosed)."],
              ["Round 1: Technical", "Virtual; N x M satellite-image grid problem (finding an island + follow-up on enclosed lakes)."],
              ["Round 2: Googlyness", "Virtual; behavioral questions with follow-ups based on candidate answers."],
            ],
          },
        ],
      },
      {
        id: "g8-r12",
        num: "2",
        title: "Round 1 (Grid) & Round 2 (Googlyness)",
        subtitle: "Disclosed grid problem, follow-up, and behavioral prompt",
        isActual: true,
        badge: "ACTUAL ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Round 1 — Satellite Grid: Finding the Island",
                text: "You are given an N x M grid representing a satellite image, where 'X' represents land (islands) and '.' represents water, along with a starting coordinate (r, c). Identify the connected island corresponding to the problem requirements. Note: Exact sample grid and constraints were not disclosed.",
                followUps: [
                  "Follow-up: Identify or count the lakes enclosed by islands in the grid. (Exact boundary rules were clarified during discussion; not fully published in the original report.)",
                ],
              },
              {
                num: "Q2",
                subLabel: "Round 2 — Googlyness (Behavioral)",
                text: "If a project is unclear or there is ambiguity, how would you handle it? (Additional standard behavioral questions and follow-ups were asked, though exact wording was not disclosed.)",
              },
            ],
          },
        ],
      },
      {
        id: "g8-src",
        num: "3",
        title: "Recruiter Feedback & Source Attribution",
        subtitle: "Outcome and reference link",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            items: [
              "Final result: Rejected. Recruiter feedback advised strengthening technical concepts and practicing more coding problems.",
            ],
          },
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Google L4 Software Engineer Interview Experience | Rejected (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/google-l4-software-engineer-interview-experience-rejected",
          },
        ],
      },
    ],
  },

  // 11. Google L4 / SWE-3 Interview Experience 5
  {
    ...LOGO_DEFAULTS,
    filename: "Google_L4_SWE_3_Interview_Experience_5.pdf",
    logoSub: "L4 / SWE-3 TRACK",
    headerShort: "L4 / SWE-3  EXP 5",
    pdfSubject: "Google L4 / SWE-3 Interview Experience 5 - Questions Only",
    footerLeft: "BEENEXT  |  Google Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Google Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOOGLE L4 / SWE-3",
    title: "Google L4 / SWE-3 Interview Experience 5",
    subtitle: "SWE-III Phone Screen  |  Minimum Moves in a Power-Constrained Graph",
    reportTypeBadge: "PUBLIC REPORT  |  PHONE SCREEN  |  GRAPH SPEC",
    coverStats: [
      { value: "SWE-III (L4)", label: "ROLE LEVEL" },
      { value: "Phone", label: "INTERVIEW STAGE" },
      { value: "1 Problem", label: "FULL SPEC" },
      { value: "Not Shared", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Complete problem specification from a publicly reported Google SWE-III (L4) phone screen. The original report did not include sample inputs, outputs, or numeric constraints, so none have been invented. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "g9-spec", num: "01", label: "Phone Screen Coding Specification", meta: "1 Problem", isActual: true },
      { id: "g9-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "g9-spec",
        num: "1",
        title: "Phone Screen Coding Specification",
        subtitle: "Find the minimum number of moves to reach every node from source S",
        isActual: true,
        badge: "FULL SPECIFICATION",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Minimum Moves to Reach Every Node in a Graph",
              difficulty: "PHONE SCREEN",
              statement:
                "You are given an undirected graph with N nodes and M edges. Each node has an associated integer power value power[i]. Find the minimum number of moves needed to travel from a starting source node S to every other node in the graph. You may only travel using the two allowed move types below. If a node cannot be reached from S, return -1 for that node.",
              constraints: [
                "Move Type 1 (1 move, adjacent): Move directly from u to v if edge (u, v) exists AND power[u] >= power[v].",
                "Move Type 2 (1 move, via intermediate node v): Move from u to k through v if edges (u, v) and (v, k) both exist, AND power[u] >= power[v], AND 2 * power[u] >= power[v] + power[k].",
                "Inputs: N (number of nodes), M (number of undirected edges), edges (edge list), power[] (node power values), S (starting node).",
                "Output: An array dist[] where dist[i] is the minimum number of moves from S to node i, or -1 if unreachable.",
                "Note: No sample input/output or numeric bounds were included in the original interview report.",
              ],
            },
          },
        ],
      },
      {
        id: "g9-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Google | Software Engineer III (SWE-3) | Phone Screen | Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/google-software-engineer-iii-swe-3-phone-screen-interview-experience",
          },
        ],
      },
    ],
  },

  // 12. Google SDE-3 Interview Experience 1
  {
    ...LOGO_DEFAULTS,
    filename: "Google_SDE_3_Interview_Experience_1.pdf",
    logoSub: "SDE-3 TRACK",
    headerShort: "SDE-3  EXP 1",
    pdfSubject: "Google SDE-3 Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Google Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Google Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOOGLE SDE-3",
    title: "Google SDE-3 Interview Experience 1",
    subtitle: "Bengaluru  |  Offline Coding Round  |  Lexicographically Smallest Cycle",
    reportTypeBadge: "PUBLIC REPORT  |  OFFLINE CODING  |  PENDING",
    coverStats: [
      { value: "SDE-3", label: "ROLE LEVEL" },
      { value: "Bengaluru", label: "LOCATION" },
      { value: "1 Problem", label: "OFFLINE CODING" },
      { value: "Not Shared", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise original summary of a publicly reported Google SDE-3 offline coding round in Bengaluru. All observations, parity hints, and traversal approaches mentioned by the candidate have been removed. Compensation figures are omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "g10-spec", num: "01", label: "Offline Coding Round Specification", meta: "1 Problem", isActual: true },
      { id: "g10-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "g10-spec",
        num: "1",
        title: "Offline Coding Round Specification",
        subtitle: "2D grid cycle path problem (similar to Cycle in Maze)",
        isActual: true,
        badge: "ACTUAL ROUND",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Lexicographically Smallest Cycle of Exact Length k",
              difficulty: "OFFLINE CODING",
              statement:
                "You are given a 2D grid containing free cells and blocked cells, a starting cell, and an integer k. In one move, you may step Left (L), Right (R), Up (U), or Down (D) onto a valid free cell. Find a path starting and ending at the starting cell that takes exactly k moves. If multiple valid paths exist, return the lexicographically smallest path (or report impossible if no valid cycle exists).",
              constraints: [
                "Allowed moves: Up (U), Down (D), Left (L), Right (R) — grid cells must remain inside bounds and unblocked.",
                "Path length must equal exactly k moves and return to the starting position.",
                "Note: Exact grid dimensions, sample inputs/outputs, and tie-breaking strings were not disclosed in the source report.",
              ],
            },
          },
        ],
      },
      {
        id: "g10-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Google SDE-3 Interview Coding Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/google-sde-3-interview-coding-experience",
          },
        ],
      },
    ],
  },

  // 13. Google Software Engineer (General) Interview Experience 1
  {
    ...LOGO_DEFAULTS,
    filename: "Google_Software_Engineer_Interview_Experience_1.pdf",
    logoSub: "SWE TRACK",
    headerShort: "SWE  EXP 1",
    pdfSubject: "Google Software Engineer Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Google Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Google Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  GOOGLE SOFTWARE ENGINEER",
    title: "Google Software Engineer Interview Experience 1",
    subtitle: "Mountain View  |  Summary of Interview Focus & Related DSA Problems  |  Not Selected",
    reportTypeBadge: "PUBLIC REPORT  |  SUMMARY  |  NOT SELECTED",
    coverStats: [
      { value: "SWE", label: "ROLE" },
      { value: "Mountain View", label: "LOCATION" },
      { value: "6 Topics", label: "RELATED DSA" },
      { value: "Not Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise summary of a publicly reported Google Mountain View interview. The candidate did not break the post down round by round and instead shared closely related DSA problems and overall interview scope. No missing round details have been invented. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "g13-ov", num: "01", label: "Reported Focus & Related DSA Problems", meta: "6 Problems", isActual: true },
      { id: "g13-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "g13-ov",
        num: "1",
        title: "Reported Focus & Related DSA Problems",
        subtitle: "Past work discussion + DSA problem-solving + Q&A about the team",
        isActual: true,
        badge: "REPORTED SCOPE",
        blocks: [
          {
            type: "bullets",
            items: [
              "Interview included discussion of past experience and previous work, DSA problem-solving with follow-ups, and time at the end to ask questions about the role and team.",
              "Core technical areas highlighted by the candidate: medium-hard graphs, trees, heaps, and strings.",
            ],
          },
          {
            type: "subheading",
            text: "Closely Related Practice Problems Named by the Candidate",
          },
          {
            type: "questions",
            isActual: false,
            items: [
              { num: "P1", text: "Construct a Binary Tree from Postorder and Inorder Traversal." },
              { num: "P2", text: "Split Array — Largest Sum." },
              { num: "P3", text: "Sort an Array of 0s, 1s, and 2s." },
              { num: "P4", text: "Maximum Depth of a Binary Tree." },
              { num: "P5", text: "Campus Bikes II." },
              { num: "P6", text: "Shortest Path in a Directed Acyclic Graph (DAG)." },
            ],
          },
        ],
      },
      {
        id: "g13-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            items: ["Final outcome: Did not receive an offer."],
          },
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Google Software Engineer Interview Experience (Mountain View) (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/google-software-engineer-interview-experience-mountain-view",
          },
        ],
      },
    ],
  },
];
