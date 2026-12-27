/**
 * Samsung Interview Experiences (1 unique PDF)
 * SDE-1 (1 — FREE)
 * Simple English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO = {
  companyName: "Samsung",
  logoChar: "S",
  brandA: "SAM",
  brandB: "SUNG",
  headerPrefix: "SAMSUNG",
};

export const SAMSUNG_DOCS = [
  // 1. SDE-1 (Bangalore, On-Campus) — OA + 2 Technical Rounds (FREE — 1st Samsung PDF)
  {
    ...LOGO,
    filename: "Samsung_SDE_1_Interview_Experience_1.pdf",
    logoSub: "SDE-1 CAMPUS",
    headerShort: "SDE-1  EXP 1",
    pdfSubject: "Samsung SDE-1 Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Samsung Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Samsung Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  SAMSUNG SDE-1",
    title: "Samsung SDE-1 Interview Experience 1",
    subtitle: "SDE-1 (Bangalore, On-Campus)  |  OA + 2 Tech Rounds  |  Medium",
    reportTypeBadge: "PUBLIC REPORT  |  3 STAGES  |  MEDIUM",
    coverStats: [
      { value: "SDE-1", label: "ROLE" },
      { value: "Bangalore", label: "LOCATION" },
      { value: "Medium", label: "DIFFICULTY" },
      { value: "On-Campus", label: "DRIVE" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Samsung on-campus SDE-1 interview. Candidate solution approaches are removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "sm1-q", num: "01", label: "OA & Technical Rounds", meta: "3 Stages", isActual: true },
      { id: "sm1-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "sm1-q",
        num: "1",
        title: "OA, Round 1 & Round 2 — Questions & Scope",
        subtitle: "Graph/DP online test followed by DP, Binary Trees, OS, and DBMS",
        isActual: true,
        badge: "3 STAGES",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "OA",
                subLabel: "Online Assessment (90 min, Pearson / AMCAT)",
                text: "Two advanced problem-solving questions under tight time limits: (1) graph traversal with strict matrix constraints, and (2) dynamic programming optimization with multiple hidden test cases.",
              },
              {
                num: "R1",
                subLabel: "Technical Round 1 (60 min, CodeSignal)",
                text: "Coding: Word Break. Follow-up discussion topics: backtracking and recursion patterns, top-down vs bottom-up DP trade-offs, and space complexity optimization.",
              },
              {
                num: "R2",
                subLabel: "Technical Round 2 (60 min, Zoom)",
                text: "Coding: Lowest Common Ancestor of a Binary Tree II (including tree paths and traversal discussion). Core CS — OS: process vs threads, deadlocks, virtual memory. DBMS: B+ Tree indexing, ACID properties, and normalization.",
              },
            ],
          },
        ],
      },
      {
        id: "sm1-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Samsung Software Engineer (SDE-1) Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/samsung-software-engineer-sde-1-interview-experience",
          },
        ],
      },
    ],
  },
];
