/**
 * Juspay SDE / SDE Intern Interview Experiences 1–4
 * Strictly QUESTIONS ONLY — zero answers, solutions, hints, approaches, or code implementations.
 */

export const SDE_DOCS_1_TO_4 = [
  // =========================================================================
  // PDF 1: SDE Intern, On-Campus (March 2026)
  // =========================================================================
  {
    filename: "Juspay_SDE_Interview_Experience_1.pdf",
    logoSub: "SDE TRACK",
    headerPrefix: "JUSPAY SDE",
    headerShort: "EXPERIENCE 1 (MARCH 2026)",
    pdfSubject: "Juspay SDE Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Juspay SDE Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  JUSPAY SDE",
    title: "Juspay SDE Interview Experience 1",
    subtitle: "SDE Intern / SDE-I | On-Campus (March 2026)",
    reportTypeBadge: "INDEXED REPORT  |  5 STAGES  |  OUTCOME NOT DISCLOSED",
    coverStats: [
      { value: "5", label: "STAGES REPORTED" },
      { value: "1h+1.5h", label: "OA MCQ + DSA" },
      { value: "3h+8h", label: "PART A + PART B" },
      { value: "22", label: "QUESTION ITEMS" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Based on public search-indexed excerpts from Pratik Kumar's 2026 Juspay SDE-I Backend report on Medium (direct fetch returned HTTP 403). Hiring mode confirmation (titled March 2026 on-campus intern track) and final offer outcome were not disclosed in the indexed snippet. Exact OA coding statements were undisclosed; reconstructed/practice specs are explicitly labeled. Strictly QUESTIONS ONLY — no answers, hints, or solutions.",
    footerLeft: "BEENEXT  |  Juspay SDE Interview Experience 1  |  Questions Only",
    tocEntries: [
      { id: "s1-ov", num: "01", label: "Candidate Overview & Timeline", meta: "Indexed", isActual: true },
      { id: "s1-oa", num: "02", label: "OA MCQs & 3-Question Coding Round", meta: "Reported", isActual: true },
      { id: "s1-pa", num: "03", label: "Hackathon Part A: Tree of Space", meta: "Spec", isActual: true },
      { id: "s1-el", num: "04", label: "Elimination: Open the Lock", meta: "Reported", isActual: true },
      { id: "s1-pb", num: "05", label: "Hackathon Part B: Granular Locking", meta: "8h Spec", isActual: true },
      { id: "s1-pr", num: "06", label: "Practice: OS, Locks & Resume", meta: "14 Qs" },
      { id: "s1-src", num: "07", label: "Topic Checklist & Source Links", meta: "Refs" },
    ],
    sections: [
      {
        id: "s1-ov",
        num: "1",
        title: "Candidate Experience Overview & Round Flow",
        subtitle: "Publicly indexed details from Pratik Kumar's 2026 Juspay report (Medium)",
        isActual: true,
        badge: "REPORTED FLOW",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Verified / Disclosed Detail"],
            widths: [34, 66],
            rows: [
              ["Role / Track", "Juspay SDE Intern / SDE-I Backend (2026 Cycle)"],
              ["Application Mode", "March 2026 track (exact college/mode not in snippet)"],
              ["Round Structure", "5 stages: MCQ OA -> Coding OA -> Part A -> Elim -> Part B"],
              ["Total Time Reported", "1h MCQ + 1.5h Coding + 3h Part A + 1h Elim + 11AM-7PM Part B"],
              ["Key OA Constraint", "Strict linear navigation: cannot return to prior question"],
              ["Part B Constraint", "From scratch; NO external libraries permitted"],
              ["Final Result", "Not disclosed in publicly indexed excerpt"],
              ["Source Status", "Medium HTTP 403 on direct fetch; indexed excerpts only"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 5-Stage Evaluation Pipeline",
              tag: "STAGE FLOW",
              height: 88,
              caption: "Durations reflect publicly indexed values from the candidate write-up.",
              steps: [
                { title: "1. MCQ OA", sub: "16 Qs / 1 hr", accent: true },
                { title: "2. Coding OA", sub: "3 Qs / 1.5 hr" },
                { title: "3. Part A Hack", sub: "3 hr / Tree" , accent: true },
                { title: "4. Elim Intv", sub: "1 hr / Live" },
                { title: "5. Part B", sub: "11AM-7PM", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "s1-oa",
        num: "2",
        title: "Round 1 & Round 2: OA MCQs & Coding Round",
        subtitle: "Reported format, constraints, and undisclosed-statement notes",
        isActual: true,
        badge: "ROUNDS 1-2",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Format & Topics Reported", "Cutoff / Rule"],
            widths: [20, 56, 24],
            rows: [
              ["Round 1: MCQ", "16 MCQs in 1 hour: Operating Systems, Computer Networks, Mathematics, and Physics.", "Timed screening"],
              ["Round 2: Q1 (Easy)", "Sliding Window problem. Exact statement NOT disclosed in indexed excerpt.", "No back-navigation"],
              ["Round 2: Q2 (Med)", "Medium DSA problem. Exact topic & statement NOT disclosed in excerpt.", "No back-navigation"],
              ["Round 2: Q3 (Hard)", "Fenwick Tree / range-query style problem. Exact statement NOT disclosed.", "Solve >= 2 of 3"],
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "UNDISCLOSED STATEMENT NOTICE",
            text: "The candidate did not expose verbatim text for the 16 MCQ items or the 3 Round 2 coding problems in the indexed excerpt. Do NOT treat any practice prompt in Section 6 as verbatim OA questions.",
          },
        ],
      },
      {
        id: "s1-pa",
        num: "3",
        title: "Round 3: Hackathon Part A – Tree of Space (3 Hours)",
        subtitle: "Reported signature problem; reconstructed full specification (zero hints)",
        forceNewPage: true,
        isActual: true,
        badge: "PART A SPEC",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "R1 [Reconstructed Standard Spec]. Tree of Space (Locking M-ary Tree)",
              tag: "HACKATHON 3H",
              statement:
                "You are given a balanced M-ary tree of N uniquely named nodes (level-order input) and Q sequential queries. Implement Lock(name, uid), Unlock(name, uid), and UpgradeLock(name, uid) returning true or false for each query.",
              rules: [
                "Lock(X, uid): succeeds iff X is unlocked, NO ancestor of X is locked, and NO descendant of X is locked.",
                "Unlock(X, uid): succeeds iff X is currently locked by the exact same uid.",
                "UpgradeLock(X, uid): succeeds iff X is unlocked, has no locked ancestor, has >= 1 locked descendant, and ALL locked descendants belong to uid. Releases all locked descendants and locks X by uid.",
                "Input format: N, M, Q; followed by N unique node names; followed by Q lines '<op> <nodeName> <uid>' where op in {1=Lock, 2=Unlock, 3=Upgrade}. Output: Q booleans.",
              ],
              constraints: [
                "1 <= N <= 5 * 10^5, 1 <= M <= N, 1 <= Q <= 5 * 10^5",
                "Optimization requirement: handle high Q without timing out on full-subtree scans.",
              ],
              samples: [
                {
                  label: "Sample 1 (Illustrative)",
                  input: "N=7, M=2, nodes=[World,Asia,Africa,China,India,SouthAfrica,Egypt], Q=[1 China 9, 1 India 9, 3 Asia 9, 2 India 9, 2 Asia 9]",
                  output: "[true, true, true, false, true]",
                },
              ],
            },
          },
          {
            type: "diagram",
            spec: {
              kind: "nary-tree",
              title: "M-ary Hierarchy Terminology (No Locking Algorithm Shown)",
              tag: "CONTEXT ONLY",
              height: 108,
              caption: "Illustrates parent/ancestor/descendant terminology referenced in Hackathon Part A.",
            },
          },
        ],
      },
      {
        id: "s1-el",
        num: "4",
        title: "Round 4: Technical Elimination Interview (1 Hour)",
        subtitle: "Reported problem: Open the Lock (LeetCode 752) + complexity & pseudocode",
        isActual: true,
        badge: "REPORTED Q",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "R2. Open the Lock (LeetCode 752 — Reported Live Question)",
              tag: "1 HR ELIM",
              statement:
                "You have a lock with 4 circular wheels, each displaying digits '0' through '9'. Rotating a wheel one slot wraps '9' to '0' and '0' to '9'. The lock starts at '0000'. Given an array deadends[] of blocked codes and a target string, return the minimum number of single-wheel turns needed to reach target without ever landing on a deadend, or -1 if impossible.",
              rules: [
                "One move turns exactly one wheel by +1 or -1 slot.",
                "If '0000' is in deadends[], the lock cannot start and must return -1.",
                "Reported interviewer requirements: present brute-force idea, optimize, analyze time/space complexity, and write clean pseudocode/code.",
              ],
              constraints: [
                "1 <= deadends.length <= 500",
                "deadends[i].length == 4, target.length == 4 (digits '0'-'9')",
              ],
              samples: [
                {
                  label: "Sample 1",
                  input: "deadends=[\"0201\",\"0101\",\"0102\",\"1212\",\"2002\"], target=\"0202\"",
                  output: "6",
                },
                {
                  label: "Sample 2",
                  input: "deadends=[\"8888\"], target=\"0009\"",
                  output: "1",
                },
              ],
            },
          },
        ],
      },
      {
        id: "s1-pb",
        num: "5",
        title: "Round 5: Hackathon Part B – Granular Path Locking (Full Day)",
        subtitle: "Reported 11 AM – 7 PM mentor-evaluated concurrency engineering round",
        forceNewPage: true,
        isActual: true,
        badge: "PART B 11AM-7PM",
        blocks: [
          {
            type: "callout",
            accent: true,
            title: "REPORTED PART B CONCURRENCY REQUIREMENT",
            text: "Extend the Part A Tree of Space lock functions to support concurrent multi-threaded execution using granular path locking — built completely FROM SCRATCH with NO external libraries. Design must remain extensible for concurrent Unlock and UpgradeLock operations.",
          },
          {
            type: "questions",
            items: [
              { num: "R3", subLabel: "Thread Safety", text: "How do you modify your Part A lock() implementation so concurrent calls on overlapping ancestor-descendant paths never violate exclusivity?" },
              { num: "R4", subLabel: "Granularity", text: "Compare a single global tree lock against fine-grained per-node or path-level locking when threads target disjoint subtrees." },
              { num: "R5", subLabel: "Extensibility", text: "What structural changes are required today so future concurrent unlock() and upgradeLock() operations remain atomic and deadlock-free?" },
              { num: "R6", subLabel: "Deadlocks", text: "Which thread interleavings in your locking order can trigger circular waits, and how do you guarantee progress?" },
              { num: "R7", subLabel: "No External Libs", text: "If high-level concurrent collections and external synchronization frameworks are disallowed, what low-level primitives do you rely on and why?" },
              { num: "R8", subLabel: "Resume Closing", text: "Walk through the architecture, edge cases, and scaling limitations of the main project listed on your resume." },
            ],
          },
        ],
      },
      {
        id: "s1-pr",
        num: "6",
        title: "Additional Practice: Sliding Window, Fenwick, OS & Locks",
        subtitle: "SEPARATELY LABELED practice prompts aligned to March 2026 round topics (no answers)",
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "OS / Locks", text: "Compare mutexes, semaphores, condition variables, and read-write locks in behavior under heavy read vs. write contention." },
              { num: "P2", subLabel: "OS / Deadlocks", text: "State the four necessary conditions for deadlock and explain deadlock prevention vs. avoidance vs. detection vs. recovery." },
              { num: "P3", subLabel: "OS / Threads", text: "How does thread scheduling differ from process scheduling, and what memory regions are shared vs. private per thread?" },
              { num: "P4", subLabel: "OS / Visibility", text: "Why can cached registers or out-of-order CPU execution break unsynchronized reads of a shared boolean lock flag?" },
              { num: "P5", subLabel: "Networking", text: "Trace how TCP ensures reliable ordered delivery when intermediate routers drop or reorder packets." },
              { num: "P6", subLabel: "Sliding Window", text: "Given an integer array and limit K, explain how you define the window invariant when negative values are present vs. strictly non-negative." },
              { num: "P7", subLabel: "Fenwick / Range", text: "Compare prefix sums, Fenwick Trees, and Segment Trees for point-update range-sum vs. range-minimum queries." },
              { num: "P8", subLabel: "Concurrency", text: "What is false sharing across CPU cache lines, and why can two threads updating adjacent array elements slow down?" },
              { num: "P9", subLabel: "Testing", text: "How would you design a stress test to expose rare race conditions that happen only 1 in 10,000 concurrent runs?" },
              { num: "P10", subLabel: "Follow-up", text: "What rollback guarantees must hold if an operation modifies three ancestor counters before failing on the fourth?" },
              { num: "P11", subLabel: "Math / Physics", text: "If two fair dice are rolled, what is the probability their sum is prime? (Representative rapid MCQ style.)" },
              { num: "P12", subLabel: "Math / Physics", text: "A body of mass m slides down a frictionless incline of height h; how does final speed depend on incline angle?" },
              { num: "P13", subLabel: "Resume", text: "Which technical decision in your flagship project would you redesign first if traffic multiplied by 100x?" },
              { num: "P14", subLabel: "HR / Fit", text: "How do you maintain composure and clarity during an 8-hour debugging/evaluation session with continuous mentor review?" },
            ],
          },
        ],
      },
      {
        id: "s1-src",
        num: "7",
        title: "Preparation Checklist & Original Source Links",
        subtitle: "Verified attribution and transparent retrieval status",
        badge: "WRAP-UP",
        blocks: [
          {
            type: "subheading",
            text: "Priority Focus Areas (March 2026 Track)",
          },
          {
            type: "bullets",
            accent: true,
            items: [
              "Timed OA discipline: linear no-backtrack navigation across Sliding Window, Medium DSA, and Fenwick/range problems.",
              "Tree of Space mastery: clean M-ary tree representation and avoiding O(N) scans per query.",
              "Live elimination rigor: articulate brute force -> optimization -> complexity -> clean pseudocode clearly.",
              "Part B endurance: granular path locking, deadlock reasoning, atomicity, and building without external libraries.",
            ],
          },
          {
            type: "subheading",
            text: "Original Source Links",
          },
          {
            type: "bullets",
            items: [
              "Primary Report (Indexed excerpts; Medium HTTP 403 on direct fetch): https://medium.com/@pratikkumar2210/juspay-interview-experience-sde-i-2026-aa0df2a7d022",
              "LeetCode Reference for Reported Live Question (Open the Lock): https://leetcode.com/problems/open-the-lock/",
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // PDF 2: SDE Intern, Off-Campus (February 2026) — FULL GFG VERIFIED
  // =========================================================================
  {
    filename: "Juspay_SDE_Interview_Experience_2.pdf",
    logoSub: "SDE TRACK",
    headerPrefix: "JUSPAY SDE",
    headerShort: "EXPERIENCE 2 (OFF-CAMPUS FEB 2026)",
    pdfSubject: "Juspay SDE Interview Experience 2 - Questions Only",
    footerBottom: "BEENEXT  |  Juspay SDE Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  JUSPAY SDE",
    title: "Juspay SDE Interview Experience 2",
    subtitle: "SDE 6M Intern | Off-Campus (February 2026)",
    reportTypeBadge: "FULL GFG ARTICLE VERIFIED  |  7 STAGES  |  REJECTED",
    coverStats: [
      { value: "7", label: "STAGES REPORTED" },
      { value: "Feb 2026", label: "PUBLISHED DATE" },
      { value: "2h", label: "SYSTEMS + HR" },
      { value: "REJECT", label: "FINAL OUTCOME" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Full article verified from GeeksforGeeks (published Feb 10, 2026). Candidate applied via cold email to HRs (lower Tier-1 core branch) and reached the final round before rejection. All candidate solution hints (e.g., specific synchronization primitive or OOP pattern answers) have been strictly stripped. Strictly QUESTIONS ONLY — no answers, hints, or solutions.",
    footerLeft: "BEENEXT  |  Juspay SDE Interview Experience 2  |  Questions Only",
    tocEntries: [
      { id: "s2-ov", num: "01", label: "Overview, Cold Mail & 7-Stage Flow", meta: "Verified", isActual: true },
      { id: "s2-oa", num: "02", label: "Aptitude (16 MCQ) & Coding OA (1.5h)", meta: "Verified", isActual: true },
      { id: "s2-el", num: "03", label: "Elimination: Basic Calculator & OOP", meta: "LC 224", isActual: true },
      { id: "s2-pb", num: "04", label: "Hackathon Part B (6-7h Concurrency)", meta: "Verified", isActual: true },
      { id: "s2-sd", num: "05", label: "Systems: Conference Room Booking", meta: "LLD/HLD", isActual: true },
      { id: "s2-pr", num: "06", label: "Practice: COA, OS, OOP & SD", meta: "12 Qs" },
    ],
    sections: [
      {
        id: "s2-ov",
        num: "1",
        title: "Candidate Experience Overview & 7-Stage Flow",
        subtitle: "Verified full GeeksforGeeks report (published 10 February 2026)",
        isActual: true,
        badge: "VERIFIED REPORT",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Verified Detail"],
            widths: [34, 66],
            rows: [
              ["Role / Track", "Juspay SDE 6-Month Intern"],
              ["Hiring Mode", "Off-Campus via cold email directly to HRs"],
              ["Candidate Background", "Lower Tier-1 college, core engineering department"],
              ["Published Date", "10 February 2026 (GeeksforGeeks)"],
              ["Selection Pipeline", "Screening -> Aptitude -> Coding -> Part A -> Elim -> Part B -> Systems+HR"],
              ["Durations Reported", "1h MCQ | 1.5h OA | 3h Part A | 1.5h Elim | 6-7h Part B | 2h Systems"],
              ["Final Outcome", "Rejected via email a few days after final Systems + HR round"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Off-Campus 7-Stage Journey (Cold Mail -> Final Systems Round)",
              tag: "VERIFIED",
              height: 88,
              caption: "Candidate received positive feedback in Part A, Elimination, and Part B before final rejection.",
              steps: [
                { title: "Cold Mail", sub: "Screening" },
                { title: "16 MCQs", sub: "1 hr", accent: true },
                { title: "3 DSA Qs", sub: "1.5 hr" },
                { title: "Part A", sub: "3 hr Tree", accent: true },
                { title: "Elim+PartB", sub: "1.5h + 6-7h" },
                { title: "Sys + HR", sub: "2 hr", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "s2-oa",
        num: "2",
        title: "Rounds 1–3: Screening, Aptitude, Coding OA & Part A",
        subtitle: "Verified round formats and constraints (exact OA prompts not disclosed)",
        isActual: true,
        badge: "ROUNDS 1-4",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Duration / Structure", "Key Reported Requirements"],
            widths: [22, 26, 52],
            rows: [
              ["Screening", "Cold email to HRs", "Direct outreach granted entry into the assessment pipeline."],
              ["Aptitude Test", "1 hr / 16 MCQs", "CS & system fundamentals plus Class 12 Maths and Physics."],
              ["Coding OA", "1.5 hr / 3 Qs", "Q1 hardest (Graph or Tree); Q2-Q3 easier. NO skip-and-return allowed. >= 2 full passes required (candidate passed 2 full + partial Q1)."],
              ["Hackathon Part A", "3 hr (fixed prompt)", "Tree of Space (M-ary locking tree). Candidate passed all test cases."],
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "ANSWER-FREE NOTE",
            text: "Exact text of the 16 MCQs and the 3 Coding OA questions was not disclosed by the candidate. See PDF 1 (Section 3) or PDF 3 (Section 3) for the standard Tree of Space problem specification so it is not needlessly duplicated here.",
          },
          {
            type: "subheading",
            text: "Original Source Links",
          },
          {
            type: "bullets",
            items: [
              "GeeksforGeeks (Full article verified, published Feb 10, 2026): https://www.geeksforgeeks.org/interview-experiences/juspay-interview-experience-for-sde-6m-intern/",
              "LeetCode Reference (Reported live coding problem 224): https://leetcode.com/problems/basic-calculator/",
            ],
          },
          {
            type: "callout",
            title: "KEY INTERVIEW TAKEAWAY (FACTUAL)",
            text: "Even after clearing Part A, Elimination, and Part B with positive feedback, weak depth on internal workings of resume ML projects plus COA/OS fundamentals ended the loop at Round 7.",
          },
        ],
      },
      {
        id: "s2-el",
        num: "3",
        title: "Round 5: Elimination Interview (1 hr 30 min)",
        subtitle: "ML Project (30–45 min) + Basic Calculator (LC 224) + OOP Class Conversion",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL REPORTED",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "R1. Basic Calculator (LeetCode 224 — Verified Reported Live Question)",
              tag: "LC 224",
              statement:
                "Given a string s representing a valid mathematical expression, evaluate it and return the integer result. The expression string may contain non-negative integers, '+', '-', opening '(', closing ')', and space characters.",
              rules: [
                "You may NOT use any built-in expression evaluator such as eval().",
                "Handle unary minus (e.g., '- (3 + (4 + 5))'), multi-digit integers, arbitrary whitespace, and arbitrarily nested parentheses.",
                "Every valid expression fits within a signed 32-bit integer.",
              ],
              constraints: [
                "1 <= s.length <= 3 * 10^5",
                "s consists of digits, '+', '-', '(', ')', and ' '",
                "'+' is not used as a unary operator; '-' may be unary",
              ],
              samples: [
                {
                  label: "Sample 1",
                  input: "s = \"(1+(4+5+2)-3)+(6+8)\"",
                  output: "23",
                },
                {
                  label: "Sample 2",
                  input: "s = \" 2-1 + 2 \"",
                  output: "3",
                },
              ],
            },
          },
          {
            type: "questions",
            items: [
              { num: "R2", subLabel: "Project Deep Dive (30-45 min)", text: "Explain the end-to-end conceptual architecture, modeling assumptions, and every component listed inside your resume ML project." },
              { num: "R3", subLabel: "OOP Scenario (Open-Ended)", text: "In an object-oriented design, how can you cleanly convert or adapt one class into another class without breaking existing callers?" },
            ],
          },
        ],
      },
      {
        id: "s2-pb",
        num: "4",
        title: "Round 6: Hackathon Part B (6–7 Hours, Slack + Google Meet)",
        subtitle: "3-hour optimization interview (+ 1h break) followed by Slack concurrency grilling",
        isActual: true,
        badge: "ACTUAL REPORTED",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R4", subLabel: "Part A Walkthrough", text: "Walk through how you solved Tree of Space in Part A and state the exact time complexity of every section and helper function." },
              { num: "R5", subLabel: "Optimization", text: "Identify the bottlenecks in your Part A submission and optimize its time complexity under large query volumes." },
              { num: "R6", subLabel: "Multithreading", text: "Consider a multithreaded environment where multiple threads operate concurrently on different sections of the tree. Which race conditions can arise?" },
              { num: "R7", subLabel: "Primitives-Only Rule", text: "Make your implementation thread-safe using ONLY low-level synchronization primitives (no high-level concurrent wrappers)." },
              { num: "R8", subLabel: "Dynamic Adaptation", text: "Given live edge-case scenarios posed over Slack chat, adjust your locking code and defend correctness for each scenario." },
            ],
          },
          {
            type: "callout",
            title: "NOTE ON CANDIDATE SOLUTION STRIPPING",
            text: "The candidate's original GFG post named a specific synchronization primitive used as an answer; that hint has been intentionally omitted here to comply with the questions-only rule.",
          },
        ],
      },
      {
        id: "s2-sd",
        num: "5",
        title: "Round 7: Systems + HR (2 Hours) — Conference Room Booking",
        subtitle: "Reported System Design question (expanded into complete prompt — zero solutions)",
        forceNewPage: true,
        isActual: true,
        badge: "SYSTEM DESIGN",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "R9. Conference Room Booking System (Reported System Design Scenario)",
              tag: "SYSTEM DESIGN",
              statement:
                "Design a scalable Conference Room Booking System that allows employees across multiple buildings and floors to discover, reserve, cancel, and list conference rooms without double-booking conflicts. (Note: discussion ended early in the interview due to time limits.)",
              rules: [
                "Functional: Manage buildings, floors, and rooms (ID, capacity, amenities). Search available rooms by time slot, capacity, and floor/building. Book a slot, cancel a booking, and list active bookings.",
                "Conflict Policy: Reject overlapping reservations for the same room. Define boundary semantics (e.g., [10:00, 11:00) and [11:00, 12:00) adjacent slots).",
                "Concurrency Requirement: Handle simultaneous booking requests from multiple users for the exact same room and time slot with zero double bookings.",
                "Scale & Reliability Questions: Consider peak 9-10 AM booking spikes, cancellations/no-shows, audit history, recurring meetings, and multi-region office support.",
              ],
              constraints: [
                "Deliverables to reason through (questions only): API/CLI contracts, data model, overlap checking, locking/isolation, failure recovery, and scaling bottlenecks.",
              ],
              samples: [
                {
                  label: "Sample Scenario Check",
                  input: "Book(B1,F2,R3, 10:00-11:00, u1) -> Book(B1,F2,R3, 10:30-11:30, u2) -> Book(B1,F2,R3, 11:00-12:00, u2)",
                  output: "ACCEPT, REJECT (overlap), ACCEPT (adjacent boundary)",
                },
              ],
            },
          },
          {
            type: "questions",
            items: [
              { num: "R10", subLabel: "ML Internals (1-1.5h mixed)", text: "Explain the mathematical and internal working details of the models/algorithms referenced inside your ML project." },
              { num: "R11", subLabel: "COA + OS Deep Dive", text: "Answer progressive in-depth follow-up questions spanning Computer Organization & Architecture (COA) and Operating Systems." },
              { num: "R12", subLabel: "HR / AI Question", text: "How do you use AI tools in your day-to-day learning, coding, and engineering activities?" },
            ],
          },
        ],
      },
      {
        id: "s2-pr",
        num: "6",
        title: "Additional Practice: COA, OS, OOP & System Design Follow-ups",
        subtitle: "SEPARATELY LABELED practice questions (zero answers or hints)",
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "COA", text: "Explain CPU instruction pipelining, structural/data/control hazards, and branch prediction overhead." },
              { num: "P2", subLabel: "COA", text: "Compare L1/L2/L3 caches, cache-line eviction, temporal vs. spatial locality, and write-through vs. write-back policies." },
              { num: "P3", subLabel: "COA", text: "How do cache coherence protocols maintain a consistent view of shared variables across multiple CPU cores?" },
              { num: "P4", subLabel: "COA / OS", text: "Trace a memory load from virtual address to TLB lookup, page table walk, physical frame, and CPU cache." },
              { num: "P5", subLabel: "OS", text: "How does kernel memory allocation differ from user-space malloc(), and what triggers fragmentation?" },
              { num: "P6", subLabel: "OOP", text: "Compare inheritance, composition, interfaces, abstract classes, and adapter/converter responsibilities." },
              { num: "P7", subLabel: "Booking SD", text: "How would your conference room booking API behave if a payment/badge service times out after marking the room reserved?" },
              { num: "P8", subLabel: "Booking SD", text: "How do you support timezone conversions cleanly when teams book rooms across Bengaluru, London, and New York?" },
              { num: "P9", subLabel: "Booking SD", text: "What trade-offs separate in-memory per-room locking from database-level isolation constraints under 10,000 req/sec?" },
              { num: "P10", subLabel: "Booking SD", text: "How would you design auto-release for ghost bookings if nobody badges into the room within 15 minutes?" },
              { num: "P11", subLabel: "ML Depth", text: "When an interviewer challenges an assumption inside a library model you imported, how do you verify gradients, bias/variance, or data leakage?" },
              { num: "P12", subLabel: "Expression Parse", text: "What new parsing requirements emerge if Basic Calculator adds '*', '/', exponentiation, or right-associative operators?" },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // PDF 3: SDE Intern, On-Campus (February 2026) — FULL GFG VERIFIED
  // =========================================================================
  {
    filename: "Juspay_SDE_Interview_Experience_3.pdf",
    logoSub: "SDE TRACK",
    headerPrefix: "JUSPAY SDE",
    headerShort: "EXPERIENCE 3 (ON-CAMPUS FEB 2026)",
    pdfSubject: "Juspay SDE Interview Experience 3 - Questions Only",
    footerBottom: "BEENEXT  |  Juspay SDE Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  JUSPAY SDE",
    title: "Juspay SDE Interview Experience 3",
    subtitle: "SDE Intern | On-Campus (February 2026)",
    reportTypeBadge: "FULL GFG ARTICLE VERIFIED  |  4 ROUNDS  |  OUTCOME NOT STATED",
    coverStats: [
      { value: "4", label: "ROUNDS REPORTED" },
      { value: "Feb 2026", label: "PUBLISHED DATE" },
      { value: "M-ary", label: "LOCKING SPEC" },
      { value: "26", label: "QUESTION ITEMS" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Full article verified from GeeksforGeeks (published Feb 12, 2026, updated Feb 13, 2026). Selection outcome was not explicitly reported in the article. Complete M-ary Tree Locking specification and verified sample match the GFG post; undisclosed OA prompts are flagged honestly. Strictly QUESTIONS ONLY — no answers, hints, or solutions.",
    footerLeft: "BEENEXT  |  Juspay SDE Interview Experience 3  |  Questions Only",
    tocEntries: [
      { id: "s3-ov", num: "01", label: "Overview & Selection Flow", meta: "Verified", isActual: true },
      { id: "s3-oa", num: "02", label: "Round 1: OA (Hashing, Trees, Graph+DP)", meta: "Verified", isActual: true },
      { id: "s3-pa", num: "03", label: "Round 2A: M-ary Tree Locking System", meta: "Exact Spec", isActual: true },
      { id: "s3-pb", num: "04", label: "Round 2B: Code Review & Follow-ups", meta: "4 Follow-ups", isActual: true },
      { id: "s3-ti", num: "05", label: "Rounds 3 & 4: Core CS & HR", meta: "Verified", isActual: true },
      { id: "s3-pr", num: "06", label: "Practice: Graph+DP, Trees, CN & OS", meta: "15 Qs" },
    ],
    sections: [
      {
        id: "s3-ov",
        num: "1",
        title: "Candidate Experience Overview & Selection Flow",
        subtitle: "Verified full GeeksforGeeks report (published 12 February 2026)",
        isActual: true,
        badge: "VERIFIED REPORT",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Verified Detail"],
            widths: [34, 66],
            rows: [
              ["Role / Track", "Software Development Engineer (SDE) Intern"],
              ["Hiring Mode", "On-Campus Recruitment"],
              ["Published Date", "12 February 2026 (updated 13 February 2026)"],
              ["Selection Flow", "OA (DSA) -> Hackathon (Part A & Part B) -> Tech Intv -> HR"],
              ["Durations Reported", "Exact round durations not itemized in the article"],
              ["Final Outcome", "Not explicitly disclosed in article text"],
              ["Primary Source", "GeeksforGeeks (full article verified)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported On-Campus SDE Intern Pipeline",
              tag: "STAGE FLOW",
              height: 88,
              caption: "Hackathon (Part A + Part B) was highlighted as the core differentiator.",
              steps: [
                { title: "Round 1: OA", sub: "3 DSA Qs", accent: true },
                { title: "Part A Hack", sub: "M-ary Lock" },
                { title: "Part B Review", sub: "Deep Dive", accent: true },
                { title: "Tech Intv", sub: "DSA + CN + OS" },
                { title: "HR Round", sub: "Culture / Fit", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "s3-oa",
        num: "2",
        title: "Round 1: Online Assessment (3 Strictly Timed DSA Problems)",
        subtitle: "Topic breakdown reported in GFG article (exact problem statements undisclosed)",
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "table",
            headers: ["Difficulty & Topic", "Reported Focus Areas", "Verbatim Prompt?"],
            widths: [28, 52, 20],
            rows: [
              ["Medium — Hashing", "Efficient lookup, frequency mapping, clean logic, edge-case handling.", "Not disclosed"],
              ["Hard — Trees", "Traversal, state tracking, recursion depth, constraints, optimization.", "Not disclosed"],
              ["Hard — Graph + DP", "Graph traversal combined with DP state management and optimal substructure.", "Not disclosed"],
            ],
          },
          {
            type: "callout",
            title: "DISCLOSURE",
            text: "Exact titles, input formats, and sample cases for the 3 OA questions were not disclosed by the candidate.",
          },
        ],
      },
      {
        id: "s3-pa",
        num: "3",
        title: "Round 2 (Part A): M-ary Tree Locking System",
        subtitle: "Complete problem specification and verified sample from the GFG article",
        forceNewPage: true,
        isActual: true,
        badge: "EXACT SPEC",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "R1. M-ary Tree Locking, Unlocking & Upgrading (World Map)",
              tag: "GFG VERIFIED",
              statement:
                "Design and implement a locking system on a generic M-ary tree representing a world map where every node has a unique name. Process sequential queries performing Lock(X, uid), Unlock(X, uid), and UpgradeLock(X, uid) with strict subtree exclusivity, ancestor-descendant conflict checks, ownership validation, and exact state restoration.",
              rules: [
                "Operation 1 — Lock(X, uid): succeeds iff X is not already locked, no ancestor of X is locked, and no descendant of X is locked.",
                "Operation 2 — Unlock(X, uid): succeeds iff X is currently locked AND was locked by the exact same uid.",
                "Operation 3 — UpgradeLock(X, uid): succeeds iff X has no locked ancestor, at least one descendant of X is locked, and ALL locked descendants are locked by the exact same uid. Upgrades lock to X.",
                "Query format: '<op> <nodeName> <uid>' (1=Lock, 2=Unlock, 3=UpgradeLock). Output true/false per query.",
              ],
              constraints: [
                "Exact numeric upper bounds for N, M, Q were not specified in the GFG article.",
                "Key evaluation criteria reported: scalability, readability, and explainability.",
              ],
              samples: [
                {
                  label: "Sample From Reported Article (Verified)",
                  input: "N=7, M=2, nodes=[World, Asia, Africa, China, India, SouthAfrica, Egypt], queries=[\"1 China 9\", \"1 India 9\", \"3 Asia 9\", \"2 India 9\", \"2 Asia 9\"]",
                  output: "true true true false true",
                },
              ],
            },
          },
          {
            type: "diagram",
            spec: {
              kind: "nary-tree",
              title: "Sample Tree Hierarchy Context (World -> Asia/Africa -> Countries)",
              tag: "NO HINTS",
              height: 108,
              caption: "Terminology diagram only — no data structures or complexity answers shown.",
            },
          },
        ],
      },
      {
        id: "s3-pb",
        num: "4",
        title: "Round 2 (Part B): Code Review & Deep-Dive Follow-ups",
        subtitle: "Exact follow-up prompts reported by the candidate in Part B",
        forceNewCol: true,
        isActual: true,
        badge: "PART B REPORTED",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R2", subLabel: "Part B Review", text: "Explain your complete Part A approach end-to-end and justify every data structure choice." },
              { num: "R3", subLabel: "Part B Analysis", text: "Analyze exact time and space complexity across Lock, Unlock, and UpgradeLock, walk through edge cases, and propose optimizations." },
              { num: "R4", subLabel: "Reported Follow-up", text: "How would this locking system scale to millions of nodes?" },
              { num: "R5", subLabel: "Reported Follow-up", text: "How can you reduce traversal cost across repeated operations?" },
              { num: "R6", subLabel: "Reported Follow-up", text: "Can this locking system be made thread-safe?" },
              { num: "R7", subLabel: "Reported Follow-up", text: "What constraints or inputs would break your current approach?" },
            ],
          },
        ],
      },
      {
        id: "s3-ti",
        num: "5",
        title: "Round 3 & Round 4: Technical Interview & HR",
        subtitle: "Reported topics and evaluation focus (verbatim questions not itemized)",
        forceNewPage: true,
        isActual: true,
        badge: "ROUNDS 3-4",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R8", subLabel: "Round 3 — Core DSA", text: "Discuss core data structures, algorithms, problem-solving methodology, and time/space trade-offs on unfamiliar problems." },
              { num: "R9", subLabel: "Round 3 — CN & OS", text: "Explain core Computer Networks (CN) and Operating Systems (OS) fundamentals and trade-offs." },
              { num: "R10", subLabel: "Round 4 — HR", text: "What motivates you to join Juspay, and how do you understand the SDE Intern role and engineering expectations?" },
              { num: "R11", subLabel: "Round 4 — HR", text: "How do your working habits align with Juspay's culture, and what are your long-term engineering goals?" },
            ],
          },
          {
            type: "subheading",
            text: "Original Source Link",
          },
          {
            type: "bullets",
            items: [
              "GeeksforGeeks (Full article verified, published Feb 12, 2026): https://www.geeksforgeeks.org/interview-experiences/juspay-hiring-challenge-juspay-interview-experience/",
            ],
          },
        ],
      },
      {
        id: "s3-pr",
        num: "6",
        title: "Additional Practice: Hashing, Trees, Graph+DP, CN & OS",
        subtitle: "SEPARATELY LABELED practice bank tailored to Round 1–3 topics (no answers)",
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Hashing", text: "What happens inside a hash table when collisions surge, and how do separate chaining vs. open addressing behave under 90% load factor?" },
              { num: "P2", subLabel: "Trees", text: "What causes stack overflow in recursive tree traversals on a skewed tree of depth 5*10^5, and how do you avoid it?" },
              { num: "P3", subLabel: "Graph + DP", text: "When does dynamic programming apply to a graph, and why do cycles invalidate naive top-down memoization?" },
              { num: "P4", subLabel: "Graph + DP", text: "How do state definitions change when shortest-path queries add a budget constraint (e.g., at most K hops or fuel units)?" },
              { num: "P5", subLabel: "Scale (Follow-up)", text: "If an M-ary locking tree has 10^8 nodes and cannot fit in RAM on one machine, what partitioning questions arise?" },
              { num: "P6", subLabel: "State Restore", text: "What invariants break if UpgradeLock fails halfway after clearing 3 of 5 descendant locks?" },
              { num: "P7", subLabel: "CN", text: "Compare UDP and TCP for real-time telemetry vs. payment authorization requests." },
              { num: "P8", subLabel: "CN", text: "How does HTTP/2 multiplexing mitigate head-of-line blocking at the HTTP layer, yet remain affected at the TCP layer?" },
              { num: "P9", subLabel: "CN", text: "Explain the difference between symmetric and asymmetric encryption during TLS session establishment." },
              { num: "P10", subLabel: "OS", text: "Compare paging and segmentation, and explain internal vs. external fragmentation." },
              { num: "P11", subLabel: "OS", text: "What is Thrashing in virtual memory, and how does the working-set model describe it?" },
              { num: "P12", subLabel: "OS", text: "Explain the Producer-Consumer synchronization problem and what race conditions appear without proper signaling." },
              { num: "P13", subLabel: "Edge Cases", text: "What happens in M-ary locking if UpgradeLock(X, uid) is called when X itself is already locked by uid?" },
              { num: "P14", subLabel: "Edge Cases", text: "What happens if UpgradeLock(X, uid) is called on a leaf node or a subtree with zero locked descendants?" },
              { num: "P15", subLabel: "Edge Cases", text: "What happens if Unlock(X, uid2) is attempted while X is locked by uid1?" },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // PDF 4: SDE Intern (September 2025) — Rainwater Puddle, Inversion, CPU
  // =========================================================================
  {
    filename: "Juspay_SDE_Interview_Experience_4.pdf",
    logoSub: "SDE TRACK",
    headerPrefix: "JUSPAY SDE",
    headerShort: "EXPERIENCE 4 (SEPTEMBER 2025)",
    pdfSubject: "Juspay SDE Interview Experience 4 - Questions Only",
    footerBottom: "BEENEXT  |  Juspay SDE Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  JUSPAY SDE",
    title: "Juspay SDE Interview Experience 4",
    subtitle: "SDE Intern | 5/7-Round Process (September 2025)",
    reportTypeBadge: "INDEXED LEETCODE DISCUSS  |  5-7 ROUNDS  |  OUTCOME NOT DISCLOSED",
    coverStats: [
      { value: "5/7", label: "ROUNDS REPORT" },
      { value: "DSU", label: "PUDDLE SPEC" },
      { value: "Inv", label: "INVERSION SPEC" },
      { value: "CPU", label: "OS SCHEDULING" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Based on public indexed excerpts from LeetCode Discuss post 7060019 ('Juspay 5/7 rounds experiance' by love_to_c; direct fetch returned HTTP 403). Final offer outcome and exact Coding/MCQ prompt wordings were not exposed in the index. Complete specs for Rainwater Puddle Formation and Count Inversion Pairs are reconstructed from standard formulations with zero hints or solutions. Strictly QUESTIONS ONLY.",
    footerLeft: "BEENEXT  |  Juspay SDE Interview Experience 4  |  Questions Only",
    tocEntries: [
      { id: "s4-ov", num: "01", label: "Overview & 5/7-Round Pipeline", meta: "Indexed", isActual: true },
      { id: "s4-r1", num: "02", label: "Coding OA, MCQs & Part A", meta: "Reported", isActual: true },
      { id: "s4-pud", num: "03", label: "Tech Intv I: Rainwater Puddle", meta: "Spec", isActual: true },
      { id: "s4-inv", num: "04", label: "Tech Intv I: Count Inversion Pairs", meta: "Spec", isActual: true },
      { id: "s4-pb", num: "05", label: "Hackathon Part B (Slack Concurrency)", meta: "Reported", isActual: true },
      { id: "s4-cpu", num: "06", label: "Practice: OS CPU Scheduling & Core CS", meta: "16 Qs" },
    ],
    sections: [
      {
        id: "s4-ov",
        num: "1",
        title: "Candidate Experience Overview & Round Flow",
        subtitle: "Indexed LeetCode Discuss post 7060019 (love_to_c — 5/7 rounds reported)",
        isActual: true,
        badge: "INDEXED REPORT",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Verified / Indexed Detail"],
            widths: [34, 66],
            rows: [
              ["Role / Track", "Juspay SDE / SDE Intern (September 2025 listing)"],
              ["Post Identifier", "LeetCode Discuss #7060019 (user: love_to_c)"],
              ["Rounds Covered", "5 of 7 rounds described in indexed summary"],
              ["Topics Confirmed", "Binary Search, Graphs, Physics/Math MCQs, Tree of Space, Rainwater Puddle (DSU-tagged), Count Inversions, OS CPU Scheduling, DBMS/CN/OOP, Part B Slack Concurrency"],
              ["Final Outcome", "Not disclosed in indexed excerpt"],
              ["Source Status", "LeetCode direct HTTP 403; indexed excerpts used"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported Multi-Stage Progression (Rounds 1–5 of 7)",
              tag: "STAGE FLOW",
              height: 88,
              caption: "Rounds 6–7 were not detailed inside the publicly indexed summary.",
              steps: [
                { title: "1. Coding OA", sub: "BS + Graphs", accent: true },
                { title: "2. MCQ OA", sub: "Physics + Math" },
                { title: "3. Part A", sub: "Tree of Space", accent: true },
                { title: "4. Tech Intv I", sub: "Elim (Puddle/Inv)" },
                { title: "5. Part B", sub: "Slack Thread", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "s4-r1",
        num: "2",
        title: "Coding Round, Physics/Math MCQs & Part A",
        subtitle: "Reported topics (exact prompt text undisclosed in indexed post)",
        isActual: true,
        badge: "ROUNDS 1-3",
        blocks: [
          {
            type: "table",
            headers: ["Stage", "Reported Subjects & Themes", "Full Statement?"],
            widths: [24, 56, 20],
            rows: [
              ["Coding Round", "Binary Search and Graph problems.", "Not disclosed"],
              ["MCQ Round", "Physics (motion, work-energy) and Mathematics (permutations, combinations, probability).", "Not disclosed"],
              ["Hackathon Part A", "Tree of Space — lock-unlock tree upgrade system (state transitions & hierarchy constraints).", "See PDF 3 Sec 3"],
            ],
          },
          {
            type: "callout",
            title: "NOTE ON TOPIC LABELS",
            text: "The candidate's post mentioned DSU alongside Rainwater Puddle Formation and Divide & Conquer alongside Count Inversion Pairs. In Sections 3–4 below, ONLY pure problem specifications and I/O examples are given — no algorithmic hints or solutions.",
          },
        ],
      },
      {
        id: "s4-pud",
        num: "3",
        title: "Tech Intv I: Rainwater Puddle Formation",
        subtitle: "Reconstructed dynamic connectivity spec — zero hints or solutions",
        forceNewPage: true,
        isActual: true,
        badge: "RECONSTRUCTED",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "R1 [Reconstructed Spec]. Rainwater Puddle Formation",
              tag: "DYNAMIC GRID",
              statement:
                "You are given an m x n terrain grid initially containing only dry land (0). A sequence of K rainfall events arrives; each event specifies a cell (r, c) that becomes water (1). A puddle is defined as a 4-directionally connected component of water cells (up, down, left, right). After each rainfall event, report the total number of distinct puddles currently on the grid.",
              rules: [
                "If rainfall lands on a cell that is already water, the puddle count remains unchanged.",
                "Diagonal adjacency does NOT connect two puddles.",
                "Follow-up variant reported: support queries asking whether two specific coordinates (r1, c1) and (r2, c2) currently lie in the same puddle.",
              ],
              constraints: [
                "1 <= m, n <= 10^3",
                "1 <= K <= 10^4 (avoid rescanning the full grid per event)",
                "0 <= r < m, 0 <= c < n",
              ],
              samples: [
                {
                  label: "Sample 1",
                  input: "m=3, n=3, drops=[[0,0],[0,1],[1,2],[2,1],[1,1]]",
                  output: "[1, 1, 2, 3, 1]",
                },
                {
                  label: "Sample 2",
                  input: "m=2, n=2, drops=[[0,0],[1,1],[0,0]]",
                  output: "[1, 2, 2]",
                },
              ],
            },
          },
        ],
      },
      {
        id: "s4-inv",
        num: "4",
        title: "Tech Intv I: Count Inversion Pairs",
        subtitle: "Reconstructed array optimization spec — zero hints or solutions",
        forceNewCol: true,
        isActual: true,
        badge: "RECONSTRUCTED",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "R2 [Reconstructed Spec]. Count Inversion Pairs",
              tag: "ARRAY SPEC",
              statement:
                "Given an array arr[] of N integers, count the total number of inversion pairs (i, j) such that 0 <= i < j < N and arr[i] > arr[j].",
              rules: [
                "Equal elements (arr[i] == arr[j]) do NOT form an inversion pair.",
                "Return a 64-bit integer because the maximum count can reach N*(N-1)/2.",
                "Optimization requirement: must run substantially faster than nested O(N^2) pairwise comparison.",
              ],
              constraints: [
                "1 <= N <= 2 * 10^5",
                "-10^9 <= arr[i] <= 10^9",
              ],
              samples: [
                {
                  label: "Sample 1",
                  input: "arr = [2, 4, 1, 3, 5]",
                  output: "3",
                },
                {
                  label: "Sample 2",
                  input: "arr = [5, 4, 3, 2, 1]",
                  output: "10",
                },
              ],
            },
          },
          {
            type: "questions",
            items: [
              { num: "R3", subLabel: "Tech Intv I — Core CS", text: "Answer conceptual and scenario questions spanning Operating Systems (CPU Scheduling), DBMS, Computer Networks, and OOPs." },
            ],
          },
        ],
      },
      {
        id: "s4-pb",
        num: "5",
        title: "Hackathon Part B: Multi-Threaded Slack Challenge",
        subtitle: "Reported concurrency & locking requirements (zero solutions/hints)",
        forceNewPage: true,
        isActual: true,
        badge: "PART B REPORTED",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R4", subLabel: "Thread Safety (With Mutex)", text: "Modify your Part A Tree of Space lock/unlock/upgrade implementation to be thread-safe using mutexes and granular locking." },
              { num: "R5", subLabel: "Thread Safety (Without Mutex)", text: "How would you achieve thread-safe synchronization on shared tree state WITHOUT relying on mutexes?" },
              { num: "R6", subLabel: "Parallelism", text: "Explain how your concurrency design maximizes safe parallelism across independent subtrees while preventing race conditions." },
            ],
          },
          {
            type: "subheading",
            text: "Original Source Links",
          },
          {
            type: "bullets",
            items: [
              "LeetCode Discuss #7060019 (Indexed; direct HTTP 403): https://leetcode.com/discuss/post/7060019/juspay-57-rounds-experiance-by-love_to_c-j1mq/",
            ],
          },
        ],
      },
      {
        id: "s4-cpu",
        num: "6",
        title: "Additional Practice: CPU Scheduling, DBMS, CN & OOP",
        subtitle: "SEPARATELY LABELED Core CS question bank tailored to Tech Intv I (no answers)",
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "CPU Scheduling", text: "Compare FCFS, SJF, SRTF, Priority, and Round Robin on average waiting time, turnaround time, and response time." },
              { num: "P2", subLabel: "CPU Scheduling", text: "What is the convoy effect in FCFS, and why does SJF risk starvation for long CPU-bound processes?" },
              { num: "P3", subLabel: "CPU Scheduling", text: "How does Round Robin time-quantum size trade off between responsiveness and context-switch overhead?" },
              { num: "P4", subLabel: "CPU Scheduling", text: "How does a Multi-Level Feedback Queue (MLFQ) separate interactive I/O-bound tasks from batch CPU-bound jobs?" },
              { num: "P5", subLabel: "CPU Scheduling", text: "Define aging in priority scheduling and explain priority inversion with a real-time example." },
              { num: "P6", subLabel: "CPU Scheduling", text: "Compare preemptive vs. non-preemptive kernel schedulers and define dispatch latency." },
              { num: "P7", subLabel: "DBMS", text: "Compare 1NF, 2NF, 3NF, and BCNF, and explain when controlled denormalization is justified." },
              { num: "P8", subLabel: "DBMS", text: "How do ACID properties relate to write-ahead logging and concurrency isolation levels?" },
              { num: "P9", subLabel: "DBMS", text: "Compare clustered vs. non-clustered indexes and B-tree vs. hash index suitability for range queries." },
              { num: "P10", subLabel: "CN", text: "Explain ARP, IP subnetting, TCP sliding window, and DNS caching TTL interactions." },
              { num: "P11", subLabel: "OOP", text: "Compare compile-time vs. runtime polymorphism, virtual dispatch overhead, and interface segregation." },
              { num: "P12", subLabel: "OOP", text: "Explain shallow copy vs. deep copy and what memory bugs arise when destructors or ownership rules are mishandled." },
              { num: "P13", subLabel: "Math / Physics", text: "How many ways can 5 distinct tasks be assigned to 3 workers if every worker must receive at least 1 task? (MCQ style.)" },
              { num: "P14", subLabel: "Math / Physics", text: "A 2 kg block starts from rest under a constant 6 N horizontal force with 2 N friction; find work done over 4 m. (MCQ style.)" },
              { num: "P15", subLabel: "Follow-up", text: "In Rainwater Puddle Formation, how would your design change if rain events could also evaporate back to dry land?" },
              { num: "P16", subLabel: "Follow-up", text: "In Count Inversion Pairs, what overflow bug occurs with 32-bit return types when N = 2*10^5?" },
            ],
          },
        ],
      },
    ],
  },
];
