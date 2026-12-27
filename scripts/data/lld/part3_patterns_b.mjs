export const LLD_PATTERNS_B_DOCS = [
  // =========================================================================
  // 06. BEHAVIOURAL DESIGN PATTERNS
  // =========================================================================
  {
    filename: "LLD_06_Behavioural_Design_Patterns.pdf",
    moduleTag: "MODULE 06",
    categoryLabel: "SYSTEM DESIGN - LLD",
    title: "Behavioural Design Patterns",
    subtitle:
      "Designing clean object communication, interchangeable algorithms, lifecycle states, pipelines, undo/redo, and traversals.",
    summaryTitle: "ALL 10 PATTERNS COVERED",
    keyOutcomes: [
      "Strategy, Observer, State & Command with full Java examples",
      "Chain of Responsibility, Template Method & Iterator",
      "Mediator, Memento & Visitor double-dispatch",
      "Matrix comparing commonly confused behavioural patterns",
    ],
    tocItems: [
      { title: "Strategy Pattern", sectionId: "bh-strategy" },
      { title: "Observer Pattern", sectionId: "bh-observer" },
      { title: "State Pattern", sectionId: "bh-state" },
      { title: "Command Pattern & Undo/Redo", sectionId: "bh-command" },
      { title: "Chain of Responsibility", sectionId: "bh-cor" },
      { title: "Template Method Pattern", sectionId: "bh-template" },
      { title: "Iterator & Mediator Patterns", sectionId: "bh-it-med" },
      { title: "Memento & Visitor Patterns", sectionId: "bh-mem-vis" },
      { title: "Behavioural Comparison Matrix", sectionId: "bh-matrix" },
    ],
    blocks: [
      // Page 2: Strategy + Observer
      {
        type: "banner",
        id: "bh-strategy",
        title: "1. Strategy Pattern",
        subtitle: "Encapsulate interchangeable algorithms behind one interface and swap them at runtime.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - Runtime Fare Calculation Strategies",
        code: `interface FareStrategy { double compute(double km); }

class RegularFare implements FareStrategy {
  public double compute(double km) { return 30 + km * 12; }
}
class SurgeFare implements FareStrategy {
  private final double mult;
  SurgeFare(double mult) { this.mult = mult; }
  public double compute(double km) { return (30 + km * 12) * mult; }
}
class RidePricer {
  private FareStrategy strategy;
  RidePricer(FareStrategy s) { this.strategy = s; }
  void setStrategy(FareStrategy s) { this.strategy = s; }
  double quote(double km) { return strategy.compute(km); }
}`,
      },
      {
        type: "text",
        text: "**Use when:** Multiple pricing, routing, eviction (LRU/LFU), or sorting rules share the same goal and callers need runtime swapping without `if-else` blocks.",
      },
      { type: "colBreak" },
      {
        type: "banner",
        id: "bh-observer",
        title: "2. Observer Pattern",
        subtitle: "One-to-many subscription so dependents auto-update whenever subject state changes.",
      },
      {
        type: "code",
        title: "Java - Price Alert Publish-Subscribe",
        code: `interface PriceObserver { void onPrice(String sku, double p); }

class StockTracker {
  private final List<PriceObserver> listeners =
    new CopyOnWriteArrayList<>();

  void subscribe(PriceObserver o) { listeners.add(o); }
  void unsubscribe(PriceObserver o) { listeners.remove(o); }

  void updatePrice(String sku, double price) {
    for (PriceObserver o : listeners) {
      o.onPrice(sku, price);
    }
  }
}`,
      },
      {
        type: "callout",
        title: "Production Watch-Out",
        text: "Always support **`unsubscribe()`** (or weak refs) to avoid memory leaks, and guard against slow observers blocking producers by using async executors or queues.",
      },

      // Page 3: State Pattern + Diagram
      { type: "pageBreak" },
      {
        type: "banner",
        id: "bh-state",
        title: "3. State Pattern",
        subtitle: "Allow an object to alter its behavior cleanly when its internal lifecycle state changes.",
        fullWidth: true,
      },
      {
        type: "state",
        caption: "Vending Machine Lifecycle Transitions (Each State Owns Valid Actions)",
        fullWidth: true,
        height: 98,
        states: [
          { id: "s0", kind: "start", x: 35, y: 500 },
          { id: "idle", x: 185, y: 500, w: 155, label: "IDLE" },
          { id: "hasm", x: 445, y: 500, w: 170, label: "HAS_MONEY", highlight: true },
          { id: "disp", x: 720, y: 500, w: 165, label: "DISPENSING", highlight: true },
        ],
        transitions: [
          { from: "s0", to: "idle" },
          { from: "idle", to: "hasm", label: "insertCoin()", labelAt: [315, 390] },
          { from: "hasm", to: "disp", label: "selectItem()", labelAt: [582, 390], highlight: true },
          { from: "disp", to: "idle", fromSide: "bottom", toSide: "bottom", via: [[720, 820], [185, 820]], label: "complete()", labelAt: [450, 760] },
          { from: "hasm", to: "idle", fromSide: "top", toSide: "top", via: [[445, 190], [185, 190]], label: "refund()", labelAt: [315, 145] },
        ],
      },
      {
        type: "code",
        title: "Java - State Interface Eliminating Giant Switch Statements",
        fullWidth: true,
        code: `interface MachineState {
  void insertCoin(VendingMachine m);
  void selectItem(VendingMachine m);
  void dispense(VendingMachine m);
}
class IdleState implements MachineState {
  public void insertCoin(VendingMachine m) { m.setState(new HasMoneyState()); }
  public void selectItem(VendingMachine m) { throw new IllegalStateException("Insert coin first"); }
  public void dispense(VendingMachine m)   { throw new IllegalStateException("No coin inserted"); }
}
class VendingMachine {
  private MachineState state = new IdleState();
  void setState(MachineState s) { this.state = s; }
  public void insertCoin() { state.insertCoin(this); }
  public void selectItem() { state.selectItem(this); }
  public void dispense()   { state.dispense(this); }
}`,
      },

      // Page 4: Command + Chain of Responsibility
      { type: "pageBreak" },
      {
        type: "banner",
        id: "bh-command",
        title: "4. Command Pattern (Actions as Objects)",
        subtitle: "Encapsulate requests as objects to support queuing, auditing, macros, and Undo/Redo.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - Undoable Editor Command & History Stack",
        code: `interface Command {
  void execute();
  void undo();
}
class AppendTextCommand implements Command {
  private final StringBuilder doc;
  private final String text;
  AppendTextCommand(StringBuilder doc, String text) {
    this.doc = doc; this.text = text;
  }
  public void execute() { doc.append(text); }
  public void undo() {
    doc.delete(doc.length() - text.length(), doc.length());
  }
}
class CommandHistory {
  private final Deque<Command> undoStack = new ArrayDeque<>();
  void run(Command cmd) { cmd.execute(); undoStack.push(cmd); }
  void undoLast() {
    if (!undoStack.isEmpty()) undoStack.pop().undo();
  }
}`,
      },
      { type: "colBreak" },
      {
        type: "banner",
        id: "bh-cor",
        title: "5. Chain of Responsibility",
        subtitle: "Pass a request along linked handlers until one handles it or rejects it.",
      },
      {
        type: "flow",
        caption: "HTTP / API Middleware Pipeline",
        fullWidth: false,
        boxHeight: 34,
        nodes: [
          { title: "Auth", sub: "JWT check" },
          { title: "RateLimit", sub: "Quota", highlight: true },
          { title: "Validate", sub: "Payload" },
          { title: "Handler", sub: "Core logic" },
        ],
      },
      {
        type: "code",
        title: "Java - Handler Chain Base Class",
        code: `abstract class Handler {
  private Handler next;
  Handler linkWith(Handler next) {
    this.next = next; return next;
  }
  public boolean handle(Request req) {
    if (!process(req)) return false;
    return next == null || next.handle(req);
  }
  protected abstract boolean process(Request req);
}`,
      },

      // Page 5: Template Method + Iterator + Mediator
      { type: "pageBreak" },
      {
        type: "banner",
        id: "bh-template",
        title: "6. Template Method Pattern",
        subtitle: "Freeze the skeleton of an algorithm in a base class and let subclasses fill in variable steps.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - Fixed Data Export Workflow",
        code: `abstract class ReportExporter {
  // final prevents subclasses from altering sequence
  public final void export() {
    List<String> rows = fetchRows();
    String body = format(rows);
    writeOutput(body);
  }
  protected abstract List<String> fetchRows();
  protected abstract String format(List<String> rows);
  protected void writeOutput(String s) { System.out.println(s); }
}
class CsvExporter extends ReportExporter {
  protected List<String> fetchRows() { return List.of("a,1"); }
  protected String format(List<String> r) { return String.join("\\n", r); }
}`,
      },
      {
        type: "heading",
        id: "bh-it-med",
        text: "7. Iterator Pattern",
        red: true,
      },
      {
        type: "text",
        text: "Provides a uniform way (`hasNext()` / `next()`) to traverse arrays, trees, linked lists, or paginated APIs without exposing internal storage. Java's `Iterable<T>` and enhanced `for-each` loop implement this pattern directly.",
      },
      { type: "colBreak" },
      {
        type: "heading",
        text: "8. Mediator Pattern",
        red: true,
      },
      {
        type: "text",
        text: "Replaces messy N-to-N direct references between peers with a **central coordinator hub**. Every peer talks *only* to the mediator (e.g., **ChatRoom**, **AirTrafficTower**, or **AuctionHouse**).",
      },
      {
        type: "code",
        title: "Java - ChatRoom Mediator",
        code: `interface ChatMediator {
  void broadcast(String msg, User sender);
}
class ChatRoom implements ChatMediator {
  private final List<User> users = new ArrayList<>();
  void join(User u) { users.add(u); }
  public void broadcast(String msg, User sender) {
    for (User u : users) {
      if (u != sender) u.receive(sender.name + ": " + msg);
    }
  }
}
// Users hold ChatMediator instead of all other Users.`,
      },
      {
        type: "callout",
        title: "Watch Out for God Mediators",
        text: "If every rule lands inside the mediator, it becomes a monolith. Keep mediators focused on **routing and coordination**, not domain computation.",
      },

      // Page 6: Memento + Visitor + Comparison Matrix
      { type: "pageBreak" },
      {
        type: "banner",
        id: "bh-mem-vis",
        title: "9. Memento & 10. Visitor Patterns",
        subtitle: "Encapsulated state snapshots for rollback, and double dispatch for operations over object trees.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - Memento (Snapshot Without Breaking Encapsulation)",
        code: `public final class EditorMemento { // immutable snapshot
  private final String content;
  EditorMemento(String content) { this.content = content; }
  String getContent() { return content; }
}
class TextEditor {
  private String content = "";
  void write(String s) { content += s; }
  EditorMemento save() { return new EditorMemento(content); }
  void restore(EditorMemento m) { this.content = m.getContent(); }
}`,
      },
      { type: "colBreak" },
      {
        type: "code",
        title: "Java - Visitor (Double Dispatch for New Operations)",
        code: `interface ShapeVisitor {
  void visitCircle(Circle c);
  void visitRect(Rect r);
}
interface Shape { void accept(ShapeVisitor v); }
class Circle implements Shape {
  final double r; Circle(double r) { this.r = r; }
  public void accept(ShapeVisitor v) { v.visitCircle(this); }
}
class AreaVisitor implements ShapeVisitor {
  public void visitCircle(Circle c) { /* pi * r * r */ }
  public void visitRect(Rect r) { /* w * h */ }
}
// Easy to add XmlExportVisitor without editing Shape classes.`,
      },
      {
        type: "banner",
        id: "bh-matrix",
        title: "11. Behavioural Patterns Comparison Matrix",
        subtitle: "Key interview distinctions between frequently confused behavioural patterns.",
        fullWidth: true,
      },
      {
        type: "table",
        fullWidth: true,
        headers: ["Comparison", "Core Distinction", "Rule of Thumb"],
        colWidths: [1.5, 2.5, 2.0],
        rows: [
          ["Strategy vs State", "Strategy algorithms are independent & swapped by caller. State transitions itself through lifecycle.", "Strategy = HOW; State = WHEN/LIFECYCLE."],
          ["Command vs Strategy", "Command turns a request + target + undo data into a storable object. Strategy wraps a pure algorithm.", "Need Undo/Queue/Log -> Command."],
          ["Observer vs Mediator", "Observer broadcasts events one-to-many. Mediator centralizes complex multi-peer routing.", "Pub/sub feed -> Observer; Chat/UI hub -> Mediator."],
          ["Template vs Strategy", "Template uses inheritance for fixed skeleton steps. Strategy uses composition to swap the whole algorithm.", "Fixed sequence + hooks -> Template Method."],
          ["Memento vs Command", "Memento stores state snapshots. Command stores inverse delta operations.", "Large state + tiny edits -> Command; simple rollback -> Memento."],
          ["Visitor Trade-off", "Adding new operations is easy; adding a new Element subclass forces edits to every Visitor interface.", "Use Visitor only when element types rarely change."],
        ],
      },
    ],
  },
];
