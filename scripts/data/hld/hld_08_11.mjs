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

export const HLD_08_TO_11 = [
  // =========================================================================
  // 08. DISTRIBUTED SYSTEMS
  // =========================================================================
  {
    filename: "HLD_08_Distributed_Systems.pdf",
    moduleTag: "MODULE 08",
    title: "Distributed Systems",
    subtitle: "Understand CAP theorem, consistency models, availability trade-offs, quorums, leader election, and consensus in plain English.",
    keyOutcomes: [
      "Master CAP theorem without common textbook myths",
      "Compare strong, causal, read-your-writes & eventual consistency",
      "Understand Quorum math (W + R > N) clearly",
      "Learn consensus basics (Raft/Paxos) & split-brain protection",
    ],
    tocItems: coverToc(),
    blocks: [
      { type: "banner", id: "intro", title: "1. Introduction & Prerequisite Concepts", subtitle: "Once data lives on multiple computers, network delays and partial failures become normal daily events." },
      { type: "text", text: "A **distributed system** is a group of independent computers communicating over a network that appears to users as one single app. The catch? Cables break, servers pause, and clocks drift—so two healthy machines can temporarily stop hearing each other (**network partition**)." },
      { type: "callout", title: "Real-Life Analogy: Two Notebooks in Separate Branches", text: "If the phone line between Shop A and Shop B breaks (**Partition**), and a customer buys the last jacket at Shop A, Shop B faces a choice: **stop selling jackets** until phones return (**Consistency**), or **keep selling** and reconcile oversells later (**Availability**)." },
      { type: "colBreak" },
      { type: "heading", text: "Terms Every Beginner Needs", red: true },
      { type: "bullets", items: [
        "**Consistency (C):** Every read returns the most recent completed write (or an error).",
        "**Availability (A):** Every request to a working node gets a non-error answer (even if slightly stale).",
        "**Partition Tolerance (P):** System keeps operating when messages drop between nodes.",
        "**Consensus:** Getting multiple nodes to safely agree on one single value or leader.",
        "**Split-Brain:** Two isolated groups both think they are the active leader!",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "fund", title: "2. CAP Theorem & Consistency Models", subtitle: "Because real networks always drop packets (P), your real choice is CP vs AP during failures." },
      { type: "table", fullWidth: true, headers: ["Choice", "Behavior During Network Split", "Examples", "Real-World Fit"], colWidths: [0.9, 2.2, 1.4, 1.5], rows: [
        ["CP (Consistent)", "Rejects writes on minority side to avoid conflicting data.", "PostgreSQL sync, ZooKeeper, etcd, HBase.", "Bank ledgers, seat locks, inventory counts."],
        ["AP (Available)", "Both sides accept reads/writes; sync & merge later.", "Cassandra, DynamoDB (eventual), DNS.", "Shopping carts, likes, feeds, telemetry."],
        ["CA (Myth in WAN)", "Only possible on a single machine with no network splits.", "Single-node RDBMS.", "Not realistic for multi-server clouds."],
      ]},
      { type: "heading", id: "deep", text: "3. Spectrum of Consistency Models", red: true },
      { type: "table", fullWidth: true, headers: ["Model", "What the User Sees", "Latency / Cost"], colWidths: [1.3, 2.8, 1.5], rows: [
        ["Strong (Linearizable)", "Reads always reflect the latest committed write globally.", "Highest latency (sync/quorum)."],
        ["Read-Your-Writes", "A user immediately sees *their own* updates; others may lag briefly.", "Low cost (pin user briefly to primary)."],
        ["Causal", "Related cause-and-effect events appear in order (comment after post).", "Moderate (vector/logical clocks)."],
        ["Eventual", "If writes stop, all replicas converge to the same state eventually.", "Lowest latency, highest uptime."],
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "arch", title: "4. Quorum Reads/Writes & Consensus (Raft Overview)", subtitle: "Simple majority math lets distributed nodes agree even if some machines crash." },
      { type: "arch", caption: "Network Partition: CP Rejects Minority vs AP Continues Serving", fullWidth: true, height: 155,
        zones: [
          { x: 20, y: 70, w: 450, h: 830, label: "Majority Side (2 of 3 Nodes)" },
          { x: 540, y: 70, w: 440, h: 830, label: "Isolated Minority (1 of 3)", highlight: true },
        ],
        nodes: [
          { id: "n1", x: 55, y: 240, w: 155, h: 420, kind: "db", highlight: true, title: "Leader N1", sub: "Has quorum (2 of 3)\nCommits writes" },
          { id: "n2", x: 280, y: 240, w: 155, h: 420, kind: "db", title: "Follower N2", sub: "Synced with N1" },
          { id: "n3", x: 645, y: 240, w: 225, h: 420, kind: "db", highlight: true, title: "Isolated Node N3", sub: "CP: Rejects writes\nAP: Accepts (sync later)" },
        ],
        edges: [
          { from: "n1", to: "n2", both: true, label: "heartbeat OK" },
          { from: "n2", to: "n3", dashed: true, highlight: true, label: "X LINK CUT X" },
        ],
        note: "An odd cluster size (3, 5, 7) ensures only one side can ever hold a strict majority (quorum = floor(N/2) + 1).",
      },
      { type: "calc", fullWidth: true, title: "Quorum Formula (Sloppy / Dynamo-Style Strong Overlap)", steps: [
        "N = total replicas   |   W = replicas that must confirm a WRITE   |   R = replicas queried on a READ",
        "If  W + R > N  then the read set and write set MUST overlap by at least 1 latest copy!",
        "Example (N = 3):  W = 2, R = 2  ->  2 + 2 = 4 > 3  (Strong overlap + survives 1 dead node!)",
        "Fast read tuning: W = 3, R = 1 (slow writes, instant reads)  |  Fast write: W = 1, R = 3 (instant writes).",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "trade", title: "5. Consensus, Mistakes, Best Practices & Interview Q&A", subtitle: "How Raft/Paxos elect a single leader safely and prevent split-brain." },
      { type: "text", text: "**Consensus (Raft / Paxos):** Nodes replicate an ordered **log** of writes. If followers miss heartbeats from the leader, they start a randomized election timeout; the first node receiving votes from a **majority** becomes the new leader with a higher **term number**, forcing stale leaders to step down." },
      { type: "bullets", id: "bp", items: [
        "**Mistake:** Running an **even** number of consensus nodes (e.g., 4) — a 2 vs 2 split deadlocks both sides!",
        "**Mistake:** Saying 'I choose CA' for a cloud database (networks *will* partition; you must plan CP vs AP).",
        "**Best Practice:** Use **PACELC** thinking too: *during Partition choose A vs C; Else (normal times) choose Latency vs Consistency*.",
        "**Best Practice:** Never rely on local wall clocks for event order across servers—use **logical clocks / sequence numbers**.",
      ]},
      { type: "qa", id: "qa", items: [
        { q: "Why does CAP force a choice only during a partition?", a: "When the network is healthy, replicas sync normally so a system can stay both consistent and available. Trade-offs surface the moment nodes lose contact." },
        { q: "How does N=5 compare to N=3 in Raft consensus?", a: "N=3 tolerates 1 node failure; N=5 tolerates 2 node failures (higher fault tolerance) at slightly slower write quorum replication." },
        { q: "What is eventual consistency in simple terms?", a: "If you stop writing, every copy of the data will eventually match—like a WhatsApp message or social post count updating globally moments later." },
        { q: "How do fencing tokens stop split-brain writes?", a: "Every leader gets an increasing epoch number; storage rejects writes from an older epoch even if a paused old leader wakes up." },
      ]},
      { type: "colBreak" },
      { type: "callout", id: "rev", title: "Quick Revision Summary", items: [
        "**CAP:** Real choice on split is **CP** (correctness) vs **AP** (uptime).",
        "**Consistency Spectrum:** Strong -> Read-Your-Writes -> Causal -> Eventual.",
        "**Quorum:** `W + R > N` guarantees read/write overlap.",
        "**Consensus (Raft):** Odd node count (3 or 5), majority votes, log replication.",
        "**Fencing / Terms:** Prevent stale leaders causing split-brain corruption.",
      ]},
    ],
  },

  // =========================================================================
  // 09. MESSAGE QUEUES
  // =========================================================================
  {
    filename: "HLD_09_Message_Queues.pdf",
    moduleTag: "MODULE 09",
    title: "Message Queues & Streaming",
    subtitle: "Decoupling services using asynchronous processing, point-to-point queues, pub-sub topics, RabbitMQ, and Apache Kafka.",
    keyOutcomes: [
      "Understand sync vs async communication and backpressure",
      "Compare Point-to-Point Queue vs Publish-Subscribe (Pub-Sub)",
      "Differentiate RabbitMQ (broker queue) vs Kafka (distributed log)",
      "Handle retries, Dead Letter Queues (DLQ) & duplicate messages",
    ],
    tocItems: coverToc(),
    blocks: [
      { type: "banner", id: "intro", title: "1. Introduction & Prerequisite Concepts", subtitle: "Don't make the user wait for slow background work like sending emails or resizing videos." },
      { type: "text", text: "A **message queue** is a durable buffer sitting between services. The **producer** drops a job message into the queue and immediately responds to the user. Background **consumers** pick jobs up at their own safe pace—even if traffic spikes 10x or a worker restarts." },
      { type: "callout", title: "Real-Life Analogy: Coffee Shop Order Counter", text: "The cashier doesn't brew your latte before taking the next customer's order. They stick an **order ticket on the rack (queue)** and move on. **Baristas (workers)** grab tickets sequentially—if 50 people rush in, the rack smooths the spike instead of crashing the register." },
      { type: "colBreak" },
      { type: "heading", text: "Key Messaging Terms", red: true },
      { type: "bullets", items: [
        "**Producer (Publisher):** Service that creates and sends messages.",
        "**Consumer (Subscriber):** Worker that reads and processes messages.",
        "**Topic / Queue:** Named channel storing messages.",
        "**Dead Letter Queue (DLQ):** Quarantine queue for messages that keep failing after retries.",
        "**Idempotency:** Processing the same message twice produces the same safe final result.",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "fund", title: "2. Point-to-Point vs Pub-Sub & RabbitMQ vs Kafka", subtitle: "One consumer per task vs broadcasting every event to many independent teams." },
      { type: "table", fullWidth: true, headers: ["Pattern", "Who Gets Each Message?", "Example"], colWidths: [1.3, 2.3, 2.2], rows: [
        ["Point-to-Point Queue", "Exactly ONE worker in the pool claims each job.", "Send welcome email, generate PDF invoice, resize image."],
        ["Publish-Subscribe", "ALL subscribed groups receive a copy of the event.", "`OrderPlaced` notifies Billing, Shipping, Analytics & Alerts."],
      ]},
      { type: "heading", id: "deep", text: "3. Apache Kafka vs RabbitMQ", red: true },
      { type: "table", fullWidth: true, headers: ["Dimension", "RabbitMQ (Traditional Broker)", "Apache Kafka (Event Log)"], colWidths: [1.2, 2.2, 2.3], rows: [
        ["Core Model", "Smart broker pushes messages; deletes after ACK.", "Append-only log; consumers pull & track offsets."],
        ["Replayability", "No (gone once acknowledged).", "Yes! Replay events from any past offset/time."],
        ["Routing Flexibility", "Rich exchanges, priorities, per-msg routing.", "Topic + partition key ordering."],
        ["Throughput", "Tens of thousands msg/sec.", "Millions of events/sec (disk sequential I/O)."],
        ["Best For", "Task queues, retries, delayed jobs, RPC.", "Analytics streams, CDC, audit logs, high-volume pub-sub."],
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "arch", title: "4. Asynchronous Event Architecture with DLQ", subtitle: "Smooth spikes, decouple failures, and quarantine poison messages cleanly." },
      { type: "arch", caption: "Order Placement with Kafka Topic Partitions, Consumer Groups & DLQ", fullWidth: true, height: 170,
        nodes: [
          { id: "ord", x: 15, y: 340, w: 130, h: 260, highlight: true, title: "Order Service", sub: "Returns 202 fast" },
          { id: "top", x: 205, y: 270, w: 200, h: 400, kind: "queue", highlight: true, title: "Topic: orders", sub: "P0 | P1 | P2\n(by order_id)" },
          { id: "inv", x: 495, y: 120, w: 165, h: 190, title: "Inventory Group", sub: "Reserves stock" },
          { id: "not", x: 495, y: 380, w: 165, h: 190, title: "Notify Group", sub: "Email / SMS" },
          { id: "ana", x: 495, y: 640, w: 165, h: 190, title: "Analytics Group", sub: "Real-time metrics" },
          { id: "dlq", x: 760, y: 380, w: 195, h: 210, kind: "queue", highlight: true, title: "Dead Letter Queue", sub: "After 3 retries\nManual inspect/replay" },
        ],
        edges: [
          { from: "ord", to: "top", label: "publish", highlight: true },
          { from: "top", to: "inv", elbow: "midX" },
          { from: "top", to: "not" },
          { from: "top", to: "ana", elbow: "midX" },
          { from: "not", to: "dlq", dashed: true, highlight: true, label: "fail x3" },
        ],
        note: "Same order_id hashes to the same partition -> strict per-order ordering while different orders process in parallel!",
      },
      { type: "callout", id: "trade", fullWidth: true, title: "Delivery Guarantees Explained Simply", text: "**At-most-once:** Fire and forget (may lose messages; ok for minor telemetry). **At-least-once:** Retry until ACK (never loses, *may duplicate* -> consumers **must be idempotent!**). **Exactly-once:** Hardest/slowest; usually simulated via at-least-once + idempotent DB writes." },

      { type: "pageBreak" },
      { type: "banner", id: "bp", title: "5. Mistakes, Best Practices & Interview Q&A", subtitle: "Always design consumers assuming a message might arrive twice or fail temporarily." },
      { type: "bullets", items: [
        "**Mistake:** Ignoring duplicate deliveries—charging a customer twice because a network ACK dropped.",
        "**Mistake:** Infinite retry loops blocking the whole queue on one corrupted ('poison') message.",
        "**Best Practice:** Move permanently failing messages to a **DLQ** with alert monitoring after capped exponential retries.",
        "**Best Practice:** Use the **Transactional Outbox Pattern** (save DB row + event row in one SQL tx) so DB commits and queue publishes never diverge!",
      ]},
      { type: "qa", id: "qa", items: [
        { q: "Why does Kafka order messages only inside a partition, not globally?", a: "Global single-line ordering prevents horizontal scaling. Partitioning by key (like `user_id` or `order_id`) keeps related events strictly ordered while scaling across many brokers." },
        { q: "How do you handle a message received twice?", a: "Track a unique `event_id` (dedup table or unique DB constraint) inside the consumer transaction so the second copy becomes a harmless no-op." },
        { q: "What is backpressure?", a: "When producers create work faster than consumers can process it. A bounded queue lets systems shed load, slow producers, or auto-scale consumers safely." },
        { q: "When would you choose RabbitMQ over Kafka?", a: "For background job queues with priorities, per-message routing rules, delayed retries, and moderate throughput where long-term event replay isn't needed." },
      ]},
      { type: "colBreak" },
      { type: "callout", id: "rev", title: "Quick Revision Summary", items: [
        "**Why Queues:** Decouple services, smooth spikes, absorb slow downstream jobs.",
        "**Queue vs Pub-Sub:** 1 worker per task vs every subscriber gets a copy.",
        "**RabbitMQ vs Kafka:** Smart push broker vs high-throughput replayable log.",
        "**Reliability:** At-least-once delivery + **Idempotent** consumers + **DLQ**.",
        "**Ordering:** Guaranteed per partition key.",
      ]},
    ],
  },

  // =========================================================================
  // 10. CONTENT DELIVERY NETWORKS
  // =========================================================================
  {
    filename: "HLD_10_Content_Delivery_Networks.pdf",
    moduleTag: "MODULE 10",
    title: "Content Delivery Networks",
    subtitle: "Delivering images, videos, scripts, and cached APIs quickly worldwide using edge PoPs, Pull vs Push CDNs, and invalidation.",
    keyOutcomes: [
      "Understand how edge PoPs cut physical distance & latency",
      "Compare Pull CDN vs Push CDN trade-offs",
      "Master versioned cache-busting filenames vs purging",
      "Know what belongs on a CDN (and what must stay private)",
    ],
    tocItems: coverToc(),
    blocks: [
      { type: "banner", id: "intro", title: "1. Introduction & Prerequisite Concepts", subtitle: "Light cannot travel faster than fiber—so move your files closer to your users." },
      { type: "text", text: "A **Content Delivery Network (CDN)** is a worldwide network of edge servers (**Points of Presence / PoPs**) placed in major cities. Instead of every user in Mumbai, London, and Tokyo downloading a 2 MB logo from one origin server in Virginia, they grab it from a local edge server just milliseconds away." },
      { type: "callout", title: "Real-Life Analogy: Regional Warehouses", text: "Ordering a book from a warehouse across the ocean takes 10 days. Keeping best-selling books in **local neighborhood stores (edge PoPs)** delivers them in 20 minutes—and saves the central warehouse from shipping millions of identical packages." },
      { type: "colBreak" },
      { type: "heading", text: "Key CDN Terms", red: true },
      { type: "bullets", items: [
        "**Origin Server:** Your primary backend or object storage holding the master copy.",
        "**Edge Server / PoP:** Regional CDN server caching copies close to users.",
        "**Anycast DNS / Routing:** Sends each user automatically to the nearest healthy PoP.",
        "**Cache-Control Header:** Tells CDNs & browsers how long to cache (`max-age=31536000`).",
        "**Purge / Invalidation:** Force-clearing stale files from global PoPs before TTL expires.",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "fund", title: "2. Push CDN vs Pull CDN", subtitle: "Two ways files get loaded onto worldwide edge servers." },
      { type: "table", fullWidth: true, headers: ["Approach", "How Files Reach Edge PoPs", "Pros", "Cons / Best Fit"], colWidths: [1.1, 2.2, 1.5, 1.6], rows: [
        ["Pull CDN", "Edge pulls file from origin automatically on the FIRST user request, then caches by TTL.", "Zero upload effort; only caches popular files; auto-syncs on TTL.", "First visitor pays miss latency. Best for high-traffic sites."],
        ["Push CDN", "You explicitly upload/push files to CDN servers right after deploying or publishing.", "Instant warm cache; minimal origin traffic.", "Stores unused files too; higher storage cost. Best for small static sites/releases."],
      ]},
      { type: "arch", id: "arch", caption: "Global CDN Edge Routing: Cache Hit vs Origin Pull Miss", fullWidth: true, height: 165,
        nodes: [
          { id: "u1", x: 20, y: 150, w: 120, h: 200, kind: "client", title: "User (India)", sub: "15 ms hit" },
          { id: "u2", x: 20, y: 580, w: 120, h: 200, kind: "client", title: "User (Europe)", sub: "20 ms hit" },
          { id: "pop1", x: 255, y: 130, w: 165, h: 240, kind: "cache", highlight: true, title: "Mumbai PoP", sub: "HIT: image.webp\nServed locally!" },
          { id: "pop2", x: 255, y: 560, w: 165, h: 240, kind: "cache", title: "Frankfurt PoP", sub: "MISS -> fetches\nonce & caches" },
          { id: "orig", x: 640, y: 310, w: 165, h: 310, kind: "store", highlight: true, title: "Origin (US)", sub: "Object Storage\n(S3 / R2 / App)" },
          { id: "waf", x: 465, y: 340, w: 125, h: 250, title: "Origin Shield", sub: "Protects origin\nfrom bursts" },
        ],
        edges: [
          { from: "u1", to: "pop1", highlight: true, label: "HIT" },
          { from: "u2", to: "pop2", label: "request" },
          { from: "pop2", to: "waf", fromSide: "right", toSide: "bottom", elbow: "hv", dashed: true, label: "miss" },
          { from: "waf", to: "orig", label: "1 pull" },
        ],
        note: "Origin Shield places a single regional cache layer between dozens of PoPs and your origin so cache misses collapse into 1 origin pull.",
      },

      { type: "pageBreak" },
      { type: "banner", id: "deep", title: "3. Cache-Busting, Signed URLs & What NOT to Cache", subtitle: "Updating assets immediately without expensive global purges, and protecting private media." },
      { type: "table", id: "trade", fullWidth: true, headers: ["Content Type", "Cache on CDN?", "Recommended Strategy"], colWidths: [1.5, 0.9, 3.0], rows: [
        ["JS / CSS Bundles", "Yes (long TTL)", "Content-hashed filenames (`app.a8f3.js`) + `immutable` 1-yr TTL."],
        ["Public Images / Videos", "Yes (long TTL)", "Pull CDN + responsive sizes (WebP/HLS segments)."],
        ["Public Marketing HTML", "Yes (short TTL)", "Cache 60s to 5m with stale-while-revalidate."],
        ["Private Paid PDFs / User Data", "Caution / Private", "Either stream via auth API (`no-store`) or short-lived **Signed URLs**."],
      ]},
      { type: "heading", id: "bp", text: "4. Mistakes, Best Practices & Interview Q&A", red: true },
      { type: "bullets", items: [
        "**Mistake:** Caching personal account pages (`Cache-Control: public`) — leaks one user's profile to another!",
        "**Mistake:** Replacing `logo.png` with the same name and expecting instant global updates (use versioned names!).",
        "**Best Practice:** Add **DDoS / WAF protection** and TLS termination at the CDN edge to absorb bad traffic before it touches your servers.",
      ]},
      { type: "qa", id: "qa", items: [
        { q: "Why are hashed filenames better than purging CDN caches?", a: "Global purging takes seconds to minutes and costs extra. Changing `app.v1.js` to `app.v2.js` instantly bypasses stale caches cleanly everywhere." },
        { q: "Does a CDN also speed up dynamic HTTPS API calls?", a: "Yes—edge PoPs terminate TLS close to the user, keep warm pooled connections to origin, and route over optimized backbone fiber." },
        { q: "What is a CDN Signed URL?", a: "A time-limited URL with a cryptographic signature proving the backend authorized access to a private file without proxying gigabytes through app servers." },
        { q: "What happens if a nearby CDN PoP fails?", a: "Anycast/DNS automatically routes users to the next closest healthy PoP with minimal disruption." },
      ]},
      { type: "colBreak" },
      { type: "callout", id: "rev", title: "Quick Revision Summary", items: [
        "**Core Benefit:** Cuts latency, slashes origin bandwidth/cost, absorbs DDoS spikes.",
        "**Pull vs Push:** Auto-fetch on miss (most apps) vs manual upload (static bundles).",
        "**Cache Headers:** `public, max-age, immutable` for hashed assets; `private, no-store` for user data.",
        "**Private Media:** Use Signed URLs or authenticated streaming.",
        "**Origin Shield:** Collapses duplicate PoP misses into a single origin pull.",
      ]},
    ],
  },

  // =========================================================================
  // 11. API DESIGN
  // =========================================================================
  {
    filename: "HLD_11_API_Design.pdf",
    moduleTag: "MODULE 11",
    title: "API Design & Gateways",
    subtitle: "Comparing REST, GraphQL, and gRPC, designing clean pagination, idempotency, versioning, and API gateway architecture.",
    keyOutcomes: [
      "Compare REST vs GraphQL vs gRPC clearly",
      "Design clean HTTP status codes, versioning & idempotency",
      "Pick offset vs cursor pagination at scale",
      "Understand API Gateway responsibilities vs backend services",
    ],
    tocItems: coverToc(),
    blocks: [
      { type: "banner", id: "intro", title: "1. Introduction & Prerequisite Concepts", subtitle: "APIs are the contracts letting mobile apps, browsers, partners, and internal services talk cleanly." },
      { type: "text", text: "An **API (Application Programming Interface)** defines *what requests a client may send*, *what inputs are valid*, and *what response format comes back*. Well-designed APIs stay predictable, secure, fast, and backward-compatible when products evolve." },
      { type: "callout", title: "Real-Life Analogy: Restaurant Menu", text: "You don't walk into the kitchen and cook—you read a clear **menu (API contract)**, tell the **waiter (API Gateway)** your order, and receive a standardized plate (**JSON/Protobuf response**)." },
      { type: "colBreak" },
      { type: "heading", text: "Key API Terms", red: true },
      { type: "bullets", items: [
        "**Idempotent:** Calling the same request 1 or 5 times yields the same state (`GET`, `PUT`, `DELETE`, or keyed `POST`).",
        "**Over-fetching:** Receiving 40 fields when UI only needs 2.",
        "**Under-fetching:** Making 4 separate API calls just to draw 1 screen.",
        "**Pagination:** Returning huge lists in small pages (e.g., 20 items at a time).",
        "**Schema / Contract:** Agreed field names, types, and error structure.",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "fund", title: "2. REST vs GraphQL vs gRPC", subtitle: "Match the API style to public compatibility, flexible UI needs, or ultra-fast internal calls." },
      { type: "table", fullWidth: true, headers: ["Feature", "REST (JSON / HTTP)", "GraphQL", "gRPC (Protobuf / HTTP/2)"], colWidths: [1.1, 1.75, 1.7, 1.85], rows: [
        ["Data Format", "Human-readable JSON.", "JSON shaped by client query.", "Compact binary Protocol Buffers."],
        ["Endpoints", "Many resource URLs (`/users/5`).", "Single `/graphql` endpoint.", "Typed RPC methods (`GetUser()`)."],
        ["Caching", "Excellent native HTTP caching.", "Harder (mostly POST queries).", "Custom app-level caching."],
        ["Over/Under-Fetch", "Common on mobile screens.", "Solved! Client asks exact fields.", "Typed minimal payload per RPC."],
        ["Streaming", "Needs SSE / WebSocket.", "Subscriptions supported.", "Native bi-directional streaming!"],
        ["Best For", "Public APIs, CRUD, web apps.", "Complex mobile/dashboard UIs.", "Low-latency microservice-to-service."],
      ]},
      { type: "heading", id: "deep", text: "3. REST HTTP Basics & Pagination", red: true },
      { type: "bullets", items: [
        "**Methods:** `GET` (read), `POST` (create), `PUT` (replace), `PATCH` (partial update), `DELETE` (remove).",
        "**Key Status Codes:** `200` OK · `201` Created · `400` Bad Input · `401` Unauthenticated · `403` Forbidden · `404` Not Found · `409` Conflict · `429` Rate Limited · `500/503` Server Error.",
        "**Offset vs Cursor Pagination:** `OFFSET 10000` forces DB to skip 10k rows slowly and shifts items on new inserts. **Cursor** (`?after=id_940&limit=20`) uses indexed seek in constant `O(log N)`!",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "arch", title: "4. Role of an API Gateway", subtitle: "Handle shared cross-cutting concerns once at the front door instead of duplicating across every service." },
      { type: "arch", caption: "API Gateway Routing Clients to Specialized Backend Services", fullWidth: true, height: 165,
        nodes: [
          { id: "c1", x: 15, y: 170, w: 120, h: 190, kind: "client", title: "Web App", sub: "REST / JSON" },
          { id: "c2", x: 15, y: 560, w: 120, h: 190, kind: "client", title: "Mobile App", sub: "GraphQL / BFF" },
          { id: "gw", x: 230, y: 200, w: 205, h: 520, highlight: true, title: "API Gateway", sub: "Auth / JWT verify\nRate limiting\nTLS & Routing\nRequest logging" },
          { id: "s1", x: 565, y: 120, w: 170, h: 185, title: "User Service", sub: "REST / gRPC" },
          { id: "s2", x: 565, y: 375, w: 170, h: 185, title: "Order Service", sub: "REST / gRPC" },
          { id: "s3", x: 565, y: 630, w: 170, h: 185, title: "Search Service", sub: "gRPC internal" },
          { id: "obs", x: 805, y: 365, w: 155, h: 210, title: "Auth & Quota", sub: "Redis / IdP" },
        ],
        edges: [
          { from: "c1", to: "gw", elbow: "midX" },
          { from: "c2", to: "gw", elbow: "midX" },
          { from: "gw", to: "s1", elbow: "midX", label: "/users" },
          { from: "gw", to: "s2", label: "/orders" },
          { from: "gw", to: "s3", elbow: "midX", label: "/search" },
          { from: "s2", to: "s3", fromSide: "bottom", toSide: "top", dashed: true, label: "gRPC" },
          { from: "gw", to: "obs", fromSide: "top", toSide: "top", via: [[332, 85], [882, 85]], dashed: true, label: "verify" },
        ],
        note: "Never put heavy business logic inside the API Gateway—keep it thin so it never becomes a brittle monolith.",
      },
      { type: "callout", id: "trade", fullWidth: true, title: "API Versioning & Breaking Changes", text: "Version breaking changes cleanly via URL path (`/v1/orders` -> `/v2/orders`) or headers. Adding an *optional* new field is safe and non-breaking; renaming, removing, or changing a field's type requires a new version and deprecation window." },

      { type: "pageBreak" },
      { type: "banner", id: "bp", title: "5. Mistakes, Best Practices & Interview Q&A", subtitle: "Think about backward compatibility, timeouts, and safe retries from day one." },
      { type: "bullets", items: [
        "**Mistake:** Returning `200 OK` with `{ error: 'failed' }` (breaks monitoring, caches, and client retry logic).",
        "**Mistake:** Allowing unbounded list endpoints (`GET /orders` returning 500,000 rows and crashing memory).",
        "**Mistake:** Unprotected GraphQL queries allowing deeply nested 10-level cyclic queries (DoS risk!).",
        "**Best Practice:** Support `Idempotency-Key` headers on payment/order `POST` calls so retries never double-bill.",
      ]},
      { type: "qa", id: "qa", items: [
        { q: "Why do internal microservices often prefer gRPC over REST?", a: "gRPC uses compact binary Protobuf over HTTP/2 multiplexing with strict typed contracts—significantly faster, lower bandwidth, and native streaming." },
        { q: "What is the N+1 problem in GraphQL?", a: "Fetching 20 posts triggers 20 separate DB queries for each post's author. Solve it by batching lookups per request using a DataLoader." },
        { q: "Why is cursor pagination better for infinite scroll feeds?", a: "It avoids scanning skipped rows (`OFFSET`) and prevents duplicate or missing items when new posts arrive while scrolling." },
        { q: "What is the difference between a Load Balancer and an API Gateway?", a: "A load balancer distributes traffic across identical replicas. An API Gateway sits above/alongside it to handle auth, rate limits, transformations, and multi-service routing." },
      ]},
      { type: "colBreak" },
      { type: "callout", id: "rev", title: "Quick Revision Summary", items: [
        "**REST:** Public, cache-friendly, standard HTTP verbs & status codes.",
        "**GraphQL:** Exact fields per client UI; add depth limits & DataLoader.",
        "**gRPC:** Binary Protobuf, HTTP/2, fastest for internal service-to-service.",
        "**API Gateway:** Central auth, rate limit, TLS, routing (keep business logic out).",
        "**Safety:** Always paginate (cursor), version breaking changes, support idempotency keys.",
      ]},
    ],
  },
];
