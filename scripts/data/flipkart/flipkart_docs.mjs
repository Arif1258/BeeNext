/**
 * Flipkart Interview Experiences (8 unique PDFs)
 * SDE Intern (2 — 1st FREE), SDE-2 (5), Senior Software Engineer (1)
 * Simple English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO_DEFAULTS = {
  companyName: "Flipkart",
  logoChar: "F",
  brandA: "FLIP",
  brandB: "KART",
  headerPrefix: "FLIPKART",
};

export const FLIPKART_DOCS = [
  // 1. Flipkart SDE Intern Interview Experience 1 (FREE — 1st Flipkart PDF)
  {
    ...LOGO_DEFAULTS,
    filename: "Flipkart_SDE_Intern_Interview_Experience_1.pdf",
    logoSub: "GRiD / INTERN",
    headerShort: "SDE INTERN  EXP 1",
    pdfSubject: "Flipkart SDE Intern Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Flipkart Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Flipkart Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  FLIPKART SDE INTERN",
    title: "Flipkart SDE Intern Interview Experience 1",
    subtitle: "Flipkart GRiD 8.0  |  OA + Technical + Techno-Managerial  |  Not Selected",
    reportTypeBadge: "PUBLIC REPORT  |  3 ROUNDS  |  NOT SELECTED",
    coverStats: [
      { value: "GRiD 8.0", label: "HIRING TRACK" },
      { value: "90 min", label: "OA (3 Qs+MCQ)" },
      { value: "3 Rounds", label: "MED - HARD" },
      { value: "Not Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Flipkart GRiD 8.0 SDE Intern process. Design solutions (ER diagram/TTL details) and dates have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "fk1-ov", num: "01", label: "Round 1: OA (HackerEarth, 90 min)", meta: "3 Qs + MCQ", isActual: true },
      { id: "fk1-r23", num: "02", label: "Round 2 (Tech) & Round 3 (LLD/TM)", meta: "BookMyShow", isActual: true },
      { id: "fk1-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "fk1-ov",
        num: "1",
        title: "Round 1 — Online Assessment (90 min, HackerEarth)",
        subtitle: "Three DSA problems plus technical MCQs",
        isActual: true,
        badge: "ROUND 1: OA",
        blocks: [
          {
            type: "table",
            headers: ["#", "Difficulty", "Reported Topic"],
            widths: [10, 20, 70],
            rows: [
              ["1", "Easy", "Array transformation and element processing after Q queries."],
              ["2", "Medium", "Removing consecutive duplicate characters from a string."],
              ["3", "Hard", "Binary Search Tree (BST) path and node verification."],
            ],
          },
        ],
      },
      {
        id: "fk1-r23",
        num: "2",
        title: "Round 2 (Technical) & Round 3 (Techno-Managerial)",
        subtitle: "45 to 60 min each over video call",
        isActual: true,
        badge: "ROUNDS 2 & 3",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "Round 2 — Coding 1", text: "Array Element Modification After Queries." },
              { num: "Q2", subLabel: "Round 2 — Coding 2", text: "Remove Consecutive Duplicates from a String." },
              {
                num: "Q3",
                subLabel: "Round 2 — Theory & Projects",
                text: "Questions on heaps, binary trees, HashMaps (with time/space complexity), AI/ML internship and highlighted projects, and language fundamentals.",
              },
              {
                num: "Q4",
                subLabel: "Round 3 — Low-Level System Design",
                text: "Design a BookMyShow MVP. Cover database schema, viewing available seats, booking transactions, ticket history, database selection, ACID properties, and handling seat holds (TTL).",
              },
              {
                num: "Q5",
                subLabel: "Round 3 — Product & Behavioral",
                text: "Why Flipkart? Suggest UX improvements. Discuss past leadership roles.",
              },
            ],
          },
        ],
      },
      {
        id: "fk1-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Flipkart Interview Experience | SDE-1 / Software Engineering Intern (GRiD 8.0) (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/flipkart-interview-experience-sde-1-software-engineering-intern-grid-8-0",
          },
        ],
      },
    ],
  },

  // 2. Flipkart SDE Intern Interview Experience 2
  {
    ...LOGO_DEFAULTS,
    filename: "Flipkart_SDE_Intern_Interview_Experience_2.pdf",
    logoSub: "SDE INTERN TRACK",
    headerShort: "SDE INTERN  EXP 2",
    pdfSubject: "Flipkart SDE Intern Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Flipkart Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Flipkart Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  FLIPKART SDE INTERN",
    title: "Flipkart SDE Intern Interview Experience 2",
    subtitle: "India  |  OA (3 Qs) + 2 Tech Rounds + Final Discussion  |  Medium",
    reportTypeBadge: "PUBLIC REPORT  |  4 STAGES  |  MEDIUM",
    coverStats: [
      { value: "SDE Intern", label: "ROLE" },
      { value: "3 Qs", label: "ONLINE TEST" },
      { value: "2 + 1", label: "TECH + FINAL" },
      { value: "Medium", label: "DIFFICULTY" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported 3rd-year Flipkart SDE Intern campus/online process. All solution hints (such as deque choices) have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "fk2-q", num: "01", label: "Reported Stages & Questions", meta: "4 Stages", isActual: true },
      { id: "fk2-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "fk2-q",
        num: "1",
        title: "Reported Stages & Questions",
        subtitle: "Exact sample cases and constraints were not disclosed in the source",
        isActual: true,
        badge: "ACTUAL SCOPE",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "Q1",
                subLabel: "Online Assessment — 3 Coding Questions",
                text: "Increasing difficulty across arrays, strings, greedy/DP, and graph/matrix traversal. Reported problems included: (a) finding the maximum of all subarrays of size k, (b) an activity-selection style problem, and (c) a DP-based optimization problem.",
              },
              {
                num: "Q2",
                subLabel: "Technical Round 1 — Problem 1",
                text: "Maximum of minimum for every window size k (discuss optimization from brute force).",
              },
              {
                num: "Q3",
                subLabel: "Technical Round 1 — Design",
                text: "Design a data structure supporting addElement(), deleteElement(), and getRandomElement() in O(1) expected time.",
              },
              {
                num: "Q4",
                subLabel: "Technical Round 2 — Trees & Projects",
                text: "Tree-based problem requiring finding or calculating nodes matching a condition (exact prompt not disclosed), plus discussion of projects, technologies, and personal contributions.",
              },
              {
                num: "Q5",
                subLabel: "Final Discussion",
                text: "Conversational round covering background, projects, teamwork, and career interests.",
              },
            ],
          },
        ],
      },
      {
        id: "fk2-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Flipkart SDE Intern Interview Experience (India, 2026) (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/flipkart-sde-intern-interview-experience-india-2026",
          },
        ],
      },
    ],
  },

  // 3. Flipkart SDE-2 Interview Experience 1 (In-Person Drive — BNPL + House Robber IV + Zigzag)
  {
    ...LOGO_DEFAULTS,
    filename: "Flipkart_SDE_2_Interview_Experience_1.pdf",
    logoSub: "SDE-2 TRACK",
    headerShort: "SDE-2  EXP 1",
    pdfSubject: "Flipkart SDE-2 Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Flipkart Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Flipkart Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  FLIPKART SDE-2",
    title: "Flipkart SDE-2 Interview Experience 1",
    subtitle: "In-Person Drive  |  OA + BNPL Machine Coding + DSA + HM/SD  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  OFFLINE DRIVE  |  SELECTED",
    coverStats: [
      { value: "SDE-2", label: "ROLE" },
      { value: "120 min", label: "OA (2 Qs)" },
      { value: "90 + 90m", label: "MC + REVIEW" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Flipkart SDE-2 in-person hiring drive. Algorithm choices and dates have been removed. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "fk3-r1", num: "01", label: "OA & Technical Round 1 (BNPL)", meta: "MC + Review", isActual: true },
      { id: "fk3-r2", num: "02", label: "Technical Round 2 (DSA + HM/SD)", meta: "Board + HLD", isActual: true },
      { id: "fk3-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "fk3-r1",
        num: "1",
        title: "OA & Technical Round 1 (Machine Coding + Review)",
        subtitle: "In-memory BNPL system with 90 min coding + 90 min live code review",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "OA",
                subLabel: "Online Assessment (120 min, 2 Medium Qs)",
                text: "1) A graph traversal problem with tricky edge cases. 2) A standard Trie-based problem. (Exact statements not disclosed.)",
              },
              {
                num: "MC",
                subLabel: "Technical Round 1 — Buy Now Pay Later (BNPL) System (No DB)",
                text: "Build a working in-memory BNPL system supporting inventory loading, user registration with a credit limit, prepaid or BNPL orders, due clearance (including partial payments), pending/delayed dues (30-day window), order history, and bonus blacklisting rules. Edge cases tested: exhausted credit, partial payments, and live strategy additions.",
                followUps: [
                  "Live review covered clean OOP design, interfaces, separation of concerns, custom exceptions, adding new strategies live, and sketching a UML class diagram.",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "fk3-r2",
        num: "2",
        title: "Technical Round 2 (Board Coding + System Design & HM)",
        subtitle: "Two board coding problems followed by deep HM system design",
        isActual: true,
        badge: "ROUND 2",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "Board Coding 1", text: "House Robber IV (framed as a server maintenance story)." },
              { num: "Q2", subLabel: "Board Coding 2", text: "Binary Tree Zigzag Level Order Traversal." },
              {
                num: "Q3",
                subLabel: "HM System Design & Architecture",
                text: "Drive requirements, entities and schema, API design, and high-level architecture. Topics discussed: microservice patterns (circuit breaker, Saga, CQRS, event-driven designs), deep dive into current project, and behavioral questions.",
              },
            ],
          },
        ],
      },
      {
        id: "fk3-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Flipkart SDE-2 Interview Experience 2026 | Rounds & Questions (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/flipkart-sde-2-interview-experience-2026-rounds-questions",
          },
        ],
      },
    ],
  },

  // 4. Flipkart SDE-2 Interview Experience 2 (4.3 YOE, BNPL API Spec + Flash Sale)
  {
    ...LOGO_DEFAULTS,
    filename: "Flipkart_SDE_2_Interview_Experience_2.pdf",
    logoSub: "SDE-2 TRACK",
    headerShort: "SDE-2  EXP 2",
    pdfSubject: "Flipkart SDE-2 Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  Flipkart Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Flipkart Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  FLIPKART SDE-2",
    title: "Flipkart SDE-2 Interview Experience 2",
    subtitle: "4.3 YOE  |  5 Rounds (BNPL API Spec, PSDS, Flash Sale, HM)  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  5 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "SDE-2", label: "ROLE" },
      { value: "4.3 YOE", label: "EXPERIENCE" },
      { value: "5 Rounds", label: "MC TO HM" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported 5-round Flipkart SDE-2 interview experience with full BNPL method specifications preserved. Zero solutions, hints, or dates. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "fk4-mc", num: "01", label: "Round 1 & 2: BNPL Spec & Concurrency Review", meta: "7 APIs + Bonus", isActual: true },
      { id: "fk4-r35", num: "02", label: "Round 3 (PSDS), Round 4 (HLD) & Round 5 (HM)", meta: "3 Rounds", isActual: true },
      { id: "fk4-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "fk4-mc",
        num: "1",
        title: "Round 1 (BNPL Machine Coding) & Round 2 (Evaluation)",
        subtitle: "In-memory Buy Now, Pay Later system specification",
        isActual: true,
        badge: "MACHINE CODING",
        blocks: [
          {
            type: "bullets",
            items: [
              "seed_inventory — Load products with names, quantities, and prices.",
              "view_inventory — Show current inventory and available quantities.",
              "register_user — Register a user with an initial BNPL credit limit.",
              "buy(user, items, payment_method, date) — Place PREPAID or BNPL orders; reject BNPL orders if credit is insufficient.",
              "clear_dues(user, orderIds, date) — Support partial or full payment against specific orders.",
              "view_dues(user, date) — Show pending dues before date, sorted by purchase date (PENDING vs DELAYED after 30 days).",
              "order_status(user) — Show order history and remaining BNPL credit limit.",
              "Bonus: Blacklist users with 3+ defaulted orders; add add_inventory and remove_inventory.",
            ],
          },
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R2",
                subLabel: "Round 2 — Code Review & Concurrency Follow-Ups",
                text: "How do you handle two concurrent purchases when only 1 unit remains? How do you keep BNPL credit limits consistent during simultaneous orders? Which locking strategy prevents race conditions? How easy is it to extend the code without major edits?",
              },
            ],
          },
        ],
      },
      {
        id: "fk4-r35",
        num: "2",
        title: "Round 3 (PSDS), Round 4 (Flash Sale HLD) & Round 5 (HM)",
        subtitle: "Two DSA problems, high-traffic flash sale design, and project deep dive",
        isActual: true,
        badge: "ROUNDS 3 - 5",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "Round 3 — PSDS", text: "Cherry Pickup II (two robots collecting cherries across a grid)." },
              { num: "Q2", subLabel: "Round 3 — PSDS", text: "Maximum Width of a Binary Tree (accounting for node positions across levels)." },
              {
                num: "Q3",
                subLabel: "Round 4 — System Design: Flash Sale System",
                text: "Design a 15-minute flash sale handling massive traffic. Prevent both overselling and underselling while keeping inventory counts accurate under high concurrency.",
              },
              {
                num: "Q4",
                subLabel: "Round 5 — Hiring Manager",
                text: "Recent project architecture, individual responsibilities, technical challenges solved, and key engineering decisions and trade-offs.",
              },
            ],
          },
        ],
      },
      {
        id: "fk4-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Flipkart SDE-2 Interview Experience | 2026 | Selected (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/flipkart-sde-2-interview-experience-2026-selected",
          },
        ],
      },
    ],
  },

  // 5. Flipkart SDE-2 Interview Experience 3 (Online Auction System + Top Trending)
  {
    ...LOGO_DEFAULTS,
    filename: "Flipkart_SDE_2_Interview_Experience_3.pdf",
    logoSub: "SDE-2 TRACK",
    headerShort: "SDE-2  EXP 3",
    pdfSubject: "Flipkart SDE-2 Interview Experience 3 - Questions Only",
    footerLeft: "BEENEXT  |  Flipkart Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Flipkart Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  FLIPKART SDE-2",
    title: "Flipkart SDE-2 Interview Experience 3",
    subtitle: "LinkedIn Drive  |  Online Auction MC + PSDS + Spotify Trending + HM  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "SDE-2", label: "ROLE" },
      { value: "90 min", label: "AUCTION MC" },
      { value: "4 Rounds", label: "MC TO HM" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Flipkart SDE-2 selection process (compensation figures omitted). Complete Online Auction rules preserved. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "fk5-mc", num: "01", label: "Round 1: Online Auction System (90 min)", meta: "Full Spec", isActual: true },
      { id: "fk5-r24", num: "02", label: "Rounds 2 - 4: PSDS, Design & HM", meta: "3 Rounds", isActual: true },
      { id: "fk5-src", num: "03", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "fk5-mc",
        num: "1",
        title: "Round 1 — Machine Coding: Online Auction System (90 min)",
        subtitle: "Complete FooBar auction rules and bonus requirement",
        isActual: true,
        badge: "FULL SPEC",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Online Auction Platform (Highest Unique Bid)",
              difficulty: "MACHINE CODING",
              statement:
                "Sellers list auctions with ID, min bid limit, max bid limit, and participation cost. Registered buyers place, update, or withdraw bids before close. Seller receives 20% of participation cost; platform keeps 80%. On close, winner is the buyer with the highest UNIQUE bid (placed by exactly one buyer). Seller Profit/Loss = Winning Bid + Seller's Share of Participation Costs - Average(Min Bid, Max Bid). With no winner, seller keeps only their participation cost share.",
              examples: [
                "Bids: A=50, B=90, C=100, D=90, E=70, F=100  ->  Highest unique bid is 70 (Buyer E wins).",
              ],
              constraints: [
                "Required actions: add buyer, register seller, create auction, create/update bid, withdraw bid, close auction & pick winner, compute seller profit/loss.",
                "Bonus: Preferred buyer (participated in >2 auctions across any seller). If tied on highest bid, prefer a preferred buyer; if multiple preferred buyers tie, fall back to the next highest eligible bid.",
              ],
            },
          },
        ],
      },
      {
        id: "fk5-r24",
        num: "2",
        title: "Round 2 (PSDS), Round 3 (System Design) & Round 4 (HM)",
        subtitle: "1 hour each",
        isActual: true,
        badge: "ROUNDS 2 - 4",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "Round 2 — PSDS", text: "1) Easy-to-medium problem (exact statement not remembered). 2) Trim a Binary Search Tree to keep only values within [min, max] while preserving BST property. 3) Trapping Rainwater." },
              {
                num: "Q2",
                subLabel: "Round 3 — System Design (LLD + HLD)",
                text: "Design Spotify's Top Trending List. Produce both LLD and HLD, draw a block diagram showing component interactions, and answer architecture follow-up questions.",
              },
              {
                num: "Q3",
                subLabel: "Round 4 — Hiring Manager",
                text: "In-depth discussion of your current project, responsibilities, and behavioral questions on experience and decision-making.",
              },
            ],
          },
        ],
      },
      {
        id: "fk5-src",
        num: "3",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Flipkart SDE-2 Interview Experience | Selected (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/flipkart-sde-2-interview-experience-selected",
          },
        ],
      },
    ],
  },

  // 6. Flipkart SDE-2 Interview Experience 4 (Zoomcar + Event Booking)
  {
    ...LOGO_DEFAULTS,
    filename: "Flipkart_SDE_2_Interview_Experience_4.pdf",
    logoSub: "SDE-2 TRACK",
    headerShort: "SDE-2  EXP 4",
    pdfSubject: "Flipkart SDE-2 Interview Experience 4 - Questions Only",
    footerLeft: "BEENEXT  |  Flipkart Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Flipkart Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  FLIPKART SDE-2",
    title: "Flipkart SDE-2 Interview Experience 4",
    subtitle: "4.3 YOE  |  5 Rounds (Vehicle Rental, Event Booking, PSDS, HM)  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  5 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "SDE-2", label: "ROLE" },
      { value: "4.3 YOE", label: "EXPERIENCE" },
      { value: "5 Rounds", label: "MC TO HM" },
      { value: "Selected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported 5-round Flipkart SDE-2 interview experience. Dates omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "fk6-q", num: "01", label: "All 5 Rounds Summary", meta: "5 Rounds", isActual: true },
      { id: "fk6-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "fk6-q",
        num: "1",
        title: "All 5 Rounds — Questions & Tasks",
        subtitle: "Machine coding, concurrency review, DSA, HLD, and HM",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "R1", subLabel: "Machine Coding", text: "Design and implement a vehicle rental service similar to Zoomcar." },
              {
                num: "R2",
                subLabel: "Machine Coding Evaluation",
                text: "Code review focused on concurrency and extensibility: two threads booking the last available vehicle, keeping limits consistent under concurrent orders, choosing locking strategies, and extending the design cleanly.",
              },
              { num: "R3", subLabel: "PSDS (2 Problems)", text: "1) Floyd-Warshall Algorithm. 2) Binary Subarrays With Sum." },
              {
                num: "R4",
                subLabel: "System Design (HLD)",
                text: "Design a ticket booking system for a popular event with thousands of users booking seats at the same time. Focus on preventing double booking, managing seat reservations, handling payment failures, and keeping data consistent under heavy traffic.",
              },
              { num: "R5", subLabel: "Hiring Manager", text: "Recent project architecture, individual role, challenges faced, and design trade-offs." },
            ],
          },
        ],
      },
      {
        id: "fk6-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Flipkart SDE-2 Interview Experience (September 2026) | Selected (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/flipkart-sde-2-interview-experience-september-2026-selected",
          },
        ],
      },
    ],
  },

  // 7. Flipkart SDE-2 Interview Experience 5 (BNPL + N Meetings + Char Replacement)
  {
    ...LOGO_DEFAULTS,
    filename: "Flipkart_SDE_2_Interview_Experience_5.pdf",
    logoSub: "SDE-2 TRACK",
    headerShort: "SDE-2  EXP 5",
    pdfSubject: "Flipkart SDE-2 Interview Experience 5 - Questions Only",
    footerLeft: "BEENEXT  |  Flipkart Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Flipkart Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  FLIPKART SDE-2",
    title: "Flipkart SDE-2 Interview Experience 5",
    subtitle: "3 - 4 YOE  |  BNPL Machine Coding + DSA  |  HLD Pending",
    reportTypeBadge: "PUBLIC REPORT  |  2 ROUNDS  |  HLD PENDING",
    coverStats: [
      { value: "SDE-2", label: "ROLE" },
      { value: "3 - 4 YOE", label: "EXPERIENCE" },
      { value: "MC + DSA", label: "COMPLETED" },
      { value: "HLD Next", label: "STATUS" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Concise summary of a publicly reported Flipkart SDE-2 Machine Coding and DSA round (exact detailed constraints were not included in the source). Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "fk7-q", num: "01", label: "Completed Rounds (MC & DSA)", meta: "2 Rounds", isActual: true },
      { id: "fk7-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "fk7-q",
        num: "1",
        title: "Completed Rounds — Machine Coding & DSA",
        subtitle: "HLD round pending scheduling at the time of posting",
        isActual: true,
        badge: "ACTUAL ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              { num: "Q1", subLabel: "Machine Coding Round", text: "Build a product-specific Buy Now, Pay Later (BNPL) feature. (Detailed requirements were not published in this report.)" },
              { num: "Q2", subLabel: "DSA Round — Problem 1 (Medium)", text: "Variation of N Meetings in One Room." },
              { num: "Q3", subLabel: "DSA Round — Problem 2 (Medium)", text: "Variation of Longest Repeating Character Replacement." },
            ],
          },
        ],
      },
      {
        id: "fk7-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Flipkart SDE 2 Machine Coding Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/flipkart-sde-2-machine-coding-interview-experience",
          },
        ],
      },
    ],
  },

  // 8. Flipkart Senior Software Engineer Interview Experience 1
  {
    ...LOGO_DEFAULTS,
    filename: "Flipkart_Senior_SE_Interview_Experience_1.pdf",
    logoSub: "SENIOR SE TRACK",
    headerShort: "SENIOR SE  EXP 1",
    pdfSubject: "Flipkart Senior Software Engineer Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  Flipkart Preparation Series  |  Questions Only",
    footerBottom: "BEENEXT  |  Flipkart Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  FLIPKART SENIOR SE",
    title: "Flipkart Senior Software Engineer Interview Experience 1",
    subtitle: "6 YOE  |  Food Delivery MC + DSA + Rate Limiter HLD  |  Rejected",
    reportTypeBadge: "PUBLIC REPORT  |  3 ROUNDS  |  REJECTED",
    coverStats: [
      { value: "Senior SE", label: "ROLE" },
      { value: "6 YOE", label: "EXPERIENCE" },
      { value: "3 Rounds", label: "MC + DSA + HLD" },
      { value: "Rejected", label: "FINAL RESULT" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported Flipkart Senior Software Engineer interview loop. Zero answers, solutions, or hints. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "fk8-q", num: "01", label: "All 3 Rounds (MC, DSA, HLD)", meta: "3 Rounds", isActual: true },
      { id: "fk8-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "fk8-q",
        num: "1",
        title: "All 3 Rounds — Questions & Requirements",
        subtitle: "Heavy focus on OOP extensibility and distributed system depth",
        isActual: true,
        badge: "REJECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Machine Coding (90 min) — Food Delivery Service",
                text: "Build a Food Delivery Service supporting: placing an order, canceling an order, picking up an order, managing order flow, and optional features like ratings and delivery-partner rankings. Focus on OOP concepts, class structure, clean code, and extensibility.",
              },
              {
                num: "R2",
                subLabel: "DSA Round (2 Medium Problems)",
                text: "1) Course Schedule II. 2) Boundary Traversal of a Binary Tree.",
              },
              {
                num: "R3",
                subLabel: "High-Level Design (HLD) — Rate Limiter",
                text: "Design a distributed Rate Limiter. Deep follow-ups covered individual component roles, where rate-limiting state lives, how requests are counted, multi-server behavior, and handling high traffic.",
              },
            ],
          },
          {
            type: "bullets",
            items: ["Final outcome: Rejected (feedback indicated deeper HLD follow-up coverage was needed)."],
          },
        ],
      },
      {
        id: "fk8-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Flipkart Sr. Software Engineer Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/flipkart-sr-software-engineer-interview-experience",
          },
        ],
      },
    ],
  },
];
