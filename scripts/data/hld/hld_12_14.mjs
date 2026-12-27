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

export const HLD_12_TO_14 = [
  // =========================================================================
  // 12. MICROSERVICES ARCHITECTURE
  // =========================================================================
  {
    filename: "HLD_12_Microservices_Architecture.pdf",
    moduleTag: "MODULE 12",
    title: "Microservices Architecture",
    subtitle: "Comparing monoliths vs microservices, database-per-service, service discovery, inter-service calls, and distributed transactions.",
    keyOutcomes: [
      "Know when a modular monolith beats microservices",
      "Understand database-per-service isolation",
      "Learn client-side vs server-side service discovery",
      "Compare sync RPC vs async events & Saga transactions",
    ],
    tocItems: coverToc(),
    blocks: [
      { type: "banner", id: "intro", title: "1. Introduction & Prerequisite Concepts", subtitle: "Splitting one giant codebase into smaller autonomous services speeds up large teams—at a real cost." },
      { type: "text", text: "A **Monolith** packages all features (Auth, Cart, Orders, Payments) inside one deployable app and usually one shared database. **Microservices** split features into small, independent services deployed separately, each owning its own data and communicating over the network." },
      { type: "callout", title: "Real-Life Analogy: One Food Truck vs A Food Court", text: "A small team runs fastest inside **one kitchen (monolith)**—zero shouting across hallways. A huge mall uses a **food court (microservices)**: Pizza, Sushi, and Burgers scale and renovate independently, though customers coordinate trays across counters." },
      { type: "colBreak" },
      { type: "heading", text: "Key Microservices Terms", red: true },
      { type: "bullets", items: [
        "**Bounded Context:** Clean business domain owned by one service (e.g., Shipping).",
        "**Service Discovery:** Directory tracking live IP addresses of auto-scaled service instances.",
        "**Service Registry:** Live phonebook (e.g., Consul, etcd, Kubernetes DNS).",
        "**Saga Pattern:** Sequence of local transactions + compensating undo steps across services.",
        "**Distributed Monolith:** Worst of both worlds—many services that still break/deploy together!",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "fund", title: "2. Monolith vs Microservices Comparison", subtitle: "Start with a clean modular monolith; split into services only when team or scale boundaries demand it." },
      { type: "table", fullWidth: true, headers: ["Factor", "Monolith (Modular)", "Microservices"], colWidths: [1.15, 2.25, 2.25], rows: [
        ["Initial Speed", "Fastest to build, test, and refactor.", "Slow upfront setup (CI/CD, infra, tracing)."],
        ["Scaling", "Scale entire app together.", "Scale only the hottest service (e.g., Search)."],
        ["Deployments", "One artifact; bug can crash whole app.", "Independent deploys; isolated blast radius."],
        ["Data Integrity", "Easy single-DB ACID transactions.", "Hard! Eventual consistency / Saga needed."],
        ["Debugging", "Single stack trace in one log stream.", "Requires distributed tracing across hops."],
        ["Best For", "Startups, small teams, evolving domains.", "Large orgs, diverse scale/tech requirements."],
      ]},
      { type: "heading", id: "deep", text: "3. Service Discovery & Communication Modes", red: true },
      { type: "bullets", items: [
        "**Client-Side Discovery:** Service queries the registry (e.g., Eureka/Consul) and picks an IP itself using LB logic.",
        "**Server-Side Discovery:** Caller hits a stable DNS/VIP (e.g., Kubernetes Service); platform LB routes to healthy pods automatically.",
        "**Synchronous (REST/gRPC):** Simple request-reply; chains of 5 sync hops multiply latency & cascading failures.",
        "**Asynchronous (Kafka/Queue):** Loose coupling & resilience; best whenever caller does not need an instant answer.",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "arch", title: "4. Microservices Architecture: Database-per-Service & Discovery", subtitle: "Each service owns its schema and exposes only APIs or events—never direct DB sharing." },
      { type: "arch", caption: "Autonomous Services with Separate DBs, Registry & Event Bus", fullWidth: true, height: 170,
        zones: [{ x: 220, y: 70, w: 760, h: 830, label: "Service Mesh / Cluster" }],
        nodes: [
          { id: "gw", x: 15, y: 340, w: 145, h: 250, highlight: true, title: "API Gateway", sub: "Single entry" },
          { id: "reg", x: 255, y: 115, w: 165, h: 170, title: "Service Registry", sub: "Live IPs & DNS" },
          { id: "ord", x: 255, y: 380, w: 165, h: 200, highlight: true, title: "Order Service", sub: "Saga coordinator" },
          { id: "pay", x: 525, y: 140, w: 165, h: 185, title: "Payment Service", sub: "Charges & refunds" },
          { id: "inv", x: 525, y: 400, w: 165, h: 185, title: "Inventory Svc", sub: "Reserves stock" },
          { id: "q", x: 525, y: 660, w: 165, h: 170, kind: "queue", title: "Event Bus", sub: "OrderEvents" },
          { id: "db1", x: 785, y: 140, w: 140, h: 175, kind: "db", title: "Pay DB", sub: "Isolated" },
          { id: "db2", x: 785, y: 400, w: 140, h: 175, kind: "db", title: "Stock DB", sub: "Isolated" },
          { id: "db3", x: 785, y: 655, w: 140, h: 175, kind: "db", title: "Notify Svc", sub: "Async consumer" },
        ],
        edges: [
          { from: "gw", to: "ord", label: "HTTP" },
          { from: "ord", to: "reg", dashed: true, label: "lookup" },
          { from: "ord", to: "pay", elbow: "midX", label: "gRPC" },
          { from: "ord", to: "inv", label: "gRPC" },
          { from: "ord", to: "q", elbow: "midX", dashed: true, highlight: true, label: "event" },
          { from: "pay", to: "db1" },
          { from: "inv", to: "db2" },
          { from: "q", to: "db3", dashed: true },
        ],
      },
      { type: "callout", id: "trade", fullWidth: true, title: "Saga Pattern (Replacing Distributed 2-Phase Commit)", text: "Instead of locking 3 databases globally, run local transactions in sequence: **1. Reserve Stock** -> **2. Charge Card** -> **3. Confirm Order**. If step 2 fails, run a **compensating action**: **Release Stock**. Each step stays fast, local, and auditable." },

      { type: "pageBreak" },
      { type: "banner", id: "bp", title: "5. Mistakes, Best Practices & Interview Q&A", subtitle: "Avoid turning a tidy monolith into a slow, tangled distributed monolith." },
      { type: "bullets", items: [
        "**Mistake:** Letting two microservices read/write the exact same database table (schema changes break both teams!).",
        "**Mistake:** Splitting into 30 tiny nano-services for a 3-developer team.",
        "**Best Practice:** Enforce **timeouts, retries, and circuit breakers** on every synchronous service-to-service call.",
        "**Best Practice:** Pass a unique **correlation / trace ID** header across all hops so logs stay searchable end to end.",
      ]},
      { type: "qa", id: "qa", items: [
        { q: "Why should each microservice own its own database?", a: "Private storage enables independent schema changes, picks the best DB engine per job, and stops hidden table coupling across teams." },
        { q: "When is a modular monolith better than microservices?", a: "Early in a product's life when requirements shift weekly and teams are small. It preserves strong ACID transactions and simple debugging while keeping clean module boundaries for future extraction." },
        { q: "What is the Strangler Fig migration pattern?", a: "Gradually route one endpoint at a time from a legacy monolith to new microservices behind an API Gateway until the old monolith shrinks away safely." },
        { q: "Choreography vs Orchestration Saga?", a: "Choreography lets services react to each other's events (loose coupling). Orchestration uses a central coordinator dictating steps (easier to monitor complex workflows)." },
      ]},
      { type: "colBreak" },
      { type: "callout", id: "rev", title: "Quick Revision Summary", items: [
        "**Monolith First:** Simple ops & ACID; extract services when justified.",
        "**DB-per-Service:** Share via APIs/events, never direct DB tables.",
        "**Discovery:** Registry + health checks resolve dynamic container IPs.",
        "**Communication:** Async events for decoupling; gRPC/REST for instant reads.",
        "**Transactions:** Use **Saga** + compensating actions instead of slow global locks.",
      ]},
    ],
  },

  // =========================================================================
  // 13. RATE LIMITING
  // =========================================================================
  {
    filename: "HLD_13_Rate_Limiting.pdf",
    moduleTag: "MODULE 13",
    title: "Rate Limiting",
    subtitle: "Protecting APIs from abuse, DDoS bursts, and noisy neighbors using Token Bucket, Leaky Bucket, Fixed Window, and Sliding Window.",
    keyOutcomes: [
      "Understand why every public API needs rate limits (HTTP 429)",
      "Compare all 4 core rate-limiting algorithms clearly",
      "Deploy distributed rate limiting using Redis",
      "Handle race conditions & graceful fail-open vs fail-closed",
    ],
    tocItems: coverToc(),
    blocks: [
      { type: "banner", id: "intro", title: "1. Introduction & Prerequisite Concepts", subtitle: "A simple rule capping requests per user keeps one bad script from knocking down your entire service." },
      { type: "text", text: "A **Rate Limiter** counts requests arriving from a client (by `user_id`, `API key`, or `IP`) over a time window. Once a caller exceeds their allowed quota, extra requests are rejected immediately with **HTTP 429 Too Many Requests** before reaching expensive databases." },
      { type: "callout", title: "Real-Life Analogy: Amusement Park Turnstile", text: "A ride only boards 100 guests per hour so the queue stays safe. If a tour bus arrives with 500 guests at once, the turnstile blocks extras politely with a **'Come back in 10 minutes' ticket (`Retry-After`)** instead of breaking the ride." },
      { type: "colBreak" },
      { type: "heading", text: "Key Rate-Limiting Terms", red: true },
      { type: "bullets", items: [
        "**Quota:** Max allowed requests per time unit (e.g., 100 req/min).",
        "**Burst Traffic:** Sudden short spike of requests arriving together.",
        "**HTTP 429:** Standard status code signaling quota exceeded.",
        "**Headers:** `X-RateLimit-Remaining`, `X-RateLimit-Reset`, `Retry-After`.",
        "**Throttling:** Delaying or shedding excess requests gracefully.",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "fund", title: "2. The Four Core Rate-Limiting Algorithms", subtitle: "Every algorithm balances burst friendliness, boundary accuracy, and RAM cost differently." },
      { type: "table", fullWidth: true, headers: ["Algorithm", "How It Works Simply", "Allows Bursts?", "Memory", "Main Weakness"], colWidths: [1.15, 2.15, 0.85, 0.8, 1.5], rows: [
        ["Token Bucket", "Bucket holds max B tokens; refills R/sec. Each request consumes 1 token.", "Yes (up to B)", "Very low (2 nums)", "Must tune bucket size B & refill R carefully."],
        ["Leaky Bucket", "Requests queue in bucket; drip out at constant steady rate R/sec.", "No (smooths!)", "Queue size B", "Old queued requests stall under heavy bursts."],
        ["Fixed Window", "Count requests in fixed slice (e.g., minute 0 to 1); reset counter.", "2x edge spike!", "Tiny (1 counter)", "Boundary bug: 100 at 0:59 + 100 at 1:01 = 200 in 2s!"],
        ["Sliding Window Log", "Store exact timestamps of recent requests; count those inside [now-W, now].", "Strict accurate", "High (list of TS)", "Expensive RAM at millions of req/min."],
        ["Sliding Counter", "Weighted sum of previous + current fixed window counters.", "Balanced", "Tiny (2 nums)", "Slight approximation, great practical default!"],
      ]},
      { type: "heading", id: "deep", text: "3. Worked Token Bucket Trace (Capacity = 5, Refill = 1/sec)", red: true },
      { type: "calc", fullWidth: true, title: "Step-by-Step Example", steps: [
        "t = 0s:  Bucket full (5 tokens). Burst of 5 requests arrives -> ALL 5 ALLOWED (0 tokens left).",
        "t = 0s:  6th request arrives immediately -> REJECTED (HTTP 429, Retry-After: 1s).",
        "t = 2s:  Refilled +2 tokens (2 tokens in bucket). 2 requests arrive -> BOTH ALLOWED (0 left).",
        "t = 10s: Elapsed 8s -> refill capped at bucket capacity B = 5 (never grows past 5).",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "arch", title: "4. Distributed Rate Limiter Architecture (Redis)", subtitle: "In-memory counters per server fail when users bounce across 10 servers behind a load balancer." },
      { type: "arch", caption: "API Gateway Using Shared Atomic Redis Counters", fullWidth: true, height: 155,
        nodes: [
          { id: "cl", x: 15, y: 340, w: 120, h: 250, kind: "client", title: "Clients", sub: "API key / IP" },
          { id: "gw1", x: 225, y: 150, w: 160, h: 210, highlight: true, title: "Gateway #1", sub: "Rate Limit MW" },
          { id: "gw2", x: 225, y: 550, w: 160, h: 210, highlight: true, title: "Gateway #2", sub: "Rate Limit MW" },
          { id: "rd", x: 485, y: 320, w: 175, h: 290, kind: "cache", highlight: true, title: "Redis Cluster", sub: "Lua atomic script\nINCR + EXPIRE" },
          { id: "api", x: 765, y: 170, w: 175, h: 220, title: "Backend APIs", sub: "Protected!" },
          { id: "rj", x: 765, y: 540, w: 175, h: 200, title: "429 Reject", sub: "Retry-After header" },
        ],
        edges: [
          { from: "cl", to: "gw1", elbow: "midX" },
          { from: "cl", to: "gw2", elbow: "midX" },
          { from: "gw1", to: "rd", elbow: "midX", label: "check" },
          { from: "gw2", to: "rd", elbow: "midX", label: "check" },
          { from: "gw1", to: "api", label: "allow" },
          { from: "gw2", to: "rj", dashed: true, highlight: true, label: "limit hit" },
        ],
        note: "Always execute Read + Check + Decrement inside ONE atomic Redis Lua script so concurrent gateways never race past the quota.",
      },
      { type: "callout", id: "trade", fullWidth: true, title: "What If Redis Goes Down? Fail-Open vs Fail-Closed", text: "**Fail-Open** lets traffic through briefly if the limiter crashes (best for normal public APIs so users aren't locked out). **Fail-Closed** blocks requests (best for login brute-force, OTP SMS, or paid-credit endpoints where abuse costs money)." },

      { type: "pageBreak" },
      { type: "banner", id: "bp", title: "5. Mistakes, Best Practices & Interview Q&A", subtitle: "Think about shared Wi-Fi offices, race conditions, and clear client feedback." },
      { type: "bullets", items: [
        "**Mistake:** Rate-limiting only by IP address—blocks an entire university/office sharing one NAT IP!",
        "**Mistake:** Separate `GET` then `SET` in Redis without Lua/atomic ops (race condition lets bursts sneak through).",
        "**Best Practice:** Combine limits: **IP limit** for anonymous login endpoints, **User ID / API key limit** for authenticated traffic.",
        "**Best Practice:** Always send **`Retry-After`** header so well-behaved clients back off smoothly instead of retrying in a tight loop.",
      ]},
      { type: "qa", id: "qa", items: [
        { q: "Token Bucket vs Leaky Bucket—which handles natural user bursts better?", a: "Token Bucket allows short bursts up to bucket capacity while enforcing average rate. Leaky Bucket smooths output into a rigid constant drip—ideal for protecting fragile legacy backends." },
        { q: "What causes the Fixed Window boundary spike?", a: "Sending full quota right before window reset and again right after reset allows up to 2x quota inside seconds. Sliding Window Counter solves this cheaply." },
        { q: "Where should rate limiting run in architecture?", a: "As close to the edge as possible—CDN/WAF or API Gateway—so bad requests are dropped before spending backend CPU or DB connections." },
        { q: "Why use Lua scripts inside Redis?", a: "Redis runs a Lua script atomically on one thread without interleaving other commands, preventing concurrent check-then-increment race conditions." },
      ]},
      { type: "colBreak" },
      { type: "callout", id: "rev", title: "Quick Revision Summary", items: [
        "**Purpose:** Stop abuse, control cloud cost, keep APIs fair.",
        "**4 Algorithms:** Token Bucket (bursty), Leaky Bucket (smooth), Fixed Window (2x edge bug), Sliding Counter (balanced accurate).",
        "**Distributed Store:** Atomic Redis Lua scripts across gateways.",
        "**Response:** `HTTP 429` + `Retry-After` header.",
        "**Redis Failure:** Fail-open (UX) vs Fail-closed (security/billing).",
      ]},
    ],
  },

  // =========================================================================
  // 14. DISTRIBUTED STORAGE
  // =========================================================================
  {
    filename: "HLD_14_Distributed_Storage.pdf",
    moduleTag: "MODULE 14",
    title: "Distributed Storage",
    subtitle: "Comparing Object, Block, and File storage, chunking, replication vs erasure coding, and serving huge media reliably.",
    keyOutcomes: [
      "Pick Object vs Block vs File storage effortlessly",
      "Understand metadata vs blob separation",
      "Learn replication vs erasure coding durability",
      "Design multipart uploads & direct presigned transfers",
    ],
    tocItems: coverToc(),
    blocks: [
      { type: "banner", id: "intro", title: "1. Introduction & Prerequisite Concepts", subtitle: "Storing petabytes of videos, PDFs, VM disks, and backups requires very different storage designs." },
      { type: "text", text: "Not all storage behaves like a laptop folder. Modern clouds offer three core families—**Block Storage**, **File Storage**, and **Object Storage**—each optimized for a specific balance of latency, sharing, structure, and cost per gigabyte." },
      { type: "callout", title: "Real-Life Analogy: Desk Drawer, Filing Cabinet, Valet Warehouse", text: "**Block** = raw wooden cubes (fastest; your OS/DB formats them). **File** = office filing cabinet shared by many workers over folders. **Object** = valet warehouse: hand over a whole sealed box, get a unique tag (`bucket/key`), cheapest at massive scale." },
      { type: "colBreak" },
      { type: "heading", text: "Key Storage Terms", red: true },
      { type: "bullets", items: [
        "**Blob / Object:** File bytes + metadata (size, type, tags) + unique key.",
        "**Bucket:** Top-level logical container for objects.",
        "**Chunking:** Splitting a 2 GB file into small 4 MB pieces for parallel/resumable upload.",
        "**Durability:** Probability data is NOT permanently lost (e.g., 99.999999999% = 11 nines).",
        "**Presigned URL:** Short-lived upload/download ticket straight to storage.",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "fund", title: "2. Object vs Block vs File Storage", subtitle: "Pick the exact storage engine matching access pattern and cost." },
      { type: "table", fullWidth: true, headers: ["Dimension", "Object Storage (S3 / R2)", "Block Storage (EBS)", "File Storage (NFS / EFS)"], colWidths: [1.1, 1.85, 1.75, 1.75], rows: [
        ["How It Stores", "Flat namespace: Bucket + Key -> immutable blob.", "Fixed-size raw disk blocks attached to 1 VM.", "Hierarchical folders & files (`a/b/c.txt`)."],
        ["Access Interface", "HTTP REST APIs (`PUT`/`GET`).", "OS disk mount (like a virtual SSD).", "POSIX file system mounted by servers."],
        ["Latency", "Higher (tens of ms, HTTP).", "Ultra-low (sub-ms, attached VM).", "Low-Medium (network FS overhead)."],
        ["Scalability", "Virtually unlimited (exabytes).", "Limited per volume size.", "Scales well; metadata lock bottlenecks."],
        ["Partial Edit?", "No—overwrite object / new version.", "Yes! Overwrite single 4 KB block.", "Yes—random file writes."],
        ["Best For", "Images, videos, PDFs, backups, data lakes.", "SQL/NoSQL databases, OS boot disks.", "Shared config folders, legacy apps."],
      ]},
      { type: "heading", id: "deep", text: "3. Durability: Replication vs Erasure Coding", red: true },
      { type: "table", fullWidth: true, headers: ["Technique", "How It Protects Data", "Storage Overhead", "Typical Use"], colWidths: [1.25, 2.35, 1.15, 1.35], rows: [
        ["3x Replication", "Stores 3 full identical copies on different racks/zones.", "300% (3x raw)", "Hot databases, active writes."],
        ["Erasure Coding", "Splits data into `k` data + `m` parity chunks (e.g., 10+4); rebuilds if any 4 die.", "~140% (1.4x raw!)", "Massive cold/object storage."],
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "arch", title: "4. Scalable Direct Upload Architecture (Presigned URLs)", subtitle: "Never stream gigabytes of user videos through your app server RAM and CPU." },
      { type: "sequence", caption: "Multipart Direct Upload Flow (App Server Handles Metadata Only)", fullWidth: true, actors: ["Client App", "API Server", "Metadata DB", "Object Storage"], messages: [
        { from: 0, to: 1, label: "POST /uploads/init (filename, size, hash)" },
        { from: 1, to: 2, label: "Insert PENDING upload record" },
        { from: 1, to: 0, label: "Return short-lived Presigned PUT URLs", ret: true, highlight: true },
        { from: 0, to: 3, label: "Direct chunked PUT (4 MB parts in parallel)", highlight: true },
        { from: 3, to: 0, label: "200 OK + ETag per part", ret: true },
        { from: 0, to: 1, label: "POST /uploads/complete (part ETags)" },
        { from: 1, to: 2, label: "Verify & mark READY (store object key)" },
      ]},
      { type: "callout", id: "trade", fullWidth: true, title: "Bonus: Deduplication via Content Hashing", text: "Compute a cryptographic hash (e.g., SHA-256) of each chunk. If two users upload the exact same PDF or video chunk, **store the bytes only once** and point both users' metadata rows at the same immutable chunk ID—saving huge storage and bandwidth!" },

      { type: "pageBreak" },
      { type: "banner", id: "bp", title: "5. Mistakes, Best Practices & Interview Q&A", subtitle: "Keep databases for small searchable metadata and object stores for heavy file bytes." },
      { type: "bullets", items: [
        "**Mistake:** Saving 50 MB PDFs/videos inside PostgreSQL rows—bloats backups, kills RAM cache, spikes cost.",
        "**Mistake:** Making user upload buckets publicly readable instead of gating with auth / presigned URLs.",
        "**Best Practice:** Use **lifecycle rules** to move old rarely-read backups automatically into cheaper archive tiers.",
        "**Best Practice:** Enable **multipart resumable uploads** so a brief mobile Wi-Fi drop only retries one 4 MB chunk, not the whole video.",
      ]},
      { type: "qa", id: "qa", items: [
        { q: "Why can't you run PostgreSQL directly on S3 object storage?", a: "Databases overwrite tiny random pages thousands of times per second with sub-millisecond latency. Object stores are immutable HTTP blobs—databases need Block Storage." },
        { q: "How does Erasure Coding save money vs 3x replication?", a: "3x replication needs 300 TB to store 100 TB. A 10+4 erasure code stores 100 TB in just 140 TB while still surviving 4 simultaneous disk losses." },
        { q: "Why separate metadata from file bytes?", a: "Searching filenames, permissions, and timestamps belongs in a fast indexed DB; immutable megabyte blobs belong in cheap scalable object storage." },
        { q: "What is the biggest risk with presigned URLs?", a: "Anyone holding the URL can use it until it expires—so enforce short TTLs, exact content-type/size limits, and never expose permanent links." },
      ]},
      { type: "colBreak" },
      { type: "callout", id: "rev", title: "Quick Revision Summary", items: [
        "**Object (S3/R2):** Cheapest, unlimited HTTP blobs (media, PDFs, backups).",
        "**Block (EBS):** Lowest latency raw disk (databases, VMs).",
        "**File (NFS/EFS):** Shared folder trees across multiple servers.",
        "**Durability:** 3x replication (fast/hot) vs Erasure Coding (cheap/massive).",
        "**Uploads:** Chunk + resume + Presigned URLs + keep only metadata in DB.",
      ]},
    ],
  },
];
