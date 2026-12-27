export const LLD_PATTERNS_A_DOCS = [
  // =========================================================================
  // 04. CREATIONAL DESIGN PATTERNS
  // =========================================================================
  {
    filename: "LLD_04_Creational_Design_Patterns.pdf",
    moduleTag: "MODULE 04",
    categoryLabel: "SYSTEM DESIGN - LLD",
    title: "Creational Design Patterns",
    subtitle:
      "Controlling how objects are instantiated without scattering concrete constructors across business logic.",
    summaryTitle: "PATTERNS COVERED",
    keyOutcomes: [
      "Thread-safe Singleton variants & reflection/serialization traps",
      "Simple Factory vs Factory Method vs Abstract Factory",
      "Builder pattern for immutable objects & optional params",
      "Prototype cloning (shallow vs deep) & pattern selection matrix",
    ],
    tocItems: [
      { title: "Why Creational Patterns?", sectionId: "cr-why" },
      { title: "Singleton Pattern (Thread-Safe)", sectionId: "cr-singleton" },
      { title: "Factory Method & Simple Factory", sectionId: "cr-factory" },
      { title: "Abstract Factory Pattern", sectionId: "cr-abstract" },
      { title: "Builder Pattern", sectionId: "cr-builder" },
      { title: "Prototype Pattern", sectionId: "cr-prototype" },
      { title: "Creational Comparison Matrix", sectionId: "cr-matrix" },
    ],
    blocks: [
      // Page 2: Why + Singleton
      {
        type: "banner",
        id: "cr-why",
        title: "1. Why Creational Design Patterns Matter",
        subtitle: "Decoupling object construction from object usage keeps systems flexible and testable.",
        fullWidth: true,
      },
      {
        type: "text",
        text: "Calling `new ConcreteClass()` directly inside business services welds callers to a specific implementation, duplicates complex setup rules, and makes unit testing hard. **Creational patterns** encapsulate *which* class gets instantiated, *how* its parts are assembled, and *how many* instances exist.",
      },
      {
        type: "banner",
        id: "cr-singleton",
        title: "2. Singleton Pattern",
        subtitle: "Ensure a class has only one instance and provide a controlled global access point.",
        fullWidth: true,
      },
      {
        type: "text",
        text: "**Real-world uses:** Configuration loader, database connection pool, logger registry, metrics collector. Always consider **Dependency Injection** first because hidden global singletons complicate unit tests.",
      },
      {
        type: "table",
        headers: ["Implementation", "Lazy?", "Thread-Safe?", "Interview Verdict"],
        colWidths: [1.35, 0.65, 0.85, 1.35],
        rows: [
          ["Eager Static Field", "No", "Yes", "Simple when cheap to create"],
          ["Synchronized Method", "Yes", "Yes", "Slow lock on every call"],
          ["Double-Checked Locking", "Yes", "Yes (volatile!)", "Classic interview favorite"],
          ["Bill Pugh Inner Holder", "Yes", "Yes", "Cleanest lazy class-loader init"],
          ["Enum Singleton", "No", "Yes", "Safe vs reflection & serialization"],
        ],
      },
      { type: "colBreak" },
      {
        type: "code",
        title: "Java - Double-Checked Locking & Bill Pugh Holder",
        code: `// 1. Double-Checked Locking (requires volatile!)
public final class ConfigManager {
  private static volatile ConfigManager instance;
  private ConfigManager() {} // prevent external new

  public static ConfigManager getInstance() {
    if (instance == null) {
      synchronized (ConfigManager.class) {
        if (instance == null) {
          instance = new ConfigManager();
        }
      }
    }
    return instance;
  }
}

// 2. Bill Pugh Static Holder (zero explicit locks)
public final class LoggerRegistry {
  private LoggerRegistry() {}
  private static class Holder {
    static final LoggerRegistry INSTANCE = new LoggerRegistry();
  }
  public static LoggerRegistry getInstance() {
    return Holder.INSTANCE;
  }
}`,
      },
      {
        type: "callout",
        title: "Interview Trap: Why is volatile Mandatory?",
        text: "`instance = new ConfigManager()` can be reordered by the JVM into (1) allocate memory, (2) assign reference, (3) run constructor. Without **`volatile`**, another thread may observe a non-null, half-constructed object!",
      },

      // Page 3: Factory Method & Simple Factory
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cr-factory",
        title: "3. Factory Method & Simple Factory",
        subtitle: "Delegate object instantiation so client code programs strictly against interfaces.",
        fullWidth: true,
      },
      {
        type: "umlClass",
        caption: "Factory Method Pattern - Deferring Product Creation to Subclasses",
        fullWidth: true,
        height: 120,
        classes: [
          { id: "creator", x: 30, y: 120, w: 230, h: 360, stereotype: "abstract", name: "NotificationCreator", highlight: true, methods: ["+ notify(to, msg)", "# createSender(): Sender"] },
          { id: "emailc", x: 30, y: 630, w: 200, h: 270, name: "EmailCreator", methods: ["# createSender()"] },
          { id: "smsc", x: 260, y: 630, w: 185, h: 270, name: "SmsCreator", methods: ["# createSender()"] },
          { id: "prod", x: 560, y: 120, w: 210, h: 330, stereotype: "interface", name: "Sender", highlight: true, methods: ["+ send(to, msg)"] },
          { id: "emailp", x: 530, y: 630, w: 180, h: 270, name: "EmailSender", methods: ["+ send(to, msg)"] },
          { id: "smsp", x: 740, y: 630, w: 190, h: 270, name: "SmsSender", methods: ["+ send(to, msg)"] },
        ],
        relations: [
          { from: "emailc", to: "creator", fromSide: "top", toSide: "bottom", toFrac: 0.3, type: "inheritance", elbow: "midY" },
          { from: "smsc", to: "creator", fromSide: "top", toSide: "bottom", toFrac: 0.75, type: "inheritance", elbow: "midY" },
          { from: "creator", to: "prod", fromSide: "right", toSide: "left", type: "dependency", label: "creates", highlight: true },
          { from: "emailp", to: "prod", fromSide: "top", toSide: "bottom", toFrac: 0.35, type: "realization", elbow: "midY" },
          { from: "smsp", to: "prod", fromSide: "top", toSide: "bottom", toFrac: 0.7, type: "realization", elbow: "midY" },
        ],
      },
      {
        type: "code",
        title: "Java - Simple Factory (Registry Style, OCP Friendly)",
        code: `public final class PaymentFactory {
  private static final Map<String, Supplier<Payment>> REGISTRY =
    new HashMap<>();

  static {
    REGISTRY.put("CARD", CardPayment::new);
    REGISTRY.put("UPI", UpiPayment::new);
  }

  public static void register(String type, Supplier<Payment> fn) {
    REGISTRY.put(type.toUpperCase(), fn);
  }

  public static Payment create(String type) {
    Supplier<Payment> fn = REGISTRY.get(type.toUpperCase());
    if (fn == null) throw new IllegalArgumentException("Unknown type");
    return fn.get();
  }
}`,
      },
      { type: "colBreak" },
      {
        type: "heading",
        text: "Simple Factory vs Factory Method",
        red: true,
      },
      {
        type: "bullets",
        items: [
          "**Simple Factory:** One helper class uses a map or `switch` to create products. Pragmatic and fast for small systems.",
          "**Factory Method:** Base creator defines workflow + abstract `createProduct()`. Subclasses override creation - true **Open/Closed** extensibility without editing a switch.",
          "**When to use:** Callers know *what* contract they need (`Payment`), not *which* concrete class should be built.",
        ],
      },
      {
        type: "callout",
        title: "Avoiding If-Else Growth",
        text: "Backing a Simple Factory with a `Map<String, Supplier<T>>` lets new modules register implementations at startup instead of editing one growing switch statement.",
      },

      // Page 4: Abstract Factory
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cr-abstract",
        title: "4. Abstract Factory Pattern",
        subtitle: "Produce families of related or dependent objects without naming their concrete classes.",
        fullWidth: true,
      },
      {
        type: "text",
        text: "Suppose a cross-platform UI toolkit renders **Buttons** and **Checkboxes** for Mac and Windows. Mixing a Mac button with a Windows checkbox breaks consistency. **Abstract Factory** guarantees every object returned by a factory belongs to the **same compatible family**.",
      },
      {
        type: "code",
        title: "Java - Cross-Platform UI Component Family",
        fullWidth: true,
        code: `public interface Button { void render(); }
public interface Checkbox { void toggle(); }

public interface GuiFactory {
  Button createButton();
  Checkbox createCheckbox();
}

public class DarkThemeFactory implements GuiFactory {
  public Button createButton() { return () -> System.out.println("Dark Button"); }
  public Checkbox createCheckbox() { return () -> System.out.println("Dark Checkbox"); }
}

public class LightThemeFactory implements GuiFactory {
  public Button createButton() { return () -> System.out.println("Light Button"); }
  public Checkbox createCheckbox() { return () -> System.out.println("Light Checkbox"); }
}

public class SettingsScreen {
  private final Button saveBtn;
  private final Checkbox autoSync;
  public SettingsScreen(GuiFactory factory) {
    this.saveBtn = factory.createButton();       // Guaranteed matching theme!
    this.autoSync = factory.createCheckbox();
  }
}`,
      },
      {
        type: "callout",
        title: "Factory Method vs Abstract Factory",
        fullWidth: true,
        items: [
          "**Factory Method** uses inheritance to create **one product** type per override.",
          "**Abstract Factory** uses composition (passing a factory object) to create a **family of multiple coordinated products** (e.g., Button + Checkbox + Input, or Cloud Storage + Queue + KMS per vendor).",
        ],
      },

      // Page 5: Builder Pattern
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cr-builder",
        title: "5. Builder Pattern",
        subtitle: "Construct complex, immutable objects step-by-step and eliminate telescoping constructors.",
        fullWidth: true,
      },
      {
        type: "compare",
        fullWidth: true,
        left: {
          title: "Problem: Telescoping Constructors",
          code: `// Hard to read - what do true, false, 30 mean?
HttpRequest req = new HttpRequest(
  "/v1/orders", "POST",
  headers, body, 30, 3, true, false
);
// Error-prone parameter swaps!`,
          note: "Adding optional fields creates exponential constructor overloads.",
        },
        right: {
          title: "Solution: Fluent Immutable Builder",
          code: `HttpRequest req = new HttpRequest.Builder("POST", url)
  .header("Accept", "application/json")
  .timeoutSeconds(30)
  .retries(3)
  .followRedirects(true)
  .build();`,
          note: "Readable, self-documenting, immutable & validated at build().",
        },
      },
      {
        type: "code",
        title: "Java - Complete Immutable Builder Implementation",
        fullWidth: true,
        fontSize: 6.1,
        code: `public final class HttpRequest {
  private final String method, url;
  private final int timeoutSeconds, retries;
  private final Map<String, String> headers;
  private HttpRequest(Builder b) {
    this.method = b.method; this.url = b.url;
    this.timeoutSeconds = b.timeoutSeconds; this.retries = b.retries;
    this.headers = Map.copyOf(b.headers); // Immutable defensive copy!
  }
  public static final class Builder {
    private final String method, url;
    private int timeoutSeconds = 10, retries = 0;
    private final Map<String, String> headers = new HashMap<>();
    public Builder(String method, String url) {
      this.method = Objects.requireNonNull(method);
      this.url = Objects.requireNonNull(url);
    }
    public Builder timeoutSeconds(int s) { this.timeoutSeconds = s; return this; }
    public Builder retries(int r) { this.retries = r; return this; }
    public Builder header(String k, String v) { headers.put(k, v); return this; }
    public HttpRequest build() {
      if (timeoutSeconds <= 0 || retries < 0) throw new IllegalStateException("Invalid options");
      return new HttpRequest(this);
    }
  }
}`,
      },

      // Page 6: Prototype + Comparison Matrix
      { type: "pageBreak" },
      {
        type: "banner",
        id: "cr-prototype",
        title: "6. Prototype Pattern",
        subtitle: "Create new objects by cloning an existing configured instance instead of building from scratch.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - Safe Deep-Copy Prototype (Prefer Copy Constructor)",
        code: `public final class EnemyTemplate {
  private final String type;
  private final int health;
  private final List<String> skills;

  public EnemyTemplate(String type, int hp, List<String> skills) {
    this.type = type;
    this.health = hp;
    this.skills = new ArrayList<>(skills);
  }

  // Deep copy avoids shared mutable list bug!
  public EnemyTemplate copy() {
    return new EnemyTemplate(
      this.type, this.health, new ArrayList<>(this.skills)
    );
  }
  public void addSkill(String s) { skills.add(s); }
}`,
      },
      { type: "colBreak" },
      {
        type: "heading",
        text: "Shallow Copy vs Deep Copy",
        red: true,
      },
      {
        type: "bullets",
        items: [
          "**Shallow Copy:** Copies primitive fields and object references. Mutating a nested `List` mutates the original template!",
          "**Deep Copy:** Recursively duplicates nested mutable objects so clones remain completely independent.",
          "**Java Best Practice:** Avoid fragile `Object.clone()` (checked exceptions, bypasses constructors). Prefer explicit **`copy()` methods or copy constructors**.",
          "**Prototype Registry:** Cache named base templates (e.g., `\"ARCHER\"`, `\"BOSS\"`) in a map and clone on demand.",
        ],
      },
      {
        type: "banner",
        id: "cr-matrix",
        title: "7. Creational Patterns Selection Matrix",
        subtitle: "Match the exact creation problem to the lightest pattern that solves it.",
        fullWidth: true,
      },
      {
        type: "table",
        fullWidth: true,
        headers: ["Pattern", "Primary Problem Solved", "Typical LLD Use Case", "Key Watch-Out"],
        colWidths: [1.1, 1.9, 1.6, 1.4],
        rows: [
          ["Singleton", "Guarantee strictly one shared instance", "Config, pool, registry", "Hurts testing; prefer DI when feasible"],
          ["Factory Method", "Let subclasses decide which product to build", "Document exporters, senders", "Can add extra subclass boilerplate"],
          ["Abstract Factory", "Keep families of related objects consistent", "UI themes, multi-cloud SDKs", "Adding a new product type edits all factories"],
          ["Builder", "Many optional fields; readable immutable build", "HTTP requests, SQL queries, emails", "Overkill for 2 to 3 required fields"],
          ["Prototype", "Expensive init or runtime template duplication", "Game entities, report presets", "Watch out for shallow-copy aliasing bugs"],
        ],
      },
    ],
  },

  // =========================================================================
  // 05. STRUCTURAL DESIGN PATTERNS
  // =========================================================================
  {
    filename: "LLD_05_Structural_Design_Patterns.pdf",
    moduleTag: "MODULE 05",
    categoryLabel: "SYSTEM DESIGN - LLD",
    title: "Structural Design Patterns",
    subtitle:
      "Composing classes and objects into larger, adaptable, memory-efficient structures without rigid inheritance.",
    summaryTitle: "ALL 7 PATTERNS COVERED",
    keyOutcomes: [
      "Adapter & Facade for third-party APIs and clean subsystems",
      "Bridge to prevent 2D subclass explosions",
      "Composite for uniform recursive tree hierarchies",
      "Decorator, Flyweight & Proxy with real Java code",
    ],
    tocItems: [
      { title: "Adapter Pattern", sectionId: "st-adapter" },
      { title: "Bridge Pattern", sectionId: "st-bridge" },
      { title: "Composite Pattern", sectionId: "st-composite" },
      { title: "Decorator Pattern", sectionId: "st-decorator" },
      { title: "Facade Pattern", sectionId: "st-facade" },
      { title: "Flyweight Pattern", sectionId: "st-flyweight" },
      { title: "Proxy Pattern", sectionId: "st-proxy" },
      { title: "Structural Comparison Matrix", sectionId: "st-matrix" },
    ],
    blocks: [
      // Page 2: Adapter + Bridge
      {
        type: "banner",
        id: "st-adapter",
        title: "1. Adapter Pattern",
        subtitle: "Translate an incompatible interface into the contract your application expects.",
        fullWidth: true,
      },
      {
        type: "text",
        text: "**Analogy:** A travel power plug lets a flat-pin charger fit a round-pin wall socket without rewiring either device. In LLD, Adapter wraps legacy libraries or third-party SDKs (Razorpay, Stripe, XML feeds) behind your clean domain interface.",
      },
      {
        type: "code",
        title: "Java - Object Adapter (Preferred over Class Adapter)",
        code: `// Expected internal contract
interface PaymentProcessor { boolean pay(double amountInr); }

// Incompatible third-party SDK
class LegacyBankSdk {
  String execute(int paise) { return "OK"; }
}

// Adapter translates domain call -> SDK call
class LegacyBankAdapter implements PaymentProcessor {
  private final LegacyBankSdk sdk;
  LegacyBankAdapter(LegacyBankSdk sdk) { this.sdk = sdk; }

  @Override
  public boolean pay(double amountInr) {
    int paise = (int) Math.round(amountInr * 100);
    return "OK".equals(sdk.execute(paise));
  }
}`,
      },
      { type: "colBreak" },
      {
        type: "banner",
        id: "st-bridge",
        title: "2. Bridge Pattern",
        subtitle: "Separate two independent dimensions so both vary without subclass multiplication.",
      },
      {
        type: "text",
        text: "Without Bridge, `3` message types (Alert, Promo, OTP) x `3` channels (Email, SMS, Push) yields **9 subclasses**. With Bridge, `Message` holds a `Channel` reference: `3 + 3 = 6` small classes!",
      },
      {
        type: "code",
        title: "Java - Decoupling Message Type & Delivery Channel",
        code: `interface Channel { void deliver(String to, String text); }

abstract class Notification {
  protected final Channel channel; // the "Bridge"
  protected Notification(Channel c) { this.channel = c; }
  abstract void send(String to, String body);
}

class UrgentAlert extends Notification {
  UrgentAlert(Channel c) { super(c); }
  void send(String to, String body) {
    channel.deliver(to, "[URGENT] " + body);
  }
}`,
      },

      // Page 3: Composite + Decorator
      { type: "pageBreak" },
      {
        type: "banner",
        id: "st-composite",
        title: "3. Composite Pattern",
        subtitle: "Treat individual leaf objects and nested containers uniformly through one shared interface.",
        fullWidth: true,
      },
      {
        type: "umlClass",
        caption: "Composite Pattern - File System Tree Hierarchy",
        fullWidth: true,
        height: 112,
        classes: [
          { id: "node", x: 350, y: 60, w: 280, h: 360, stereotype: "interface", name: "FileSystemNode", highlight: true, methods: ["+ sizeBytes(): long", "+ print(indent: String)"] },
          { id: "file", x: 100, y: 580, w: 260, h: 360, name: "FileLeaf", fields: ["- name: String", "- bytes: long"], methods: ["+ sizeBytes(): long"] },
          { id: "dir", x: 560, y: 580, w: 300, h: 360, name: "FolderComposite", highlight: true, fields: ["- children: List<Node>"], methods: ["+ add(n)", "+ sizeBytes(): long"] },
        ],
        relations: [
          { from: "file", to: "node", fromSide: "top", toSide: "bottom", toFrac: 0.3, type: "realization", elbow: "midY" },
          { from: "dir", to: "node", fromSide: "top", toSide: "bottom", toFrac: 0.7, type: "realization", elbow: "midY" },
          { from: "dir", to: "node", fromSide: "right", toSide: "right", via: [[930, 760], [930, 240]], type: "aggregation", fromMult: "1", toMult: "*", label: "children" },
        ],
      },
      {
        type: "banner",
        id: "st-decorator",
        title: "4. Decorator Pattern",
        subtitle: "Attach dynamic responsibilities by wrapping objects in composable layers at runtime.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - Composable Coffee / DataStream Wrappers",
        code: `interface Coffee { double cost(); String desc(); }

class Espresso implements Coffee {
  public double cost() { return 100; }
  public String desc() { return "Espresso"; }
}
abstract class CoffeeDecorator implements Coffee {
  protected final Coffee inner;
  CoffeeDecorator(Coffee inner) { this.inner = inner; }
}
class MilkDecorator extends CoffeeDecorator {
  MilkDecorator(Coffee c) { super(c); }
  public double cost() { return inner.cost() + 25; }
  public String desc() { return inner.desc() + ", Milk"; }
}
// Usage: new MilkDecorator(new WhipDecorator(new Espresso()));`,
      },
      { type: "colBreak" },
      {
        type: "callout",
        title: "Where Decorator Shines",
        items: [
          "Java I/O streams: `BufferedInputStream(FileInputStream)`",
          "Adding compression, encryption, retries, or logging around a core client dynamically.",
          "**Key Rule:** Decorator **keeps the same interface** as the object it wraps so layers stack arbitrarily deep.",
        ],
      },

      // Page 4: Facade + Flyweight
      { type: "pageBreak" },
      {
        type: "banner",
        id: "st-facade",
        title: "5. Facade Pattern",
        subtitle: "Provide one simple entry point that orchestrates a complex multi-class subsystem.",
        fullWidth: true,
      },
      {
        type: "flow",
        caption: "CheckoutFacade Simplifies Four Internal Subsystems",
        fullWidth: true,
        boxHeight: 38,
        nodes: [
          { title: "Client Code", sub: "Calls 1 method" },
          { title: "OrderFacade", sub: "placeOrder()", highlight: true },
          { title: "InventorySvc", sub: "reserveStock()" },
          { title: "PaymentSvc", sub: "chargeCard()" },
          { title: "ShippingSvc", sub: "bookCourier()" },
        ],
        note: "Subsystems remain directly accessible for advanced callers; Facade simply hides routine orchestration.",
      },
      {
        type: "banner",
        id: "st-flyweight",
        title: "6. Flyweight Pattern",
        subtitle: "Slash memory footprint by sharing immutable intrinsic state across millions of objects.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - Shared Glyph Style vs Unique Position",
        code: `// Intrinsic state: immutable & shared via cache
public final class CharStyle {
  private final String font;
  private final int size;
  public CharStyle(String font, int size) {
    this.font = font; this.size = size;
  }
  public void draw(char ch, int x, int y) { /* render */ }
}

public final class CharStyleFactory {
  private static final Map<String, CharStyle> CACHE =
    new ConcurrentHashMap<>();

  public static CharStyle get(String font, int size) {
    return CACHE.computeIfAbsent(font + ":" + size,
      k -> new CharStyle(font, size));
  }
}`,
      },
      { type: "colBreak" },
      {
        type: "heading",
        text: "Intrinsic vs Extrinsic State",
        red: true,
      },
      {
        type: "bullets",
        items: [
          "**Intrinsic (Shared):** Constant across many objects (font, sprite mesh, tree texture). Stored *inside* the flyweight and kept **immutable**.",
          "**Extrinsic (Passed In):** Unique per occurrence (x/y coordinates, character value, health). Passed into methods at render time.",
          "**Real Examples:** `Integer.valueOf(-128..127)` cache, JVM String pool, rendering 100,000 trees in a game map.",
        ],
      },

      // Page 5: Proxy + Comparison Matrix
      { type: "pageBreak" },
      {
        type: "banner",
        id: "st-proxy",
        title: "7. Proxy Pattern",
        subtitle: "Stand in front of a real object with the same interface to control access, caching, or lazy creation.",
        fullWidth: true,
      },
      {
        type: "code",
        title: "Java - Protection + Lazy Virtual Proxy",
        code: `interface Report { void display(); }

class RealReport implements Report {
  private final String name;
  RealReport(String name) { this.name = name; loadHeavyPdf(); }
  private void loadHeavyPdf() { /* expensive disk/DB read */ }
  public void display() { System.out.println("Show " + name); }
}

class ReportProxy implements Report {
  private final String name, role;
  private RealReport real; // created only on first authorized call
  ReportProxy(String name, String role) { this.name = name; this.role = role; }

  public void display() {
    if (!"ADMIN".equals(role)) throw new SecurityException("Denied");
    if (real == null) real = new RealReport(name);
    real.display();
  }
}`,
      },
      { type: "colBreak" },
      {
        type: "heading",
        text: "Four Common Proxy Types",
        red: true,
      },
      {
        type: "bullets",
        items: [
          "**Virtual Proxy:** Delays heavy initialization until actually needed (lazy image loading).",
          "**Protection Proxy:** Checks role/permissions before delegating.",
          "**Caching Proxy:** Memoizes expensive remote or DB query results.",
          "**Remote / Logging Proxy:** Hides RPC serialization or records audit telemetry transparently.",
        ],
      },
      {
        type: "banner",
        id: "st-matrix",
        title: "8. Structural Patterns Comparison Matrix",
        subtitle: "Disambiguating look-alike wrapper patterns in interviews.",
        fullWidth: true,
      },
      {
        type: "table",
        fullWidth: true,
        headers: ["Pattern", "Interface Change?", "Core Intent", "Interview Comparison Tip"],
        colWidths: [1.0, 1.0, 2.0, 2.0],
        rows: [
          ["Adapter", "Yes (converts)", "Make incompatible APIs work together", "Wraps an existing class with a DIFFERENT interface."],
          ["Bridge", "Separate hierarchy", "Decouple abstraction from implementation", "Planned upfront to avoid 2D subclass explosion."],
          ["Composite", "Shared", "Unify leaf and container trees", "Callers recurse blindly over files and folders."],
          ["Decorator", "Same", "Stack extra behaviors dynamically", "Caller explicitly composes wrappers layer by layer."],
          ["Facade", "Simplified new", "Hide messy subsystem choreography", "One clean entry point over multiple collaborators."],
          ["Flyweight", "Shared immutable", "Cut RAM by reusing intrinsic state", "Move per-instance coordinates out as method params."],
          ["Proxy", "Same", "Gatekeep, lazy-load, cache, or log", "Unlike Decorator, Proxy manages lifecycle/access itself."],
        ],
      },
    ],
  },
];
