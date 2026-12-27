/**
 * Uber Interview Experiences (5 unique PDFs)
 * Software Engineer (2 — 1st FREE), SDE-2 / SDE-II (3)
 * Simple English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO = {
  companyName: "Uber",
  logoChar: "U",
  brandA: "UB",
  brandB: "ER",
  headerPrefix: "UBER",
};

export const UBER_DOCS = [
  // 1. Software Engineer (San Francisco) — Offer Accepted (FREE — 1st Uber PDF)
  {
    ...LOGO,
    filename: "Uber_SWE_Interview_Experience_1.pdf",
    logoSub: "SWE (SF)",
    headerShort: "SWE  EXP 1",
    pdfSubject: "Uber Software Engineer Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Uber Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Uber Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  UBER SWE",
    title: "Uber SWE Interview Experience 1",
    subtitle: "Software Engineer (San Francisco)  |  OA + 3 Tech + Behavioral  |  Accepted",
    reportTypeBadge: "PUBLIC REPORT  |  5 STAGES  |  ACCEPTED",
    coverStats: [
      { value: "SWE", label: "ROLE" },
      { value: "San Francisco", label: "LOCATION" },
      { value: "Average", label: "DIFFICULTY" },
      { value: "Accepted", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Uber SWE offer experience. Algorithm hints are removed. Related problems listed are candidate-recommended practice items, not confirmed verbatim questions. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ub1-q", num: "01", label: "OA, Tech & Behavioral Rounds", meta: "5 Stages", isActual: true },
      { id: "ub1-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ub1-q",
        num: "1",
        title: "OA, Technical & Behavioral Rounds",
        subtitle: "Heavy graph problem-solving focus across three technical interviews",
        isActual: true,
        badge: "ACCEPTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "OA",
                subLabel: "Online Assessment",
                text: "Initial screening round testing general DSA problem-solving before entering the interview loop.",
              },
              {
                num: "R1-R3",
                subLabel: "Three Technical Rounds (Graph Focus)",
                text: "Interviewers evaluated both arriving at a working solution and iterating to improve it. Related graph practice problems cited by the candidate: Cheapest Flights Within K Stops, Word Ladder II, Course Schedule II, Rotten Oranges, and Number of Islands II.",
              },
              {
                num: "R4",
                subLabel: "Behavioral Discussion",
                text: "Non-coding discussion focused on past work. Reported question: Tell me about a time you succeeded (situation, personal contribution, final outcome).",
              },
            ],
          },
        ],
      },
      {
        id: "ub1-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Uber Software Engineer Interview Experience (San Francisco) (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/uber-software-engineer-interview-experience-san-francisco",
          },
        ],
      },
    ],
  },

  // 2. Uber Freight SWE3 — 4.5+ YOE, 3 Rounds (DSA, LLD, HLD), Waiting
  {
    ...LOGO,
    filename: "Uber_Freight_SWE3_Interview_Experience_1.pdf",
    logoSub: "FREIGHT SWE3",
    headerShort: "SWE3  EXP 1",
    pdfSubject: "Uber Freight SWE3 Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Uber Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Uber Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  UBER FREIGHT",
    title: "Uber Freight SWE3 Interview Experience 1",
    subtitle: "Uber Freight SWE3 (4.5+ YOE)  |  3 Rounds (DSA, LLD, HLD)  |  Waiting",
    reportTypeBadge: "PUBLIC REPORT  |  3 ROUNDS  |  WAITING",
    coverStats: [
      { value: "SWE3", label: "ROLE" },
      { value: "4.5+ YOE", label: "EXPERIENCE" },
      { value: "3 Rounds", label: "DSA / LLD / HLD" },
      { value: "Pending", label: "STATUS" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Uber Freight SWE3 interview. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ub2-q", num: "01", label: "All 3 Interview Rounds", meta: "3 Rounds", isActual: true },
      { id: "ub2-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ub2-q",
        num: "1",
        title: "All 3 Rounds — Questions & Scope",
        subtitle: "Structured loop testing linear-time algorithms, clean OOP, and HLD",
        isActual: true,
        badge: "WAITING",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "DSA — Maximum Comfortable Riders",
                text: "Given N riders, rider i is comfortable in a group only if the number of OTHER riders in the group is between L[i] and H[i]. Find the maximum number of riders that can be selected while satisfying everyone's condition. Expected time complexity: O(N), with proof explaining why it stays linear.",
              },
              {
                num: "R2",
                subLabel: "Low-Level Design — Basic File System",
                text: "Design a basic file system supporting: mkdir (create directory), ls (list files/directories), touch (create file), cd (change directory), pwd (current path), and rm (delete file/directory). Focus on entities, hierarchy, parent-child relationships, and clean extensible class design (full code not required).",
              },
              {
                num: "R3",
                subLabel: "System Design (HLD) — Distributed URL Shortener",
                text: "Design a distributed URL shortener: requirements and APIs (create, redirect), short-code generation, database selection, caching, collision handling, expiration, sharding, scalability, and high availability under rising traffic.",
              },
            ],
          },
        ],
      },
      {
        id: "ub2-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Uber Freight SWE3 Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/uber-freight-swe3-interview-experience",
          },
        ],
      },
    ],
  },

  // 3. SDE-2 Backend Engineer — Direct Portal, 6 Rounds, Not Cleared
  {
    ...LOGO,
    filename: "Uber_SDE_2_Interview_Experience_1.pdf",
    logoSub: "SDE-2 BACKEND",
    headerShort: "SDE-2  EXP 1",
    pdfSubject: "Uber SDE-2 Backend Engineer Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Uber Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Uber Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  UBER SDE-2",
    title: "Uber SDE-2 Interview Experience 1",
    subtitle: "SDE-2 Backend (~3y5m, Portal)  |  6 Rounds  |  Not Cleared",
    reportTypeBadge: "PUBLIC REPORT  |  6 ROUNDS  |  NOT CLEARED",
    coverStats: [
      { value: "SDE-2", label: "ROLE" },
      { value: "3y 5m", label: "EXPERIENCE" },
      { value: "6 Rounds", label: "FULL LOOP" },
      { value: "Not Cleared", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Uber SDE-2 Backend loop. Algorithm hints and candidate approaches are removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ub3-q", num: "01", label: "All 6 Interview Rounds", meta: "6 Rounds", isActual: true },
      { id: "ub3-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ub3-q",
        num: "1",
        title: "All 6 Rounds — Questions & Scope",
        subtitle: "Applied via careers portal without referral",
        isActual: true,
        badge: "NOT CLEARED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Recruiter Screening",
                text: "Current role and responsibilities, reason for switching, projects, backend vs frontend experience, and tech stack.",
              },
              {
                num: "R2",
                subLabel: "DSA Phone Screen — Shortest Job First (SJF)",
                text: "Given jobs with arrival times and execution times, determine processing order using Shortest Job First scheduling. Follow-ups: idle periods when no job is available, multiple jobs arriving together, and time complexity.",
              },
              {
                num: "R3",
                subLabel: "Onsite DSA — Hit Counter Variation",
                text: "Design a data structure supporting put(element), getCount(element), and getTotalCount() (total across all elements), keeping each operation efficient as event volume grows.",
              },
              {
                num: "R4",
                subLabel: "System Design (HLD) — Real-Time Food Delivery Tracking",
                text: "Design an Uber Eats-like tracking system: placing orders, assigning delivery partners, live partner location tracking, updated ETA, and order/delivery status changes. Follow-ups: frequent updates from many partners, real-time comms, current vs historical location storage, high write throughput, bottlenecks, and peak scaling.",
              },
              {
                num: "R5",
                subLabel: "Onsite DSA — Interval Booking",
                text: "My Calendar III.",
              },
              {
                num: "R6",
                subLabel: "Behavioral",
                text: "Conflict resolution, most challenging project, receiving critical feedback, shipping a suboptimal solution under time pressure, and difficult collaboration or ownership situations.",
              },
            ],
          },
        ],
      },
      {
        id: "ub3-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Uber SDE 2 Backend Engineer Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/uber-sde-2-backend-engineer-interview-experience",
          },
        ],
      },
    ],
  },

  // 4. SDE-2 — Referral, 6 Rounds, Rejected (year omitted)
  {
    ...LOGO,
    filename: "Uber_SDE_2_Interview_Experience_2.pdf",
    logoSub: "SDE-2",
    headerShort: "SDE-2  EXP 2",
    pdfSubject: "Uber SDE-2 Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Uber Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Uber Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  UBER SDE-2",
    title: "Uber SDE-2 Interview Experience 2",
    subtitle: "SDE-2 (Referral)  |  6 Rounds (Recruiter, Phone, 2 DSA, HLD, Behavioral)  |  Rejected",
    reportTypeBadge: "PUBLIC REPORT  |  6 ROUNDS  |  REJECTED",
    coverStats: [
      { value: "SDE-2", label: "ROLE" },
      { value: "Referral", label: "SOURCE" },
      { value: "6 Rounds", label: "FULL LOOP" },
      { value: "Rejected", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Uber SDE-2 interview. Interview year is omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ub4-q", num: "01", label: "All 6 Interview Rounds", meta: "6 Rounds", isActual: true },
      { id: "ub4-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ub4-q",
        num: "1",
        title: "All 6 Rounds — Questions & Scope",
        subtitle: "Cleared recruiter, phone screen, R3 DSA, and behavioral; rejected after R4/R5",
        isActual: true,
        badge: "REJECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Recruiter Screening",
                text: "Current role and experience, reason for switching, projects, backend vs frontend background, and technologies used.",
              },
              {
                num: "R2",
                subLabel: "Business Phone Screen — DSA (60 min)",
                text: "First Unique Number.",
              },
              {
                num: "R3",
                subLabel: "Onsite DSA — Design Hit Counter Variation",
                text: "Implement put(element), getCount(element), and getTotalCount() (total count across all elements), and explain expected complexity.",
              },
              {
                num: "R4",
                subLabel: "System Design (HLD) — AI Chat Application",
                text: "Design a chat application similar to Gemini: start a new chat, continue an existing conversation, manage previous conversations, and handle related chat requirements.",
              },
              {
                num: "R5",
                subLabel: "Onsite DSA — Interval Booking",
                text: "My Calendar I.",
              },
              {
                num: "R6",
                subLabel: "Behavioral",
                text: "Conflict and resolution, most challenging project, receiving critical feedback, writing suboptimal code under time pressure, and collaboration scenarios.",
              },
            ],
          },
        ],
      },
      {
        id: "ub4-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Uber | SDE 2 | Interview Experience | 2026 | Rejected (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/uber-sde-2-interview-experience-2026-rejected",
          },
        ],
      },
    ],
  },

  // 5. SDE-II LLD — Premium Cab Hailing (Uber Black)
  {
    ...LOGO,
    filename: "Uber_SDE_2_Interview_Experience_3.pdf",
    logoSub: "SDE-II LLD",
    headerShort: "SDE-II  LLD",
    pdfSubject: "Uber SDE-II LLD Interview Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  Uber Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Uber Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  UBER SDE-II",
    title: "Uber SDE-2 Interview Experience 3",
    subtitle: "SDE-II LLD Round  |  Design Uber Black (Premium Cab Hailing)  |  Pending",
    reportTypeBadge: "PUBLIC REPORT  |  LLD ROUND  |  PENDING",
    coverStats: [
      { value: "SDE-II", label: "ROLE" },
      { value: "LLD", label: "ROUND TYPE" },
      { value: "100K Drivers", label: "SCALE" },
      { value: "Pending", label: "STATUS" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Uber SDE-II LLD interview. Specific design-pattern hints and concurrency solutions are removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ub5-q", num: "01", label: "Core Prompt & Follow-Ups", meta: "LLD", isActual: true },
      { id: "ub5-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ub5-q",
        num: "1",
        title: "Design Uber Black — Prompt & Follow-Ups",
        subtitle: "Focused on handling concurrency and changing requirements cleanly",
        isActual: true,
        badge: "LLD ROUND",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Core Requirement — Premium Cab Hailing",
                text: "Design Uber Black with core entities (Rider, Driver, Vehicle, Trip). Support registering drivers, accepting ride requests, and allocating the nearest available cab of the requested type.",
              },
              {
                num: "F1",
                subLabel: "Follow-Up 1 — Concurrent Requests",
                text: "What if two riders request a cab at the exact same time? Ensure the same driver can never be assigned to two riders, and handle the Available -> Assigned state transition safely.",
              },
              {
                num: "F2",
                subLabel: "Follow-Up 2 — Changing Allocation Rules",
                text: "What if the business wants to assign the highest-rated driver instead of the nearest available driver? Keep allocation logic flexible as rules change.",
              },
              {
                num: "F3",
                subLabel: "Follow-Up 3 — Lifecycle, Pricing & Scale",
                text: "Model the trip lifecycle (Requested -> Assigned -> Started -> Completed / Cancelled). Handle surge pricing, driver rejections, and scaling the design to roughly 100K drivers.",
              },
            ],
          },
        ],
      },
      {
        id: "ub5-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Uber SDE-II LLD Interview Experience: Premium Cab Hailing (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/uber-sde-ii-lld-interview-experience-premium-cab-hailing",
          },
        ],
      },
    ],
  },
];
