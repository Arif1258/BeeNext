export const LLD_CASE_STUDIES_DOCS = [
  // =========================================================================
  // 11. LLD INTERVIEW CASE STUDIES - PART 1
  // =========================================================================
  {
    filename: "LLD_11_Interview_Case_Studies_Part_1.pdf",
    moduleTag: "MODULE 11",
    categoryLabel: "SYSTEM DESIGN - LLD",
    title: "LLD Case Studies - Part 1",
    subtitle:
      "Three classic machine-coding interview systems: Parking Lot, Elevator System, and Movie Ticket Booking with UML, Java, and concurrency.",
    summaryTitle: "THREE COMPLETE SYSTEMS",
    keyOutcomes: [
      "Parking Lot: multi-floor allocation, Strategy pricing & locking",
      "Elevator System: controller dispatch, State & direction queues",
      "Movie Ticket Booking: TTL seat holds, payments & race safety",
      "UML class diagrams, sequence flows & extensibility hooks",
    ],
    tocItems: [
      { title: "Case 1: Parking Lot - Design & UML", sectionId: "cs-park-uml" },
      { title: "Case 1: Parking Lot - Java Code", sectionId: "cs-park-code" },
      { title: "Case 2: Elevator System - Design & UML", sectionId: "cs-elev-uml" },
      { title: "Case 2: Elevator System - Java Code", sectionId: "cs-elev-code" },
      { title: "Case 3: Movie Booking - Design & Flow", sectionId: "cs-bms-uml" },
      { title: "Case 3: Movie Booking - Java Code", sectionId: "cs-bms-code" },
    ],
    blocks: [
      // Page 2: Parking Lot UML
      {
        type: "banner",
        id: "cs-park-uml",
        title: "Case Study 1: Parking Lot System (Design & UML)",
        subtitle: "Requirements: Multi-floor lot, Bike/Car/Truck spots, nearest-spot strategy, hourly/flat fee, thread-safe entry/exit.",
        fullWidth: true,
      },
      {
        type: "umlClass",
        caption: "Parking Lot Class Diagram (Composition + Strategy Patterns)",
        fullWidth: true,
        height: 205,
        classes: [
          { id: "lot", x: 20, y: 70, w: 195, h: 360, name: "ParkingLot", highlight: true, fields: ["- floors: List<Floor>", "- activeTickets: Map"], methods: ["+ park(v): Ticket", "+ exit(tId): Receipt"] },
          { id: "fl", x: 20, y: 600, w: 195, h: 320, name: "ParkingFloor", fields: ["- floorNo: int", "- spots: List<Spot>"], methods: ["+ findFree(type)"] },
          { id: "sp", x: 295, y: 600, w: 190, h: 320, name: "ParkingSpot", fields: ["- id: String", "- size: SpotSize", "- occupied: boolean"], methods: ["+ occupy(v)", "+ vacate()"] },
          { id: "tk", x: 295, y: 70, w: 190, h: 320, name: "Ticket", fields: ["- ticketId: String", "- spot: ParkingSpot", "- entryTime: Instant"] },
          { id: "fee", x: 575, y: 70, w: 195, h: 280, stereotype: "interface", name: "PricingStrategy", highlight: true, methods: ["+ calc(t, out): long"] },
          { id: "hr", x: 575, y: 550, w: 185, h: 230, name: "HourlyPricing", methods: ["+ calc(t, out): long"] },
          { id: "all", x: 805, y: 70, w: 175, h: 280, stereotype: "interface", name: "AllocationStrategy", methods: ["+ pick(floors, v)"] },
          { id: "nr", x: 805, y: 550, w: 175, h: 230, name: "NearestSpotStrat", methods: ["+ pick(floors, v)"] },
        ],
        relations: [
          { from: "lot", to: "fl", fromSide: "bottom", toSide: "top", type: "composition", fromMult: "1", toMult: "1..*" },
          { from: "fl", to: "sp", fromSide: "right", toSide: "left", type: "composition", fromMult: "1", toMult: "1..*" },
          { from: "lot", to: "tk", fromSide: "right", toSide: "left", type: "association", label: "issues" },
          { from: "tk", to: "sp", fromSide: "bottom", toSide: "top", type: "association" },
          { from: "hr", to: "fee", fromSide: "top", toSide: "bottom", type: "realization" },
          { from: "nr", to: "all", fromSide: "top", toSide: "bottom", type: "realization" },
          { from: "lot", to: "fee", fromSide: "top", toSide: "top", via: [[117, 15], [672, 15]], type: "aggregation", label: "uses" },
        ],
      },
      {
        type: "bullets",
        items: [
          "**Key Design Choices:** Separate `AllocationStrategy` (nearest-to-gate, EV-priority) from `PricingStrategy` (hourly, surge, weekend flat rate).",
          "**Edge Cases:** Lot full (`NoSpotAvailableException`), invalid/already-closed ticket on exit, oversized vehicles rejected cleanly.",
        ],
      },
      { type: "colBreak" },
      {
        type: "callout",
        title: "Concurrency Note",
        text: "Guard `ParkingSpot.occupy()` with a fine-grained per-spot lock or `AtomicBoolean.compareAndSet(false, true)` so two simultaneous entry gates **never assign the same spot twice**.",
      },

      // Page 3: Parking Lot Java Code
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cs-park-code",
        title: "Case Study 1: Parking Lot - Core Java Implementation",
        subtitle: "Clean separation of allocation, pricing, tickets, and atomic spot claiming.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - ParkingSpot, Strategies & Thread-Safe ParkingLot Service",
        fullWidth: true,
        fontSize: 6.25,
        code: `public enum VehicleType { BIKE, CAR, TRUCK }
public record Vehicle(String plate, VehicleType type) {}
public record Ticket(String id, Vehicle vehicle, ParkingSpot spot, Instant entryAt) {}
public interface PricingStrategy { long calculateInr(Ticket t, Instant exitAt); }
public interface AllocationStrategy { Optional<ParkingSpot> findSpot(List<ParkingFloor> floors, VehicleType type); }

public final class ParkingSpot {
  private final String id;
  private final VehicleType supported;
  private final AtomicBoolean occupied = new AtomicBoolean(false);
  public ParkingSpot(String id, VehicleType supported) { this.id = id; this.supported = supported; }
  public boolean canFit(VehicleType t) { return supported == t && !occupied.get(); }
  public boolean tryOccupy() { return occupied.compareAndSet(false, true); } // Lock-free claim!
  public void vacate() { occupied.set(false); }
  public String getId() { return id; }
}

public final class ParkingLotService {
  private final List<ParkingFloor> floors;
  private final AllocationStrategy allocator;
  private final PricingStrategy pricing;
  private final Clock clock;
  private final ConcurrentHashMap<String, Ticket> active = new ConcurrentHashMap<>();
  public ParkingLotService(List<ParkingFloor> f, AllocationStrategy a, PricingStrategy p, Clock c) {
    this.floors = List.copyOf(f); this.allocator = a; this.pricing = p; this.clock = c;
  }
  public Ticket park(Vehicle v) {
    for (int attempt = 0; attempt < 3; attempt++) {
      ParkingSpot spot = allocator.findSpot(floors, v.type())
          .orElseThrow(() -> new IllegalStateException("Lot full for " + v.type()));
      if (spot.tryOccupy()) {
        Ticket t = new Ticket(UUID.randomUUID().toString(), v, spot, clock.instant());
        active.put(t.id(), t); return t;
      }
    }
    throw new IllegalStateException("High contention; please retry entry");
  }
  public long exit(String ticketId) {
    Ticket t = active.remove(ticketId); // Atomic remove prevents double-exit billing!
    if (t == null) throw new IllegalArgumentException("Invalid or closed ticket");
    long amount = pricing.calculateInr(t, clock.instant());
    t.spot().vacate(); return amount;
  }
}`,
      },

      // Page 4: Elevator System Design & UML
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cs-elev-uml",
        title: "Case Study 2: Elevator System (Design & Dispatch)",
        subtitle: "Requirements: N elevators, M floors, external hall buttons (UP/DOWN), internal floor buttons, door & overload states.",
        fullWidth: true,
      },
      {
        type: "umlClass",
        caption: "Elevator System Class Diagram (Controller + Strategy + State)",
        fullWidth: true,
        height: 185,
        classes: [
          { id: "ctrl", x: 30, y: 80, w: 225, h: 420, name: "ElevatorController", highlight: true, fields: ["- cars: List<ElevatorCar>", "- strategy: DispatchStrategy"], methods: ["+ request(floor, dir)", "+ stepAll()"] },
          { id: "strat", x: 355, y: 80, w: 225, h: 310, stereotype: "interface", name: "DispatchStrategy", highlight: true, methods: ["+ pickCar(cars, req)"] },
          { id: "look", x: 355, y: 600, w: 225, h: 250, name: "LookDirectionStrategy", methods: ["+ pickCar(cars, req)"] },
          { id: "car", x: 685, y: 80, w: 255, h: 520, name: "ElevatorCar", fields: ["- id: int", "- currentFloor: int", "- dir: Direction", "- upStops: TreeSet<Int>", "- downStops: TreeSet<Int>"], methods: ["+ addStop(floor)", "+ moveStep()"] },
          { id: "st", x: 685, y: 720, w: 255, h: 220, name: "ElevatorState (Enum)", fields: ["IDLE | MOVING | DOORS_OPEN"] },
        ],
        relations: [
          { from: "ctrl", to: "strat", fromSide: "right", toSide: "left", type: "aggregation", label: "uses" },
          { from: "look", to: "strat", fromSide: "top", toSide: "bottom", type: "realization" },
          { from: "ctrl", to: "car", fromSide: "top", toSide: "top", via: [[142, 20], [812, 20]], type: "composition", fromMult: "1", toMult: "1..*" },
          { from: "car", to: "st", fromSide: "bottom", toSide: "top", type: "association" },
        ],
      },
      {
        type: "bullets",
        items: [
          "**Why `TreeSet` queues?** `upStops` serves `ceiling(currentFloor)` in ascending order; `downStops` serves `floor(currentFloor)` descending - zero duplicate stops & `O(log M)` insert/poll!",
          "**LOOK vs SCAN:** SCAN travels blindly to the building's top/bottom floor; **LOOK** reverses immediately after the highest/lowest pending request, saving wait time and energy.",
        ],
      },
      { type: "colBreak" },
      {
        type: "callout",
        title: "Interview Follow-Ups",
        items: [
          "**Emergency / Fire mode:** Cancel queues, move directly to ground floor, hold `DOORS_OPEN`.",
          "**Overweight sensor:** Keep doors open and emit alarm before `moveStep()` transitions to `MOVING`.",
          "**Peak morning traffic:** Park idle cars at lobby; dispatch strategy biases free cars toward high-demand floors.",
        ],
      },

      // Page 5: Elevator Java Code
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cs-elev-code",
        title: "Case Study 2: Elevator System - Core Java Implementation",
        subtitle: "Dual sorted stop queues implementing the LOOK scheduling algorithm cleanly.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - ElevatorCar LOOK Scheduler & Nearest-Direction Dispatcher",
        fullWidth: true,
        fontSize: 6.3,
        code: `public enum Direction { UP, DOWN, IDLE }
public enum ElevatorState { IDLE, MOVING, DOORS_OPEN, MAINTENANCE }
public record ExternalRequest(int floor, Direction direction) {}

public final class ElevatorCar {
  private final int id;
  private int floor = 0;
  private Direction dir = Direction.IDLE;
  private ElevatorState state = ElevatorState.IDLE;
  private final TreeSet<Integer> upStops = new TreeSet<>();
  private final TreeSet<Integer> downStops = new TreeSet<>(Comparator.reverseOrder());

  public ElevatorCar(int id) { this.id = id; }

  public synchronized void addStop(int target) {
    if (target == floor) { state = ElevatorState.DOORS_OPEN; return; }
    if (target > floor) upStops.add(target);
    else downStops.add(target);
    if (dir == Direction.IDLE) dir = target > floor ? Direction.UP : Direction.DOWN;
  }

  public synchronized void moveStep() {
    if (state == ElevatorState.MAINTENANCE) return;
    if (dir == Direction.UP) {
      Integer next = upStops.ceiling(floor);
      if (next == null) { dir = downStops.isEmpty() ? Direction.IDLE : Direction.DOWN; return; }
      floor++; state = (floor == next) ? ElevatorState.DOORS_OPEN : ElevatorState.MOVING;
      if (floor == next) upStops.pollFirst();
    } else if (dir == Direction.DOWN) {
      Integer next = downStops.ceiling(floor); // reverse-ordered set -> nearest below
      if (next == null) { dir = upStops.isEmpty() ? Direction.IDLE : Direction.UP; return; }
      floor--; state = (floor == next) ? ElevatorState.DOORS_OPEN : ElevatorState.MOVING;
      if (floor == next) downStops.pollFirst();
    } else {
      state = ElevatorState.IDLE;
    }
  }
  public synchronized int getFloor() { return floor; }
  public synchronized Direction getDir() { return dir; }
  public synchronized boolean isAvailable() { return state != ElevatorState.MAINTENANCE; }
}`,
      },

      // Page 6: Movie Ticket Booking Design & Sequence
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cs-bms-uml",
        title: "Case Study 3: Movie Ticket Booking (BookMyShow Style)",
        subtitle: "Requirements: Cities/Theaters/Shows, seat categories, temporary hold with TTL, atomic payment confirmation, zero double-booking.",
        fullWidth: true,
      },
      {
        type: "sequence",
        caption: "Two-Phase Seat Hold & Payment Confirmation (Prevents Double Booking)",
        fullWidth: true,
        actors: ["User", "BookingSvc", "SeatLockMgr", "PaymentGW", "ShowSeatRepo"],
        messages: [
          { from: 0, to: 1, label: "reserve(showId, [A1, A2])" },
          { from: 1, to: 2, label: "lockAllSorted([A1,A2], user, 5m)", highlight: true },
          { from: 2, to: 1, label: "allLocked=true", ret: true },
          { from: 1, to: 4, label: "saveBooking(PENDING_PAYMENT)" },
          { from: 0, to: 1, label: "confirmPayment(bookingId, idemKey)" },
          { from: 1, to: 2, label: "verifyActiveLock(user)" },
          { from: 1, to: 3, label: "charge(total, idemKey)" },
          { from: 3, to: 1, label: "SUCCESS", ret: true },
          { from: 1, to: 4, label: "markBooked([A1, A2], CONFIRMED)", highlight: true },
        ],
      },
      {
        type: "bullets",
        items: [
          "**Deadlock Prevention:** Sort requested `seatIds` lexicographically before locking multiple seats so User 1 `[A1,A2]` and User 2 `[A2,A1]` never deadlock!",
          "**Core Model Split:** `Seat` is the physical chair in a `Screen`; **`ShowSeat`** tracks price & status (`AVAILABLE`, `LOCKED`, `BOOKED`) *per specific `Show`*.",
        ],
      },
      { type: "colBreak" },
      {
        type: "callout",
        title: "Failure & Expiry Handling",
        items: [
          "**User abandons checkout:** TTL lock auto-expires; seat immediately becomes bookable again for other users without waiting for a cron job.",
          "**Payment succeeds after TTL expiry:** Re-verify lock ownership *before* charging, or automatically trigger compensating refund.",
        ],
      },

      // Page 7: Movie Ticket Booking Java Code
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cs-bms-code",
        title: "Case Study 3: Movie Booking - Atomic Booking Service",
        subtitle: "Sorted lock ordering, rollback on partial lock failure, and idempotent payment confirmation.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - All-or-Nothing ShowSeat Lock & Confirmation",
        fullWidth: true,
        fontSize: 6.1,
        code: `public enum SeatStatus { AVAILABLE, BOOKED }
public record SeatHold(String showSeatId, String userId, Instant expiresAt) {
  boolean active(Instant now) { return now.isBefore(expiresAt); }
}

public final class BookingService {
  private final ConcurrentHashMap<String, ReentrantLock> showLocks = new ConcurrentHashMap<>();
  private final ConcurrentHashMap<String, SeatHold> holds = new ConcurrentHashMap<>();
  private final ShowSeatStore seatStore; private final PaymentGateway gateway; private final Clock clock;
  public BookingService(ShowSeatStore s, PaymentGateway g, Clock c) {
    this.seatStore = s; this.gateway = g; this.clock = c;
  }
  public boolean holdSeats(String showId, List<String> seatIds, String userId, Duration ttl) {
    ReentrantLock lock = showLocks.computeIfAbsent(showId, k -> new ReentrantLock());
    lock.lock();
    try {
      Instant now = clock.instant();
      for (String seatId : seatIds) {
        if (seatStore.isBooked(showId, seatId)) return false;
        SeatHold existing = holds.get(showId + ":" + seatId);
        if (existing != null && existing.active(now) && !existing.userId().equals(userId)) return false;
      }
      Instant exp = now.plus(ttl);
      for (String seatId : seatIds) holds.put(showId + ":" + seatId, new SeatHold(seatId, userId, exp));
      return true;
    } finally { lock.unlock(); }
  }
  public void confirm(String showId, List<String> seatIds, String userId, long amt, String idemKey) {
    ReentrantLock lock = showLocks.computeIfAbsent(showId, k -> new ReentrantLock());
    lock.lock();
    try {
      Instant now = clock.instant();
      for (String id : seatIds) {
        SeatHold h = holds.get(showId + ":" + id);
        if (h == null || !h.active(now) || !h.userId().equals(userId))
          throw new IllegalStateException("Seat hold expired or not owned: " + id);
      }
      if (!gateway.charge(userId, amt, idemKey)) throw new IllegalStateException("Payment failed");
      seatIds.forEach(id -> { seatStore.markBooked(showId, id); holds.remove(showId + ":" + id); });
    } finally { lock.unlock(); }
  }
}`,
      },
    ],
  },

  // =========================================================================
  // 12. LLD INTERVIEW CASE STUDIES - PART 2
  // =========================================================================
  {
    filename: "LLD_12_Interview_Case_Studies_Part_2.pdf",
    moduleTag: "MODULE 12",
    categoryLabel: "SYSTEM DESIGN - LLD",
    title: "LLD Case Studies - Part 2",
    subtitle:
      "Three more real-world interview systems: Splitwise Expense Sharing, Ride-Sharing Dispatch, and Payment + Notification Pipeline.",
    summaryTitle: "THREE COMPLETE SYSTEMS",
    keyOutcomes: [
      "Splitwise: Equal/Exact/Percent strategies & debt simplification",
      "Ride-Sharing: matching, surge pricing & trip lifecycle state",
      "Payment + Notification: Adapter, idempotency & Observer fan-out",
      "Clean Java code, UML diagrams & edge-case checklists",
    ],
    tocItems: [
      { title: "Case 4: Splitwise - Design & UML", sectionId: "cs-sw-uml" },
      { title: "Case 4: Splitwise - Java & Debt Graph", sectionId: "cs-sw-code" },
      { title: "Case 5: Ride-Sharing - Design & State", sectionId: "cs-ride-uml" },
      { title: "Case 5: Ride-Sharing - Java Code", sectionId: "cs-ride-code" },
      { title: "Case 6: Payment & Notification UML", sectionId: "cs-pay-uml" },
      { title: "Case 6: Payment & Notification Code", sectionId: "cs-pay-code" },
    ],
    blocks: [
      // Page 2: Splitwise UML
      {
        type: "banner",
        id: "cs-sw-uml",
        title: "Case Study 4: Splitwise (Expense Sharing App)",
        subtitle: "Requirements: Users, groups, EQUAL / EXACT / PERCENT splits, pairwise balances, and minimal-transaction settlement.",
        fullWidth: true,
      },
      {
        type: "umlClass",
        caption: "Splitwise Class Diagram (Strategy Pattern for Split Validation)",
        fullWidth: true,
        height: 185,
        classes: [
          { id: "svc", x: 25, y: 70, w: 225, h: 380, name: "ExpenseService", highlight: true, fields: ["- sheet: BalanceSheet", "- strategies: Map"], methods: ["+ addExpense(req)", "+ simplifyDebts()"] },
          { id: "exp", x: 25, y: 600, w: 225, h: 320, name: "Expense", fields: ["- id: String", "- paidBy: String", "- amountPaise: long", "- splits: List<Split>"] },
          { id: "bs", x: 350, y: 70, w: 230, h: 340, name: "BalanceSheet", fields: ["- netMap: Map<User,Long>", "- pairMap: Map<...>"], methods: ["+ record(from, to, amt)"] },
          { id: "sp", x: 350, y: 600, w: 230, h: 270, name: "Split", fields: ["- userId: String", "- amountPaise: long"] },
          { id: "st", x: 675, y: 70, w: 275, h: 300, stereotype: "interface", name: "SplitStrategy", highlight: true, methods: ["+ validateAndCompute(total, in)"] },
          { id: "eq", x: 655, y: 590, w: 140, h: 240, name: "EqualSplit" },
          { id: "ex", x: 810, y: 590, w: 150, h: 240, name: "Exact / Percent" },
        ],
        relations: [
          { from: "svc", to: "bs", fromSide: "right", toSide: "left", type: "composition", label: "updates" },
          { from: "svc", to: "exp", fromSide: "bottom", toSide: "top", type: "dependency", label: "creates" },
          { from: "exp", to: "sp", fromSide: "right", toSide: "left", type: "composition", fromMult: "1", toMult: "1..*" },
          { from: "svc", to: "st", fromSide: "top", toSide: "top", via: [[137, 15], [812, 15]], type: "aggregation", label: "selects" },
          { from: "eq", to: "st", fromSide: "top", toSide: "bottom", toFrac: 0.3, type: "realization", elbow: "midY" },
          { from: "ex", to: "st", fromSide: "top", toSide: "bottom", toFrac: 0.72, type: "realization", elbow: "midY" },
        ],
      },
      {
        type: "callout",
        title: "Rounding & Precision Rule",
        fullWidth: true,
        text: "Never store money as `double`! Use **integer minor units (paise/cents)**. For `Rs 100` split equally across 3 users, assign `3334, 3333, 3333` paise so the split sums to **exactly 10000 paise** with zero penny drift.",
      },

      // Page 3: Splitwise Code & Debt Simplification
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cs-sw-code",
        title: "Case Study 4: Splitwise - Equal Split & Greedy Debt Simplification",
        subtitle: "Net-balance heap matching settles N members in at most N - 1 transfers.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - Remainder-Safe Equal Split & Min-Transfer Settlement",
        fullWidth: true,
        fontSize: 6.4,
        code: `public record Split(String userId, long amountPaise) {}
public record Settlement(String fromUser, String toUser, long amountPaise) {}

public final class EqualSplitStrategy implements SplitStrategy {
  public List<Split> compute(long totalPaise, List<String> userIds) {
    int n = userIds.size();
    long base = totalPaise / n;
    long rem = totalPaise % n;
    List<Split> out = new ArrayList<>(n);
    for (int i = 0; i < n; i++) {
      out.add(new Split(userIds.get(i), base + (i < rem ? 1 : 0))); // Exact sum guaranteed!
    }
    return out;
  }
}

public final class DebtSimplifier {
  // Greedy max-creditor vs max-debtor matching -> O(N log N)
  public List<Settlement> simplify(Map<String, Long> netBalances) {
    PriorityQueue<Map.Entry<String, Long>> creditors =
      new PriorityQueue<>((a, b) -> Long.compare(b.getValue(), a.getValue()));
    PriorityQueue<Map.Entry<String, Long>> debtors =
      new PriorityQueue<>((a, b) -> Long.compare(a.getValue(), b.getValue()));
    for (var e : netBalances.entrySet()) {
      if (e.getValue() > 0) creditors.offer(Map.entry(e.getKey(), e.getValue()));
      else if (e.getValue() < 0) debtors.offer(Map.entry(e.getKey(), e.getValue()));
    }
    List<Settlement> txns = new ArrayList<>();
    while (!creditors.isEmpty() && !debtors.isEmpty()) {
      var cred = creditors.poll(); var debt = debtors.poll();
      long pay = Math.min(cred.getValue(), -debt.getValue());
      txns.add(new Settlement(debt.getKey(), cred.getKey(), pay));
      if (cred.getValue() > pay) creditors.offer(Map.entry(cred.getKey(), cred.getValue() - pay));
      if (-debt.getValue() > pay) debtors.offer(Map.entry(debt.getKey(), debt.getValue() + pay));
    }
    return txns;
  }
}`,
      },

      // Page 4: Ride-Sharing Design & State
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cs-ride-uml",
        title: "Case Study 5: Ride-Sharing System (Uber / Ola Style)",
        subtitle: "Requirements: Rider requests trip, nearest driver matching, surge/regular fare pricing, strict trip lifecycle transitions.",
        fullWidth: true,
      },
      {
        type: "state",
        caption: "Trip Lifecycle State Machine (Prevents Illegal Jumps Like Completing Before Start)",
        fullWidth: true,
        height: 92,
        states: [
          { id: "s0", kind: "start", x: 35, y: 500 },
          { id: "req", x: 170, y: 500, w: 145, label: "REQUESTED" },
          { id: "asg", x: 380, y: 500, w: 145, label: "ASSIGNED", highlight: true },
          { id: "inp", x: 595, y: 500, w: 155, label: "IN_PROGRESS", highlight: true },
          { id: "cmp", x: 820, y: 270, w: 150, label: "COMPLETED" },
          { id: "can", x: 595, y: 820, w: 145, label: "CANCELLED" },
        ],
        transitions: [
          { from: "s0", to: "req" },
          { from: "req", to: "asg", label: "matchDriver()", labelAt: [275, 405] },
          { from: "asg", to: "inp", label: "startTrip()", labelAt: [488, 405], highlight: true },
          { from: "inp", to: "cmp", via: [[705, 500], [705, 270]], label: "complete()", labelAt: [705, 365] },
          { from: "req", to: "can", fromSide: "bottom", toSide: "left", via: [[170, 820]], label: "cancel()", labelAt: [330, 755] },
          { from: "asg", to: "can", fromSide: "bottom", toSide: "top", via: [[380, 680], [595, 680]], label: "cancel()", labelAt: [485, 635] },
        ],
      },
      {
        type: "bullets",
        items: [
          "**Swappable Strategies:** Inject **`DriverMatchingStrategy`** (nearest distance, highest rating, zone match) and **`FareStrategy`** (base + per-km, surge multiplier).",
          "**Concurrency Critical Section:** Two riders requesting near the same idle driver must not both claim that driver - use `driver.tryReserve()` via `AtomicBoolean`!",
        ],
      },
      { type: "colBreak" },
      {
        type: "callout",
        title: "Key Edge Cases",
        items: [
          "No drivers available within radius -> return `Optional.empty()` or throw `NoDriverAvailableException`.",
          "Driver cancels after accepting -> transition back to re-matching or cancel with penalty logic.",
          "Rider retries `requestRide` -> guard with client idempotency token.",
        ],
      },

      // Page 5: Ride-Sharing Java Code
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cs-ride-code",
        title: "Case Study 5: Ride-Sharing - Dispatch & Trip State Service",
        subtitle: "Atomic driver reservation combined with pluggable matching and fare strategies.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - Driver Claim, Matching Strategy & Trip Transition Guard",
        fullWidth: true,
        fontSize: 6.4,
        code: `public record Location(double lat, double lng) {
  public double distanceKmTo(Location o) {
    double dx = lat - o.lat, dy = lng - o.lng;
    return Math.sqrt(dx * dx + dy * dy) * 111.0; // approx planar km
  }
}
public enum TripStatus { REQUESTED, ASSIGNED, IN_PROGRESS, COMPLETED, CANCELLED }

public final class Driver {
  private final String id;
  private volatile Location location;
  private final AtomicBoolean busy = new AtomicBoolean(false);
  public Driver(String id, Location loc) { this.id = id; this.location = loc; }
  public boolean tryReserve() { return busy.compareAndSet(false, true); } // Thread-safe claim
  public void release() { busy.set(false); }
  public boolean isAvailable() { return !busy.get(); }
  public Location getLocation() { return location; }
  public String getId() { return id; }
}

public final class RideService {
  private final MatchingStrategy matcher;
  private final FareStrategy fareStrategy;
  private final Map<String, Trip> trips = new ConcurrentHashMap<>();

  public RideService(MatchingStrategy m, FareStrategy f) { this.matcher = m; this.fareStrategy = f; }

  public Trip requestRide(String riderId, Location pickup, Location drop, List<Driver> drivers) {
    for (Driver d : matcher.rankCandidates(pickup, drivers)) {
      if (d.tryReserve()) { // First thread wins; second automatically tries next-nearest driver
        long fare = fareStrategy.estimatePaise(pickup.distanceKmTo(drop));
        Trip trip = new Trip(UUID.randomUUID().toString(), riderId, d, pickup, drop, fare);
        trips.put(trip.id(), trip);
        return trip;
      }
    }
    throw new IllegalStateException("No drivers available nearby");
  }
}`,
      },

      // Page 6: Payment Gateway & Notification System UML
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cs-pay-uml",
        title: "Case Study 6: Payment Gateway & Notification System",
        subtitle: "Combining Adapter (multiple PSPs), Idempotency, Retry Safety, and Observer-based multi-channel notifications.",
        fullWidth: true,
      },
      {
        type: "flow",
        caption: "Payment Execution + Decoupled Notification Event Flow",
        fullWidth: true,
        boxHeight: 40,
        nodes: [
          { title: "CheckoutSvc", sub: "idempotencyKey" },
          { title: "PaymentSvc", sub: "Dedup + State", highlight: true },
          { title: "ProviderAdapter", sub: "Card / UPI SDK" },
          { title: "EventBus", sub: "PaymentEvent", highlight: true },
          { title: "Notifiers", sub: "Email / SMS / Push" },
        ],
        note: "Notifications run asynchronously via Observer listeners so a slow SMS provider never stalls or rolls back a confirmed payment.",
      },
      {
        type: "table",
        fullWidth: true,
        headers: ["Design Pattern Used", "Exact Role in This System", "Why It Matters"],
        colWidths: [1.4, 2.3, 2.0],
        rows: [
          ["Adapter", "Wraps Razorpay/Stripe/UPI SDKs into one `PaymentProvider` interface.", "Swap or add PSPs without editing `PaymentService`."],
          ["Strategy", "Routes transactions to provider based on mode, fees, or health.", "Supports automatic failover on PSP outage."],
          ["Observer", "Broadcasts `PaymentSucceeded` / `Failed` to independent channels.", "Adding WhatsApp or Slack alerts never edits checkout."],
          ["Idempotency Store", "Caches response keyed by client `idempotencyKey`.", "Network retries return original result with zero double-charge."],
        ],
      },

      // Page 7: Payment & Notification Java Code
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cs-pay-code",
        title: "Case Study 6: Payment & Notification - Clean Java Pipeline",
        subtitle: "Idempotent charge execution plus fault-isolated async Observer dispatch.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - Idempotent PaymentService + Decoupled NotificationDispatcher",
        fullWidth: true,
        fontSize: 6.4,
        code: `public enum PaymentStatus { PENDING, SUCCEEDED, FAILED }
public record PaymentResult(String txnId, PaymentStatus status, String message) {}
public interface PaymentProvider { PaymentResult charge(String userId, long paise, String idemKey); }
public interface PaymentListener { void onPaymentEvent(String userId, PaymentResult result); }

public final class NotificationDispatcher {
  private final List<PaymentListener> listeners = new CopyOnWriteArrayList<>();
  private final ExecutorService executor; // Async fan-out isolates slow channels
  public NotificationDispatcher(ExecutorService executor) { this.executor = executor; }
  public void subscribe(PaymentListener l) { listeners.add(l); }

  public void publish(String userId, PaymentResult res) {
    for (PaymentListener l : listeners) {
      executor.submit(() -> {
        try { l.onPaymentEvent(userId, res); }
        catch (RuntimeException ex) { /* log & alert; never fail other channels! */ }
      });
    }
  }
}

public final class PaymentService {
  private final PaymentProvider provider;
  private final NotificationDispatcher dispatcher;
  private final ConcurrentHashMap<String, PaymentResult> idempotencyCache = new ConcurrentHashMap<>();

  public PaymentService(PaymentProvider p, NotificationDispatcher d) { this.provider = p; this.dispatcher = d; }

  public PaymentResult pay(String userId, long paise, String idemKey) {
    if (paise <= 0) throw new IllegalArgumentException("Amount must be positive");
    // Atomic dedup: retries with same key never invoke provider twice
    PaymentResult result = idempotencyCache.computeIfAbsent(idemKey, k -> provider.charge(userId, paise, k));
    dispatcher.publish(userId, result);
    return result;
  }
}`,
      },
    ],
  },
];
