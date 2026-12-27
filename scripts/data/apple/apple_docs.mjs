/**
 * Apple Interview Experiences (6 unique PDFs)
 * Internship (3 — 1st FREE), SDE-1 (1), Java/Spring Boot (1), SDE-3 (1)
 * Simple English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO_DEFAULTS = {
  companyName: "Apple",
  logoChar: "A",
  brandA: "APP",
  brandB: "LE",
  headerPrefix: "APPLE",
};

export const APPLE_DOCS = [
  // 1. Software Engineering Intern (FREE — 1st Apple PDF)
  {
    ...LOGO_DEFAULTS,
    filename: "Apple_Intern_Interview_Experience_1.pdf",
    logoSub: "SWE INTERN TRACK",
    headerShort: "INTERN  EXP 1",
    pdfSubject: "Apple Intern Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Apple Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Apple Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  APPLE INTERNSHIP",
    title: "Apple Intern Interview Experience 1",
    subtitle: "Software Engineering Intern  |  2 Rounds (Tech + Managerial/HR)  |  Offer",
    reportTypeBadge: "PUBLIC REPORT  |  2 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "SWE Intern", label: "ROLE" },
      { value: "2 x 50 min", label: "ROUNDS" },
      { value: "4 DSA + CS", label: "TECH + BEHAVIOR" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Apple Software Engineering Intern interview (2 rounds, offer received). Zero answers, solutions, or hints. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ap1-r1", num: "01", label: "Round 1: DSA & CS Fundamentals (~50 min)", meta: "14 Qs", isActual: true },
      { id: "ap1-r2", num: "02", label: "Round 2: Collaboration, Invention & Results", meta: "13 Qs", isActual: true },
      { id: "ap1-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ap1-r1",
        num: "1",
        title: "Round 1 — Technical Elimination (~50 min)",
        subtitle: "Major project discussion, 4 live DSA questions, complexity, OS, and CN",
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "Project", text: "Explain one major project: architecture, DB design, authentication, challenges, debugging, query optimization, and data consistency." },
              { num: "Q2", subLabel: "DSA 1", text: "Search in a Rotated Sorted Array." },
              { num: "Q3", subLabel: "DSA 2", text: "Merge Overlapping Intervals." },
              { num: "Q4", subLabel: "DSA 3", text: "Longest Consecutive Sequence in an unsorted array." },
              { num: "Q5", subLabel: "DSA 4", text: "Implement Min Stack (push, pop, top, and getMin in O(1) time)." },
              { num: "Q6", subLabel: "Complexity", text: "Difference between auxiliary space and space complexity. Difference between O(n log n) and O(n^2) time." },
              { num: "Q7", subLabel: "OS", text: "What happens when multiple processes access shared resources? Process vs thread. Deadlock and its 4 necessary conditions." },
              { num: "Q8", subLabel: "CN", text: "What happens behind the scenes when a user opens a website? HTTP vs HTTPS. TCP 3-way handshake. Public vs private IP. How does a load balancer distribute requests?" },
            ],
          },
        ],
      },
      {
        id: "ap1-r2",
        num: "2",
        title: "Round 2 — Managerial + HR (~50 min)",
        subtitle: "Structured around Apple's three themes: Collaboration, Invention, and Results",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "bullets",
            items: [
              "Collaboration: tight-deadline teamwork; handling differing opinions; helping a teammate overcome a technical issue; keeping everyone aligned.",
              "Invention: introducing a new approach; improving a feature from user feedback; handling an initial solution that failed; deciding whether a new technical approach is worth building.",
              "Results: failing to reach an expected result; taking ownership unasked; prioritizing overlapping deadlines; proudest achievement; why Apple and what you want to learn.",
            ],
          },
        ],
      },
      {
        id: "ap1-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Apple Intern Interview Experience | 2026 (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/apple-intern-interview-experience-2026",
          },
        ],
      },
    ],
  },

  // 2. WTE Cellular Software & ML Intern
  {
    ...LOGO_DEFAULTS,
    filename: "Apple_Intern_Interview_Experience_2.pdf",
    logoSub: "WTE / ML INTERN",
    headerShort: "INTERN  EXP 2",
    pdfSubject: "Apple Intern Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Apple Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Apple Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  APPLE INTERNSHIP",
    title: "Apple Intern Interview Experience 2",
    subtitle: "WTE Cellular Software & ML Intern (Bengaluru, On-Campus)  |  Medium",
    reportTypeBadge: "PUBLIC REPORT  |  ON-CAMPUS  |  ML + PROJECTS",
    coverStats: [
      { value: "WTE / ML", label: "TEAM" },
      { value: "No OA", label: "RESUME FILTER" },
      { value: "45 min", label: "TECH ROUND" },
      { value: "Medium", label: "DIFFICULTY" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Apple WTE Cellular Software & ML Intern interview. Bit-trick solution hints have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ap2-q", num: "01", label: "Technical Round 1 (45 min, Webex)", meta: "8 Items", isActual: true },
      { id: "ap2-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ap2-q",
        num: "1",
        title: "Technical Round 1 — 45 min (Webex)",
        subtitle: "Resume-shortlisted (no OA); heavy focus on projects and ML fundamentals",
        isActual: true,
        badge: "ACTUAL ROUND",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "Coding", text: "Number of 1 Bits: Count the number of set bits in a 32-bit integer." },
              { num: "Q2", subLabel: "Project Deep Dive", text: "Explain design decisions, what you personally built, and challenges faced in your resume projects." },
              { num: "Q3", subLabel: "ML Fundamentals", text: "Precision vs recall, and where you used them in your projects." },
              { num: "Q4", subLabel: "Model Training", text: "Have you built or trained any ML model? Describe the model, your work, and its results." },
              { num: "Q5", subLabel: "Applied ML 1", text: "How would you speed up training on a very large dataset?" },
              { num: "Q6", subLabel: "Applied ML 2", text: "How would you handle data lost during training?" },
              { num: "Q7", subLabel: "Product Thinking", text: "What improvements would you suggest for Siri as a voice assistant?" },
              { num: "Q8", subLabel: "Debugging", text: "Describe difficulties faced in a project and how you found and fixed the root cause." },
            ],
          },
        ],
      },
      {
        id: "ap2-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Apple Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/apple-interview-experience",
          },
        ],
      },
    ],
  },

  // 3. Reliability Engineering IS&T Intern
  {
    ...LOGO_DEFAULTS,
    filename: "Apple_Intern_Interview_Experience_3.pdf",
    logoSub: "IS&T INTERN",
    headerShort: "INTERN  EXP 3",
    pdfSubject: "Apple Intern Interview Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  Apple Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Apple Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  APPLE INTERNSHIP",
    title: "Apple Intern Interview Experience 3",
    subtitle: "Reliability Engineering IS&T Intern  |  2 Rounds  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  2 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "IS&T Intern", label: "ROLE" },
      { value: "2 x 50 min", label: "ROUNDS" },
      { value: "4 DSA + CN", label: "ROUND 1" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Apple Reliability Engineering IS&T Intern selection process. Algorithm hints (min-heap, HashMap + DLL) have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ap3-r1", num: "01", label: "Round 1: CoderPad DSA & CS (~50 min)", meta: "6 Areas", isActual: true },
      { id: "ap3-r2", num: "02", label: "Round 2: Managerial & HR (~50 min)", meta: "3 Themes", isActual: true },
      { id: "ap3-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ap3-r1",
        num: "1",
        title: "Round 1 — Technical Elimination (~50 min, CoderPad)",
        subtitle: "Project intro, 4 DSA problems, complexity, and networking/hardware basics",
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "Project", text: "Explain one project: technical challenges, how you debugged issues, and project impact." },
              { num: "Q2", subLabel: "DSA 1", text: "Search X in a sorted array." },
              { num: "Q3", subLabel: "DSA 2", text: "Merge K Sorted Linked Lists (discuss basic and optimized approaches)." },
              { num: "Q4", subLabel: "DSA 3", text: "Combination Sum." },
              { num: "Q5", subLabel: "DSA 4", text: "LRU Cache." },
              { num: "Q6", subLabel: "Complexity", text: "What does O(1) space complexity mean? Difference between O(log n) and O(n)." },
              { num: "Q7", subLabel: "Networking & CPU Cache", text: "What happens when entering google.com in a browser (including recursive vs iterative DNS queries)? Why are communication protocols needed? TCP vs UDP. Caching basics. Differences between L1, L2, and L3 CPU caches." },
            ],
          },
        ],
      },
      {
        id: "ap3-r2",
        num: "2",
        title: "Round 2 — Managerial & HR (~50 min)",
        subtitle: "Behavioral stories framed around Collaboration, Invention, and Results",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "bullets",
            items: [
              "Collaboration: Working in a team with limited guidance and handling communication gaps while keeping work on track.",
              "Invention: Times you created a new idea or found a better way to solve a problem.",
              "Results: Handling setbacks and delivering meaningful outcomes. Offer received the next day.",
            ],
          },
        ],
      },
      {
        id: "ap3-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Apple Reliability Engineering IS&T Intern Interview Experience | Selected (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/apple-reliability-engineering-ist-intern-interview-experience-selected",
          },
        ],
      },
    ],
  },

  // 4. SDE-1 Fresher (Selected)
  {
    ...LOGO_DEFAULTS,
    filename: "Apple_SDE_1_Interview_Experience_1.pdf",
    logoSub: "SDE-1 TRACK",
    headerShort: "SDE-1  EXP 1",
    pdfSubject: "Apple SDE-1 Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Apple Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Apple Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  APPLE SDE-1",
    title: "Apple SDE-1 Interview Experience 1",
    subtitle: "Fresher  |  3 Rounds (DSA + Core CS, DBMS + Projects, HR)  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  3 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "SDE-1", label: "FRESHER" },
      { value: "3 Rounds", label: "TECH + HR" },
      { value: "1 DSA + CS", label: "HEAVY CORE CS" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Apple fresher SDE-1 interview (3 rounds, selected). BFS/DFS hints have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ap4-r1", num: "01", label: "Round 1: Coding & Core CS", meta: "CN + OS + OOP", isActual: true },
      { id: "ap4-r23", num: "02", label: "Round 2 (DBMS & Projects) & Round 3 (HR)", meta: "2 Rounds", isActual: true },
      { id: "ap4-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ap4-r1",
        num: "1",
        title: "Round 1 — Problem Solving & Core CS",
        subtitle: "Grid coding problem plus OOP, Networks, and OS",
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "Coding — Number of Enclaves", text: "Given an N x M grid of land (1) and water (0), find the number of land cells from which you cannot reach the grid boundary by moving through adjacent land cells. Handle boundary conditions." },
              { num: "Q2", subLabel: "OOP & Basics", text: "OOP concepts with practical applications. Give a real-life example of binary search." },
              { num: "Q3", subLabel: "Computer Networks", text: "TCP vs UDP. DNS and DHCP. What is a switch? How does a router work? Explain the TCP/IP model." },
              { num: "Q4", subLabel: "Operating Systems", text: "Process vs thread. What is deadlock and its necessary conditions? What is context switching?" },
              { num: "Q5", subLabel: "General CS", text: "What are microservices (project-linked)? Basic application security. Which CS area interests you most and why?" },
            ],
          },
        ],
      },
      {
        id: "ap4-r23",
        num: "2",
        title: "Round 2 (DBMS & Projects) & Round 3 (HR)",
        subtitle: "One project discussed for nearly 35 minutes",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q6", subLabel: "Round 2 — DBMS", text: "Normalization and its forms. Primary key vs Foreign key. How indexes improve query performance. ACID properties. Advantages of PostgreSQL." },
              { num: "Q7", subLabel: "Round 2 — Architecture & Projects", text: "What is MVC architecture? Project deep dive: stability, hardest part, alternative approaches considered, design justification, and behavior under different conditions." },
              { num: "Q8", subLabel: "Round 2 — Career & Behavioral", text: "Choosing between two opportunities; long-term goals; why Apple; other aspirational companies; interest in DevOps." },
              { num: "Q9", subLabel: "Round 3 — HR & Personality", text: "Major decisions that shaped your journey; handling differing approaches with a teammate; strengths and improvement areas; how friends describe you; handling team disagreements; why Apple." },
            ],
          },
        ],
      },
      {
        id: "ap4-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Apple | SDE-1 | Interview Experience | Fresher (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/apple-sde-1-interview-experience-fresher",
          },
        ],
      },
    ],
  },

  // 5. Java / Spring Boot Engineer
  {
    ...LOGO_DEFAULTS,
    filename: "Apple_Java_Spring_Boot_Interview_Experience_1.pdf",
    logoSub: "JAVA BACKEND",
    headerShort: "JAVA SE  EXP 1",
    pdfSubject: "Apple Java Spring Boot Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Apple Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Apple Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  APPLE BACKEND",
    title: "Apple Java Spring Boot Interview Experience 1",
    subtitle: "Java / Spring Boot Engineer  |  2 Rounds Completed (3 Pending)",
    reportTypeBadge: "PUBLIC REPORT  |  2 ROUNDS  |  ONGOING",
    coverStats: [
      { value: "Java / SB", label: "ROLE" },
      { value: "2 Done", label: "COMPLETED" },
      { value: "3 Pending", label: "UPCOMING" },
      { value: "Ongoing", label: "STATUS" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise summary of the first two completed rounds of an ongoing Apple Java/Spring Boot Engineer interview. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ap5-q", num: "01", label: "Completed Rounds (DSA + Design)", meta: "2 Rounds", isActual: true },
      { id: "ap5-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ap5-q",
        num: "1",
        title: "Completed Rounds — DSA, Java & Design",
        subtitle: "Three additional rounds were pending at the time of posting",
        isActual: true,
        badge: "ONGOING",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Round 1 — DSA & Backend",
                text: "Variation of Time Based Key-Value Store: store multiple values per key at different timestamps and efficiently fetch the right value for a requested timestamp. Followed by Java and Spring Boot backend questions tied to candidate experience.",
              },
              {
                num: "Q2",
                subLabel: "Round 2 — Code Review & LLD",
                text: "Review provided existing code and identify which design pattern could improve it, leading into a broader LLD discussion on class responsibilities and extensibility.",
              },
              {
                num: "Q3",
                subLabel: "Round 2 — HLD",
                text: "Design a Ticket Booking System. Cover overall architecture, APIs, data storage, booking flow, concurrency, and preventing double booking of the same seat.",
              },
            ],
          },
        ],
      },
      {
        id: "ap5-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Apple Java Spring Boot Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/apple-java-spring-boot-interview-experience",
          },
        ],
      },
    ],
  },

  // 6. SDE-3 (Java, Spring Boot, Kafka, Redis)
  {
    ...LOGO_DEFAULTS,
    filename: "Apple_SDE_3_Interview_Experience_1.pdf",
    logoSub: "SDE-3 TRACK",
    headerShort: "SDE-3  EXP 1",
    pdfSubject: "Apple SDE-3 Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Apple Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Apple Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  APPLE SDE-3",
    title: "Apple SDE-3 Interview Experience 1",
    subtitle: "Java, Spring Boot, Kafka & Redis  |  Rounds 1 & 2 Cleared (3 - 5 Pending)",
    reportTypeBadge: "PUBLIC REPORT  |  2 ROUNDS  |  ONGOING",
    coverStats: [
      { value: "SDE-3", label: "ROLE" },
      { value: "Java / Kafka", label: "STACK" },
      { value: "2 Cleared", label: "3 - 5 PENDING" },
      { value: "Ongoing", label: "STATUS" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise summary of the first two cleared rounds of an Apple SDE-3 loop. Candidate storage/Redis choices have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "ap6-q", num: "01", label: "Rounds 1 & 2 (Java Coding, Kafka, Rate Limiter)", meta: "3 Tasks", isActual: true },
      { id: "ap6-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "ap6-q",
        num: "1",
        title: "Rounds 1 & 2 — Coding, Kafka & System Design",
        subtitle: "Cleared first two rounds; progressed to Rounds 3, 4, and 5",
        isActual: true,
        badge: "CLEARED R1 & R2",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Round 1 — Java Coding Project",
                text: "Given a Java project with roughly eight test cases, work through each test case one by one, solve the associated problems, and explain the reasoning behind each decision.",
              },
              {
                num: "Q2",
                subLabel: "Round 2 — Kafka Failure Scenario",
                text: "A Kafka consumer goes down while the producer keeps publishing messages, and brokers have finite storage. How do you handle consumer failures, manage message backlogs, and prevent storage exhaustion?",
              },
              {
                num: "Q3",
                subLabel: "Round 2 — System Design",
                text: "Design a Rate Limiter using the Sliding Window algorithm in a distributed application. Explain how to track requests within a time window and enforce limits efficiently.",
              },
            ],
          },
        ],
      },
      {
        id: "ap6-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Apple SDE 3 Interview Experience | Java Spring Boot (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/apple-sde-3-interview-experience-java-spring-boot",
          },
        ],
      },
    ],
  },
];
