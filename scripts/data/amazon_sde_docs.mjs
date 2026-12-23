/**
 * Amazon SDE-1 Interview Experiences 1 to 4
 * Verified verbatim from GeeksforGeeks.
 * Strictly NO dates, months, or years anywhere outside verbatim source URLs.
 * Strictly QUESTIONS ONLY (zero answers, solutions, hints, or solution code).
 */

export const AMAZON_SDE_DOCS = [
  // 1. Amazon SDE-1 Interview Experience 1 (FREE)
  {
    filename: "Amazon_SDE_1_Interview_Experience_1.pdf",
    logoSub: "SDE-1 TRACK",
    headerPrefix: "AMAZON SDE-1",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "Amazon SDE-1 Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Amazon SDE-1 Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  AMAZON SDE-1",
    title: "Amazon SDE-1 Interview Experience 1",
    subtitle: "Off-Campus (1 Yr Exp)  |  3 Rounds (Tech 1, Tech 2, Bar Raiser)  |  Selected",
    reportTypeBadge: "VERIFIED GFG REPORT  |  3 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "1 Yr Exp", label: "SERVICE-BASED" },
      { value: "3", label: "INTERVIEW ROUNDS" },
      { value: "3 DSA + LP", label: "CODED & STAR" },
      { value: "Selected", label: "FINAL VERDICT" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (off-campus SDE-1 report; candidate had 1 year of experience in a service-based company; graduation year stripped). Direct recruiter call confirmed job ID and format prior to Round 1. Algorithm/data-structure hints from the candidate's write-up have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "as1-ov", num: "01", label: "Overview & 3-Round Pipeline", meta: "Selected", isActual: true },
      { id: "as1-br", num: "02", label: "Round 3: Bar Raiser (LP Themes)", meta: "5 to 6 Qs", isActual: true },
      { id: "as1-t1", num: "03", label: "Round 1 & Round 2: Technical", meta: "3 DSA + LP", isActual: true },
      { id: "as1-src", num: "04", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "as1-ov",
        num: "1",
        title: "Overview & 3-Round Pipeline",
        subtitle: "Direct recruiter outreach after prior online applications",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Timing / Format / Reported Focus"],
            widths: [26, 74],
            rows: [
              ["Recruiter Call", "Direct call confirming job ID and interview format before scheduling."],
              ["R1. Technical", "Collaborative coding doc; 1 story-style DSA + follow-up + LP Qs mid-round."],
              ["R2. Technical", "3 days later; skipped intros; 2 DSA problems + 2 LP Qs on current work."],
              ["R3. Bar Raiser", "Following week; 5 to 6 situational LP questions (real work experiences)."],
              ["Final Outcome", "HR call the following week confirming selection."],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 3-Round Amazon SDE-1 Off-Campus Flow",
              tag: "STAGE FLOW",
              height: 62,
              steps: [
                { title: "HR Call", sub: "Job ID Check" },
                { title: "R1. Tech", sub: "1 DSA + LP", accent: true },
                { title: "R2. Tech", sub: "2 DSA + 2 LP" },
                { title: "R3. Bar Raiser", sub: "5 to 6 LP Qs" },
                { title: "Offer", sub: "Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "as1-br",
        num: "2",
        title: "Round 3: Bar Raiser (5 to 6 LP Qs)",
        subtitle: "Reported behavioral themes without inventing verbatim prompts",
        isActual: true,
        badge: "BAR RAISER",
        blocks: [
          {
            type: "callout",
            accent: true,
            title: "REPORTED LEADERSHIP PRINCIPLE THEMES",
            text: "Casual chat on current role, followed by 5 to 6 situational LP-style questions drawn from real work experiences. Candidate noted preparing scenarios for ownership, dealing with conflicts, and delivering under pressure. Verbatim interviewer prompts were not disclosed and are not fabricated here.",
          },
          {
            type: "questions",
            items: [
              { num: "BR.1", subLabel: "Role Context", text: "Casual conversation about responsibilities and experience in the candidate's current service-based role." },
              { num: "BR.2", subLabel: "Theme", text: "Ownership scenarios (exact situational prompt undisclosed)." },
              { num: "BR.3", subLabel: "Theme", text: "Dealing with conflicts in a team setting (exact situational prompt undisclosed)." },
              { num: "BR.4", subLabel: "Theme", text: "Delivering under pressure and tight constraints (exact situational prompt undisclosed)." },
            ],
          },
        ],
      },
      {
        id: "as1-t1",
        num: "3",
        title: "Rounds 1 & 2: Technical Questions",
        subtitle: "Collaborative doc DSA prompts (algorithm hints stripped)",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (5)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R1.1", subLabel: "DSA (Story)", text: "Sliding Window Maximum framed in a story-style format (similar to competitive programming prompts), plus a simple follow-up question on the same problem." },
              { num: "R1.2", subLabel: "LP (Mid-Round)", text: "Behavioral questions tied to Amazon Leadership Principles asked mid-round during the technical interview (exact prompts undisclosed)." },
              { num: "R2.1", subLabel: "Arrays", text: "Given a sorted array where every element appears exactly twice except one, find the index of the single element." },
              { num: "R2.2", subLabel: "Graphs", text: "Course Schedule problem (determine valid completion ordering / feasibility given prerequisites; exact variant undisclosed)." },
              { num: "R2.3", subLabel: "LP (Current Work)", text: "Two Leadership Principles behavioral questions tied to work at the candidate's current company (exact prompts undisclosed)." },
            ],
          },
        ],
      },
      {
        id: "as1-src",
        num: "4",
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
              ["Role / Verdict", "SDE-1 (Off-Campus, 1 yr exp)  |  Selected"],
              ["Disclosed Scope", "3 rounds; algorithm tags stripped; LP prompts undisclosed"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-sde1-off-campus/"],
            ],
          },
        ],
      },
    ],
  },

  // 2. Amazon SDE-1 Interview Experience 2 (Pune Drive)
  {
    filename: "Amazon_SDE_1_Interview_Experience_2.pdf",
    logoSub: "SDE-1 TRACK",
    headerPrefix: "AMAZON SDE-1",
    headerShort: "EXPERIENCE 2",
    pdfSubject: "Amazon SDE-1 Interview Experience 2 - Questions Only",
    footerBottom: "BEENEXT  |  Amazon SDE-1 Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  AMAZON SDE-1",
    title: "Amazon SDE-1 Interview Experience 2",
    subtitle: "Pune Drive  |  5 Rounds (Paper, 3 F2F, Skype Mgr)  |  Selected (App Store)",
    reportTypeBadge: "VERIFIED GFG REPORT  |  5 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "~40", label: "R1 CANDIDATES" },
      { value: "5", label: "ROUNDS TOTAL" },
      { value: "8 + Design", label: "CODING & PUZZLE" },
      { value: "App Store", label: "BANGALORE OFFER" },
    ],
    noticeTitle: "SOURCE AMBIGUITY & VERIFICATION NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (Pune drive; 3 rounds same day + 2 rounds later). Selected 2 to 3 days post-managerial round for the App Store team, Bangalore. Note: Round 1 item 3 states 'Find next greater element in O(1) time complexity' verbatim — preserved and flagged as ambiguous (problem framing/data structure unspecified by author). Candidate's heap hint stripped. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "as2-ov", num: "01", label: "Overview & 5-Round Drive", meta: "Pune Drive", isActual: true },
      { id: "as2-r12", num: "02", label: "R1 Paper & R2 F2F Questions", meta: "5 Items", isActual: true },
      { id: "as2-r345", num: "03", label: "R3, R4 & R5 Managerial Rounds", meta: "5 Items", isActual: true },
      { id: "as2-src", num: "04", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "as2-ov",
        num: "1",
        title: "Overview & 5-Round Structure",
        subtitle: "3 same-day drive rounds followed by 2 scheduled rounds",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Disclosed Format"],
            widths: [26, 74],
            rows: [
              ["R1. Pen & Paper", "~40 candidates; 3 coding questions written on paper."],
              ["R2. F2F Tech", "1 puzzle + 1 rotated-array search problem."],
              ["R3. F2F Tech", "2 coding questions (string substring + matrix islands)."],
              ["R4. F2F Tech", "30 min project/hurdles/failures discussion + 1 k-array merge task."],
              ["R5. Skype Mgr", "~45 min behavioral deep dive + Factory design pattern."],
              ["Final Outcome", "HR call 2 to 3 days later: selected for App Store team, Bangalore."],
            ],
          },
        ],
      },
      {
        id: "as2-r12",
        num: "2",
        title: "Rounds 1 & 2: Paper & F2F",
        subtitle: "Verbatim problem statements (ambiguity preserved on Q3)",
        isActual: true,
        badge: "R1 + R2 (5)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R1.1", subLabel: "BST", text: "Create a binary search tree from a given sorted array." },
              { num: "R1.2", subLabel: "Matrix", text: "Find the row with the maximum number of 1s in a given matrix." },
              { num: "R1.3", subLabel: "Ambiguous*", text: "Find the next greater element in O(1) time complexity. (*Reported verbatim without specifying array preprocessing, query format, or constraint — preserved as written, not silently altered.)" },
              { num: "R2.1", subLabel: "Puzzle", text: "Triangle frog puzzle (exact wording undisclosed in source)." },
              { num: "R2.2", subLabel: "Array Search", text: "Sorted rotated array where every number appears in pairs except one — find the unpaired element in O(log n) time complexity." },
            ],
          },
        ],
      },
      {
        id: "as2-r345",
        num: "3",
        title: "Rounds 3, 4 & 5: Coding, Projects & Design",
        subtitle: "Candidate's data-structure hint stripped from R4.2",
        forceNewCol: true,
        isActual: true,
        badge: "R3 to R5 (5)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R3.1", subLabel: "Strings", text: "Given a string, find the longest substring consisting of non-repeating characters." },
              { num: "R3.2", subLabel: "Matrix", text: "Find the largest island of 1s in a given matrix." },
              { num: "R4.1", subLabel: "Projects", text: "30-minute general discussion on current project, technologies used, hurdles faced, and failures if any." },
              { num: "R4.2", subLabel: "Arrays", text: "Merge k sorted arrays." },
              { num: "R5.1", subLabel: "Behavioral", text: "~45 minutes on challenges faced, how you overcame them, failures faced so far, and improvements possible in your current project." },
              { num: "R5.2", subLabel: "Design Pattern", text: "Explain the Factory design pattern and its implementation (based on usage in candidate's project)." },
            ],
          },
        ],
      },
      {
        id: "as2-src",
        num: "4",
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
              ["Role / Team", "SDE-1  |  Selected (App Store team, Bangalore)"],
              ["Source Notes", "R1.3 O(1) NGE flagged verbatim; minor typo 'steam' normalized to 'team'"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/amazon-interview-sde-1-interview-experience/"],
            ],
          },
        ],
      },
    ],
  },

  // 3. Amazon SDE-1 Interview Experience 3 (Set 291 On-Campus)
  {
    filename: "Amazon_SDE_1_Interview_Experience_3.pdf",
    logoSub: "SDE-1 TRACK",
    headerPrefix: "AMAZON SDE-1",
    headerShort: "EXPERIENCE 3",
    pdfSubject: "Amazon SDE-1 Interview Experience 3 - Questions Only",
    footerBottom: "BEENEXT  |  Amazon SDE-1 Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  AMAZON SDE-1",
    title: "Amazon SDE-1 Interview Experience 3",
    subtitle: "On-Campus HackerRank (90m, 22 Qs)  |  4 F2F Rounds (incl. Bar Raiser)",
    reportTypeBadge: "VERIFIED GFG REPORT  |  OA + 4 F2F  |  OUTCOME UNDISCLOSED",
    coverStats: [
      { value: "90 min", label: "20 MCQ + 2 CODE" },
      { value: "4 F2F", label: "TECH + BAR RAISER" },
      { value: "9+ DSA", label: "EXACT CONSTRAINTS" },
      { value: "Undisclosed", label: "NO VERDICT" },
    ],
    noticeTitle: "SOURCE VERIFICATION & CONSTRAINTS NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (on-campus SDE-1 report). Final selection verdict was NOT explicitly disclosed — none is fabricated. Preserves exact interviewer constraints ('one O(log n) pass', 'no static counter or pointer', 'OS does not support XOR', 'classify 4 array types in O(1)') while stripping candidate's solution approaches. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "as3-oa", num: "01", label: "OA (90m, 22 Qs) & Exact Sample", meta: "HackerRank", isActual: true },
      { id: "as3-f12", num: "02", label: "F2F 1 & F2F 2 Technical", meta: "4 DSA Qs", isActual: true },
      { id: "as3-f34", num: "03", label: "F2F 3 & F2F 4 (Bar Raiser)", meta: "5 DSA Qs", isActual: true },
      { id: "as3-src", num: "04", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "as3-oa",
        num: "1",
        title: "Online Coding Round (HackerRank)",
        subtitle: "90 min, 22 Qs (20 MCQs + 2 coding); >= 2 solved advanced",
        isActual: true,
        badge: "OA (90 MIN)",
        blocks: [
          {
            type: "table",
            headers: ["Component", "Disclosed Format / Topic Scope"],
            widths: [28, 72],
            rows: [
              ["20 MCQs", "OS, Geometry, Basic Maths, C, Recursion, and related CS topics."],
              ["2 Coding Qs", "Solving at least both coding questions qualified candidates for interviews."],
              ["Internship Context", "Candidate discussed summer internship project (Microsoft IDC, Hyderabad) across F2F 1 to 3."],
            ],
          },
          {
            type: "codingSpec",
            spec: {
              title: "OA Q1: Reverse Words in a String (Exact Sample)",
              tag: "VERBATIM",
              statement: "Reverse the order of words in a given input string.",
              rules: [],
              constraints: [],
              samples: [
                {
                  label: "Sample 1",
                  input: '"i like this program very much"',
                  output: '"much very program this like i"',
                },
              ],
            },
          },
          {
            type: "questions",
            items: [
              { num: "OA.2", subLabel: "Subarray", text: "Find the largest length of a subarray with a given target sum." },
            ],
          },
        ],
      },
      {
        id: "as3-f12",
        num: "2",
        title: "F2F 1 & F2F 2: Technical Rounds",
        subtitle: "Production-level code, corner cases & TC/SC focus (hints stripped)",
        forceNewCol: true,
        isActual: true,
        badge: "F2F 1 + 2 (4)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "F1.0", subLabel: "Internship", text: "Summer internship project at Microsoft IDC, Hyderabad: technologies used and rationale behind choices." },
              { num: "F1.1", subLabel: "Search", text: "Search for a target element in a sorted and pivoted array. Follow-up: perform the search in a SINGLE O(log n) pass (not two separate passes) and write production-level code handling all corner cases + TC/SC." },
              { num: "F1.2", subLabel: "BST", text: "A BST stores marks of students in a class. Reduce k marks from every even-ranked student's score (even if the tree ceases to be a BST afterward). Constraint: use NEITHER a static counter variable NOR a pointer passed into recursive calls + TC/SC." },
              { num: "F2.1", subLabel: "Window", text: "Given a k-sized window sliding across an array, find the maximum element in each window. Code handling all corner cases + TC/SC." },
              { num: "F2.2", subLabel: "Design", text: "Implement a queue using stacks supporting Enqueue, Dequeue, IsEmpty, and Size. Follow-up: when implementing a normal queue, do you prefer arrays or linked lists? Analyze TC/SC for both." },
            ],
          },
        ],
      },
      {
        id: "as3-f34",
        num: "3",
        title: "F2F 3 & F2F 4 (Bar Raiser)",
        subtitle: "Exact OS constraint & 4-type array classification",
        forceNewPage: true,
        isActual: true,
        badge: "F2F 3 + 4 (5)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "F3.0", subLabel: "Basics", text: "Brief summer internship overview + pros and cons of arrays versus linked lists." },
              { num: "F3.1", subLabel: "Constraint*", text: "Given an array where elements appear an even number of times except one element appearing an odd number of times, find that element. (*Source wrote 'all even elements' — likely meaning all elements.) Constraint: 'the OS does not support XOR'. Optimize space as far as possible and report TC/SC." },
              { num: "F3.2", subLabel: "Array Types", text: "Given 4 array types: (a) Increasing (1,2,3,4), (b) Decreasing (4,3,2,1), (c) Increasing-decreasing (1,2,3,4,7,6,5), (d) Decreasing-increasing (7,6,5,1,2,3,4). Classify the array type in O(1) time and then find its maximum element (handle corner cases in code)." },
              { num: "F4.1", subLabel: "Circular Q", text: "Favorite subject: Data Structures. Write a Circular Queue class using an array with Enqueue and Dequeue member functions." },
              { num: "F4.2", subLabel: "Matrix", text: "Binary matrix (0 = water, 1 = land; 4-directional movement up/down/left/right). Given source and destination: (i) check reachability, (ii) find the path followed, (iii) find the shortest path possible. (Code not required.)" },
              { num: "F4.3", subLabel: "Scheduling", text: "Given project build operations, each with a duration and dependencies on earlier operations, find the minimum number of days needed to finish all operations." },
            ],
          },
        ],
      },
      {
        id: "as3-src",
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
              ["Role / Verdict", "SDE-1 (On-Campus)  |  Final outcome not disclosed"],
              ["Stripped Hints", "Removed modified-inorder, HashMap/O(k), binary-search & deque spoilers"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-set-291-on-campus-for-sde1/"],
            ],
          },
        ],
      },
    ],
  },

  // 4. Amazon SDE-1 Interview Experience 4 (Off-Campus FTE Pipeline)
  {
    filename: "Amazon_SDE_1_Interview_Experience_4.pdf",
    logoSub: "SDE-1 TRACK",
    headerPrefix: "AMAZON SDE-1",
    headerShort: "EXPERIENCE 4",
    pdfSubject: "Amazon SDE-1 Interview Experience 4 - Questions Only",
    footerBottom: "BEENEXT  |  Amazon SDE-1 Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  AMAZON SDE-1",
    title: "Amazon SDE-1 Interview Experience 4",
    subtitle: "Off-Campus (Intern App -> FTE Track)  |  5-Section OA + 3 Tech Rounds  |  Selected",
    reportTypeBadge: "VERIFIED GFG REPORT  |  OA + 3 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "5 Secs", label: "ONLINE TEST" },
      { value: "3", label: "INTERVIEW ROUNDS" },
      { value: "6 DSA", label: "ACTUAL PROMPTS" },
      { value: "Selected", label: "FINAL VERDICT" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (off-campus: initially applied for a 6-month internship, converted to FTE consideration after OA; all month names stripped). Two greedy OA coding statements were unremembered — not invented. Candidate's OS/concurrency answer for R2.1 stripped. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "as4-ov", num: "01", label: "Overview & OA Limitation", meta: "FTE Track", isActual: true },
      { id: "as4-qs", num: "02", label: "Rounds 1 to 3: 6 DSA Prompts", meta: "Tree / Array", isActual: true },
      { id: "as4-src", num: "03", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "as4-ov",
        num: "1",
        title: "Overview & 5-Section OA",
        subtitle: "Applied for 6-month intern, evaluated for full-time SDE-1",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Stage", "Disclosed Format / Notes"],
            widths: [26, 74],
            rows: [
              ["Online Test", "Typical 5-section Amazon OA. 2 coding problems: 1 easy + 1 medium (greedy category; exact statements unremembered)."],
              ["Round 1", "2 binary-tree coding questions (path + turn count)."],
              ["Round 2", "2 coding questions + streaming follow-up + behavioral questions."],
              ["Round 3", "Projects discussion + 2 classic DSA questions."],
              ["Final Outcome", "Selected for Amazon SDE-1."],
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "UNDISCLOSED OA STATEMENTS",
            text: "Exact wording of the two greedy OA coding problems was not recalled in the source article and is intentionally not fabricated here.",
          },
        ],
      },
      {
        id: "as4-qs",
        num: "2",
        title: "Rounds 1 to 3: Reported Questions",
        subtitle: "All 6 interview coding questions + follow-up constraints",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (6)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R1.1", subLabel: "Binary Tree", text: "Find the path between two given nodes in a binary tree." },
              { num: "R1.2", subLabel: "Binary Tree", text: "Count the number of turns (direction changes) required along that path from one node to the other." },
              { num: "R2.1", subLabel: "Streaming*", text: "Minimum k elements of an array (variant). Follow-up: if a large chunk of data is being passed continuously and you must print the min elements concurrently, how would you handle it (thinking outside standard DSA)? Also included behavioral questions." },
              { num: "R2.2", subLabel: "Intervals", text: "Minimum platforms required for a railway station given arrival and departure times. Follow-up: provide a space-optimized approach even if time complexity is compromised." },
              { num: "R3.1", subLabel: "Queue/Stack", text: "Implement a queue using stacks (expected amortized discussion)." },
              { num: "R3.2", subLabel: "Search", text: "Search for a target element in a sorted and pivoted array (plus discussion on projects)." },
            ],
          },
        ],
      },
      {
        id: "as4-src",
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
              ["Role / Verdict", "SDE-1 (Off-Campus FTE pipeline)  |  Selected"],
              ["Stripped Hints", "Removed candidate's concurrency-primitive answer on R2.1"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-sde-1-off-campus-12/"],
            ],
          },
        ],
      },
    ],
  },
];
