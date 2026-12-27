export const HLD_CASE_STUDIES_3 = [
  // =========================================================================
  // 21. SYSTEM DESIGN CASE STUDIES - PART 3 (Uber, Amazon, Google Drive)
  // =========================================================================
  {
    filename: "HLD_21_Case_Studies_Part_3.pdf",
    moduleTag: "MODULE 21",
    title: "System Design Case Studies - Part 3",
    subtitle: "Illustrative high-level designs for Ride Dispatch (Uber-style), E-Commerce (Amazon-style), and Cloud File Sync (Google Drive-style).",
    keyOutcomes: [
      "Ride Dispatch: Geohash/H3 spatial indexing & atomic driver claiming",
      "E-Commerce: Inventory reservations, Saga checkout & CQRS search",
      "Cloud Drive: 4 MB chunking, dedup hashing & multi-device sync",
      "Complete FRs, NFRs, math, APIs, DB design, diagrams & trade-offs",
    ],
    tocItems: [
      { title: "Case 7: Ride Dispatch (Uber) - Req", sectionId: "c7-req" },
      { title: "Case 7: Ride Dispatch (Uber) - Arch", sectionId: "c7-arch" },
      { title: "Case 8: E-Commerce (Amazon) - Req", sectionId: "c8-req" },
      { title: "Case 8: E-Commerce (Amazon) - Arch", sectionId: "c8-arch" },
      { title: "Case 9: Cloud Drive (G-Drive) - Req", sectionId: "c9-req" },
      { title: "Case 9: Cloud Drive (G-Drive) - Arch", sectionId: "c9-arch" },
    ],
    blocks: [
      // CASE 7: UBER
      { type: "banner", id: "c7-req", title: "Case Study 7: Ride-Sharing / Uber-Style (Illustrative)", subtitle: "Live GPS ingestion, nearest-driver matching, trip tracking & surge pricing. (Not company internals.)" },
      { type: "bullets", items: [
        "**Functional Requirements:** Drivers stream GPS every 4s; riders see nearby cars, request fare estimate & book ride; match driver atomically; live trip ETA.",
        "**Non-Functional Requirements:** Low-latency dispatch (< 2s); high GPS write throughput; **zero double-assignment** of a driver; regional availability.",
      ]},
      { type: "calc", title: "Capacity Estimation (GPS Writes & Trips)", steps: [
        "1M active online drivers sending GPS every 4 seconds:",
        "  Location Write QPS = 1,000,000 / 4 = 250,000 updates/sec!",
        "10M rides/day ~= 116 trip bookings/sec (Peak 4x ~= 464/sec)",
        "Keep HOT driver locations in RAM (Redis Geo / Quadtree)—NOT disk SQL!",
      ]},
      { type: "colBreak" },
      { type: "heading", text: "API Design", red: true },
      { type: "table", headers: ["Endpoint", "Purpose"], colWidths: [1.55, 1.95], rows: [
        ["WS / location PUT", "Driver sends `{ lat, lng, status }` every 4s."],
        ["POST /v1/rides/quote", "Returns ETA + base/surge fare estimate."],
        ["POST /v1/rides", "Idempotent ride request -> starts driver dispatch."],
      ]},
      { type: "heading", text: "Data Model (Hot Geo vs Durable Trips)", red: true },
      { type: "table", headers: ["Store", "Purpose"], colWidths: [1.2, 2.3], rows: [
        ["Geo Index (RAM)", "`geohash / H3 cell -> active driver_ids` (TTL ~15s)."],
        ["Trips DB (SQL)", "`trip_id`, `rider_id`, `driver_id`, `status`, `fare` (ACID!)."],
        ["Location Log", "Append-only Kafka -> cold store for billing/safety."],
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "c7-arch", title: "Case Study 7: Ride-Sharing - Spatial Matching Architecture", subtitle: "Divide cities into hexagonal/geohash cells so finding nearby cars stays O(1) instead of scanning 1M drivers." },
      { type: "arch", caption: "Illustrative Real-Time Dispatch & Spatial Location Pipeline", fullWidth: true, height: 165,
        nodes: [
          { id: "drv", x: 15, y: 150, w: 115, h: 190, kind: "client", title: "Drivers", sub: "GPS / 4s" },
          { id: "rdr", x: 15, y: 570, w: 115, h: 190, kind: "client", title: "Riders", sub: "Request ride" },
          { id: "loc", x: 195, y: 150, w: 155, h: 200, title: "Location Service", sub: "250k writes/sec\nSharded by city" },
          { id: "geo", x: 430, y: 140, w: 175, h: 220, kind: "cache", highlight: true, title: "Geo Index (RAM)", sub: "H3 / Geohash cells\nTTL 15s auto-evict" },
          { id: "dsp", x: 430, y: 550, w: 175, h: 220, highlight: true, title: "Dispatch Service", sub: "Queries 9 cells\nLocks driver atomic" },
          { id: "trp", x: 705, y: 340, w: 175, h: 250, kind: "db", highlight: true, title: "Trip DB (SQL)", sub: "ACID state machine\n& idempotency" },
          { id: "q", x: 705, y: 100, w: 175, h: 170, kind: "queue", title: "Trip / GPS Bus", sub: "Surge & Analytics" },
        ],
        edges: [
          { from: "drv", to: "loc", label: "250k/s" },
          { from: "loc", to: "geo", highlight: true, label: "update cell" },
          { from: "loc", to: "q", fromSide: "top", toSide: "left", via: [[272, 65], [645, 65], [645, 185]], dashed: true },
          { from: "rdr", to: "dsp", label: "request" },
          { from: "dsp", to: "geo", highlight: true, label: "k-nearest" },
          { from: "dsp", to: "trp", elbow: "midX", label: "claim & create" },
        ],
      },
      { type: "table", fullWidth: true, headers: ["Critical Design Point", "Why It Works"], colWidths: [1.55, 4.2], rows: [
        ["Why Geohash / H3?", "Comparing distance against all 1M drivers is too slow. Partitioning the map into grid cells lets dispatch scan just the rider's cell + 8 neighboring cells in milliseconds."],
        ["Prevent Double Booking", "Use atomic Redis `SET lock:driver:{id} tripId NX PX 15000` (plus DB state check) so only ONE rider gets each offered driver at a time."],
        ["Surge Pricing", "Aggregate demand (ride requests) vs supply (idle drivers) per H3 cell over sliding 1-min windows to adjust pricing dynamically."],
      ]},

      // CASE 8: AMAZON
      { type: "pageBreak" },
      { type: "banner", id: "c8-req", title: "Case Study 8: E-Commerce Store / Amazon-Style (Illustrative)", subtitle: "Product catalog search, cart, flash-sale inventory lock, checkout Saga, and order history." },
      { type: "bullets", items: [
        "**Functional Requirements:** Search/filter products; view details; add/update cart; atomic checkout (never oversell stock!); track order status.",
        "**Non-Functional Requirements:** Strong consistency for inventory & payments; fast search (< 200 ms); survive massive flash-sale spikes.",
      ]},
      { type: "calc", title: "Capacity Estimation (Peak Sale Day)", steps: [
        "100M DAU  |  100M product catalog (~2 KB meta + CDN images)",
        "Catalog reads = 5B/day -> ~58,000 QPS avg (Peak ~175,000 QPS -> Cache + CDN!)",
        "Orders/day    = 10M    -> ~116 orders/sec (Flash peak ~1,500+/sec)",
        "Order history = 10M x 365 x 1 KB = ~3.65 TB/year (sharded SQL).",
      ]},
      { type: "colBreak" },
      { type: "heading", text: "API Design", red: true },
      { type: "table", headers: ["Endpoint", "Purpose"], colWidths: [1.55, 1.95], rows: [
        ["GET /v1/search?q=&page=", "Full-text faceted search (Search Index)."],
        ["POST /v1/cart/items", "Updates shopping cart (fast KV store)."],
        ["POST /v1/orders", "Idempotent checkout (Inventory + Payment Saga)."],
      ]},
      { type: "heading", text: "Database Design (Best Engine Per Job)", red: true },
      { type: "table", headers: ["Store", "What It Holds"], colWidths: [1.2, 2.3], rows: [
        ["Search Index", "Inverted index for product titles, tags, filters."],
        ["Cart KV (Redis/Dyn)", "High-write temporary carts with TTL."],
        ["Inventory & Orders", "Sharded ACID SQL — atomic `qty >= req` update!"],
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "c8-arch", title: "Case Study 8: E-Commerce - Checkout Saga & Search Architecture", subtitle: "Separate fast cached reads from strongly consistent transactional order & stock updates." },
      { type: "arch", caption: "Illustrative E-Commerce Catalog, Search & Checkout Saga", fullWidth: true, height: 165,
        nodes: [
          { id: "u", x: 15, y: 340, w: 105, h: 250, kind: "client", title: "Shoppers", sub: "Web / Mobile" },
          { id: "gw", x: 165, y: 340, w: 120, h: 250, highlight: true, title: "API Gateway", sub: "Auth + Rate limit" },
          { id: "srch", x: 355, y: 120, w: 150, h: 190, title: "Search Service", sub: "Elasticsearch" },
          { id: "cat", x: 355, y: 380, w: 150, h: 190, kind: "cache", title: "Catalog Cache", sub: "Redis + CDN" },
          { id: "ord", x: 355, y: 640, w: 150, h: 190, highlight: true, title: "Order / Saga Svc", sub: "Idempotent TX" },
          { id: "inv", x: 600, y: 500, w: 155, h: 185, kind: "db", highlight: true, title: "Inventory DB", sub: "ACID atomic hold" },
          { id: "pay", x: 600, y: 740, w: 155, h: 170, title: "Payment Svc", sub: "PSP Adapter" },
          { id: "q", x: 820, y: 400, w: 140, h: 210, kind: "queue", title: "Order Events", sub: "Ship / Notify\nRe-index" },
        ],
        edges: [
          { from: "u", to: "gw" },
          { from: "gw", to: "srch", elbow: "midX", label: "search" },
          { from: "gw", to: "cat", label: "browse" },
          { from: "gw", to: "ord", elbow: "midX", highlight: true, label: "checkout" },
          { from: "ord", to: "inv", elbow: "midX", highlight: true, label: "1. reserve" },
          { from: "ord", to: "pay", elbow: "midX", label: "2. charge" },
          { from: "ord", to: "q", fromSide: "right", toSide: "left", via: [[555, 735], [555, 505]], dashed: true, label: "3. emit" },
          { from: "q", to: "srch", fromSide: "top", toSide: "right", via: [[890, 215]], dashed: true, label: "sync" },
        ],
      },
      { type: "table", fullWidth: true, headers: ["Hot Problem", "Clean Engineering Solution"], colWidths: [1.55, 4.2], rows: [
        ["Flash-Sale Overselling", "Update SQL stock atomically: `UPDATE stock SET qty = qty - 1 WHERE sku = ? AND qty >= 1`. Never read-then-write in app RAM without locking!"],
        ["Abandoned Cart Holds", "Reserve stock temporarily (e.g., 10 min hold) during payment; auto-release if payment fails or times out via Saga compensation."],
        ["Read/Write Separation", "Catalog updates publish CDC events to refresh Elasticsearch & Redis—so 175k read QPS never slow down checkout DB writes."],
      ]},

      // CASE 9: GOOGLE DRIVE
      { type: "pageBreak" },
      { type: "banner", id: "c9-req", title: "Case Study 9: Cloud File Sync / Google Drive-Style (Illustrative)", subtitle: "Chunked delta sync, content deduplication, multi-device notifications & version history." },
      { type: "bullets", items: [
        "**Functional Requirements:** Upload/download files; sync folders across laptop/phone automatically; share permissions; file version history.",
        "**Non-Functional Requirements:** Strong metadata consistency (no lost edits); resume broken uploads; minimal wasted bandwidth on tiny edits; encrypted at rest.",
      ]},
      { type: "calc", title: "Capacity Estimation (Chunked Cloud Storage)", steps: [
        "10M DAU x 2 files/day x 500 KB avg = 10 TB/day (~3.65 PB/year raw)",
        "4 MB chunking -> tiny edits only re-upload 1 changed chunk (huge savings!)",
        "Dedup hashing (SHA-256) cuts duplicate uploads across users significantly.",
        "Sync notifications -> lightweight WebSocket / long-poll to connected devices.",
      ]},
      { type: "colBreak" },
      { type: "heading", text: "API Design", red: true },
      { type: "table", headers: ["Endpoint", "Purpose"], colWidths: [1.55, 1.95], rows: [
        ["POST /v1/files/upload-plan", "Client sends chunk SHA-256 list -> returns ONLY missing chunks + presigned URLs!"],
        ["POST /v1/files/commit", "Saves new version linking ordered chunk IDs."],
        ["GET /v1/changes?cursor=", "Delta feed of remote edits since last sync."],
      ]},
      { type: "heading", text: "Metadata Schema (ACID SQL)", red: true },
      { type: "table", headers: ["Table", "Core Columns"], colWidths: [1.1, 2.4], rows: [
        ["files", "`file_id`, `parent_folder`, `name`, `latest_ver`, `acl`."],
        ["file_versions", "`file_id`, `version`, `ordered_chunk_hashes[]`, `ts`."],
        ["blocks", "`chunk_hash` (PK), `object_key`, `size_bytes`, `ref_count`."],
      ]},

      { type: "pageBreak" },
      { type: "banner", id: "c9-arch", title: "Case Study 9: Cloud Drive - Block Chunking & Multi-Device Sync", subtitle: "Clients talk metadata to APIs, transfer changed 4 MB chunks directly to Object Storage, and receive instant sync nudges." },
      { type: "arch", caption: "Illustrative Delta-Sync Cloud Drive Architecture", fullWidth: true, height: 165,
        nodes: [
          { id: "d1", x: 15, y: 150, w: 120, h: 200, kind: "client", title: "Laptop Client", sub: "Watcher + Chunker" },
          { id: "d2", x: 15, y: 560, w: 120, h: 200, kind: "client", title: "Phone Client", sub: "Receives delta" },
          { id: "api", x: 205, y: 200, w: 165, h: 240, highlight: true, title: "Block/Meta API", sub: "Diffs chunk hashes\nIssues presigned URLs" },
          { id: "not", x: 225, y: 560, w: 155, h: 200, title: "Sync Notifier", sub: "WS / Long-poll\n'changes ready'" },
          { id: "mdb", x: 465, y: 140, w: 175, h: 230, kind: "db", highlight: true, title: "Metadata DB", sub: "ACID versions &\nfolder tree / ACL" },
          { id: "q", x: 465, y: 560, w: 175, h: 200, kind: "queue", title: "Change Queue", sub: "Fan-out to devices" },
          { id: "blk", x: 745, y: 250, w: 205, h: 320, kind: "store", highlight: true, title: "Block Store (S3/R2)", sub: "Immutable 4 MB chunks\nEncrypted + Deduplicated" },
        ],
        edges: [
          { from: "d1", to: "api", label: "hashes" },
          { from: "api", to: "mdb", label: "version" },
          { from: "d1", to: "blk", fromSide: "top", toSide: "top", via: [[75, 70], [847, 70]], highlight: true, label: "PUT missing chunks only" },
          { from: "mdb", to: "q", dashed: true, label: "committed" },
          { from: "q", to: "not" },
          { from: "not", to: "d2", highlight: true, label: "nudge" },
          { from: "d2", to: "blk", fromSide: "bottom", toSide: "bottom", via: [[75, 855], [847, 855]], dashed: true, label: "GET changed chunk" },
        ],
      },
      { type: "table", fullWidth: true, headers: ["Critical Design Point", "Why It Works"], colWidths: [1.55, 4.2], rows: [
        ["Delta Sync & Versioning", "Because chunks are immutable and content-addressed, saving version 2 of a 100 MB slide deck with 1 edited page uploads only **one 4 MB chunk**—and version 1 stays intact for instant rollback!"],
        ["Conflict Resolution", "Include optimistic version numbers (`expectedVersion`). If Laptop and Phone edit offline simultaneously, accept the first and save the second as `filename (conflict copy)`—never silently overwrite user work."],
        ["Offline & Low-Bandwidth", "Local SQLite index on the device compares modification time & hash before scanning; compression before encryption saves bandwidth on text/documents."],
      ]},
    ],
  },
];
