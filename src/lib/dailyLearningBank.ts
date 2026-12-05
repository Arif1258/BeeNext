export type LearningSubject =
  | "Operating Systems"
  | "Computer Networks"
  | "Object-Oriented Programming (OOPs)"
  | "DBMS"
  | "Databases"
  | "JavaScript"
  | "React.js"
  | "Node.js"
  | "Express.js";

export interface DailyLearningQuestion {
  id: string;
  subject: LearningSubject;
  question: string;
  answer: string;
  keyPoints: string[];
}

export const DAILY_LEARNING_BANK: DailyLearningQuestion[] = [
  // ======================== Operating Systems (6) ========================
  {
    id: "os-process-vs-thread",
    subject: "Operating Systems",
    question: "What is the difference between a process and a thread, and how do they share resources?",
    answer:
      "A process is an independent program in execution with its own isolated virtual address space, file descriptors, and system resources. A thread is the smallest unit of CPU execution inside a process; multiple threads of the same process share the code, heap, and open files while maintaining separate stacks and registers.",
    keyPoints: [
      "Process creation and context switching are heavier because memory mappings (page tables and TLB) must switch.",
      "Threads communicate quickly via shared memory, which requires synchronization primitives such as mutexes or semaphores.",
      "A crash in one process typically does not bring down others, whereas an unhandled error in one thread can terminate the entire process.",
    ],
  },
  {
    id: "os-deadlock-conditions",
    subject: "Operating Systems",
    question: "What are the four Coffman conditions required for a deadlock, and how can an OS prevent them?",
    answer:
      "A deadlock occurs when a set of processes are permanently blocked waiting for resources held by each other. All four Coffman conditions must hold simultaneously: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.",
    keyPoints: [
      "Mutual Exclusion: At least one resource must be non-shareable at a time.",
      "Hold and Wait: A process holds at least one resource while waiting for others; prevented by requesting all resources upfront.",
      "No Preemption: Resources cannot be forcibly taken away until voluntarily released.",
      "Circular Wait: A closed cycle of waiting processes exists; prevented in practice by enforcing a strict global resource ordering.",
    ],
  },
  {
    id: "os-virtual-memory-paging",
    subject: "Operating Systems",
    question: "How do virtual memory and paging work together, and what causes a page fault?",
    answer:
      "Virtual memory gives each process the illusion of a large, contiguous private address space independent of physical RAM size. Paging divides virtual memory into fixed-size pages and physical RAM into equal-sized frames, mapped via per-process page tables and cached in the TLB.",
    keyPoints: [
      "The MMU translates virtual addresses to physical frames on every memory access using the TLB and page table.",
      "A page fault occurs when a process accesses a valid virtual page that is currently not loaded in physical RAM (marked invalid in the page table).",
      "Excessive paging back and forth with disk—known as thrashing—severely degrades CPU utilization when working sets exceed RAM.",
    ],
  },
  {
    id: "os-mutex-vs-semaphore",
    subject: "Operating Systems",
    question: "When should you use a mutex versus a semaphore in concurrent programming?",
    answer:
      "A mutex is a locking mechanism with strict ownership used to ensure mutual exclusion over a critical section—only the thread that acquired the lock can release it. A semaphore is a signaling integer counter used to coordinate access across one or multiple identical resource slots, and any thread may signal it.",
    keyPoints: [
      "Use a mutex to protect shared state where only one thread may enter at a time.",
      "Use a counting semaphore to limit concurrent access to N resources (such as a connection pool) or to synchronize execution order between threads.",
      "Mutexes support priority inheritance in many OS kernels to mitigate priority inversion; binary semaphores generally do not.",
    ],
  },
  {
    id: "os-cpu-scheduling-algorithms",
    subject: "Operating Systems",
    question: "How do Round Robin and Shortest Job First (SJF) scheduling compare in responsiveness and throughput?",
    answer:
      "Shortest Job First minimizes average waiting time by running the shortest burst first, making it optimal for turnaround time, though it risks starving long jobs and requires knowing burst lengths. Round Robin assigns every ready process a fixed time quantum in cyclic order, ensuring fairness and predictable response times for interactive systems.",
    keyPoints: [
      "If the Round Robin time quantum is too small, frequent context switches waste CPU cycles.",
      "If the time quantum is too large, Round Robin degenerates into First-Come, First-Served (FCFS).",
      "Modern OS schedulers (like Linux CFS) combine fairness, dynamic priorities, and starvation prevention.",
    ],
  },
  {
    id: "os-user-vs-kernel-mode",
    subject: "Operating Systems",
    question: "Why do operating systems separate User Mode and Kernel Mode, and how does a transition happen?",
    answer:
      "Separating User Mode and Kernel Mode protects hardware integrity and process isolation by restricting unprivileged applications from executing privileged CPU instructions or directly accessing hardware and kernel memory. Switching from User Mode to Kernel Mode occurs intentionally through system calls, or involuntarily via hardware interrupts and CPU exceptions.",
    keyPoints: [
      "Privileged instructions (modifying page tables, I/O port access, disabling interrupts) are blocked in User Mode.",
      "A system call executes a trap instruction that saves user registers, switches to the kernel stack, and jumps to a validated kernel handler.",
      "Minimizing unnecessary user-kernel transitions (e.g., via buffered I/O or batching) noticeably improves application performance.",
    ],
  },

  // ======================== Computer Networks (6) ========================
  {
    id: "cn-tcp-vs-udp",
    subject: "Computer Networks",
    question: "What are the key differences between TCP and UDP, and where is each preferred?",
    answer:
      "TCP is a connection-oriented, reliable transport protocol providing ordered byte streams, error recovery, flow control, and congestion control. UDP is connectionless and lightweight, sending independent datagrams without delivery guarantees or retransmission overhead.",
    keyPoints: [
      "TCP is ideal when accuracy matters more than raw latency, such as HTTP/HTTPS web traffic, file transfers, and database connections.",
      "UDP is preferred for real-time audio/video streaming, online gaming, and DNS lookups where occasional packet loss is preferable to retransmission delays.",
      "TCP uses a three-way handshake to establish state and sequence numbers to reorder packets; UDP starts transmitting immediately.",
    ],
  },
  {
    id: "cn-tcp-three-way-handshake",
    subject: "Computer Networks",
    question: "Explain the TCP three-way handshake and why a two-way handshake is insufficient.",
    answer:
      "TCP establishes a full-duplex connection using SYN, SYN-ACK, and ACK packets so both client and server agree on initial sequence numbers and confirm bidirectional reachability. A two-way handshake cannot verify that the client received the server's sequence number or protect against delayed duplicate connection requests.",
    keyPoints: [
      "Step 1 (SYN): Client sends a segment with its Initial Sequence Number (ISN).",
      "Step 2 (SYN-ACK): Server acknowledges the client's SYN and sends its own ISN.",
      "Step 3 (ACK): Client acknowledges the server's ISN, after which application data can flow safely.",
    ],
  },
  {
    id: "cn-dns-resolution",
    subject: "Computer Networks",
    question: "Walk through what happens during DNS resolution when you enter a domain name in a browser.",
    answer:
      "DNS translates a human-readable hostname into an IP address through a hierarchical, cached lookup. The browser first checks local caches, then asks a recursive DNS resolver, which walks Root, Top-Level Domain (TLD), and Authoritative nameservers if the record is not already cached.",
    keyPoints: [
      "Local lookups inspect browser cache, OS DNS cache, and the local hosts file before sending network traffic.",
      "Iterative queries from the recursive resolver target Root (.), TLD (e.g., .com), and finally the domain's Authoritative server.",
      "Time-To-Live (TTL) controls how long resolvers and clients cache DNS records before re-fetching.",
    ],
  },
  {
    id: "cn-https-tls-handshake",
    subject: "Computer Networks",
    question: "How does HTTPS secure communication using TLS, and why are both asymmetric and symmetric encryption used?",
    answer:
      "HTTPS runs HTTP inside an encrypted TLS channel that provides confidentiality, data integrity, and server authentication. TLS uses asymmetric (public-key) cryptography during the handshake to authenticate the server and safely exchange session keys, then switches to fast symmetric encryption for all application data.",
    keyPoints: [
      "The server proves its identity using an X.509 digital certificate signed by a trusted Certificate Authority (CA).",
      "Asymmetric algorithms (like RSA or ECDHE) are computationally expensive, so they are only used during key agreement and verification.",
      "Symmetric ciphers (like AES-GCM or ChaCha20) encrypt bulk traffic efficiently with integrity checks via authentication tags.",
    ],
  },
  {
    id: "cn-http-methods-idempotency",
    subject: "Computer Networks",
    question: "What does idempotency mean in HTTP, and which HTTP methods are safe and idempotent?",
    answer:
      "An HTTP method is idempotent if making multiple identical requests has the same server state effect as making the request once. A method is safe if it only retrieves data without modifying server state.",
    keyPoints: [
      "GET, HEAD, and OPTIONS are both safe and idempotent.",
      "PUT and DELETE are idempotent (replacing or deleting the same resource repeatedly leaves the same end state) but not safe.",
      "POST is neither safe nor idempotent because repeated submissions typically create duplicate resources or actions.",
    ],
  },
  {
    id: "cn-osi-vs-tcpip",
    subject: "Computer Networks",
    question: "How does the 7-layer OSI model map to the practical 4-layer TCP/IP model?",
    answer:
      "The OSI model is a conceptual 7-layer networking framework (Physical, Data Link, Network, Transport, Session, Presentation, Application), whereas TCP/IP condenses these into 4 practical layers used on the modern internet: Network Access, Internet, Transport, and Application.",
    keyPoints: [
      "OSI's Application, Presentation, and Session layers collapse into TCP/IP's Application layer (HTTP, DNS, SMTP).",
      "Transport (TCP/UDP) and Internet/Network (IP, ICMP) retain distinct responsibilities for end-to-end delivery versus host-to-host routing.",
      "Physical signaling and MAC framing combine into the Network Access (Link) layer in TCP/IP.",
    ],
  },

  // ======================== Object-Oriented Programming (OOPs) (6) ========================
  {
    id: "oops-four-pillars",
    subject: "Object-Oriented Programming (OOPs)",
    question: "What are the four pillars of Object-Oriented Programming and the purpose of each?",
    answer:
      "The four pillars of OOP are Encapsulation, Abstraction, Inheritance, and Polymorphism. Together they help organize complex software into modular, reusable, and maintainable components with well-defined boundaries.",
    keyPoints: [
      "Encapsulation bundles data and methods together while hiding internal state behind controlled interfaces.",
      "Abstraction exposes only essential behavior to callers while concealing underlying implementation details.",
      "Inheritance enables hierarchical code reuse by deriving specialized classes from general base classes.",
      "Polymorphism allows one interface or base reference to behave differently depending on the runtime object or parameter signature.",
    ],
  },
  {
    id: "oops-compile-vs-runtime-polymorphism",
    subject: "Object-Oriented Programming (OOPs)",
    question: "Distinguish between compile-time polymorphism and runtime polymorphism.",
    answer:
      "Compile-time (static) polymorphism resolves which method or operator to invoke during compilation—typically through method or operator overloading. Runtime (dynamic) polymorphism resolves the call at execution time via method overriding and virtual dispatch based on the actual object instance.",
    keyPoints: [
      "Method overloading requires different parameter counts, types, or order within the same scope.",
      "Method overriding keeps the exact same signature in a subclass to specialize parent behavior.",
      "Runtime polymorphism enables open-closed designs where new subclasses plug into existing code without modifying callers.",
    ],
  },
  {
    id: "oops-abstract-vs-interface",
    subject: "Object-Oriented Programming (OOPs)",
    question: "When should you prefer an interface over an abstract class?",
    answer:
      "Use an interface to define a pure behavioral contract that unrelated classes can implement, especially when a class needs to adopt multiple capabilities. Use an abstract class when closely related classes share common state, constructors, or partial default implementation.",
    keyPoints: [
      "Classes in single-inheritance languages can implement many interfaces but extend only one abstract class.",
      "Abstract classes can hold instance fields and non-public helper methods to share internal logic across subclasses.",
      "Programming to interfaces reduces coupling and simplifies mocking during unit testing.",
    ],
  },
  {
    id: "oops-composition-vs-inheritance",
    subject: "Object-Oriented Programming (OOPs)",
    question: "Why is 'favor composition over inheritance' a widely recommended OOP principle?",
    answer:
      "Inheritance creates a tight compile-time 'is-a' coupling between parent and child classes, meaning changes to a superclass can unintentionally break subclasses. Composition models a flexible 'has-a' relationship by assembling small, focused objects at runtime.",
    keyPoints: [
      "Composition avoids fragile deep inheritance hierarchies and the diamond problem.",
      "Behaviors encapsulated in composed objects can be swapped dynamically at runtime.",
      "Reserve inheritance for genuine subtype relationships where Liskov Substitution strictly holds.",
    ],
  },
  {
    id: "oops-solid-principles",
    subject: "Object-Oriented Programming (OOPs)",
    question: "Summarize the SOLID principles and why they matter in software design.",
    answer:
      "SOLID is an acronym for five design guidelines—Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion—aimed at reducing tight coupling and making systems easier to test, extend, and refactor safely.",
    keyPoints: [
      "Single Responsibility & Interface Segregation keep classes and contracts small and focused on one reason to change.",
      "Open/Closed & Liskov Substitution ensure new extensions work seamlessly without breaking existing callers.",
      "Dependency Inversion decouples high-level business rules from low-level implementation details via abstractions.",
    ],
  },
  {
    id: "oops-encapsulation-vs-abstraction",
    subject: "Object-Oriented Programming (OOPs)",
    question: "How does encapsulation differ from abstraction if both involve hiding details?",
    answer:
      "Abstraction is a design-level concept focused on what an object does by exposing only essential operations and hiding complexity. Encapsulation is the implementation mechanism that binds data with methods and restricts direct access to internal state using access modifiers.",
    keyPoints: [
      "Abstraction simplifies the external mental model for consumers (for example, a PaymentProcessor contract).",
      "Encapsulation protects invariants so internal fields cannot be put into invalid states directly by callers.",
      "Encapsulation is often used to enforce abstraction cleanly in code.",
    ],
  },

  // ======================== DBMS (6) ========================
  {
    id: "dbms-acid-properties",
    subject: "DBMS",
    question: "What are the ACID properties of a database transaction?",
    answer:
      "ACID guarantees reliable transaction processing in relational DBMSs even under concurrency or system failures. It stands for Atomicity, Consistency, Isolation, and Durability.",
    keyPoints: [
      "Atomicity: A transaction is all-or-nothing; partial changes are rolled back on failure.",
      "Consistency: Every committed transaction moves the database from one valid state satisfying all constraints to another.",
      "Isolation: Concurrent transactions execute without interfering with each other's intermediate uncommitted effects.",
      "Durability: Once committed, changes survive power loss or crashes via write-ahead logs (WAL).",
    ],
  },
  {
    id: "dbms-normalization-1nf-to-bcnf",
    subject: "DBMS",
    question: "What is database normalization, and what distinguish 1NF, 2NF, 3NF, and BCNF?",
    answer:
      "Normalization is the systematic decomposition of tables to eliminate data redundancy and insert, update, and delete anomalies. Each normal form progressively tightens rules on attribute dependencies.",
    keyPoints: [
      "1NF: Columns hold atomic values with no repeating groups or nested arrays.",
      "2NF: In 1NF and every non-key attribute depends on the whole candidate key (no partial dependencies).",
      "3NF: In 2NF and no non-key attribute depends transitively on a candidate key.",
      "BCNF: Every functional determinant must be a superkey, resolving edge cases left by 3NF.",
    ],
  },
  {
    id: "dbms-isolation-levels",
    subject: "DBMS",
    question: "Explain the four SQL transaction isolation levels and the anomalies they prevent.",
    answer:
      "SQL defines four isolation levels trading concurrency performance against read consistency: Read Uncommitted, Read Committed, Repeatable Read, and Serializable. Higher isolation prevents dirty reads, non-repeatable reads, and phantom reads.",
    keyPoints: [
      "Read Committed prevents dirty reads (reading uncommitted changes) but allows non-repeatable reads.",
      "Repeatable Read ensures re-reading the same row within a transaction yields consistent values; PostgreSQL's MVCC snapshot also prevents phantoms here.",
      "Serializable guarantees behavior equivalent to sequential execution, preventing all concurrency anomalies at the cost of higher contention or retries.",
    ],
  },
  {
    id: "dbms-primary-vs-candidate-vs-foreign-key",
    subject: "DBMS",
    question: "How do super key, candidate key, primary key, and foreign key differ in a relational schema?",
    answer:
      "A super key is any set of columns that uniquely identifies a row, whereas a candidate key is a minimal super key with no redundant columns. The primary key is the single candidate key chosen as the table's main identifier, and a foreign key references a primary or unique key in another table to enforce referential integrity.",
    keyPoints: [
      "A table can have multiple candidate keys (e.g., userId and email), but only one primary key.",
      "Primary keys cannot contain NULL values; alternate candidate keys marked UNIQUE normally enforce uniqueness.",
      "Foreign keys prevent orphaned records through cascading or restricted delete/update rules.",
    ],
  },
  {
    id: "dbms-clustered-vs-nonclustered-index",
    subject: "DBMS",
    question: "Compare a clustered index and a non-clustered index in relational DBMSs.",
    answer:
      "A clustered index defines the physical storage order of the table's data rows themselves, meaning a table can have at most one clustered index. A non-clustered index is a separate lookup structure containing sorted index keys paired with pointers back to the underlying table rows.",
    keyPoints: [
      "Range scans on a clustered index are fast because adjacent keys are stored contiguously on disk.",
      "Non-clustered indexes allow multiple fast search paths on secondary columns, though non-covering queries require an extra lookup to fetch full rows.",
      "Every additional index speeds up reads while adding overhead to inserts, updates, and deletes.",
    ],
  },
  {
    id: "dbms-where-vs-having",
    subject: "DBMS",
    question: "What is the difference between the WHERE and HAVING clauses in SQL?",
    answer:
      "WHERE filters individual rows before any grouping or aggregation takes place, whereas HAVING filters grouped results after GROUP BY and aggregate functions have been computed.",
    keyPoints: [
      "Aggregate functions like COUNT, SUM, or AVG cannot appear in a WHERE clause.",
      "Filtering early with WHERE reduces the number of rows entering GROUP BY, improving query performance and index usage.",
      "HAVING should only express conditions that depend on aggregated group values.",
    ],
  },

  // ======================== Databases (6) ========================
  {
    id: "db-sql-vs-nosql",
    subject: "Databases",
    question: "When would you choose a relational (SQL) database over a NoSQL database, or vice versa?",
    answer:
      "Relational databases excel at structured data with clear relationships, complex joins, ad-hoc queries, and strict ACID transactions. NoSQL databases (document, key-value, wide-column, graph) trade relational joins for flexible schemas, massive horizontal scalability, and high write throughput.",
    keyPoints: [
      "Choose SQL for financial systems, inventory, relational analytics, and workloads needing strong consistency.",
      "Choose NoSQL for rapidly evolving schemas, high-volume event logs, caching, or geo-distributed user sessions.",
      "Many production systems use polyglot persistence—combining PostgreSQL for core transactions with Redis or document stores for caching and specialized access patterns.",
    ],
  },
  {
    id: "db-cap-theorem",
    subject: "Databases",
    question: "Explain the CAP theorem and what it implies for distributed databases.",
    answer:
      "The CAP theorem states that in a distributed data store experiencing a network partition (P), the system must choose between Consistency (C)—every read sees the most recent write—and Availability (A)—every non-failing node returns a response, even if potentially stale.",
    keyPoints: [
      "Network partitions are unavoidable in distributed systems, so practical databases are fundamentally CP or AP during failures.",
      "PACELC extends CAP: even when there is no partition (E), systems still balance Latency (L) against Consistency (C).",
      "Strong consistency adds coordination round-trips, whereas eventual consistency lowers latency at the expense of temporary staleness.",
    ],
  },
  {
    id: "db-sharding-vs-replication",
    subject: "Databases",
    question: "How do database replication and sharding solve different scaling bottlenecks?",
    answer:
      "Replication copies the same dataset across multiple nodes to improve high availability, fault tolerance, and read scalability. Sharding splits a large dataset horizontally across distinct servers (shards) so each node stores only a subset of rows, scaling both storage capacity and write throughput.",
    keyPoints: [
      "Read replicas absorb read-heavy traffic, though asynchronous replication introduces slight replication lag.",
      "Sharding requires choosing a shard key carefully; a poor shard key creates uneven data hotspots.",
      "Cross-shard queries and distributed transactions are noticeably more complex than single-node operations.",
    ],
  },
  {
    id: "db-btree-indexing",
    subject: "Databases",
    question: "Why do most databases use B-Trees or B+ Trees for indexing instead of hash tables?",
    answer:
      "B-Trees and B+ Trees keep keys sorted in balanced, high-fanout disk blocks, supporting fast equality lookups, prefix searches, sorting, and range queries in logarithmic disk I/Os. Hash indexes only support exact equality lookups and cannot evaluate range operators or ORDER BY efficiently.",
    keyPoints: [
      "High branching factor keeps tree depth shallow (often 3–4 levels even for millions of rows).",
      "In B+ Trees, all record pointers reside in linked leaf nodes, making sequential range scans extremely cache- and disk-friendly.",
      "Balanced structure guarantees predictable worst-case lookup performance as data grows.",
    ],
  },
  {
    id: "db-n-plus-one-problem",
    subject: "Databases",
    question: "What is the N+1 query problem in data-driven applications and how do you eliminate it?",
    answer:
      "The N+1 problem happens when an application fetches a list of N parent records in one query, then runs N separate database queries inside a loop to load related child data for each parent. It is eliminated by fetching relations upfront in bulk.",
    keyPoints: [
      "Use SQL JOINs or eager loading (include / batch IN queries) so 1 parent query + 1 child query (or a single JOIN) replaces N+1 round-trips.",
      "ORMs often trigger N+1 silently through lazy-loaded relationships during serialization.",
      "GraphQL resolvers address N+1 using batching mechanisms like DataLoader.",
    ],
  },
  {
    id: "db-connection-pooling",
    subject: "Databases",
    question: "Why is database connection pooling critical in web applications?",
    answer:
      "Opening a database connection involves TCP handshakes, TLS negotiation, authentication, and server process/thread allocation, making per-request connections slow and resource-heavy. A connection pool maintains reusable warm connections that requests borrow and return quickly.",
    keyPoints: [
      "Bounding pool size prevents traffic spikes from exhausting database memory and CPU with thousands of idle connections.",
      "Serverless environments benefit from external poolers (such as PgBouncer or Neon pooler) to multiplex short-lived functions safely.",
      "Releasing connections back reliably in finally blocks prevents connection leaks under errors.",
    ],
  },

  // ======================== JavaScript (6) ========================
  {
    id: "js-event-loop-microtasks",
    subject: "JavaScript",
    question: "How does the JavaScript Event Loop prioritize microtasks versus macrotasks?",
    answer:
      "JavaScript executes code on a single main thread using a call stack and event queues. After each synchronous script or macrotask (such as setTimeout or UI events) empties the call stack, the Event Loop drains the entire microtask queue (Promise callbacks and queueMicrotask) before starting the next macrotask or rendering frame.",
    keyPoints: [
      "Promise .then/.catch/.finally handlers and await continuations run as microtasks immediately after the current stack finishes.",
      "Macrotasks (setTimeout, setInterval, DOM/network callbacks) execute one per event loop tick after microtasks drain.",
      "Continuously queuing microtasks inside microtasks can starve timers and browser rendering.",
    ],
  },
  {
    id: "js-closures",
    subject: "JavaScript",
    question: "What is a closure in JavaScript, and what are its practical uses and memory considerations?",
    answer:
      "A closure is formed when an inner function remembers and retains access to variables from its outer lexical scope even after the outer function has finished executing. Closures underpin data privacy, function factories, memoization, and event handlers.",
    keyPoints: [
      "Closures capture variable bindings by reference, not static snapshots at creation time.",
      "They allow private state encapsulation without exposing variables globally.",
      "Holding references to large objects inside long-lived closures can prevent garbage collection if not cleaned up.",
    ],
  },
  {
    id: "js-hoisting-tdz",
    subject: "JavaScript",
    question: "How does hoisting differ across var, let, const, and function declarations?",
    answer:
      "During the creation phase of an execution context, declarations are registered in memory before code runs. Function declarations are hoisted with their full body, var declarations are hoisted and initialized to undefined, while let and const are hoisted without initialization and stay in the Temporal Dead Zone (TDZ) until evaluated.",
    keyPoints: [
      "Accessing a let or const variable before its declaration line throws a ReferenceError due to the TDZ.",
      "var is function-scoped (or global-scoped), whereas let and const are strictly block-scoped.",
      "Function expressions follow the hoisting rules of the variable keyword (var, let, or const) assigned to them.",
    ],
  },
  {
    id: "js-this-binding",
    subject: "JavaScript",
    question: "How is the value of this determined in regular functions versus arrow functions?",
    answer:
      "In regular functions, this is dynamically determined at call time based on how the function is invoked (object method, standalone call, new constructor, or explicit call/apply/bind). Arrow functions do not have their own this; instead, they inherit this lexically from the enclosing scope where they were defined.",
    keyPoints: [
      "In strict mode, an unbound regular function call sets this to undefined instead of the global object.",
      "bind permanently attaches a this context to a regular function, whereas call and apply invoke it immediately.",
      "Avoid arrow functions for object methods or constructors when dynamic instance binding is required.",
    ],
  },
  {
    id: "js-prototypal-inheritance",
    subject: "JavaScript",
    question: "Explain prototypal inheritance and how the prototype chain resolves property lookups.",
    answer:
      "In JavaScript, objects inherit properties and methods directly from other objects via an internal prototype link rather than classical class blueprints. When a property is accessed on an object and not found directly on it, the engine walks up the prototype chain until it finds the property or reaches null.",
    keyPoints: [
      "ES6 class syntax is cleaner syntactic sugar built on top of prototypes and constructor functions.",
      "Sharing methods on a prototype saves memory because every instance points to the same method reference.",
      "Shadowing occurs when an instance defines an own property with the same name as one higher up the prototype chain.",
    ],
  },
  {
    id: "js-debounce-vs-throttle",
    subject: "JavaScript",
    question: "When would you use debouncing instead of throttling for event handling?",
    answer:
      "Debouncing delays executing a function until a quiet period has passed since the last event, making it ideal for actions that should wait for a user to pause (like search autocomplete). Throttling limits execution to at most once every fixed interval, suited for continuous updates like scroll progress or resize tracking.",
    keyPoints: [
      "Debouncing resets its timer on every rapid trigger; rapid bursts produce a single final execution.",
      "Throttling guarantees steady periodic updates while user input continues.",
      "Both reduce redundant API requests and expensive DOM work.",
    ],
  },

  // ======================== React.js (6) ========================
  {
    id: "react-virtual-dom-reconciliation",
    subject: "React.js",
    question: "How do the Virtual DOM and React's reconciliation (Fiber) algorithm optimize UI updates?",
    answer:
      "The Virtual DOM is a lightweight JavaScript object tree representing the desired UI. When state changes, React creates a new virtual tree, diffs it against the previous one using heuristics (such as element types and keys) inside its Fiber architecture, and batches only the minimal necessary mutations to the real browser DOM.",
    keyPoints: [
      "Assuming elements of different types produce different subtrees cuts diffing complexity from cubic to linear time.",
      "Stable key props let React identify moved, inserted, or deleted list items without unnecessarily remounting nodes.",
      "React Fiber breaks rendering work into interruptible units so urgent user interactions stay responsive.",
    ],
  },
  {
    id: "react-keys-lists",
    subject: "React.js",
    question: "Why should array indices generally not be used as key props in dynamic React lists?",
    answer:
      "Keys tell React which list item corresponds to which component instance across renders. If items are inserted, removed, or reordered, array indices shift for remaining items, causing React to reuse the wrong component state or DOM nodes (such as uncontrolled input values).",
    keyPoints: [
      "Always prefer unique, persistent IDs from your data as list keys.",
      "Index keys are safe only when the list is static, never reordered, and never filtered or prepended.",
      "Incorrect keys lead to subtle UI bugs and unnecessary re-renders.",
    ],
  },
  {
    id: "react-useeffect-lifecycle",
    subject: "React.js",
    question: "How does useEffect work with its dependency array and cleanup function?",
    answer:
      "useEffect synchronizes a component with external systems (network subscriptions, timers, DOM listeners) after React commits updates to the screen. It re-runs whenever any value in its dependency array changes by Object.is comparison, executing the previous cleanup function right before running the new effect or unmounting.",
    keyPoints: [
      "An empty dependency array runs the effect once on mount and runs cleanup on unmount.",
      "Omitting the dependency array runs the effect after every render; stale closures occur when referenced reactive values are left out of dependencies.",
      "Use cleanup functions to abort stale fetches, clear timers, and unsubscribe listeners to prevent memory leaks and race conditions.",
    ],
  },
  {
    id: "react-state-vs-props-vs-ref",
    subject: "React.js",
    question: "Compare state, props, and useRef in React components.",
    answer:
      "Props are read-only inputs passed from a parent component to configure a child. State is mutable data owned by a component whose updates trigger a re-render. A ref (useRef) holds a mutable value across renders—commonly a DOM reference or timer ID—without triggering re-renders when updated.",
    keyPoints: [
      "Updating props requires the parent component to pass new values down.",
      "State updates are asynchronous/batched by React and schedule a new render pass.",
      "Reading or mutating refs during the render body breaks purity; update refs inside event handlers or effects.",
    ],
  },
  {
    id: "react-controlled-vs-uncontrolled",
    subject: "React.js",
    question: "What is the difference between controlled and uncontrolled form components in React?",
    answer:
      "In a controlled component, React state is the single source of truth for the input's value, updated via onChange handlers on every edit. In an uncontrolled component, the DOM node manages its own internal state, and React reads the value on demand using a ref.",
    keyPoints: [
      "Controlled inputs make instant validation, conditional disabling, and synchronized fields straightforward.",
      "Uncontrolled inputs reduce per-keystroke re-renders for simple or third-party-managed forms.",
      "Do not switch an input between undefined and defined values dynamically, or React will warn about changing control mode.",
    ],
  },
  {
    id: "react-memoization-hooks",
    subject: "React.js",
    question: "When is it appropriate to use React.memo, useMemo, and useCallback?",
    answer:
      "React.memo skips re-rendering a component when its props are shallowly equal; useMemo caches an expensive computed value; and useCallback preserves function reference identity across renders. Use them when profiling reveals real performance bottlenecks or when passing callbacks/objects into memoized child components or effect dependencies.",
    keyPoints: [
      "Overusing memoization adds comparison overhead and code complexity for negligible gains on lightweight UI.",
      "Passing a fresh inline object or function to a React.memo child defeats memoization unless wrapped with useMemo or useCallback.",
      "Moving state down or lifting static JSX elements up often prevents unnecessary renders more cleanly than memoization.",
    ],
  },

  // ======================== Node.js (6) ========================
  {
    id: "node-event-driven-nonblocking",
    subject: "Node.js",
    question: "Why can Node.js handle thousands of concurrent I/O connections using a single JavaScript thread?",
    answer:
      "Node.js pairs the V8 JavaScript engine with libuv, delegating network and file I/O to asynchronous OS kernel primitives (like epoll or kqueue) and a background worker pool. While I/O waits externally, the main event loop stays free to serve other requests, invoking callbacks once operations complete.",
    keyPoints: [
      "Node.js excels at I/O-bound workloads (APIs, real-time messaging, proxies) with low per-connection memory overhead.",
      "CPU-intensive synchronous tasks (heavy cryptography, image encoding, giant loops) block the single event loop for all users.",
      "Offload heavy CPU computation to Worker Threads or dedicated background queues.",
    ],
  },
  {
    id: "node-libuv-thread-pool",
    subject: "Node.js",
    question: "What tasks run in Node.js's libuv thread pool versus directly on OS async I/O?",
    answer:
      "Network socket I/O (HTTP, TCP, UDP) uses non-blocking OS polling directly without touching the libuv thread pool. Blocking or OS-inconsistent operations—such as filesystem calls, DNS lookup, compression (zlib), and heavy crypto functions—are dispatched to the libuv thread pool (4 threads by default).",
    keyPoints: [
      "Pool size can be tuned via UV_THREADPOOL_SIZE up to system limits when file or crypto concurrency bottlenecks occur.",
      "Understanding this split explains why slow disk or DNS lookups can contend on the thread pool even if network sockets remain responsive.",
      "Worker Threads run isolated V8 instances for JavaScript CPU work, whereas the libuv pool serves native C++ async bindings.",
    ],
  },
  {
    id: "node-streams-backpressure",
    subject: "Node.js",
    question: "What are Node.js Streams and why is handling backpressure important?",
    answer:
      "Streams process large datasets incrementally chunk by chunk (Readable, Writable, Duplex, Transform) rather than buffering everything into RAM at once. Backpressure occurs when a fast producer emits data faster than a slow consumer (disk or socket) can flush it; pausing reads prevents unbounded memory growth.",
    keyPoints: [
      "Streaming a large file or response keeps memory footprint constant regardless of total file size.",
      "Using stream.pipeline automatically propagates backpressure and handles stream errors and cleanup reliably.",
      "Ignoring backpressure causes buffer bloat and eventual out-of-memory crashes under load.",
    ],
  },
  {
    id: "node-process-nexttick-vs-setimmediate",
    subject: "Node.js",
    question: "How do process.nextTick() and setImmediate() differ in Node.js event loop execution?",
    answer:
      "process.nextTick() queues callbacks to execute immediately after the current operation completes, before the event loop moves to any subsequent phase. setImmediate() schedules callbacks to run in the Check phase of the current or next event loop iteration after I/O polling completes.",
    keyPoints: [
      "Recursive process.nextTick() calls can starve I/O phases entirely because the queue drains before I/O resumes.",
      "Recursive setImmediate() allows I/O callbacks to run cleanly between iterations.",
      "Promise microtasks and nextTick callbacks both execute between event loop phases (nextTick runs ahead of Promises).",
    ],
  },
  {
    id: "node-commonjs-vs-esm",
    subject: "Node.js",
    question: "How do CommonJS and ES Modules (ESM) differ in Node.js?",
    answer:
      "CommonJS (require/module.exports) loads modules synchronously and dynamically at runtime, making it deeply embedded in older Node.js packages. ES Modules (import/export) are the official JavaScript standard, parsed statically before execution, loaded asynchronously, and compatible with tree-shaking.",
    keyPoints: [
      "Static ESM imports enable dead-code elimination by bundlers and catch missing named exports earlier.",
      "CommonJS returns a live reference to the exported object or copied primitive values; ESM exposes live read-only bindings.",
      "Top-level await is supported natively in ESM modules but not in CommonJS.",
    ],
  },
  {
    id: "node-cluster-vs-worker-threads",
    subject: "Node.js",
    question: "When should you use the Node.js cluster module versus worker_threads?",
    answer:
      "The cluster module forks multiple independent Node.js processes—each with its own V8 isolate, event loop, and memory—sharing a listening server port across CPU cores for horizontal throughput. worker_threads spawn lightweight threads within one process that can share SharedArrayBuffer memory for parallel CPU computations.",
    keyPoints: [
      "Use clustering (or a container orchestrator / process manager) to scale HTTP servers across multi-core machines and improve fault isolation.",
      "Use Worker Threads to accelerate CPU-heavy tasks inside a request flow without duplicating process memory overhead.",
      "In containerized deployments, running one Node process per container and scaling replicas externally is often preferred over in-app clustering.",
    ],
  },

  // ======================== Express.js (6) ========================
  {
    id: "express-middleware-pipeline",
    subject: "Express.js",
    question: "How does the Express.js middleware pipeline work, and why does registration order matter?",
    answer:
      "Middleware functions in Express have access to the request object, response object, and the next callback in the request-response cycle. Express executes matching middleware sequentially in the exact order they are registered, meaning authentication, body parsing, or logging must appear before route handlers that depend on them.",
    keyPoints: [
      "Every middleware must either terminate the response (e.g., send JSON/status) or call next()—otherwise the request hangs.",
      "Calling next(err) skips remaining regular middleware and jumps directly to error-handling middleware.",
      "Scoping middleware to specific router paths avoids running unnecessary checks on unrelated routes.",
    ],
  },
  {
    id: "express-error-handling",
    subject: "Express.js",
    question: "How does centralized error-handling middleware work in Express.js?",
    answer:
      "Express identifies error-handling middleware by its four-parameter signature (err, req, res, next) and registers it after all application routes. Whenever synchronous code throws or an async handler passes an error to next(err), Express routes control directly there so responses stay consistent and stack traces stay hidden in production.",
    keyPoints: [
      "Keeping the four parameters intact is mandatory—omitting next turns it into standard middleware that Express will skip during errors.",
      "In Express 4, rejected promises in async handlers must be caught and passed to next(err) (or wrapped via helper) to avoid unhandled rejections.",
      "Centralized error handling standardizes HTTP status codes, logging, and safe client messages.",
    ],
  },
  {
    id: "express-app-use-vs-http-methods",
    subject: "Express.js",
    question: "What is the difference between app.use() and method-specific handlers like app.get() in Express?",
    answer:
      "app.use() mounts middleware for all HTTP methods and matches any path that starts with the specified prefix, making it ideal for shared middleware and sub-routers. Method handlers like app.get() or app.post() match only that exact HTTP verb and the exact route pattern.",
    keyPoints: [
      "app.use('/api', router) matches /api, /api/users, and /api/orders/1, stripping the /api prefix inside the sub-router.",
      "app.get('/api', handler) matches only HTTP GET requests strictly to /api.",
      "Use express.Router() to organize modular feature endpoints cleanly across larger APIs.",
    ],
  },
  {
    id: "express-req-params-query-body",
    subject: "Express.js",
    question: "When should an Express API read inputs from req.params, req.query, versus req.body?",
    answer:
      "req.params extracts required route path segments identifying a specific resource (like user ID), req.query captures optional URL query strings for filtering, sorting, and pagination, and req.body holds structured payloads (JSON or form data) parsed by middleware for creating or updating resources.",
    keyPoints: [
      "Always validate and sanitize inputs across all three sources before touching databases.",
      "express.json() middleware is required to populate req.body for JSON payloads.",
      "GET and DELETE requests should rely on params and query strings rather than expecting a request body.",
    ],
  },
  {
    id: "express-security-best-practices",
    subject: "Express.js",
    question: "What core security practices should you apply to a production Express.js backend?",
    answer:
      "Securing an Express backend combines HTTP hardening headers, strict input validation, rate limiting, proper CORS configuration, and safe authentication/session cookies. Together these defend against common attacks like XSS, CSRF, brute-force logins, and injection vulnerabilities.",
    keyPoints: [
      "Apply security headers (such as via Helmet) and disable the X-Powered-By fingerprint header.",
      "Configure CORS explicitly to trusted origins rather than wildcarding credentials.",
      "Enforce rate limiting on auth endpoints and set HttpOnly, Secure, and SameSite flags on session cookies.",
    ],
  },
  {
    id: "express-cors-preflight",
    subject: "Express.js",
    question: "What triggers a CORS preflight request in Express.js APIs, and how does the server handle it?",
    answer:
      "Browsers enforce the Same-Origin Policy on cross-origin JavaScript requests. Before sending a non-simple request—such as JSON POST, custom Authorization headers, or PUT/DELETE methods—the browser sends an OPTIONS preflight request asking Express which origins, methods, and headers are permitted.",
    keyPoints: [
      "Express responds to OPTIONS with Access-Control-Allow-Origin, Access-Control-Allow-Methods, and Access-Control-Allow-Headers.",
      "When cookies or credentials are included, Access-Control-Allow-Credentials: true requires a specific origin rather than *.",
      "CORS is enforced by browsers, not server-to-server clients like curl, so APIs still require real authentication checks.",
    ],
  },
];

export const DAILY_LEARNING_BANK_BY_ID = new Map<string, DailyLearningQuestion>(
  DAILY_LEARNING_BANK.map((item) => [item.id, item])
);
