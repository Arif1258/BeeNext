/**
 * JPMorgan Chase Interview Experiences (2 unique PDFs)
 * SDE-II (1 — FREE), Senior Data Engineer / SE-II (1)
 * Simple English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO = {
  companyName: "JPMorgan Chase",
  logoChar: "J",
  brandA: "JPMORGAN",
  brandB: "CHASE",
  headerPrefix: "JPMORGAN",
};

export const JPMORGAN_CHASE_DOCS = [
  // 1. SDE II — 4 Broad Technical Rounds (FREE — 1st JPMorgan Chase PDF)
  {
    ...LOGO,
    filename: "JPMorgan_Chase_SDE_2_Interview_Experience_1.pdf",
    logoSub: "SDE-II",
    headerShort: "SDE-II  EXP 1",
    pdfSubject: "JPMorgan Chase SDE II Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  JPMorgan Chase Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  JPMorgan Chase Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  JPMORGAN SDE-II",
    title: "JPMorgan Chase SDE-II Interview Experience 1",
    subtitle: "SDE II  |  4 Rounds (HM, VPs & Senior VP)  |  Broad Tech + AI/RAG",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  BROAD SCOPE",
    coverStats: [
      { value: "SDE II", label: "ROLE" },
      { value: "4 Rounds", label: "HM / VP / SVP" },
      { value: "CS + AI/RAG", label: "FOCUS" },
      { value: "Not Stated", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported JPMorgan Chase SDE II interview. Interview year, candidate answers, and complexity hints are omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "jp1-q", num: "01", label: "All 4 Interview Rounds", meta: "4 Rounds", isActual: true },
      { id: "jp1-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "jp1-q",
        num: "1",
        title: "All 4 Rounds — Questions & Scope",
        subtitle: "Breadth across DSA, Python, DB scaling, Kubernetes, security, and RAG",
        isActual: true,
        badge: "4 ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "System Design, DB Scaling, Python & DSA",
                text: "End-to-end design of a past application (components, DB, request flow, key decisions). Large table (user_id | region): optimize lookup queries via indexing, then follow-ups on partitioning, sharding, replication, shard keys, and trade-offs. Python/OS: multithreading vs multiprocessing, HTTP method differences, garbage collection, deadlocks. DSA: maximum-sum contiguous subarray (Kadane's problem).",
              },
              {
                num: "R2",
                subLabel: "Concurrency, Python, Data Structures & Managerial",
                text: "Parallelism vs concurrency; Python mutable vs immutable objects; real-world practical uses of a stack (with LIFO follow-ups); two logical puzzles; managerial questions (why switch, whether discussed with current manager).",
              },
              {
                num: "R3",
                subLabel: "Resume, AI / RAG & Security",
                text: "Explain an end-to-end RAG pipeline (Documents -> Chunking -> Embeddings -> Storage -> Retrieval -> LLM), including chunk size, embedding storage, retrieval, text/image preprocessing, and DB retrieval. Also: LangChain and LangGraph, Skills vs Agents, Accuracy/Precision/Recall, Authentication vs Authorization, and token-based access.",
              },
              {
                num: "R4",
                subLabel: "Python, DSA, Sorting & Distributed Systems",
                text: "Python: can a list be stored inside a tuple, and what happens if modified? DSA: find K largest elements in an array; explain Merge Sort. Systems: CAP theorem, Python memory cleanup, Kubernetes scaling, scaling applications for higher traffic, and past systems built.",
              },
            ],
          },
        ],
      },
      {
        id: "jp1-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: JPMorgan Chase SDE II Interview Experience (2026) (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/jpmorgan-chase-sde-ii-interview-experience-2026",
          },
        ],
      },
    ],
  },

  // 2. Senior Data Engineer / SE-II (Hyderabad, 5.5 YOE, Offer Accepted — CTC stripped)
  {
    ...LOGO,
    filename: "JPMorgan_Chase_Senior_DE_Interview_Experience_1.pdf",
    logoSub: "SR DATA ENG",
    headerShort: "SR DE  EXP 1",
    pdfSubject: "JPMorgan Chase Senior Data Engineer Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  JPMorgan Chase Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  JPMorgan Chase Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  JPMORGAN DATA ENG",
    title: "JPMorgan Chase Senior DE Interview Experience 1",
    subtitle: "Senior Data Engineer / SE-II (Hyderabad, 5.5 YOE)  |  Offer Accepted",
    reportTypeBadge: "PUBLIC REPORT  |  3 STAGES  |  ACCEPTED",
    coverStats: [
      { value: "Senior DE", label: "ROLE" },
      { value: "5.5 YOE", label: "EXPERIENCE" },
      { value: "Hyderabad", label: "LOCATION" },
      { value: "Accepted", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported JPMorgan Chase Senior Data Engineer offer (compensation details and algorithm hints omitted). Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "jp2-q", num: "01", label: "Screening, Spark, AWS & ETL", meta: "3 Stages", isActual: true },
      { id: "jp2-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "jp2-q",
        num: "1",
        title: "Pre-Screen, R1 & R2 — Questions & Scope",
        subtitle: "PySpark cluster sizing, SQL window queries, AWS/Databricks, and ETL design",
        isActual: true,
        badge: "ACCEPTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "S1",
                subLabel: "Recruiter Pre-Screen",
                text: "Experience, current work (PySpark, SQL, Python, AWS, Databricks), and expectations from the role.",
              },
              {
                num: "R1",
                subLabel: "Python, Spark & SQL (2 Interviewers)",
                text: "Python DSA: Longest Substring Without Repeating Characters (asked to explain multiple approaches). Apache Spark: architecture, driver and executors, jobs/stages/tasks, what happens internally on job submit, PySpark joins, Spark optimization, SQL aggregations, and window functions. Scenario: design a Spark cluster to process ~100 GB of data (worker nodes, executor memory/cores, partitions, parallelism, data skew/characteristics, changing assumptions).",
              },
              {
                num: "R2",
                subLabel: "AWS, Databricks, SQL & ETL Design (In-Person, 3 Interviewers)",
                text: "Prior architecture walkthrough (ServiceNow -> AWS Lambda -> Databricks onboarding/provisioning): follow-ups on Terraform, authentication, service connections, resource provisioning, and failure handling. SQL: (1) employees earning above average salary, (2) highest-paid employee in each department. ETL design: Source -> Ingestion -> Transformation -> Storage under higher volume and failure scenarios.",
              },
            ],
          },
        ],
      },
      {
        id: "jp2-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: JPMorgan Chase Senior Data Engineer Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/jpmorgan-chase-senior-data-engineer-interview-experience",
          },
        ],
      },
    ],
  },
];
