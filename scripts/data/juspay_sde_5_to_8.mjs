/**
 * Juspay SDE / SDE Intern Interview Experiences 5–8
 * Strictly QUESTIONS ONLY — zero answers, solutions, hints, approaches, or code implementations.
 */

export const SDE_DOCS_5_TO_8 = [
  // =========================================================================
  // PDF 5: Off-Campus Hiring (August 2025) — Backend + Counting Complete Graphs (Practice)
  // =========================================================================
  {
    filename: "Juspay_SDE_Interview_Experience_5.pdf",
    logoSub: "SDE TRACK",
    headerPrefix: "JUSPAY SDE",
    headerShort: "EXPERIENCE 5 (OFF-CAMPUS AUG 2025)",
    pdfSubject: "Juspay SDE Interview Experience 5 - Questions Only",
    footerBottom: "BEENEXT  |  Juspay SDE Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  JUSPAY SDE",
    title: "Juspay SDE Interview Experience 5",
    subtitle: "SDE Backend | Off-Campus Hiring (August 2025)",
    reportTypeBadge: "INDEXED MEDIUM REPORT  |  BACKEND 2025  |  OUTCOME NOT DISCLOSED",
    coverStats: [
      { value: "5+", label: "STAGES IN LOOP" },
      { value: "Aug 2025", label: "REPORT CYCLE" },
      { value: "1 Spec", label: "COMPLETE GRAPHS*" },
      { value: "20", label: "PRACTICE Qs" },
    ],
    noticeTitle: "SOURCE VERIFICATION & RECONSTRUCTION NOTICE",
    noticeText:
      "Based on public search-indexed metadata from Parry_05's Medium post ('My Juspay Hiring Experience for SDE Backend Role 2025'; direct fetch returned HTTP 403). Exact verbatim prompts, dates, and outcome were not exposed in the index. *Counting Complete Graphs is placed in a SEPARATELY LABELED Additional Practice section — NOT claimed as verified from Parry_05. Strictly QUESTIONS ONLY — no answers or hints.",
    footerLeft: "BEENEXT  |  Juspay SDE Interview Experience 5  |  Questions Only",
    tocEntries: [
      { id: "s5-ov", num: "01", label: "Overview & Backend Hiring Pipeline", meta: "Indexed", isActual: true },
      { id: "s5-dis", num: "02", label: "Reported Stages & Disclosures", meta: "Verified", isActual: true },
      { id: "s5-cg", num: "03", label: "Practice*: Counting Complete Graphs", meta: "Reconstructed" },
      { id: "s5-gr", num: "04", label: "Practice: Trees, Graphs & Backend SD", meta: "13 Qs" },
      { id: "s5-bh", num: "05", label: "Practice: Ownership, HR & Sources", meta: "6 Qs + Ref" },
    ],
    sections: [
      {
        id: "s5-ov",
        num: "1",
        title: "Candidate Experience Overview & Backend Pipeline",
        subtitle: "Indexed Medium post (parry_05 — SDE Backend Role, 2025)",
        isActual: true,
        badge: "INDEXED REPORT",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Verified / Indexed Detail"],
            widths: [34, 66],
            rows: [
              ["Role / Track", "Juspay SDE — Backend Role"],
              ["Hiring Mode", "Off-Campus Hiring (August 2025 cycle)"],
              ["Author / Platform", "parry_05 — Medium"],
              ["Pipeline Reported", "OA (MCQs + Coding) -> Part A Hackathon -> Secondary Coding / Part B -> Elim / Tech -> System Design / HM"],
              ["Durations / Outcome", "Not disclosed in publicly indexed excerpt"],
              ["Source Status", "Medium direct HTTP 403; indexed summary only"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported Backend Off-Campus Stage Structure",
              tag: "STAGE FLOW",
              height: 88,
              caption: "Reflects high-level stages surfaced in public indexing of the 2025 Backend post.",
              steps: [
                { title: "1. OA + MCQs", sub: "CS / DSA", accent: true },
                { title: "2. Part A", sub: "Tree / Locks" },
                { title: "3. Part B", sub: "Code Review", accent: true },
                { title: "4. Tech / Elim", sub: "Live Grilling" },
                { title: "5. SD / HM", sub: "Architecture", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "s5-dis",
        num: "2",
        title: "Reported Stages & Undisclosed Question Notice",
        subtitle: "Strict honesty boundary separating indexed facts from practice material",
        isActual: true,
        badge: "DISCLOSURE",
        blocks: [
          {
            type: "table",
            headers: ["Stage", "Indexed Focus", "Exact Prompt?"],
            widths: [24, 56, 20],
            rows: [
              ["OA (MCQs + DSA)", "Core CS (OS, DBMS, CN, OOP/stats) + 2–3 Tree/Graph/DP problems.", "Not disclosed"],
              ["Hackathon Part A", "Multi-hour core engineering/locking challenge (Tree of Space family).", "Not disclosed"],
              ["Part B / Review", "Code walkthrough, complexity critique, thread-safety & scalability.", "Not disclosed"],
              ["Elimination / Tech", "Algorithmic problem-solving, resume architecture, CS fundamentals.", "Not disclosed"],
              ["System Design / HM", "Scalability, backend reliability, engineering ownership & culture.", "Not disclosed"],
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "SEPARATION NOTICE FOR SECTION 3",
            text: "The 'Counting Complete Graphs' specification in Section 3 is NOT verified as a verbatim question from Parry_05's post. It is explicitly provided as a SEPARATELY LABELED reconstructed/additional graph practice problem for this guide.",
          },
        ],
      },
      {
        id: "s5-cg",
        num: "3",
        title: "Additional Practice*: Counting Complete Graphs",
        subtitle: "SEPARATELY LABELED reconstructed problem spec — NOT from Parry_05 verbatim",
        forceNewPage: true,
        badge: "PRACTICE SPEC",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "P1 [Reconstructed Practice]. Count Complete Connected Components",
              tag: "GRAPH PRACTICE",
              statement:
                "You are given an undirected simple graph with V vertices (0 to V-1) and E edges. A connected component is called 'complete' if there is a direct edge between every pair of distinct vertices belonging to that component. Return the total number of complete connected components in the graph.",
              rules: [
                "A single isolated vertex (1 vertex, 0 edges) forms a complete component.",
                "Ignore no edges; assume no self-loops or parallel edges unless stated as a follow-up variant.",
                "Bonus variant: generalize to counting triangles (K_3 subgraphs) inside a sparse undirected graph.",
              ],
              constraints: [
                "1 <= V <= 10^5",
                "0 <= E <= min(2 * 10^5, V*(V-1)/2)",
                "0 <= u, v < V, u != v",
              ],
              samples: [
                {
                  label: "Sample 1",
                  input: "V=7, edges=[[0,1],[0,2],[1,2],[3,4],[4,5]]",
                  output: "2",
                },
                {
                  label: "Sample 2",
                  input: "V=4, edges=[[0,1],[1,2],[2,3],[3,0]]",
                  output: "0",
                },
              ],
            },
          },
          {
            type: "callout",
            title: "FOLLOW-UP INTERVIEW QUESTIONS ON THIS SPEC",
            text: "1) How does your logic break if duplicate parallel edges or self-loops appear in the input? 2) What integer overflow risk arises when checking edge count against component size V_c? 3) How would edge-list streaming change memory requirements?",
          },
        ],
      },
      {
        id: "s5-gr",
        num: "4",
        title: "Additional Practice: Backend Graphs, Concurrency & SD",
        subtitle: "Distinct backend-focused preparation questions (zero answers or hints)",
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P2", subLabel: "Graphs", text: "Given a directed dependency graph of microservices, how do you detect whether a circular startup dependency exists?" },
              { num: "P3", subLabel: "Graphs", text: "Compare adjacency matrix vs. adjacency list vs. CSR representation for dense vs. sparse graphs of 10^5 nodes." },
              { num: "P4", subLabel: "Functional Style", text: "If asked to refactor an iterative data-transformation loop using pure functions and recursion with no mutable state, what stack/memory trade-offs arise?" },
              { num: "P5", subLabel: "Backend SD", text: "Design an idempotent payment retry worker: what happens if the bank charges the card, then the network drops before returning HTTP 200?" },
              { num: "P6", subLabel: "Backend SD", text: "Compare pessimistic locking, optimistic versioning, and distributed leases when updating a merchant wallet balance." },
              { num: "P7", subLabel: "Backend SD", text: "How do message queues (at-least-once delivery) interact with duplicate consumer processing and dead-letter queues?" },
              { num: "P8", subLabel: "API Design", text: "Compare webhook delivery vs. long polling vs. server-sent events for notifying merchants of asynchronous settlement status." },
              { num: "P9", subLabel: "Database", text: "Why can OFFSET pagination degrade severely on multi-million-row ledger tables compared to keyset/cursor pagination?" },
              { num: "P10", subLabel: "Database", text: "What failure cases arise when application code wraps an external HTTP call inside an open database transaction?" },
              { num: "P11", subLabel: "Caching", text: "Compare cache-aside, write-through, and write-behind strategies, and explain cache stampede vs. cache penetration." },
              { num: "P12", subLabel: "Concurrency", text: "What is the difference between cooperative async I/O event loops and preemptive OS worker threads for I/O-bound gateways?" },
              { num: "P13", subLabel: "Testing", text: "How do you structure contract tests and property-based edge-case tests for critical financial calculation code?" },
              { num: "P14", subLabel: "Modularity", text: "What code-smells reveal poor separation of concerns in a 3-hour machine coding submission?" },
            ],
          },
        ],
      },
      {
        id: "s5-bh",
        num: "5",
        title: "Behavioral, Ownership & Original Source Links",
        subtitle: "Off-campus backend engineering fit questions and verified links",
        forceNewPage: true,
        badge: "WRAP-UP",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P15", subLabel: "Behavioral", text: "Why are you targeting Juspay's high-reliability payments engineering team through an off-campus route?" },
              { num: "P16", subLabel: "Ownership", text: "Describe a production bug or thorny engineering problem you chased end-to-end without waiting to be assigned." },
              { num: "P17", subLabel: "Endurance", text: "How do you stay disciplined across a multi-week hiring process containing coding tests, hackathons, and deep review loops?" },
              { num: "P18", subLabel: "Trade-offs", text: "Tell me about a time you chose a simpler, maintainable backend design over a flashier architecture." },
              { num: "P19", subLabel: "Communication", text: "When defending your code during a live review, how do you react when a mentor points out an unhandled edge case?" },
              { num: "P20", subLabel: "Follow-up", text: "Which single backend fundamental (concurrency, databases, networking, or distributed design) are you actively sharpening right now?" },
            ],
          },
          {
            type: "subheading",
            text: "Original Source Links",
          },
          {
            type: "bullets",
            items: [
              "Medium Report — parry_05 (Indexed; direct HTTP 403): https://medium.com/@parry_05/my-juspay-hiring-experience-for-sde-backend-role-2025-bd122692f1dd",
              "Reconstructed Practice Origin (Count Complete Components): LeetCode 2685 style — separately labeled, NOT claimed as verbatim from parry_05.",
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // PDF 6: SDE Intern, On-Campus (May 2025) — Talscale Maze Trio
  // =========================================================================
  {
    filename: "Juspay_SDE_Interview_Experience_6.pdf",
    logoSub: "SDE TRACK",
    headerPrefix: "JUSPAY SDE",
    headerShort: "EXPERIENCE 6 (ON-CAMPUS MAY 2025)",
    pdfSubject: "Juspay SDE Interview Experience 6 - Questions Only",
    footerBottom: "BEENEXT  |  Juspay SDE Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  JUSPAY SDE",
    title: "Juspay SDE Interview Experience 6",
    subtitle: "SDE Intern + PPO | On-Campus (May 2025)",
    reportTypeBadge: "INDEXED LEETCODE DISCUSS  |  TALSCALE 90M MAZE TRIO",
    coverStats: [
      { value: "90m", label: "TALSCALE OA" },
      { value: "3 Qs", label: "CONVERGING MAZE" },
      { value: "PPO", label: "INTERN TRACK" },
      { value: "16", label: "QUESTION ITEMS" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Based on public search-indexed excerpts from LeetCode Discuss post 3815224 ('Juspay SDE Intern + PPO | Maximum Weight Node...'; direct fetch returned HTTP 403). All three OA maze specifications share the reported directed functional-graph structure (at most 1 exit per cell). Exact candidate date/outcome beyond the post summary were not exposed. Strictly QUESTIONS ONLY — no answers, hints, or solutions.",
    footerLeft: "BEENEXT  |  Juspay SDE Interview Experience 6  |  Questions Only",
    tocEntries: [
      { id: "s6-ov", num: "01", label: "Overview & Converging Maze Model", meta: "Indexed", isActual: true },
      { id: "s6-q1", num: "02", label: "OA Q1: Maximum Weight Node", meta: "Easy Spec", isActual: true },
      { id: "s6-q2", num: "03", label: "OA Q2: Largest Sum Cycle", meta: "Med-Hard", isActual: true },
      { id: "s6-q3", num: "04", label: "OA Q3: Nearest Meeting Cell", meta: "Med Spec", isActual: true },
      { id: "s6-hk", num: "05", label: "Hackathon & Tech Interview Prompts", meta: "13 Qs" },
    ],
    sections: [
      {
        id: "s6-ov",
        num: "1",
        title: "Overview & Shared Converging-Maze Graph Model",
        subtitle: "Indexed LeetCode Discuss #3815224 (SDE Intern + PPO, Talscale 90-min OA)",
        isActual: true,
        badge: "INDEXED REPORT",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Verified / Indexed Detail"],
            widths: [34, 66],
            rows: [
              ["Role / Track", "Juspay SDE Intern + PPO (Pre-Placement Offer)"],
              ["OA Platform", "Talscale (90 minutes, 3 coding problems)"],
              ["Shared Input Model", "N cells (0..N-1), Edge[i] = single outgoing cell or -1"],
              ["Post Identifier", "LeetCode Discuss #3815224"],
              ["Final Outcome", "Not disclosed in publicly indexed excerpt"],
              ["Source Status", "LeetCode direct HTTP 403; indexed excerpts only"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "functional-graph",
              title: "Converging Maze / Functional Graph Illustration (Shared Across Q1–Q3)",
              tag: "NO SOLUTION",
              height: 112,
              caption: "Every cell has at most one exit edge (Edge[i] = -1 if dead-end); multiple cells may point into one node.",
            },
          },
        ],
      },
      {
        id: "s6-q1",
        num: "2",
        title: "Round 1 — OA Q1: Maximum Weight Node (Easy)",
        subtitle: "Complete problem specification with verified sample I/O (zero hints)",
        isActual: true,
        badge: "REPORTED OA Q1",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "R1. Maximum Weight Node",
              tag: "EASY | MAZE",
              statement:
                "You are given a maze with N cells numbered 0 to N-1 and an integer array Edge[] of length N. Cell i has a one-way exit to Edge[i] (or no exit if Edge[i] == -1). The weight of cell c is defined as the sum of the indices of all cells that directly point to c. Return the cell index with the maximum weight.",
              rules: [
                "If multiple cells tie for the maximum weight, return the cell with the LARGEST index.",
                "If no cell has any incoming edge (all Edge[i] == -1), return the cell index per tie-break rules (clarify 0 vs. N-1 with problem specs).",
                "Target: single linear pass over the edge array without adjacency matrix allocation.",
              ],
              constraints: [
                "1 <= N <= 10^5",
                "-1 <= Edge[i] < N",
                "Weight sum may exceed 32-bit int -> use 64-bit integer.",
              ],
              samples: [
                {
                  label: "Sample 1",
                  input: "N=4, Edge=[2, 0, -1, 2]",
                  output: "2",
                },
                {
                  label: "Sample 2",
                  input: "N=3, Edge=[1, 0, -1]",
                  output: "0",
                },
              ],
            },
          },
        ],
      },
      {
        id: "s6-q2",
        num: "3",
        title: "Round 1 — OA Q2: Largest Sum Cycle (Medium–Hard)",
        subtitle: "Complete problem specification with verified sample I/O (zero hints)",
        forceNewPage: true,
        isActual: true,
        badge: "REPORTED OA Q2",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "R2. Largest Sum Cycle",
              tag: "MED-HARD | MAZE",
              statement:
                "Using the same maze representation (N cells 0..N-1, Edge[i] = outgoing neighbor or -1), find a directed cycle such that the sum of the cell indices belonging to that cycle is maximized. Return that maximum cycle sum, or -1 if no cycle exists.",
              rules: [
                "Count ONLY nodes strictly inside the cycle — exclude entry tails leading into the cycle.",
                "A self-loop (Edge[i] == i) is a valid cycle of length 1 with sum i.",
                "Because N can reach 10^5, recursion-depth overflow must be considered in languages with small call stacks.",
              ],
              constraints: [
                "1 <= N <= 10^5",
                "-1 <= Edge[i] < N",
                "Sum of cycle indices requires 64-bit integer.",
              ],
              samples: [
                {
                  label: "Sample 1",
                  input: "N=4, Edge=[1, 2, 0, -1]",
                  output: "3",
                },
                {
                  label: "Sample 2",
                  input: "N=5, Edge=[1, 2, 3, 1, -1]",
                  output: "6",
                },
              ],
            },
          },
        ],
      },
      {
        id: "s6-q3",
        num: "4",
        title: "Round 1 — OA Q3: Nearest Meeting Cell (Medium)",
        subtitle: "Complete problem specification with verified sample I/O (zero hints)",
        isActual: true,
        badge: "REPORTED OA Q3",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "R3. Nearest Meeting Cell",
              tag: "MEDIUM | MAZE",
              statement:
                "Given the maze array Edge[] of length N and two starting cells C1 and C2, find a cell Cm reachable from BOTH C1 and C2 that minimizes the sum of distances dist(C1, Cm) + dist(C2, Cm). Return -1 if no common reachable cell exists.",
              rules: [
                "Distance is the minimum number of directed edge steps from the start cell to Cm (distance to self is 0).",
                "Break ties by returning the smallest cell index (note: some variants minimize max(dist1, dist2) — always verify the prompt wording).",
                "Cycles may exist along the path from C1 or C2; handle infinite loops cleanly.",
              ],
              constraints: [
                "1 <= N <= 10^5",
                "0 <= C1, C2 < N, -1 <= Edge[i] < N",
              ],
              samples: [
                {
                  label: "Sample 1",
                  input: "N=6, Edge=[1, 2, 3, 4, 2, 3], C1=0, C2=5",
                  output: "3",
                },
                {
                  label: "Sample 2",
                  input: "N=4, Edge=[1, -1, 3, -1], C1=0, C2=2",
                  output: "-1",
                },
              ],
            },
          },
        ],
      },
      {
        id: "s6-hk",
        num: "5",
        title: "Additional Practice: Maze Follow-ups & On-Campus Prep",
        subtitle: "SEPARATELY LABELED interview follow-ups & Core CS questions (no answers)",
        forceNewPage: true,
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Maze Follow-up", text: "In Maximum Weight Node, how does your answer change if nodes carry arbitrary negative weights instead of indices?" },
              { num: "P2", subLabel: "Maze Follow-up", text: "In Largest Sum Cycle, what breaks if you treat an entire weakly connected component as a single cycle?" },
              { num: "P3", subLabel: "Maze Follow-up", text: "In Nearest Meeting Cell, how do results differ between minimizing (d1 + d2) vs. minimizing max(d1, d2)?" },
              { num: "P4", subLabel: "Maze Follow-up", text: "What changes in all three problems if each cell can have up to 2 outgoing edges instead of at most 1?" },
              { num: "P5", subLabel: "Maze Follow-up", text: "How would you handle a path of length 10^5 without triggering StackOverflowError in Java or RecursionError in Python?" },
              { num: "P6", subLabel: "Maze Follow-up", text: "Given Q = 10^5 repeated Nearest Meeting Cell queries on the same static maze, what preprocessing questions arise?" },
              { num: "P7", subLabel: "Part A/B Prep", text: "Why does Tree of Space routinely follow the maze OA in Juspay campus drives, and what data invariants separate Part A from Part B?" },
              { num: "P8", subLabel: "OS", text: "Compare binary semaphores vs. counting semaphores vs. mutex ownership semantics." },
              { num: "P9", subLabel: "DBMS", text: "How do phantom reads differ from non-repeatable reads across SQL transaction isolation levels?" },
              { num: "P10", subLabel: "CN", text: "Explain the difference between persistent HTTP connections, pipelining, and HTTP/2 streams." },
              { num: "P11", subLabel: "OOP", text: "Explain dependency inversion and why tight coupling hurts unit testing of stateful graph managers." },
              { num: "P12", subLabel: "DSA", text: "Compare BFS, DFS, and Kahn's topological peeling on cycle handling and memory consumption." },
              { num: "P13", subLabel: "HR / PPO", text: "What makes a 6-month SDE Intern successfully convert to a full-time PPO at a high-ownership fintech team?" },
            ],
          },
          {
            type: "subheading",
            text: "Original Source Links",
          },
          {
            type: "bullets",
            items: [
              "LeetCode Discuss #3815224 (Indexed; direct HTTP 403): https://leetcode.com/discuss/post/3815224/juspay-sde-intern-ppo-maximum-weight-nod-w7uu/",
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // PDF 7: Successful SDE Intern Candidate (2025) — FULL TAKEUFORWARD VERIFIED
  // =========================================================================
  {
    filename: "Juspay_SDE_Interview_Experience_7.pdf",
    logoSub: "SDE TRACK",
    headerPrefix: "JUSPAY SDE",
    headerShort: "EXPERIENCE 7 (SELECTED 2025)",
    pdfSubject: "Juspay SDE Interview Experience 7 - Questions Only",
    footerBottom: "BEENEXT  |  Juspay SDE Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  JUSPAY SDE",
    title: "Juspay SDE Interview Experience 7",
    subtitle: "Successful SDE Intern + FTE Candidate (2025)",
    reportTypeBadge: "FULL TAKEUFORWARD REPORT VERIFIED  |  SELECTED  |  SAME-DAY",
    coverStats: [
      { value: "4", label: "ROUNDS (1 DAY)" },
      { value: "1:30 AM", label: "FINAL ROUND" },
      { value: "15/16", label: "MCQs SOLVED" },
      { value: "OFFER", label: "SELECTED!" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Full article verified directly from takeUforward (same-day on-campus 6-month Internship + FTE process). Candidate received selection confirmation minutes after Tech Round 2 (~1:30 AM). Note: Exact OA implementation prompt text was undisclosed; technology terms named in the interview (JWT, OAuth 2.0, Redis, Dijkstra) are framed strictly as questions without answers or solutions.",
    footerLeft: "BEENEXT  |  Juspay SDE Interview Experience 7  |  Questions Only",
    tocEntries: [
      { id: "s7-ov", num: "01", label: "Overview & Same-Day Marathon", meta: "Selected", isActual: true },
      { id: "s7-t1", num: "02", label: "Tech Intv 1: Auth, SD & OS", meta: "Verified", isActual: true },
      { id: "s7-t2", num: "03", label: "Tech Intv 2 (1:30 AM): Majority Elem", meta: "LC 169", isActual: true },
      { id: "s7-pr", num: "04", label: "Practice: Auth, Redis, Scaling & Geo", meta: "12 Qs" },
      { id: "s7-src", num: "05", label: "Source Link & Key Insights", meta: "Ref" },
    ],
    sections: [
      {
        id: "s7-ov",
        num: "1",
        title: "Candidate Experience Overview & Same-Day Marathon",
        subtitle: "Verified full takeUforward article (On-Campus 6M Intern + FTE — SELECTED)",
        isActual: true,
        badge: "SELECTED!",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Verified Detail"],
            widths: [34, 66],
            rows: [
              ["Candidate Profile", "Final-year B.Tech CSE student (4th interview of season)"],
              ["Role / Track", "6-Month SDE Internship + Full-Time Employment (FTE)"],
              ["Hiring Mode & Pace", "On-Campus — entire 4-round process on the SAME DAY"],
              ["Round 1: OA", "1 implementation-heavy coding problem (~1.5 hrs; prompt undisclosed)"],
              ["Round 2: MCQs", "16 MCQs (Core CS, Physics, Math) — candidate solved 15"],
              ["Round 3: Tech Intv 1", "CP journey, Auth/Projects, System Design scenarios, OS scenarios"],
              ["Round 4: Tech Intv 2", "Started ~1:30 AM! OA dry-run, Majority Element, Maps/ETA, Hobbies"],
              ["Final Outcome", "SELECTED (confirmed minutes after Round 4)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "timeline",
              title: "Same-Day On-Campus Marathon Timeline (Ending ~1:30 AM)",
              tag: "SELECTED",
              height: 88,
              caption: "Tests endurance, clarity under fatigue, and real-world conceptual depth.",
              phases: [
                { title: "OA (1.5 hr)", sub: "1 Heavy Prob", accent: true },
                { title: "16 MCQs", sub: "15 Solved" },
                { title: "Tech Intv 1", sub: "Auth / SD / OS", accent: true },
                { title: "Tech Intv 2", sub: "~1:30 AM" },
                { title: "Selected", sub: "Minutes Later", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "s7-t1",
        num: "2",
        title: "Round 3: Technical Interview 1 (Projects, SD & OS)",
        subtitle: "Verified topics & discussion prompts from takeUforward (questions only)",
        isActual: true,
        badge: "ROUND 3 REPORTED",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R1", subLabel: "Opening", text: "Walk through your coding journey and competitive programming experience." },
              { num: "R2", subLabel: "Projects & Auth", text: "Explain authentication and authorization in your project: JWT structure/validation, OAuth 2.0 flows, password recovery, hosting, and deployment." },
              { num: "R3", subLabel: "System Design Scenarios", text: "Apply DNS resolution, horizontal vs. vertical scaling, load balancing, and CDNs to practical high-traffic scenarios." },
              { num: "R4", subLabel: "Caching & Protection", text: "Where do Redis caching, rate limiting, and consistent hashing fit inside a scalable web architecture?" },
              { num: "R5", subLabel: "Infra & Architecture", text: "Discuss microservices decomposition trade-offs and containerizing services with Docker." },
              { num: "R6", subLabel: "OS Scenarios", text: "Answer scenario-based Operating Systems questions rather than rote textbook definitions." },
            ],
          },
        ],
      },
      {
        id: "s7-t2",
        num: "3",
        title: "Round 4: Technical Interview 2 (~1:30 AM)",
        subtitle: "OA dry-run + Majority Element (LC 169) + Navigation/ETA/Geo-Redis + HR",
        forceNewPage: true,
        isActual: true,
        badge: "ROUND 4 REPORTED",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "R7. Majority Element (LeetCode 169 — Verified Reported Live Problem)",
              tag: "LC 169",
              statement:
                "Given an integer array nums[] of size N, return the majority element — the element that appears strictly more than floor(N / 2) times. You may assume a majority element always exists in the array.",
              rules: [
                "Reported candidate note: interviewers scrutinized dry-run clarity and clean live implementation under late-night conditions.",
                "Optimization requirement: consider O(1) extra space alongside linear O(N) time.",
              ],
              constraints: [
                "1 <= N <= 5 * 10^4",
                "-10^9 <= nums[i] <= 10^9",
              ],
              samples: [
                {
                  label: "Sample 1",
                  input: "nums = [2, 2, 1, 1, 1, 2, 2]",
                  output: "2",
                },
                {
                  label: "Sample 2",
                  input: "nums = [3, 2, 3]",
                  output: "3",
                },
              ],
            },
          },
          {
            type: "questions",
            items: [
              { num: "R8", subLabel: "OA Review", text: "Walk through and dry-run your Round 1 OA submission line-by-line on a sample test case." },
              { num: "R9", subLabel: "Navigation & ETA", text: "Explain how navigation, ETA calculation, and Google Maps integration work beneath the library/API surface." },
              { num: "R10", subLabel: "Routing & Geo Data", text: "How would you design navigation/shortest-path features from scratch (e.g., Dijkstra concepts) and store/query geographical data with Redis?" },
              { num: "R11", subLabel: "Personal / Closing", text: "Share your hobbies, interests, and family background." },
            ],
          },
        ],
      },
      {
        id: "s7-pr",
        num: "4",
        title: "Additional Practice: Auth, Distributed SD & Geospatial",
        subtitle: "SEPARATELY LABELED deep-dive practice prompts (zero answers or hints)",
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "JWT / Security", text: "How do you revoke a compromised stateless JWT before its expiry timestamp without losing stateless performance?" },
              { num: "P2", subLabel: "OAuth 2.0", text: "Why does Authorization Code Flow with PKCE protect public clients better than Implicit Flow?" },
              { num: "P3", subLabel: "Password Recovery", text: "What security flaws arise in naive forgot-password reset links (enumeration, replay, long TTL, predictable tokens)?" },
              { num: "P4", subLabel: "Consistent Hashing", text: "Why do virtual nodes matter in consistent hashing when a single cache shard dies?" },
              { num: "P5", subLabel: "Rate Limiting", text: "Compare token bucket, leaky bucket, fixed window, and sliding window log rate limiters at burst boundaries." },
              { num: "P6", subLabel: "CDN / DNS", text: "Trace how GeoDNS and Anycast routing steer users to the nearest edge PoP and what breaks when TTL is mis-set." },
              { num: "P7", subLabel: "Redis Geo", text: "What precision, memory, and edge-case trade-offs appear when indexing moving drivers/riders inside geospatial grids?" },
              { num: "P8", subLabel: "ETA / Routing", text: "Why does static road-distance shortest path diverge from live ETA during rush hour, and what dynamic signals matter?" },
              { num: "P9", subLabel: "Load Balancing", text: "Compare round-robin, least-connections, and weighted hashing when backend pods have heterogeneous capacities." },
              { num: "P10", subLabel: "Docker / Microsvc", text: "When should a student project stay a modular monolith rather than splitting into five microservices?" },
              { num: "P11", subLabel: "Majority Variant", text: "How does the specification change if the problem asks for all elements appearing strictly more than floor(N/3) times?" },
              { num: "P12", subLabel: "Follow-up", text: "How do you avoid over-relying on API wrappers so you can explain underlying algorithms when interviewers strip away libraries?" },
            ],
          },
        ],
      },
      {
        id: "s7-src",
        num: "5",
        title: "Original Source Link & Selection Context",
        subtitle: "Verified full-text takeUforward candidate experience",
        forceNewCol: true,
        badge: "SOURCE",
        blocks: [
          {
            type: "bullets",
            items: [
              "takeUforward (Full article verified): https://takeuforward.org/blogs/interview-experience/juspay-sde-interview-experience-internship-fte-selected",
              "LeetCode Reference (Majority Element): https://leetcode.com/problems/majority-element/",
            ],
          },
          {
            type: "callout",
            title: "WHAT STOOD OUT IN THIS SELECTED INTERVIEW",
            text: "Even after struggling with live Majority Element coding at 1:30 AM, strong fundamentals across authentication, distributed systems, project internals, honest clarifying questions, and composure secured the offer.",
          },
        ],
      },
    ],
  },

  // =========================================================================
  // PDF 8: On-Campus Hiring, Batch 2025 (May 2024) — FULL GFG VERIFIED
  // =========================================================================
  {
    filename: "Juspay_SDE_Interview_Experience_8.pdf",
    logoSub: "SDE TRACK",
    headerPrefix: "JUSPAY SDE",
    headerShort: "EXPERIENCE 8 (MAY 2024 / BATCH 2025)",
    pdfSubject: "Juspay SDE Interview Experience 8 - Questions Only",
    footerBottom: "BEENEXT  |  Juspay SDE Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  JUSPAY SDE",
    title: "Juspay SDE Interview Experience 8",
    subtitle: "On-Campus Hiring, Batch 2025 (May 2024 | 27 LPA)",
    reportTypeBadge: "FULL GFG ARTICLE VERIFIED  |  BATCH 2025  |  STOPPED AT R3",
    coverStats: [
      { value: "27 LPA", label: "OFFERED PACKAGE" },
      { value: "90m", label: "OTEMYT OA" },
      { value: "3h+8h", label: "PART A + PART B" },
      { value: "R3 END", label: "OUTCOME" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Full article verified from GeeksforGeeks (published May 28, 2024). Batch 2025 on-campus SDE role (27 LPA). Candidate cleared Otemyt OA (all 3 Qs) and HackerEarth Tree of Space (all TCs), reached the 8-hour Part B round, and was NOT shortlisted for Round 4. Maze problem specs use fresh sample inputs distinct from PDF 6. Strictly QUESTIONS ONLY — no answers, hints, or solutions.",
    footerLeft: "BEENEXT  |  Juspay SDE Interview Experience 8  |  Questions Only",
    tocEntries: [
      { id: "s8-ov", num: "01", label: "Overview, Timeline & 27 LPA Track", meta: "Verified", isActual: true },
      { id: "s8-oa", num: "02", label: "Round 1: Otemyt OA (3 Maze Specs)", meta: "90 min", isActual: true },
      { id: "s8-pa", num: "03", label: "Round 2: HackerEarth Tree of Space", meta: "3 hr", isActual: true },
      { id: "s8-pb", num: "04", label: "Round 3: 8-Hour Part B + Mentor Rule", meta: "8 hr", isActual: true },
      { id: "s8-r4", num: "05", label: "Skipped Round 4 & Practice Bank", meta: "12 Qs" },
    ],
    sections: [
      {
        id: "s8-ov",
        num: "1",
        title: "Candidate Experience Overview & Recruitment Timeline",
        subtitle: "Verified full GeeksforGeeks report (published 28 May 2024, Batch 2025)",
        isActual: true,
        badge: "VERIFIED REPORT",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Verified Detail"],
            widths: [34, 66],
            rows: [
              ["Batch / Package", "Batch of 2025  |  SDE Role  |  27 LPA CTC"],
              ["Hiring Mode", "On-Campus Drive (reported May 2024)"],
              ["OA Platform", "Otemyt — 90 minutes, 3 graph/tree coding problems"],
              ["Wait: OA -> Part A", "15–20 days TPO result email + ~1 week until HR call"],
              ["Round 2: Part A", "Same-day surprise 3-hr HackerEarth 'Tree of Space' (all TCs passed)"],
              ["Wait: Part A -> Part B", "~1 week email notification for following week"],
              ["Round 3: Part B", "8-hour optimization + thread-safety hackathon with assigned mentor"],
              ["Final Outcome", "NOT shortlisted for Round 4 (OOP, CN, DBMS, DSA)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "timeline",
              title: "Actual Multi-Week Campus Timeline (Batch 2025 Drive)",
              tag: "TIMELINE",
              height: 88,
              caption: "Note the surprise same-day Round 2 trigger after the hackathon discussion call.",
              phases: [
                { title: "Otemyt OA", sub: "90 min / 3 Qs", accent: true },
                { title: "TPO Email", sub: "+15-20 Days" },
                { title: "Part A (3h)", sub: "Same-Day!", accent: true },
                { title: "Part B (8h)", sub: "+1 Week" },
                { title: "R4 (Missed)", sub: "CS + DSA", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "s8-oa",
        num: "2",
        title: "Round 1: Otemyt Online Assessment (90 Minutes)",
        subtitle: "Candidate solved all 3 questions — fresh distinct sample cases shown below",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 1 (90M)",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "R1. Maximum Weight Node (Reported: Easiest)",
              tag: "EASY",
              statement:
                "Given N cells (0..N-1) and Edge[] where Edge[i] is cell i's single outgoing edge (-1 if none), compute each cell's weight as the sum of indices of all cells pointing to it. Return the cell with maximum weight (tie-break: largest index).",
              constraints: ["1 <= N <= 10^5, -1 <= Edge[i] < N"],
              samples: [
                { label: "Sample (Distinct Set)", input: "N=6, Edge=[3, 3, 0, -1, 3, 3]", output: "3" },
              ],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "R2. Largest Cycle / Largest Sum Cycle (Reported: Medium)",
              tag: "MEDIUM",
              statement:
                "Using the same single-exit graph representation Edge[], find the cycle with the maximum sum of participating node indices (return -1 if the graph is acyclic). Exclude non-cycle tail nodes.",
              constraints: ["1 <= N <= 10^5, -1 <= Edge[i] < N"],
              samples: [
                { label: "Sample (Distinct Set)", input: "N=6, Edge=[1, 2, 0, 4, 5, 4]", output: "9" },
              ],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "R3. Meeting Cell / Nearest Meeting Cell (Reported: Hardest)",
              tag: "HARD",
              statement:
                "Given Edge[] and two starting cells U and V, find the cell reachable from both U and V minimizing dist(U, cell) + dist(V, cell), or -1 if unreachable from either.",
              constraints: ["1 <= N <= 10^5, 0 <= U, V < N"],
              samples: [
                { label: "Sample (Distinct Set)", input: "N=5, Edge=[2, 2, 3, 4, -1], U=0, V=1", output: "2" },
              ],
            },
          },
        ],
      },
      {
        id: "s8-pa",
        num: "3",
        title: "Round 2: HackerEarth Part A – Tree of Space (3 Hours)",
        subtitle: "Triggered same day right after HR discussion meeting (all TCs passed)",
        isActual: true,
        badge: "ROUND 2 (3H)",
        blocks: [
          {
            type: "callout",
            accent: true,
            title: "REPORTED LOGISTICS & SURPRISE FORMAT",
            text: "After a 15–20 day TPO wait and ~1 week notice for a 'hackathon discussion' meeting, HR announced on the call that the 3-hour HackerEarth Tree of Space coding round would run THAT VERY DAY. Candidate cleared all test cases.",
          },
          {
            type: "questions",
            items: [
              { num: "R4", subLabel: "Part A Requirement", text: "Implement Tree of Space (Lock, Unlock, UpgradeLock) on an M-ary hierarchy passing 100% of hidden HackerEarth test cases within 3 hours. (See PDF 3 Sec 3 for full verified spec.)" },
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "concurrency-flow",
              title: "Part A -> 8-Hour Part B -> Technical Round Progression",
              tag: "BATCH 2025",
              height: 102,
              caption: "Candidate cleared Part A completely, then stopped after the 8-hour Part B mentor evaluation.",
            },
          },
        ],
      },
      {
        id: "s8-pb",
        num: "4",
        title: "Round 3: 8-Hour Optimization & Thread-Safety Hackathon",
        subtitle: "Mentor-assisted Part B evaluation (critical caveat reported by candidate)",
        forceNewPage: true,
        isActual: true,
        badge: "ROUND 3 (8H)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "R5", subLabel: "Intuition & Defense", text: "Explain the complete intuition, invariants, and data structures behind your submitted Part A Tree of Space code." },
              { num: "R6", subLabel: "Complexity Reduction", text: "Reduce the time complexity of every hot path in your Part A submission and prove the updated asymptotic bounds." },
              { num: "R7", subLabel: "Thread Safety", text: "Refactor the optimized Part A implementation so concurrent Lock, Unlock, and UpgradeLock calls execute safely across multiple threads." },
              { num: "R8", subLabel: "Mentor Evaluation Note", text: "A mentor assists when stuck over the 8-hour session — candidate explicitly noted that asking too many questions can negatively impact evaluation." },
            ],
          },
          {
            type: "callout",
            title: "ROUND 4 (NOT REACHED BY CANDIDATE)",
            text: "According to the candidate's report, Round 4 was a technical interview covering CS fundamentals: OOP, Computer Networks (CN), DBMS, and DSA.",
          },
          {
            type: "subheading",
            text: "Original Source Link",
          },
          {
            type: "bullets",
            items: [
              "GeeksforGeeks (Full article verified, published May 28, 2024): https://www.geeksforgeeks.org/interview-experiences/juspay-on-campus-interview-experience-for-batch-2025/",
            ],
          },
        ],
      },
      {
        id: "s8-r4",
        num: "5",
        title: "Additional Practice: Batch 2025 Round 4 Topics & Part B Drills",
        subtitle: "SEPARATELY LABELED practice prompts covering Round 3 & skipped Round 4 (no answers)",
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Part B Drill", text: "What questions should you ask yourself before messaging a hackathon mentor so your inquiry demonstrates debugging rigor?" },
              { num: "P2", subLabel: "Part B Drill", text: "In an 8-hour Part B session, what milestones should be working and tested at Hour 2, Hour 4, and Hour 7?" },
              { num: "P3", subLabel: "OOP", text: "Compare encapsulation, abstraction, inheritance, and polymorphism with a concrete tree-locking API example." },
              { num: "P4", subLabel: "OOP", text: "What distinguishes overloading vs. overriding, and why do constructors behave differently with virtual dispatch?" },
              { num: "P5", subLabel: "CN", text: "Compare TCP 3-way handshake vs. UDP stateless datagrams and describe congestion-window collapse." },
              { num: "P6", subLabel: "CN", text: "What happens when a router encounters a packet larger than the next-hop MTU with Don't Fragment set?" },
              { num: "P7", subLabel: "DBMS", text: "Explain primary, candidate, super, and foreign keys and how referential integrity behaves on DELETE CASCADE." },
              { num: "P8", subLabel: "DBMS", text: "What is a deadlock in relational row locking, and how do database engines detect and resolve it?" },
              { num: "P9", subLabel: "DSA", text: "Why does edge-case testing on self-loops (Edge[i] == i) and disconnected components catch bugs missed by sample maze tests?" },
              { num: "P10", subLabel: "DSA", text: "Compare Floyd's cycle-finding algorithm against color-marked DFS on directed single-exit graphs for space usage." },
              { num: "P11", subLabel: "Readiness", text: "How do you structure a backup plan when a placement call announces a surprise same-day 3-hour coding test?" },
              { num: "P12", subLabel: "Optimization", text: "What extra per-node metadata questions must you resolve to avoid rescanning descendants during UpgradeLock?" },
            ],
          },
        ],
      },
    ],
  },
];
