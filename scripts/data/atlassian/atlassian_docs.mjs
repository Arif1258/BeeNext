/**
 * Atlassian Interview Experiences (2 unique PDFs)
 * SDE-2 (2 — 1st FREE)
 * Simple English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO = {
  companyName: "Atlassian",
  logoChar: "A",
  brandA: "ATLA",
  brandB: "SSIAN",
  headerPrefix: "ATLASSIAN",
};

export const ATLASSIAN_DOCS = [
  // 1. SDE-2 India — 6 Rounds, Offer (FREE — 1st Atlassian PDF)
  {
    ...LOGO,
    filename: "Atlassian_SDE_2_Interview_Experience_1.pdf",
    logoSub: "SDE-2 INDIA",
    headerShort: "SDE-2  EXP 1",
    pdfSubject: "Atlassian SDE-2 Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Atlassian Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Atlassian Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ATLASSIAN SDE-2",
    title: "Atlassian SDE-2 Interview Experience 1",
    subtitle: "SDE-2 (India, 5 YOE)  |  6 Rounds (Karat, DS, Code Design, HLD, HM, Values)  |  Offer",
    reportTypeBadge: "PUBLIC REPORT  |  6 ROUNDS  |  OFFER",
    coverStats: [
      { value: "SDE-2", label: "ROLE" },
      { value: "5 YOE", label: "EXPERIENCE" },
      { value: "6 Rounds", label: "FULL LOOP" },
      { value: "Offer", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Atlassian SDE-2 offer. Algorithm hints and candidate solutions are omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "at1-q", num: "01", label: "All 6 Interview Rounds", meta: "6 Rounds", isActual: true },
      { id: "at1-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "at1-q",
        num: "1",
        title: "All 6 Rounds — Questions & Scope",
        subtitle: "Applied via careers portal; full loop led to committee approval and team match",
        isActual: true,
        badge: "OFFER",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Karat Interview (60 min) — 4 System Design + Coding",
                text: "SD1: Friend count on Facebook-like posts (USER & USER_RELATIONSHIP tables; scale past Facebook). SD2: Collaborative Google Docs editor where one server handles one doc; critique permanent round-robin assignment across fixed servers. SD3: Pick strong vs eventual consistency for (a) video metadata API (<20ms), (b) click analytics, (c) banking deposits/payments. SD4: Find missing request IDs using a full-request DB and ~500 server logs of successful IDs. Coding: wrap words into lines of fixed width (related to Minimum Cost to Separate Sentence Into Rows) + 1 follow-up.",
              },
              {
                num: "R2",
                subLabel: "Data Structures (60 min) — Service Network Latency",
                text: "Given N services and directed weighted edges [u, v, latency_ms], answer Q queries for minimum latency from service X to service Y. Follow-ups: why standard DFS and BFS are unsuitable, alternative approaches, and time complexity.",
              },
              {
                num: "R3",
                subLabel: "Code Design (60 min, TDD) — Support Agent Ratings",
                text: "Build a customer support ticketing rating module (scale 1-5): accept a rating for an agent; display all agents sorted by average rating descending; extend to find the best-performing agents per month. Evaluated with a Test-Driven Development (TDD) workflow.",
              },
              {
                num: "R4",
                subLabel: "System Design (60 min) — Tagging Management Service",
                text: "Design a centralized, product-agnostic tagging service across Jira issues, Confluence pages, and Bitbucket PRs (easy onboarding for new products). Support add/remove/update tags, list all items per tag, and a popular-tags dashboard. Topics: API spec, DB schema, SQL vs NoSQL, protocols, SQS vs RabbitMQ vs Kafka, and rate limiting.",
              },
              {
                num: "R5-R6",
                subLabel: "Managerial (60 min) & Values (45 min)",
                text: "R5: Past experience, professional background, and situational/managerial questions. R6: Behavioral questions mapped to Atlassian's core values.",
              },
            ],
          },
        ],
      },
      {
        id: "at1-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Atlassian | SDE-2 | India | Offer (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/atlassian-sde-2-india-offer",
          },
        ],
      },
    ],
  },

  // 2. SDE-2 — DSA, AI-Assisted LLD, HLD, Managerial, Values
  {
    ...LOGO,
    filename: "Atlassian_SDE_2_Interview_Experience_2.pdf",
    logoSub: "SDE-2 LOOP",
    headerShort: "SDE-2  EXP 2",
    pdfSubject: "Atlassian SDE-2 Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Atlassian Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Atlassian Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  ATLASSIAN SDE-2",
    title: "Atlassian SDE-2 Interview Experience 2",
    subtitle: "SDE-2  |  6 Rounds (Screen, AI LLD, DSA, HLD, HM, Values)  |  Pending HC",
    reportTypeBadge: "PUBLIC REPORT  |  6 ROUNDS  |  PENDING",
    coverStats: [
      { value: "SDE-2", label: "ROLE" },
      { value: "6 Rounds", label: "60/45 MIN" },
      { value: "AI Agent LLD", label: "NEW FORMAT" },
      { value: "Pending", label: "STATUS" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Atlassian SDE-2 interview. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "at2-q", num: "01", label: "All 6 Interview Rounds", meta: "6 Rounds", isActual: true },
      { id: "at2-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "at2-q",
        num: "1",
        title: "All 6 Rounds — Questions & Scope",
        subtitle: "Included an AI-Agent-assisted LLD round inside a large existing codebase",
        isActual: true,
        badge: "PENDING HC",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Technical Screening (60 min, SDE-2) — Elimination",
                text: "Part 1 (DSA): implement a logging system that accepts logs and supports filtering, validation, and sorting. Part 2 (HLD): quickly sketch the high-level architecture of the same logging service (DBs, caching, microservices, load balancers).",
              },
              {
                num: "R2",
                subLabel: "AI-Assisted LLD (60 min, SDE-2)",
                text: "Given a large codebase with an AI Agent, add new APIs and write tests to verify them. Follow-ups: concurrency, locking, and thread safety. Evaluated on navigating the codebase with AI, prompting clearly, implementing cleanly, and testing.",
              },
              {
                num: "R3",
                subLabel: "DSA (60 min, SDE-2)",
                text: "Main problem similar to Find Median of an Unsorted Array. Follow-up: Median of a Row-Wise Sorted Matrix.",
              },
              {
                num: "R4",
                subLabel: "High-Level Design (60 min, Principal SDE)",
                text: "Design a Top-K system (like top 10 videos/posts/tweets on YouTube, Facebook, or Twitter). Follow-up: Layer 4 vs Layer 7 load balancers and how they map to the OSI model.",
              },
              {
                num: "R5-R6",
                subLabel: "Managerial (60 min, EM) & Values (45 min, PM)",
                text: "R5 (STAR format): 4 questions covering Leadership, Operational Excellence, Organizational Impact, and Outcomes. R6 (STAR format): 5 questions mapped to Atlassian's five company values (technical or non-technical examples accepted).",
              },
            ],
          },
        ],
      },
      {
        id: "at2-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Atlassian SDE 2 Interview Experience | DSA, AI LLD, HLD & Managerial Rounds (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/atlassian-sde-2-interview-experience-dsa-ai-lld-hld-managerial-rounds",
          },
        ],
      },
    ],
  },
];
