import fs from "fs";
import path from "path";
import { createJuspaySrePdf } from "./lib/juspay16x9Renderer.mjs";

/**
 * Generates 4 distinct, questions-only Juspay SRE Preparation PDFs in 16:9 landscape.
 * Strictly zero answers, solutions, hints, approaches, or code implementations.
 * Strictly factual source attribution with honest notes where sources are gated/rate-limited.
 */

const PDF_CONFIGS = [
  // =========================================================================
  // PDF 1: Juspay SRE Interview Experience 1 – On-Campus Hiring (August 2025)
  // =========================================================================
  {
    filename: "Juspay_SRE_Interview_Experience_1.pdf",
    headerShort: "EXPERIENCE 1 (ON-CAMPUS AUG 2025)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  JUSPAY SRE",
    title: "Juspay SRE Interview Experience 1",
    subtitle: "On-Campus Hiring | Bengaluru | August 2025",
    reportTypeBadge: "FIRSTHAND REPORT (INDEXED)  |  NO OFFER  |  POSITIVE",
    coverStats: [
      { value: "4", label: "STAGES REPORTED" },
      { value: "~2 mo", label: "TOTAL TIMELINE" },
      { value: "2", label: "ACTUAL Q ITEMS" },
      { value: "44", label: "PRACTICE Qs" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Based on public JoinTaro indexed details (Aug 9, 2025, Bengaluru, No Offer, Positive). Direct page access returned HTTP 429; undisclosed coding/MCQ prompts were NOT fabricated. Section A lists only verified reported items. Section B contains distinct Additional Practice Questions. Strictly QUESTIONS ONLY — no answers, hints, or solutions.",
    footerLeft: "BEENEXT  |  Juspay SRE Interview Experience 1  |  Questions Only",
    tocEntries: [
      { id: "e1-overview", num: "01", label: "Role Overview, Timeline & Rounds", meta: "Verified", isActual: true },
      { id: "e1-actual", num: "A", label: "Actual Reported Interview Questions", meta: "2 Qs", isActual: true },
      { id: "e1-linux", num: "02", label: "Practice: Linux Internals & Shell", meta: "10 Qs" },
      { id: "e1-os", num: "03", label: "Practice: Operating Systems", meta: "10 Qs" },
      { id: "e1-net", num: "04", label: "Practice: Computer Networks", meta: "10 Qs" },
      { id: "e1-scen", num: "05", label: "Practice: Routing & Host Scenarios", meta: "6 Qs" },
      { id: "e1-coding", num: "06", label: "Practice: Coding Problem Specs", meta: "2 Specs" },
      { id: "e1-behav", num: "07", label: "Practice: Behavioral & Sources", meta: "6 Qs + Ref" },
    ],
    sections: [
      {
        id: "e1-overview",
        num: "1",
        title: "Role Overview, Hiring Mode & Selection Process",
        subtitle: "Verified metadata indexed from JoinTaro (August 2025 on-campus drive)",
        isActual: true,
        badge: "VERIFIED SUMMARY",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Verified Detail"],
            widths: [34, 66],
            rows: [
              ["Company / Role", "Juspay — Site Reliability Engineer (SRE)"],
              ["Location", "Bengaluru, Karnataka, India"],
              ["Hiring Mode", "University / On-Campus Recruitment"],
              ["Date / Period", "August 9, 2025"],
              ["Reported Timeline", "Approximately 2 months across all stages"],
              ["Outcome & Tone", "No Offer  |  Candidate rated experience Positive"],
              ["Eligibility / Stipend", "Not disclosed in indexed source"],
              ["Source Status", "JoinTaro URL indexed; full page HTTP 429 rate-limited"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "pipeline",
              title: "Reported On-Campus SRE Selection Stages",
              tag: "STAGE FLOW",
              height: 92,
              caption: "Stage durations other than the indexed ~20 min MCQ window were not disclosed.",
              steps: [
                { title: "Round 1: MCQ", sub: "~40-50 Qs / ~20m", accent: true },
                { title: "Round 2: Coding", sub: "Logic & DSA" },
                { title: "Round 3: Learnathon", sub: "+ Combined Intv", accent: true },
                { title: "Final Rounds", sub: "Tech + Culture Fit" },
              ],
            },
          },
          {
            type: "table",
            headers: ["Stage", "Assessment Pattern & Focus Area", "Difficulty"],
            widths: [24, 58, 18],
            rows: [
              ["1. MCQ Round", "Fast-paced CS fundamentals (~40-50 questions, ~20 min): OS, Linux internals, networking protocols, memory/pointers, SRE basics.", "Fast / High"],
              ["2. Coding Round", "Algorithmic / problem-solving assessment. Exact problem statements not exposed in indexed snippet.", "Not disclosed"],
              ["3. Learnathon + Intv", "Collaborative hackathon-style engineering challenge paired with live technical evaluation.", "High"],
              ["4. Tech & Culture", "Deep dive into OSI/networking, Linux internals, scaling concurrent websites, and team alignment.", "High"],
            ],
          },
        ],
      },
      {
        id: "e1-actual",
        num: "A",
        title: "Actual Reported Interview Questions",
        subtitle: "Strictly sourced from indexed JoinTaro excerpts — zero fabricated prompts",
        isActual: true,
        badge: "ACTUAL REPORTED",
        blocks: [
          {
            type: "callout",
            accent: true,
            title: "DISCLOSURE: ACTUAL VS. UNDISCLOSED ITEMS",
            text: "Only the networking/OSI concurrent-websites case study below was exposed in public JoinTaro search snippets. Exact Round 1 MCQ items, Round 2 coding problem statements, exact Learnathon prompt text, and Cultural Fit questions were NOT disclosed due to HTTP 429 rate limiting and are omitted here rather than invented.",
          },
          {
            type: "questions",
            items: [
              {
                num: "R1",
                subLabel: "Technical Interview — Networking / OSI Case Study",
                text: "If you have two websites running simultaneously, and requests are coming for both at the same time, how is it ensured that the responses go to the correct website?",
                followUps: [
                  "Explain the entire request-response separation flow using the OSI model.",
                ],
              },
              {
                num: "R2",
                subLabel: "Technical Interview — Concurrent Traffic / Scaling Variant",
                text: "If you have two websites running simultaneously and high traffic/requests are coming in for both concurrently, how would you handle resource allocation, scaling, and bottleneck identification?",
                followUps: [
                  "Note: Indexed snippet presented both phrasings around the same dual-website scenario; wording may reflect candidate summary paraphrasing.",
                ],
              },
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "dual-web-osi",
              title: "Scenario Context: Dual Websites Sharing Infrastructure (Question R1 / R2)",
              tag: "NO SOLUTION",
              height: 112,
              caption: "Visualizes the reported interview question scenario only — no protocol mappings or answers shown.",
            },
          },
        ],
      },
      {
        id: "e1-linux",
        num: "2",
        title: "Additional Practice: Linux Internals & Shell",
        subtitle: "Distinct question bank informed by Glassdoor & SRE round topics (no answers)",
        forceNewPage: true,
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", text: "What happens internally from the moment you run a binary command in a Linux shell until the process exits?" },
              { num: "P2", text: "What distinguishes user space from kernel space, and what triggers a mode switch between them?" },
              { num: "P3", text: "How do hard links and symbolic (soft) links differ at the inode level when the original file is deleted or moved?" },
              { num: "P4", text: "What is a zombie process versus an orphan process, and how does the OS handle each?" },
              { num: "P5", text: "How does copy-on-write work during fork(), and when does exec() replace the address space?" },
              { num: "P6", text: "What do Linux load average numbers represent, and how can load average be high while CPU utilization is low?" },
              { num: "P7", text: "What signals exist between SIGTERM, SIGINT, SIGHUP, and SIGKILL, and which signals cannot be caught or ignored?" },
              { num: "P8", text: "How does the Linux file descriptor table connect a running process to pipes, sockets, and regular files?" },
              { num: "P9", text: "What is the purpose of /proc, /sys, and /dev virtual filesystems during live troubleshooting?" },
              { num: "P10", text: "How do shell pipelines, stdout/stderr redirection, and exit codes behave when an intermediate command fails?" },
            ],
          },
        ],
      },
      {
        id: "e1-os",
        num: "3",
        title: "Additional Practice: Operating Systems",
        subtitle: "Processes, threads, memory, scheduling, and synchronization prompts",
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P11", text: "Compare processes and threads in terms of address space, context-switch overhead, and inter-thread communication." },
              { num: "P12", text: "What occurs inside the CPU and OS kernel during a context switch between two processes versus two threads of the same process?" },
              { num: "P13", text: "Explain virtual memory, page tables, the TLB, and what triggers minor versus major page faults." },
              { num: "P14", text: "What is thrashing, how is it observable in memory metrics, and how does it differ from a normal high working set?" },
              { num: "P15", text: "Compare preemptive and non-preemptive CPU scheduling, and explain starvation and priority inversion." },
              { num: "P16", text: "What is the difference between physical memory (RSS), virtual memory (VSZ), page cache, and swap space?" },
              { num: "P17", text: "How does the Linux OOM killer select which process to terminate when the system runs out of memory?" },
              { num: "P18", text: "Explain buffered I/O versus direct I/O and synchronous versus asynchronous I/O models." },
              { num: "P19", text: "Compare epoll, poll, and select in terms of scalability with tens of thousands of open network descriptors." },
              { num: "P20", text: "How do interrupts, bottom halves, and system calls interact when packets arrive on a network interface card?" },
            ],
          },
        ],
      },
      {
        id: "e1-net",
        num: "4",
        title: "Additional Practice: Computer Networks",
        subtitle: "OSI layers, TCP/IP, DNS, HTTP, and TLS fundamentals",
        forceNewPage: true,
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P21", text: "Trace every protocol layer crossed when a browser resolves a domain name and fetches an HTTPS page." },
              { num: "P22", text: "What happens at each step of the TCP three-way handshake and four-way teardown, and why does TIME_WAIT exist?" },
              { num: "P23", text: "How do TCP flow control and congestion control differ, and what do cwnd and rwnd control?" },
              { num: "P24", text: "How do NAT, ephemeral ports, and the 4-tuple (src IP, src port, dst IP, dst port) keep concurrent client connections separate?" },
              { num: "P25", text: "Compare recursive DNS resolution, iterative DNS resolution, DNS TTL, and authoritative versus caching nameservers." },
              { num: "P26", text: "How do HTTP/1.1 keep-alive, HTTP/2 multiplexing, and HTTP/3 (QUIC) differ under packet loss?" },
              { num: "P27", text: "Walk through the TLS 1.3 handshake and explain what SNI (Server Name Indication) makes possible on a shared IP." },
              { num: "P28", text: "What causes TCP RST packets, connection refused errors, and connection timed out errors at the socket layer?" },
              { num: "P29", text: "Compare ARP, ICMP, UDP, and TCP in terms of OSI layer placement, reliability guarantees, and overhead." },
              { num: "P30", text: "How does MTU affect IP fragmentation, and what symptoms appear when Path MTU Discovery fails?" },
            ],
          },
        ],
      },
      {
        id: "e1-scen",
        num: "5",
        title: "Additional Practice: Routing & Host Scenarios",
        subtitle: "Scenario-based diagnostic questions (questions only — no solutions)",
        badge: "SCENARIOS",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P31", subLabel: "Scenario", text: "Two HTTPS domains resolve to the same public IPv4 address on port 443. One loads normally while the other returns a certificate mismatch error. What questions would you ask and what layers would you inspect?" },
              { num: "P32", subLabel: "Scenario", text: "A single web server hosts an API service and a static site. API latency jumped 10x after a marketing campaign on the static site. How would you isolate which shared resource is saturated?" },
              { num: "P33", subLabel: "Scenario", text: "Clients report intermittent HTTP 502 responses while the backend application logs show zero crashes. What hypotheses spanning proxy, TCP, and OS limits would you investigate?" },
              { num: "P34", subLabel: "Scenario", text: "A Linux host shows 100% CPU usage, yet top lists individual user applications consuming under 20% combined. Where else could CPU time be spent and how would you verify it?" },
              { num: "P35", subLabel: "Scenario", text: "Running curl localhost works instantaneously from inside the server, but external clients time out. What ordered checks would you perform across firewall, routing, binding, and DNS?" },
              { num: "P36", subLabel: "Scenario", text: "After removing a 40 GB rotated log file, df still reports 98% disk usage on the partition. Why can this happen and how would you confirm it safely?" },
            ],
          },
        ],
      },
      {
        id: "e1-coding",
        num: "6",
        title: "Additional Practice: Coding Problem Specs",
        subtitle: "Complete problem statements with sample I/O only — zero hints or solutions",
        forceNewPage: true,
        badge: "CODING SPECS",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "P37. Virtual Host Non-5xx Request Counter",
              tag: "LOG PARSING",
              statement:
                "You are given M access log records from a shared reverse proxy. Each record contains a hostname string and an integer HTTP status code. Given an integer threshold T, return every distinct hostname that received at least T non-5xx responses (status_code < 500), along with its qualifying count.",
              rules: [
                "Ignore all records with status_code >= 500 when counting.",
                "Sort qualifying hosts by qualifying count descending, breaking ties by hostname lexicographically ascending.",
                "If no hostname meets the threshold, return NONE.",
              ],
              constraints: [
                "1 <= M <= 10^5",
                "1 <= T <= M",
                "100 <= status_code <= 599",
              ],
              samples: [
                {
                  label: "Sample 1",
                  input: "T=2, logs=[(api.pay.in,200),(web.pay.in,502),(api.pay.in,201),(web.pay.in,200),(web.pay.in,200),(ops.pay.in,200)]",
                  output: "[(\"api.pay.in\", 2), (\"web.pay.in\", 2)]",
                },
                {
                  label: "Sample 2",
                  input: "T=2, logs=[(api.pay.in,500),(api.pay.in,503),(ops.pay.in,200)]",
                  output: "NONE",
                },
              ],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "P38. Earliest Request Burst Timestamp",
              tag: "WINDOW SPEC",
              statement:
                "Given a non-decreasing array t of N request arrival timestamps (in seconds), a window span W, and an alert limit K, find the earliest timestamp t[i] at which strictly more than K requests arrived within the inclusive interval [t[i] - W, t[i]].",
              rules: [
                "Include all requests at indices j <= i satisfying t[i] - t[j] <= W.",
                "If no timestamp exceeds K requests in its trailing window, return -1.",
              ],
              constraints: [
                "1 <= N <= 2 * 10^5",
                "0 <= W <= 10^9",
                "0 <= t[0] <= t[1] <= ... <= t[N-1] <= 10^9",
              ],
              samples: [
                {
                  label: "Sample 1",
                  input: "t=[1, 2, 2, 5, 6, 7], W=2, K=2",
                  output: "2",
                },
                {
                  label: "Sample 2",
                  input: "t=[1, 4, 8], W=2, K=2",
                  output: "-1",
                },
              ],
            },
          },
        ],
      },
      {
        id: "e1-behav",
        num: "7",
        title: "Behavioral, Preparation Topics & Source Links",
        subtitle: "Cultural-fit practice questions, priority checklist, and verified URLs",
        forceNewCol: true,
        badge: "WRAP-UP",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P39", subLabel: "Behavioral", text: "Why are you interested in Site Reliability Engineering at a payments company rather than a pure feature-development role?" },
              { num: "P40", subLabel: "Behavioral", text: "Describe a technical project where something broke unexpectedly under real usage. How did you investigate and what did you change afterwards?" },
              { num: "P41", subLabel: "Behavioral", text: "Tell me about a time you had to learn an unfamiliar system, language, or tool under tight time pressure." },
              { num: "P42", subLabel: "Behavioral", text: "How do you prioritize between fixing an urgent reliability bug and completing planned feature work?" },
              { num: "P43", subLabel: "Behavioral", text: "Describe a disagreement with a teammate over a technical trade-off and how you reached a decision." },
              { num: "P44", subLabel: "Follow-up", text: "If you were given a second chance at a round you felt went weakly, which area would you examine first and why?" },
            ],
          },
          {
            type: "subheading",
            text: "Priority Preparation Topics (August 2025 On-Campus Track)",
          },
          {
            type: "bullets",
            accent: true,
            items: [
              "Linux fundamentals: processes, signals, permissions, virtual filesystems (/proc), and shell utilities.",
              "Operating systems: virtual memory, scheduling, context switching, epoll/I/O models, and OOM behavior.",
              "Networking: OSI & TCP/IP layers, 3-way handshake, NAT, DNS, HTTP/1.1 vs 2 vs 3, TLS & SNI.",
              "Timed MCQ fluency (core CS accuracy under ~20-minute pacing) and collaborative Learnathon adaptability.",
            ],
          },
          {
            type: "subheading",
            text: "Original Source Links & Verification Status",
          },
          {
            type: "bullets",
            items: [
              "JoinTaro Experience (Indexed; direct HTTP 429): https://www.jointaro.com/interviews/companies/juspay/experiences/sre-engineer-bengaluru-karnataka-august-9-2025-no-offer-positive-df0457f2/",
              "Glassdoor Topics Reference (Slug/index verified; direct HTTP 403): https://www.glassdoor.com/Interview/Topics-for-the-Interview-were-Linux-Database-Cloud-Operating-Systems-and-Networking-QTN_6810809.htm",
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // PDF 2: Juspay SRE Interview Experience 2 – Experienced Hiring (Oct 2026)
  // =========================================================================
  {
    filename: "Juspay_SRE_Interview_Experience_2.pdf",
    headerShort: "EXPERIENCE 2 (EXPERIENCED OCT 2026)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  JUSPAY SRE",
    title: "Juspay SRE Interview Experience 2",
    subtitle: "Experienced Hiring (2 YOE) | October 2026",
    reportTypeBadge: "EXPERIENCED DISCUSSION (INDEXED)  |  15 LPA OFFER  |  4 ROUNDS",
    coverStats: [
      { value: "4", label: "ROUNDS REPORTED" },
      { value: "2 YOE", label: "EXPERIENCE LEVEL" },
      { value: "15 LPA", label: "FIXED OFFER" },
      { value: "56", label: "PRACTICE Qs" },
    ],
    noticeTitle: "SOURCE VERIFICATION & FORMAT NOTICE",
    noticeText:
      "Derived from indexed Reddit r/developersIndia metadata (Oct 2026: 2 YOE SRE/DevOps, 4 rounds, 15 LPA fixed offer debate). Direct Reddit access returned an anti-bot gate, so verbatim round questions were NOT fabricated. Section A records only verified context; Section B provides distinct Additional Practice Questions. Strictly QUESTIONS ONLY — no answers, hints, or solutions.",
    footerLeft: "BEENEXT  |  Juspay SRE Interview Experience 2  |  Questions Only",
    tocEntries: [
      { id: "e2-overview", num: "01", label: "Verified Context & Round Scope", meta: "Indexed", isActual: true },
      { id: "e2-actual", num: "A", label: "Actual Reported Scope & Disclosures", meta: "Verified", isActual: true },
      { id: "e2-k8s", num: "02", label: "Practice: Hybrid Cloud Kubernetes", meta: "10 Qs" },
      { id: "e2-docker", num: "03", label: "Practice: Docker & Containers", meta: "8 Qs" },
      { id: "e2-idp", num: "04", label: "Practice: IDP, CI/CD & SDLC", meta: "8 Qs" },
      { id: "e2-db", num: "05", label: "Practice: Database Systems & SQL", meta: "10 Qs" },
      { id: "e2-sd", num: "06", label: "Practice: System Design (Payments)", meta: "6 Qs" },
      { id: "e2-inc", num: "07", label: "Practice: Incident Scenarios", meta: "6 Qs" },
      { id: "e2-code", num: "08", label: "Practice: Coding Problem Specs", meta: "2 Specs" },
      { id: "e2-hr", num: "09", label: "Practice: Ownership, HR & Sources", meta: "6 Qs + Ref" },
    ],
    sections: [
      {
        id: "e2-overview",
        num: "1",
        title: "Role Overview, Hiring Context & Evaluation Topology",
        subtitle: "Verified indexed context from Reddit r/developersIndia (October 2026)",
        isActual: true,
        badge: "VERIFIED SUMMARY",
        blocks: [
          {
            type: "table",
            headers: ["Field", "Verified Detail"],
            widths: [35, 65],
            rows: [
              ["Company / Role", "Juspay — Site Reliability Engineer (SRE) / DevOps"],
              ["Hiring Mode", "Experienced Lateral Hiring (~2 Years of Experience)"],
              ["Period Reported", "October 2026"],
              ["Reported Rounds", "4 rigorous multi-stage interview rounds"],
              ["Offer Reported", "15 LPA fixed (community debated vs. ~18+ LPA expectations)"],
              ["Work Mode Note", "Bengaluru, 5-day WFO noted in indexed discussion"],
              ["Eligibility / Dates", "Exact round dates & durations not disclosed in index"],
              ["Source Status", "Reddit thread anti-bot gated; only indexed snippets used"],
            ],
          },
          {
            type: "diagram",
            spec: {
              kind: "k8s-topology",
              title: "Domain Topology for Experienced SRE Evaluation Context",
              tag: "CONTEXT ONLY",
              height: 108,
              caption: "Illustrates infrastructure layers referenced in indexed SRE/DevOps scope — no design answers included.",
            },
          },
        ],
      },
      {
        id: "e2-actual",
        num: "A",
        title: "Actual Reported Scope & Disclosures",
        subtitle: "Strictly separating verified indexed areas from unretrieved verbatim questions",
        isActual: true,
        badge: "ACTUAL REPORTED",
        blocks: [
          {
            type: "callout",
            accent: true,
            title: "HONEST DISCLOSURE: NO VERBATIM QUESTIONS RETRIEVED",
            text: "Reddit gated direct access to post 1x94cbr. Search indexing verified the role (SRE/DevOps, 2 YOE), 4-round intensity, 15 LPA fixed offer / HR hike-cap debate, and domain expectations below. Exact verbatim interview prompts from the candidate's 4 rounds were NOT publicly indexed and are therefore NOT fabricated here.",
          },
          {
            type: "table",
            headers: ["Reported Competency Area", "Verification Status"],
            widths: [64, 36],
            rows: [
              ["SDLC knowledge for Internal Developer Platforms (IDP)", "Indexed (r/developersIndia)"],
              ["Hybrid cloud Kubernetes (K8s) architectures", "Indexed (r/developersIndia)"],
              ["Database systems management & infrastructure scaling", "Indexed (r/developersIndia)"],
              ["Coding / DSA evaluation even on infrastructure track", "Indexed (r/developersIndia)"],
              ["HR / Compensation discussion (15 LPA fixed, hike-cap friction)", "Indexed (r/developersIndia)"],
              ["Exact round-by-round verbatim questions & durations", "Not disclosed / gated"],
            ],
          },
          {
            type: "callout",
            title: "HOW TO USE THIS GUIDE",
            text: "Because Juspay lateral SRE loops evaluate platform depth alongside coding and database management, Sections 2-9 provide 56 completely distinct practice questions and 2 coding specs tailored specifically to 2 YOE experienced SREs — zero overlap with PDFs 1, 3, or 4.",
          },
        ],
      },
      {
        id: "e2-k8s",
        num: "2",
        title: "Additional Practice: Hybrid Cloud Kubernetes",
        subtitle: "Cluster control plane, scheduling, networking, and multi-environment operations",
        forceNewPage: true,
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", text: "Trace what happens inside the Kubernetes control plane from kubectl apply to a running container on a worker node." },
              { num: "P2", text: "Compare etcd consistency requirements in single-region cloud clusters versus hybrid on-prem plus cloud topologies." },
              { num: "P3", text: "How do liveness, readiness, and startup probes differ, and what outage patterns occur when each is misconfigured?" },
              { num: "P4", text: "Explain the difference between CPU requests/limits and memory requests/limits, including throttling versus OOMKill behavior." },
              { num: "P5", text: "Compare Deployment rolling updates, Recreate, Blue-Green, and Canary strategies for stateless payment APIs." },
              { num: "P6", text: "How do ClusterIP, NodePort, LoadBalancer, and Ingress route traffic down to pod endpoints via kube-proxy or CNI?" },
              { num: "P7", text: "What challenges arise when federating or stretching Kubernetes networking, DNS, and observability across hybrid clouds?" },
              { num: "P8", text: "How do PodDisruptionBudgets, taints/tolerations, and topology spread constraints interact during node drains?" },
              { num: "P9", text: "What happens during graceful pod termination (preStop hook, SIGTERM, terminationGracePeriodSeconds, endpoint removal)?" },
              { num: "P10", text: "How do HorizontalPodAutoscaler and Cluster Autoscaler interact, and what causes autoscaling oscillation or lag?" },
            ],
          },
        ],
      },
      {
        id: "e2-docker",
        num: "3",
        title: "Additional Practice: Docker & Container Isolation",
        subtitle: "Namespaces, cgroups, image layers, and runtime security prompts",
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P11", text: "How do Linux namespaces and cgroups combine to isolate a container without running a guest kernel?" },
              { num: "P12", text: "Explain UnionFS/overlayfs image layers, copy-up overhead, and why multi-stage builds reduce attack surface." },
              { num: "P13", text: "Why does running an application as PID 1 inside a container affect signal handling and zombie reaping?" },
              { num: "P14", text: "What risks come from running containers as root, mounting docker.sock, or granting CAP_SYS_ADMIN?" },
              { num: "P15", text: "Compare container bridge networking, host networking, and macvlan in latency and port-conflict trade-offs." },
              { num: "P16", text: "What causes ImagePullBackOff versus CrashLoopBackOff versus CreateContainerConfigError?" },
              { num: "P17", text: "How would you shrink a 1.2 GB container image and eliminate cached secrets baked into intermediate layers?" },
              { num: "P18", text: "Compare OCI runtimes (runc, containerd, CRI-O) and describe what Docker adds above containerd." },
            ],
          },
        ],
      },
      {
        id: "e2-idp",
        num: "4",
        title: "Additional Practice: IDP, CI/CD & SDLC",
        subtitle: "Internal Developer Platforms, GitOps, artifacts, and safe release workflows",
        forceNewPage: true,
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P19", text: "What distinguishes an Internal Developer Platform (IDP) from a collection of shared CI/CD scripts?" },
              { num: "P20", text: "How would you model 'golden paths' in an IDP without blocking product teams who need legitimate exceptions?" },
              { num: "P21", text: "Compare push-based CI/CD deployments versus pull-based GitOps controllers on drift detection and blast radius." },
              { num: "P22", text: "What controls belong in an SDLC pipeline between pull request merge and production rollout for regulated payment services?" },
              { num: "P23", text: "How do immutable artifacts, SBOM generation, and image signing prevent supply-chain tampering?" },
              { num: "P24", text: "How would you structure Terraform/IaC state locking, drift detection, and module versioning across multiple teams?" },
              { num: "P25", text: "What rollback guarantees must exist when a database schema migration accompanies an application deployment?" },
              { num: "P26", text: "How do you measure developer productivity and platform adoption without creating perverse incentives?" },
            ],
          },
        ],
      },
      {
        id: "e2-db",
        num: "5",
        title: "Additional Practice: Database Systems & SQL",
        subtitle: "Transactions, replication, indexing, locks, and connection pooling",
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P27", text: "Compare Read Committed, Repeatable Read, and Serializable isolation levels under phantom reads and write skew." },
              { num: "P28", text: "How does MVCC work internally in PostgreSQL, and what operational issues follow if autovacuum falls behind?" },
              { num: "P29", text: "When does a composite B-tree index help a query, and when does the optimizer prefer a sequential scan instead?" },
              { num: "P30", text: "Compare synchronous versus asynchronous primary-replica replication on RPO, RTO, and write latency." },
              { num: "P31", text: "How do connection poolers (e.g., PgBouncer transaction vs. session mode) interact with prepared statements and locks?" },
              { num: "P32", text: "What are the failure modes of running ALTER TABLE DDL migrations on a 500M-row hot ledger table?" },
              { num: "P33", text: "Explain replication lag symptoms in read-after-write flows and trade-offs between sticky reads and primary routing." },
              { num: "P34", text: "What happens during write-ahead log (WAL) checkpointing spikes, and how do they manifest in p99 API latency?" },
              { num: "P35", text: "Compare vertical partitioning, range/hash sharding, and read replicas for scaling high-throughput payment ledgers." },
              { num: "P36", text: "Write a diagnostic plan for a query whose EXPLAIN ANALYZE shows a nested loop amplifying row estimates by 1000x." },
            ],
          },
        ],
      },
      {
        id: "e2-sd",
        num: "6",
        title: "Additional Practice: System Design (Payments)",
        subtitle: "High-availability, low-latency architecture questions (no solutions)",
        forceNewPage: true,
        badge: "SYSTEM DESIGN",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P37", text: "Design an active-active multi-region payment orchestration layer. What consistency, routing, and split-brain questions must be resolved?" },
              { num: "P38", text: "Design a distributed rate limiter protecting downstream bank APIs across 50 stateless gateway pods." },
              { num: "P39", text: "Design an idempotent webhook delivery service that guarantees at-least-once delivery across merchant timeouts." },
              { num: "P40", text: "Design a centralized configuration and feature-flag distribution system that cannot take down payment traffic if the control plane fails." },
              { num: "P41", text: "Design a multi-tenant Internal Developer Platform deployment workflow supporting both cloud and on-prem Kubernetes clusters." },
              { num: "P42", text: "How would you design zero-downtime key rotation and certificate renewal across thousands of microservices?" },
            ],
          },
        ],
      },
      {
        id: "e2-inc",
        num: "7",
        title: "Additional Practice: Production Incident Scenarios",
        subtitle: "Real-world outage triage prompts for experienced SRE loops",
        badge: "SCENARIOS",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P43", subLabel: "Incident", text: "At peak hour, checkout success drops from 99.4% to 88% two minutes after a routine config rollout, while CPU and RAM look flat. Walk through your first 10 minutes." },
              { num: "P44", subLabel: "Incident", text: "PostgreSQL active connections hit max_connections within 15 seconds while average query runtime only doubled. What feedback loop might be happening?" },
              { num: "P45", subLabel: "Incident", text: "A canary pod passed readiness checks and handled 1% traffic cleanly, yet 100% rollout causes cascading retries across upstream services. Why?" },
              { num: "P46", subLabel: "Incident", text: "After a primary DB failover to a replica, duplicate payment callbacks begin appearing for transactions committed seconds earlier. What do you check first?" },
              { num: "P47", subLabel: "Incident", text: "One availability zone experiences elevated packet loss between nodes and managed DB. How do you decide whether to drain the zone immediately?" },
              { num: "P48", subLabel: "Incident", text: "An automated rollback pipeline itself fails because the container registry is rate-limiting pulls. What contingency actions do you weigh?" },
            ],
          },
        ],
      },
      {
        id: "e2-code",
        num: "8",
        title: "Additional Practice: Coding Problem Specs",
        subtitle: "Infrastructure-flavored problem specs with sample I/O only — zero solutions",
        forceNewPage: true,
        badge: "CODING SPECS",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "P49. Idempotency Key Deduplication Ledger",
              tag: "PAYMENTS",
              statement:
                "You receive N payment retry events in non-decreasing timestamp order, each formatted as (timestamp, idemp_key, amount), plus an integer TTL T. An event is ACCEPTED if idemp_key has never been accepted earlier, OR if (timestamp - last_accepted_time[idemp_key]) > T. Otherwise it is REJECTED. Compute the total accepted event count and total accepted amount.",
              rules: [
                "Rejected events do NOT refresh last_accepted_time[idemp_key].",
                "Boundary check: timestamp - last_accepted_time == T is REJECTED; > T is ACCEPTED.",
              ],
              constraints: [
                "1 <= N <= 10^5",
                "0 <= timestamp <= 10^9",
                "0 <= T <= 10^9, 1 <= amount <= 10^6",
              ],
              samples: [
                {
                  label: "Sample 1",
                  input: "T=10, events=[(1,\"k1\",100),(5,\"k1\",100),(11,\"k2\",50),(12,\"k1\",100)]",
                  output: "count=3, total=250",
                },
                {
                  label: "Sample 2",
                  input: "T=5, events=[(2,\"a\",40),(7,\"a\",40),(8,\"a\",40)]",
                  output: "count=2, total=80",
                },
              ],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "P50. Minimum Database Connection Pool Size",
              tag: "INTERVALS",
              statement:
                "Given N query execution sessions represented as half-open intervals [start, end), determine the minimum number of database connections required so that no query ever has to wait for a connection.",
              rules: [
                "A connection released at time t is immediately available to a query starting at time t.",
                "Every interval satisfies start < end.",
              ],
              constraints: [
                "1 <= N <= 2 * 10^5",
                "0 <= start < end <= 10^9",
              ],
              samples: [
                {
                  label: "Sample 1",
                  input: "sessions=[[1,5],[2,6],[5,8],[7,9]]",
                  output: "2",
                },
                {
                  label: "Sample 2",
                  input: "sessions=[[1,4],[2,5],[3,6]]",
                  output: "3",
                },
              ],
            },
          },
        ],
      },
      {
        id: "e2-hr",
        num: "9",
        title: "Behavioral, Role-Alignment & Source Links",
        subtitle: "2 YOE ownership, incident leadership, and offer-stage questions",
        forceNewCol: true,
        badge: "WRAP-UP",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P51", subLabel: "Behavioral", text: "Walk through the highest-severity production incident you personally owned. What did you miss initially and what systemic safeguard changed afterwards?" },
              { num: "P52", subLabel: "Behavioral", text: "Describe a repetitive operational bottleneck you automated away. How did you validate that the automation could not cause a worse outage?" },
              { num: "P53", subLabel: "Behavioral", text: "How have you handled pushback from application developers when reliability standards slowed down their delivery timeline?" },
              { num: "P54", subLabel: "Ownership", text: "What parts of on-call rotation hygiene, runbook quality, or postmortem culture do you care most about when joining a new SRE team?" },
              { num: "P55", subLabel: "Role Fit", text: "How comfortable are you balancing deep Kubernetes/database reliability engineering with software coding and 5-day in-office collaboration?" },
              { num: "P56", subLabel: "Compensation", text: "How do you frame your role scope, competing benchmarks, and total compensation expectations constructively during final HR discussions?" },
            ],
          },
          {
            type: "subheading",
            text: "Original Source Links & Verification Status",
          },
          {
            type: "bullets",
            items: [
              "Reddit r/developersIndia (Indexed; direct access anti-bot gated): https://www.reddit.com/r/developersIndia/comments/1x94cbr/juspay_offered_15lpa_for_sre_role_for_2yoe_which/",
              "Glassdoor Topics Reference (Slug/index verified; direct HTTP 403): https://www.glassdoor.com/Interview/Topics-for-the-Interview-were-Linux-Database-Cloud-Operating-Systems-and-Networking-QTN_6810809.htm",
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // PDF 3: Juspay SRE Experience 3 – Campus Hiring Process (2025–26)
  // =========================================================================
  {
    filename: "Juspay_SRE_Experience_3.pdf",
    headerShort: "EXPERIENCE 3 (CAMPUS PROCESS 2025-26)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  JUSPAY SRE",
    title: "Juspay SRE Experience 3",
    subtitle: "Campus Hiring Process & Reported Timeline (2025-26)",
    reportTypeBadge: "REPORTED TIMELINE  |  NOT A VERIFIED FIRSTHAND EXPERIENCE",
    coverStats: [
      { value: "3-6w", label: "TYPICAL SPAN" },
      { value: "5", label: "PIPELINE STAGES" },
      { value: "0", label: "VERBATIM Qs" },
      { value: "48", label: "PRACTICE Qs" },
    ],
    noticeTitle: "IMPORTANT DISTINCTION: REPORTED TIMELINE ONLY",
    noticeText:
      "This document summarizes a REPORTED CAMPUS RECRUITMENT TIMELINE (2025-26) compiled from indexed Reddit r/Btechtards discussions (thread 1wdhmws + related campus tracking). It is NOT a verified firsthand interview transcript. Direct Reddit access was anti-bot gated. Section B contains distinct Additional Practice Questions. Strictly QUESTIONS ONLY — no answers, hints, or solutions.",
    footerLeft: "BEENEXT  |  Juspay SRE Experience 3 (Timeline)  |  Questions Only",
    tocEntries: [
      { id: "e3-overview", num: "01", label: "Reported Timeline & Funnel", meta: "Timeline", isActual: true },
      { id: "e3-actual", num: "A", label: "Round-Wise Process & Limitations", meta: "Disclosed", isActual: true },
      { id: "e3-obs", num: "02", label: "Practice: Monitoring & Observability", meta: "10 Qs" },
      { id: "e3-sre", num: "03", label: "Practice: SRE, SLIs, SLOs & Toil", meta: "10 Qs" },
      { id: "e3-fs", num: "04", label: "Practice: Linux Storage & Permissions", meta: "8 Qs" },
      { id: "e3-cloud", num: "05", label: "Practice: Cloud Fundamentals", meta: "10 Qs" },
      { id: "e3-mcq", num: "06", label: "Practice: Rapid-Fire MCQ Drills", meta: "8 Qs" },
      { id: "e3-code", num: "07", label: "Practice: Coding Problem Specs", meta: "2 Specs" },
    ],
    sections: [
      {
        id: "e3-overview",
        num: "1",
        title: "Reported Campus Recruitment Timeline & Funnel",
        subtitle: "NOT a verified firsthand interview experience — aggregated reported campus pattern",
        isActual: true,
        badge: "REPORTED TIMELINE",
        blocks: [
          {
            type: "diagram",
            spec: {
              kind: "timeline",
              title: "Illustrative On-Campus Recruitment Timeline (Reported ~3-6 Weeks)",
              tag: "TIMELINE",
              height: 92,
              caption: "Exact dates vary per college; some drives compress OA-to-Hackathon into single-day or weekend marathons.",
              phases: [
                { title: "Notice / OA", sub: "Week 1", accent: true },
                { title: "Part A Hack", sub: "Week 1-2" },
                { title: "Learnathon / 1:1", sub: "Week 2-4", accent: true },
                { title: "Part B / Tech", sub: "Week 3-5" },
                { title: "Final / HR", sub: "Week 4-6", accent: true },
              ],
            },
          },
          {
            type: "diagram",
            spec: {
              kind: "funnel",
              title: "Historical Campus Filtering Pattern (Reported r/Btechtards Tracking)",
              tag: "FUNNEL",
              height: 112,
              caption: "Approximate historical cohort numbers from indexed campus tracking — NOT guaranteed for every college drive.",
              stages: [
                { count: "~977 - 1,000 Students", label: "Initial Pool / OA", ratio: 1.0 },
                { count: "< 30 Students", label: "Learnathon / Part A", ratio: 0.42, accent: true },
                { count: "~10 - 12 Finalists", label: "Final Tech & HR", ratio: 0.28 },
              ],
            },
          },
        ],
      },
      {
        id: "e3-actual",
        num: "A",
        title: "Round-Wise Process & Verification Limitations",
        subtitle: "Reported campus stages from indexed threads — zero fabricated candidate details",
        isActual: true,
        badge: "DISCLOSURE",
        blocks: [
          {
            type: "table",
            headers: ["Stage", "Reported Structure (Campus Drives)", "Verified?"],
            widths: [24, 58, 18],
            rows: [
              ["1. OA / Level 1", "Heavy screening via timed core CS MCQs (OS, CN, DSA) and/or coding tasks.", "Indexed pattern"],
              ["2. Part A Hackathon", "Extended scenario/tree/graph implementation challenge under strict test cases.", "Indexed pattern"],
              ["3. Learnathon / 1:1", "Rapid learning sprint + 1:1 code walkthrough grilling complexity and logic.", "Indexed pattern"],
              ["4. Part B Concurrency", "Thread-safety, locks, and low-level system behavior extension.", "Indexed pattern"],
              ["5. Tech & Culture", "OS, networking, Linux/SRE fundamentals, ownership & culture fit.", "Indexed pattern"],
            ],
          },
          {
            type: "callout",
            accent: true,
            title: "WHAT WAS NOT VERIFIED IN THREAD 1wdhmws",
            text: "Reddit thread 1wdhmws is a locked/archived campus hiring help query (anti-bot gated on direct fetch). College name, exact 2025-26 campus dates, compensation figures, selection outcomes, and verbatim interviewer questions were NOT available in public search snippets and are intentionally NOT fabricated.",
          },
          {
            type: "table",
            headers: ["Focus Area", "Typical Campus Prep Priority"],
            widths: [36, 64],
            rows: [
              ["Graphs, Trees & Concurrency", "Core differentiator across OA & Hackathon rounds"],
              ["OS, Linux & Networking", "Primary screening domain for SRE technical rounds"],
              ["Observability & Cloud", "Strong supplemental signal in later SRE evaluations"],
              ["Rapid-Learning Mindset", "Central evaluation criterion during Learnathon sprints"],
            ],
          },
        ],
      },
      {
        id: "e3-obs",
        num: "2",
        title: "Additional Practice: Monitoring & Observability",
        subtitle: "Metrics, logs, distributed traces, alerting hygiene, and dashboards",
        forceNewPage: true,
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", text: "How do metrics, logs, and distributed traces complement one another when triaging a slow checkout request?" },
              { num: "P2", text: "Compare the Four Golden Signals (latency, traffic, errors, saturation) against the RED and USE monitoring methods." },
              { num: "P3", text: "Why is reporting average latency misleading compared to p50, p95, p99, and p99.9 percentiles?" },
              { num: "P4", text: "What causes high-cardinality explosions in time-series monitoring databases (e.g., Prometheus) and how do labels drive cost?" },
              { num: "P5", text: "Compare counters, gauges, histograms, and summaries — which metric types survive safe aggregation across pods?" },
              { num: "P6", text: "What is alert fatigue, and what separates an actionable paging alert from a ticket-worthy warning?" },
              { num: "P7", text: "Compare pull-based scraping versus push-based metrics ingestion for short-lived batch jobs and autoscaled pods." },
              { num: "P8", text: "How do trace context propagation headers connect synchronous HTTP calls and asynchronous message-queue consumers?" },
              { num: "P9", text: "What trade-offs exist between head-based trace sampling and tail-based trace sampling for error debugging?" },
              { num: "P10", text: "How would you monitor synthetic availability from outside your region versus real-user telemetry from inside the app?" },
            ],
          },
        ],
      },
      {
        id: "e3-sre",
        num: "3",
        title: "Additional Practice: SRE Fundamentals & Error Budgets",
        subtitle: "SLIs, SLOs, SLAs, toil reduction, capacity planning, and postmortems",
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P11", text: "Distinguish cleanly between an SLI, an SLO, and an SLA, giving one realistic example for a payment API." },
              { num: "P12", text: "What is an error budget, and what happens operationally when a service burns through 100% of its monthly budget early?" },
              { num: "P13", text: "Why does setting an internal SLO to 100% uptime generally hurt both product velocity and reliability?" },
              { num: "P14", text: "What defines operational 'toil' versus meaningful engineering work in SRE?" },
              { num: "P15", text: "Compare multi-window, multi-burn-rate SLO alerting against simple static threshold alerts." },
              { num: "P16", text: "What makes a postmortem genuinely blameless, and how do you distinguish root causes from contributing factors?" },
              { num: "P17", text: "Compare reactive scaling versus proactive capacity planning for predictable festival or salary-day traffic spikes." },
              { num: "P18", text: "What is graceful degradation, and how do load shedding and backpressure differ under sudden saturation?" },
              { num: "P19", text: "Compare MTTR, MTTD, and MTBF — which metrics can mislead teams when tracked alone?" },
              { num: "P20", text: "What belongs in a production readiness review (PRR) checklist before onboarding a new critical service?" },
            ],
          },
        ],
      },
      {
        id: "e3-fs",
        num: "4",
        title: "Additional Practice: Linux Storage & Permissions",
        subtitle: "Filesystems, inodes, disk I/O, UID/GID security, and systemd basics",
        forceNewPage: true,
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P21", text: "How can disk writes fail with 'No space left on device' even when df -h shows 40% free gigabytes?" },
              { num: "P22", text: "Explain POSIX read/write/execute bits on directories versus regular files, plus sticky bit, SUID, and SGID." },
              { num: "P23", text: "Compare IOPS, throughput, queue depth, and await time when diagnosing slow disk writes." },
              { num: "P24", text: "What is the role of journaling in ext4 or XFS filesystems after an abrupt power loss?" },
              { num: "P25", text: "How do mount options such as noexec, nosuid, ro, and tmpfs affect service security and performance?" },
              { num: "P26", text: "Compare soft limits and hard limits in ulimit / systemd unit files (especially nofile and nproc)." },
              { num: "P27", text: "How does systemd track service restarts, socket activation, cgroup memory accounting, and journald logs?" },
              { num: "P28", text: "Compare cron jobs versus systemd timers on missed runs, dependency ordering, and log visibility." },
            ],
          },
        ],
      },
      {
        id: "e3-cloud",
        num: "5",
        title: "Additional Practice: Cloud Computing Fundamentals",
        subtitle: "IAM, VPCs, subnets, load balancers, storage tiers, and high availability",
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P29", text: "Compare IaaS, PaaS, and SaaS in terms of shared responsibility for patching, backups, and OS hardening." },
              { num: "P30", text: "How do public subnets, private subnets, Internet Gateways, and NAT Gateways restrict inbound vs. outbound flows?" },
              { num: "P31", text: "Compare stateful Security Groups against stateless Network ACLs when troubleshooting blocked traffic." },
              { num: "P32", text: "Compare Layer 4 Network Load Balancers against Layer 7 Application Load Balancers on TLS termination and routing." },
              { num: "P33", text: "Why should cloud workloads prefer short-lived IAM roles/instance profiles over long-lived static access keys?" },
              { num: "P34", text: "Compare Availability Zones against Regions for latency, blast radius, failover cost, and data residency." },
              { num: "P35", text: "Compare block storage, object storage, and managed network file systems for databases, logs, and static assets." },
              { num: "P36", text: "How do lifecycle policies, replication rules, and versioning protect object-store backups from accidental deletion?" },
              { num: "P37", text: "What causes cold-start latency in serverless functions compared with warm container fleets?" },
              { num: "P38", text: "Compare VPC peering, Transit Gateways, and PrivateLink for connecting isolated microservices accounts." },
            ],
          },
        ],
      },
      {
        id: "e3-mcq",
        num: "6",
        title: "Additional Practice: Rapid-Fire MCQ Drill Prompts",
        subtitle: "Short conceptual prompts styled for fast campus assessment revision",
        forceNewPage: true,
        badge: "MCQ DRILL",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P39", text: "Given a /26 CIDR subnet mask, how many total IPv4 addresses and usable host addresses exist?" },
              { num: "P40", text: "Which HTTP status codes represent permanent redirect, rate limiting, gateway timeout, and bad gateway?" },
              { num: "P41", text: "Compare the time complexities of array lookup, balanced BST search, hash table average lookup, and heap pop." },
              { num: "P42", text: "In a virtual memory system with 4 KB pages and 32-bit addresses, how many virtual pages exist?" },
              { num: "P43", text: "Which SQL clause filters groups after aggregation, and in what order do FROM, WHERE, GROUP BY, HAVING, and ORDER BY logically execute?" },
              { num: "P44", text: "What distinguishes chmod 0750 from chmod 0644 when applied to an executable shell script directory?" },
              { num: "P45", text: "Which command inspects active TCP listening sockets and owning PIDs without relying on deprecated net-tools?" },
              { num: "P46", text: "Given a service SLO of 99.9% over 30 days, approximately how many minutes of total error budget exist?" },
            ],
          },
          {
            type: "subheading",
            text: "Original Source Links",
          },
          {
            type: "bullets",
            items: [
              "Reddit r/Btechtards (Indexed timeline query; gated on direct fetch): https://www.reddit.com/r/Btechtards/comments/1wdhmws/juspay_sre_role_hiring_help_on_campus/",
              "Glassdoor Topics Reference (Slug verified; HTTP 403): https://www.glassdoor.com/Interview/Topics-for-the-Interview-were-Linux-Database-Cloud-Operating-Systems-and-Networking-QTN_6810809.htm",
            ],
          },
        ],
      },
      {
        id: "e3-code",
        num: "7",
        title: "Additional Practice: Coding Problem Specs",
        subtitle: "Graph/SRE coding problem specs (complete I/O, zero hints or solutions)",
        forceNewCol: true,
        badge: "CODING SPECS",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "P47. Minimum-Latency Service Relay",
              tag: "GRAPH SPEC",
              statement:
                "Given N microservices indexed 0 to N-1, M directed network edges (u, v, latency_ms) with non-negative latency weights, a source service S, and a destination service D, compute the minimum cumulative latency required for a packet to travel from S to D.",
              rules: [
                "Return -1 if destination D cannot be reached from source S.",
                "Parallel edges between the same (u, v) pair may exist.",
              ],
              constraints: [
                "1 <= N <= 10^5, 0 <= M <= 2 * 10^5",
                "0 <= latency_ms <= 10^4",
              ],
              samples: [
                {
                  label: "Sample 1",
                  input: "N=4, links=[(0,1,4),(0,2,2),(2,1,1),(1,3,5),(2,3,8)], S=0, D=3",
                  output: "8",
                },
                {
                  label: "Sample 2",
                  input: "N=3, links=[(0,1,7)], S=0, D=2",
                  output: "-1",
                },
              ],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "P48. Error-Budget Burn Rate Windows",
              tag: "SLIDING SPEC",
              statement:
                "Given arrays errors[0..N-1] (failed requests per minute) and requests[0..N-1] (total requests per minute, each > 0), window length W, and percentage threshold R, count how many contiguous length-W windows have aggregate error percentage (100 * sum(errors) / sum(requests)) >= R.",
              rules: [
                "Compute aggregate ratio over totals inside the window, NOT the average of per-minute percentages.",
              ],
              constraints: [
                "1 <= W <= N <= 10^5",
                "0 <= errors[i] <= requests[i] <= 10^6, 0.0 <= R <= 100.0",
              ],
              samples: [
                {
                  label: "Sample 1",
                  input: "errors=[1,2,0,5], requests=[100,100,100,100], W=2, R=2.0",
                  output: "1",
                },
                {
                  label: "Sample 2",
                  input: "errors=[1,0,3], requests=[10,100,10], W=2, R=3.0",
                  output: "0",
                },
              ],
            },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // PDF 4: Juspay SRE Experience 4 – Hackathon and Interview Process (2026)
  // =========================================================================
  {
    filename: "Juspay_SRE_Experience_4.pdf",
    headerShort: "EXPERIENCE 4 (HACKATHON PROCESS 2026)",
    categoryLabel: "COMPANY PREPARATION SERIES  |  JUSPAY SRE",
    title: "Juspay SRE Experience 4",
    subtitle: "Hackathon & Interview Process (2026)",
    reportTypeBadge: "SECONDHAND ACCOUNT  |  NOT A VERIFIED FIRSTHAND EXPERIENCE",
    coverStats: [
      { value: "2-Part", label: "HACKATHON FLOW" },
      { value: "2026", label: "REPORTED CYCLE" },
      { value: "0", label: "VERBATIM Qs" },
      { value: "48", label: "PRACTICE Qs" },
    ],
    noticeTitle: "IMPORTANT DISTINCTION: SECONDHAND PROCESS ACCOUNT",
    noticeText:
      "This document presents a SECONDHAND ACCOUNT of Juspay's Hackathon + Interview process derived from indexed Reddit r/Btechtards (1wdhmws) and corroborated campus hackathon summaries — NOT a verified firsthand 2026 SRE transcript. Direct Reddit access was anti-bot gated. Section B contains distinct Additional Practice Questions. Strictly QUESTIONS ONLY — no answers, hints, or solutions.",
    footerLeft: "BEENEXT  |  Juspay SRE Experience 4 (Secondhand)  |  Questions Only",
    tocEntries: [
      { id: "e4-overview", num: "01", label: "Hackathon Flow & Process Context", meta: "Secondhand", isActual: true },
      { id: "e4-actual", num: "A", label: "Process Comparison & Disclosures", meta: "Verified", isActual: true },
      { id: "e4-conc", num: "02", label: "Practice: Concurrency & Locking", meta: "10 Qs" },
      { id: "e4-tree", num: "03", label: "Practice: Tree-Lock Follow-ups", meta: "8 Qs" },
      { id: "e4-dbg", num: "04", label: "Practice: Deep Debugging Scenarios", meta: "8 Qs" },
      { id: "e4-dr", num: "05", label: "Practice: Resilience, Chaos & DR", meta: "8 Qs" },
      { id: "e4-sec", num: "06", label: "Practice: Security & Compliance", meta: "6 Qs" },
      { id: "e4-code", num: "07", label: "Practice: Hackathon Coding Specs", meta: "2 Specs" },
      { id: "e4-cult", num: "08", label: "Practice: Culture & Source Links", meta: "6 Qs + Ref" },
    ],
    sections: [
      {
        id: "e4-overview",
        num: "1",
        title: "Hackathon & Interview Process Overview (2026)",
        subtitle: "SECONDHAND ACCOUNT — NOT a verified firsthand SRE interview transcript",
        isActual: true,
        badge: "SECONDHAND",
        blocks: [
          {
            type: "diagram",
            spec: {
              kind: "concurrency-flow",
              title: "Reported Two-Part Hackathon & Review Flow",
              tag: "PROCESS MAP",
              height: 102,
              caption: "Reflects widely reported Juspay campus hackathon pattern; exact 2026 SRE prompt text was not verified.",
            },
          },
          {
            type: "table",
            headers: ["Component", "Reported Format (Secondhand / Indexed)", "Evaluation Focus"],
            widths: [24, 42, 34],
            rows: [
              ["Hackathon Part A", "Complex N-ary tree / graph locking-style implementation (no external libs).", "Correctness, edge cases, clean logic"],
              ["1:1 Elimination", "Deep walkthrough of submitted Part A code and scaling constraints.", "Complexity analysis, ownership"],
              ["Hackathon Part B", "Extending single-threaded logic to safe concurrent / multi-threaded execution.", "Race conditions, locks, deadlocks"],
              ["Final Tech Panel", "Core CS (OS, networking, Linux internals, reliability) & project grilling.", "First-principles depth"],
              ["Cultural Fit", "Extreme ownership, speed of learning, collaboration & alignment.", "Mindset & role fit"],
            ],
          },
        ],
      },
      {
        id: "e4-actual",
        num: "A",
        title: "Process Notes, Caveats & Context Diagram",
        subtitle: "Explicitly distinguishing secondhand process descriptions from verbatim reports",
        isActual: true,
        badge: "DISCLOSURE",
        blocks: [
          {
            type: "callout",
            accent: true,
            title: "VERIFICATION & ATTRIBUTION CAVEAT",
            text: "Thread 1wdhmws was anti-bot gated on direct HTTP fetch, and search snippets characterize Juspay's general campus hackathon structure (Part A tree-locking style + Part B concurrency + technical/culture panels). Do NOT treat this as an official or verbatim 2026 SRE problem sheet. No candidate outcome, date, or verbatim interviewer quote was fabricated.",
          },
          {
            type: "diagram",
            spec: {
              kind: "nary-tree",
              title: "Generic N-ary Tree Hierarchy (Terminology Context for Section 3 & P41)",
              tag: "NO HINTS",
              height: 120,
              caption: "Illustrates ancestor/descendant terminology only — zero algorithms, locks, or solution ideas included.",
            },
          },
          {
            type: "table",
            headers: ["Attribute", "Status in Source"],
            widths: [40, 60],
            rows: [
              ["Account Type", "Secondhand summary of campus hackathon pipeline"],
              ["Exact Part A/B Prompt (2026 SRE)", "Not directly verified (pattern widely reported)"],
              ["Round Durations & Pass Cutoffs", "Not uniformly disclosed across sources"],
              ["Individual Selection Result", "Not applicable (process guide, not single transcript)"],
            ],
          },
        ],
      },
      {
        id: "e4-conc",
        num: "2",
        title: "Additional Practice: Concurrency & Locking",
        subtitle: "Threads, mutexes, race conditions, deadlocks, and memory ordering",
        forceNewPage: true,
        badge: "PRACTICE BANK",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P1", text: "Explain the difference between concurrency and parallelism on a single-core CPU versus a multi-core server." },
              { num: "P2", text: "Define a race condition and a critical section, giving a concrete example from concurrent counter or ledger updates." },
              { num: "P3", text: "Compare mutexes, spinlocks, read-write locks, and counting semaphores on CPU cost and wakeup latency." },
              { num: "P4", text: "List the four Coffman conditions required for deadlock, and explain livelock and starvation separately." },
              { num: "P5", text: "Compare optimistic locking versus pessimistic locking under low-contention and high-contention workloads." },
              { num: "P6", text: "What is coarse-grained locking versus fine-grained locking, and what new failure modes emerge when lock granularity shrinks?" },
              { num: "P7", text: "How do atomic CPU instructions (such as compare-and-swap) differ from OS-managed blocking mutexes?" },
              { num: "P8", text: "Why can non-volatile shared flags or compiler/CPU reordering break naive cross-thread signaling loops?" },
              { num: "P9", text: "What is the ABA problem in lock-free data structures, and why is it subtle under heavy reuse?" },
              { num: "P10", text: "How do reentrant (recursive) locks behave differently from non-reentrant locks if a function calls itself or a helper?" },
            ],
          },
        ],
      },
      {
        id: "e4-tree",
        num: "3",
        title: "Additional Practice: Tree-Lock Follow-up Questions",
        subtitle: "Pure interviewer-style follow-up questions (zero hints or approaches)",
        badge: "FOLLOW-UPS",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P11", text: "In a hierarchical locking API, what invariants must remain true after every successful and every failed operation?" },
              { num: "P12", text: "If two threads concurrently attempt to reserve an ancestor and its descendant at the exact same instant, what interleavings can violate consistency?" },
              { num: "P13", text: "How would you test a multi-threaded tree reservation implementation deterministically for subtle race bugs?" },
              { num: "P14", text: "What happens to throughput if 1,000 threads target disjoint leaf subtrees while 10 threads target the root?" },
              { num: "P15", text: "How do your failure semantics change if a thread dies or throws an exception mid-operation while holding state?" },
              { num: "P16", text: "If the tree grows dynamically with node insertions/deletions at runtime, what additional correctness questions appear?" },
              { num: "P17", text: "What memory-footprint versus query-latency trade-offs exist as branching factor m and depth h vary?" },
              { num: "P18", text: "How would your design assumptions change if nodes were distributed across multiple machines instead of one process?" },
            ],
          },
        ],
      },
      {
        id: "e4-dbg",
        num: "4",
        title: "Additional Practice: Deep Debugging Scenarios",
        subtitle: "Memory leaks, sockets, DNS flakiness, and scheduler bottlenecks",
        forceNewPage: true,
        badge: "DEBUGGING",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P19", subLabel: "Debug", text: "A Go/Java/Node service exhibits steady sawtooth-free RSS growth over 36 hours until OOMKilled. How do you distinguish a true memory leak from caching or GC tuning?" },
              { num: "P20", subLabel: "Debug", text: "Outgoing HTTPS calls suddenly fail with 'Cannot assign requested address' during a traffic burst. What socket-level state do you inspect?" },
              { num: "P21", subLabel: "Debug", text: "Two pods on the same node communicate at 0.2 ms, while cross-node calls stall randomly for exactly 5 seconds. What DNS or conntrack clues matter?" },
              { num: "P22", subLabel: "Debug", text: "A worker pool doubles its thread count to raise throughput, yet p95 latency triples. What measurements tell you why?" },
              { num: "P23", subLabel: "Debug", text: "A cron job runs fine manually from bash, fails silently inside cron, and prints nothing to syslog. Where do you check first?" },
              { num: "P24", subLabel: "Debug", text: "Applications report sporadic clock jumps causing JWT expiration errors across a fleet. What host/VM timekeeping components do you verify?" },
              { num: "P25", subLabel: "Debug", text: "A single microservice node drops TCP packets on ingress while bandwidth is only 15% of NIC capacity. What kernel buffers and queues do you examine?" },
              { num: "P26", subLabel: "Debug", text: "A background log-compression script slows down the primary database on the same server without saturating CPU cores. What contention sources do you inspect?" },
            ],
          },
        ],
      },
      {
        id: "e4-dr",
        num: "5",
        title: "Additional Practice: Resilience, Chaos & DR",
        subtitle: "Retries, circuit breakers, failover drills, backups, and RPO/RTO",
        badge: "RELIABILITY",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P27", text: "Define retry storms, exponential backoff, jitter, and retry budgets — why are naive retries dangerous during brownouts?" },
              { num: "P28", text: "Explain closed, open, and half-open states of a circuit breaker and how false trips can amplify outages." },
              { num: "P29", text: "What is bulkhead isolation, and how does it contain failures of one slow downstream bank partner?" },
              { num: "P30", text: "Differentiate RPO (Recovery Point Objective) and RTO (Recovery Time Objective) for a transactional payments database." },
              { num: "P31", text: "Compare backup-and-restore, pilot light, warm standby, and active-active disaster recovery tiers." },
              { num: "P32", text: "Why is a backup considered unverified until a restoration drill runs into an isolated environment?" },
              { num: "P33", text: "What prerequisites and abort conditions must exist before running a chaos experiment on live traffic?" },
              { num: "P34", text: "What is a thundering herd problem after a cache restart or regional outage recovery, and what failure modes follow?" },
            ],
          },
        ],
      },
      {
        id: "e4-sec",
        num: "6",
        title: "Additional Practice: Security, mTLS & Secrets",
        subtitle: "Payment-grade operational security questions (no solutions)",
        forceNewPage: true,
        badge: "SECURITY",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P35", text: "Compare standard server-side TLS with mutual TLS (mTLS) for service-to-service authentication inside clusters." },
              { num: "P36", text: "What operational risks arise from storing secrets in plain environment variables, Git repositories, or container images?" },
              { num: "P37", text: "Explain least-privilege RBAC and why wildcard service permissions complicate breach containment." },
              { num: "P38", text: "What security concerns apply to payment logs and distributed traces (PII, PAN/CVV masking, access auditing)?" },
              { num: "P39", text: "How do DDoS mitigation, WAF rules, rate limiting, and origin shielding divide responsibilities?" },
              { num: "P40", text: "What distinguishes authentication, authorization, and audit non-repudiation in privileged production access?" },
            ],
          },
        ],
      },
      {
        id: "e4-code",
        num: "7",
        title: "Additional Practice: Hackathon Coding Specs",
        subtitle: "Complete problem specs with verified samples — zero hints or solutions",
        badge: "CODING SPECS",
        blocks: [
          {
            type: "codingSpec",
            spec: {
              title: "P41. Hierarchical Node Access Reservation",
              tag: "TREE SPEC",
              statement:
                "Given a rooted tree of N nodes (0..N-1) specified by parent[] (parent[0] = -1) and Q sequential operations, return \"true\" or \"false\" for each operation.",
              rules: [
                "RESERVE(u, uid): succeeds iff u, every ancestor of u, and every descendant of u are currently unreserved. Reserves u by uid.",
                "RELEASE(u, uid): succeeds iff u is reserved by uid. Clears reservation on u.",
                "PROMOTE(u, uid): succeeds iff u is unreserved, has no reserved ancestor, has >= 1 reserved descendant, and ALL reserved descendants belong to uid. Releases all descendants and reserves u by uid.",
              ],
              constraints: [
                "1 <= N <= 5 * 10^4, 1 <= Q <= 5 * 10^4",
              ],
              samples: [
                {
                  label: "Sample 1",
                  input: "N=4, parent=[-1,0,0,1], ops=[RESERVE(3,7), RESERVE(1,7), PROMOTE(1,7), RESERVE(2,9), PROMOTE(0,7)]",
                  output: "[true, false, true, true, false]",
                },
              ],
            },
          },
          {
            type: "codingSpec",
            spec: {
              title: "P42. Worker Lease Concurrency Cap",
              tag: "LEASES",
              statement:
                "Given M worker job requests (job_id, start, duration) in non-decreasing start-time order and maximum concurrency C, accept a job iff strictly fewer than C previously accepted jobs are running at time start. Return the accepted job_ids in arrival order.",
              rules: [
                "An accepted job occupies the half-open window [start, start + duration).",
                "Rejected jobs occupy no worker slot.",
              ],
              constraints: [
                "1 <= M <= 10^5, 1 <= C <= M",
                "0 <= start <= 10^9, 1 <= duration <= 10^9",
              ],
              samples: [
                {
                  label: "Sample 1",
                  input: "C=2, jobs=[(1,0,5),(2,2,4),(3,3,2),(4,5,3)]",
                  output: "[1, 2, 4]",
                },
              ],
            },
          },
        ],
      },
      {
        id: "e4-cult",
        num: "8",
        title: "Culture, Follow-ups & Source Links",
        subtitle: "Engineering culture questions and transparent source attribution",
        forceNewPage: true,
        badge: "WRAP-UP",
        blocks: [
          {
            type: "questions",
            items: [
              { num: "P43", subLabel: "Culture", text: "What does first-principles debugging mean to you when documentation or dashboards are incomplete?" },
              { num: "P44", subLabel: "Culture", text: "Describe a multi-hour coding or hackathon session where you had to refactor your initial design mid-way. What triggered the change?" },
              { num: "P45", subLabel: "Follow-up", text: "When a solution passes visible sample cases but fails under stress concurrency, what systematic checklist do you follow?" },
              { num: "P46", subLabel: "Culture", text: "How do you maintain code clarity and edge-case discipline when solving an unfamiliar problem under tight deadlines?" },
              { num: "P47", subLabel: "Follow-up", text: "If an interviewer challenges a fundamental assumption in your design, how do you validate whether they found a flaw?" },
              { num: "P48", subLabel: "Culture", text: "What engineering habits from open-source or coursework make you a reliable teammate during high-stakes releases?" },
            ],
          },
          {
            type: "subheading",
            text: "Priority Topic Checklist (Secondhand Hackathon Track)",
          },
          {
            type: "bullets",
            accent: true,
            items: [
              "N-ary tree/graph implementation speed without relying on heavy external libraries.",
              "Concurrency theory: mutexes, RW locks, deadlocks, atomics, memory visibility, and race-condition testing.",
              "Deep Linux/networking/OS debugging scenarios plus resilience (retries, circuit breakers, DR) and mTLS/secrets.",
            ],
          },
          {
            type: "subheading",
            text: "Original Source Links & Verification Status",
          },
          {
            type: "bullets",
            items: [
              "Reddit r/Btechtards (Secondhand / gated on direct fetch): https://www.reddit.com/r/Btechtards/comments/1wdhmws/juspay_sre_role_hiring_help_on_campus/",
              "Glassdoor Topics Reference (Slug verified; HTTP 403): https://www.glassdoor.com/Interview/Topics-for-the-Interview-were-Linux-Database-Cloud-Operating-Systems-and-Networking-QTN_6810809.htm",
            ],
          },
        ],
      },
    ],
  },
];

