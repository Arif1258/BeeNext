const coverToc = () => [
  { title: "Intro, Analogy & Prerequisites", sectionId: "intro" },
  { title: "Fundamentals & Core Mechanics", sectionId: "fund" },
  { title: "Deep Dive: Subtopics", sectionId: "deep" },
  { title: "Architecture & Flow Diagram", sectionId: "arch" },
  { title: "Examples & Trade-offs", sectionId: "trade" },
  { title: "Mistakes & Best Practices", sectionId: "bp" },
  { title: "Interview Questions & Answers", sectionId: "qa" },
  { title: "Quick Revision Summary", sectionId: "rev" },
];

export const HLD_15_TO_18 = [
  // =========================================================================
  // 15. RELIABILITY AND FAULT TOLERANCE
  // =========================================================================
  {
    filename: "HLD_15_Reliability_and_Fault_Tolerance.pdf",
    moduleTag: "MODULE 15",
    title: "Reliability and Fault Tolerance",
    subtitle: "Designing systems that survive crashes gracefully using redundancy, failover, timeouts, exponential backoff retries, bulkheads, and circuit breakers.",
    keyOutcomes: [
      "Understand high-availability nines (99.9% vs 99.99%)",
      "Compare Active-Active vs Active-Passive failover",
      "Use timeouts, jittered retries & circuit breakers safely",
      "Prevent cascading failures using bulkheads & graceful degradation",
    ],
    tocItems: coverToc(),
    blocks: [
      { type: "banner", id: "intro", title: "1. Introduction & Prerequisite Concepts", subtitle: "In large systems, hardware failures are guaranteed—great architecture keeps users unaffected." },
      { type: "text", text: "**Fault Tolerance** means a system keeps working correctly even when one server, disk, or zone fails. **Reliability** measures how consistently a system performs its intended function without losing data or returning wrong results." },
      { type: "callout", title: "Real-Life Analogy: Airplane Engines & Home Breakers", text: "A jet carries **redundant engines** so losing one doesn't end the flight. Your home uses a **circuit breaker** that trips immediately when one appliance shorts out, stopping the fire from blacking out the whole neighborhood (**cascading failure**)." },
      { type: "colBreak" },
      { type: "heading", text: "Key Reliability Terms", red: true },
      { type: "bullets", items: [
        "**Redundancy:** Keeping extra standby or active copies of critical parts.",
        "**Failover:** Automatically switching traffic from a dead node to a healthy backup.",
        "**MTBF / MTTR:** Mean Time Between Failures vs Mean Time To Recover.",
        "**RPO:** Max acceptable age of lost data on disaster (e.g., 5 min).",
        "**RTO:** Max acceptable downtime to bring the service back (e.g., 10 min).",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "fund", title: "2. Availability Nines & Failover Modes", subtitle: "Each extra 'nine' cuts allowed downtime by 10x—and multiplies cloud cost." },
      { type: "table", fullWidth: true, headers: ["Availability", "Downtime / Year", "Downtime / Month", "Typical Architecture"], colWidths: [1.1, 1.3, 1.3, 2.3], rows: [
        ["99% (Two 9s)", "~3.65 days", "~7.3 hours", "Single VM with manual backups."],
        ["99.9% (Three 9s)", "~8.76 hours", "~43.8 min", "Redundant servers + DB replica failover."],
        ["99.99% (Four 9s)", "~52.6 min", "~4.4 min", "Multi-AZ active-active + automated recovery."],
        ["99.999% (Five 9s)", "~5.26 min", "~26 sec", "Multi-region active-active + zero-downtime ops."],
      ]},
      { type: "heading", id: "deep", text: "3. Core Resilience Patterns", red: true },
      { type: "table", fullWidth: true, headers: ["Pattern", "How It Protects the System", "Key Rule / Tuning"], colWidths: [1.25, 2.45, 2.0], rows: [
        ["Timeouts", "Stops callers waiting forever on a frozen dependency.", "Always set connect + read timeouts shorter than client budget."],
        ["Retry + Backoff + Jitter", "Retries temporary glitches with growing random delays.", "Cap attempts (2 to 3); retry ONLY idempotent ops!"],
        ["Circuit Breaker", "Stops calling a dead service temporarily so it can recover.", "3 states: CLOSED -> OPEN -> HALF-OPEN probe."],
        ["Bulkhead", "Isolates thread/connection pools per downstream dependency.", "Slow Recommendations never starve Checkout threads."],
        ["Graceful Degradation", "Drops non-critical features instead of crashing whole page.", "Show cached/popular items if Search is down."],
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "arch", title: "4. Circuit Breaker Flow & Multi-AZ Failover", subtitle: "Fail fast when a dependency is down, then test recovery carefully." },
      { type: "flow", caption: "Circuit Breaker State Machine Protecting Upstream Services", fullWidth: true, boxHeight: 38, nodes: [
        { title: "CLOSED", sub: "Normal calls pass\nCounts failures" },
        { title: "OPEN", sub: "Fails fast immediately\nReturns fallback", arrowLabel: "err > 50%", highlight: true },
        { title: "HALF-OPEN", sub: "Sends 1 to 3 test\nprobe calls", arrowLabel: "after 30s" },
        { title: "CLOSED / OPEN", sub: "OK -> Close\nFail -> Re-open", arrowLabel: "probe" },
      ], note: "While OPEN, callers avoid wasting threads waiting on timeouts AND give the failing downstream service breathing room to recover." },
      { type: "table", id: "trade", fullWidth: true, headers: ["Failover Strategy", "How It Runs", "Pros", "Trade-off"], colWidths: [1.3, 2.1, 1.3, 1.5], rows: [
        ["Active-Passive", "Standby sits idle (warm/cold) until primary dies.", "Simple data sync; cheaper warm backup.", "Brief failover pause; standby wasted normally."],
        ["Active-Active", "All nodes/zones serve live traffic simultaneously.", "Zero-waste capacity; instant traffic shift.", "Must handle conflict/replication carefully."],
      ]},
      { type: "calc", fullWidth: true, title: "Parallel vs Serial Availability Math", steps: [
        "Serial dependency (A AND B must both work):   99.9% x 99.9% = 99.80%  (availability DROPS!)",
        "Parallel redundant (A OR B keeps serving):    1 - (0.001 x 0.001) = 99.9999%  (availability SOARS!)",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "bp", title: "5. Mistakes, Best Practices & Interview Q&A", subtitle: "Retries without backoff turn a tiny blip into a self-inflicted DDoS storm." },
      { type: "bullets", items: [
        "**Mistake:** Blindly retrying at **every** microservice hop (3 hops x 3 retries = **27x** load amplification!).",
        "**Mistake:** Never testing backups—untested restore scripts often fail during real disasters.",
        "**Best Practice:** Add **random jitter** to exponential backoff (`base * 2^attempt + random`) so clients don't retry in synchronized waves.",
        "**Best Practice:** Use **chaos testing** (killing a non-prod node on purpose) to prove failover actually works.",
      ]},
      { type: "qa", id: "qa", items: [
        { q: "Why is jitter essential on exponential backoff retries?", a: "If 10,000 clients fail at the same second and wait exactly 1s, 2s, 4s, they slam the recovering server together in giant waves. Random jitter spreads retries smoothly." },
        { q: "What is the Bulkhead pattern named after?", a: "Ship hull compartments: if one section floods, sealed walls keep the water contained so the whole ship does not sink. In apps, isolate thread/connection pools per service." },
        { q: "How does RPO differ from RTO?", a: "RPO measures acceptable **data loss** (time since last backup/sync); RTO measures acceptable **downtime** (time to restore service)." },
        { q: "Why is 99.99% availability much harder than 99.9%?", a: "Only 52 minutes of downtime are allowed across an entire year—manual restarts are too slow, so failover, deploys, and rollbacks must be automated." },
      ]},
      { type: "colBreak" },
      { type: "callout", id: "rev", title: "Quick Revision Summary", items: [
        "**Eliminate SPOFs:** Redundant zones + active-active/passive failover.",
        "**Serial vs Parallel:** Chains multiply risk; redundancy squares uptime.",
        "**Fail Fast:** Short timeouts + Circuit Breaker (Closed/Open/Half-Open).",
        "**Retry Safely:** Exponential backoff + jitter + idempotency + cap.",
        "**Contain Blasts:** Bulkheads + graceful fallback degradation.",
      ]},
    ],
  },

  // =========================================================================
  // 16. SECURITY IN SYSTEM DESIGN
  // =========================================================================
  {
    filename: "HLD_16_Security_in_System_Design.pdf",
    moduleTag: "MODULE 16",
    title: "Security in System Design",
    subtitle: "Protecting users and data using authentication (JWT/OAuth/sessions), RBAC authorization, hashing, encryption, and defenses against common attacks.",
    keyOutcomes: [
      "Clearly separate Authentication (Who?) vs Authorization (What?)",
      "Compare Stateful Sessions vs JWT tokens + OAuth 2.0 flow",
      "Understand Hashing vs Encryption (at rest & in transit)",
      "Defend against SQLi, XSS, CSRF, SSRF & brute-force attacks",
    ],
    tocItems: coverToc(),
    blocks: [
      { type: "banner", id: "intro", title: "1. Introduction & Prerequisite Concepts", subtitle: "Security is not a feature bolted on at the end—it belongs inside every layer (Defense in Depth)." },
      { type: "text", text: "Every public system handles untrusted input over hostile networks. **Authentication (AuthN)** proves *who* the user is (login). **Authorization (AuthZ)** decides *what* that user is allowed to touch (e.g., Normal user cannot delete another user's account or access Admin panels)." },
      { type: "callout", title: "Real-Life Analogy: Airport Security", text: "Showing your **passport** at check-in is **Authentication** (proves identity). Your **boarding pass** granting access to Lounge B vs Economy Gate 4 is **Authorization** (proves permissions). **Layered checks** (bag scan + ID + gate) model **Defense in Depth**." },
      { type: "colBreak" },
      { type: "heading", text: "Core Security Terms", red: true },
      { type: "bullets", items: [
        "**Least Privilege:** Every user/service gets the minimum permissions needed.",
        "**Hashing (One-Way):** Scrambles passwords irreversibly (`bcrypt`, `Argon2`).",
        "**Encryption (Two-Way):** Locks data with a key so authorized readers can unlock it (`AES-256`, `TLS`).",
        "**Salt:** Random bytes mixed into each password before hashing to defeat lookup tables.",
        "**Secret:** API key, DB password, or signing key—never hard-coded in Git!",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "fund", title: "2. Sessions vs JWTs & Authorization Models", subtitle: "Server-side revocable state vs signed stateless tokens—know when each wins." },
      { type: "table", fullWidth: true, headers: ["Aspect", "Server-Side Session Cookie", "JWT (JSON Web Token)"], colWidths: [1.1, 2.2, 2.3], rows: [
        ["Where State Lives", "Stored in Redis/DB; browser holds random ID cookie.", "Signed payload travels inside token itself."],
        ["Instant Logout/Revoke", "Trivial—delete session row in Redis.", "Hard! Valid until expiry unless paired with short TTL + blocklist."],
        ["Horizontal Scale", "Requires shared Redis store.", "Zero DB lookup to verify signature."],
        ["Best For", "Web apps, high-security banking, instant revoke.", "Short-lived API access tokens (15m) + refresh tokens."],
      ]},
      { type: "heading", id: "deep", text: "3. Authorization: RBAC vs ABAC & OAuth 2.0", red: true },
      { type: "bullets", items: [
        "**RBAC (Role-Based):** Permissions attach to roles (`USER`, `PLUS`, `ADMIN`). Simple and standard for most products.",
        "**ABAC (Attribute-Based):** Fine-grained rules using context (`user.id == doc.ownerId`, `region == 'IN'`).",
        "**OAuth 2.0 / OpenID Connect:** Lets users sign in via Google/GitHub safely—your server receives an authorization code, swaps it server-to-server for a verified identity token, and never sees their Google password.",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "arch", title: "4. Defense-in-Depth Layers & OAuth 2.0 Login Flow", subtitle: "Encrypt in transit (TLS), encrypt at rest (AES-256), validate every input, authorize on the backend." },
      { type: "sequence", caption: "OAuth 2.0 Authorization Code Flow (Backend Never Sees User's Password)", fullWidth: true, actors: ["Browser", "Your Backend", "OAuth Provider"], messages: [
        { from: 0, to: 1, label: "Click 'Continue with Google'" },
        { from: 1, to: 0, label: "302 Redirect (+ CSRF state token)", ret: true },
        { from: 0, to: 2, label: "User logs in & approves consent" },
        { from: 2, to: 0, label: "Redirect callback with one-time code", ret: true },
        { from: 0, to: 1, label: "GET /callback?code=...&state=..." },
        { from: 1, to: 2, label: "Verify state + swap code + client_secret for tokens", highlight: true },
        { from: 2, to: 1, label: "Verified ID token (email, sub)", ret: true },
        { from: 1, to: 0, label: "Set HttpOnly + Secure + SameSite session cookie", ret: true, highlight: true },
      ]},
      { type: "heading", id: "trade", text: "5. Top Web Vulnerabilities & Exact Defenses", red: true },
      { type: "table", fullWidth: true, headers: ["Attack", "How It Works", "Primary Defense"], colWidths: [1.15, 2.25, 2.4], rows: [
        ["SQL Injection", "Attacker injects SQL inside text input (`' OR 1=1 --`).", "Always use parameterized / prepared statements (ORMs)."],
        ["XSS (Script Inject)", "Malicious JS runs inside victim's browser.", "Escape output, sanitize HTML, strict CSP, `HttpOnly` cookies."],
        ["CSRF", "Evil site tricks victim's browser into sending cookies.", "`SameSite=Lax/Strict` cookies + CSRF token / `state` check."],
        ["IDOR (Broken AuthZ)", "Changing `/orders/101` to `/orders/102` reads others' data.", "ALWAYS verify ownership & role on backend DB query!"],
        ["Brute Force / DDoS", "Bots guess passwords or flood endpoints.", "Rate limiting, WAF, strong hashing (`Argon2`/`bcrypt`)."],
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "bp", title: "6. Mistakes, Best Practices & Interview Q&A", subtitle: "Never trust the client—every button hidden in the UI can still be called via curl." },
      { type: "bullets", items: [
        "**Mistake:** Storing passwords in plaintext or fast hashes (`MD5` / `SHA-256` without salt)—crackable in seconds!",
        "**Mistake:** Putting sensitive JWTs inside `localStorage` where XSS scripts can steal them (use `HttpOnly` cookies).",
        "**Mistake:** Committing `.env` secrets or cloud keys into Git repositories.",
        "**Best Practice:** Encrypt **in transit** (TLS 1.3) AND **at rest** (AES-256 DB/R2 disks + KMS key rotation).",
        "**Best Practice:** Re-check account status (deleted, blocked, expired plan) on protected endpoints.",
      ]},
      { type: "qa", id: "qa", items: [
        { q: "Why use bcrypt/Argon2 instead of SHA-256 for passwords?", a: "SHA-256 is designed to be super fast, letting attackers test billions of guesses per second. `bcrypt` and `Argon2` are intentionally slow and memory-hard with unique salts." },
        { q: "Hashing vs Encryption—when do you use each?", a: "Use hashing when you never need the original value back (passwords, integrity checksums). Use encryption when you must decrypt it later (messages, PII, files)." },
        { q: "Why set HttpOnly and Secure flags on cookies?", a: "`HttpOnly` hides the cookie from JavaScript (stops XSS theft). `Secure` ensures browsers only send it over encrypted HTTPS." },
        { q: "What is an IDOR vulnerability?", a: "Insecure Direct Object Reference—forgetting to check on the backend whether the logged-in user actually owns the requested resource ID." },
      ]},
      { type: "colBreak" },
      { type: "callout", id: "rev", title: "Quick Revision Summary", items: [
        "**AuthN vs AuthZ:** Who you are vs what you may access (always enforce backend!).",
        "**Passwords:** Slow salted hash (`Argon2` / `bcrypt`), never plaintext/MD5.",
        "**Transport & Rest:** HTTPS/TLS 1.3 + AES-256 + Secrets Manager.",
        "**Sessions vs JWT:** Redis sessions revoke instantly; JWTs scale statelessly (short TTL).",
        "**Top Defenses:** Prepared SQL, output escaping, `SameSite`+`HttpOnly`, rate limits, least privilege.",
      ]},
    ],
  },

  // =========================================================================
  // 17. MONITORING AND OBSERVABILITY
  // =========================================================================
  {
    filename: "HLD_17_Monitoring_and_Observability.pdf",
    moduleTag: "MODULE 17",
    title: "Monitoring and Observability",
    subtitle: "Seeing inside production systems using the three pillars—structured logging, metrics (RED/USE), distributed tracing, and actionable alerting.",
    keyOutcomes: [
      "Differentiate Monitoring (known bugs) vs Observability (why?)",
      "Use Logs, Metrics, and Traces together cleanly",
      "Track Golden Signals: Latency, Traffic, Errors, Saturation",
      "Design SLIs, SLOs, SLAs & alert without noisy fatigue",
    ],
    tocItems: coverToc(),
    blocks: [
      { type: "banner", id: "intro", title: "1. Introduction & Prerequisite Concepts", subtitle: "You cannot fix a slow or broken production system if you are flying blind." },
      { type: "text", text: "**Monitoring** watches predefined dashboards and tells you **when** something is wrong (e.g., *error rate crossed 5%*). **Observability** lets you ask *new* questions to discover **why** it broke inside complex services using rich telemetry." },
      { type: "callout", title: "Real-Life Analogy: Car Dashboard vs Mechanic Scanner", text: "The **check-engine light (alert)** and **speedometer (metric)** monitor your car. When something feels strange, a mechanic reads the **event history (logs)** and traces **exact sensor timings (distributed tracing)** to pinpoint the faulty part." },
      { type: "colBreak" },
      { type: "heading", text: "SLI, SLO, and SLA (Plain English)", red: true },
      { type: "bullets", items: [
        "**SLI (Indicator):** The actual measured metric (e.g., *99.94% of requests returned < 300 ms*).",
        "**SLO (Objective):** Internal target team aims to hit (e.g., *99.9% uptime per month*).",
        "**SLA (Agreement):** Legal promise to customers with refunds/penalties if missed.",
        "**Error Budget:** Allowed failure room (`100% - SLO`). When budget drops low, pause risky features and fix stability!",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "fund", title: "2. The Three Pillars of Observability", subtitle: "Each pillar answers a different question—real incidents usually combine all three." },
      { type: "table", fullWidth: true, headers: ["Pillar", "What It Records", "Best Question It Answers", "Cost / Volume", "Examples"], colWidths: [1.0, 1.8, 1.7, 0.9, 1.2], rows: [
        ["Metrics", "Compact numeric time-series (counters, gauges, histograms).", "Is the system healthy right now? Trends?", "Cheapest (tiny ints)", "Prometheus, Grafana, CloudWatch"],
        ["Logs", "Timestamped structured JSON event messages.", "What exact error & user context happened?", "High storage cost", "ELK Stack, Loki, Datadog"],
        ["Traces", "Connected timeline of spans across services.", "Which single hop made checkout take 4s?", "Sampled (1% to 10%)", "OpenTelemetry, Jaeger, Tempo"],
      ]},
      { type: "heading", id: "deep", text: "3. Four Golden Signals to Always Track", red: true },
      { type: "table", fullWidth: true, headers: ["Signal", "What to Measure", "Why It Matters"], colWidths: [1.1, 2.2, 2.5], rows: [
        ["Latency", "p50, p95, p99 duration (separate OK vs errors!).", "Catches slow DB queries before timeouts strike."],
        ["Traffic", "Requests/sec, active sockets, queue msgs/sec.", "Spots sudden spikes, attacks, or drops to zero."],
        ["Errors", "HTTP 5xx rate, failed jobs, timeouts.", "Immediate proof users are hitting broken paths."],
        ["Saturation", "CPU %, RAM %, disk full %, DB pool %, queue lag.", "Warns *before* you hit 100% collapse."],
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "arch", title: "4. Observability Pipeline & Distributed Tracing", subtitle: "One `trace_id` propagated across every service ties logs and spans into a single story." },
      { type: "arch", caption: "OpenTelemetry Collection Pipeline (Metrics, Logs & Traces)", fullWidth: true, height: 155,
        nodes: [
          { id: "s1", x: 15, y: 150, w: 145, h: 190, title: "API Gateway", sub: "Adds trace_id" },
          { id: "s2", x: 15, y: 400, w: 145, h: 190, title: "Order Service", sub: "Span B + logs" },
          { id: "s3", x: 15, y: 650, w: 145, h: 190, title: "Payment Svc", sub: "Span C + logs" },
          { id: "col", x: 265, y: 310, w: 185, h: 310, highlight: true, title: "OTel Collector", sub: "Batches, filters &\nsamples telemetry" },
          { id: "prom", x: 545, y: 120, w: 165, h: 190, kind: "db", title: "Metrics DB", sub: "Time-series" },
          { id: "log", x: 545, y: 380, w: 165, h: 190, kind: "store", title: "Log Store", sub: "Indexed JSON" },
          { id: "trc", x: 545, y: 640, w: 165, h: 190, kind: "db", title: "Trace Store", sub: "Span waterfall" },
          { id: "graf", x: 790, y: 190, w: 160, h: 210, highlight: true, title: "Dashboards", sub: "Grafana UI" },
          { id: "alrt", x: 790, y: 520, w: 160, h: 210, highlight: true, title: "Alert Manager", sub: "Pager / Slack" },
        ],
        edges: [
          { from: "s1", to: "col", elbow: "midX", dashed: true },
          { from: "s2", to: "col", dashed: true },
          { from: "s3", to: "col", elbow: "midX", dashed: true },
          { from: "col", to: "prom", elbow: "midX" },
          { from: "col", to: "log" },
          { from: "col", to: "trc", elbow: "midX" },
          { from: "prom", to: "graf", elbow: "midX" },
          { from: "prom", to: "alrt", elbow: "midX", highlight: true },
        ],
        note: "Rule: Alert on user-facing SYMPTOMS (high 5xx / p99 spike), not harmless noise (1 container CPU at 82% for 10 seconds).",
      },
      { type: "callout", id: "trade", fullWidth: true, title: "Structured Logging & High-Cardinality Trap", text: "Emit JSON logs like `{ level, traceId, service, route, durationMs, err }` — **never** log passwords, OTPs, tokens, or credit cards! Also never put unbounded IDs (`userId`, `requestId`) inside **metric labels**, or your time-series DB explodes in memory." },

      { type: "pageBreak" },
      { type: "banner", id: "bp", title: "5. Mistakes, Best Practices & Interview Q&A", subtitle: "Every alert waking an engineer at night must be urgent, accurate, and actionable." },
      { type: "bullets", items: [
        "**Mistake (Alert Fatigue):** Paging engineers for 50 noisy warnings daily—real outages get ignored!",
        "**Mistake:** Plain-text unstructured logs (`'user failed'`) without `traceId` or request metadata.",
        "**Best Practice:** Sample traces smartly (**tail-based sampling** keeps 100% of error/slow traces and 1% of normal fast ones!).",
        "**Best Practice:** Attach a concise **Runbook link/checklist** to every critical alert so on-call engineers act immediately.",
      ]},
      { type: "qa", id: "qa", items: [
        { q: "Why shouldn't you put user_id as a Prometheus metric label?", a: "Each unique label combination creates a separate time-series. Millions of user IDs blow up RAM (**high cardinality**). Put `user_id` in structured logs or traces instead." },
        { q: "How does distributed tracing find slow bottlenecks?", a: "Every incoming request gets a `trace_id`; each downstream call creates a timed `span`. Viewing the waterfall instantly shows which single service spent 3.8s out of 4.0s." },
        { q: "Difference between Monitoring and Observability?", a: "Monitoring alerts on known failure thresholds you predicted; observability equips you to investigate unexpected unknown problems from telemetry." },
        { q: "What is an Error Budget?", a: "If your SLO is 99.9% uptime, you allow 0.1% downtime (~43 min/month). Teams ship faster while budget remains and prioritize reliability work when depleted." },
      ]},
      { type: "colBreak" },
      { type: "callout", id: "rev", title: "Quick Revision Summary", items: [
        "**3 Pillars:** Metrics (trends), Logs (exact events), Traces (cross-service timing).",
        "**4 Golden Signals:** Latency (p95/p99), Traffic, Errors, Saturation.",
        "**SLI / SLO / SLA:** Measured value / Internal goal / Customer contract.",
        "**Trace Propagation:** Pass `trace_id` everywhere + structured JSON logs (no PII!).",
        "**Smart Alerts:** Page on user impact, avoid fatigue, avoid high-cardinality metric labels.",
      ]},
    ],
  },

  // =========================================================================
  // 18. SYSTEM DESIGN ESTIMATION
  // =========================================================================
  {
    filename: "HLD_18_System_Design_Estimation.pdf",
    moduleTag: "MODULE 18",
    title: "System Design Estimation",
    subtitle: "Simple back-of-the-envelope capacity planning: traffic (QPS/peak), storage growth, memory cache sizing, and network bandwidth.",
    keyOutcomes: [
      "Memorize key powers of 2, bytes, and seconds-in-a-day shortcuts",
      "Estimate average vs peak QPS quickly and accurately",
      "Calculate 5-year storage, RAM cache (80% from 20% rule) & bandwidth",
      "Practice with two complete verified worked examples",
    ],
    tocItems: coverToc(),
    blocks: [
      { type: "banner", id: "intro", title: "1. Introduction & Cheat Sheet Numbers", subtitle: "Estimation is NOT about exact digits—it is about picking the right order of magnitude (1 GB vs 100 TB)." },
      { type: "text", text: "In system design interviews, a 2-minute rough calculation reveals whether one database can handle your app or whether you need sharding, Redis caching, or a global CDN. **Round aggressively** so mental math stays fast and error-free!" },
      { type: "table", headers: ["Unit / Constant", "Quick Approximation"], colWidths: [1.4, 1.8], rows: [
        ["Seconds in 1 day", "86,400 sec (~100,000 = 10^5 for quick math)"],
        ["Seconds in 1 month", "~2.6 million sec (30 days)"],
        ["1 KB / MB / GB / TB", "10^3 / 10^6 / 10^9 / 10^12 bytes"],
        ["1 char (ASCII / UTF-8)", "1 byte (2 to 4 for emoji/non-Latin)"],
        ["UUID / 64-bit ID", "16 bytes binary (36 chars string) / 8 bytes"],
      ]},
      { type: "colBreak" },
      { type: "heading", id: "fund", text: "2. Handy Latency Numbers (Why Design Matters)", red: true },
      { type: "table", headers: ["Operation", "Approximate Latency"], colWidths: [1.7, 1.2], rows: [
        ["RAM read (L1/Main)", "~100 nanoseconds"],
        ["Redis over local LAN", "~0.5 to 1 ms"],
        ["SSD random read (4 KB)", "~0.1 to 0.2 ms"],
        ["HDD disk seek", "~10 ms (100x slower than SSD)"],
        ["Same-DC network round trip", "~0.5 ms"],
        ["Cross-continent round trip", "~100 to 150 ms"],
      ]},
      { type: "callout", title: "The 80% / 20% Cache Rule", text: "Roughly **20% of hot items** typically drive **80% of daily reads**. Sizing RAM cache for 20% of **one day's active data** is a clean, standard starting estimate." },

      { type: "pageBreak" },
      { type: "banner", id: "deep", title: "3. Core Formulas: Traffic, Storage, Cache & Bandwidth", subtitle: "Four repeatable formulas solve 95% of interview sizing questions." },
      { type: "calc", fullWidth: true, title: "Standard Back-of-the-Envelope Formulas", steps: [
        "1. Average QPS   = (DAU x actions_per_user_per_day) / 86,400       [Quick: divide by 100,000 (~10^5)]",
        "2. Peak QPS      = Average QPS x Peak_Factor                       [Usually 2x to 5x average]",
        "3. Storage (5 yr)= Writes_per_day x Avg_record_size x 365 x 5      [Multiply by replication factor if asked!]",
        "4. Bandwidth     = QPS x Avg_payload_bytes                         [Convert Bytes/s -> MB/s (10^6) or Mbps (x8)]",
        "5. Cache RAM     = Read_items_per_day x 0.20 x Avg_record_size     [Hot 20% working set rule]",
      ]},
      { type: "heading", id: "arch", text: "4. Worked Example A: URL Shortener Sizing", red: true },
      { type: "calc", fullWidth: false, title: "Assumptions: 100M new URLs/mo | 100:1 Read:Write | 500 B/row", steps: [
        "Writes/sec avg = 100,000,000 / 2,592,000   ~= 38.6 writes/sec (~40)",
        "Reads/sec avg  = 40 x 100                  ~= 4,000 reads/sec",
        "Peak Reads/sec = 4,000 x 3                 ~= 12,000 reads/sec",
        "5-yr raw data  = 100M x 60 mo x 500 B      = 3.0 TB",
        "Daily reads    = 4,000 x 86,400            ~= 346M reads/day",
        "Cache RAM (20% of 100M active URLs/day)    = 100M x 0.20 x 500 B = 10 GB RAM",
      ]},
      { type: "colBreak" },
      { type: "heading", text: "5. Worked Example B: Photo Sharing Media Sizing", red: true },
      { type: "calc", fullWidth: false, title: "Assumptions: 50M DAU | 2 photos/user/day | 2 MB/photo", steps: [
        "Photos/day     = 50M x 2                   = 100M photos/day",
        "Write QPS avg  = 100,000,000 / 86,400      ~= 1,157 uploads/sec",
        "Peak Upload    = 1,157 x 3                 ~= 3,472 uploads/sec",
        "Ingress BW avg = 1,157 x 2 MB              ~= 2.31 GB/sec (~18.5 Gbps)",
        "Storage/day    = 100M x 2 MB               = 200 TB/day",
        "Storage/year   = 200 TB x 365              = 73 PB/year (needs Object Store!)",
        "Metadata/yr    = 36.5B rows x 500 B        = 18.25 TB/year (sharded DB)",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "trade", title: "6. From Numbers to Architecture Decisions", subtitle: "Numbers are only useful when they tell you WHICH component to pick." },
      { type: "table", fullWidth: true, headers: ["Estimated Number", "What It Tells You to Build"], colWidths: [1.9, 3.8], rows: [
        ["< 1,000 QPS, < 500 GB", "1 strong SQL DB + 1 Read Replica handles it easily—skip sharding!"],
        ["10,000+ Read QPS", "Add Redis cache (cache-aside) + multiple read replicas."],
        ["10,000+ Write QPS or > 5 TB hot DB", "Consider horizontal sharding or wide-column NoSQL + async queue buffering."],
        ["Tens of GB/sec media egress", "Mandatory CDN + Object Storage + adaptive compression/thumbnails."],
        ["1 to 50 GB hot working set", "Fits cleanly in 1 to 2 Redis nodes with replication."],
      ]},
      { type: "heading", id: "bp", text: "7. Mistakes, Best Practices & Interview Q&A", red: true },
      { type: "bullets", items: [
        "**Mistake:** Spending 15 minutes doing exact long division—state your rounding (`86,400 -> 100,000`) aloud and move on!",
        "**Mistake:** Confusing **Bytes (B)** and **bits (b)** (`1 Byte = 8 bits`; `100 MB/s = 800 Mbps`).",
        "**Mistake:** Forgetting **write bursts / peak factor** (average looks safe while 9 PM traffic melts servers).",
      ]},
      { type: "qa", id: "qa", items: [
        { q: "Why divide by 86,400 (or ~100,000) for QPS?", a: "There are 24 x 60 x 60 = 86,400 seconds in a day. Rounding to 100,000 keeps mental math instant while slightly under-stating average (always multiply by peak factor anyway!)." },
        { q: "How do you estimate storage for an image/video platform?", a: "Separate tiny **DB metadata** (~500 bytes/row) from giant **Object Storage blobs** (MBs/GBs each)—plus multiply by transcoded resolutions/thumbnails!" },
        { q: "Should you count deleted/expired items in 5-year storage?", a: "Usually estimate worst-case retention first, then note TTL expiry or archive tiers as a cost-saving optimization." },
      ]},
      { type: "colBreak" },
      { type: "callout", id: "rev", title: "Quick Revision Summary", items: [
        "**Time:** 1 day = 86,400 s (~10^5); 1 month ~= 2.6M s; 1 yr = 365 days.",
        "**QPS:** `(DAU x actions) / 86,400`, then `x 2 to 5` for peak.",
        "**Data:** Separate DB metadata (bytes) from media blobs (MB/GB).",
        "**Cache:** 20% hot working set rule -> RAM sizing.",
        "**Drive Decisions:** Numbers justify caching, sharding, queues & CDN.",
      ]},
    ],
  },
];
