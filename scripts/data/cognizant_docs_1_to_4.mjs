/**
 * Cognizant Interview Experiences 1–4:
 * - GenC Interview Experience 1 (Python Cluster)
 * - GenC Interview Experience 2 (Java Cluster)
 * - GenC Pro Interview Experience 1 (Cybersecurity Cluster)
 * - GenC Next Interview Experience 1 (Java Cluster)
 *
 * STRICT RULES:
 * - ZERO dates, months, or years anywhere outside verbatim original source URLs.
 * - ZERO answers, solutions, hints, solution approaches, SQL solutions, or code implementations.
 */

export const COGNIZANT_DOCS_1_TO_4 = [
  // =========================================================================
  // 1. Cognizant GenC Interview Experience 1 (Python Cluster)
  // =========================================================================
  {
    filename: "Cognizant_GenC_Interview_Experience_1.pdf",
    logoSub: "GENC TRACK",
    headerPrefix: "COGNIZANT GENC",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "Cognizant GenC Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Cognizant GenC Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  COGNIZANT GENC",
    title: "Cognizant GenC Interview Experience 1",
    subtitle: "GenC Role | Python Skill Cluster | Campus Hiring",
    reportTypeBadge: "VERIFIED GFG REPORT  |  PYTHON CLUSTER  |  3 STAGES",
    coverStats: [
      { value: "3", label: "STAGES REPORTED" },
      { value: "204/500", label: "SCREEN FUNNEL" },
      { value: "1h+30m", label: "CODE + SQL OA" },
      { value: "11 Q", label: "INTERVIEW QS" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks. Preserves the candidate's reported Python Cluster hiring pattern: online Communication & Aptitude screening on iON CoCubes, offline technical assessment (Coding, SQL, Cloud MCQs, Python MCQs), and virtual Superset interview. Exact OA coding statements and SQL schemas were not disclosed; Section 4 provides separately labeled practice specifications aligned to those topics. Strictly QUESTIONS ONLY — zero answers, hints, or solutions.",
    footerLeft: "BEENEXT  |  Cognizant GenC Interview Experience 1  |  Questions Only",
    tocEntries: [
      { id: "g1-ov", num: "01", label: "Candidate Overview & Funnel", meta: "Python", isActual: true },
      { id: "g1-oa", num: "02", label: "Technical Assessment (Python Cluster)", meta: "4 Parts", isActual: true },
      { id: "g1-intv", num: "03", label: "Reported Interview Questions", meta: "11 Qs", isActual: true },
      { id: "g1-pr-code", num: "04", label: "Practice Coding & 3-Table SQL Spec", meta: "Practice" },
      { id: "g1-pr-q", num: "05", label: "Practice: Python, OOPs & Cloud MCQs", meta: "8 Qs" },
      { id: "g1-src", num: "06", label: "Checklist & Verified Source Link", meta: "Ref" },
    ],
    sections: [
      {
        id: "g1-ov",
        num: "1",
        title: "Company, Role & Candidate Overview",
        subtitle: "Python Skill Cluster | On-Campus / Superset recruitment flow",
        isActual: true,
        badge: "VERIFIED REPORT",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [35, 65],
            rows: [
              ["Company / Role", "Cognizant — GenC"],
              ["Candidate", "Shivani Bhure (Amravati, Maharashtra)"],
              ["Skill Cluster", "Python Cluster (Python, OOPs, ANSI SQL, Cloud Fundamentals)"],
              ["Application Platform", "Superset (screening on iON CoCubes)"],
              ["Initial Screening", "Online Communication & Aptitude Assessment (challenging aptitude)"],
              ["Screening Funnel", "Approximately 500 appeared -> 204 qualified for technical round"],
              ["Interview Venue / Mode", "Shri Ramdeobaba College of Engineering, Nagpur — Virtual (Superset)"],
              ["Reporting / Slot", "Reporting at 9:30 AM; interview began at 10:15 AM (document verification first)"],
              ["Final Outcome", "Positive outlook shared; final selection status not disclosed in report"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "funnel",
              title: "Reported Initial Screening Funnel",
              tag: "FUNNEL",
              height: 82,
              stages: [
                { label: "Online Comm & Aptitude (CoCubes)", count: "~500", ratio: 1.0 },
                { label: "Shortlisted to Offline Tech OA", count: "204 (40.8%)", ratio: 0.408, accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "g1-oa",
        num: "2",
        title: "Round 2: Offline Technical Assessment (Python Cluster)",
        subtitle: "4 timed subsections across Coding, ANSI SQL, Cloud, and Python MCQs",
        isActual: true,
        badge: "OFFLINE OA",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Duration & Items", "Disclosed Scope & Difficulty"],
            widths: [24, 24, 52],
            rows: [
              ["a) Coding", "1 Hour / 2 Problems", "Two medium-level coding problems focused primarily on arrays and strings. Exact statements undisclosed."],
              ["b) SQL Queries", "30 Min / 2 Queries", "One easy query using SQL built-in functions; one advanced query involving JOINS across three tables."],
              ["c) Cloud MCQs", "15 Min / 10 MCQs", "Cloud Fundamentals multiple-choice questions. Verbatim prompts undisclosed."],
              ["d) Python MCQs", "10 Min / 10 MCQs", "Python programming fundamentals and OOPs concepts. Verbatim prompts undisclosed."],
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "UNDISCLOSED ASSESSMENT STATEMENTS",
            text: "The candidate report did not include verbatim text for the iON CoCubes aptitude items, the two medium array/string OA coding prompts, the two SQL schemas, or the 20 MCQs. All practice tasks in Sections 4 and 5 are separately labeled.",
          },
        ],
      },
      {
        id: "g1-intv",
        num: "3",
        title: "Round 3: Reported Virtual Interview Questions",
        subtitle: "Briefing and document verification preceded the Superset technical interview",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (11)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Tell me about yourself." },
              { num: "Q2", subLabel: "Academics", text: "Discuss the core academic subjects studied: Data Structures, DSS, Operating Systems, and DBMS." },
              { num: "Q3", subLabel: "DSA", text: "What are LIFO and FIFO?" },
              { num: "Q4", subLabel: "DSA", text: "Explain practical applications of Stack and Queue." },
              { num: "Q5", subLabel: "DSA", text: "What is a Tree data structure?" },
              { num: "Q6", subLabel: "ML", text: "What is Supervised Learning? Give an example." },
              { num: "Q7", subLabel: "ML", text: "Name some Unsupervised Learning algorithms." },
              { num: "Q8", subLabel: "Data Science", text: "What are Outliers? How do you detect them?" },
              { num: "Q9", subLabel: "Data Science", text: "How do you handle missing values in a dataset?" },
              { num: "Q10", subLabel: "HR", text: "Are you ready to relocate?" },
              { num: "Q11", subLabel: "Live Coding", text: "Two live tasks: (a) Input your full name and count its length excluding spaces; (b) Reverse a string using the two-pointer technique." },
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "CANDIDATE FEEDBACK",
            text: "The candidate described the process as well-structured, professional, and focused on both conceptual clarity and practical problem-solving.",
          },
        ],
      },
      {
        id: "g1-pr-code",
        num: "4",
        title: "Live Coding Specs & Practice 3-Table SQL Task",
        subtitle: "Q11 reconstructed I/O specs + separately labeled Python OA & SQL practice (no solutions)",
        forceNewCol: true,
        isActual: false,
        badge: "SPECS & SQL",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Reported Task A: Name Length Excluding Spaces",
              tag: "INTERVIEW TASK",
              statement:
                "Given a full name string S containing alphabetic characters and spaces, count and print the total number of non-space characters in S.",
              rules: ["Input: One line string S (leading, trailing, or multiple inner spaces possible).", "Output: Single integer count."],
              constraints: ["1 <= |S| <= 1000"],
              samples: [
                { label: "Sample 1", input: "Ada Lovelace", output: "11" },
                { label: "Sample 2", input: "  A  B  C ", output: "3" },
              ],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "P1. Rotate Array Right by K Steps  [PRACTICE]",
              tag: "PRACTICE - MEDIUM",
              statement:
                "Given an integer array A of length N and a non-negative integer K, rotate the array to the right by K positions. K can exceed N.",
              rules: ["Input Line 1: Integers N and K.", "Input Line 2: N integers A[0..N-1].", "Output: Rotated array elements separated by spaces."],
              constraints: ["1 <= N <= 10^5", "0 <= K <= 10^9"],
              samples: [
                { label: "Sample 1", input: "7 3\n1 2 3 4 5 6 7", output: "5 6 7 1 2 3 4" },
                { label: "Sample 2", input: "3 4\n10 20 30", output: "30 10 20" },
              ],
            },
          },
          {
            type: "sqlSpec",
            spec: {
              title: "P2. Three-Table Course Enrollment Summary",
              tag: "PRACTICE - 3 JOINS",
              context: "Aligned to the reported 3-table JOIN SQL requirement. Write your query independently without solutions.",
              tables: [
                {
                  headers: ["students (student_id, name, dept)", "enrollments (student_id, course_id, grade)", "courses (course_id, title, credits)"],
                  widths: [33, 35, 32],
                  rows: [
                    ["1, Asha, CS", "1, 101, 88", "101, DBMS, 4"],
                    ["2, Ravi, IT", "1, 102, 74", "102, Cloud, 3"],
                    ["3, Neha, CS", "2, 101, 91", "103, ML, 4"],
                  ],
                },
              ],
              requirements: [
                "Join students, enrollments, and courses to report total credits completed and average grade per student.",
                "Include only students enrolled in at least two courses with average grade strictly above 75.",
                "Order by average grade descending, then student name ascending.",
              ],
              expectedCols: "student_name | dept | course_count | total_credits | avg_grade",
            },
          },
        ],
      },
      {
        id: "g1-pr-q",
        num: "5",
        title: "Additional Practice: Python, OOPs, Cloud & ML",
        subtitle: "Unique practice questions matching Python Cluster scope (zero answers or hints)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE (8 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P3", subLabel: "Python", text: "Compare shallow copy and deep copy when duplicating a nested Python list containing dictionary elements." },
              { num: "P4", subLabel: "Python", text: "Contrast generator functions using yield with standard functions returning a fully materialized list." },
              { num: "P5", subLabel: "Python OOP", text: "Explain the purpose of self, __init__, and @staticmethod inside a Python class definition." },
              { num: "P6", subLabel: "ANSI SQL", text: "Differentiate built-in scalar string functions (TRIM, UPPER, SUBSTRING, LENGTH) from aggregate functions (COUNT, AVG, SUM)." },
              { num: "P7", subLabel: "Cloud", text: "Compare object storage, block storage, and file storage by use case in a cloud-hosted analytics workflow." },
              { num: "P8", subLabel: "Cloud", text: "Explain how Identity and Access Management (IAM) least-privilege policies reduce blast radius on cloud workloads." },
              { num: "P9", subLabel: "ML / Stats", text: "Compare IQR-based outlier detection against Z-score filtering on heavily skewed numeric features." },
              { num: "P10", subLabel: "Data Prep", text: "When is median imputation preferred over mean imputation or row deletion for missing feature values?" },
            ],
          },
        ],
      },
      {
        id: "g1-src",
        num: "6",
        title: "Checklist & Verified Source Link",
        subtitle: "Python Cluster GenC revision record",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Prepare strongly for iON CoCubes aptitude — only about 2 out of 5 applicants cleared screening here.",
              "Drill 3-table ANSI SQL joins and built-in functions under a 30-minute timer.",
              "Rehearse two-pointer string manipulation, Stacks/Queues/Trees, and foundational ML concepts if listed on your resume.",
              "Bring required identification and resume copies for offline Superset verification.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks — Interview Experiences"],
              ["Article Title", "Cognizant Hiring Experience for GenC Role"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/cognizant-hiring-experience-for-genc-role/"],
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. Cognizant GenC Interview Experience 2 (Java Cluster)
  // =========================================================================
  {
    filename: "Cognizant_GenC_Interview_Experience_2.pdf",
    logoSub: "GENC TRACK",
    headerPrefix: "COGNIZANT GENC",
    headerShort: "EXPERIENCE 2",
    pdfSubject: "Cognizant GenC Interview Experience 2 - Questions Only",
    footerBottom: "BEENEXT  |  Cognizant GenC Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  COGNIZANT GENC",
    title: "Cognizant GenC Interview Experience 2",
    subtitle: "GenC Role | Cluster 1 — Java | Campus Placement Drive",
    reportTypeBadge: "VERIFIED GFG REPORT  |  JAVA CLUSTER  |  INTERIM OFFER",
    coverStats: [
      { value: "4", label: "ROUNDS REPORTED" },
      { value: "90 min", label: "OFFLINE CODING OA" },
      { value: "25 min", label: "TECH INTERVIEW" },
      { value: "4 to 5 d", label: "RESULT WAIT" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks. Preserves the candidate's reported Cluster 1 (Java) campus placement flow: home Communication (~30 min), home Aptitude (~45 to 60 min), offline 90-min Technical Coding + MCQ round (2 SQL, 2 Java, 1 HTML/CSS/JS, 10 cluster MCQs), and ~25-min Superset interview. Candidate received an Interim Offer and later progressed to a higher GenC Next selection. Verbatim OA statements were undisclosed; Sections 4 and 5 are separately labeled. Strictly QUESTIONS ONLY.",
    footerLeft: "BEENEXT  |  Cognizant GenC Interview Experience 2  |  Questions Only",
    tocEntries: [
      { id: "g2-ov", num: "01", label: "Role Overview & Selection Process", meta: "Java", isActual: true },
      { id: "g2-oa", num: "02", label: "Rounds 1 to 3: Comm, Apt & 90m Tech OA", meta: "Reported", isActual: true },
      { id: "g2-intv", num: "03", label: "Round 4: Reported Interview Questions", meta: "8 Qs", isActual: true },
      { id: "g2-pr-code", num: "04", label: "Java Tasks, SQL & Frontend Practice", meta: "Practice" },
      { id: "g2-pr-q", num: "05", label: "Practice: Core Java, OOPs & SQL", meta: "8 Qs" },
      { id: "g2-src", num: "06", label: "Checklist & Verified Source Link", meta: "Ref" },
    ],
    sections: [
      {
        id: "g2-ov",
        num: "1",
        title: "Role Overview & Interim Offer Mechanics",
        subtitle: "Cluster 1 (Java) | Final-year B.Tech campus placement drive",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [35, 65],
            rows: [
              ["Company / Role", "Cognizant — GenC (Cluster 1: Java)"],
              ["Candidate Status", "Final-year B.Tech student, campus placement drive (India)"],
              ["Platform", "Superset (laptop inside college for final interview)"],
              ["Result Turnaround", "Results released within 4 to 5 days"],
              ["Superset Signal", "'Interim Offer' on application confirms selection"],
              ["Tier Upgrade Note", "After 2 to 3 days, college announced GenC Pro & GenC Next upgrades based on cumulative scores; non-upgraded retain GenC offer"],
              ["Final Outcome", "Selected (upgraded to GenC Next)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 4-Round Java Cluster Pipeline",
              tag: "STAGE FLOW",
              height: 86,
              caption: "Beginner-friendly interview focusing on OOPs, exception handling, and SQL joins.",
              steps: [
                { title: "1. Comm", sub: "~30m Home", accent: true },
                { title: "2. Aptitude", sub: "45-60m Home" },
                { title: "3. Coding OA", sub: "90m Offline", accent: true },
                { title: "4. Interview", sub: "~25m Superset" },
                { title: "Result", sub: "4-5d Interim", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "g2-oa",
        num: "2",
        title: "Rounds 1 to 3: Screening & 90-Minute Technical OA",
        subtitle: "Exact modes, durations, and Cluster 1 question split",
        isActual: true,
        badge: "ROUNDS 1 TO 3",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Duration / Mode", "Disclosed Pattern & Obstacles"],
            widths: [20, 26, 54],
            rows: [
              ["1. Communication", "~30m / Online (Home)", "Spoken English, listening, comprehension, grammar. No technical items; straightforward."],
              ["2. Aptitude", "45-60m / Online (Home)", "Quantitative aptitude, logical reasoning, verbal ability. Obstacle: strict time management."],
              ["3. Technical OA", "90m / In-Campus Offline", "2 SQL queries + 2 Java programs + 1 HTML/CSS/JS task + 10 MCQs on allotted cluster. Cluster items vary — targeted prep required."],
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "UNDISCLOSED OA ITEMS",
            text: "Exact wording of the 2 SQL queries, 2 Java problems, 1 HTML/CSS/JS task, and 10 cluster MCQs were not published in the report.",
          },
        ],
      },
      {
        id: "g2-intv",
        num: "3",
        title: "Round 4: Reported Interview Questions (~25 Min)",
        subtitle: "Friendly, fundamentals-focused Superset interview from college lab",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (8)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "OOPs", text: "Explain basic OOPs definitions and core principles." },
              { num: "Q2", subLabel: "Java Exceptions", text: "Explain exception handling concepts in Java." },
              { num: "Q3", subLabel: "Java Coding", text: "Write a Java program that handles ArithmeticException and prints a custom error message." },
              { num: "Q4", subLabel: "Java OOP Coding", text: "Write a simple Java program demonstrating Abstraction." },
              { num: "Q5", subLabel: "SQL", text: "Write a SQL query involving JOINs and explain its output." },
              { num: "Q6", subLabel: "HR", text: "Are you okay with working in shifts?" },
              { num: "Q7", subLabel: "HR", text: "Are you comfortable working with any technology stack?" },
              { num: "Q8", subLabel: "HR", text: "Are you open to relocation?" },
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "CANDIDATE REFLECTION",
            text: "Evaluator checked conceptual clarity and coding fundamentals rather than advanced DSA. Stable internet and calm communication made the Superset session smooth.",
          },
        ],
      },
      {
        id: "g2-pr-code",
        num: "4",
        title: "Coding Specs, Practice SQL & Frontend Task",
        subtitle: "Reconstructed I/O for Q3 + separately labeled SQL/Web practice (no solutions)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE ONLY",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Reported Task: Safe Division (ArithmeticException)",
              tag: "JAVA TASK",
              statement:
                "Read two integers A and B. Perform integer division A / B inside proper exception handling so that dividing by zero prints 'Cannot divide by zero' instead of terminating abruptly; otherwise print the quotient.",
              rules: ["Input: Two space-separated integers A and B.", "Output: Quotient or custom error message."],
              constraints: ["-10^6 <= A, B <= 10^6"],
              samples: [
                { label: "Sample 1", input: "20 4", output: "5" },
                { label: "Sample 2", input: "10 0", output: "Cannot divide by zero" },
              ],
            },
          },
          {
            type: "sqlSpec",
            spec: {
              title: "P1. Active Department Salary Join",
              tag: "PRACTICE - SQL",
              context: "Write a SQL query joining the two tables below (zero SQL solution provided).",
              tables: [
                {
                  headers: ["employees (emp_id, name, dept_id, salary)", "departments (dept_id, dept_name, city)"],
                  widths: [54, 46],
                  rows: [
                    ["1, Kiran, 10, 48000", "10, Platform, Chennai"],
                    ["2, Maya, 20, 62000", "20, Cloud, Pune"],
                    ["3, Dev, NULL, 40000", "30, Testing, Kochi"],
                  ],
                },
              ],
              requirements: [
                "List every employee alongside their department name and city — show 'Unassigned' if dept_id is NULL.",
                "Highlight how the output row count changes when switching between INNER JOIN and LEFT JOIN.",
              ],
              expectedCols: "emp_name | dept_name | city | salary",
            },
          },
          {
            type: "frontendSpec",
            spec: {
              title: "P2. Course Registration Form Validator",
              tag: "PRACTICE - HTML/CSS/JS",
              description: "Create a compact registration form card validating name, email, and track selection without reloading the page.",
              requirements: [
                "Include inputs for Full Name, Email, Track dropdown (Java, Python, Cloud), and Submit button.",
                "Show inline validation text directly under invalid fields and render a confirmation banner on valid submission.",
              ],
              acceptance: [
                "Reject blank names and malformed email formats without using browser alert dialogs.",
                "Clear field errors automatically once the user corrects input.",
              ],
            },
          },
        ],
      },
      {
        id: "g2-pr-q",
        num: "5",
        title: "Additional Practice: Core Java, OOPs & SQL",
        subtitle: "Unique practice questions aligned to Java Cluster (zero answers or hints)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE (8 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P3", subLabel: "Java", text: "Contrast checked exceptions and unchecked exceptions in Java using IOException and ArithmeticException." },
              { num: "P4", subLabel: "Java", text: "Compare throw and throws keywords by stating where each appears in method definitions and runtime control flow." },
              { num: "P5", subLabel: "Java", text: "Explain why a final class cannot be subclassed and how a final reference differs from an immutable object." },
              { num: "P6", subLabel: "Java", text: "Differentiate abstract classes with constructors from interfaces containing default and static methods." },
              { num: "P7", subLabel: "Java", text: "Compare String, StringBuilder, and StringBuffer for repeated concatenation inside loops and multi-threaded code." },
              { num: "P8", subLabel: "SQL", text: "Contrast ON clause conditions with WHERE clause filters inside a LEFT JOIN query." },
              { num: "P9", subLabel: "Web Tech", text: "Explain the difference between block, inline, and inline-block CSS display values using a form layout example." },
              { num: "P10", subLabel: "HR Prep", text: "How would you justify flexibility to join any assigned technology cluster while still showcasing your primary Java strength?" },
            ],
          },
        ],
      },
      {
        id: "g2-src",
        num: "6",
        title: "Checklist & Verified Source Link",
        subtitle: "Java Cluster GenC verification record",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Manage pacing tightly during the 45 to 60 min Aptitude round taken from home.",
              "Cover all four Cluster 1 OA formats: Java coding, SQL JOINs, HTML/CSS/JS, and cluster MCQs.",
              "Prepare handwritten-clean OOPs and Exception Handling snippets before your Superset slot.",
              "Monitor your Superset dashboard closely for the 'Interim Offer' status within 4 to 5 days.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks — Interview Experiences"],
              ["Article Title", "Cognizant Interview Experience for GEN-C Role (cluster 1-Java)"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/cognizant-interview-experience-for-gen-c-role-cluster-1-java-2025-campus-placement/"],
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. Cognizant GenC Pro Interview Experience 1 (Cybersecurity Cluster)
  // =========================================================================
  {
    filename: "Cognizant_GenC_Pro_Interview_Experience_1.pdf",
    logoSub: "GENC PRO TRACK",
    headerPrefix: "COGNIZANT GENC PRO",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "Cognizant GenC Pro Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Cognizant GenC Pro Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  COGNIZANT GENC PRO",
    title: "Cognizant GenC Pro Interview Experience 1",
    subtitle: "GenC Pro Role | Cybersecurity Cluster | On-Campus (Superset)",
    reportTypeBadge: "VERIFIED GFG REPORT  |  CYBERSECURITY  |  LOI RECEIVED",
    coverStats: [
      { value: "5", label: "STAGES REPORTED" },
      { value: "90+60m", label: "APT + TECH OA" },
      { value: "40-45m", label: "VIDEO INTV" },
      { value: "26 Q", label: "ACTUAL QS" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks. Preserves the candidate's on-campus Superset GenC Pro Cybersecurity experience: automatic screening via uploaded certificates, 30m fast-paced Communication, 90m Aptitude + Gamified puzzles, 60m Tech Assessment (Java + SQL cluster), and 40-45m virtual interview with integrated code editor. All 26 reported technical and HR questions are preserved verbatim. Candidate received Interim Offer followed by Letter of Intent (LOI). Strictly QUESTIONS ONLY.",
    footerLeft: "BEENEXT  |  Cognizant GenC Pro Interview Experience 1  |  Questions Only",
    tocEntries: [
      { id: "gp1-ov", num: "01", label: "Role Overview & Stage Pipeline", meta: "Pro", isActual: true },
      { id: "gp1-oa", num: "02", label: "Rounds 1 to 4: Comm, Games & Tech OA", meta: "Reported", isActual: true },
      { id: "gp1-tech", num: "03", label: "Interview: 19 Reported Tech Questions", meta: "19 Qs", isActual: true },
      { id: "gp1-hr", num: "04", label: "Interview: 7 Reported HR Questions", meta: "7 Qs", isActual: true },
      { id: "gp1-code", num: "05", label: "Duplicate Chars Spec & SQL/Web Practice", meta: "Practice" },
      { id: "gp1-pr", num: "06", label: "Practice: Security & Networking Deep Dive", meta: "6 Qs" },
      { id: "gp1-src", num: "07", label: "Checklist & Verified Source Link", meta: "Ref" },
    ],
    sections: [
      {
        id: "gp1-ov",
        num: "1",
        title: "Role Overview & Certification-Driven Shortlist",
        subtitle: "GenC Pro Cybersecurity | Single Superset registration covering GenC / Pro / Next",
        isActual: true,
        badge: "LOI RECEIVED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [35, 65],
            rows: [
              ["Company / Role", "Cognizant — GenC Pro (Cybersecurity)"],
              ["Registration Model", "Unified Superset form; NO separate registration for GenC / Pro / Next"],
              ["Role Mapping Factor", "Uploaded domain certifications + assessment performance"],
              ["Assigned Tech Cluster", "Java + SQL cluster (alongside Cybersecurity evaluation)"],
              ["Interview Platform", "Customized virtual meeting room w/ integrated code editor; email + SMS alert"],
              ["Final Outcome", "Interim Offer on Superset -> Letter of Intent (LOI) received"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 5-Stage GenC Pro Cybersecurity Flow",
              tag: "STAGE FLOW",
              height: 86,
              caption: "Fast-paced audio in Comm and adaptive gamified puzzles were key reported obstacles.",
              steps: [
                { title: "1. Screen", sub: "Certs Upload", accent: true },
                { title: "2. Comm", sub: "30m Superset" },
                { title: "3. Apt+Games", sub: "90m Adaptive", accent: true },
                { title: "4. Tech OA", sub: "60m Java+SQL" },
                { title: "5. Interview", sub: "40-45m Video", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "gp1-oa",
        num: "2",
        title: "Rounds 1 to 4: Assessments & Reported Obstacles",
        subtitle: "Exact durations and section focus areas disclosed by the candidate",
        isActual: true,
        badge: "ASSESSMENTS",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Duration / Mode", "Focus & Candidate Obstacles"],
            widths: [21, 23, 56],
            rows: [
              ["1. Screening", "Online (Superset)", "Eligible candidates automatically received assessment invites after uploading credentials/certificates."],
              ["2. Communication", "30m / Online", "Listening, grammar correction, sentence formation, fluency, pronunciation. Fast-paced audio required full concentration."],
              ["3. Apt & Gamified", "90m / Online", "Quantitative aptitude, logical reasoning, pattern recognition, and real-time puzzle games. Adaptive difficulty & tight timers."],
              ["4. Technical OA", "60m / Online", "Programming logic, code debugging, output prediction (Java + SQL cluster). Exact problems not disclosed."],
            ],
          },
        ],
      },
      {
        id: "gp1-tech",
        num: "3",
        title: "Round 5: 19 Reported Technical Questions",
        subtitle: "Cybersecurity, Java, HTML5, CSS, JavaScript, and SQL (40 to 45 min total)",
        forceNewPage: true,
        isActual: true,
        badge: "TECH QS (19)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Introduce yourself." },
              { num: "Q2", subLabel: "Cybersecurity", text: "What is cryptography and why is it used?" },
              { num: "Q3", subLabel: "Cybersecurity", text: "What are the different types of cryptographic algorithms?" },
              { num: "Q4", subLabel: "Cybersecurity", text: "What is phishing, and what are the types of phishing?" },
              { num: "Q5", subLabel: "Cybersecurity", text: "How do you identify a phishing email?" },
              { num: "Q6", subLabel: "Cybersecurity", text: "Explain penetration testing." },
              { num: "Q7", subLabel: "Coding", text: "Write a program to print duplicate characters in a string.", followUps: ["How would you improve this program further?"] },
              { num: "Q8", subLabel: "Java vs JS", text: "What is the difference between Java and JavaScript?" },
              { num: "Q9", subLabel: "HTML / CSS", text: "How do you link a CSS file to HTML?" },
              { num: "Q10", subLabel: "HTML", text: "How do you navigate between tabs using HTML?" },
              { num: "Q11", subLabel: "HTML5", text: "What is the purpose of the <canvas> tag?" },
              { num: "Q12", subLabel: "Projects", text: "What validation methods did you use in your projects?" },
              { num: "Q13", subLabel: "SQL", text: "What is the use of SQL for data storage and insertion?" },
              { num: "Q14", subLabel: "SQL DDL", text: "Write a SQL query to add a new column to an existing table." },
              { num: "Q15", subLabel: "SQL", text: "Explain Joins and Union in SQL." },
              { num: "Q16", subLabel: "SQL", text: "What is the difference between DELETE and TRUNCATE?" },
              { num: "Q17", subLabel: "HTML5", text: "How do you use date pickers / calendars in HTML?" },
              { num: "Q18", subLabel: "HTML", text: "What is the difference between ordered and unordered lists?" },
              { num: "Q19", subLabel: "Observation", text: "HTML5 syntax questions were reported as tricky; coding tested clarity and alternative optimization logic." },
            ],
          },
        ],
      },
      {
        id: "gp1-hr",
        num: "4",
        title: "Round 5: 7 Reported HR Questions",
        subtitle: "Behavioral, availability, and role-flexibility checks",
        forceNewCol: true,
        isActual: true,
        badge: "HR QS (7)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "H1", subLabel: "Motivation", text: "Why are you interested in cybersecurity?" },
              { num: "H2", subLabel: "Self-Rating", text: "Rate yourself in Cybersecurity, Java, and SQL." },
              { num: "H3", subLabel: "Flexibility", text: "Are you willing to relocate?" },
              { num: "H4", subLabel: "Flexibility", text: "Are you open to working in shifts?" },
              { num: "H5", subLabel: "Availability", text: "Are you able to join immediately as per the offered onboarding window?" },
              { num: "H6", subLabel: "Role Fit", text: "Are you comfortable taking up different roles if required?" },
              { num: "H7", subLabel: "Closing", text: "Do you have any questions for us?" },
            ],
          },
          {
            type: "codingSpec",
            spec: {
              title: "Reported Coding Spec: Print Duplicate Characters in String",
              tag: "INTERVIEW TASK",
              statement:
                "Given a string S, identify and output all characters that appear more than once in S (exact case-sensitivity and space handling rules were not specified during the live interview — clarify with the panel before coding).",
              rules: ["Input: Single string S.", "Output: Duplicate characters (e.g., sorted or first-seen order; clarify whitespace)."],
              constraints: ["1 <= |S| <= 10^4"],
              samples: [
                { label: "Illustrative Sample 1", input: "programming", output: "r g m" },
                { label: "Illustrative Sample 2", input: "cyber", output: "(none)" },
              ],
            },
          },
        ],
      },
      {
        id: "gp1-code",
        num: "5",
        title: "Practice SQL Schema & HTML5 Task",
        subtitle: "Separately labeled practice tasks aligned to Q14-Q18 (zero solutions)",
        forceNewPage: true,
        isActual: false,
        badge: "PRACTICE SPECS",
        blocks: [
          {
            type: "sqlSpec",
            spec: {
              title: "P1. Security Audit Log Schema Evolution",
              tag: "PRACTICE - SQL DDL/DML",
              context: "Aligned to reported DDL, JOIN, UNION, and DELETE vs TRUNCATE interview prompts. Zero SQL answers included.",
              tables: [
                {
                  headers: ["login_events (event_id, user_id, ip_addr, status)", "alerts (alert_id, user_id, severity, source)"],
                  widths: [52, 48],
                  rows: [
                    ["1, U1, 10.0.0.5, FAIL", "90, U1, HIGH, SIEM"],
                    ["2, U2, 10.0.0.9, OK", "91, U3, LOW, WAF"],
                  ],
                },
              ],
              requirements: [
                "Specify the schema alteration needed to append a nullable VARCHAR column device_os to login_events.",
                "Produce a combined list of distinct user_ids appearing in login_events or alerts.",
                "Contrast which action logs row-by-row removals and preserves rollback capability versus deallocating table pages.",
              ],
              expectedCols: "user_id (distinct list) + schema change statement + behavior comparison",
            },
          },
          {
            type: "frontendSpec",
            spec: {
              title: "P2. Accessible Tabbed HTML5 Dashboard",
              tag: "PRACTICE - HTML5",
              description: "Build a tabbed report panel incorporating semantic lists, a native date-picker input, and an HTML5 drawing canvas.",
              requirements: [
                "Link an external stylesheet cleanly and define three interactive tabs (Overview, Incidents, Timeline).",
                "Render structured findings using an ordered list for priority steps and an unordered list for indicators.",
                "Include a native date input for filtering incidents and a labeled <canvas> region sized responsively.",
              ],
              acceptance: [
                "Switching tabs toggles active state cleanly and preserves keyboard focus order.",
              ],
            },
          },
        ],
      },
      {
        id: "gp1-pr",
        num: "6",
        title: "Additional Practice: Security & Networking",
        subtitle: "Unique Cybersecurity practice prompts (zero answers or hints)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE (6 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P3", subLabel: "Crypto", text: "Compare symmetric encryption, asymmetric encryption, and cryptographic hashing across confidentiality, key distribution, and reversibility." },
              { num: "P4", subLabel: "Phishing", text: "Differentiate spear phishing, whaling, smishing, and vishing by targeting scope and delivery vector." },
              { num: "P5", subLabel: "Email Security", text: "Explain the distinct roles of SPF, DKIM, and DMARC headers when verifying incoming email authenticity." },
              { num: "P6", subLabel: "Pentesting", text: "Compare black-box, grey-box, and white-box penetration testing engagements in terms of tester visibility." },
              { num: "P7", subLabel: "Web Security", text: "Why is client-side HTML5 form validation insufficient without matching server-side validation?" },
              { num: "P8", subLabel: "CIA Triad", text: "Illustrate Confidentiality, Integrity, and Availability failures using a realistic enterprise web login breach scenario." },
            ],
          },
        ],
      },
      {
        id: "gp1-src",
        num: "7",
        title: "Checklist & Verified Source Link",
        subtitle: "GenC Pro Cybersecurity reference record",
        forceNewPage: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Upload valid domain certifications during Superset registration — they directly impact GenC Pro shortlisting.",
              "Stay alert during fast-paced Communication audio and adaptive game-based aptitude timers.",
              "Revise Cybersecurity fundamentals alongside Java, SQL (DDL/Joins/Union), and HTML5 tags (<canvas>, date inputs, tabs, lists).",
              "Track both SMS/email alerts and the Superset portal for Interim Offer and LOI notifications.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks — Interview Experiences"],
              ["Article Title", "Cognizant Interview Experience for GenC Pro Cybersecurity"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/cognizant-interview-experience-for-gen-c-pro-cybersecurity-1/"],
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. Cognizant GenC Next Interview Experience 1 (Java Cluster)
  // =========================================================================
  {
    filename: "Cognizant_GenC_Next_Interview_Experience_1.pdf",
    logoSub: "GENC NEXT TRACK",
    headerPrefix: "COGNIZANT GENC NEXT",
    headerShort: "EXPERIENCE 1",
    pdfSubject: "Cognizant GenC Next Interview Experience 1 - Questions Only",
    footerBottom: "BEENEXT  |  Cognizant GenC Next Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  COGNIZANT GENC NEXT",
    title: "Cognizant GenC Next Interview Experience 1",
    subtitle: "GenC Next Role | Java Cluster | On-Campus (MSB Platform)",
    reportTypeBadge: "VERIFIED GFG REPORT  |  3-HOUR MSB OA  |  SELECTED",
    coverStats: [
      { value: "6.75L", label: "GENC NEXT CTC" },
      { value: "3 hrs", label: "MSB OA TOTAL" },
      { value: "2", label: "HYBRID PANEL" },
      { value: "15 d", label: "RESULT WAIT" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks. Preserves the candidate's Java Cluster campus hiring experience: exact eligibility cutoffs, 3-hour MSB skill-based assessment split (20m MCQs, 40m Coding, 60m Coding, 40m SQL), and hybrid Technical+HR interview (1 offline + 1 online interviewer). Candidate was SELECTED after 15 days. Exact OA coding statements and try/catch/finally snippet text were undisclosed; Sections 4 and 5 are separately labeled. Strictly QUESTIONS ONLY.",
    footerLeft: "BEENEXT  |  Cognizant GenC Next Interview Experience 1  |  Questions Only",
    tocEntries: [
      { id: "gn1-ov", num: "01", label: "Eligibility, Roles & Packages", meta: "Java", isActual: true },
      { id: "gn1-oa", num: "02", label: "Round 1: 3-Hour MSB Skill Assessment", meta: "4 Parts", isActual: true },
      { id: "gn1-intv", num: "03", label: "Round 2: Hybrid Panel Interview Qs", meta: "6 Qs", isActual: true },
      { id: "gn1-code", num: "04", label: "Fibonacci Spec & try/catch/finally Drill", meta: "Practice" },
      { id: "gn1-sql", num: "05", label: "Practice: Multi-Table SQL & GCP vs AWS", meta: "8 Qs" },
      { id: "gn1-src", num: "06", label: "Checklist & Verified Source Link", meta: "Ref" },
    ],
    sections: [
      {
        id: "gn1-ov",
        num: "1",
        title: "Eligibility, Role Tiers & Campus Flow",
        subtitle: "Java Cluster | Selected for GenC Next 15 days post-interview",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Criterion / Field", "Disclosed Detail"],
            widths: [35, 65],
            rows: [
              ["Role / Skill Cluster", "Cognizant — GenC Next (Java Cluster)"],
              ["10th / 12th Cutoff", "Minimum 6 CGPA (10th) | Minimum 60% (12th)"],
              ["College CGPA Cutoff", "Minimum 6 CGPA"],
              ["Eligible Branches", "CSE, IT, ECE, EEE"],
              ["Job Tiers & Packages", "GenC: Rs 4 LPA | GenC Pro: Rs 5.4 LPA | GenC Next: Rs 6.75 LPA"],
              ["Interview Panel", "Hybrid: 1 offline interviewer + 1 online interviewer"],
              ["Final Verdict", "Selected (result received after 15 days)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 3-Hour MSB Skill-Based Assessment Split",
              tag: "TIME SPLIT",
              height: 86,
              caption: "Each section carried independent time constraints and hidden internal cutoffs.",
              steps: [
                { title: "MCQs", sub: "20 min", accent: true },
                { title: "Coding I", sub: "40 min" },
                { title: "Coding II", sub: "60 min (2 Qs)", accent: true },
                { title: "SQL Queries", sub: "40 min (2 Qs)" },
                { title: "Hybrid Intv", sub: "1 Off + 1 On", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "gn1-oa",
        num: "2",
        title: "Round 1: 3-Hour Skill-Based Assessment (MSB)",
        subtitle: "Strict sectional timers with hidden internal cutoffs",
        isActual: true,
        badge: "ROUND 1 (3 HRS)",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Duration", "Reported Scope & Difficulty"],
            widths: [24, 18, 58],
            rows: [
              ["1. MCQs", "20 min", "Aptitude, Logical Reasoning, English, Programming, and CS fundamentals (OS, DBMS)."],
              ["2. Coding Part 1", "40 min", "Moderate complexity programming problems (exact statements undisclosed)."],
              ["3. Coding Part 2", "60 min", "Two lengthy coding problems of moderate difficulty (exact statements undisclosed)."],
              ["4. SQL Queries", "40 min", "Two multi-table JOIN queries: 1 easy query + 1 moderate query requiring detailed analysis."],
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "UNDISCLOSED OA STATEMENTS",
            text: "The candidate did not disclose verbatim statements for the MCQs, the lengthy moderate coding tasks, or the two SQL JOIN queries. Total duration sums to 160 min of active sections inside a 3-hour MSB session.",
          },
        ],
      },
      {
        id: "gn1-intv",
        num: "3",
        title: "Round 2: Hybrid Technical + HR Interview Questions",
        subtitle: "Supportive 2-member panel (one in-person, one online)",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (6)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Java OOP", text: "Explain Object-Oriented Programming (OOP) concepts in Java." },
              { num: "Q2", subLabel: "Live Coding", text: "Write the code for the Fibonacci series." },
              { num: "Q3", subLabel: "Java Pseudocode", text: "Solve two pseudocode trace questions involving try, catch, and finally blocks (interviewers guided candidate when one was answered incorrectly)." },
              { num: "Q4", subLabel: "Cloud Platforms", text: "Why do you prefer Google Cloud Platform (GCP) over AWS, and which platform have you used most?" },
              { num: "Q5", subLabel: "AI Discussion", text: "Open-ended conversation on Artificial Intelligence (discussion format rather than strict Q&A)." },
              { num: "Q6", subLabel: "HR", text: "Share your relocation preferences and willingness to move." },
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "CANDIDATE ADVICE",
            text: "Trust yourself and stay composed — the interviewers understand nervousness and aim to bring out your best understanding rather than tricking you.",
          },
        ],
      },
      {
        id: "gn1-code",
        num: "4",
        title: "Fibonacci Spec & try/catch/finally Practice",
        subtitle: "Reported task spec + separately labeled Java exception-flow drills (zero solutions)",
        forceNewCol: true,
        isActual: false,
        badge: "SPECS & DRILLS",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Reported Task: Generate Fibonacci Series",
              tag: "INTERVIEW TASK",
              statement:
                "Given an integer N, print the first N terms of the Fibonacci sequence starting from 0 and 1, separated by single spaces. Handle edge cases N = 0 and N = 1 cleanly.",
              rules: ["Input: Non-negative integer N.", "Output: N space-separated terms (empty line if N = 0)."],
              constraints: ["0 <= N <= 45"],
              samples: [
                { label: "Sample 1", input: "7", output: "0 1 1 2 3 5 8" },
                { label: "Sample 2", input: "1", output: "0" },
              ],
            },
          },
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Practice Trace", text: "Trace return-value precedence when both a try block and a finally block contain explicit return statements." },
              { num: "P2", subLabel: "Practice Trace", text: "Explain what executes when a catch block throws a new unchecked exception while a finally block modifies a local variable and prints a log line." },
            ],
          },
        ],
      },
      {
        id: "gn1-sql",
        num: "5",
        title: "Additional Practice: SQL, Java, Cloud & AI",
        subtitle: "Unique practice questions matching GenC Next Java Cluster (no answers/hints)",
        forceNewPage: true,
        isActual: false,
        badge: "PRACTICE (8 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P3", subLabel: "SQL Practice", text: "In a multi-table schema linking customers, orders, and payments, explain how duplicate payment retries affect SUM(order_amount) totals." },
              { num: "P4", subLabel: "Cloud", text: "Compare Google Cloud Run, App Engine, and GKE against their AWS counterparts (Fargate/ECS, Elastic Beanstalk, EKS)." },
              { num: "P5", subLabel: "Cloud", text: "Contrast GCP Projects/IAM hierarchy with AWS Accounts/Organizations for isolating staging and production resources." },
              { num: "P6", subLabel: "Java", text: "In which situations does a finally block in Java fail to execute?" },
              { num: "P7", subLabel: "Java", text: "Explain how try-with-resources relies on AutoCloseable to prevent resource leaks compared to manual finally blocks." },
              { num: "P8", subLabel: "OS / DBMS", text: "Compare optimistic concurrency control and pessimistic locking under high-read, low-write workloads." },
              { num: "P9", subLabel: "AI Discussion", text: "How would you evaluate whether a classic deterministic rule engine or an ML model fits an enterprise ticket-routing system better?" },
              { num: "P10", subLabel: "Java Coding", text: "Compare iterative, memoized recursive, and bottom-up Fibonacci implementations across call-stack depth and integer overflow boundaries." },
            ],
          },
        ],
      },
      {
        id: "gn1-src",
        num: "6",
        title: "Checklist & Verified Source Link",
        subtitle: "GenC Next Java Cluster verification record",
        forceNewCol: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Build stamina for long MSB sessions (~3 hours with sectional timers and hidden cutoffs).",
              "Practice lengthy multi-part Java problems and 2-query multi-table SQL joins.",
              "Drill Java try/catch/finally execution ordering and be prepared to compare your preferred cloud provider (GCP vs AWS).",
              "Be ready to discuss practical AI concepts conversationally alongside clear relocation preferences.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks — Interview Experiences"],
              ["Article Title", "Cognizant GenC Next Interview Experience | Java Cluster"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/cognizant-genc-next-interview-experience-2024-java-cluster/"],
            ],
          },
        ],
      },
    ],
  },
];
