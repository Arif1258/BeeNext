export const LLD_ENGINEERING_DOCS = [
  // =========================================================================
  // 07. MULTITHREADING AND CONCURRENCY
  // =========================================================================
  {
    filename: "LLD_07_Multithreading_and_Concurrency.pdf",
    moduleTag: "MODULE 07",
    categoryLabel: "SYSTEM DESIGN - LLD",
    title: "Multithreading and Concurrency",
    subtitle:
      "Thread safety, locks, atomics, memory visibility, deadlock prevention, and concurrency utilities for LLD interviews.",
    summaryTitle: "WHAT THIS GUIDE COVERS",
    keyOutcomes: [
      "Process vs thread & Java thread lifecycle states",
      "Race conditions, synchronized, ReentrantLock & Semaphore",
      "volatile, Java Memory Model happens-before & CAS atomics",
      "Deadlock prevention, thread pools & Producer-Consumer",
    ],
    tocItems: [
      { title: "Processes, Threads & Lifecycle", sectionId: "cc-basics" },
      { title: "Race Conditions & Critical Sections", sectionId: "cc-race" },
      { title: "Locks: synchronized, ReentrantLock & ReadWriteLock", sectionId: "cc-locks" },
      { title: "volatile, JMM & Atomic Variables", sectionId: "cc-jmm" },
      { title: "Deadlock, Livelock & Starvation", sectionId: "cc-deadlock" },
      { title: "Executors & Concurrent Utilities", sectionId: "cc-utils" },
      { title: "Producer-Consumer & Seat Locking", sectionId: "cc-patterns" },
    ],
    blocks: [
      // Page 2: Basics + Lifecycle + Race Conditions
      {
        type: "banner",
        id: "cc-basics",
        title: "1. Processes vs Threads & Java Thread Lifecycle",
        subtitle: "Understanding shared memory explains why concurrency bugs appear in LLD systems.",
        fullWidth: true,
      },
      {
        type: "table",
        headers: ["Aspect", "Process", "Thread"],
        colWidths: [1.0, 1.4, 1.4],
        rows: [
          ["Memory Space", "Isolated virtual address space", "Shares heap/static; own stack & PC"],
          ["Context Switch", "Expensive (TLB/MMU flush)", "Lightweight within same process"],
          ["Communication", "IPC, pipes, sockets", "Shared heap objects (needs sync)"],
          ["Fault Isolation", "Crash usually stays isolated", "Unhandled error can crash process"],
        ],
      },
      {
        type: "state",
        caption: "Java Thread Lifecycle States",
        fullWidth: false,
        height: 92,
        states: [
          { id: "new", x: 90, y: 350, w: 135, label: "NEW" },
          { id: "run", x: 355, y: 350, w: 175, label: "RUNNABLE", highlight: true },
          { id: "blk", x: 645, y: 200, w: 175, label: "BLOCKED" },
          { id: "wt", x: 645, y: 740, w: 200, label: "WAITING / TIMED" },
          { id: "trm", x: 900, y: 350, w: 150, label: "TERMINATED" },
        ],
        transitions: [
          { from: "new", to: "run", label: "start()", labelAt: [215, 285] },
          { from: "run", to: "blk", label: "lock", labelAt: [510, 215] },
          { from: "run", to: "wt", label: "wait/sleep", labelAt: [490, 620] },
          { from: "run", to: "trm", label: "exit", labelAt: [730, 395] },
        ],
      },
      { type: "colBreak" },
      {
        type: "banner",
        id: "cc-race",
        title: "2. Race Conditions & Critical Sections",
        subtitle: "Check-then-act on shared state breaks whenever two threads interleave.",
      },
      {
        type: "text",
        text: "A **race condition** occurs when correctness depends on unpredictable thread scheduling. Even `count++` is **three** steps: read `count`, add `1`, write back. Two threads reading `10` simultaneously both write `11`, losing one update!",
      },
      {
        type: "code",
        title: "Java - Classic Check-Then-Act Booking Bug",
        code: `// UNSAFE: Two threads can both pass available > 0!
if (availableSeats >= qty) {
  // <-- Thread B preempts here & books same seat
  availableSeats -= qty;
  return true;
}

// SAFE: Mutual exclusion makes check + update atomic
synchronized (this) {
  if (availableSeats >= qty) {
    availableSeats -= qty;
    return true;
  }
  return false;
}`,
      },

      // Page 3: Locks
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cc-locks",
        title: "3. Synchronization & Locking Mechanisms in Java",
        subtitle: "Choose the narrowest, safest lock that protects your shared invariant.",
        fullWidth: true,
      },
      {
        type: "table",
        fullWidth: true,
        headers: ["Mechanism", "Key Capabilities", "Best Fit in LLD", "Pitfall"],
        colWidths: [1.3, 2.0, 1.6, 1.3],
        rows: [
          ["`synchronized`", "Intrinsic monitor lock, automatic release, reentrant.", "Simple short critical sections on one object.", "No timeout or interruptible wait."],
          ["`ReentrantLock`", "`tryLock(timeout)`, fairness option, interruptible, `Condition`.", "Seat reservation with timeout, avoiding stalls.", "Must always `unlock()` in `finally`!"],
          ["`ReadWriteLock`", "Many concurrent readers OR one exclusive writer.", "Read-heavy caches, route tables, catalogs.", "Can starve writers unless fair mode."],
          ["`Semaphore(n)`", "Limits concurrent permits to `n` threads.", "Connection pools, rate limiters, parking slots.", "Not owned by thread - track permits."],
        ],
      },
      {
        type: "code",
        title: "Java - Safe ReentrantLock Pattern (Always Unlock in finally)",
        code: `private final ReentrantLock lock = new ReentrantLock();

public boolean transfer(Account to, long amt) throws InterruptedException {
  if (!lock.tryLock(500, TimeUnit.MILLISECONDS)) {
    return false; // Fail gracefully instead of blocking forever
  }
  try {
    if (balance < amt) return false;
    balance -= amt;
    to.deposit(amt);
    return true;
  } finally {
    lock.unlock(); // GUARANTEED release even on exception
  }
}`,
      },
      { type: "colBreak" },
      {
        type: "callout",
        title: "Lock Granularity Rule",
        items: [
          "**Coarse lock:** Locking the entire `BookingService` kills throughput - users booking Movie A wait for Movie B.",
          "**Fine-grained lock:** Lock **per `ShowId` or `SeatId`** so unrelated requests run concurrently.",
          "**Always minimize work inside locks:** Never perform HTTP calls, disk I/O, or `Thread.sleep()` while holding a mutex!",
        ],
      },

      // Page 4: volatile, JMM & Atomics
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cc-jmm",
        title: "4. Memory Visibility, volatile & Atomic CAS",
        subtitle: "Atomicity and visibility are separate guarantees under the Java Memory Model.",
        fullWidth: true,
      },
      {
        type: "bullets",
        items: [
          "**Visibility problem:** Without synchronization, Thread B may read a stale CPU-cached copy of a flag updated by Thread A.",
          "**`volatile`:** Guarantees every write flushes to main memory and establishes a **happens-before** edge so reads see the latest write. It does **NOT** make `count++` atomic!",
          "**`AtomicInteger` / `AtomicReference`:** Lock-free single-variable updates built on hardware **CAS (Compare-And-Swap)** retry loops.",
          "**`LongAdder`:** Better than `AtomicLong` under heavy contention (stripes counters across threads).",
        ],
      },
      {
        type: "compare",
        fullWidth: false,
        left: {
          title: "Broken with volatile",
          code: `volatile int count = 0;
// STILL loses updates!
count++; // read-modify-write`,
          note: "volatile fixes visibility only.",
        },
        right: {
          title: "Safe with AtomicInteger",
          code: `AtomicInteger count =
  new AtomicInteger(0);
count.incrementAndGet();`,
          note: "CAS guarantees atomicity.",
        },
      },
      { type: "colBreak" },
      {
        type: "heading",
        text: "When to Use Which?",
        red: true,
      },
      {
        type: "table",
        headers: ["Need", "Right Tool"],
        colWidths: [1.8, 1.3],
        rows: [
          ["One-writer stop/running flag", "`volatile boolean`"],
          ["Single thread-safe counter / ID", "`AtomicLong`"],
          ["Check-and-update map entry", "`ConcurrentHashMap.compute()`"],
          ["Multi-field invariant update", "`synchronized` / `ReentrantLock`"],
          ["Immutable config snapshot", "`final` fields + swap ref"],
        ],
      },

      // Page 5: Deadlocks + Concurrent Utilities
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cc-deadlock",
        title: "5. Deadlocks, Livelocks & Starvation",
        subtitle: "Four Coffman conditions cause deadlock - breaking just one prevents it permanently.",
        fullWidth: true,
      },
      {
        type: "bullets",
        items: [
          "**Mutual Exclusion:** Resource held exclusively by one thread.",
          "**Hold and Wait:** Thread holds Lock A while waiting for Lock B.",
          "**No Preemption:** Locks cannot be forcibly revoked.",
          "**Circular Wait:** T1 waits on T2 while T2 waits on T1.",
        ],
      },
      {
        type: "code",
        title: "Java - Preventing Deadlock via Consistent Lock Ordering",
        code: `void transfer(Account from, Account to, long amt) {
  // Always lock lower accountId first -> breaks circular wait!
  Account first = from.id < to.id ? from : to;
  Account second = from.id < to.id ? to : from;
  synchronized (first) {
    synchronized (second) {
      from.debit(amt);
      to.credit(amt);
    }
  }
}`,
      },
      { type: "colBreak" },
      {
        type: "banner",
        id: "cc-utils",
        title: "6. High-Level Java Concurrency Utilities",
        subtitle: "Prefer proven JDK primitives over manual wait()/notify().",
      },
      {
        type: "table",
        headers: ["Utility", "Purpose in LLD"],
        colWidths: [1.45, 2.15],
        rows: [
          ["`ExecutorService`", "Bounded thread pools; avoid raw `new Thread()` per task."],
          ["`CompletableFuture`", "Non-blocking async composition & fan-out/fan-in."],
          ["`ConcurrentHashMap`", "High-throughput thread-safe map with atomic `compute()`."],
          ["`BlockingQueue`", "Bounded Producer-Consumer buffer with backpressure."],
          ["`CountDownLatch`", "Wait for N independent startup/worker tasks once."],
          ["`CyclicBarrier`", "Reusable sync point where N threads wait for each other."],
        ],
      },
      {
        type: "callout",
        title: "Livelock vs Starvation",
        text: "**Livelock:** Threads keep retrying/yielding politely and never progress (fix with randomized backoff). **Starvation:** Low-priority threads never acquire CPU/locks (fix with fair queues/locks).",
      },

      // Page 6: Producer-Consumer + Seat Lock Pattern
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cc-patterns",
        title: "7. Classic LLD Concurrency Patterns",
        subtitle: "Two patterns that show up repeatedly in machine coding interviews.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - Bounded Producer-Consumer (Zero Manual wait/notify)",
        fontSize: 6.4,
        code: `public class TaskDispatcher {
  private final BlockingQueue<Runnable> queue =
    new ArrayBlockingQueue<>(100); // natural backpressure

  public void submit(Runnable task) throws InterruptedException {
    queue.put(task); // blocks producer when queue is full
  }

  public void startWorker(ExecutorService pool) {
    pool.submit(() -> {
      while (!Thread.currentThread().isInterrupted()) {
        Runnable task = queue.take(); // blocks when empty
        task.run();
      }
    });
  }
}`,
      },
      { type: "colBreak" },
      {
        type: "code",
        title: "Java - Thread-Safe TTL Seat Lock (BookMyShow Style)",
        fontSize: 6.4,
        code: `record SeatLock(String userId, Instant expiresAt) {
  boolean isExpired(Instant now) { return !now.isBefore(expiresAt); }
}
class SeatLockManager {
  private final ConcurrentHashMap<String, SeatLock> locks =
    new ConcurrentHashMap<>();

  boolean tryLock(String seatId, String userId, Duration ttl) {
    Instant now = Instant.now();
    return locks.compute(seatId, (k, existing) -> {
      if (existing == null || existing.isExpired(now)
          || existing.userId().equals(userId)) {
        return new SeatLock(userId, now.plus(ttl));
      }
      return existing; // held by another active user
    }).userId().equals(userId);
  }
}`,
      },
      {
        type: "callout",
        title: "Interview Tip - Always Shut Down Executors",
        fullWidth: true,
        text: "Call `pool.shutdown()` (and `awaitTermination`) during application teardown. Also keep `compute()` lambdas inside `ConcurrentHashMap` short and side-effect-free because bucket locks are held during execution.",
      },
    ],
  },

  // =========================================================================
  // 08. DEPENDENCY INJECTION
  // =========================================================================
  {
    filename: "LLD_08_Dependency_Injection.pdf",
    moduleTag: "MODULE 08",
    categoryLabel: "SYSTEM DESIGN - LLD",
    title: "Dependency Injection & IoC",
    subtitle:
      "Decoupling business logic from concrete implementations using Inversion of Control, manual wiring, and clean testability.",
    summaryTitle: "WHAT THIS GUIDE COVERS",
    keyOutcomes: [
      "Tight vs loose coupling & Inversion of Control (IoC)",
      "Constructor vs Setter vs Field/Method injection",
      "Manual DI composition root (no framework required)",
      "Unit testing with fakes, scopes & circular dependency fixes",
    ],
    tocItems: [
      { title: "Coupling & Inversion of Control", sectionId: "di-ioc" },
      { title: "Types of Dependency Injection", sectionId: "di-types" },
      { title: "Composition Root (Manual DI)", sectionId: "di-root" },
      { title: "DI vs Service Locator Anti-Pattern", sectionId: "di-sl" },
      { title: "Unit Testing & Mocking Benefits", sectionId: "di-test" },
      { title: "Lifecycles & Circular Dependencies", sectionId: "di-cycles" },
    ],
    blocks: [
      {
        type: "banner",
        id: "di-ioc",
        title: "1. Tight Coupling & Inversion of Control (IoC)",
        subtitle: "Hand collaborators to a class instead of letting it build concrete dependencies itself.",
        fullWidth: true,
      },
      {
        type: "text",
        text: "**Inversion of Control (IoC)** transfers the responsibility of creating and wiring dependencies *out* of business classes to an external assembler (either your `Main` composition root or a DI container). **Dependency Injection (DI)** is the primary technique for achieving IoC.",
      },
      {
        type: "flow",
        caption: "Control Reversal: Service Declares What It Needs, Assembler Supplies It",
        fullWidth: true,
        boxHeight: 38,
        nodes: [
          { title: "Main / Assembler", sub: "Composition root", highlight: true },
          { title: "OrderService", sub: "Owns business rules" },
          { title: "OrderRepo (if)", sub: "Abstraction" },
          { title: "PaymentGW (if)", sub: "Abstraction" },
          { title: "Fake / Prod Impl", sub: "Swappable detail" },
        ],
      },
      {
        type: "banner",
        id: "di-types",
        title: "2. Constructor vs Setter vs Field Injection",
        subtitle: "Prefer Constructor Injection by default for immutability and explicit contracts.",
        fullWidth: true,
      },
      {
        type: "table",
        fullWidth: true,
        headers: ["Style", "How It Works", "Pros", "Cons / Verdict"],
        colWidths: [1.15, 1.5, 1.85, 1.6],
        rows: [
          ["Constructor Injection", "Passed into constructor; saved in `private final` fields.", "Mandatory deps enforced, immutable, trivial unit tests.", "Recommended default for all required collaborators."],
          ["Setter Injection", "Provided via `setX()` after construction.", "Good for optional or reconfigurable dependencies.", "Object can exist in half-configured state."],
          ["Field Injection", "Framework injects private fields directly via reflection.", "Slightly shorter class header.", "Hides deps, blocks `final`, requires framework for tests. Avoid!"],
          ["Method Injection", "Passed as parameter only to the method needing it.", "Best for per-call varying context/strategy.", "Noisy if same object passed everywhere."],
        ],
      },

      // Page 3: Composition Root + Service Locator
      { type: "pageBreak" },
      {
        type: "banner",
        id: "di-root",
        title: "3. Manual DI & The Composition Root",
        subtitle: "You do not need Spring or Guice to write cleanly decoupled LLD code in interviews.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - Pure Constructor Injection + Single Composition Root",
        fullWidth: true,
        code: `public interface EmailSender { void send(String to, String subject); }
public interface UserRepo { Optional<User> findByEmail(String email); void save(User u); }

public final class RegistrationService {
  private final UserRepo repo;
  private final EmailSender emailer;

  public RegistrationService(UserRepo repo, EmailSender emailer) {
    this.repo = Objects.requireNonNull(repo);
    this.emailer = Objects.requireNonNull(emailer);
  }
  public void register(String name, String email) {
    if (repo.findByEmail(email).isPresent()) throw new IllegalStateException("Exists");
    repo.save(new User(name, email));
    emailer.send(email, "Welcome!");
  }
}

// Composition Root: ONLY place that calls "new" on concrete implementations!
public final class AppMain {
  public static void main(String[] args) {
    RegistrationService svc = new RegistrationService(new JdbcUserRepo(), new SmtpEmailSender());
    svc.register("Asha", "asha@example.local");
  }
}`,
      },
      {
        type: "heading",
        id: "di-sl",
        text: "4. Why Service Locator Is Often an Anti-Pattern",
        red: true,
      },
      {
        type: "text",
        text: "A **Service Locator** (`ServiceLocator.get(UserRepo.class)`) hides dependencies inside method bodies. Callers cannot tell what a class needs from its constructor, tests silently leak global state, and missing wiring fails only at runtime instead of compile time.",
      },
      { type: "colBreak" },
      {
        type: "callout",
        title: "Why Constructor Injection Beats Globals",
        items: [
          "**Honest API:** Every collaborator is visible in the constructor signature.",
          "**Compile-time safety:** Missing dependency fails compilation immediately.",
          "**Zero hidden coupling:** No static singletons poisoning parallel unit tests.",
        ],
      },

      // Page 4: Testing + Lifecycles & Circular Dependencies
      { type: "pageBreak" },
      {
        type: "banner",
        id: "di-test",
        title: "5. Testability, Scopes & Circular Dependencies",
        subtitle: "Fast isolated unit tests and healthy dependency graphs.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - Testing RegistrationService with Zero DB or SMTP",
        fontSize: 6.4,
        code: `class InMemoryUserRepo implements UserRepo {
  private final Map<String, User> store = new HashMap<>();
  public Optional<User> findByEmail(String e) { return Optional.ofNullable(store.get(e)); }
  public void save(User u) { store.put(u.email(), u); }
}
// In unit test:
List<String> sent = new ArrayList<>();
RegistrationService svc = new RegistrationService(
  new InMemoryUserRepo(),
  (to, subj) -> sent.add(to)
);
svc.register("Asha", "asha@example.local");
assert sent.contains("asha@example.local");`,
      },
      { type: "colBreak" },
      {
        type: "heading",
        id: "di-cycles",
        text: "6. Lifecycles & Breaking Circular Dependencies",
        red: true,
      },
      {
        type: "table",
        headers: ["Scope", "Lifetime", "Example"],
        colWidths: [0.95, 1.45, 1.4],
        rows: [
          ["Singleton", "One instance per app", "Config, Clock, ThreadPool"],
          ["Scoped", "One per request/tx", "DbSession, TraceContext"],
          ["Transient", "Fresh instance each time", "Stateful Builder/Mapper"],
        ],
      },
      {
        type: "bullets",
        items: [
          "**Circular Dependency (`A -> B -> A`):** Sign that two classes share tangled responsibilities and constructor injection cannot build either first.",
          "**Clean Fix 1:** Extract the shared logic into a third class `C` so both `A -> C` and `B -> C`.",
          "**Clean Fix 2:** Use **Observer / Domain Events** (`A` emits event, `B` listens) to cut the back-edge.",
          "**Avoid hacky fixes:** Prefer redesigning ownership over lazy setter cycles.",
        ],
      },
      {
        type: "callout",
        title: "Inject Time & Randomness Too!",
        fullWidth: true,
        text: "Pass `java.time.Clock` (or a `Supplier<Instant>`) into TTL lockers, coupon validators, and schedulers instead of calling `Instant.now()` directly. Tests become deterministic and instant - zero `Thread.sleep()` needed!",
      },
    ],
  },

  // =========================================================================
  // 09. EXCEPTIONS AND ERROR HANDLING
  // =========================================================================
  {
    filename: "LLD_09_Exceptions_and_Error_Handling.pdf",
    moduleTag: "MODULE 09",
    categoryLabel: "SYSTEM DESIGN - LLD",
    title: "Exceptions and Error Handling",
    subtitle:
      "Designing domain exception hierarchies, fail-fast invariants, resource safety, retries, and clean error contracts.",
    summaryTitle: "WHAT THIS GUIDE COVERS",
    keyOutcomes: [
      "Java Throwable hierarchy: Error vs Checked vs Unchecked",
      "Custom domain exceptions with structured error codes",
      "Fail-fast validation, try-with-resources & translation",
      "Retries, idempotency, anti-patterns & boundary handling",
    ],
    tocItems: [
      { title: "Java Exception Hierarchy", sectionId: "ex-hier" },
      { title: "Custom Domain Exceptions", sectionId: "ex-domain" },
      { title: "Fail-Fast vs Fail-Safe", sectionId: "ex-fail" },
      { title: "Resource Cleanup & Translation", sectionId: "ex-clean" },
      { title: "Anti-Patterns to Avoid", sectionId: "ex-anti" },
      { title: "Retries, Fallback & Error Contracts", sectionId: "ex-retry" },
    ],
    blocks: [
      {
        type: "banner",
        id: "ex-hier",
        title: "1. Java Exception Hierarchy",
        subtitle: "Know when a failure is unrecoverable, a caller contract, or a programmer/domain error.",
        fullWidth: true,
      },
      {
        type: "umlClass",
        caption: "Throwable Hierarchy - Error vs Checked vs Unchecked Exceptions",
        fullWidth: true,
        height: 118,
        classes: [
          { id: "thr", x: 375, y: 40, w: 230, h: 250, name: "Throwable", highlight: true },
          { id: "err", x: 80, y: 500, w: 220, h: 410, name: "Error", fields: ["OutOfMemoryError", "StackOverflowError"] },
          { id: "exc", x: 380, y: 460, w: 220, h: 260, name: "Exception", highlight: true },
          { id: "chk", x: 690, y: 260, w: 250, h: 310, name: "Checked (IO/SQL)", fields: ["Must catch or declare"] },
          { id: "rt", x: 690, y: 630, w: 250, h: 310, name: "RuntimeException", highlight: true, fields: ["Unchecked domain/bugs"] },
        ],
        relations: [
          { from: "err", to: "thr", fromSide: "top", toSide: "bottom", toFrac: 0.25, type: "inheritance", elbow: "midY" },
          { from: "exc", to: "thr", fromSide: "top", toSide: "bottom", type: "inheritance" },
          { from: "chk", to: "exc", fromSide: "left", toSide: "right", toFrac: 0.7, type: "inheritance", elbow: "midX" },
          { from: "rt", to: "exc", fromSide: "left", toSide: "right", toFrac: 0.3, type: "inheritance", elbow: "midX", highlight: true },
        ],
      },
      {
        type: "table",
        fullWidth: true,
        headers: ["Category", "Compiler Enforces?", "Typical Use", "Catch in App Code?"],
        colWidths: [1.2, 1.0, 2.0, 1.2],
        rows: [
          ["Error", "No", "JVM exhaustion, fatal linkage failure", "Almost never - let crash"],
          ["Checked Exception", "Yes", "Recoverable external I/O (file missing, network)", "When caller can genuinely recover"],
          ["Unchecked (Runtime)", "No", "Domain rule violation, invalid args, null bug", "At service/controller boundary"],
        ],
      },

      // Page 3: Domain Exception Hierarchy + Fail-Fast vs Fail-Safe
      { type: "pageBreak" },
      {
        type: "banner",
        id: "ex-domain",
        title: "2. Designing Custom Domain Exceptions",
        subtitle: "Express business failures clearly instead of returning magic values like -1 or null.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - Base Domain Exception with Error Code",
        code: `public abstract class DomainException extends RuntimeException {
  private final String errorCode;
  protected DomainException(String code, String message) {
    super(message);
    this.errorCode = code;
  }
  public String getErrorCode() { return errorCode; }
}

public final class SeatUnavailableException extends DomainException {
  public SeatUnavailableException(String seatId) {
    super("SEAT_UNAVAILABLE", "Seat already locked: " + seatId);
  }
}

public final class InsufficientBalanceException extends DomainException {
  public InsufficientBalanceException(long need, long have) {
    super("INSUFFICIENT_FUNDS", "Need " + need + ", have " + have);
  }
}`,
      },
      { type: "colBreak" },
      {
        type: "banner",
        id: "ex-fail",
        title: "3. Fail-Fast vs Fail-Safe",
        subtitle: "Validate invariants at entry points; contain non-critical side-effect failures.",
      },
      {
        type: "bullets",
        items: [
          "**Fail-Fast:** Check preconditions immediately (`Objects.requireNonNull`, positive amount, valid state) so corrupted data never spreads deep into storage.",
          "**Fail-Safe / Graceful Degradation:** If sending an analytics ping or recommendation widget fails, log the error and still complete the primary checkout flow.",
          "**Rule of thumb:** Core money/inventory invariants **fail fast**; optional enrichments **degrade gracefully**.",
        ],
      },
      {
        type: "callout",
        title: "Preserve State Atomicity on Failure",
        text: "Validate everything *before* mutating fields, or roll back cleanly. Never deduct wallet balance before checking seat availability!",
      },

      // Page 4: Try-With-Resources + Translation + Anti-Patterns + Retries
      { type: "pageBreak" },
      {
        type: "banner",
        id: "ex-clean",
        title: "4. Resource Safety, Layer Translation & Anti-Patterns",
        subtitle: "Never leak connections, swallow exceptions, or expose raw SQL stack traces.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - try-with-resources & Exception Translation",
        code: `public User loadUser(String id) {
  String sql = "SELECT id, name FROM users WHERE id = ?";
  try (Connection c = ds.getConnection();
       PreparedStatement ps = c.prepareStatement(sql)) {
    ps.setString(1, id);
    try (ResultSet rs = ps.executeQuery()) {
      return rs.next() ? map(rs) : null;
    }
  } catch (SQLException e) {
    // Wrap low-level SQLException with context, preserving cause!
    throw new RepositoryException("Failed reading user " + id, e);
  }
}`,
      },
      {
        type: "heading",
        id: "ex-anti",
        text: "5. Classic Exception Anti-Patterns",
        red: true,
      },
      {
        type: "bullets",
        items: [
          "**Swallowing exceptions:** Empty `catch (Exception e) {}` hides bugs silently.",
          "**Losing the root cause:** `throw new MyEx(e.getMessage())` discards the original stack trace - always pass `e` as the cause.",
          "**Log-and-rethrow spam:** Log once at the handling boundary, not in every layer.",
          "**Control-flow exceptions:** Never throw exceptions for expected lookup misses; return `Optional<T>`.",
        ],
      },
      { type: "colBreak" },
      {
        type: "banner",
        id: "ex-retry",
        title: "6. Retries, Idempotency & Boundary Contracts",
        subtitle: "Handle transient network/service glitches cleanly.",
      },
      {
        type: "bullets",
        items: [
          "**Retry only transient errors:** Retry timeouts or HTTP 503 with **exponential backoff + jitter**. Never retry `400 Bad Request` or `InsufficientBalanceException`.",
          "**Idempotency keys:** Attach a unique key per payment/order request so retries never double-charge.",
          "**Consistent boundary mapping:** Translate `SeatUnavailableException` -> HTTP `409 Conflict` with `{ code, message }` (never leaking internal class names or stack traces).",
        ],
      },
      {
        type: "callout",
        title: "Optional vs Throwing Exception",
        text: "Use **`Optional<T>`** for normal absence (`findById`). Throw a **domain exception** when an action violates a contract (`bookSeat` for a missing or locked seat).",
      },
    ],
  },

  // =========================================================================
  // 10. BEST PRACTICES IN LLD
  // =========================================================================
  {
    filename: "LLD_10_Best_Practices_in_LLD.pdf",
    moduleTag: "MODULE 10",
    categoryLabel: "SYSTEM DESIGN - LLD",
    title: "Best Practices in Low-Level Design",
    subtitle:
      "Pragmatic principles - DRY, KISS, YAGNI, Law of Demeter, clean immutability, and avoiding over-engineering.",
    summaryTitle: "WHAT THIS GUIDE COVERS",
    keyOutcomes: [
      "DRY, KISS, YAGNI & Law of Demeter with examples",
      "Clean code naming, small functions & guard clauses",
      "Immutability, defensive copying & Value Objects",
      "Avoiding pattern stuffing & interview final checklist",
    ],
    tocItems: [
      { title: "DRY, KISS & YAGNI Principles", sectionId: "bp-dky" },
      { title: "Law of Demeter (Least Knowledge)", sectionId: "bp-lod" },
      { title: "Clean Code, Naming & Guard Clauses", sectionId: "bp-clean" },
      { title: "Immutability & Defensive Copies", sectionId: "bp-immut" },
      { title: "Avoiding Over-Engineering", sectionId: "bp-over" },
      { title: "Final Machine Coding Checklist", sectionId: "bp-check" },
    ],
    blocks: [
      {
        type: "banner",
        id: "bp-dky",
        title: "1. DRY, KISS & YAGNI",
        subtitle: "Three pragmatic rules that keep LLD simple, readable, and easy to evolve.",
        fullWidth: true,
      },
      {
        type: "table",
        fullWidth: true,
        headers: ["Principle", "Meaning", "Practical Example", "Hidden Danger if Abused"],
        colWidths: [0.9, 1.6, 1.9, 1.6],
        rows: [
          ["DRY", "Don't Repeat Yourself - single source of truth for *business rules*.", "Extract shared `Money.tax()` logic into one policy class.", "Forcing unrelated code into a tangled shared helper."],
          ["KISS", "Keep It Simple - choose the clearest working design.", "Use a clean `Map` or `enum` instead of custom reflection DSL.", "Oversimplifying away required concurrency safety."],
          ["YAGNI", "You Aren't Gonna Need It - build only what current scope requires.", "Skip multi-currency FX engine when INR-only is requested.", "Hard-coding concrete classes where extension IS asked."],
        ],
      },
      {
        type: "banner",
        id: "bp-lod",
        title: "2. Law of Demeter (Principle of Least Knowledge)",
        subtitle: "Talk only to immediate friends - avoid train-wreck property chains.",
      },
      {
        type: "compare",
        fullWidth: false,
        left: {
          title: "Train Wreck (High Coupling)",
          code: `// Caller knows internal object graph!
String city = order.getCustomer()
  .getAddress().getPostalInfo().getCity();`,
          note: "Any structural rename breaks callers.",
        },
        right: {
          title: "Tell, Don't Ask",
          code: `// Delegate cleanly inside owner
String city = order.shippingCity();`,
          note: "Internal structure stays encapsulated.",
        },
      },
      { type: "colBreak" },
      {
        type: "heading",
        id: "bp-clean",
        text: "3. Clean Code, Naming & Guard Clauses",
        red: true,
      },
      {
        type: "bullets",
        items: [
          "**Intent-revealing names:** `calculateOverdueFine()` beats `calc()`; `isSeatExpired()` beats `check()`.",
          "**Guard clauses flatten nesting:** Return or throw early on invalid states instead of stacking 4 nested `if` blocks.",
          "**Avoid boolean flag params:** `exportPdf(doc)` and `exportCsv(doc)` read cleaner than `export(doc, true)`.",
          "**Small cohesive methods:** Each function should operate at one clear level of abstraction.",
        ],
      },
      {
        type: "code",
        title: "Java - Guard Clauses Remove Deep Nesting",
        code: `public Booking confirm(Booking b, User u) {
  if (b == null) throw new IllegalArgumentException("Missing");
  if (!b.belongsTo(u)) throw new SecurityException("Forbidden");
  if (b.isExpired()) throw new SeatUnavailableException(b.id());
  b.markConfirmed();
  return b;
}`,
      },

      // Page 3: Immutability + Avoiding Over-Engineering + Checklist
      { type: "pageBreak" },
      {
        type: "banner",
        id: "bp-immut",
        title: "4. Immutability, Value Objects & Defensive Copying",
        subtitle: "Immutable objects eliminate aliasing bugs and are automatically thread-safe.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - Immutable Value Object & Defensive List Return",
        fontSize: 6.3,
        code: `public record Money(long minorUnits, String currency) {
  public Money {
    if (minorUnits < 0) throw new IllegalArgumentException("Negative");
    Objects.requireNonNull(currency);
  }
  public Money add(Money other) {
    if (!currency.equals(other.currency)) throw new IllegalArgumentException("FX mismatch");
    return new Money(minorUnits + other.minorUnits, currency);
  }
}

public final class Invoice {
  private final List<LineItem> items;
  public Invoice(List<LineItem> items) {
    this.items = List.copyOf(items); // blocks caller mutating input list!
  }
  public List<LineItem> getItems() { return items; } // unmodifiable
}`,
      },
      { type: "colBreak" },
      {
        type: "banner",
        id: "bp-over",
        title: "5. Avoiding Over-Engineering in Interviews",
        subtitle: "Signal senior judgment by keeping designs minimal yet extensible.",
      },
      {
        type: "bullets",
        items: [
          "**Never force patterns:** Mentioning a pattern *only* when a concrete pain point warrants it impresses interviewers far more than forcing 6 GoF patterns.",
          "**Rule of Three:** Wait until duplication or a second real variant appears before introducing heavy abstraction layers.",
          "**Design for change, not prophecy:** A single `PricingStrategy` interface prepares cleanly for discounts without inventing an entire rules engine.",
        ],
      },
      {
        type: "callout",
        id: "bp-check",
        title: "6. Final Machine Coding & LLD Checklist",
        fullWidth: true,
        items: [
          "**Scope & Models:** Requirements clarified; enums for states/types; immutable value objects (`Money`, `Location`, `TimeSlot`).",
          "**Architecture:** High cohesion, low coupling, constructor DI, zero God classes, interfaces only at real axes of variation.",
          "**Safety:** Fail-fast validation, custom domain exceptions, no `null` returns for failures, thread safety at shared write boundaries.",
          "**Verification:** Walk through 1 happy path, 2 failure/edge cases, and 1 concurrent request trace (plus future extensibility question).",
        ],
      },
    ],
  },
];
