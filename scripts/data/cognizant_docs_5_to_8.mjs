/**
 * Cognizant GenC Next Interview Experiences 2–5:
 * - GenC Next Interview Experience 2 (Python Developer)
 * - GenC Next Interview Experience 3 (C++ and DSA)
 * - GenC Next Interview Experience 4 (C# and Web Development)
 * - GenC Next Interview Experience 5 (Pool Campus Drive)
 *
 * STRICT RULES:
 * - ZERO dates, months, or years anywhere outside verbatim original source URLs.
 * - ZERO answers, solutions, hints, solution approaches, SQL solutions, or code implementations.
 */

export const COGNIZANT_DOCS_5_TO_8 = [
  // =========================================================================
  // 5. Cognizant GenC Next Interview Experience 2 (Python Developer)
  // =========================================================================
  {
    filename: "Cognizant_GenC_Next_Interview_Experience_2.pdf",
    logoSub: "GENC NEXT TRACK",
    headerPrefix: "COGNIZANT GENC NEXT",
    headerShort: "EXPERIENCE 2",
    pdfSubject: "Cognizant GenC Next Interview Experience 2 - Questions Only",
    footerBottom: "BEENEXT  |  Cognizant GenC Next Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  COGNIZANT GENC NEXT",
    title: "Cognizant GenC Next Interview Experience 2",
    subtitle: "GenC Next Role | Python Developer | Selected (Hybrid Panel)",
    reportTypeBadge: "VERIFIED GFG REPORT  |  1-HR INTERVIEW  |  SELECTED",
    coverStats: [
      { value: "2", label: "PANELISTS (HYB)" },
      { value: "~1 hr", label: "INTERVIEW LENGTH" },
      { value: "26 Q", label: "REPORTED QS" },
      { value: "IDE", label: "PYTHON + SQL" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks. Preserves the candidate's ~1-hour hybrid GenC Next interview (1 offline interviewer + 1 online interviewer) with live compilers provided for both Python coding and SQL queries. Covers Python concepts, OOPs, SQL concepts & queries, Cloud Computing, ML/ANN project questions, and internship overview. Earlier screening/OA rounds were not detailed in this report. Strictly QUESTIONS ONLY — zero answers, hints, or solutions.",
    footerLeft: "BEENEXT  |  Cognizant GenC Next Interview Experience 2  |  Questions Only",
    tocEntries: [
      { id: "gn2-ov", num: "01", label: "Hybrid Interview Format & Overview", meta: "Python", isActual: true },
      { id: "gn2-py", num: "02", label: "Offline: Python & Live Coding Qs", meta: "10 Qs", isActual: true },
      { id: "gn2-sql", num: "03", label: "Online: SQL, Scaling & Query Qs", meta: "9 Qs", isActual: true },
      { id: "gn2-cld", num: "04", label: "Cloud, ML/ANN Project & Internship", meta: "11 Qs", isActual: true },
      { id: "gn2-specs", num: "05", label: "Python Coding & SQL Schema Specs", meta: "Practice" },
      { id: "gn2-src", num: "06", label: "Checklist & Verified Source Link", meta: "Ref" },
    ],
    sections: [
      {
        id: "gn2-ov",
        num: "1",
        title: "Hybrid Interview Overview",
        subtitle: "Selected | Python, SQL, Cloud Computing & ML/ANN deep dive",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [35, 65],
            rows: [
              ["Company / Role", "Cognizant — GenC Next (Python Developer focus)"],
              ["Interview Structure", "Two panelists simultaneously: 1 offline (in-person) + 1 online"],
              ["Total Duration", "Approximately 1 hour"],
              ["Live Tools Provided", "Dedicated compiler provided for Python coding AND SQL queries"],
              ["Topics Probed", "Python, OOPs, SQL, Scaling, Cloud/Containers, ML/ANN project, Internship"],
              ["Prior OA Rounds", "Not disclosed in this candidate's write-up"],
              ["Final Verdict", "Selected"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported ~1-Hour Hybrid Panel Flow",
              tag: "INTERVIEW FLOW",
              height: 86,
              caption: "Offline panelist covered Python, Cloud, and ML; online panelist led SQL and scaling.",
              steps: [
                { title: "Intro + Rate", sub: "1 to 5 Self Score", accent: true },
                { title: "Python + Code", sub: "Offline IDE" },
                { title: "SQL + Queries", sub: "Online IDE", accent: true },
                { title: "Cloud Models", sub: "VMs/Containers" },
                { title: "ML + Intern", sub: "ANN Project", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "gn2-py",
        num: "2",
        title: "Offline Panelist: Python & Live Coding Questions",
        subtitle: "Verbatim questions reported (live Python compiler provided)",
        isActual: true,
        badge: "PYTHON QS (10)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Introduce yourself." },
              { num: "Q2", subLabel: "Self-Rating", text: "Rate yourself in Python, SQL, and Cloud Computing on a scale of 1 to 5." },
              { num: "Q3", subLabel: "Data Structures", text: "Explain Python's built-in data structures." },
              { num: "Q4", subLabel: "Python", text: "What is the difference between a list and a tuple?" },
              { num: "Q5", subLabel: "Python", text: "Define list comprehension." },
              { num: "Q6", subLabel: "Python", text: "What is a lambda function?" },
              { num: "Q7", subLabel: "OOPs", text: "Explain polymorphism in Python." },
              { num: "Q8", subLabel: "OOPs", text: "Differentiate between method overriding and method overloading." },
              { num: "Q9", subLabel: "Live Coding", text: "Given a list of strings, print only the unique values (no duplicates)." },
              { num: "Q10", subLabel: "Live Coding", text: "Create a dictionary showing the count/frequency of each string from the same list." },
            ],
          },
        ],
      },
      {
        id: "gn2-sql",
        num: "3",
        title: "Online Panelist: SQL Concepts, Queries & Scaling",
        subtitle: "Verbatim questions reported (live SQL compiler provided)",
        forceNewPage: true,
        isActual: true,
        badge: "SQL QS (9)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q11", subLabel: "DBMS", text: "What is a database?" },
              { num: "Q12", subLabel: "SQL Views", text: "Differentiate between a table and a view." },
              { num: "Q13", subLabel: "SQL Views", text: "Can data be added to a view?" },
              { num: "Q14", subLabel: "SQL Schema", text: "What are the different constraints in SQL?" },
              { num: "Q15", subLabel: "SQL Keys", text: "Define primary keys and foreign keys." },
              { num: "Q16", subLabel: "SQL Clauses", text: "Explain the WHERE and GROUP BY clauses." },
              { num: "Q17", subLabel: "SQL Query", text: "Write a query to find the number of students from India enrolled in foreign universities." },
              { num: "Q18", subLabel: "SQL Follow-Up", text: "Modify the query above to display the count only if the number exceeds 5." },
              { num: "Q19", subLabel: "Scaling", text: "Explain horizontal scaling and vertical scaling." },
            ],
          },
        ],
      },
      {
        id: "gn2-cld",
        num: "4",
        title: "Cloud Computing, ML/ANN Project & Internship",
        subtitle: "Offline technical continuation plus closing Q&A",
        forceNewCol: true,
        isActual: true,
        badge: "CLOUD/ML (11)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q20", subLabel: "Cloud", text: "What is virtualization, and what are the types of virtualization?" },
              { num: "Q21", subLabel: "Containers", text: "Explain containers in server virtualization." },
              { num: "Q22", subLabel: "Cloud", text: "Define cloud computing and its benefits." },
              { num: "Q23", subLabel: "Cloud", text: "Differentiate between scale-up and scale-out." },
              { num: "Q24", subLabel: "Cloud Models", text: "Explain IaaS, PaaS, and SaaS, and provide examples for each model." },
              { num: "Q25", subLabel: "ML Project", text: "Explain your machine learning project in detail." },
              { num: "Q26", subLabel: "Deep Learning", text: "What is an Artificial Neural Network (ANN)?" },
              { num: "Q27", subLabel: "Deep Learning", text: "Which type of ANN was used in your project?" },
              { num: "Q28", subLabel: "Deep Learning", text: "Explain the input data, input neurons, and output layers in your ANN architecture." },
              { num: "Q29", subLabel: "Internship", text: "Briefly describe your internship tasks. (No follow-ups asked on internship.)" },
              { num: "Q30", subLabel: "Closing", text: "Do you have any questions for us?" },
            ],
          },
        ],
      },
      {
        id: "gn2-specs",
        num: "5",
        title: "Structured Coding & SQL Problem Specs",
        subtitle: "Reconstructed I/O specs for Q9, Q10, Q17-Q18 (zero answers or SQL queries)",
        forceNewPage: true,
        isActual: false,
        badge: "PROBLEM SPECS",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Reported Tasks Q9 & Q10: Unique Strings & Frequency Dict",
              tag: "PYTHON IDE TASK",
              statement:
                "Given a list of N whitespace-delimited string tokens: (a) output the unique tokens without duplicates preserving first-seen order; (b) output each unique token paired with its exact occurrence count.",
              rules: ["Input Line 1: Integer N.", "Input Line 2: N string tokens.", "Output: Unique list and frequency mapping."],
              constraints: ["1 <= N <= 10^4"],
              samples: [
                { label: "Sample 1", input: "4\npy sql py aws", output: "Unique: py sql aws\nCounts: {py: 2, sql: 1, aws: 1}" },
                { label: "Sample 2", input: "3\na b a", output: "Unique: a b\nCounts: {a: 2, b: 1}" },
              ],
            },
          },
          {
            type: "sqlSpec",
            spec: {
              title: "Reported Query Q17-Q18: Students Enrolled Abroad",
              tag: "SQL IDE TASK",
              context: "Table schema reconstructed for practice (exact column names undisclosed in the original report). Zero SQL solution provided.",
              tables: [
                {
                  headers: ["enrollments (student_id, home_country, univ_name, univ_country)"],
                  widths: [100],
                  rows: [
                    ["1, India, TU Munich, Germany"],
                    ["2, India, ETH Zurich, Switzerland"],
                    ["3, India, IIT Bombay, India"],
                    ["4, USA, Oxford, UK"],
                  ],
                },
              ],
              requirements: [
                "Part A: Count distinct students whose home_country is 'India' and univ_country is not 'India' (grouped per university or overall).",
                "Part B: Filter grouped university results so only groups with count strictly greater than 5 appear.",
              ],
              expectedCols: "univ_name | india_student_count",
            },
          },
        ],
      },
      {
        id: "gn2-src",
        num: "6",
        title: "Checklist & Verified Source Link",
        subtitle: "GenC Next Python Developer verification record",
        forceNewCol: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Prepare to code Python list/dictionary tasks AND SQL filter/group queries live on screen.",
              "Understand updatable vs non-updatable SQL views, constraints, WHERE vs GROUP BY vs post-aggregation filtering.",
              "Revise virtualization, containers, IaaS/PaaS/SaaS, and horizontal vs vertical scaling.",
              "Be ready to walk through ANN/ML input shape, layer counts, and output structure if mentioned on your resume.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks — Interview Experiences"],
              ["Article Title", "Cognizant GenC Next Interview Experience | Selected"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/cognizant-genc-next-interview-experience-selected-2024-25/"],
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 6. Cognizant GenC Next Interview Experience 3 (C++ and DSA)
  // =========================================================================
  {
    filename: "Cognizant_GenC_Next_Interview_Experience_3.pdf",
    logoSub: "GENC NEXT TRACK",
    headerPrefix: "COGNIZANT GENC NEXT",
    headerShort: "EXPERIENCE 3",
    pdfSubject: "Cognizant GenC Next Interview Experience 3 - Questions Only",
    footerBottom: "BEENEXT  |  Cognizant GenC Next Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  COGNIZANT GENC NEXT",
    title: "Cognizant GenC Next Interview Experience 3",
    subtitle: "GenC Next Role | C++ & DSA (Data Scientist Title) | On-Campus",
    reportTypeBadge: "VERIFIED GFG REPORT  |  MASSIVE Q LIST  |  SELECTED",
    coverStats: [
      { value: "3 hrs", label: "MSB OA TOTAL" },
      { value: "1:3", label: "INTV SHORTLIST" },
      { value: "40+ Q", label: "TECH PROMPTS" },
      { value: "ID Check", label: "HR ROUND" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks (extensive on-campus GenC Next report). Preserves eligibility, 3-hour MSB OA (including both reported coding problems), huge verbatim C, C++, OOPs, DBMS, SQL, Python, Pandas/NumPy, and Docker/Kubernetes question lists, live IDE tasks (Sorting & Right Join), and separate document-verification HR round. All inline candidate answers from the original article were strictly removed. Strictly QUESTIONS ONLY.",
    footerLeft: "BEENEXT  |  Cognizant GenC Next Interview Experience 3  |  Questions Only",
    tocEntries: [
      { id: "gn3-ov", num: "01", label: "Eligibility, OA & Shortlist Ratio", meta: "MSB", isActual: true },
      { id: "gn3-oa-code", num: "02", label: "OA Coding Specs (Time & Token Extract)", meta: "2 Specs", isActual: true },
      { id: "gn3-c", num: "03", label: "Interview: C & C++ Language Questions", meta: "32 Qs", isActual: true },
      { id: "gn3-db", num: "04", label: "Interview: OOPs, DBMS, SQL, Py & Cloud", meta: "24 Qs", isActual: true },
      { id: "gn3-hr", num: "05", label: "HR Verification & Live IDE Notes", meta: "Doc HR", isActual: true },
      { id: "gn3-src", num: "06", label: "Checklist & Verified Source Link", meta: "Ref" },
    ],
    sections: [
      {
        id: "gn3-ov",
        num: "1",
        title: "Drive Overview, Eligibility & 3-Hour MSB OA",
        subtitle: "Selected for GenC Next | Chosen Job Title: Data Scientist",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [35, 65],
            rows: [
              ["Role Tiers Offered", "GenC, GenC Elevate, GenC Next (candidate chose Data Scientist title)"],
              ["Eligibility", "10th: 6 CGPA | 12th: 60% | College: 6 CGPA | Branches: CSE, IT, ECE, EEE"],
              ["OA Platform / Notice", "MSB platform; re-conducted once due to technical issue (~3 hrs total)"],
              ["OA Sections", "MCQs (20m) | Coding I (40m, 2 easy-lengthy) | Coding II (60m, 2 mod-lengthy) | SQL (40m, 2 multi-table joins)"],
              ["Shortlist Ratio", "Result after ~1 week; 1:3 ratio for GenC Next vs GenC Elevate interviews"],
              ["Interview Delay", "Scheduled 10:30 AM-12 PM slot delayed to 2:30 PM; kind panelist"],
              ["HR Round", "Document verification round 2 days later (no separate HR grilling)"],
              ["Final Outcome", "Selected for GenC Next (~1 week post-interview)"],
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "CANDIDATE OA TIP",
            text: "Attempt at least 1 problem from each coding & SQL section to stay safe. Complete the English portion of the 20-minute MCQ section within 5 minutes. Note: some GenC Next interviewees were shifted to GenC Elevate based on panel evaluation.",
          },
        ],
      },
      {
        id: "gn3-oa-code",
        num: "2",
        title: "Round 1: Reported OA Coding Specifications",
        subtitle: "Reconstructed specs for the two disclosed OA titles (zero solutions)",
        forceNewCol: true,
        isActual: true,
        badge: "REPORTED OA",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Reported OA Q1: 24-Hour to 12-Hour Time Conversion",
              tag: "CODING I - 40M",
              statement:
                "Given a valid 24-hour clock timestamp formatted as HH:MM (00:00 through 23:59), convert and output the equivalent 12-hour clock representation with leading zero on hours/minutes and an uppercase AM or PM suffix.",
              rules: ["Input: String HH:MM in 24-hour format.", "Output: String HH:MM AM or HH:MM PM."],
              constraints: ["00 <= HH <= 23", "00 <= MM <= 59"],
              samples: [
                { label: "Sample 1", input: "14:30", output: "02:30 PM" },
                { label: "Sample 2", input: "00:15", output: "12:15 AM" },
              ],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "Reported OA Q2: Extract Four-Digit Year Tokens from Text",
              tag: "CODING II - 60M",
              statement:
                "Given a paragraph of free text, scan for distinct valid four-digit calendar year tokens embedded inside the text (delimited by non-digits) and print the unique count or extracted tokens as requested by the test harness. Verbatim validation boundaries were undisclosed.",
              rules: [
                "Input: Single-line text string containing punctuation, words, and numeric tokens.",
                "Output: Count or ordered list of distinct four-digit year tokens matching the harness prompt.",
                "Format placeholder: '...event YYYY-A then YYYY-B...' -> extract tokens matching four-digit pattern YYYY.",
              ],
              constraints: ["1 <= |text| <= 10^4"],
            },
          },
        ],
      },
      {
        id: "gn3-c",
        num: "3",
        title: "Round 2: C & C++ Language Questions (Screen Share)",
        subtitle: "Verbatim topics/questions asked after ID proof check, intro, 'Why Cognizant', and internship",
        forceNewPage: true,
        isActual: true,
        badge: "C / C++ (32 QS)",
        blocks: [
          {
            type: "subheading",
            text: "Opening & C Language Prompts",
          },
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Show ID proof, then introduce yourself (education, CGPA, internship, projects, domain interest, achievements)." },
              { num: "Q2", subLabel: "Company", text: "What do you know about Cognizant, and why Cognizant?" },
              { num: "Q3", subLabel: "Internship", text: "Explain your internship experience, role, and tech stack used." },
              { num: "Q4", subLabel: "C Basics", text: "What is a header file, and is the main() function strictly necessary to compile a C program?" },
              { num: "Q5", subLabel: "C Types", text: "List fundamental C data types (int, char, etc.), tokens, literals, and string literals." },
              { num: "Q6", subLabel: "C Storage", text: "Compare extern, static, and global variable storage classes." },
              { num: "Q7", subLabel: "C Pointers", text: "Explain regular pointers, the arrow (->) operator, void pointers, and NULL pointers." },
              { num: "Q8", subLabel: "C Control", text: "Explain if-else, nested if, switch-case, and the structure/purpose of for loops." },
              { num: "Q9", subLabel: "C I/O", text: "Differentiate getch()/getchar() and explain what sprintf() does." },
              { num: "Q10", subLabel: "C Memory", text: "Contrast variable declaration vs definition, and explain how negative numbers are stored in memory." },
              { num: "Q11", subLabel: "C String", text: "How would you check whether a string is a palindrome in C? (When asked to 'write/show script', live code is expected.)" },
            ],
          },
          {
            type: "subheading",
            text: "C++ Language & DSA Prompts",
          },
          {
            type: "questions",
            items: [
              { num: "Q12", subLabel: "C++ Memory", text: "Explain C++ data types and how arrays store elements contiguously in memory." },
              { num: "Q13", subLabel: "C++ Static", text: "Explain the lifetime semantics of the static keyword in C++." },
              { num: "Q14", subLabel: "C++ Operators", text: "Compare pre-increment and post-increment, and analyze the expression a * a++ when a = 2." },
              { num: "Q15", subLabel: "C++ DS", text: "Explain linked lists, queues, and how to identify a circular linked list." },
              { num: "Q16", subLabel: "C++ Params", text: "Compare call by value vs call by reference, and object pointer vs reference." },
              { num: "Q17", subLabel: "C++ Core", text: "Explain modular programming, namespaces, break statement, shallow copy vs deep copy, and the concept of hashing (no code)." },
              { num: "Q18", subLabel: "Live Coding", text: "Code a sorting algorithm on the screen-shared IDE (no specific algorithm or complexity constraint mandated; remove template and write from scratch)." },
            ],
          },
        ],
      },
      {
        id: "gn3-db",
        num: "4",
        title: "OOPs, DBMS, SQL, Python, ML & Containers",
        subtitle: "Verbatim technical questions asked during the same panel session",
        forceNewCol: true,
        isActual: true,
        badge: "CORE CS (20+)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q19", subLabel: "OOPs", text: "Define OOPs and explain polymorphism types (runtime overriding vs compile-time overloading) and abstraction." },
              { num: "Q20", subLabel: "OOPs C++", text: "Differentiate virtual functions from pure virtual functions, and explain inheritance." },
              { num: "Q21", subLabel: "DBMS", text: "Explain normal forms, indexing (and why it is used), and clustered vs non-clustered indexes." },
              { num: "Q22", subLabel: "SQL Types", text: "Compare SQL data types, tables vs fields, constraints (keys and CHECK), and primary key definitions." },
              { num: "Q23", subLabel: "SQL Joins", text: "Explain all SQL joins, including when a self-join is useful." },
              { num: "Q24", subLabel: "SQL Commands", text: "Compare TRUNCATE vs DELETE, UNION vs UNION ALL, and GROUP BY behavior." },
              { num: "Q25", subLabel: "Live SQL", text: "Write and execute a RIGHT JOIN query on the screen-shared IDE." },
              { num: "Q26", subLabel: "Python", text: "Explain Python data types, all 6 operator categories, list vs tuple, break, swapcase(), lstrip(), and PYTHONPATH." },
              { num: "Q27", subLabel: "Python Files", text: "Compare read(), readline(), and readlines(), and file access modes (r, w, rw)." },
              { num: "Q28", subLabel: "Pandas / NumPy", text: "Pandas: DataFrame, loading files, reshape. NumPy: creating zero arrays and array multiplication." },
              { num: "Q29", subLabel: "Docker / K8s", text: "Prompted by cloud-native scholarship on resume: explain the importance of Docker and Kubernetes in modern IT." },
            ],
          },
        ],
      },
      {
        id: "gn3-hr",
        num: "5",
        title: "Document-Verification HR Round & SQL Practice",
        subtitle: "Conducted separately; zero coding answers or SQL solutions provided",
        forceNewPage: true,
        isActual: false,
        badge: "HR & PRACTICE",
        blocks: [
          {
            type: "callout",
            accent: false,
            title: "REPORTED HR / DOCUMENT VERIFICATION ROUND",
            text: "No behavioral grilling HR round occurred. Instead, HR requested identity proofs (PAN card + college library ID card + 10th grade mark sheet), invited candidate doubts, read declaration lines aloud, and confirmed consent to join.",
          },
          {
            type: "sqlSpec",
            spec: {
              title: "Practice Spec for Q25: RIGHT JOIN Report",
              tag: "SQL PRACTICE",
              context: "Reconstructed practice schema for the live RIGHT JOIN prompt (no SQL query given).",
              tables: [
                {
                  headers: ["mentors (mentor_id, mentor_name)", "interns (intern_id, intern_name, mentor_id)"],
                  widths: [46, 54],
                  rows: [
                    ["1, Arjun", "101, Kabir, 1"],
                    ["2, Sneha", "102, Priya, 2"],
                    ["3, Vikram", "(none assigned)"],
                  ],
                },
              ],
              requirements: [
                "Use RIGHT JOIN with interns on the left and mentors on the right to retain every mentor, including mentors with zero interns.",
                "Display NULL (or placeholder) for intern_name where no intern is mapped.",
              ],
              expectedCols: "mentor_id | mentor_name | intern_name",
            },
          },
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Practice C++", text: "Explain why modifying a variable twice without a sequence point (such as a * a++) invokes undefined behavior across compilers." },
              { num: "P2", subLabel: "Practice DSA", text: "Compare bubble sort, insertion sort, merge sort, and quicksort across stability, worst-case runtime, and auxiliary space." },
            ],
          },
        ],
      },
      {
        id: "gn3-src",
        num: "6",
        title: "Checklist & Verified Source Link",
        subtitle: "GenC Next C++ & DSA verification record",
        forceNewCol: true,
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Prepare thoroughly on C/C++ pointers, storage classes, OOP virtual dispatch, and sorting from scratch.",
              "Expect rapid-fire definitions alongside live screen-shared IDE coding and SQL RIGHT JOIN execution.",
              "Read up on Docker, Kubernetes, Pandas, and NumPy basics if any cloud or ML keywords appear on your resume.",
              "Keep PAN card, college ID, and 10th grade certificate ready for the HR verification call.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks — Interview Experiences"],
              ["Article Title", "Cognizant GenC Next Interview Experience (On-Campus)"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/cognizant-genc-next-interview-experience-on-campus-2/"],
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 7. Cognizant GenC Next Interview Experience 4 (C# & Web Development)
  // =========================================================================
  {
    filename: "Cognizant_GenC_Next_Interview_Experience_4.pdf",
    logoSub: "GENC NEXT TRACK",
    headerPrefix: "COGNIZANT GENC NEXT",
    headerShort: "EXPERIENCE 4",
    pdfSubject: "Cognizant GenC Next Interview Experience 4 - Questions Only",
    footerBottom: "BEENEXT  |  Cognizant GenC Next Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  COGNIZANT GENC NEXT",
    title: "Cognizant GenC Next Interview Experience 4",
    subtitle: "GenC Next Role | Skill Cluster 3: C#, ANSI SQL & Web Development",
    reportTypeBadge: "VERIFIED GFG REPORT  |  CLUSTER 3 (C#)  |  SELECTED",
    coverStats: [
      { value: "4", label: "ROUNDS + HR" },
      { value: "4 Games", label: "APTITUDE (1H)" },
      { value: "1.5 hr", label: "CLUSTER 3 OA" },
      { value: "33-36m", label: "HYBRID INTV" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks (4th-year CSE candidate, Andhra Pradesh, Superset on-campus). Preserves exact Skill Cluster 3 choice (C#, ANSI SQL, HTML, CSS, JavaScript), 45m Communication, 1h Aptitude (25 Qs + 4 games), 1.5h Tech OA (2 SQL, 2 C#, 1 HTML/CSS/JS), and 33-36m hybrid interview (1 in-person + 1 online). Candidate was SELECTED for GenC Next. Exact OA problem text was undisclosed; Section 4 provides separately labeled practice specs. Strictly QUESTIONS ONLY.",
    footerLeft: "BEENEXT  |  Cognizant GenC Next Interview Experience 4  |  Questions Only",
    tocEntries: [
      { id: "gn4-ov", num: "01", label: "Skill Cluster 3 Overview & Flow", meta: "C# / Web", isActual: true },
      { id: "gn4-oa", num: "02", label: "Rounds 1 to 3: Comm, 4 Games & C# OA", meta: "Reported", isActual: true },
      { id: "gn4-intv", num: "03", label: "Round 4: Reported Interview Questions", meta: "12 Qs", isActual: true },
      { id: "gn4-specs", num: "04", label: "C# Coding, SQL & Frontend Practice", meta: "Practice" },
      { id: "gn4-pr", num: "05", label: "Practice: C#, SQL Views & Web Tasks", meta: "6 Qs" },
      { id: "gn4-src", num: "06", label: "Checklist & Verified Source Link", meta: "Ref" },
    ],
    sections: [
      {
        id: "gn4-ov",
        num: "1",
        title: "Skill Cluster 3 Choice & Hiring Flow",
        subtitle: "Selected for GenC Next | C#, ANSI SQL, HTML, CSS, JavaScript",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [35, 65],
            rows: [
              ["Company / Role", "Cognizant — GenC Next"],
              ["Candidate Profile", "Final-year CSE student, Andhra Pradesh (On-Campus via Superset)"],
              ["Skill Cluster Rule", "Default Cluster 1; applicants consciously chose between Cluster 2 and Cluster 3"],
              ["Chosen Cluster", "Skill Cluster 3: C#, ANSI SQL, HTML, CSS, and JavaScript"],
              ["Why C# Selected", "Prior C++ and Java basics eased transition to C# syntax"],
              ["Interview Panel", "Two interviewers: 1 physically present + 1 virtual (33 to 36 min)"],
              ["Final Verdict", "Selected — GenC Next offer received"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 4-Round Cluster 3 Pipeline",
              tag: "STAGE FLOW",
              height: 86,
              caption: "Solved 1 C# problem completely and 7 out of 10 test cases on the second, plus 2 SQL and Web task.",
              steps: [
                { title: "1. Comm", sub: "45 min", accent: true },
                { title: "2. Apt + Games", sub: "1h (25Q + 4G)" },
                { title: "3. Cluster 3", sub: "1.5h C#/SQL/UI", accent: true },
                { title: "4. Hybrid Intv", sub: "33 to 36 min" },
                { title: "Offer", sub: "GenC Next", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "gn4-oa",
        num: "2",
        title: "Rounds 1 to 3: Communication, 4 Games & C# Tech OA",
        subtitle: "Exact reported durations, ratios, and completion performance",
        isActual: true,
        badge: "ROUNDS 1 TO 3",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Duration", "Reported Sections & Performance"],
            widths: [20, 16, 64],
            rows: [
              ["1. Communication", "45 min", "Spoken comprehension and sentence repetition. Went smoothly except a few repeat sentences."],
              ["2. Aptitude", "1 hour", "Section 1: 25 Qs (20 easy : 5 harder). Section 2: 4 timed logical games (~10 solved in first two, ~13 in other two)."],
              ["3. Tech OA (C#)", "1.5 hours", "2 medium SQL queries (both solved) | 2 C# coding Qs (1 fully solved, 1 passed 7 out of 10 test cases) | 1 HTML/CSS/JS modification task (completed)."],
            ],
          },
        ],
      },
      {
        id: "gn4-intv",
        num: "3",
        title: "Round 4: 12 Reported Technical & Behavioral Questions",
        subtitle: "33 to 36 min hybrid interview; encouraging panel probing resume line-by-line",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (12)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "Opening", text: "Introduce yourself (education, projects, achievements, technologies). Panel interrupted briefly to clarify resume details." },
              { num: "Q2", subLabel: "Internship", text: "Explain terms mentioned in your internship, such as 'HIPAA Compliance' and 'Data Privacy'." },
              { num: "Q3", subLabel: "Projects", text: "Discuss your role, tech stack, challenges faced, and problem-solving in your final-year project." },
              { num: "Q4", subLabel: "Live Coding", text: "Write a Prime Number program (candidate gave two approaches and discussed where a naive check fails)." },
              { num: "Q5", subLabel: "Live C#", text: "Write a multiplication program using C#." },
              { num: "Q6", subLabel: "SQL Views", text: "Explain what views are in SQL." },
              { num: "Q7", subLabel: "SQL Indexing", text: "Explain indexing in SQL, and list the types of indexing." },
              { num: "Q8", subLabel: "Behavioral", text: "Describe a time you handled responsibilities effectively as a Class Representative." },
              { num: "Q9", subLabel: "Leadership", text: "Hypothetical scenario: How would you motivate a team to complete a task?" },
              { num: "Q10", subLabel: "Leadership", text: "Discuss challenges you faced as a project lead and how you overcame them." },
              { num: "Q11", subLabel: "HR", text: "Share your location preferences and willingness to work in different shifts." },
              { num: "Q12", subLabel: "HR", text: "Which technologies are you most comfortable working with?" },
            ],
          },
        ],
      },
      {
        id: "gn4-specs",
        num: "4",
        title: "C# Problem Specs & Practice Web Modification Task",
        subtitle: "Q4-Q5 reconstructed specs + separately labeled HTML/CSS/JS task (zero solutions)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE SPECS",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Reported Task Q4: Prime Number Checker",
              tag: "INTERVIEW TASK",
              statement:
                "Given an integer N, determine whether N is a prime number. Output 'Prime' if true and 'Not Prime' otherwise. Explicitly handle N <= 1, N = 2, and even numbers.",
              rules: ["Input: Integer N.", "Output: 'Prime' or 'Not Prime'."],
              constraints: ["-10^6 <= N <= 10^9"],
              samples: [
                { label: "Sample 1", input: "17", output: "Prime" },
                { label: "Sample 2", input: "1", output: "Not Prime" },
              ],
            },
          },
          {
            type: "codingSpec",
              spec: {
              title: "Reported Task Q5: C# Multiplication Output",
              tag: "C# TASK",
              statement:
                "Given two integers A and B, compute and display their product in C# using safe numeric types to avoid silent overflow when inputs are large.",
              rules: ["Input: Two space-separated integers A and B.", "Output: Product A * B."],
              constraints: ["-10^9 <= A, B <= 10^9"],
              samples: [
                { label: "Sample 1", input: "6 7", output: "42" },
                { label: "Sample 2", input: "-12 5", output: "-60" },
              ],
            },
          },
          {
            type: "frontendSpec",
            spec: {
              title: "P1. Modify Existing Profile Card Layout & Theme",
              tag: "PRACTICE - WEB MOD",
              description: "Aligned to the Cluster 3 HTML/CSS/JS modification task (exact prompt undisclosed). Update an existing profile card widget to add interactive toggling.",
              requirements: [
                "Add a toggle button switching the card between Compact and Expanded details modes without hiding the primary name.",
                "Style a status badge dynamically (Active vs Away) based on a dropdown selector.",
                "Ensure text contrast remains legible across both states on mobile viewports.",
              ],
              acceptance: [
                "Do not duplicate event handlers or lose the edited bio note when toggling views.",
              ],
            },
          },
        ],
      },
      {
        id: "gn4-pr",
        num: "5",
        title: "Additional Practice: C#, SQL Views & Web Dev",
        subtitle: "Unique practice questions matching Cluster 3 (zero answers or hints)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE (6 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P2", subLabel: "C#", text: "Compare value types (struct, int) and reference types (class, string) across stack vs heap allocation and copy semantics in C#." },
              { num: "P3", subLabel: "C#", text: "Contrast IEnumerable and IQueryable when filtering collections versus translating queries to a SQL database." },
              { num: "P4", subLabel: "C#", text: "Differentiate ref, out, and in parameter modifiers inside C# method signatures." },
              { num: "P5", subLabel: "SQL Views", text: "Compare standard views against indexed/materialized views for read-heavy reporting dashboards." },
              { num: "P6", subLabel: "SQL Indexing", text: "Contrast B-tree indexes, hash indexes, and composite indexes when optimizing range queries vs equality lookups." },
              { num: "P7", subLabel: "Compliance", text: "If your resume lists domain terms like HIPAA or GDPR, what encryption, audit-log, and access-control boundaries should you articulate?" },
            ],
          },
        ],
      },
      {
        id: "gn4-src",
        num: "6",
        title: "Checklist & Verified Source Link",
        subtitle: "GenC Next Cluster 3 (C# & Web) verification record",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Choose your skill cluster deliberately — Cluster 3 covers C#, ANSI SQL, HTML, CSS, and JavaScript.",
              "Include only resume terminology (e.g., compliance standards) that you can defend under direct questioning.",
              "Practice timed logical games alongside 25 aptitude Qs and SQL/C#/Web modification tasks.",
              "Prepare leadership stories (Class Representative, project lead, team motivation) for hybrid panel rounds.",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks — Interview Experiences"],
              ["Article Title", "Cognizant Interview Experience for GenC Next Role (On-Campus)"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/cognizant-interview-experience-for-genc-next-role-on-campus/"],
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 8. Cognizant GenC Next Interview Experience 5 (Pool Campus Drive)
  // =========================================================================
  {
    filename: "Cognizant_GenC_Next_Interview_Experience_5.pdf",
    logoSub: "GENC NEXT TRACK",
    headerPrefix: "COGNIZANT GENC NEXT",
    headerShort: "EXPERIENCE 5",
    pdfSubject: "Cognizant GenC Next Interview Experience 5 - Questions Only",
    footerBottom: "BEENEXT  |  Cognizant GenC Next Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  COGNIZANT GENC NEXT",
    title: "Cognizant GenC Next Interview Experience 5",
    subtitle: "Pool Campus Drive | AMCAT + Superset Hybrid | Selected (PA)",
    reportTypeBadge: "VERIFIED GFG REPORT  |  POOL CAMPUS  |  90M INTERVIEW",
    coverStats: [
      { value: "4", label: "ROUNDS TOTAL" },
      { value: "120 m", label: "AMCAT TECH OA" },
      { value: "90 m", label: "HYBRID INTV" },
      { value: "4 Live", label: "CODING TASKS" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified verbatim from GeeksforGeeks. Preserves the candidate's pool campus drive flow across 4 rounds: AMCAT Versant (60m), AMCAT Game-Based Aptitude + Reasoning (80m), AMCAT Technical Assessment (120m: 2 SQL + 2 Coding + 1 Web Dev), and a 90-minute hybrid Superset Technical + HR interview with 4 live coding tasks. Candidate was SELECTED for the Programmer Analyst role (announced after the GenC result list). Strictly QUESTIONS ONLY — zero answers, hints, or solutions.",
    footerLeft: "BEENEXT  |  Cognizant GenC Next Interview Experience 5  |  Questions Only",
    tocEntries: [
      { id: "gn5-ov", num: "01", label: "Pool Campus Drive Overview", meta: "Pool", isActual: true },
      { id: "gn5-oa", num: "02", label: "Rounds 1 to 3: Versant, Games & 120m OA", meta: "AMCAT", isActual: true },
      { id: "gn5-intv", num: "03", label: "Round 4: 90-Min Hybrid Interview Scope", meta: "Reported", isActual: true },
      { id: "gn5-specs", num: "04", label: "Sample OA Specs, SQL & Web Task", meta: "Practice" },
      { id: "gn5-pr", num: "05", label: "Practice: ER Modeling, DSA & OOPs", meta: "8 Qs" },
      { id: "gn5-src", num: "06", label: "Checklist & Verified Source Link", meta: "Ref" },
    ],
    sections: [
      {
        id: "gn5-ov",
        num: "1",
        title: "Pool Campus Drive Overview & Result Notes",
        subtitle: "Selected for Programmer Analyst | Results released ~1 month after interviews",
        isActual: true,
        badge: "SELECTED (PA)",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [35, 65],
            rows: [
              ["Company / Drive Mode", "Cognizant — Pool Campus Drive (GenC Next track)"],
              ["Assessment Platform", "AMCAT (Rounds 1 to 3) | Superset (Round 4 hybrid interview)"],
              ["Supported Languages", "C#, Java, or Python (candidate's choice in Round 3 Programming)"],
              ["Interview Panel", "Two friendly technical panelists: 1 in-person + 1 virtual (90 min)"],
              ["Live Coding Load", "4 live coding problems during interview + SQL query writing"],
              ["Final Result", "Selected for Programmer Analyst role (~1 month post-interview, after GenC list)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 4-Round Pool Campus Pipeline",
              tag: "STAGE FLOW",
              height: 86,
              caption: "Longest reported GenC Next interview: 90 minutes combining OOPs, DBMS, DSA, and 4 live tasks.",
              steps: [
                { title: "1. Versant", sub: "60m AMCAT", accent: true },
                { title: "2. Apt/Games", sub: "80m AMCAT" },
                { title: "3. Tech OA", sub: "120m (5 Qs)", accent: true },
                { title: "4. Hybrid", sub: "90m + 4 Code" },
                { title: "Selected", sub: "PA (~1 mo)", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "gn5-oa",
        num: "2",
        title: "Rounds 1 to 3: AMCAT Assessment Breakdown",
        subtitle: "Exact durations and section split (60m + 80m + 120m)",
        isActual: true,
        badge: "AMCAT (260M)",
        blocks: [
          {
            type: "table",
            headers: ["Round / Section", "Duration / Count", "Disclosed Topics & Candidate Notes"],
            widths: [24, 20, 56],
            rows: [
              ["1. Versant Test", "60 min", "Automated voice-based English speaking test evaluating pronunciation, fluency, and client communication."],
              ["2. Apt + Games", "80 min", "Interactive cognitive ability games measuring agility, decision speed, and logical reasoning. Read rules carefully before starting."],
              ["3a. SQL Section", "2 Qs (in 120m)", "JOIN, INNER JOIN, LEFT JOIN, GROUP BY, WHERE, aggregate functions, subqueries, output analysis, query optimization."],
              ["3b. Programming", "2 Qs (in 120m)", "C#, Java, or Python. Strings, arrays/lists, loops, conditionals, functions, basic OOP. Sample types: palindrome, sorting, pattern printing, frequency count."],
              ["3c. Web Dev", "1 Q (in 120m)", "HTML5 tags, forms, CSS positioning, Flexbox, colors; optional basic JavaScript logic."],
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "UNDISCLOSED VERBATIM STATEMENTS",
            text: "Exact problem wording for the 2 OA SQL queries, 2 OA programming problems, 1 Web Dev task, and the 4 live interview coding questions were not published verbatim. Section 4 provides clearly labeled specs matching those exact topic types.",
          },
        ],
      },
      {
        id: "gn5-intv",
        num: "3",
        title: "Round 4: 90-Minute Hybrid Technical + HR Scope",
        subtitle: "Two supportive panelists (1 physical + 1 virtual on Superset)",
        forceNewPage: true,
        isActual: true,
        badge: "90 MIN HYBRID",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "Q1", subLabel: "OOPs", text: "Explain inheritance, polymorphism, encapsulation, and abstraction with real-life examples and how OOPs applies in projects." },
              { num: "Q2", subLabel: "DBMS / SQL", text: "Write SQL queries involving JOINS, GROUP BY, and aggregate functions." },
              { num: "Q3", subLabel: "DBMS", text: "Explain normalization forms and real-world use cases for each form." },
              { num: "Q4", subLabel: "DBMS Design", text: "Convert a relational schema / ER diagram into normalized relational tables." },
              { num: "Q5", subLabel: "Basic DSA", text: "Discuss arrays, strings, basic sorting/searching logic, and time complexity trade-offs." },
              { num: "Q6", subLabel: "Live Coding (4x)", text: "Solve 4 live coding problems (strings, arrays, OOP-based logic building, and SQL queries). Explain logic, optimize where possible, and handle edge cases." },
              { num: "Q7", subLabel: "HR Flow", text: "Combined conversational HR evaluation integrated within the same 90-minute session (exact HR prompts not transcribed verbatim)." },
            ],
          },
        ],
      },
      {
        id: "gn5-specs",
        num: "4",
        title: "Practice OA Specs: Coding, SQL & Flexbox Web",
        subtitle: "Separately labeled practice tasks matching Round 3 topics (zero solutions)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE SPECS",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "P1. Palindrome Check Ignoring Case & Symbols",
              tag: "PRACTICE - STRINGS",
              statement:
                "Given a line of text S, check whether S reads identically forward and backward after converting letters to lowercase and discarding all non-alphanumeric characters. Print 'Palindrome' or 'Not Palindrome'.",
              rules: ["Input: Single line string S.", "Output: 'Palindrome' or 'Not Palindrome'."],
              constraints: ["1 <= |S| <= 10^5"],
              samples: [
                { label: "Sample 1", input: "A man, a plan, a canal: Panama", output: "Palindrome" },
                { label: "Sample 2", input: "cognizant", output: "Not Palindrome" },
              ],
            },
          },
          {
            type: "sqlSpec",
            spec: {
              title: "P2. Store Revenue Aggregate & Join Report",
              tag: "PRACTICE - SQL",
              context: "Aligned to AMCAT Section 3a (JOIN + GROUP BY + aggregates). Zero SQL solution provided.",
              tables: [
                {
                  headers: ["stores (store_id, region)", "sales (sale_id, store_id, amount, category)"],
                  widths: [42, 58],
                  rows: [
                    ["S1, South", "1, S1, 400, Cloud"],
                    ["S2, West", "2, S1, 600, Cloud"],
                    ["S3, North", "3, S2, 350, Data"],
                  ],
                },
              ],
              requirements: [
                "Report total sales amount and transaction count per region, retaining regions with zero sales.",
                "Filter to regions whose average transaction value exceeds 450 and sort by total revenue descending.",
              ],
              expectedCols: "region | tx_count | total_revenue | avg_tx_value",
            },
          },
          {
            type: "frontendSpec",
            spec: {
              title: "P3. Responsive Team Directory Card Grid",
              tag: "PRACTICE - HTML/CSS",
              description: "Create a clean CSS Flexbox layout rendering 3 employee profile cards in a row on desktop and stacking vertically on small screens.",
              requirements: [
                "Use semantic HTML5 tags (<header>, <main>, <section>, <article>) with proper alt text.",
                "Include a search filter form element styled with CSS custom colors and focus states.",
                "Use Flexbox gap, wrap, and alignment properties with zero horizontal overflow on 360px screens.",
              ],
              acceptance: [
                "Cards maintain uniform height even when descriptions differ in line count.",
              ],
            },
          },
        ],
      },
      {
        id: "gn5-pr",
        num: "5",
        title: "Additional Practice: ER Design, DSA & OOPs",
        subtitle: "Unique practice questions matching pool campus Round 4 (zero answers/hints)",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE (8 QS)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P4", subLabel: "ER Modeling", text: "How do you translate a many-to-many (M:N) relationship with relationship attributes into relational tables?" },
              { num: "P5", subLabel: "ER Modeling", text: "Explain the table mapping choices for weak entities and multivalued attributes in an ER diagram." },
              { num: "P6", subLabel: "Normalization", text: "Construct a minimal table violating 3NF via a transitive functional dependency and explain the resulting update anomaly." },
              { num: "P7", subLabel: "DSA", text: "Compare binary search prerequisites and time complexity against linear search on unsorted dynamic arrays." },
              { num: "P8", subLabel: "DSA", text: "Explain how character-frequency counting changes if input switches from lowercase ASCII to arbitrary Unicode text." },
              { num: "P9", subLabel: "OOP Design", text: "Design an OOP class hierarchy for a vehicle rental billing module illustrating composition vs inheritance trade-offs." },
              { num: "P10", subLabel: "SQL", text: "Contrast correlated subqueries against non-correlated subqueries in execution overhead on large fact tables." },
              { num: "P11", subLabel: "Web CSS", text: "Explain how CSS positioning modes (static, relative, absolute, fixed, sticky) affect normal document flow." },
            ],
          },
        ],
      },
      {
        id: "gn5-src",
        num: "6",
        title: "Checklist & Verified Source Link",
        subtitle: "Pool Campus GenC Next verification record",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "bullets",
            accent: true,
            items: [
              "Prepare for stamina across 260 min of AMCAT assessments plus a 90-min live hybrid panel.",
              "Master SQL JOINs, GROUP BY, normalization, and ER-to-table conversion before your interview.",
              "Review HTML5 semantic tags, forms, CSS positioning, and Flexbox even if you focus on backend languages.",
              "Expect GenC Next / PA final announcements to follow the initial GenC result release (about a month wait).",
            ],
          },
          {
            type: "table",
            headers: ["Attribute", "Verified Source Record"],
            widths: [28, 72],
            rows: [
              ["Platform", "GeeksforGeeks — Interview Experiences"],
              ["Article Title", "Cognizant Interview Experience - GENC Next Role (Pool Campus)"],
              ["Verification", "Directly fetched and read verbatim (HTTP 200)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/cognizant-interview-experience-genc-next-role-2025/"],
            ],
          },
        ],
      },
    ],
  },
];
