/**
 * Wipro Turbo Interview Experiences 1 to 5
 * Verified verbatim from GeeksforGeeks.
 * Strictly NO dates, months, or years anywhere outside verbatim source URLs.
 * Strictly QUESTIONS ONLY (no answers, solutions, hints, correct options, or solution code).
 */

export const WIPRO_TURBO_DOCS = [
  // 1. Wipro Turbo Interview Experience 1 (NIT Durgapur)
  {
    filename: "Wipro_Turbo_Interview_Experience_1.pdf",
    logoSub: "TURBO TRACK",
    headerPrefix: "WIPRO TURBO",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "Wipro Turbo Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Wipro Turbo Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  WIPRO TURBO",
    title: "Wipro Turbo Interview Experience 1",
    subtitle: "Project Engineer (6.5 LPA)  |  NIT Durgapur  |  AMCAT 5-Section OA",
    reportTypeBadge: "VERIFIED GFG REPORT  |  167 -> 40 -> 26 -> 25  |  SELECTED",
    coverStats: [
      { value: "167->25", label: "SELECTION FUNNEL" },
      { value: "6.5 LPA", label: "REPORTED CTC" },
      { value: "60 min", label: "2 AUTOMATA QS" },
      { value: "Selected", label: "NIT DURGAPUR" },
    ],
    noticeTitle: "SOURCE VERIFICATION & ANTI-SOLUTION NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks (historical NIT Durgapur report; calendar date removed). Documents exact AMCAT timings (20Q/15m Eng, 14Q/14m LR, 16Q/16m Quant, 2Q/60m Automata, 20m WriteX), essay topic, face-to-face Tech (OOPs, DBMS, AC algorithm, Fibonacci, primes), and telephonic HR. Note: source included a C++ solution for Pattern Q1 — REMOVED here by design. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "wt1-ov", num: "01", label: "Overview & Funnel (167 -> 25)", meta: "Selected", isActual: true },
      { id: "wt1-oa", num: "02", label: "Round 1: AMCAT Exact Breakdown", meta: "Reported", isActual: true },
      { id: "wt1-intv", num: "03", label: "Rounds 2 & 3: Tech & HR Qs", meta: "12 Qs", isActual: true },
      { id: "wt1-code", num: "04", label: "OA & Interview Coding Specs", meta: "4 Specs", isActual: false },
      { id: "wt1-src", num: "05", label: "Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "wt1-ov",
        num: "1",
        title: "Overview & Campus Funnel",
        subtitle: "NIT Durgapur Project Engineer Turbo drive (6.5 LPA CTC)",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Campus / Role", "NIT Durgapur | Project Engineer (Turbo, 6.5 LPA)"],
              ["Round 1 Funnel", "167 applied -> 40 shortlisted (sectional cutoffs enforced)"],
              ["Round 2 Funnel", "40 interviewed face-to-face -> 26 cleared to HR"],
              ["Round 3 Funnel", "26 telephonic HR -> 25 selected next day (incl. candidate)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "NIT Durgapur 3-Round Turbo Pipeline",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. AMCAT OA", sub: "167 -> 40" },
                { title: "2. F2F Tech", sub: "40 -> 26", accent: true },
                { title: "3. HR Call", sub: "26 -> 25" },
                { title: "Verdict", sub: "Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "wt1-oa",
        num: "2",
        title: "Round 1: AMCAT Exact Section Breakdown",
        subtitle: "5 timed sections with sectional cutoffs",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Count / Time", "Reported Topics"],
            widths: [22, 22, 56],
            rows: [
              ["S1. English", "20 Qs | 15 min", "Antonyms, synonyms, sentence rearrangement, comprehension (easy)."],
              ["S2. Logical", "14 Qs | 14 min", "Blood relations, directions, sequences/series, coding-decoding, data sufficiency, assertion (moderate)."],
              ["S3. Quant", "16 Qs | 16 min", "Percentage, profit & loss, ratio & proportion, probability, speed & time (easy)."],
              ["S4. Coding / Automata", "2 Qs | 60 min", "Q1: Alternating number pattern (see Section 4). Q2: Check whether two strings are rotations of each other."],
              ["S5. WriteX Essay", "100 to 400w | 20m", "Exact topic: 'Does Family, Friends, Society determine the academic performance of an individual?'"],
            ],
          },
        ],
      },
      {
        id: "wt1-intv",
        num: "3",
        title: "Rounds 2 & 3: Reported Tech & HR Questions",
        subtitle: "Face-to-face OOPs/DBMS/Coding + next-day telephonic HR",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (12)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Opening", text: "Tell me about yourself, hobbies, interests, and favorite subjects (OOPs & DBMS)." },
              { num: "T2", subLabel: "OOPs", text: "What is Polymorphism? Contrast run-time vs compile-time polymorphism with real-life examples." },
              { num: "T3", subLabel: "OOPs", text: "What is Inheritance?" },
              { num: "T4", subLabel: "OOPs", text: "What is the difference between Data Abstraction and Encapsulation?" },
              { num: "T5", subLabel: "DBMS", text: "What is Data Redundancy, and how can it be removed?" },
              { num: "T6", subLabel: "DBMS", text: "Explain Normalization." },
              { num: "T7", subLabel: "Backend", text: "How do you connect a database with a server?" },
              { num: "T8", subLabel: "Design", text: "Explain how an air conditioner works and design a control algorithm for it." },
              { num: "T9", subLabel: "Coding", text: "Write code for the Nth Fibonacci number." },
              { num: "T10", subLabel: "Coding", text: "Write code to print all prime numbers from 1 to N." },
              { num: "H1", subLabel: "HR Call", text: "Share your hobbies, family background, likes, and dislikes." },
              { num: "H2", subLabel: "HR Call", text: "Why do you want to join Wipro? Any issue relocating?" },
            ],
          },
        ],
      },
      {
        id: "wt1-code",
        num: "4",
        title: "Coding Specs (Solutions Removed by Design)",
        subtitle: "Exact pattern & rotation specs from OA + Fibonacci spec from Round 2",
        forceNewCol: true,
        isActual: false,
        badge: "SPECS ONLY",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "OA Q1: Alternating Row Number Pattern",
              tag: "REPORTED OA",
              statement: "Given positive integer N, print N rows: odd row i prints i repeated N times followed by (i+1); even row i prints (i+1) followed by i repeated N times.",
              rules: ["Input: Integer N.", "Output: N lines with N+1 digits each (no spaces)."],
              constraints: ["1 <= N <= 20"],
              samples: [{ label: "Reported Sample", input: "3", output: "1112\n3222\n3334" }],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "OA Q2: String Rotation Check",
              tag: "REPORTED OA",
              statement: "Given two strings A and B, print 'YES' if B can be obtained by cyclically rotating A, otherwise 'NO'.",
              rules: ["Output: 'YES' or 'NO'."],
              constraints: ["1 <= |A|, |B| <= 10^5"],
              samples: [
                { label: "Sample 1", input: "abcd\ncdab", output: "YES" },
                { label: "Sample 2", input: "abcd\nacbd", output: "NO" },
              ],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "T9: Nth Fibonacci Number",
              tag: "INTERVIEW TASK",
              statement: "Given N >= 0, print F(N) where F(0)=0, F(1)=1, F(k)=F(k-1)+F(k-2).",
              rules: ["Output: Integer F(N)."],
              constraints: ["0 <= N <= 45"],
              samples: [{ label: "Sample 1", input: "7", output: "13" }],
            },
          },
        ],
      },
      {
        id: "wt1-src",
        num: "5",
        title: "Verified Source Link",
        subtitle: "NIT Durgapur Wipro Turbo verification record",
        fillCol0: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/wipro-turbo-interview-experience-on-campus/"],
            ],
          },
        ],
      },
    ],
  },

  // 2. Wipro Turbo Interview Experience 2 (VJTI Mumbai)
  {
    filename: "Wipro_Turbo_Interview_Experience_2.pdf",
    logoSub: "TURBO TRACK",
    headerPrefix: "WIPRO TURBO",
    headerShort: "EXPERIENCE 2",
    pdfSubject: "Wipro Turbo Interview Experience 2 - Questions Only",
    footerBottom: "BEENEXT  |  Wipro Turbo Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  WIPRO TURBO",
    title: "Wipro Turbo Interview Experience 2",
    subtitle: "Project Engineer (6.5 LPA)  |  VJTI Mumbai  |  All-Online Drive",
    reportTypeBadge: "VERIFIED GFG REPORT  |  76 -> 9 -> 5 -> 5  |  SELECTED",
    coverStats: [
      { value: "76->5", label: "SELECTION FUNNEL" },
      { value: "6.5 LPA", label: "REPORTED CTC" },
      { value: "30m + 30m", label: "TECH + HR" },
      { value: "Selected", label: "VJTI MUMBAI" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks (historical VJTI Mumbai Electronics graduate report). Documents the 6 to 7 working-day all-online drive: PPT + AMCAT (Verbal, Quant, LR, Essay, 2 Array/String/Tree Coding Qs), 30-min resume/Django Tech Interview, and 30-min HR with stress questions. 5 of 5 HR finalists were selected. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "wt2-ov", num: "01", label: "Overview & Funnel (76 -> 5)", meta: "Selected", isActual: true },
      { id: "wt2-intv", num: "02", label: "Rounds 2 & 3: Tech & HR Areas", meta: "Reported", isActual: true },
      { id: "wt2-pr", num: "03", label: "Practice: Django, DBMS & Coding", meta: "Practice", isActual: false },
      { id: "wt2-src", num: "04", label: "Checklist & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "wt2-ov",
        num: "1",
        title: "Overview, Funnel & Phase 1 AMCAT",
        subtitle: "B.Tech Electronics graduate, VJTI Mumbai (6 to 7 working days total)",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Phase", "Funnel & Timing", "Reported Details"],
            widths: [24, 24, 52],
            rows: [
              ["1. PPT + AMCAT OA", "76 applied -> 9 shortlisted", "Evening PPT followed by AMCAT (Verbal, Quant, LR, Essay, 2 easy-med Coding Qs: Array/String; peers reported Trees). 1 full or partial both shortlisted."],
              ["2. Tech Interview", "30 min | 9 -> 5 (3 to 4d wait)", "Resume-heavy: DBMS, internships, deep Django project discussion (planning & logic Qs), closing with HR-style Qs."],
              ["3. HR Interview", "30 min | 5 -> 5 (result in 2d)", "Common HR plus stress questions testing communication and behavior. All 5 selected."],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "VJTI Mumbai Online Turbo Pipeline",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "AMCAT OA", sub: "76 -> 9" },
                { title: "Tech (30m)", sub: "9 -> 5", accent: true },
                { title: "HR (30m)", sub: "5 -> 5" },
                { title: "Verdict", sub: "Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "wt2-intv",
        num: "2",
        title: "Disclosed Technical & HR Interview Areas",
        subtitle: "Exact verbatim HR stress wording undisclosed; domains faithfully recorded",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL AREAS (6)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Resume", text: "Answer detailed cross-questions on every item written in your resume." },
              { num: "Q2", subLabel: "Project - Django", text: "Explain your Django project architecture, planning decisions, and underlying logic." },
              { num: "Q3", subLabel: "DBMS", text: "Answer fundamental DBMS questions linked to project storage." },
              { num: "Q4", subLabel: "Internships", text: "Walk through your internship deliverables and responsibilities." },
              { num: "Q5", subLabel: "HR - Common", text: "Respond to standard HR alignment questions (verbatim prompts undisclosed)." },
              { num: "Q6", subLabel: "HR - Stress", text: "Handle stress-interview questions evaluating composure, communication, and behavior." },
            ],
          },
        ],
      },
      {
        id: "wt2-pr",
        num: "3",
        title: "Additional Practice: Strings, Arrays & Django",
        subtitle: "Separately labeled practice aligned to AMCAT & Round 2 (NO answers/hints)",
        forceNewPage: true,
        isActual: false,
        badge: "PRACTICE",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "P1. Move Zeroes to End (Array Practice)",
              tag: "PRACTICE - ARRAY",
              statement: "Given an integer array A of length N, move all 0s to the end while keeping the relative order of all non-zero elements unchanged.",
              rules: ["Input: N on line 1; N integers on line 2.", "Output: Modified array elements."],
              constraints: ["1 <= N <= 10^5"],
              samples: [{ label: "Sample 1", input: "5\n0 1 0 3 12", output: "1 3 12 0 0" }],
            },
          },
          {
            type: "questions",
            items: [
              { num: "P2", subLabel: "Django", text: "Contrast Django's MVT (Model-View-Template) flow with traditional MVC frameworks." },
              { num: "P3", subLabel: "Django ORM", text: "Compare select_related and prefetch_related when preventing N+1 SQL queries." },
              { num: "P4", subLabel: "HR Stress", text: "How do you stay composed if an interviewer challenges a project design choice as unnecessary?" },
            ],
          },
        ],
      },
      {
        id: "wt2-src",
        num: "4",
        title: "Checklist & Verified Source Link",
        subtitle: "VJTI Mumbai Wipro Turbo verification record",
        forceNewCol: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Prepare deep architecture & logic defenses for your headline framework (e.g., Django/MERN/Spring).",
              "Practice calm, concise responses under rapid-fire HR stress questions.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/wipro-turbo-interview-experience-campus-placements/"],
            ],
          },
        ],
      },
    ],
  },

  // 3. Wipro Turbo Interview Experience 3 (Set 4 - CoCubes)
  {
    filename: "Wipro_Turbo_Interview_Experience_3.pdf",
    logoSub: "TURBO TRACK",
    headerPrefix: "WIPRO TURBO",
    headerShort: "EXPERIENCE 3",
    pdfSubject: "Wipro Turbo Interview Experience 3 - Questions Only",
    footerBottom: "BEENEXT  |  Wipro Turbo Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  WIPRO TURBO",
    title: "Wipro Turbo Interview Experience 3",
    subtitle: "Project Engineer (6 LPA)  |  CoCubes 70Q/70m  |  On-Campus Drive",
    reportTypeBadge: "VERIFIED GFG REPORT  |  200 -> 64 -> 20 -> 17  |  SELECTED",
    coverStats: [
      { value: "200->17", label: "SELECTION FUNNEL" },
      { value: "70Q / 70m", label: "COCUBES MCQ" },
      { value: "6 LPA", label: "REPORTED CTC" },
      { value: "16 Hours", label: "DRIVE LENGTH" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks (historical Set 4 on-campus report). Documents the 9 AM to 1 AM campus drive: CoCubes 70Q/70m MCQ (20 Verbal, 20 Quant, 30 C++/Java), PI round (C/C++ definitions, pen-and-paper coding: reverse sentence, reverse string, prime, patterns, CV/projects), and situational HR round. 17 selected from ~200. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "wt3-ov", num: "01", label: "Overview & Funnel (200 -> 17)", meta: "Selected", isActual: true },
      { id: "wt3-intv", num: "02", label: "Rounds 2 & 3: PI & Situational HR", meta: "Reported", isActual: true },
      { id: "wt3-pr", num: "03", label: "Specs & Practice: Reversal & Patterns", meta: "Practice", isActual: false },
      { id: "wt3-src", num: "04", label: "Checklist & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "wt3-ov",
        num: "1",
        title: "Overview, Funnel & Round 1 CoCubes OA",
        subtitle: "Full-day campus drive (9 AM to 1 AM next day); 6 LPA non-mass hiring",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Funnel & Timing", "Disclosed Details"],
            widths: [22, 24, 54],
            rows: [
              ["R1. CoCubes OA", "~200 -> 64 | 70Q / 70m", "All MCQs: 20 Verbal, 20 Quantitative Aptitude, 30 Technical (C++/Java). Solve easy items first, defer tough ones."],
              ["R2. PI (Tech)", "64 -> 20", "C/C++ definitions & terms, 2 pen-paper programs (from reverse sentence, reverse string, prime, patterns), thorough CV/project review."],
              ["R3. Situational HR", "20 -> 17 Selected", "Scenario choices with mandatory justification of your decision; calm smile and confidence emphasized."],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "CoCubes Set-4 Selection Funnel",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. CoCubes", sub: "200 -> 64" },
                { title: "2. PI Tech", sub: "64 -> 20", accent: true },
                { title: "3. HR Sit.", sub: "20 -> 17" },
                { title: "Verdict", sub: "Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "wt3-intv",
        num: "2",
        title: "Reported PI & Situational HR Prompts",
        subtitle: "Key themes questioned across Round 2 and Round 3",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (7)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "C / C++", text: "Answer fundamental definitions and terms from C and C++." },
              { num: "Q2", subLabel: "Paper Code", text: "Write a program to reverse a sentence (word order)." },
              { num: "Q3", subLabel: "Paper Code", text: "Write a program to reverse a string." },
              { num: "Q4", subLabel: "Paper Code", text: "Write a program to check prime numbers." },
              { num: "Q5", subLabel: "Paper Code", text: "Write a program to print star/number patterns (exact pattern undisclosed)." },
              { num: "Q6", subLabel: "Resume", text: "Defend every project and skill listed on your CV thoroughly." },
              { num: "H1", subLabel: "Situational", text: "Choose an action across workplace dilemma scenarios and justify your decision clearly." },
            ],
          },
        ],
      },
      {
        id: "wt3-pr",
        num: "3",
        title: "Reconstructed Coding Specs & C/C++ Practice",
        subtitle: "Practice aligned to Q2 & Q3 (NO answers, hints, or solution code)",
        forceNewPage: true,
        isActual: false,
        badge: "PRACTICE",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Q2 Spec: Reverse Words in a Sentence",
              tag: "INTERVIEW TASK",
              statement: "Given a sentence S containing words separated by spaces, reverse the order of the words (trim extra leading/trailing spaces).",
              rules: ["Output: Words joined by a single space in reverse order."],
              constraints: ["1 <= |S| <= 10^4"],
              samples: [{ label: "Sample 1", input: "wipro turbo campus", output: "campus turbo wipro" }],
            },
          },
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "C / C++", text: "Contrast malloc/free in C with new/delete in C++ regarding constructors, type safety, and failure behavior." },
              { num: "P2", subLabel: "C++", text: "Compare references and pointers in C++ across rebinding, nullability, and arithmetic." },
            ],
          },
        ],
      },
      {
        id: "wt3-src",
        num: "4",
        title: "Checklist & Verified Source Link",
        subtitle: "Set 4 on-campus Turbo verification record",
        forceNewCol: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Give full effort to every placement drive regardless of role band.",
              "Keep answers structured on situational HR rounds — justify *why* you chose each trade-off.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/wipro-turbo-interview-experience-set-4-campus/"],
            ],
          },
        ],
      },
    ],
  },

  // 4. Wipro Turbo Interview Experience 4 (NIT Srinagar)
  {
    filename: "Wipro_Turbo_Interview_Experience_4.pdf",
    logoSub: "TURBO TRACK",
    headerPrefix: "WIPRO TURBO",
    headerShort: "EXPERIENCE 4",
    pdfSubject: "Wipro Turbo Interview Experience 4 - Questions Only",
    footerBottom: "BEENEXT  |  Wipro Turbo Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  WIPRO TURBO",
    title: "Wipro Turbo Interview Experience 4",
    subtitle: "Project Engineer  |  NIT Srinagar  |  AMCAT No-Backtrack OA",
    reportTypeBadge: "VERIFIED GFG REPORT  |  180+ -> 26 -> 14 -> 11  |  SELECTED",
    coverStats: [
      { value: "180+->11", label: "SELECTION FUNNEL" },
      { value: "AMCAT", label: "NO BACKTRACK" },
      { value: "Security", label: "TCP/IP + JAVA" },
      { value: "Selected", label: "NIT SRINAGAR" },
    ],
    noticeTitle: "SOURCE VERIFICATION & ANTI-SOLUTION NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks (historical NIT Srinagar report; calendar date removed). Documents AMCAT 5-section OA (no negative marking, no backtrack, sectional cutoffs), diamond number pattern + string rotation, deep Technical Interview (Firebase security, Cain & Abel, TCP/IP implementation, cloud, DBMS, Java twisted static-block Q, 3-switches puzzle), and HR. Note: source answer to the Java trick Q is REMOVED. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "wt4-ov", num: "01", label: "Overview & Funnel (180+ -> 11)", meta: "Selected", isActual: true },
      { id: "wt4-oa", num: "02", label: "Round 1: AMCAT & Pattern Spec", meta: "Reported", isActual: true },
      { id: "wt4-tech", num: "03", label: "Round 2: Tech Interview Qs", meta: "14 Qs", isActual: true },
      { id: "wt4-hr", num: "04", label: "Round 3: HR Qs & Source Link", meta: "7 Qs", isActual: true },
    ],
    sections: [
      {
        id: "wt4-ov",
        num: "1",
        title: "Overview & Selection Funnel",
        subtitle: "NIT Srinagar on-campus Project Engineer Turbo hiring",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Funnel", "Key Rules Disclosed"],
            widths: [24, 22, 54],
            rows: [
              ["R1. AMCAT Written", "180+ -> 26", "5 sections (English, LR, Quant, Automata, 20m WriteX 100 to 400w). No negative marking, NO backtracking, sectional cutoffs."],
              ["R2. Tech Interview", "26 -> 14", "Deep resume grilling (Firebase security, TCP/IP layers), Java, OOP, DBMS, Stack/Queue, and 3-switches puzzle. ~75 to 80% accuracy suffices."],
              ["R3. HR Interview", "14 -> 11 Selected", "Behavioral proofs of self-claimed traits plus resume hobbies (Counter-Strike)."],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "NIT Srinagar Turbo Pipeline",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "AMCAT OA", sub: "180+ -> 26" },
                { title: "Tech Intv", sub: "26 -> 14", accent: true },
                { title: "HR Intv", sub: "14 -> 11" },
                { title: "Verdict", sub: "Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "wt4-oa",
        num: "2",
        title: "Round 1: Reported Pattern & Rotation Specs",
        subtitle: "Exact OA pattern reported for N=4 (NO solution code)",
        forceNewCol: true,
        isActual: false,
        badge: "OA SPECS",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Reported OA Q1: Symmetric Triangle Number Pattern",
              tag: "REPORTED OA",
              statement: "For input N, print N expanding rows starting from (N-1) repeated once up to (2N-2) repeated N times, followed by the exact mirror descending back to (N-1).",
              rules: ["Numbers on each row separated by a single space."],
              constraints: ["1 <= N <= 20"],
              samples: [{ label: "Reported Sample (N=4)", input: "4", output: "3\n4 4\n5 5 5\n6 6 6 6\n6 6 6 6\n5 5 5\n4 4\n3" }],
            },
          },
          {
            type: "bullets",
            items: [
              "English: Acronym/synonym, sentence arrangement, paragraph comprehension.",
              "LR: Blood relations, directions, sequences, word coding, data sufficiency.",
              "Quant: Percentage, profit/loss, ratio, probability, speed/time.",
              "OA Q2: Check whether two strings are rotations of each other.",
            ],
          },
        ],
      },
      {
        id: "wt4-tech",
        num: "3",
        title: "Round 2: Reported Technical Interview Questions",
        subtitle: "Project security, networking, Java trick Q (answer omitted!), and puzzle",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL TECH (14)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Project Security", text: "Explain project approach, vulnerabilities, novelty, and how to stop snooping/eavesdropping on a Firebase real-time database app." },
              { num: "T2", subLabel: "Security", text: "Explain encryption, encrypting algorithms, and Cain & Abel software." },
              { num: "T3", subLabel: "Networking", text: "Explain the TCP/IP model and how you would implement all layers with inputs/outputs (resume-triggered)." },
              { num: "T4", subLabel: "Networking", text: "What is the difference between an IP Address and a Network Address?" },
              { num: "T5", subLabel: "Profile", text: "What are your skills and what types of software have you used?" },
              { num: "T6", subLabel: "Cloud", text: "What is cloud computing?" },
              { num: "T7", subLabel: "DBMS", text: "What is DBMS, and what are the types of DBMS?" },
              { num: "T8", subLabel: "C++ OOP", text: "Explain polymorphism and pure virtual functions." },
              { num: "T9", subLabel: "Java Trick Q", text: "In Java, is there any way to execute 'special instructions' before the main method executes?" },
              { num: "T10", subLabel: "Java Core", text: "Explain Java access modifiers and their visibility across inheritance and packages." },
              { num: "T11", subLabel: "OOP", text: "Contrast function overloading and function overriding." },
              { num: "T12", subLabel: "DSA", text: "Give real-life examples and applications of Stacks and Queues." },
              { num: "T13", subLabel: "Puzzle", text: "Solve the classic 3 switches and 1 bulb puzzle." },
              { num: "T14", subLabel: "Engineering", text: "According to you, what does it take to be a product engineer?" },
            ],
          },
        ],
      },
      {
        id: "wt4-hr",
        num: "4",
        title: "Round 3: Reported HR Qs & Source Link",
        subtitle: "Resume-proof HR prompts plus original verification record",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL HR (7)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "H1", subLabel: "Behavioral", text: "Tell me about a time you faced a problem and solved it yourself." },
              { num: "H2", subLabel: "Motivation", text: "Why Wipro? Why should we hire you?" },
              { num: "H3", subLabel: "Trait Proof", text: "How can you prove that you are helpful and honest?" },
              { num: "H4", subLabel: "Goals", text: "Where do you see yourself in 5 years?" },
              { num: "H5", subLabel: "Attitude", text: "How can you demonstrate enthusiasm and positivity?" },
              { num: "H6", subLabel: "Resume Hobby", text: "Do you think listing Counter-Strike on your resume is worthwhile?" },
              { num: "H7", subLabel: "Location", text: "Do you have any location constraints?" },
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/wipro-turbo-hiring-interview-experience-on-campus/"],
            ],
          },
        ],
      },
    ],
  },

  // 5. Wipro Turbo Interview Experience 5 (Digital Turbo)
  {
    filename: "Wipro_Turbo_Interview_Experience_5.pdf",
    logoSub: "DIGITAL TURBO",
    headerPrefix: "WIPRO TURBO",
    headerShort: "EXPERIENCE 5",
    pdfSubject: "Wipro Turbo Interview Experience 5 - Questions Only",
    footerBottom: "BEENEXT  |  Wipro Turbo Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  WIPRO TURBO",
    title: "Wipro Turbo Interview Experience 5",
    subtitle: "Wipro Digital (Turbo Profile)  |  Project Engineer  |  CoCubes OA",
    reportTypeBadge: "VERIFIED GFG REPORT  |  200 to 300 -> 60 to 70 -> 30  |  SELECTED",
    coverStats: [
      { value: "300->30", label: "SELECTION FUNNEL" },
      { value: "60Q / 70m", label: "COCUBES MCQ" },
      { value: "Digital", label: "DOMAIN PROFILE" },
      { value: "6 to 7h", label: "HR WAIT TIME" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks (historical Wipro Digital Turbo report). Covers CoCubes Part 1.1 (70m/60Q MCQ) + Part 1.2 Programming (prime factor sum, perfect squares, possible triangles in range, X/square/right-triangle patterns), Digital-domain Technical Interview (DSA, OOP, C++, Java, ML & frontend projects), and HR after a 6 to 7 hour wait. 30 selected. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "wt5-ov", num: "01", label: "Overview & CoCubes Funnel", meta: "Selected", isActual: true },
      { id: "wt5-oa", num: "02", label: "Part 1.2 Coding Specs", meta: "3 Specs", isActual: false },
      { id: "wt5-intv", num: "03", label: "Rounds 2 & 3: Tech & HR Areas", meta: "7 Areas", isActual: true },
      { id: "wt5-src", num: "04", label: "Checklist & Verified Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "wt5-ov",
        num: "1",
        title: "Overview & Funnel (200 to 300 -> 30)",
        subtitle: "Wipro Digital Turbo Project Engineer profile (CoCubes gated coding)",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Stage", "Count / Duration", "Reported Details"],
            widths: [24, 24, 52],
            rows: [
              ["R1 Part 1.1 MCQ", "60 Qs | 70 min | CoCubes", "20 Tech (C/C++/Java: DS, OOPs, I/O), 20 LR, 20 Verbal (RC, meanings, error correction). Sectional cutoff enforced."],
              ["R1 Part 1.2 Coding", "Language Choice", "Unlocked after clearing Part 1.1: prime factors sum, perfect squares, possible triangles in range, X/square/triangle patterns."],
              ["R2. Digital Tech Intv", "60 to 70 shortlisted", "DSA, OOPs, C++/Java basics, deep ML + frontend project discussions."],
              ["R3. HR Interview", "30 selected total", "6 to 7h wait (last candidate called): family background, life goals, character Qs, location preference."],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Wipro Digital Turbo Pipeline",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "Part 1.1 MCQ", sub: "60Q / 70m" },
                { title: "Part 1.2 Code", sub: "Math & Pat.", accent: true },
                { title: "Digital Tech", sub: "60 to 70 Left" },
                { title: "HR -> Selected", sub: "30 Offers", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "wt5-oa",
        num: "2",
        title: "Reconstructed Specs for Part 1.2 Coding Tasks",
        subtitle: "Specs only aligned to reported problem families (NO solutions or code)",
        forceNewCol: true,
        isActual: false,
        badge: "3 SPECS",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Spec A: Sum of Distinct Prime Factors",
              tag: "REPORTED TOPIC",
              statement: "Given integer N >= 2, print the sum of all distinct prime factors dividing N.",
              rules: ["Output: Single integer sum."],
              constraints: ["2 <= N <= 10^6"],
              samples: [{ label: "Sample 1", input: "12", output: "5" }],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "Spec B: Count Perfect Squares in [L, R]",
              tag: "REPORTED TOPIC",
              statement: "Given integers L and R, count how many integers k^2 lie in the closed range [L, R].",
              rules: ["Output: Single integer count."],
              constraints: ["1 <= L <= R <= 10^9"],
              samples: [{ label: "Sample 1", input: "3 20", output: "3" }],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "Spec C: Valid Triangles in Array Range",
              tag: "REPORTED TOPIC",
              statement: "Given N positive integers representing side lengths, count triplets (i<j<k) satisfying the triangle inequality.",
              rules: ["Output: Integer count of valid triplets."],
              constraints: ["3 <= N <= 1000"],
              samples: [{ label: "Sample 1", input: "4\n4 6 3 7", output: "3" }],
            },
          },
        ],
      },
      {
        id: "wt5-intv",
        num: "3",
        title: "Rounds 2 & 3: Reported Interview Areas",
        subtitle: "Digital domain technical + general HR discussion",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL AREAS (7)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "DSA", text: "Answer core Data Structures and Algorithms questions (exact prompts undisclosed)." },
              { num: "T2", subLabel: "OOPs", text: "Explain Object-Oriented Programming concepts." },
              { num: "T3", subLabel: "Languages", text: "Answer foundational questions on C++ and Java." },
              { num: "T4", subLabel: "Projects", text: "Deep technical discussion of Machine Learning and Frontend Development projects." },
              { num: "H1", subLabel: "HR", text: "Discuss your family background." },
              { num: "H2", subLabel: "HR", text: "What do you want to achieve in life? (Plus general character questions.)" },
              { num: "H3", subLabel: "HR", text: "State your preferred work location." },
            ],
          },
        ],
      },
      {
        id: "wt5-src",
        num: "4",
        title: "Pattern Practice & Verified Source Link",
        subtitle: "Patience & confidence emphasized during long interview waits",
        forceNewCol: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Patterns", text: "Print an N x N hollow square, an N-row X diagonal pattern, and a right-angle star triangle cleanly." },
              { num: "P2", subLabel: "ML + FE", text: "Explain how a frontend UI consumes predictions from an ML model API while handling loading and timeout states." },
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks - Interview Experiences"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/wipro-digital-interview-turbo-profile-for-the-role-of-project-engineer/"],
            ],
          },
        ],
      },
    ],
  },
];