async function main() {
  const rootDir = path.resolve(process.cwd(), "protected_notes");
  const juspayDir = path.resolve(rootDir, "juspay");
  fs.mkdirSync(juspayDir, { recursive: true });

  const summary = [];
  for (const cfg of PDF_CONFIGS) {
    const { bytes, pageCount, pageRefs } = await createJuspaySrePdf(cfg);
    fs.writeFileSync(path.resolve(rootDir, cfg.filename), bytes);
    fs.writeFileSync(path.resolve(juspayDir, cfg.filename), bytes);

    const actualQs = cfg.sections
      .filter((s) => s.isActual)
      .flatMap((s) => s.blocks || [])
      .filter((b) => b.type === "questions")
      .reduce((acc, b) => acc + b.items.length, 0);
    const practiceQs = cfg.sections
      .filter((s) => !s.isActual)
      .flatMap((s) => s.blocks || [])
      .reduce((acc, b) => {
        if (b.type === "questions") return acc + b.items.length;
        if (b.type === "codingSpec") return acc + 1;
        return acc;
      }, 0);

    summary.push({
      filename: cfg.filename,
      bytes: bytes.length,
      pages: pageCount,
      actualQs,
      practiceQs,
      tocRefs: pageRefs,
    });
    console.log(
      `[OK] ${cfg.filename} -> ${pageCount} pages, ${(bytes.length / 1024).toFixed(1)} KB, actual=${actualQs}, practice=${practiceQs}`
    );
  }

  // Integrity check: ensure ZERO duplicate practice question texts across all 4 PDFs
  const seen = new Map();
  let dupes = 0;
  for (const cfg of PDF_CONFIGS) {
    for (const s of cfg.sections) {
      if (s.isActual) continue;
      for (const b of s.blocks || []) {
        if (b.type === "questions") {
          for (const q of b.items) {
            const key = q.text.trim().toLowerCase();
            if (seen.has(key)) {
              console.error(`DUPLICATE PRACTICE Q: "${q.text}" in ${cfg.filename} & ${seen.get(key)}`);
              dupes++;
            } else {
              seen.set(key, cfg.filename);
            }
          }
        }
      }
    }
  }
  console.log(`Uniqueness check: ${seen.size} distinct text practice questions, ${dupes} duplicates.`);
  if (dupes > 0) process.exit(1);

  fs.writeFileSync("/tmp/juspay_gen_summary.json", JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error("Failed generating Juspay PDFs:", err);
  process.exit(1);
});
