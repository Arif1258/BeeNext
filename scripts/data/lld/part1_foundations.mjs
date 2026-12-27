export const LLD_FOUNDATIONS_DOCS = [
  // =========================================================================
  // 01. INTRODUCTION TO LOW-LEVEL DESIGN
  // =========================================================================
  {
    filename: "LLD_01_Introduction_to_LLD.pdf",
    moduleTag: "MODULE 01",
    categoryLabel: "SYSTEM DESIGN - LLD",
    title: "Introduction to Low-Level Design",
    subtitle:
      "Core foundations, HLD vs LLD scope, object-oriented pillars, composition trade-offs, and a repeatable interview framework.",
    summaryTitle: "WHAT THIS GUIDE COVERS",
    keyOutcomes: [
      "How LLD translates product requirements into classes and APIs",
      "Clear boundaries between HLD architecture and LLD code design",
      "Four OOP pillars with clean Java implementations",
      "Structured 5-step workflow for machine coding interviews",
    ],
    tocItems: [
      { title: "What is Low-Level Design?", sectionId: "intro-basics" },
      { title: "HLD vs LLD Comparison", sectionId: "hld-vs-lld" },
      { title: "Requirements & Entity Extraction", sectionId: "req-entities" },
      { title: "Four Pillars of OOP", sectionId: "oop-pillars" },
      { title: "Composition vs Inheritance", sectionId: "comp-vs-inh" },
      { title: "Modularity, Cohesion & Coupling", sectionId: "modularity" },
      { title: "5-Step LLD Interview Approach", sectionId: "interview-steps" },
      { title: "Common Beginner Mistakes", sectionId: "mistakes" },
    ],
    blocks: [
      // Page 2: Basics + HLD vs LLD
      {
        type: "banner",
        id: "intro-basics",
        title: "1. What is Low-Level Design (LLD)?",
        subtitle: "Turning functional requirements into clean, extensible classes, interfaces, and interactions.",
        fullWidth: true,
      },
      {
        type: "text",
        text: "**Low-Level Design (LLD)** is the blueprint of a software module before or while writing production code. Where high-level architecture sketches distributed services and databases, LLD zooms inside a single service to decide **which classes exist, what data each class owns, which methods form its contract, and how objects collaborate safely.**",
      },
      {
        type: "heading",
        text: "Why LLD Matters in Engineering & Interviews",
        red: true,
      },
      {
        type: "bullets",
        size: 7.9,
        items: [
          "**Change resilience:** Clean abstractions let teams add a new payment method or pricing rule without rewriting working code.",
          "**Readability:** Well-named classes and focused methods make onboarding and code reviews predictable.",
          "**Testability:** Clear boundaries between business logic and storage allow fast unit tests using fakes or mocks.",
          "**Defect prevention:** Explicit state rules, encapsulation, and immutability stop invalid object states before runtime.",
          "**Interview signal:** Machine coding rounds evaluate clarity of thinking, extensibility, edge-case handling, and clean OOP code.",
        ],
      },
      {
        type: "callout",
        title: "Core Mental Model",
        text: "Good LLD answers: **Who owns this data?**, **What changes next?**, and **Is concurrent access safe?**",
      },
      { type: "colBreak" },
      {
        type: "heading",
        id: "hld-vs-lld",
        text: "2. HLD vs LLD at a Glance",
        red: true,
      },
      {
        type: "table",
        fontSize: 7.0,
        headers: ["Dimension", "High-Level Design (HLD)", "Low-Level Design (LLD)"],
        colWidths: [1.1, 1.45, 1.45],
        rows: [
          ["Primary Goal", "Scalability, availability, fault tolerance", "Maintainability, extensibility, correctness"],
          ["Level of Detail", "Services, gateways, caches, queues, DBs", "Classes, interfaces, methods, data structures"],
          ["Key Artifacts", "Architecture & deployment diagrams", "UML class/sequence diagrams & working code"],
          ["Typical Decisions", "SQL vs NoSQL, sharding, async events", "SOLID rules, patterns, locks, custom exceptions"],
          ["Primary Audience", "Architects, SREs, distributed teams", "Developers, reviewers, feature owners"],
          ["Example Question", "How does checkout handle 50k RPS?", "How do Coupon, Cart, and Payment interact?"],
        ],
      },
      {
        type: "callout",
        title: "How HLD and LLD Connect",
        text: "Think of a **food delivery platform**. HLD decides there is an Order Service, Kafka broker, and PostgreSQL cluster. LLD designs the classes inside Order Service: **Order**, **OrderItem**, **PricingStrategy**, **OrderState**, and **PaymentProcessor**.",
      },
      {
        type: "flow",
        caption: "From Problem Statement to Maintainable Code",
        fullWidth: true,
        boxHeight: 28,
        nodes: [
          { title: "Problem Prompt", sub: "Ambiguous goal" },
          { title: "Requirements", sub: "FRs & NFRs", arrowLabel: "scope" },
          { title: "Core Entities", sub: "Nouns & verbs", arrowLabel: "model" },
          { title: "Class Contracts", sub: "UML & SOLID", arrowLabel: "design", highlight: true },
          { title: "Clean Java Code", sub: "Testable & safe", arrowLabel: "build" },
        ],
        note: "Always delay choosing design patterns until a concrete flexibility or coupling pain point appears in steps 3 or 4.",
      },

      // Page 3: Requirements & Entity Extraction
      { type: "pageBreak" },
      {
        type: "banner",
        id: "req-entities",
        title: "3. Requirements Gathering & Entity Extraction",
        subtitle: "Separating what the system must do from quality constraints and mapping nouns to cohesive objects.",
        fullWidth: true,
      },
      {
        type: "heading",
        text: "Functional vs Non-Functional Requirements",
        red: true,
      },
      {
        type: "bullets",
        items: [
          "**Functional Requirements (FR):** Concrete user actions and business rules. Example: *Users can reserve seats, cancel bookings before showtime, and receive refunds.*",
          "**Non-Functional Requirements (NFR):** Quality attributes shaping internals. Example: *Thread-safe seat locking, O(1) lookup, easy addition of discount rules, clear error codes.*",
          "**Explicit Out-of-Scope:** State what you are *not* building (UI layout, external email SMTP, distributed consensus) so time stays focused on core domain modeling.",
        ],
      },
      {
        type: "heading",
        text: "Noun-Verb Analysis for Entity Discovery",
      },
      {
        type: "text",
        text: "Underline **nouns** to discover candidate classes or value objects, and underline **verbs** to discover responsibilities and methods. Not every noun deserves its own class—some are simple attributes (like price or title).",
      },
      {
        type: "table",
        headers: ["Prompt Phrase", "Kind", "LLD Mapping"],
        colWidths: [1.5, 0.8, 1.7],
        rows: [
          ["Library member borrows book", "Noun", "Member, Book classes"],
          ["borrows / returns", "Verb", "LoanService.checkout(), returnBook()"],
          ["maximum five books", "Constraint", "Policy / validation constant"],
          ["book ISBN and title", "Attribute", "Fields inside Book (not separate class)"],
          ["overdue fine calculation", "Behavior", "FineStrategy interface (extensible)"],
        ],
      },
      { type: "colBreak" },
      {
        type: "heading",
        text: "Mini-Example: Library Loan Domain Model",
        red: true,
      },
      {
        type: "code",
        title: "Java - Cohesive Entities & Value Objects",
        code: `public enum BookStatus { AVAILABLE, BORROWED, RESERVED }

public final class BookCopy {
  private final String copyId;
  private final String isbn;
  private BookStatus status = BookStatus.AVAILABLE;

  public BookCopy(String copyId, String isbn) {
    this.copyId = Objects.requireNonNull(copyId);
    this.isbn = Objects.requireNonNull(isbn);
  }

  public void markBorrowed() {
    if (status != BookStatus.AVAILABLE) {
      throw new IllegalStateException("Copy unavailable");
    }
    this.status = BookStatus.BORROWED;
  }

  public void markReturned() {
    this.status = BookStatus.AVAILABLE;
  }

  public BookStatus getStatus() { return status; }
  public String getCopyId() { return copyId; }
  public String getIsbn() { return isbn; }
}`,
      },
      {
        type: "callout",
        title: "Entity vs Value Object",
        text: "**Entities** have a unique identity that persists over time (User, Ticket, Account). **Value Objects** are defined solely by their attributes and should be immutable (Money, Address, DateRange).",
      },

      // Page 4: Four Pillars of OOP
      { type: "pageBreak" },
      {
        type: "banner",
        id: "oop-pillars",
        title: "4. Four Pillars of Object-Oriented Programming",
        subtitle: "Every LLD principle and GoF design pattern builds directly on these four core mechanics.",
        fullWidth: true,
      },
      {
        type: "table",
        fullWidth: true,
        headers: ["Pillar", "Core Idea", "Practical Mechanism in Java", "Real LLD Benefit"],
        colWidths: [1.0, 1.6, 1.5, 1.5],
        rows: [
          ["Encapsulation", "Bundle data with behavior; hide internal invariants.", "private fields, validated methods, immutable returns", "Prevents external code from setting invalid state (e.g. negative balance)."],
          ["Abstraction", "Expose what an object does, hide how it does it.", "interfaces and abstract classes", "Swap Razorpay, Stripe, or UPI behind one PaymentGateway contract."],
          ["Inheritance", "Share common structure via an is-a hierarchy.", "extends keyword, super constructor", "Reuses common logic when subtype truly obeys base contract."],
          ["Polymorphism", "One interface, multiple runtime behaviors.", "Overriding (runtime) & overloading (compile-time)", "Eliminates fragile if-else chains for types, fees, or formats."],
        ],
      },
      {
        type: "code",
        title: "Java - Encapsulation + Abstraction + Polymorphism Working Together",
        fullWidth: true,
        code: `public interface DiscountPolicy {
  double apply(double subtotal); // Abstraction: callers only know the contract
}

public final class PercentageDiscount implements DiscountPolicy {
  private final double rate; // Encapsulation: validated & private

  public PercentageDiscount(double rate) {
    if (rate < 0 || rate > 0.80) throw new IllegalArgumentException("Invalid rate");
    this.rate = rate;
  }

  @Override
  public double apply(double subtotal) { return subtotal * (1.0 - rate); }
}

public final class CheckoutCalculator {
  public double total(double subtotal, DiscountPolicy policy) {
    if (subtotal < 0) throw new IllegalArgumentException("Negative subtotal");
    return policy.apply(subtotal); // Polymorphism: dispatches to actual policy at runtime
  }
}`,
      },
      {
        type: "callout",
        title: "Abstract Class vs Interface - Quick Interview Rule",
        fullWidth: true,
        items: [
          "Use an **interface** to define a capability or role (`Runnable`, `Comparable`, `NotificationSender`) when unrelated classes share behavior or multiple contracts are needed.",
          "Use an **abstract class** when subclasses share strong identity, common mutable/immutable state fields, constructors, or a protected template skeleton.",
        ],
      },

      // Page 5: Composition vs Inheritance + Modularity
      { type: "pageBreak" },
      {
        type: "banner",
        id: "comp-vs-inh",
        title: "5. Composition vs Inheritance & Modularity",
        subtitle: "Why experienced engineers favor small composable parts over deep class hierarchies.",
        fullWidth: true,
      },
      {
        type: "text",
        text: "**Inheritance** creates tight compile-time coupling: changes to a base class ripple across every subclass, and combining two behaviors leads to **subclass explosion** (`EmailSmsLogger`, `AsyncEmailLogger`, `AsyncSmsLogger`). **Composition** injects behavior objects into a class at runtime so combinations stay linear instead of exponential.",
      },
      {
        type: "compare",
        fullWidth: true,
        left: {
          title: "Rigid Inheritance (Class Explosion)",
          code: `class Duck { void fly() {} void quack() {} }
class RubberDuck extends Duck {
  // Oops! RubberDuck should NOT fly
  @Override void fly() {
    throw new UnsupportedOperationException();
  }
}`,
          note: "Forces unwanted behavior onto subclasses and breaks substitution.",
        },
        right: {
          title: "Flexible Composition (Has-A)",
          code: `interface FlyBehavior { void fly(); }
class NoFly implements FlyBehavior { public void fly() {} }
class WingFly implements FlyBehavior {
  public void fly() { System.out.println("Flying"); }
}
class Duck {
  private final FlyBehavior flyBehavior;
  Duck(FlyBehavior fly) { this.flyBehavior = fly; }
  void performFly() { flyBehavior.fly(); }
}`,
          note: "Behaviors mix and swap cleanly at runtime without broken overrides.",
        },
      },
      {
        type: "heading",
        id: "modularity",
        text: "6. Modularity: High Cohesion & Low Coupling",
        red: true,
      },
      {
        type: "bullets",
        items: [
          "**High Cohesion:** Elements inside a class belong tightly together for one clear purpose (e.g., `InvoiceCalculator` handles tax and totals, not email SMTP).",
          "**Low Coupling:** Modules depend on minimal, stable interfaces rather than another class's internal fields or concrete storage engine.",
          "**Package-by-Feature:** Prefer grouping `booking/`, `payment/`, `notification/` rather than dumping 40 classes into one giant `models/` folder.",
        ],
      },
      { type: "colBreak" },
      {
        type: "heading",
        text: "Quick Decision Guide",
        red: true,
      },
      {
        type: "table",
        headers: ["Situation", "Prefer", "Why"],
        colWidths: [1.5, 0.9, 1.5],
        rows: [
          ["Stable, strict is-a taxonomy", "Inheritance", "Shared contract and core state"],
          ["Mix-and-match behaviors", "Composition", "Avoids combinatorial subclasses"],
          ["Runtime behavior swap", "Composition", "Inject new strategy anytime"],
          ["Third-party library wrapper", "Composition", "Shields core code from SDK churn"],
        ],
      },

      // Page 6: 5-Step Interview Approach + Common Mistakes
      { type: "pageBreak" },
      {
        type: "banner",
        id: "interview-steps",
        title: "7. The 5-Step LLD Interview Approach",
        subtitle: "A calm, time-boxed structure for design discussions and machine coding rounds.",
        fullWidth: true,
      },
      {
        type: "table",
        fullWidth: true,
        headers: ["Step", "Focus Area", "Concrete Outputs", "Common Pitfall to Avoid"],
        colWidths: [0.55, 1.2, 2.1, 1.8],
        rows: [
          ["1", "Clarify Scope", "Write 5 to 6 core FRs, 2 to 3 NFRs, and explicit assumptions.", "Jumping straight to code before confirming edge cases."],
          ["2", "Identify Entities", "List core nouns, value objects, enums, and ownership.", "Creating God classes or empty anemic data bags."],
          ["3", "Define Relationships & APIs", "Sketch UML class diagram + service method signatures.", "Drawing every getter/setter instead of meaningful operations."],
          ["4", "Apply Design Principles", "Introduce SOLID interfaces & patterns where real change exists.", "Stuffing Singleton/Factory/Observer where simple code works."],
          ["5", "Implement & Harden", "Write clean Java, validate inputs, handle concurrency & tests.", "Ignoring race conditions, nulls, or boundary states."],
        ],
      },
      {
        type: "heading",
        id: "mistakes",
        text: "8. Common Beginner Mistakes in LLD",
        red: true,
      },
      {
        type: "bullets",
        items: [
          "**Over-engineering early:** Adding 4 layers of factories for a single concrete implementation wastes time and hides simple domain logic.",
          "**Primitives everywhere:** Passing raw `String status` or `double price` invites typos and currency bugs; prefer enums and typed value objects.",
          "**Mixing I/O with domain logic:** Never embed `System.out.println`, HTTP parsing, or SQL strings inside core domain entities.",
        ],
      },
      { type: "colBreak" },
      {
        type: "heading",
        text: "Good LLD Checklist Before Finishing",
        red: true,
      },
      {
        type: "callout",
        title: "Self-Review Questions",
        items: [
          "If a new requirement arrives (new vehicle type, new payment mode), how many existing classes must I edit?",
          "Are all mutable collections protected from external modification (`List.copyOf` / unmodifiable view)?",
          "Can two concurrent threads corrupt shared booking or inventory state?",
          "Are domain errors surfaced via meaningful exceptions rather than returning `null` or `-1`?",
        ],
      },
    ],
  },

  // =========================================================================
  // 02. SOLID PRINCIPLES
  // =========================================================================
  {
    filename: "LLD_02_SOLID_Principles.pdf",
    moduleTag: "MODULE 02",
    categoryLabel: "SYSTEM DESIGN - LLD",
    title: "SOLID Design Principles",
    subtitle:
      "All five foundational object-oriented design principles explained with clear violating vs refactored Java code and real trade-offs.",
    summaryTitle: "FIVE PRINCIPLES COVERED",
    keyOutcomes: [
      "SRP: Isolate single reasons to change",
      "OCP: Extend behavior safely without editing stable logic",
      "LSP: Keep subtype contracts genuinely substitutable",
      "ISP & DIP: Slim interfaces and invert concrete dependencies",
    ],
    tocItems: [
      { title: "Why SOLID Principles Exist", sectionId: "solid-why" },
      { title: "S - Single Responsibility (SRP)", sectionId: "solid-srp" },
      { title: "O - Open/Closed Principle (OCP)", sectionId: "solid-ocp" },
      { title: "L - Liskov Substitution (LSP)", sectionId: "solid-lsp" },
      { title: "I - Interface Segregation (ISP)", sectionId: "solid-isp" },
      { title: "D - Dependency Inversion (DIP)", sectionId: "solid-dip" },
      { title: "SOLID Summary & Trade-offs", sectionId: "solid-matrix" },
      { title: "Interview Refactoring Scenario", sectionId: "solid-case" },
    ],
    blocks: [
      // Page 2: Overview + SRP
      {
        type: "banner",
        id: "solid-why",
        title: "1. Why SOLID Principles Exist",
        subtitle: "Five guidelines to prevent rigidity, fragility, and tight coupling as codebases grow.",
        fullWidth: true,
      },
      {
        type: "flow",
        caption: "The Five Pillars of Maintainable Object-Oriented Code",
        fullWidth: true,
        boxHeight: 38,
        nodes: [
          { title: "S - SRP", sub: "One reason to change" },
          { title: "O - OCP", sub: "Extend, don't edit" },
          { title: "L - LSP", sub: "Honest subtypes", highlight: true },
          { title: "I - ISP", sub: "Focused contracts" },
          { title: "D - DIP", sub: "Depend on interfaces" },
        ],
      },
      {
        type: "banner",
        id: "solid-srp",
        title: "2. Single Responsibility Principle (SRP)",
        subtitle: "A class should have only one reason to change - serve one cohesive actor or concern.",
        fullWidth: true,
      },
      {
        type: "text",
        text: "SRP does **not** mean a class can only have one method. It means every method in the class belongs to the **same stakeholder or responsibility**. If changing tax calculation, PDF formatting, and email delivery all require editing `Invoice`, that class violates SRP.",
      },
      {
        type: "compare",
        fullWidth: true,
        left: {
          title: "Violation: Multiple Reasons to Change",
          code: `class InvoiceService {
  double calcTotal(List<Item> items) { ... }
  String formatAsPdf(double total) { ... }
  void saveToDatabase(Invoice inv) { ... }
  void sendEmail(String to, String pdf) { ... }
}`,
          note: "Tax team, design team, DBA, and mail team all edit the same class.",
        },
        right: {
          title: "Refactored: Focused Collaborators",
          code: `class TaxCalculator { double total(List<Item> i) { ... } }
class InvoicePdfRenderer { byte[] render(Invoice v) { ... } }
class InvoiceRepository { void save(Invoice v) { ... } }
class InvoiceNotifier { void send(String to, byte[] p) { ... } }`,
          note: "Each class changes for one reason and can be tested in isolation.",
        },
      },

      // Page 3: OCP
      { type: "pageBreak" },
      {
        type: "banner",
        id: "solid-ocp",
        title: "3. Open/Closed Principle (OCP)",
        subtitle: "Software entities should be open for extension, but closed for modification.",
        fullWidth: true,
      },
      {
        type: "text",
        text: "When adding a new feature forces you to reopen and edit a tested `if-else` or `switch` chain, you risk breaking existing behavior. Instead, place the varying logic behind an **interface or abstract type** so new variants are added as new classes.",
      },
      {
        type: "compare",
        fullWidth: true,
        left: {
          title: "Violation: Editing Core Logic Every Time",
          code: `class ShippingCalculator {
  double cost(String mode, double weightKg) {
    if (mode.equals("STANDARD")) return weightKg * 10;
    if (mode.equals("EXPRESS")) return weightKg * 25;
    // Adding DRONE or OVERNIGHT edits this class!
    throw new IllegalArgumentException("Unknown mode");
  }
}`,
          note: "Every new shipping tier risks breaking existing branches.",
        },
        right: {
          title: "Compliant: Polymorphic Extension",
          code: `interface ShippingStrategy {
  double cost(double weightKg);
}
class StandardShipping implements ShippingStrategy {
  public double cost(double w) { return w * 10; }
}
class ExpressShipping implements ShippingStrategy {
  public double cost(double w) { return w * 25; }
}
class ShippingCalculator {
  double cost(ShippingStrategy s, double w) {
    return s.cost(w); // Never edited for new modes!
  }
}`,
          note: "New modes simply implement ShippingStrategy.",
        },
      },
      {
        type: "callout",
        title: "Practical Nuance - Avoid Speculative OCP",
        fullWidth: true,
        text: "Do **not** abstract every single line on day one. Apply OCP at genuine **axes of change** - payment providers, pricing rules, notification channels, export formats, or sorting algorithms.",
      },

      // Page 4: LSP
      { type: "pageBreak" },
      {
        type: "banner",
        id: "solid-lsp",
        title: "4. Liskov Substitution Principle (LSP)",
        subtitle: "Subtypes must be safely substitutable for their base type without altering program correctness.",
        fullWidth: true,
      },
      {
        type: "text",
        text: "Inheritance is about **behavioral compatibility**, not English grammar. Even if a square is mathematically a rectangle, a mutable `Square` extending `Rectangle` violates expectations when callers set width and height independently. Throwing `UnsupportedOperationException` in an override is the classic red flag for an LSP violation.",
      },
      {
        type: "compare",
        fullWidth: true,
        left: {
          title: "Violation: Broken Behavioral Contract",
          code: `class Bird {
  void fly() { System.out.println("Flying"); }
}
class Penguin extends Bird {
  @Override void fly() {
    throw new UnsupportedOperationException("No flight");
  }
}
void migrate(List<Bird> birds) {
  birds.forEach(Bird::fly); // Crashes on Penguin!
}`,
          note: "Callers relying on Bird.fly() crash when given a Penguin.",
        },
        right: {
          title: "Compliant: Honest Hierarchy",
          code: `abstract class Bird { abstract void eat(); }
interface Flyable { void fly(); }

class Sparrow extends Bird implements Flyable {
  public void eat() {}
  public void fly() { System.out.println("Flying"); }
}
class Penguin extends Bird {
  public void eat() {} // No broken fly() contract!
}
void migrate(List<Flyable> flyers) { flyers.forEach(Flyable::fly); }`,
          note: "Only flying birds promise Flyable; migrate() is type-safe.",
        },
      },
      {
        type: "heading",
        text: "Contract Rules to Preserve LSP",
        red: true,
      },
      {
        type: "bullets",
        items: [
          "**Do not strengthen preconditions:** A subtype must accept at least everything the base type accepts.",
          "**Do not weaken postconditions:** A subtype must guarantee at least as much as the base method promised.",
          "**Preserve invariants:** Do not silently skip required validation or mutate base assumptions.",
        ],
      },
      { type: "colBreak" },
      {
        type: "heading",
        text: "Classic Rectangle-Square Remedy",
        red: true,
      },
      {
        type: "text",
        text: "Fix the mutable Rectangle/Square clash by either introducing a shared read-only **`Shape` interface** (`area()`) or making both classes **immutable** value objects so `setWidth()` can never surprise callers by secretly changing height.",
      },

      // Page 5: ISP + DIP
      { type: "pageBreak" },
      {
        type: "banner",
        id: "solid-isp",
        title: "5. Interface Segregation Principle (ISP)",
        subtitle: "Clients should never be forced to implement methods they do not use.",
        fullWidth: true,
      },
      {
        type: "compare",
        fullWidth: true,
        left: {
          title: "Violation: Fat Multi-Purpose Interface",
          code: `interface MultiFunctionDevice {
  void print(String doc);
  void scan(String doc);
  void fax(String doc);
}
class BasicPrinter implements MultiFunctionDevice {
  public void print(String d) { /* ok */ }
  public void scan(String d) { throw new UnsupportedOperationException(); }
  public void fax(String d) { throw new UnsupportedOperationException(); }
}`,
          note: "Simple devices drag in dummy methods and break at runtime.",
        },
        right: {
          title: "Compliant: Role-Specific Interfaces",
          code: `interface Printer { void print(String doc); }
interface Scanner { void scan(String doc); }
interface Fax { void fax(String doc); }

class BasicPrinter implements Printer {
  public void print(String d) { /* clean & complete */ }
}
class OfficeCopier implements Printer, Scanner {
  public void print(String d) { /* ok */ }
  public void scan(String d) { /* ok */ }
}`,
          note: "Implement only the capabilities each class actually supports.",
        },
      },
      {
        type: "banner",
        id: "solid-dip",
        title: "6. Dependency Inversion Principle (DIP)",
        subtitle: "High-level policy modules and low-level details should both depend on abstractions.",
        fullWidth: true,
      },
      {
        type: "compare",
        fullWidth: true,
        left: {
          title: "Violation: Tightly Coupled to Concrete DB",
          code: `class OrderService {
  private final MySqlOrderRepo repo = new MySqlOrderRepo();
  void place(Order o) { repo.insert(o); }
}
// Hard to unit test or switch to PostgreSQL.`,
          note: "Business policy is welded directly to storage technology.",
        },
        right: {
          title: "Compliant: Constructor Injection of Interface",
          code: `interface OrderRepository { void save(Order o); }
class OrderService {
  private final OrderRepository repo;
  OrderService(OrderRepository repo) { this.repo = repo; }
  void place(Order o) { repo.save(o); }
}
// Pass PostgresRepo in prod, InMemoryRepo in tests.`,
          note: "High-level logic owns the interface; details plug into it.",
        },
      },

      // Page 6: UML + Summary Matrix + Refactoring Scenario
      { type: "pageBreak" },
      {
        type: "banner",
        id: "solid-matrix",
        title: "7. SOLID Summary Matrix & Visual Flow",
        subtitle: "Quick revision sheet comparing violation smells, remedies, and trade-offs.",
        fullWidth: true,
      },
      {
        type: "umlClass",
        caption: "DIP & OCP in Action - Notification Architecture",
        fullWidth: true,
        height: 128,
        classes: [
          { id: "svc", x: 30, y: 180, w: 230, h: 640, name: "AlertService", highlight: true, fields: ["- sender: Notifier"], methods: ["+ notifyUser(id, msg)"] },
          { id: "if", x: 360, y: 180, w: 230, h: 600, stereotype: "interface", name: "Notifier", highlight: true, methods: ["+ send(to, msg): void"] },
          { id: "email", x: 690, y: 60, w: 240, h: 380, name: "EmailNotifier", methods: ["+ send(to, msg)"] },
          { id: "sms", x: 690, y: 540, w: 240, h: 380, name: "SmsNotifier", methods: ["+ send(to, msg)"] },
        ],
        relations: [
          { from: "svc", to: "if", fromSide: "right", toSide: "left", type: "association", label: "depends on", highlight: true },
          { from: "email", to: "if", fromSide: "left", toSide: "right", toFrac: 0.72, type: "realization", elbow: "midX" },
          { from: "sms", to: "if", fromSide: "left", toSide: "right", toFrac: 0.28, type: "realization", elbow: "midX" },
        ],
      },
      {
        type: "table",
        fullWidth: true,
        headers: ["Principle", "Code Smell (Violation)", "Core Remedy", "Overuse Risk"],
        colWidths: [0.85, 1.85, 1.8, 1.5],
        rows: [
          ["SRP", "God class mixing business, DB, I/O, formatting", "Split by actor / reason to change", "Dozens of tiny trivial pass-through classes"],
          ["OCP", "Growing switch/if-else on type strings", "Polymorphic interface / Strategy", "Premature abstraction on stable logic"],
          ["LSP", "Subclasses throw UnsupportedOperationException", "Redesign hierarchy / use composition", "Forcing artificial shared base classes"],
          ["ISP", "Classes implement empty/dummy interface methods", "Split fat interface into cohesive roles", "Too many 1-method fragmented contracts"],
          ["DIP", "`new ConcreteDb()` inside business services", "Depend on interface + inject via constructor", "Indirection everywhere with no swap need"],
        ],
      },
      {
        type: "banner",
        id: "solid-case",
        title: "8. Interview Refactoring Walkthrough: Report Generator",
        subtitle: "Spotting all five SOLID principles in one compact design discussion.",
      },
      {
        type: "bullets",
        items: [
          "**SRP:** Separate `ReportDataFetcher`, `ReportFormatter`, and `ReportExporter`.",
          "**OCP:** Add `CsvFormatter` or `PdfFormatter` by implementing `ReportFormatter`.",
          "**LSP:** Do not force `ReadOnlyExporter` to extend a `WritableExporter` contract.",
        ],
      },
      { type: "colBreak" },
      {
        type: "callout",
        title: "Completing ISP & DIP",
        items: [
          "**ISP:** Split `Exportable` (`export()`) from `EmailDeliverable` (`sendEmail()`) so local downloaders ignore SMTP.",
          "**DIP:** `ReportService` accepts `ReportFormatter` and `ReportRepository` interfaces via constructor injection.",
        ],
      },
    ],
  },

  // =========================================================================
  // 03. UML DIAGRAMS
  // =========================================================================
  {
    filename: "LLD_03_UML_Diagrams.pdf",
    moduleTag: "MODULE 03",
    categoryLabel: "SYSTEM DESIGN - LLD",
    title: "Unified Modeling Language (UML)",
    subtitle:
      "Class diagrams, all six object relationships, sequence diagrams, state machines, and use-case modeling for LLD interviews.",
    summaryTitle: "WHAT THIS GUIDE COVERS",
    keyOutcomes: [
      "Structural vs behavioral UML diagram categories",
      "Class box syntax, visibility symbols, and multiplicity",
      "Visual guide to all 6 class relationships in Java",
      "Sequence, activity, state, and end-to-end mini-system UML",
    ],
    tocItems: [
      { title: "Structural vs Behavioral UML", sectionId: "uml-overview" },
      { title: "Class Diagram Notation", sectionId: "uml-class" },
      { title: "All 6 Class Relationships", sectionId: "uml-relations" },
      { title: "Association vs Aggregation vs Composition", sectionId: "uml-aac" },
      { title: "Sequence Diagrams", sectionId: "uml-sequence" },
      { title: "State Machine & Activity Diagrams", sectionId: "uml-state" },
      { title: "Use Case Diagrams", sectionId: "uml-usecase" },
      { title: "End-to-End Online Order UML", sectionId: "uml-e2e" },
    ],
    blocks: [
      // Page 2: Overview + Class Notation
      {
        type: "banner",
        id: "uml-overview",
        title: "1. Structural vs Behavioral UML Diagrams",
        subtitle: "UML gives engineers a shared visual shorthand before committing to lines of code.",
        fullWidth: true,
      },
      {
        type: "table",
        fullWidth: true,
        headers: ["Category", "Diagram Type", "What It Shows", "Interview Priority"],
        colWidths: [1.0, 1.35, 2.25, 1.0],
        rows: [
          ["Structural", "Class Diagram", "Classes, interfaces, attributes, methods, relationships, multiplicity.", "Essential (Top)"],
          ["Structural", "Object / Component", "Runtime instance snapshots or deployable package boundaries.", "Low-Medium"],
          ["Behavioral", "Sequence Diagram", "Ordered method calls and responses between objects over time.", "High"],
          ["Behavioral", "State Machine", "Valid object lifecycle states and transition events/guards.", "High (Orders/ATM)"],
          ["Behavioral", "Use Case Diagram", "Actors interacting with system functional goals.", "Medium (Scope)"],
          ["Behavioral", "Activity Diagram", "Branching workflow steps, decisions, and parallel lanes.", "Medium"],
        ],
      },
      {
        type: "banner",
        id: "uml-class",
        title: "2. Class Diagram Anatomy & Visibility Symbols",
        subtitle: "Every class box has three stacked compartments: Name, Attributes, and Methods.",
      },
      {
        type: "table",
        headers: ["Symbol", "Java Equivalent", "Meaning"],
        colWidths: [0.65, 1.15, 2.0],
        rows: [
          ["+", "public", "Visible to all callers"],
          ["-", "private", "Visible only inside this class"],
          ["#", "protected", "Visible to package & subclasses"],
          ["~", "default (pkg)", "Visible within same package"],
          ["static", "static member", "Belongs to class (underlined in UML)"],
          ["<<interface>>", "interface", "Contract with abstract methods"],
          ["<<abstract>>", "abstract class", "Cannot be instantiated directly"],
        ],
      },
      { type: "colBreak" },
      {
        type: "umlClass",
        caption: "Sample UML Class Box & Stereotypes",
        fullWidth: false,
        height: 170,
        classes: [
          {
            id: "acc",
            x: 60,
            y: 40,
            w: 440,
            h: 880,
            name: "BankAccount",
            highlight: true,
            fields: ["- accountId: String", "- balance: Money", "# dailyLimit: Money"],
            methods: ["+ deposit(m: Money): void", "+ withdraw(m: Money): void", "+ getBalance(): Money", "- validate(m: Money): void"],
          },
          {
            id: "repo",
            x: 560,
            y: 40,
            w: 390,
            h: 410,
            stereotype: "interface",
            name: "AccountRepo",
            methods: ["+ find(id: String)", "+ save(a: BankAccount)"],
          },
          {
            id: "base",
            x: 560,
            y: 520,
            w: 390,
            h: 400,
            stereotype: "abstract",
            name: "AuditEntry",
            fields: ["# id: String"],
            methods: ["+ summary(): String"],
          },
        ],
      },

      // Page 3: All 6 Relationships
      { type: "pageBreak" },
      {
        type: "banner",
        id: "uml-relations",
        title: "3. All Six UML Class Relationships",
        subtitle: "Arrows distinguish lifetime ownership, inheritance, contracts, and temporary usage.",
        fullWidth: true,
      },
      {
        type: "table",
        fullWidth: true,
        headers: ["Relationship", "Notation", "Java Mapping", "Lifetime / Ownership", "Classic Example"],
        colWidths: [1.1, 1.0, 1.35, 1.35, 1.2],
        rows: [
          ["Inheritance (IS-A)", "Solid + hollow triangle", "`class B extends A`", "Compile-time hierarchy", "Car extends Vehicle"],
          ["Realization", "Dashed + hollow triangle", "`class B implements I`", "Contract implementation", "StripePay implements Payment"],
          ["Association", "Solid line / arrow", "Field reference", "Independent lifetimes", "Teacher teaches Student"],
          ["Aggregation (HAS-A)", "Hollow diamond ->", "Injected/shared ref", "Part survives whole", "Department has Professor"],
          ["Composition (PART-OF)", "Filled diamond ->", "Owned private field", "Part dies with whole", "House owns Room"],
          ["Dependency (USES-A)", "Dashed open arrow", "Method param / local", "Temporary usage only", "Report uses PdfExporter"],
        ],
      },
      {
        type: "umlClass",
        caption: "Visual Notation Key - All Six Connectors in Practice",
        fullWidth: true,
        height: 185,
        classes: [
          { id: "veh", x: 30, y: 60, w: 155, h: 250, stereotype: "abstract", name: "Vehicle" },
          { id: "car", x: 30, y: 610, w: 155, h: 250, name: "Car", highlight: true },
          { id: "eng", x: 255, y: 610, w: 145, h: 250, name: "Engine" },
          { id: "drv", x: 255, y: 60, w: 145, h: 250, name: "Driver" },
          { id: "pay", x: 500, y: 60, w: 165, h: 250, stereotype: "interface", name: "Payable", highlight: true },
          { id: "card", x: 500, y: 610, w: 165, h: 250, name: "CardPay" },
          { id: "dept", x: 750, y: 60, w: 175, h: 250, name: "Fleet" },
          { id: "svc", x: 750, y: 610, w: 175, h: 250, name: "Service" },
        ],
        relations: [
          { from: "car", to: "veh", fromSide: "top", toSide: "bottom", type: "inheritance", label: "extends" },
          { from: "car", to: "eng", fromSide: "right", toSide: "left", type: "composition", label: "owns", fromMult: "1", toMult: "1", highlight: true },
          { from: "drv", to: "car", fromSide: "bottom", toSide: "top", fromFrac: 0.35, toFrac: 0.85, via: [[306, 515], [162, 515]], type: "association", label: "drives", labelAt: [234, 515] },
          { from: "card", to: "pay", fromSide: "top", toSide: "bottom", type: "realization", label: "implements", highlight: true },
          { from: "dept", to: "veh", fromSide: "left", toSide: "right", type: "aggregation", elbow: "midY", via: [[460, 185], [460, 445], [215, 445], [215, 185]], label: "has-a (shared)" },
          { from: "svc", to: "card", fromSide: "left", toSide: "right", type: "dependency", label: "uses" },
        ],
      },
      {
        type: "callout",
        id: "uml-aac",
        title: "Multiplicity Cheat Sheet",
        fullWidth: true,
        text: "**1** (exactly one)  |  **0..1** (optional)  |  **1..*** (at least one)  |  **0..*** or ***** (zero or many). Always annotate cardinality near the opposite class box.",
      },

      // Page 4: Association vs Aggregation vs Composition + Sequence Diagram
      { type: "pageBreak" },
      {
        type: "banner",
        id: "uml-sequence",
        title: "4. Sequence Diagrams: Tracing Runtime Flows",
        subtitle: "Ideal for illustrating locking, payment callbacks, retries, and synchronous vs async steps.",
        fullWidth: true,
      },
      {
        type: "sequence",
        caption: "Seat Booking Sequence - Synchronous Request, Lock Acquisition & Payment",
        fullWidth: true,
        actors: ["Client", "BookingCtrl", "SeatLockSvc", "PaymentGW", "BookingRepo"],
        messages: [
          { from: 0, to: 1, label: "bookSeats(showId, seatIds)" },
          { from: 1, to: 2, label: "lockSeats(seatIds, userId, ttl)", highlight: true },
          { from: 2, to: 1, label: "locked=true (temp hold)", ret: true },
          { from: 1, to: 3, label: "charge(amount, idempotencyKey)" },
          { from: 3, to: 1, label: "PaymentSuccess(txnId)", ret: true },
          { from: 1, to: 4, label: "saveConfirmed(booking, txnId)" },
          { from: 1, to: 2, label: "releaseLock(seatIds)" },
          { from: 1, to: 0, label: "201 Confirmed(bookingId)", ret: true, highlight: true },
        ],
      },
      {
        type: "bullets",
        items: [
          "**Solid filled arrow:** Synchronous call where caller waits for completion.",
          "**Dashed open arrow:** Return value or asynchronous callback response.",
          "**Vertical dashed line:** Object **lifeline** showing existence over time top-to-bottom.",
          "**Self-arrow:** Internal helper or validation call executed by the same object.",
        ],
      },
      { type: "colBreak" },
      {
        type: "callout",
        title: "When to Draw a Sequence Diagram",
        text: "In interviews, draw a quick sequence diagram whenever **order of calls matters**: seat reservation + payment timeout, cache-aside miss/fill, or OAuth token exchange. Keep it to 4 to 5 actors.",
      },

      // Page 5: State Machine + Use Case Diagrams
      { type: "pageBreak" },
      {
        type: "banner",
        id: "uml-state",
        title: "5. State Machine & Use Case Modeling",
        subtitle: "Mapping legal lifecycle transitions prevents impossible states like refunding an unpaid order.",
        fullWidth: true,
      },
      {
        type: "state",
        caption: "Order Lifecycle State Machine Diagram",
        fullWidth: true,
        height: 120,
        states: [
          { id: "s0", kind: "start", x: 35, y: 500 },
          { id: "cr", x: 165, y: 500, w: 135, label: "CREATED" },
          { id: "pd", x: 375, y: 500, w: 120, label: "PAID", highlight: true },
          { id: "sh", x: 585, y: 500, w: 130, label: "SHIPPED" },
          { id: "dl", x: 790, y: 260, w: 140, label: "DELIVERED", highlight: true },
          { id: "cx", x: 585, y: 800, w: 140, label: "CANCELLED" },
          { id: "end", kind: "end", x: 945, y: 260 },
        ],
        transitions: [
          { from: "s0", to: "cr" },
          { from: "cr", to: "pd", label: "pay()", labelAt: [270, 420], highlight: true },
          { from: "pd", to: "sh", label: "dispatch()", labelAt: [480, 420] },
          { from: "sh", to: "dl", via: [[685, 500], [685, 260]], label: "deliver()", labelAt: [685, 360] },
          { from: "dl", to: "end" },
          { from: "cr", to: "cx", fromSide: "bottom", toSide: "left", via: [[165, 800]], label: "cancel()", labelAt: [330, 740] },
          { from: "pd", to: "cx", fromSide: "bottom", toSide: "top", via: [[375, 675], [585, 675]], label: "refund()", labelAt: [480, 645] },
        ],
      },
      {
        type: "heading",
        id: "uml-usecase",
        text: "6. Use Case & Activity Diagrams",
        red: true,
      },
      {
        type: "bullets",
        items: [
          "**Use Case Diagram:** Defines **actors** (Customer, Admin, Payment Gateway) outside a system boundary box connected to oval functional goals (*Search Movies*, *Book Seats*, *Cancel Ticket*).",
          "**<<include>>:** Mandatory shared sub-step (e.g., *Book Ticket* always includes *Authenticate User*).",
          "**<<extend>>:** Optional branch triggered conditionally (e.g., *Apply Coupon* extends *Checkout*).",
          "**Activity Diagram:** Flowchart of steps, decision diamonds, and fork/join bars for parallel tasks.",
        ],
      },
      { type: "colBreak" },
      {
        type: "code",
        title: "Java - Composition vs Aggregation in Code",
        code: `// Composition: Order creates & owns its OrderItems
class Order {
  private final List<OrderItem> items = new ArrayList<>();
  void addItem(String sku, int qty, double price) {
    items.add(new OrderItem(sku, qty, price)); // dies with Order
  }
}

// Aggregation: Department references existing Professors
class Department {
  private final List<Professor> faculty;
  Department(List<Professor> faculty) {
    this.faculty = new ArrayList<>(faculty); // shared, survives
  }
}`,
      },

      // Page 6: End-to-End Mini System UML
      { type: "pageBreak" },
      {
        type: "banner",
        id: "uml-e2e",
        title: "7. End-to-End UML Walkthrough: Online Shopping",
        subtitle: "Combining interfaces, composition, aggregation, and association in one cohesive class diagram.",
        fullWidth: true,
      },
      {
        type: "umlClass",
        caption: "Mini E-Commerce Class Diagram (All Key Relationships Combined)",
        fullWidth: true,
        height: 235,
        classes: [
          { id: "cust", x: 20, y: 80, w: 175, h: 360, name: "Customer", fields: ["- id: String", "- name: String"], methods: ["+ placeOrder(): Order"] },
          { id: "cart", x: 20, y: 580, w: 175, h: 340, name: "Cart", fields: ["- items: List"], methods: ["+ add(p, qty)", "+ total(): Money"] },
          { id: "ord", x: 290, y: 80, w: 205, h: 420, name: "Order", highlight: true, fields: ["- orderId: String", "- status: OrderState"], methods: ["+ checkout()", "+ cancel()"] },
          { id: "item", x: 290, y: 630, w: 205, h: 300, name: "OrderItem", fields: ["- sku: String", "- qty: int", "- unitPrice: Money"] },
          { id: "pgw", x: 605, y: 80, w: 200, h: 310, stereotype: "interface", name: "PaymentMethod", highlight: true, methods: ["+ pay(m: Money): bool"] },
          { id: "upi", x: 590, y: 620, w: 145, h: 260, name: "UpiPayment", methods: ["+ pay(m): bool"] },
          { id: "crd", x: 765, y: 620, w: 165, h: 260, name: "CardPayment", methods: ["+ pay(m): bool"] },
          { id: "prod", x: 840, y: 120, w: 140, h: 260, name: "Product", fields: ["- sku: String", "- price: Money"] },
        ],
        relations: [
          { from: "cust", to: "cart", fromSide: "bottom", toSide: "top", type: "composition", fromMult: "1", toMult: "1", label: "owns" },
          { from: "cust", to: "ord", fromSide: "right", toSide: "left", type: "association", fromMult: "1", toMult: "*", label: "places" },
          { from: "ord", to: "item", fromSide: "bottom", toSide: "top", type: "composition", fromMult: "1", toMult: "1..*", label: "contains", highlight: true },
          { from: "ord", to: "pgw", fromSide: "right", toSide: "left", type: "dependency", label: "uses" },
          { from: "upi", to: "pgw", fromSide: "top", toSide: "bottom", toFrac: 0.35, type: "realization", elbow: "midY" },
          { from: "crd", to: "pgw", fromSide: "top", toSide: "bottom", toFrac: 0.7, type: "realization", elbow: "midY" },
          { from: "item", to: "prod", fromSide: "right", toSide: "bottom", via: [[540, 780], [540, 480], [910, 480]], type: "aggregation", label: "references" },
        ],
      },
      {
        type: "callout",
        title: "Interview Drawing Tip",
        fullWidth: true,
        items: [
          "Sketch **entities and cardinalities first**, then layer interfaces (`PaymentMethod`) and helper services. Never waste time drawing trivial getters/setters.",
          "Double-check every arrow direction: **inheritance & realization point toward the parent/interface**; **composition diamonds sit on the owner side**.",
        ],
      },
    ],
  },
];
