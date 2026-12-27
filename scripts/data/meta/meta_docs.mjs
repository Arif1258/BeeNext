/**
 * Meta Interview Experiences (1 unique PDF)
 * Data Engineer (1 — FREE)
 * Simple English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO = {
  companyName: "Meta",
  logoChar: "M",
  brandA: "ME",
  brandB: "TA",
  headerPrefix: "META",
};

export const META_DOCS = [
  // 1. Data Engineer (London) — 4 Rounds, Not Selected (FREE — 1st Meta PDF)
  {
    ...LOGO,
    filename: "Meta_Data_Engineer_Interview_Experience_1.pdf",
    logoSub: "DATA ENG",
    headerShort: "DE  EXP 1",
    pdfSubject: "Meta Data Engineer Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Meta Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Meta Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  META DATA ENG",
    title: "Meta Data Engineer Interview Experience 1",
    subtitle: "Data Engineer (London, Referral)  |  4 Rounds (SQL, 2 Design, Behavioral)  |  No Offer",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  NOT SELECTED",
    coverStats: [
      { value: "Data Eng", label: "ROLE" },
      { value: "London", label: "LOCATION" },
      { value: "4 Rounds", label: "SQL / SD / BEH" },
      { value: "No Offer", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Meta Data Engineer interview. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "mt1-q", num: "01", label: "All 4 Interview Rounds", meta: "4 Rounds", isActual: true },
      { id: "mt1-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "mt1-q",
        num: "1",
        title: "All 4 Rounds — Questions & Scope",
        subtitle: "Balanced evaluation across SQL querying, data-system design, and behavioral",
        isActual: true,
        badge: "4 ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Dedicated SQL Round (8 Reported Topics)",
                text: "Write queries and explain logic step-by-step for: (1) Second Highest Salary; (2) Top 3 Products by Revenue in Each Category; (3) Daily Active Users; (4) Consecutive Login Days; (5) User Retention Rate; (6) Running Total of Transactions; (7) Duplicate Records Detection; (8) Department-Wise Employee Ranking.",
              },
              {
                num: "R2-R3",
                subLabel: "Two Data Design Rounds",
                text: "Open-ended data engineering design problems (exact schemas not recalled). Focused on structuring the solution, comparing approaches and trade-offs, and clearly justifying every design choice.",
              },
              {
                num: "R4",
                subLabel: "Behavioral Round",
                text: "Situational questions on working with teammates, technical decisions made in past work, and handling project challenges.",
              },
            ],
          },
        ],
      },
      {
        id: "mt1-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Meta Data Engineer Interview Experience (London) (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/meta-data-engineer-interview-experience-london",
          },
        ],
      },
    ],
  },
];
