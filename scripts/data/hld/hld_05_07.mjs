const coverToc = () => [
  { title: "Intro, Analogy & Prerequisites", sectionId: "intro" },
  { title: "Fundamentals & Core Concepts", sectionId: "fund" },
  { title: "Deep Dive: Subtopics", sectionId: "deep" },
  { title: "Architecture & Flow Diagram", sectionId: "arch" },
  { title: "Examples & Trade-offs", sectionId: "trade" },
  { title: "Mistakes & Best Practices", sectionId: "bp" },
  { title: "Interview Questions & Answers", sectionId: "qa" },
  { title: "Quick Revision Summary", sectionId: "rev" },
];

export const HLD_05_TO_07 = [
  // =========================================================================
  // 05. CACHING
  // =========================================================================
  {
    filename: "HLD_05_Caching.pdf",
    moduleTag: "MODULE 05",
    title: "Caching",
    subtitle: "Speeding up reads and protecting databases using Redis, caching strategies, eviction policies, invalidation, and stampede protection.",
    keyOutcomes: [
      "Know where caches live (browser, CDN, app RAM, Redis)",
      "Compare Cache-Aside, Read/Write-Through, and Write-Back",
      "Pick LRU, LFU, FIFO, or TTL eviction policies",
      "Handle stale data, cache stampedes, penetration, and avalanche",
    ],
    tocItems: coverToc(),
    blocks: [
      { type: "banner", id: "intro", title: "1. Introduction & Prerequisites", subtitle: "Reading from memory (RAM) is orders of magnitude faster than reading from disk." },
      { type: "text", text: "A **cache** is a small, ultra-fast temporary store (like **Redis** or **Memcached**) that remembers answers to frequent or expensive queries. Instead of asking the database for the same homepage data 10,000 times a second, the server reads it straight from RAM in under 1 millisecond." },
      { type: "callout", title: "Real-Life Analogy: Desk vs Filing Cabinet", text: "Your **desk** (cache) holds the 5 files you use constantly today—grabbing one takes 1 second. The **warehouse filing cabinet** (database) holds every file forever, but walking there takes 5 minutes." },
      { type: "colBreak" },
      { type: "heading", text: "Essential Caching Terms", red: true },
      { type: "bullets", items: [
        "**Cache Hit:** Requested data is found in cache (fast!).",
        "**Cache Miss:** Data is missing; server fetches from DB and optionally caches it.",
        "**Hit Ratio:** `Hits / (Hits + Misses)`. Higher means less DB load.",
        "**TTL (Time To Live):** Countdown after which a cached key automatically expires.",
        "**Eviction:** Deleting older/less-useful keys when cache memory fills up.",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "fund", title: "2. Where Caches Live & Caching Strategies", subtitle: "Choose the write/read pattern that matches your consistency and latency needs." },
      { type: "table", fullWidth: true, headers: ["Strategy", "Read / Write Flow", "Pros", "Cons / Risk"], colWidths: [1.15, 2.05, 1.5, 1.6], rows: [
        ["Cache-Aside (Lazy)", "App checks cache; on miss reads DB & fills cache. Writes go to DB + delete key.", "Only caches hot data; cache outage still works via DB.", "First read is slow; brief staleness window."],
        ["Read-Through", "App talks only to cache; cache itself loads misses from DB.", "Cleaner app code; hides DB loading logic.", "Extra plugin/sync complexity."],
        ["Write-Through", "App writes to cache; cache synchronously writes to DB before returning.", "Cache & DB stay tightly consistent; zero data loss.", "Higher write latency; caches unread writes."],
        ["Write-Back (Behind)", "App writes to cache & returns fast; cache flushes to DB asynchronously.", "Blazing write speed; batches DB writes.", "Risk of data loss if cache crashes before flush."],
        ["Write-Around", "Writes go straight to DB bypassing cache; reads load on demand.", "Avoids polluting cache with write-once data.", "Immediate reads after write are misses."],
      ]},
      { type: "heading", id: "deep", text: "3. Eviction Policies (When RAM Is Full)", red: true },
      { type: "table", fullWidth: true, headers: ["Policy", "What Gets Removed First", "Best For"], colWidths: [1.1, 2.4, 2.1], rows: [
        ["LRU (Least Recently Used)", "Key not accessed for the longest time.", "General web apps, user sessions, feeds."],
        ["LFU (Least Frequently Used)", "Key accessed the fewest total times.", "Stable popular catalogs (top songs/products)."],
        ["FIFO (First In, First Out)", "Oldest inserted key regardless of reuse.", "Simple time-ordered buffers."],
        ["Random / TTL-First", "Random item or key closest to expiring.", "Uniform low-overhead memory limits."],
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "arch", title: "4. Cache-Aside Flow & Classic Redis Architecture", subtitle: "Redis serves sub-millisecond reads from RAM while the database remains the source of truth." },
      { type: "sequence", caption: "Cache-Aside Read Miss & Write Invalidation Sequence", fullWidth: true, actors: ["Client", "App Server", "Redis Cache", "Primary DB"], messages: [
        { from: 0, to: 1, label: "GET /product/42" },
        { from: 1, to: 2, label: "GET product:42" },
        { from: 2, to: 1, label: "MISS (null)", ret: true },
        { from: 1, to: 3, label: "SELECT * FROM products WHERE id=42" },
        { from: 3, to: 1, label: "Product JSON", ret: true },
        { from: 1, to: 2, label: "SET product:42 JSON EX 300 (TTL 5m)", highlight: true },
        { from: 1, to: 0, label: "200 OK (next read hits RAM!)", ret: true },
        { from: 1, to: 3, label: "On update: UPDATE DB -> then DEL product:42", highlight: true },
      ]},
      { type: "heading", id: "trade", text: "5. Redis vs Memcached & Cache Failure Modes", red: true },
      { type: "table", fullWidth: true, headers: ["Problem", "What Goes Wrong", "Proven Defense"], colWidths: [1.3, 2.2, 2.3], rows: [
        ["Cache Stampede", "Popular key expires; 10k requests slam DB simultaneously.", "Mutex/single-flight lock, stale-while-revalidate, early refresh."],
        ["Cache Avalanche", "Thousands of keys expire at the exact same second.", "Add random jitter to TTLs (e.g., 300s +/- 30s)."],
        ["Cache Penetration", "Requests for missing IDs (e.g., id=-1) bypass cache every time.", "Cache short-TTL null marker or add a Bloom filter."],
        ["Hot Key", "One celebrity key overwhelms a single Redis shard.", "Replicate key across shards or add tiny local L1 RAM cache."],
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "bp", title: "6. Mistakes, Best Practices & Interview Q&A", subtitle: "Cache invalidation is famous for being tricky—keep rules simple and predictable." },
      { type: "bullets", items: [
        "**Redis vs Memcached:** Memcached is simple multi-threaded key-value strings. **Redis** adds rich structures (hashes, sorted sets, lists), persistence snapshots, Lua scripts, pub/sub, and clustering.",
        "**Mistake:** Caching data with **no TTL**—stale entries pile up forever and exhaust RAM.",
        "**Mistake:** Updating cache *before* updating the DB—if the DB write fails, cache lies to users.",
        "**Best Practice:** On writes, **update DB first, then delete the cache key** (delete avoids race overwrites compared to setting).",
        "**Best Practice:** Never cache fast-changing financial balances where stale reads cause real money errors.",
      ]},
      { type: "qa", id: "qa", items: [
        { q: "Why delete a cache key on write instead of updating it?", a: "Two concurrent writes can finish DB updates in order A->B but write to cache in order B->A, leaving stale data stuck. Deleting forces the next reader to load the true latest DB value." },
        { q: "What is a cache stampede and how do you stop it?", a: "When one super-hot key expires, thousands of threads miss and query the DB at once. Prevent it with a per-key mutex (one thread rebuilds) or adding TTL jitter + background refresh." },
        { q: "When should you NOT use caching?", a: "For write-heavy unique data, tiny fast datasets, or strongly consistent data like bank account debits." },
        { q: "How does a Bloom filter prevent cache penetration?", a: "It is a tiny probabilistic bit structure that quickly rejects IDs that definitely do not exist in the DB before querying storage." },
      ]},
      { type: "colBreak" },
      { type: "callout", id: "rev", title: "Quick Revision Summary", items: [
        "**Goal:** Cut latency & DB load using fast RAM.",
        "**Top Pattern:** Cache-Aside (read cache -> miss DB -> set with TTL; write DB -> DEL key).",
        "**Eviction:** LRU (recency), LFU (frequency), FIFO, TTL.",
        "**3 Hazards:** Stampede (lock), Avalanche (TTL jitter), Penetration (null-cache / Bloom filter).",
        "**Redis Strength:** Rich data types (Sorted Sets for leaderboards, Strings, Hashes) + replication.",
      ]},
    ],
  },

  // =========================================================================
  // 06. DATABASE DESIGN
  // =========================================================================
  {
    filename: "HLD_06_Database_Design.pdf",
    moduleTag: "MODULE 06",
    title: "Database Design",
    subtitle: "Choosing between SQL and NoSQL databases, understanding ACID transactions, schema design, and how indexes accelerate queries.",
    keyOutcomes: [
      "Compare SQL (relational) vs 4 major NoSQL database families",
      "Understand ACID guarantees in plain English",
      "Know how B-Tree indexes speed reads (and slow writes)",
      "Pick the right database for real interview scenarios",
    ],
    tocItems: coverToc(),
    blocks: [
      { type: "banner", id: "intro", title: "1. Introduction & Prerequisite Concepts", subtitle: "Your database is the permanent memory of your application—changing it later is expensive." },
      { type: "text", text: "Every system needs to store data safely across restarts. **SQL (Relational)** databases organize data into strict tables with rows, columns, and relationships. **NoSQL (Non-Relational)** databases relax rigid tables to specialize in massive scale, flexible shapes, fast key lookups, or connected graphs." },
      { type: "callout", title: "Real-Life Analogy: Spreadsheet vs Filing Folders", text: "**SQL** is a neatly structured Excel workbook where Orders must reference real Users via IDs. **Document NoSQL** stores each Order as a self-contained JSON folder—easy to read all at once, flexible fields, fewer joins." },
      { type: "colBreak" },
      { type: "heading", text: "Key Database Terms", red: true },
      { type: "bullets", items: [
        "**Primary Key:** Unique ID identifying one row (e.g., `user_id`).",
        "**Foreign Key:** Column linking one table to another table's primary key.",
        "**Join:** Combining rows from two tables at query time.",
        "**Normalization:** Splitting duplicated data into linked tables to avoid update anomalies.",
        "**Denormalization:** Intentionally duplicating data for faster single-query reads.",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "fund", title: "2. ACID Transactions & SQL vs NoSQL Families", subtitle: "Pick based on query patterns, consistency needs, and scale—never hype." },
      { type: "table", fullWidth: true, headers: ["ACID Property", "Plain-English Meaning", "Banking Transfer Example"], colWidths: [1.1, 2.2, 2.3], rows: [
        ["Atomicity", "All steps succeed together, or all roll back.", "Debit A & credit B both happen—never just one."],
        ["Consistency", "Valid rules stay true before and after.", "Balance never drops below minimum constraint."],
        ["Isolation", "Concurrent transactions don't corrupt each other.", "Two transfers at once read accurate balances."],
        ["Durability", "Committed data survives power loss.", "Receipt remains saved even if server crashes."],
      ]},
      { type: "heading", id: "deep", text: "3. Choosing Between SQL and the 4 NoSQL Types", red: true },
      { type: "table", fullWidth: true, headers: ["DB Type", "Data Model", "Examples", "Ideal Use Case", "Limitation"], colWidths: [1.05, 1.15, 1.15, 1.5, 1.25], rows: [
        ["SQL (Relational)", "Tables + joins", "PostgreSQL, MySQL", "Payments, bookings, ERP, structured relations.", "Harder horizontal write sharding."],
        ["Key-Value", "Key -> blob", "Redis, DynamoDB", "Sessions, carts, rate limits, URL lookup.", "No complex ad-hoc joins."],
        ["Document", "JSON documents", "MongoDB", "Catalogs, CMS, user profiles, varied schemas.", "Multi-doc joins are slow."],
        ["Wide-Column", "Sparse rows/keys", "Cassandra, Scylla", "Chat history, IoT time-series, write-heavy logs.", "Must design schema per query."],
        ["Graph", "Nodes & edges", "Neo4j", "Social recommendations, fraud rings.", "Weaker for huge analytical scans."],
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "arch", title: "4. How Database Indexing Works (B-Tree Concept)", subtitle: "An index works like a book's alphabetical index—jump straight to the page instead of reading cover to cover." },
      { type: "flow", caption: "Full Table Scan O(N) vs B-Tree Index Lookup O(log N)", fullWidth: true, boxHeight: 35, nodes: [
        { title: "Query", sub: "WHERE email = x" },
        { title: "Root Node", sub: "Compare key range", arrowLabel: "jump" },
        { title: "Internal Node", sub: "Narrow down", arrowLabel: "jump", highlight: true },
        { title: "Leaf Node", sub: "Row pointer" },
        { title: "Disk Row", sub: "Reads 1 page!" },
      ], note: "Without an index, finding 1 user in 10 million rows scans all 10 million rows. A B-Tree index finishes in ~3 to 4 page hops." },
      { type: "heading", id: "trade", text: "5. Index Trade-offs & Composite Index Rule", red: true },
      { type: "bullets", items: [
        "**Read Speedup vs Write Cost:** Every index speeds up `SELECT` reads, **but** every `INSERT`, `UPDATE`, and `DELETE` must also update all indexes—and each index consumes RAM/disk.",
        "**Leftmost Prefix Rule:** A composite index on `(country, city, age)` accelerates queries filtering by `(country)`, `(country, city)`, or `(country, city, age)`—**NOT** `(age)` alone!",
        "**Covering Index:** Includes all requested columns inside the index so the DB skips touching the main table row entirely.",
      ]},
      { type: "colBreak" },
      { type: "callout", title: "Polyglot Persistence (Real Apps Mix DBs!)", items: [
        "**PostgreSQL:** Orders, payments, seat bookings (ACID).",
        "**Redis:** Sessions, caches, rate counters (speed).",
        "**Cassandra / DynamoDB:** Chat messages, clickstreams (massive writes).",
        "**S3 Object Store:** Photos, videos, PDFs (cheap blobs).",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "bp", title: "6. Mistakes, Best Practices & Interview Q&A", subtitle: "Think query-first: know how data is read and written before picking a database." },
      { type: "bullets", items: [
        "**Mistake:** Blindly picking NoSQL for 'scale' when payments/bookings desperately need ACID SQL transactions.",
        "**Mistake:** Indexing every single column—write throughput collapses under index maintenance.",
        "**Mistake:** Storing huge image/video binaries directly inside SQL tables (store files in object storage, save only the URL/key in DB).",
        "**Best Practice:** Use **Cursor Pagination** (`WHERE id > last_id LIMIT 20`) instead of `OFFSET 50000` on large tables.",
      ]},
      { type: "qa", id: "qa", items: [
        { q: "Why not use a SQL database for everything?", a: "SQL handles most apps brilliantly, but extremely write-heavy logs, flexible nested catalogs, or billion-row chat feeds are simpler and cheaper to scale on specialized NoSQL engines." },
        { q: "Why do too many indexes hurt a write-heavy table?", a: "Every insert/update must modify the main table AND rebalance every B-Tree index, increasing disk I/O and lock contention." },
        { q: "When is denormalization a good idea?", a: "When read queries join 5 huge tables on every homepage load; storing a copy of username/avatar inside a post record cuts joins at the cost of updating copies on profile rename." },
        { q: "What is the leftmost prefix rule?", a: "A B-Tree index on `(A, B)` sorts by A first, then B within A—so searching by `B` alone cannot use the sorted tree efficiently." },
      ]},
      { type: "colBreak" },
      { type: "callout", id: "rev", title: "Quick Revision Summary", items: [
        "**SQL:** Structured, joins, strong ACID (default safe choice for transactions).",
        "**NoSQL:** Key-Value, Document, Wide-Column, Graph (pick by access pattern).",
        "**Indexing:** O(log N) reads via B-Tree; adds write & storage overhead.",
        "**Leftmost Prefix:** `(A, B)` helps `A` and `A+B`, not `B` alone.",
        "**Blobs:** Never save large videos/PDFs inside DB rows—use object storage.",
      ]},
    ],
  },

  // =========================================================================
  // 07. DATABASE SCALING
  // =========================================================================
  {
    filename: "HLD_07_Database_Scaling.pdf",
    moduleTag: "MODULE 07",
    title: "Database Scaling",
    subtitle: "Scaling databases past one machine using read replicas, failover, partitioning, horizontal sharding, and consistent hashing.",
    keyOutcomes: [
      "Master Primary-Replica replication (sync vs async lag)",
      "Differentiate vertical partitioning vs horizontal sharding",
      "Pick shard keys to avoid hot shards and cross-shard joins",
      "See why consistent hashing simplifies adding/removing shards",
    ],
    tocItems: coverToc(),
    blocks: [
      { type: "banner", id: "intro", title: "1. Introduction & Prerequisite Concepts", subtitle: "One database eventually hits CPU, RAM, or disk limits—scaling stateful storage takes extra care." },
      { type: "text", text: "Stateless app servers scale in seconds by booting copies. Databases are harder because every copy holds **changing data**. To scale reads, we **replicate** (copy data to read servers). To scale writes and storage size, we **partition / shard** (split data across independent machines)." },
      { type: "callout", title: "Real-Life Analogy: Library Branches", text: "**Replication** prints 5 identical copies of the same encyclopedia so 5x more readers read simultaneously. **Sharding** splits books A-M into Building 1 and N-Z into Building 2 so each building holds half the shelf weight and half the checkouts." },
      { type: "colBreak" },
      { type: "heading", text: "Terms to Know First", red: true },
      { type: "bullets", items: [
        "**Primary (Leader):** Handles writes and streams changes to followers.",
        "**Read Replica (Follower):** Receives updates from primary and serves read-only queries.",
        "**Replication Lag:** Short delay before a write on primary shows up on a replica.",
        "**Shard Key:** Column deciding which shard stores a given row (e.g., `user_id`).",
        "**Hot Shard:** One shard overloaded because most traffic maps to it.",
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "fund", title: "2. Replication Strategies: Read Scaling & Availability", subtitle: "Copies improve read throughput and protect against hardware loss." },
      { type: "table", fullWidth: true, headers: ["Mode", "How Writes Commit", "Consistency", "Latency & Availability"], colWidths: [1.15, 2.0, 1.2, 1.65], rows: [
        ["Synchronous", "Primary waits for replica ACK before replying OK.", "Strong (zero data loss on failover).", "Slower writes; stalled if replica dies."],
        ["Asynchronous", "Primary commits & replies fast; copies stream later.", "Eventual (brief lag).", "Fast writes; tiny risk of losing latest writes on crash."],
        ["Multi-Primary", "Multiple nodes accept writes (active-active regions).", "Conflict resolution needed.", "High write availability, complex conflict bugs."],
      ]},
      { type: "heading", id: "deep", text: "3. Partitioning vs Sharding Strategies", red: true },
      { type: "table", fullWidth: true, headers: ["Strategy", "How Data Splits", "Pros", "Watch-Out"], colWidths: [1.15, 1.8, 1.5, 1.6], rows: [
        ["Vertical Partitioning", "Split columns/tables into separate DBs (Users vs Orders).", "Simple, isolates hot tables.", "Single huge table still hits limit."],
        ["Range Sharding", "IDs 1-1M -> S1, 1M-2M -> S2.", "Fast range queries.", "Hot shard if newest IDs get all traffic."],
        ["Hash Sharding", "`hash(key) % N` picks shard.", "Even data distribution.", "Adding shard changes N -> massive rehash!"],
        ["Directory Sharding", "Lookup table maps key -> shard ID.", "Ultimate flexibility to move tenants.", "Lookup table must be cached & reliable."],
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "arch", title: "4. Combined Replication + Sharding Architecture", subtitle: "Each shard runs its own Primary + Read Replicas so both reads and writes scale." },
      { type: "arch", caption: "2-Shard Database Cluster with Read Replicas & Router", fullWidth: true, height: 175,
        zones: [
          { x: 400, y: 70, w: 560, h: 380, label: "Shard A (Users A-M)" },
          { x: 400, y: 510, w: 560, h: 380, label: "Shard B (Users N-Z)" },
        ],
        nodes: [
          { id: "app", x: 20, y: 340, w: 130, h: 280, title: "App Servers", sub: "Reads & writes" },
          { id: "rt", x: 205, y: 340, w: 145, h: 280, highlight: true, title: "Shard Router", sub: "hash(user_id)\nRoutes queries" },
          { id: "ap", x: 435, y: 165, w: 145, h: 210, kind: "db", highlight: true, title: "Shard A Primary", sub: "Writes" },
          { id: "ar1", x: 670, y: 165, w: 130, h: 210, kind: "db", title: "Replica A1", sub: "Reads" },
          { id: "ar2", x: 825, y: 165, w: 115, h: 210, kind: "db", title: "Replica A2", sub: "Reads" },
          { id: "bp", x: 435, y: 605, w: 145, h: 210, kind: "db", highlight: true, title: "Shard B Primary", sub: "Writes" },
          { id: "br1", x: 670, y: 605, w: 130, h: 210, kind: "db", title: "Replica B1", sub: "Reads" },
          { id: "br2", x: 825, y: 605, w: 115, h: 210, kind: "db", title: "Replica B2", sub: "Reads" },
        ],
        edges: [
          { from: "app", to: "rt", label: "SQL" },
          { from: "rt", to: "ap", elbow: "midX", label: "A-M" },
          { from: "rt", to: "bp", elbow: "midX", label: "N-Z" },
          { from: "ap", to: "ar1", dashed: true, label: "sync" },
          { from: "ar1", to: "ar2", dashed: true },
          { from: "bp", to: "br1", dashed: true, label: "sync" },
          { from: "br1", to: "br2", dashed: true },
        ],
      },
      { type: "callout", id: "trade", fullWidth: true, title: "Consistent Hashing - Solving the Rebalance Nightmare", text: "With simple `hash(key) % N`, adding 1 shard to 4 shards reshuffles ~75% of all rows! **Consistent Hashing** places shards and keys onto a circular hash ring (0 to 2^32 - 1). Adding a shard moves only `~1/N` of keys—and **virtual nodes** keep loads balanced evenly." },

      { type: "pageBreak" },
      { type: "banner", id: "bp", title: "5. Mistakes, Best Practices & Interview Q&A", subtitle: "Shard only when simpler scaling stops working—sharding introduces real complexity." },
      { type: "bullets", items: [
        "**Mistake:** Sharding too early before trying proper indexing, query tuning, caching, and read replicas.",
        "**Mistake:** Choosing a bad shard key like `created_at` (all new writes hammer the newest shard) or `country` (huge countries create hotspots).",
        "**Mistake:** Reading a user's brand-new post from an async replica (replication lag makes the post temporarily 'disappear'!).",
        "**Best Practice:** Route a user's own recent writes to the **primary** for a few seconds (**read-your-writes consistency**).",
      ]},
      { type: "qa", id: "qa", items: [
        { q: "How do you handle a celebrity user causing a hot shard?", a: "Append a small random suffix (salting, e.g., `user_42_0..9`) to spread celebrity writes across shards, or serve reads heavily from replicated caches." },
        { q: "Why are cross-shard joins avoided?", a: "Joining data across separate machines requires slow network shuffles and breaks single-node ACID guarantees. Co-locate related rows by choosing the same shard key (e.g., `tenant_id`)." },
        { q: "What is the escalation ladder before sharding?", a: "1) Indexes & query optimization -> 2) Caching -> 3) Read replicas -> 4) Vertical upgrade / archiving old data -> 5) Horizontal sharding." },
        { q: "What do virtual nodes solve in consistent hashing?", a: "With few physical nodes, the ring can split unevenly. Giving each server 100+ virtual points spreads keys uniformly and smoothens failover." },
      ]},
      { type: "colBreak" },
      { type: "callout", id: "rev", title: "Quick Revision Summary", items: [
        "**Read Replicas:** Scale reads + failover backup; beware replication lag.",
        "**Sharding:** Split rows across independent DBs to scale writes & storage.",
        "**Good Shard Key:** High cardinality, evenly distributed, matches main queries.",
        "**Consistent Hashing:** Adding a node moves only `~1/N` keys (use virtual nodes).",
        "**Cross-Shard Pain:** Hard joins & distributed txns—always shard as the last step.",
      ]},
    ],
  },
];
