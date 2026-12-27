/**
 * ServiceNow Interview Experiences (5 unique PDFs)
 * Software Engineer Intern (2 — 1st FREE), IC2 / IC3 Software Engineer (3)
 * Simple English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO = {
  companyName: "ServiceNow",
  logoChar: "S",
  brandA: "SERVICE",
  brandB: "NOW",
  headerPrefix: "SERVICENOW",
};

export const SERVICENOW_DOCS = [
  // 1. Software Engineer Intern — OA, DSA, CS Fundamentals, HR (FREE — 1st ServiceNow PDF)
  {
    ...LOGO,
    filename: "ServiceNow_Intern_Interview_Experience_1.pdf",
    logoSub: "SWE INTERN",
    headerShort: "INTERN  EXP 1",
    pdfSubject: "ServiceNow SWE Intern Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  ServiceNow Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  ServiceNow Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SERVICENOW INTERN",
    title: "ServiceNow Intern Interview Experience 1",
    subtitle: "Software Engineer Intern (Fresher)  |  4 Rounds  |  Medium  |  No Offer",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  NO OFFER",
    coverStats: [
      { value: "SWE Intern", label: "ROLE" },
      { value: "4 Rounds", label: "OA / DSA / CS / HR" },
      { value: "Medium", label: "DIFFICULTY" },
      { value: "No Offer", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported ServiceNow internship interview. Candidate approaches and algorithm hints are removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sn1-q", num: "01", label: "All 4 Interview Rounds", meta: "4 Rounds", isActual: true },
      { id: "sn1-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sn1-q",
        num: "1",
        title: "All 4 Rounds — Questions & Scope",
        subtitle: "Covers OA coding, array problem solving, OOP/DBMS/SQL basics, and HR",
        isActual: true,
        badge: "4 ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Online Coding Assessment",
                text: "2 to 3 coding problems based on standard DSA patterns, requiring complete solutions with edge cases and complexity handled.",
              },
              {
                num: "R2",
                subLabel: "DSA & Problem Solving",
                text: "Find the length of the Longest Consecutive Sequence in an unsorted array. Example: [100, 4, 200, 1, 3, 2] -> 4 (sequence 1, 2, 3, 4). Follow-ups: optimize time complexity, handle duplicate elements, and handle empty input.",
              },
              {
                num: "R3",
                subLabel: "Technical Fundamentals & Projects",
                text: "Project deep dive (what you built, tech choices, challenges). OOP: four pillars of OOP, method overloading vs overriding, abstraction vs encapsulation. DBMS/SQL: primary vs foreign key, types of joins, normalization and why it is used, SQL query for the second-highest salary from an Employee table, and what an index does / when it improves performance.",
              },
              {
                num: "R4",
                subLabel: "HR Discussion",
                text: "Why ServiceNow? What do you want to learn during the internship? How do past projects relate to the role? Situational questions on teamwork, handling disagreements, and learning unfamiliar topics under a deadline.",
              },
            ],
          },
        ],
      },
      {
        id: "sn1-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: ServiceNow Internship Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/servicenow-internship-interview-experience",
          },
        ],
      },
    ],
  },

  // 2. SWE Internship — 4 Rounds (Recruiter, Systems/DSA, DSA, DSA/DevOps)
  {
    ...LOGO,
    filename: "ServiceNow_Intern_Interview_Experience_2.pdf",
    logoSub: "SWE INTERN",
    headerShort: "INTERN  EXP 2",
    pdfSubject: "ServiceNow SWE Intern Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  ServiceNow Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  ServiceNow Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SERVICENOW INTERN",
    title: "ServiceNow Intern Interview Experience 2",
    subtitle: "SWE Internship  |  4 Rounds (3 Same Afternoon)  |  Withdrew",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  WITHDREW",
    coverStats: [
      { value: "SWE Intern", label: "ROLE" },
      { value: "4 Rounds", label: "3 x 30 MIN" },
      { value: "DSA + Ops", label: "FOCUS" },
      { value: "Withdrew", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported ServiceNow SWE internship process. Algorithm hints are omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sn2-q", num: "01", label: "All 4 Interview Rounds", meta: "4 Rounds", isActual: true },
      { id: "sn2-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sn2-q",
        num: "1",
        title: "All 4 Rounds — Questions & Scope",
        subtitle: "Final three 30-minute interviews took place on the same afternoon",
        isActual: true,
        badge: "WITHDREW",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Recruiter Screen",
                text: "Why ServiceNow? Why this particular role? What could you bring to the team?",
              },
              {
                num: "R2",
                subLabel: "Systems + Problem Solving (30 min, Sr Engineering Manager)",
                text: "High-level system design discussion including CAP theorem concepts, previous projects, and behavioral questions. DSA: Find Peak Element; Sort an Array of 0s, 1s, and 2s (focus on reasoning and complexity).",
              },
              {
                num: "R3",
                subLabel: "Problem Solving (30 min, Staff Engineer)",
                text: "DSA: Longest Substring Without Repeating Characters. Also discussed previous projects.",
              },
              {
                num: "R4",
                subLabel: "Problem Solving + DevOps (30 min, Senior Staff Engineer)",
                text: "DSA: Minimum Size Subarray Sum. DevOps discussion on Docker and Kubernetes, followed by previous projects and experience.",
              },
            ],
          },
        ],
      },
      {
        id: "sn2-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: ServiceNow | SWE Internship | Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/servicenow-swe-internship-interview-experience",
          },
        ],
      },
    ],
  },

  // 3. IC2 — Strongly Connected Components OA / Technical
  {
    ...LOGO,
    filename: "ServiceNow_IC2_Interview_Experience_1.pdf",
    logoSub: "IC2 OA",
    headerShort: "IC2  EXP 1",
    pdfSubject: "ServiceNow IC2 Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  ServiceNow Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  ServiceNow Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SERVICENOW IC2",
    title: "ServiceNow IC2 Interview Experience 1",
    subtitle: "IC2  |  Online Assessment / Directed Graph Problem  |  Not Solved",
    reportTypeBadge: "PUBLIC REPORT  |  1 PROBLEM + FOLLOW-UP",
    coverStats: [
      { value: "IC2", label: "ROLE" },
      { value: "Graph", label: "TOPIC" },
      { value: "1 + Follow-up", label: "QUESTIONS" },
      { value: "Not Solved", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported ServiceNow IC2 directed graph problem. Candidate traversal attempts are omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sn3-q", num: "01", label: "Problem & Follow-Up", meta: "Graph", isActual: true },
      { id: "sn3-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sn3-q",
        num: "1",
        title: "Directed Graph Problem & Follow-Up",
        subtitle: "Finding Strongly Connected Components and terminal groups",
        isActual: true,
        badge: "DIRECTED GRAPH",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Main Problem — Mutually Reachable Groups (SCC)",
                text: "Given a directed graph with n cities (0 to n-1) and one-way edges [a, b], divide cities into groups based on mutual reachability (two cities share a group if each can reach the other). Order of cities within a group does not matter.",
              },
              {
                num: "Q1-F",
                subLabel: "Follow-Up — Terminal Destination Groups",
                text: "After finding all groups, return only those that satisfy BOTH conditions: (1) at least one edge enters the group from another group, and (2) no edge leaves the group to reach another group.",
              },
              {
                num: "EX",
                subLabel: "Reported Example",
                text: "n = 8, connections = [(0,1), (1,2), (2,3), (3,0), (3,4), (4,5), (5,4), (6,5), (6,7)]. Initial Output: [[0,1,2,3], [4,5], [6], [7]]. Follow-Up Output: [[4,5], [7]].",
              },
            ],
          },
        ],
      },
      {
        id: "sn3-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: ServiceNow IC2 Interview Experience | Online Assessment (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/servicenow-ic2-interview-experience-online-assessment",
          },
        ],
      },
    ],
  },

  // 4. IC2 Software Engineer — 4-Day Process, Selected (CTC/RSUs stripped)
  {
    ...LOGO,
    filename: "ServiceNow_IC2_Interview_Experience_2.pdf",
    logoSub: "IC2 SWE",
    headerShort: "IC2  EXP 2",
    pdfSubject: "ServiceNow IC2 Software Engineer Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  ServiceNow Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  ServiceNow Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SERVICENOW IC2",
    title: "ServiceNow IC2 Interview Experience 2",
    subtitle: "IC2 Software Engineer (~2 YOE)  |  4 Rounds (4-Day Loop)  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "IC2 SWE", label: "ROLE" },
      { value: "~2 YOE", label: "EXPERIENCE" },
      { value: "4 Rounds", label: "DSA / LLD / HM" },
      { value: "Selected", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported ServiceNow IC2 selection experience (compensation details and algorithm hints omitted). Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sn4-q", num: "01", label: "All 4 Interview Rounds", meta: "4 Rounds", isActual: true },
      { id: "sn4-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sn4-q",
        num: "1",
        title: "All 4 Rounds — Questions & Scope",
        subtitle: "Full loop from recruiter call to offer finished in four days",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Recruiter Screening (Day 1)",
                text: "Previous experience, current responsibilities, projects, expectations, notice period, and exposure to DSA/problem solving.",
              },
              {
                num: "R2",
                subLabel: "Technical Round 1 — Projects & DSA (Day 2)",
                text: "Project contributions and technical decisions. Coding: LRU Cache (implementation and design), one sliding-window-category problem (statement not recalled), and one graph-category problem (statement not recalled).",
              },
              {
                num: "R3",
                subLabel: "Technical Round 2 — Project, DSA & LLD (Day 3)",
                text: "Deep project dive: architecture, tech choices, scalability, trade-offs, production issues, and improvements. One DSA problem (exact statement not recalled). LLD (object model only, no coding): Design a Food Delivery System (Zomato/Swiggy style) — restaurant/customer/delivery partner/order entities, menu management, order placement & status transitions, APIs, DB structure, partner assignment, concurrent requests, race conditions, order-state consistency, and scaling.",
              },
              {
                num: "R4",
                subLabel: "Managerial Round (Day 3)",
                text: "Past projects, technical decisions, ownership and responsibilities, difficult production problems, team collaboration, career goals, and behavioral situations.",
              },
            ],
          },
        ],
      },
      {
        id: "sn4-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: ServiceNow IC2 Software Engineer | Interview Experience | Selected (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/servicenow-ic2-software-engineer-interview-experience-selected",
          },
        ],
      },
    ],
  },

  // 5. Senior Software Engineer (IC3), Bengaluru, 6 YOE, Selected
  {
    ...LOGO,
    filename: "ServiceNow_IC3_Interview_Experience_1.pdf",
    logoSub: "IC3 SENIOR",
    headerShort: "IC3  EXP 1",
    pdfSubject: "ServiceNow Senior Software Engineer IC3 Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  ServiceNow Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  ServiceNow Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SERVICENOW IC3",
    title: "ServiceNow IC3 Interview Experience 1",
    subtitle: "Senior Software Engineer (IC3, Bengaluru, 6 YOE)  |  3 Rounds  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  3 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "IC3 Senior", label: "ROLE" },
      { value: "6 YOE", label: "EXPERIENCE" },
      { value: "Bengaluru", label: "LOCATION" },
      { value: "Selected", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported ServiceNow IC3 selection experience. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sn5-q", num: "01", label: "All 3 Interview Rounds", meta: "3 Rounds", isActual: true },
      { id: "sn5-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sn5-q",
        num: "1",
        title: "All 3 Rounds — Questions & Scope",
        subtitle: "Applied via careers portal; two DSA rounds and a managerial round",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "DSA Round 1",
                text: "Brief discussion of work experience and recent projects. Coding: a variant of Maximum Sum Combination with an additional twist (exact twist not recalled).",
              },
              {
                num: "R2",
                subLabel: "DSA Round 2 (initially scheduled as System Design)",
                text: "Q1: Max Consecutive Ones II. Q2: LRU Cache, with follow-up questions on concurrency, locking, and related production concepts.",
              },
              {
                num: "R3",
                subLabel: "Managerial Round",
                text: "Recent projects, experience working with AI, behavioral questions, and hypothetical workplace situations.",
              },
            ],
          },
        ],
      },
      {
        id: "sn5-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: ServiceNow | Senior Software Engineer (IC3) | Bengaluru | 6 YOE (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/servicenow-senior-software-engineer-ic3-bengaluru-6-yoe",
          },
        ],
      },
    ],
  },
];
