/**
 * HCLTech Graduate Engineer Trainee (GET) Interview Experiences 5 to 8
 * Verified verbatim from GeeksforGeeks.
 * Strictly NO dates, months, or years anywhere outside verbatim source URLs.
 * Strictly QUESTIONS ONLY (no answers, solutions, hints, correct options, or solution code).
 */

export const HCLTECH_GET_PART2_DOCS = [
  // 5. HCLTech GET Interview Experience 5
  {
    filename: "HCLTech_GET_Interview_Experience_5.pdf",
    logoSub: "GET TRACK",
    headerPrefix: "HCLTECH GET",
    headerShort: "EXPERIENCE 5",
    pdfSubject: "HCLTech GET Interview Experience 5 - Questions Only",
    footerBottom: "BEENEXT  |  HCLTech GET Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  HCLTECH GET",
    title: "HCLTech GET Interview Experience 5",
    subtitle: "Graduate Engineer Trainee  |  CoCubes 95Q/95m OA  |  Leave Letter Task",
    reportTypeBadge: "VERIFIED GFG REPORT  |  3 ELIMINATION ROUNDS  |  OUTCOME UNDISCLOSED",
    coverStats: [
      { value: "3", label: "ELIMINATION ROUNDS" },
      { value: "95 Qs / 95m", label: "COCUBES OA" },
      { value: "15 min", label: "TECH ROUND" },
      { value: "15 min", label: "HR + LETTER" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical candidate report). Hiring mode (on-campus vs off-campus) and final outcome were not explicitly stated. Features a 2-part CoCubes Online Assessment (75 min main section + 20 min networking/domain section), a 15-minute Technical Interview, and a next-day 15-minute HR Interview with a written leave-request letter task. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "hg5-ov", num: "01", label: "Overview & 3-Round Pipeline", meta: "CoCubes", isActual: true },
      { id: "hg5-oa", num: "02", label: "Round 1: CoCubes OA (95Q / 95m)", meta: "2 Parts", isActual: true },
      { id: "hg5-intv", num: "03", label: "Rounds 2 & 3: Tech & HR + Letter", meta: "6 Qs", isActual: true },
      { id: "hg5-pr", num: "04", label: "Additional Practice: C/C++, SQL & Net", meta: "Practice", isActual: false },
      { id: "hg5-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "hg5-ov",
        num: "1",
        title: "Overview & Hiring Structure",
        subtitle: "Three elimination rounds led by a 95-minute CoCubes assessment",
        isActual: true,
        badge: "COCUBES OA",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Role", "HCL Technologies (HCLTech) - Graduate Engineer Trainee"],
              ["Hiring Mode", "Not explicitly disclosed in candidate report"],
              ["OA Platform", "CoCubes (elimination round; networking/domain noted as difficult)"],
              ["Total OA Structure", "75 min main section (75 Qs) + 20 min networking/domain (20 Qs)"],
              ["Interview Structure", "Tech Interview (15 min) + next-day HR Interview (15 min) - both elimination"],
              ["Final Outcome", "Not explicitly disclosed in candidate report"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 3-Round CoCubes GET Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1a. Main OA", sub: "75 Qs / 75m" },
                { title: "1b. Domain", sub: "20 Qs / 20m", accent: true },
                { title: "2. Tech", sub: "15m (Elim.)" },
                { title: "3. HR + Task", sub: "15m Letter", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "hg5-oa",
        num: "2",
        title: "Round 1: CoCubes Online Assessment",
        subtitle: "Detailed section-wise question counts and time limits (95 Qs total)",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "table",
            headers: ["Part / Subsection", "Questions", "Duration", "Focus Area"],
            widths: [28, 16, 16, 40],
            rows: [
              ["Main - Aptitude", "15", "75 min", "Quantitative aptitude (shared 75m pool)"],
              ["Main - Verbal", "15", "shared", "English verbal ability"],
              ["Main - Logical", "15", "shared", "Logical reasoning"],
              ["Main - Pseudocode", "30", "shared", "Code-tracing and pseudocode MCQs"],
              ["Other - Domain", "20", "20 min", "Networking / Domain-related (high difficulty)"],
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "CANDIDATE OBSERVATION",
            text: "The candidate noted the 20-minute Networking/Domain section on CoCubes felt difficult and recommended practicing CoCubes-style pseudocode and networking items in advance.",
          },
        ],
      },
      {
        id: "hg5-intv",
        num: "3",
        title: "Rounds 2 & 3: Reported Tech & HR Questions",
        subtitle: "15-minute Tech round plus next-day 15-minute HR round with written task",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (6)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Intro", text: "Give a self-introduction." },
              { num: "T2", subLabel: "SQL", text: "Do you know SQL?" },
              { num: "T3", subLabel: "C vs C++", text: "What is the difference between C and C++?" },
              { num: "T4", subLabel: "Closing", text: "Do you have any queries?" },
              { num: "H1", subLabel: "Repeat Qs", text: "HR repeated the same questions asked during the Technical Interview (self-intro, SQL awareness, C vs C++)." },
              { num: "H2", subLabel: "Written Task", text: "How would you write a leave letter to your manager requesting two days off due to a health issue?" },
            ],
          },
        ],
      },
      {
        id: "hg5-pr",
        num: "4",
        title: "Additional Practice Questions",
        subtitle: "NOT reported verbatim - CoCubes-style networking, SQL & C/C++ drills",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE (4)",
        blocks: [
          {
            type: "callout",
            accent: true,
            title: "PRACTICE MATERIAL - NOT REPORTED INTERVIEW QUESTIONS",
            text: "Standalone practice prompts aligned to CoCubes networking, pseudocode, SQL, and C/C++ fundamentals. Not reported verbatim by the candidate.",
          },
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Networking", text: "Compare the OSI 7-layer model with the TCP/IP 4-layer model and map IP, TCP, HTTP, and ARP to their layers." },
              { num: "P2", subLabel: "Networking", text: "Given a /26 IPv4 subnet mask, determine how many total IP addresses and usable host addresses exist per subnet." },
              { num: "P3", subLabel: "SQL", text: "Distinguish between DDL, DML, DCL, and TCL command categories with two representative commands each (no full query solution)." },
              { num: "P4", subLabel: "C / C++", text: "Compare procedural memory handling in C against OOP encapsulation, function overloading, and references in C++." },
            ],
          },
        ],
      },
      {
        id: "hg5-src",
        num: "5",
        title: "Verification & Source Link",
        subtitle: "Original candidate experience reference",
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
              ["Role", "Graduate Engineer Trainee (GET) - CoCubes Process"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/hcl-technologies-interview-experience-for-graduate-engineer-trainee-2/"],
            ],
          },
        ],
      },
    ],
  },

  // 6. HCLTech GET Interview Experience 6
  {
    filename: "HCLTech_GET_Interview_Experience_6.pdf",
    logoSub: "GET TRACK",
    headerPrefix: "HCLTECH GET",
    headerShort: "EXPERIENCE 6",
    pdfSubject: "HCLTech GET Interview Experience 6 - Questions Only",
    footerBottom: "BEENEXT  |  HCLTech GET Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  HCLTECH GET",
    title: "HCLTech GET Interview Experience 6",
    subtitle: "Graduate Engineer Trainee  |  Off-Campus (PAN India)  |  Crypto & OOP Focus",
    reportTypeBadge: "VERIFIED GFG REPORT  |  2 ROUNDS (MS MEET)  |  SELECTED",
    coverStats: [
      { value: "2", label: "ROUNDS REPORTED" },
      { value: "30-45m", label: "TECH INTERVIEW" },
      { value: "15-30m", label: "HR INTERVIEW" },
      { value: "Selected", label: "PAN INDIA" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical off-campus candidate report). Recruiter call collected candidate details and scheduled interview slots on Microsoft Meet. Two rounds: Technical Interview (30 to 45 min covering PHP, string reversal, OOP, exceptions, cryptography, and TCP/IP ports) and HR Interview (15 to 30 min). Result: Selected. Note: original article briefly named topic links under 'Ans:' without solutions; all questions are listed strictly without answers.",
    tocEntries: [
      { id: "hg6-ov", num: "01", label: "Overview & 2-Round Pipeline", meta: "Selected", isActual: true },
      { id: "hg6-tech", num: "02", label: "Round 1: Technical Interview (14 Qs)", meta: "30-45m", isActual: true },
      { id: "hg6-hr", num: "03", label: "Round 2: HR Interview (5 Qs)", meta: "15-30m", isActual: true },
      { id: "hg6-pr", num: "04", label: "Additional Practice: Crypto & Ports", meta: "Practice", isActual: false },
      { id: "hg6-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "hg6-ov",
        num: "1",
        title: "Overview & Hiring Structure",
        subtitle: "Off-campus PAN India Graduate Engineer Trainee selection via Microsoft Meet",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Role", "HCL Technologies (HCLTech) - Graduate Engineer Trainee (GET)"],
              ["Hiring Mode", "Off-campus recruitment (location: PAN India)"],
              ["Pre-Round Step", "Recruiter call collected candidate details and assigned slot"],
              ["Platform", "Microsoft Meet (2 interview rounds total)"],
              ["Durations", "Technical: 30 to 45 min  |  HR: 15 to 30 min"],
              ["Final Result", "Selected"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported Off-Campus GET Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "Recruiter Call", sub: "Slot Setup" },
                { title: "1. Tech Round", sub: "30 to 45 min", accent: true },
                { title: "2. HR Round", sub: "15 to 30 min" },
                { title: "Result", sub: "Selected", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "hg6-tech",
        num: "2",
        title: "Round 1: Reported Technical Questions",
        subtitle: "PHP, string coding, OOPs, exception handling, cryptography, and TCP/IP ports",
        forceNewCol: true,
        isActual: true,
        badge: "ACTUAL QS (14)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Intro", text: "Tell me about yourself." },
              { num: "T2", subLabel: "Experience", text: "Past experience and project details?" },
              { num: "T3", subLabel: "PHP", text: "Exception handling in a PHP web app?" },
              { num: "T4", subLabel: "Coding", text: "Reverse a string in any language." },
              { num: "T5", subLabel: "OOP", text: "What is static? What is a static class?" },
              { num: "T6", subLabel: "OOP", text: "Can a constructor be private?" },
              { num: "T7", subLabel: "OOP", text: "What is a constructor?" },
              { num: "T8", subLabel: "OOP", text: "Overloading vs overriding?" },
              { num: "T9", subLabel: "Exceptions", text: "How many try blocks can you write?" },
              { num: "T10", subLabel: "OOP", text: "What is abstraction?" },
              { num: "T11", subLabel: "Security", text: "What are cybersecurity and cryptography?" },
              { num: "T12", subLabel: "Security", text: "Symmetric vs asymmetric cryptography?" },
              { num: "T13", subLabel: "Crypto", text: "Explain AES, DES, and RSA." },
              { num: "T14", subLabel: "Networking", text: "TCP/IP protocol port numbers?" },
            ],
          },
        ],
      },
      {
        id: "hg6-hr",
        num: "3",
        title: "Round 2: Reported HR Questions",
        subtitle: "15 to 30 minute fit, relocation, and shift-readiness interview",
        isActual: true,
        badge: "ACTUAL QS (5)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "H1", subLabel: "Intro", text: "Tell me about yourself." },
              { num: "H2", subLabel: "Background", text: "Tell me about your native place." },
              { num: "H3", subLabel: "Mobility", text: "Can you relocate anywhere in India?" },
              { num: "H4", subLabel: "Shifts", text: "Can you work in rotational or different shifts?" },
              { num: "H5", subLabel: "Motivation", text: "Why do you want to choose HCL Technologies?" },
            ],
          },
          {
            type: "callout",
            accent: false,
            title: "CANDIDATE PREPARATION NOTES",
            text: "Reported logistics reminders: keep fundamental concepts clear, research the company before the interview, and ensure reliable internet bandwidth for virtual calls.",
          },
        ],
      },
      {
        id: "hg6-pr",
        num: "4",
        title: "Additional Practice Questions",
        subtitle: "NOT reported verbatim - coding spec & security/networking drills",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE (4)",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "Practice Spec for T4: Reverse a String In-Place",
              tag: "PRACTICE SPEC",
              statement: "Given a string S (can contain letters, digits, spaces, and punctuation), print the string with all characters reversed.",
              rules: ["Input: Single line string S.", "Output: Reversed string preserving spaces."],
              constraints: ["0 <= |S| <= 10^5"],
              samples: [
                { label: "Sample 1", input: "HCLTech GET", output: "TEG hceTLCH" },
              ],
            },
          },
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Ports", text: "List the default TCP/UDP ports for FTP, SSH, Telnet, SMTP, DNS, HTTP, POP3, IMAP, and HTTPS without notes." },
              { num: "P2", subLabel: "Crypto", text: "Why do TLS handshakes combine asymmetric cryptography with symmetric session encryption rather than using RSA alone for all payload data?" },
              { num: "P3", subLabel: "OOP", text: "In which design patterns is a private constructor commonly used in Java, C#, or C++?" },
            ],
          },
        ],
      },
      {
        id: "hg6-src",
        num: "5",
        title: "Verification & Source Link",
        subtitle: "Original candidate experience reference",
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
              ["Role / Mode", "Graduate Engineer Trainee (GET) - Off-Campus PAN India"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/hcl-technologies-interview-experience/"],
            ],
          },
        ],
      },
    ],
  },

  // 7. HCLTech GET Interview Experience 7
  {
    filename: "HCLTech_GET_Interview_Experience_7.pdf",
    logoSub: "GET CYBER",
    headerPrefix: "HCLTECH GET",
    headerShort: "EXPERIENCE 7",
    pdfSubject: "HCLTech GET Interview Experience 7 - Questions Only",
    footerBottom: "BEENEXT  |  HCLTech GET Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  HCLTECH GET CYBERSECURITY",
    title: "HCLTech GET Interview Experience 7",
    subtitle: "GET (Cybersecurity)  |  Off-Campus  |  Aptitude + GD + Tech/HR + Final HR",
    reportTypeBadge: "VERIFIED GFG REPORT  |  4 ROUNDS  |  CONFIRMED SELECTION",
    coverStats: [
      { value: "4", label: "ROUNDS REPORTED" },
      { value: "12 People", label: "ONLINE GD" },
      { value: "Offline", label: "TECH + HR 1" },
      { value: "Confirmed", label: "FINAL RESULT" },
    ],
    noticeTitle: "STRICT INTEGRITY & UNDISCLOSED QUESTIONS NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical off-campus Cybersecurity GET report). Four rounds: Online Aptitude, Online GD (12 participants), Offline combined Technical + HR (HR 1; reporting 8:30 AM, started ~9:00 AM), and Online Final HR (~10 min). Candidate received confirmation email within a week. IMPORTANT: The candidate did NOT disclose exact GD topic or exact cybersecurity technical questions; none are fabricated as reported questions. Section 4 lists separate practice drills only.",
    tocEntries: [
      { id: "hg7-ov", num: "01", label: "Overview & 4-Round Pipeline", meta: "Confirmed", isActual: true },
      { id: "hg7-rounds", num: "02", label: "Round-by-Round Disclosed Details", meta: "4 Rounds", isActual: true },
      { id: "hg7-scope", num: "03", label: "What Was Asked vs Undisclosed", meta: "Verified", isActual: true },
      { id: "hg7-pr", num: "04", label: "Additional Practice: Entry Cybersecurity", meta: "Practice", isActual: false },
      { id: "hg7-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "hg7-ov",
        num: "1",
        title: "Overview & Hiring Structure",
        subtitle: "Off-campus Graduate Engineer Trainee (Cybersecurity) confirmed selection",
        isActual: true,
        badge: "CONFIRMED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Role", "HCLTech - Graduate Engineer Trainee (Cybersecurity)"],
              ["Hiring Mode", "Off-campus recruitment (hybrid online + offline stages)"],
              ["Round 1", "Online Aptitude (Logical Reasoning, Quant, Verbal)"],
              ["Round 2", "Online Group Discussion (12 candidates, broad non-technical topic)"],
              ["Round 3", "Offline Tech + HR (HR 1; report 8:30 AM, start ~9:00 AM)"],
              ["Round 4 / Result", "Online Final HR (~10 min) -> Confirmed (email within 1 week)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 4-Round Cybersecurity GET Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. Aptitude", sub: "Online LR/Q/V" },
                { title: "2. Online GD", sub: "12 People", accent: true },
                { title: "3. Tech + HR1", sub: "Offline Cyber" },
                { title: "4. Final HR", sub: "~10m Online" },
                { title: "Verdict", sub: "Confirmed", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "hg7-rounds",
        num: "2",
        title: "Round-by-Round Disclosed Experience",
        subtitle: "Exact facts reported by the candidate across all four rounds",
        forceNewCol: true,
        isActual: true,
        badge: "4 ROUNDS",
        blocks: [
          {
            type: "table",
            headers: ["Round", "Mode & Format", "Candidate-Reported Observations"],
            widths: [20, 22, 58],
            rows: [
              ["R1. Aptitude", "Online", "Logical reasoning, quantitative aptitude, and verbal ability. Tested speed, clarity, and calm thinking under pressure."],
              ["R2. GD", "Online (12)", "Broad non-technical topic (exact topic undisclosed). Balanced listening, building on peers' points, and avoiding interruption."],
              ["R3. Tech+HR1", "Offline", "Entry-level cybersecurity fundamentals plus academic background and studies. Conversational, not aggressive grilling."],
              ["R4. Final HR", "Online (~10m)", "Friendly fit check on background, interests, and projects (HR guided candidate smoothly after a slight project fumble)."],
            ],
          },
        ],
      },
      {
        id: "hg7-scope",
        num: "3",
        title: "Disclosed Topics vs Undisclosed Prompts",
        subtitle: "Strict transparency boundary - zero fabricated interview questions",
        forceNewPage: true,
        isActual: true,
        badge: "DISCLOSED ONLY",
        blocks: [
          {
            type: "callout",
            accent: false,
            title: "IMPORTANT: EXACT CYBERSECURITY QUESTIONS NOT DISCLOSED",
            text: "The candidate did NOT disclose verbatim technical cybersecurity questions, the exact GD topic, or individual HR questions. Only the high-level areas confirmed in the original post are listed below.",
          },
          {
            type: "questions",
            items: [
              { num: "D1", subLabel: "Round 2 (GD)", text: "Broad, non-technical group discussion topic among 12 participants (exact topic title not disclosed)." },
              { num: "D2", subLabel: "Round 3 (Cyber)", text: "Entry-level cybersecurity fundamentals and core textbook concepts (exact questions not disclosed)." },
              { num: "D3", subLabel: "Round 3 (Profile)", text: "Questions regarding academic background and subjects studied (exact questions not disclosed)." },
              { num: "D4", subLabel: "Round 4 (HR)", text: "Short discussion of prior background, personal interests, and academic/personal projects (exact prompts not disclosed)." },
            ],
          },
        ],
      },
      {
        id: "hg7-pr",
        num: "4",
        title: "Additional Practice: Entry-Level Cybersecurity",
        subtitle: "NOT reported verbatim - standalone revision drills for GET Cybersecurity",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE (5)",
        blocks: [
          {
            type: "callout",
            accent: true,
            title: "PRACTICE MATERIAL - NOT REPORTED INTERVIEW QUESTIONS",
            text: "Because the original report omitted verbatim technical questions, the prompts below are provided strictly as labeled extra study practice for entry-level cybersecurity.",
          },
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Fundamentals", text: "Explain the CIA triad (Confidentiality, Integrity, Availability) with one real-world control protecting each pillar." },
              { num: "P2", subLabel: "Auth", text: "Differentiate authentication, authorization, and accounting (AAA) in enterprise access control." },
              { num: "P3", subLabel: "Network Sec", text: "Compare a stateless packet-filtering firewall, a stateful firewall, and an IDS/IPS device." },
              { num: "P4", subLabel: "Web Threats", text: "Describe how phishing, SQL injection, and cross-site scripting (XSS) differ in target and attack vector." },
              { num: "P5", subLabel: "Cryptography", text: "Contrast hashing (e.g., SHA-256) against reversible encryption for storing user passwords." },
            ],
          },
        ],
      },
      {
        id: "hg7-src",
        num: "5",
        title: "Verification & Source Link",
        subtitle: "Original candidate experience reference",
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
              ["Role / Mode", "Graduate Engineer Trainee (Cybersecurity) - Off-Campus"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/interview-experience-hcltech/"],
            ],
          },
        ],
      },
    ],
  },

  // 8. HCLTech GET Interview Experience 8
  {
    filename: "HCLTech_GET_Interview_Experience_8.pdf",
    logoSub: "GET TRACK",
    headerPrefix: "HCLTECH GET",
    headerShort: "EXPERIENCE 8",
    pdfSubject: "HCLTech GET Interview Experience 8 - Questions Only",
    footerBottom: "BEENEXT  |  HCLTech GET Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  HCLTECH GET",
    title: "HCLTech GET Interview Experience 8",
    subtitle: "Graduate Engineer Trainee  |  75Q / 75m Online Test  |  Java + HR",
    reportTypeBadge: "VERIFIED GFG REPORT  |  3 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "3", label: "ROUNDS REPORTED" },
      { value: "75 Qs / 75m", label: "NO NEG. MARK" },
      { value: "Java", label: "TECH ROUND" },
      { value: "Selected", label: "EMAIL IN 1 WK" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Verified from GeeksforGeeks (historical candidate report; hiring mode not explicitly stated). Three rounds: Online Test (75 questions in 75 minutes, no negative marking), Technical Interview focused on resume technologies and Java fundamentals, and HR Interview covering goals, relocation, and night shifts. Confirmation email received one week after HR (SELECTED). Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "hg8-ov", num: "01", label: "Overview & 3-Round Pipeline", meta: "Selected", isActual: true },
      { id: "hg8-oa", num: "02", label: "Round 1: Online Test (75Q / 75m)", meta: "4 Sections", isActual: true },
      { id: "hg8-intv", num: "03", label: "Rounds 2 & 3: Tech & HR Questions", meta: "12 Qs", isActual: true },
      { id: "hg8-pr", num: "04", label: "Additional Practice: Java Core", meta: "Practice", isActual: false },
      { id: "hg8-src", num: "05", label: "Verification & Source Link", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "hg8-ov",
        num: "1",
        title: "Overview & Hiring Structure",
        subtitle: "Three-round GET recruitment with 1-minute-per-question online test",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Disclosed / Verified Detail"],
            widths: [30, 70],
            rows: [
              ["Company / Role", "HCLTech - Graduate Engineer Trainee (GET)"],
              ["Hiring Mode", "Not explicitly specified in candidate report"],
              ["Round 1 Format", "75 questions in 75 minutes; no negative marking (4 sections)"],
              ["Round 2 Focus", "Resume technologies + core Java OOP and keyword questions"],
              ["Round 3 Focus", "Career goals, strengths/weaknesses, relocation, night shifts"],
              ["Final Outcome", "Selected (confirmation email received 1 week after HR)"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported 3-Round HCLTech GET Flow",
              tag: "STAGE FLOW",
              height: 76,
              steps: [
                { title: "1. Online Test", sub: "75 Qs / 75m" },
                { title: "2. Tech Round", sub: "Java + Resume", accent: true },
                { title: "3. HR Round", sub: "Goals & Shifts" },
                { title: "Verdict", sub: "Selected (1 wk)", accent: true },
              ],
            },
          },
        ],
      },
      {
        id: "hg8-oa",
        num: "2",
        title: "Round 1: Online Assessment (75 Qs / 75 min)",
        subtitle: "No negative marking; four core sections disclosed",
        forceNewCol: true,
        isActual: true,
        badge: "ROUND 1",
        blocks: [
          {
            type: "table",
            headers: ["Section", "Disclosed Scope"],
            widths: [32, 68],
            rows: [
              ["Quantitative / Numerical", "Numerical and quantitative problem solving (no section-wise count disclosed)"],
              ["Logical Reasoning", "Logical puzzles, patterns, and analytical reasoning"],
              ["Verbal Ability", "English comprehension, grammar, and vocabulary"],
              ["Computer Fundamentals", "Core CS concepts (individual MCQ prompts not disclosed)"],
            ],
          },
        ],
      },
      {
        id: "hg8-intv",
        num: "3",
        title: "Rounds 2 & 3: Reported Tech & HR Questions",
        subtitle: "Java technical questions plus career, relocation, and shift HR round",
        forceNewPage: true,
        isActual: true,
        badge: "ACTUAL QS (12)",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "T1", subLabel: "Intro", text: "Give a self-introduction (interviewer also probed technologies listed on the resume)." },
              { num: "T2", subLabel: "Java OOP", text: "Explain polymorphism in Java." },
              { num: "T3", subLabel: "Java Core", text: "Explain the main method in Java and its signature keywords." },
              { num: "T4", subLabel: "OOP", text: "Explain operator overloading (reported as 'Operation overloading' in the original post)." },
              { num: "T5", subLabel: "Java Core", text: "What is a static method in Java, and what restrictions apply to it?" },
              { num: "T6", subLabel: "Java OOP", text: "Explain the super keyword/function in Java." },
              { num: "H1", subLabel: "HR Intro", text: "Give a self-introduction." },
              { num: "H2", subLabel: "HR Goals", text: "What are your short-term and long-term career goals?" },
              { num: "H3", subLabel: "HR Profile", text: "What are your strengths and weaknesses?" },
              { num: "H4", subLabel: "HR Mobility", text: "Are you willing to relocate?" },
              { num: "H5", subLabel: "HR Shifts", text: "Are you available to work night shifts?" },
              { num: "H6", subLabel: "HR Company", text: "What are your reasons for wanting to join HCL?" },
            ],
          },
        ],
      },
      {
        id: "hg8-pr",
        num: "4",
        title: "Additional Practice Questions",
        subtitle: "NOT reported verbatim - deeper Java OOP & keyword drills",
        forceNewCol: true,
        isActual: false,
        badge: "PRACTICE (4)",
        blocks: [
          {
            type: "callout",
            accent: true,
            title: "PRACTICE MATERIAL - NOT REPORTED INTERVIEW QUESTIONS",
            text: "Extra Java questions expanding on the reported Technical round topics. Not asked verbatim in this candidate's interview.",
          },
          {
            type: "questions",
            items: [
              { num: "P1", subLabel: "Java", text: "Can Java's main method be overloaded? Can it be overridden? Justify both." },
              { num: "P2", subLabel: "Java", text: "Compare compile-time polymorphism (overloading) against runtime polymorphism (overriding) with method dispatch timing." },
              { num: "P3", subLabel: "OOP", text: "Why does Java disallow user-defined operator overloading (apart from built-in string concatenation) compared to C++?" },
              { num: "P4", subLabel: "Java", text: "Contrast this() and super() constructor chaining rules inside a Java subclass constructor." },
            ],
          },
        ],
      },
      {
        id: "hg8-src",
        num: "5",
        title: "Verification & Source Link",
        subtitle: "Original candidate experience reference",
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
              ["Role", "Graduate Engineer Trainee (GET)"],
              ["Source URL", "https://www.geeksforgeeks.org/interview-experiences/hcltech-interview-experience-for-get/"],
            ],
          },
        ],
      },
    ],
  },
];
