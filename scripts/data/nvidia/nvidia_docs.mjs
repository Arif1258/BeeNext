/**
 * NVIDIA Interview Experiences (4 unique PDFs)
 * Platform / Solutions Engineer (2 — 1st FREE), Senior System Software Engineer (2)
 * Simple English. Strictly QUESTIONS ONLY (no answers, solutions, hints, or solution code).
 * Source attribution kept strictly in the final Source Reference section.
 */

const LOGO = {
  companyName: "NVIDIA",
  logoChar: "N",
  brandA: "NVI",
  brandB: "DIA",
  headerPrefix: "NVIDIA",
};

export const NVIDIA_DOCS = [
  // 1. Platform Engineer (10 YOE) — 5 Rounds, Selected (FREE — 1st NVIDIA PDF)
  {
    ...LOGO,
    filename: "NVIDIA_Platform_Engineer_Interview_Experience_1.pdf",
    logoSub: "PLATFORM ENG",
    headerShort: "PLATFORM  EXP 1",
    pdfSubject: "NVIDIA Platform Engineer Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  NVIDIA Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  NVIDIA Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  NVIDIA PLATFORM",
    title: "NVIDIA Platform Engineer Interview Experience 1",
    subtitle: "Platform Engineer (10 YOE)  |  5 Rounds (K8s, Cloud, SRE)  |  Selected",
    reportTypeBadge: "PUBLIC REPORT  |  5 ROUNDS  |  SELECTED",
    coverStats: [
      { value: "Platform", label: "ROLE" },
      { value: "10 YOE", label: "EXPERIENCE" },
      { value: "5 Rounds", label: "K8S / SRE" },
      { value: "Selected", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported NVIDIA Platform Engineer selection experience. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "nv1-q", num: "01", label: "All 5 Interview Rounds", meta: "5 Rounds", isActual: true },
      { id: "nv1-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "nv1-q",
        num: "1",
        title: "All 5 Rounds — Questions & Scope",
        subtitle: "Heavy follow-ups on why designs were chosen, failure modes, and scale",
        isActual: true,
        badge: "SELECTED",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "Core Kubernetes & Platform Tools",
                text: "Kubernetes architecture, OIDC and RBAC, AWS workload identity, Terraform vs Helm, Argo CD, Controllers vs Operators, and HashiCorp Vault.",
              },
              {
                num: "R2",
                subLabel: "Scalable & Secure Platform Design",
                text: "Shared vs dedicated clusters, multi-tenancy, RBAC, resource quotas, NetworkPolicy, EKS vs GKE, cluster upgrades, Terraform state management, and observability.",
              },
              {
                num: "R3",
                subLabel: "Practical Kubernetes Troubleshooting",
                text: "Resource requests and limits, QoS classes, pod eviction behavior, and enforcing resource policies across workloads.",
              },
              {
                num: "R4",
                subLabel: "Multi-Cluster Platform Operations",
                text: "Managing multiple Kubernetes clusters, Argo CD vs Flux, detecting and handling configuration drift, Helm-based deployments, developer self-service, and maintaining consistent platform standards.",
              },
              {
                num: "R5",
                subLabel: "SRE & Architecture Experience",
                text: "Real-world troubleshooting approaches, architectural trade-offs, design decisions, and scaling infrastructure to meet growing demands.",
              },
            ],
          },
        ],
      },
      {
        id: "nv1-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: NVIDIA Interview Experience: Platform Engineer | 10 Years of Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/nvidia-interview-experience-platform-engineer-10-years-of-experience",
          },
        ],
      },
    ],
  },

  // 2. Software Solution Engineer (Pune) — Screening + 2 Tech Rounds, No Offer
  {
    ...LOGO,
    filename: "NVIDIA_Solutions_Engineer_Interview_Experience_1.pdf",
    logoSub: "SOLUTIONS ENG",
    headerShort: "SOLUTIONS  EXP 1",
    pdfSubject: "NVIDIA Software Solution Engineer Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  NVIDIA Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  NVIDIA Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  NVIDIA SOLUTIONS",
    title: "NVIDIA Solutions Engineer Interview Experience 1",
    subtitle: "Software Solution Engineer (Pune)  |  Screening + Tech Rounds  |  No Offer",
    reportTypeBadge: "PUBLIC REPORT  |  HARD  |  NO OFFER",
    coverStats: [
      { value: "Solutions", label: "ROLE" },
      { value: "Pune", label: "LOCATION" },
      { value: "Hard", label: "DIFFICULTY" },
      { value: "No Offer", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported NVIDIA Software Solution Engineer interview. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "nv2-q", num: "01", label: "Screening & Tech Rounds", meta: "3 Stages", isActual: true },
      { id: "nv2-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "nv2-q",
        num: "1",
        title: "Screening & Technical Rounds",
        subtitle: "Hands-on coding began immediately during the 30-minute screening call",
        isActual: true,
        badge: "NO OFFER",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "S1",
                subLabel: "Screening Call (30 min, Medium-Hard)",
                text: "Implement Matrix Multiplication in Golang for two compatible matrices. Evaluated on logic, Go fluency (slices, loops, input handling), and correctness.",
              },
              {
                num: "R1",
                subLabel: "Technical Round 1 (Hard)",
                text: "Role-specific technical problem solving (exact prompt not disclosed). Evaluated on explaining reasoning step-by-step rather than jumping straight to an answer.",
              },
              {
                num: "R2",
                subLabel: "Technical Round 2 (Hard)",
                text: "Role-specific problem solving (exact prompt not disclosed). Focused on justifying why the implementation works, analyzing complexity, and adapting when constraints change.",
              },
            ],
          },
        ],
      },
      {
        id: "nv2-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: NVIDIA Software Solution Engineer Interview Experience (Pune) (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/nvidia-software-solution-engineer-interview-experience-pune",
          },
        ],
      },
    ],
  },

  // 3. Senior System Software Engineer — C, BLE, Memory, OS, Networking, Linux
  {
    ...LOGO,
    filename: "NVIDIA_Senior_SSE_Interview_Experience_1.pdf",
    logoSub: "SENIOR SSE",
    headerShort: "SR SSE  EXP 1",
    pdfSubject: "NVIDIA Senior System Software Engineer Interview Experience 1 - Questions Only",
    footerLeft: "BEENEXT  |  NVIDIA Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  NVIDIA Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  NVIDIA SYSTEMS",
    title: "NVIDIA Senior SSE Interview Experience 1",
    subtitle: "Senior System Software Engineer  |  4 Rounds (~1.5 mo)  |  No HR Update",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  NO UPDATE",
    coverStats: [
      { value: "Senior SSE", label: "ROLE" },
      { value: "4 Rounds", label: "C / OS / LINUX" },
      { value: "Systems", label: "FOCUS" },
      { value: "No Update", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported NVIDIA Senior System Software Engineer interview. Algorithm hints are omitted. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "nv3-q", num: "01", label: "All 4 Technical Rounds", meta: "4 Rounds", isActual: true },
      { id: "nv3-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "nv3-q",
        num: "1",
        title: "All 4 Rounds — Questions & Scope",
        subtitle: "Deep coverage of C, memory, OS internals, networking, and Linux drivers",
        isActual: true,
        badge: "4 ROUNDS",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "C & Bluetooth Low Energy (BLE)",
                text: "Explain static and volatile in C; discuss a prior BLE use case; design a BLE-based digital key using signal strength; handle RSSI fluctuations and signal calibration.",
              },
              {
                num: "R2",
                subLabel: "C & Memory Management",
                text: "Check if a machine is little-endian or big-endian; reverse a string; pointer arithmetic on a 2D array; const vs volatile; C storage classes; design a simplified malloc; design a basic printf.",
              },
              {
                num: "R3",
                subLabel: "OS & Networking",
                text: "How ping works and how to implement a basic ping utility; OSI model and packet encapsulation; paging and virtual memory; what happens during a context switch; process synchronization; mutex vs semaphore vs spinlock; how an ISR handles a hardware interrupt.",
              },
              {
                num: "R4",
                subLabel: "Linux, Basic DSA & Projects",
                text: "Linux device-driver basics; how an app communicates with hardware via a driver; find the middle node of a linked list; merge two arrays and sort the result; key technical decisions and improvements in past projects.",
              },
            ],
          },
        ],
      },
      {
        id: "nv3-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Nvidia Senior System Software Engineer Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/nvidia-senior-system-software-engineer-interview-experience",
          },
        ],
      },
    ],
  },

  // 4. Senior System Software Engineer (Bangalore) — Hard, 4 Rounds (3 Same Day)
  {
    ...LOGO,
    filename: "NVIDIA_Senior_SSE_Interview_Experience_2.pdf",
    logoSub: "SR SSE (BLR)",
    headerShort: "SR SSE  EXP 2",
    pdfSubject: "NVIDIA Senior System Software Engineer Interview Experience 2 - Questions Only",
    footerLeft: "BEENEXT  |  NVIDIA Prep Series  |  Questions Only",
    footerBottom: "BEENEXT  |  NVIDIA Preparation Series  |  Questions Only (No Solutions)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  NVIDIA SYSTEMS",
    title: "NVIDIA Senior SSE Interview Experience 2",
    subtitle: "Senior System Software Engineer (Bangalore)  |  4 Rounds  |  Hard  |  No Update",
    reportTypeBadge: "PUBLIC REPORT  |  4 ROUNDS  |  NO UPDATE",
    coverStats: [
      { value: "Senior SSE", label: "ROLE" },
      { value: "Bangalore", label: "LOCATION" },
      { value: "Hard", label: "DIFFICULTY" },
      { value: "No Update", label: "OUTCOME" },
    ],
    noticeTitle: "FORMAT & CONTENT NOTICE",
    noticeText:
      "Simple original summary of a publicly reported NVIDIA Senior SSE interview in Bangalore. Strictly QUESTIONS ONLY.",
    tocEntries: [
      { id: "nv4-q", num: "01", label: "All 4 Technical Rounds", meta: "4 Rounds", isActual: true },
      { id: "nv4-src", num: "02", label: "Source Reference", meta: "Ref", isActual: false },
    ],
    sections: [
      {
        id: "nv4-q",
        num: "1",
        title: "All 4 Rounds — Questions & Scope",
        subtitle: "Rounds 2-4 occurred on the same day across C, OS, Linux, and networking",
        isActual: true,
        badge: "HARD",
        blocks: [
          {
            type: "questions",
            isActual: true,
            items: [
              {
                num: "R1",
                subLabel: "C & BLE",
                text: "Difference between static, const, and volatile in C; when volatile matters for hardware registers/interrupts; prior BLE use case; design a BLE proximity unlock system that avoids rapid lock/unlock toggling near the boundary.",
              },
              {
                num: "R2-C",
                subLabel: "C & Coding (Same-Day Loop)",
                text: "Detect endianness using pointers; reverse a string in place without an extra buffer; simplified memcpy (and overlapping regions); how a basic dynamic memory allocator works internally; Nth node from the end of a linked list in one traversal; 2D array pointer arithmetic; stack vs heap; C storage classes and variable lifetime; merge two sorted arrays efficiently.",
              },
              {
                num: "R3-OS",
                subLabel: "OS & Linux Internals (Same-Day Loop)",
                text: "What happens during a context switch; virtual memory and paging; compare mutex, semaphore, and spinlock (when spinlock is preferred over mutex); how an interrupt reaches an ISR; synchronization between interrupt and process contexts; basic flow of a Linux device driver.",
              },
              {
                num: "R4-NW",
                subLabel: "Networking & Projects (Same-Day Loop)",
                text: "Trace what happens when running ping <IP address> (DNS when applicable, ARP, ICMP, routing, headers added/removed across the stack). Follow-up: why could ping fail even when the remote machine is running? Plus project deep dive and debugging scenarios.",
              },
            ],
          },
        ],
      },
      {
        id: "nv4-src",
        num: "2",
        title: "Source Attribution",
        subtitle: "Public candidate report reference",
        isActual: false,
        badge: "REFERENCE",
        blocks: [
          {
            type: "callout",
            title: "SOURCE ATTRIBUTION",
            text: "Original public candidate report: Nvidia Senior System Software Engineer Interview Experience (TakeUForward Community Archive). URL: https://takeuforward.org/blogs/interview-experience/nvidia-senior-system-software-engineer-interview-experience-1",
          },
        ],
      },
    ],
  },
];
