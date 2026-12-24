export const PART_05_DATA = {
  id: 'part-05',
  partCode: 'PART 05',
  shortId: 'p5',
  title: {
    bn: 'PART 05 — OOP Relationships ও Advanced Concepts',
    en: 'PART 05 — OOP Relationships & Advanced Concepts',
  },
  rawTitle: 'PART 05 — OOP Relationships & Advanced Concepts',
  subtitle: {
    bn: 'Association, Composition, Coupling/Cohesion, Contracts, DI/IoC ও Value Objects | বাংলা + English | JavaScript, C, PHP',
    en: 'Association, Composition, Coupling/Cohesion, Contracts, DI/IoC & Value Objects | JavaScript, C, PHP',
  },
  accent: 'purple',
  estimatedMinutes: 16,
  goal: {
    bn: 'এই Part-এর লক্ষ্য: Four Pillars (Part 04) ও SOLID Principles (Part 06)-এর মধ্যকার সেতুবন্ধন তৈরি করা। বাস্তব সফটওয়্যারে object-গুলো কীভাবে একে অপরের সাথে যুক্ত থাকে, কখন inheritance-এর বদলে composition বেছে নিতে হয় এবং কীভাবে maintainable dependency ও immutable data মডেল করতে হয়—তা পরিষ্কার করা।',
    en: 'Goal of this Part: Bridge the Four Pillars (Part 04) and SOLID Principles (Part 06). Understand how objects relate to one another in real software, when to choose composition over inheritance, and how to design clean dependencies and immutable value objects.',
  },
  outcomesHeading: {
    bn: 'এই Part-এর Learning Outcomes',
    en: 'Learning Outcomes',
  },
  learningOutcomes: {
    bn: [
      'Association, Aggregation ও Composition-এর মধ্যে ownership এবং lifecycle পার্থক্য বুঝতে পারবে।',
      'কেন গভীর inheritance-এর চেয়ে Composition অনেক সময় নিরাপদ তা উদাহরণসহ ব্যাখ্যা করতে পারবে।',
      'Low coupling ও High cohesion-এর অর্থ এবং codebase maintenance-এ তার প্রভাব বুঝবে।',
      'Interface, Abstract class ও Contract-এর সঠিক ব্যবহার চিনতে পারবে।',
      'Dependency Injection (DI), Inversion of Control (IoC) এবং Value Object-এর বাস্তব প্রয়োগ বুঝবে।',
    ],
    en: [
      'Distinguish ownership and lifecycle differences among Association, Aggregation, and Composition.',
      'Explain with examples why composition is often safer than deep inheritance chains.',
      'Understand low coupling and high cohesion and how they shape maintainable codebases.',
      'Recognize when to use interfaces, abstract classes, and explicit contracts.',
      'Apply Dependency Injection (DI), Inversion of Control (IoC), and immutable Value Objects in practice.',
    ],
  },
  introBlock: {
    heading: {
      bn: 'কেন Part 05 জরুরি?',
      en: 'Why Part 05 Matters',
    },
    bn: 'Four Pillars শেখার পর অনেকেই সরাসরি SOLID বা Design Patterns-এ চলে যান। কিন্তু বাস্তব সমস্যা শুরু হয় যখন একাধিক object একসাথে কাজ করে—কার ওপর কে নির্ভর করবে, কার lifecycle কে নিয়ন্ত্রণ করবে এবং কোথায় tight coupling তৈরি হচ্ছে। এই অধ্যায় ঠিক সেই ব্যবহারিক ভিত্তি তৈরি করবে।',
    en: 'Many learners jump straight from the Four Pillars into SOLID or Design Patterns. Yet real design challenges emerge when multiple objects collaborate: who owns whom, who controls whose lifecycle, and where tight coupling creeps in. This chapter builds that practical bridge.',
  },
  topics: [
    {
      id: 'p5-t1',
      number: 1,
      titleBn: 'Association, Aggregation ও Composition কী?',
      titleEn: 'What are Association, Aggregation, and Composition?',
      rawTitle: '1. Association, Aggregation ও Composition কী? (Object Relationships)',
      explanation: {
        bn: 'Object-গুলোর মধ্যকার তিনটি প্রধান "uses-a" বা "has-a" সম্পর্ক হলো Association, Aggregation ও Composition। Association হলো সাধারণ যোগাযোগ—এক object অন্যটির method ব্যবহার করে, তবে মালিক নয়। Aggregation হলো দুর্বল "has-a" সম্পর্ক—একটির ভেতর আরেকটি থাকে, কিন্তু অংশটি আলাদাভাবেও বাঁচতে পারে। Composition হলো শক্ত "has-a" (owns-a) সম্পর্ক—parent ধ্বংস হলে child-এরও আলাদা অস্তিত্ব থাকে না।',
        en: 'Association, Aggregation, and Composition describe how objects connect through "uses-a" and "has-a" relationships. Association is simple collaboration with no ownership. Aggregation is a weak "has-a" link where the part can live independently outside the whole. Composition is strong ownership where the part’s lifecycle belongs to the whole.',
      },
      realWorldExample: {
        bn: 'একজন Doctor ও Patient-এর সম্পর্ক হলো Association (দুজনেই স্বাধীন)। একটি Team ও Player-এর সম্পর্ক Aggregation (team ভেঙে গেলেও player অন্য team-এ খেলতে পারে)। একটি House ও Room-এর সম্পর্ক Composition (house না থাকলে সেই room-এর আলাদা অস্তিত্ব থাকে না)।',
        en: 'A Doctor and Patient form an Association (both exist independently). A Team and Player show Aggregation (players still exist if a team disbands). A House and Room show Composition (a room ceases to exist as such without its house).',
      },
      jsCode: `// Association: Doctor uses Patient (independent lifecycles)
class Patient {
  constructor(name) { this.name = name; }
}
class Doctor {
  diagnose(patient) { return \`Checking \${patient.name}\`; }
}

// Aggregation: Department holds external Teachers
class Teacher {
  constructor(name) { this.name = name; }
}
class Department {
  constructor(teachers = []) { this.teachers = teachers; }
}

// Composition: Order creates & owns its LineItems
class LineItem {
  constructor(title, price) { this.title = title; this.price = price; }
}
class Order {
  constructor(rawItems) {
    this.items = rawItems.map((i) => new LineItem(i.title, i.price));
  }
  total() {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }
}`,
      practicalUseCase: {
        bn: 'Database schema ও domain entity design-এ (যেমন `Order -> OrderItem` cascade delete বনাম `Product -> Category` independent reference) এই সম্পর্কগুলো বুঝলে data lifecycle bug কমে।',
        en: 'Crucial for domain modeling and database schemas, such as choosing cascade deletes for `Order -> OrderItem` (composition) versus independent references for `Product -> Category` (aggregation).',
      },
      whyItMatters: {
        bn: 'Ownership ও lifecycle পরিষ্কার থাকলে memory leak, dangling reference এবং ভুল cascade delete এড়ানো সহজ হয়।',
        en: 'Clear ownership and lifecycle rules help prevent memory leaks, dangling references, and accidental cascade deletions.',
      },
      commonMistake: {
        bn: 'সব সম্পর্ককেই inheritance দিয়ে বা একই ধরনের array property ভেবে design করা। কোন object কার lifecycle নিয়ন্ত্রণ করছে তা আগে ঠিক করা দরকার।',
        en: 'Modeling every relationship with inheritance or treating every nested field as having identical ownership. Decide who controls the lifecycle first.',
      },
      techDetails: {
        c: {
          summary: {
            bn: 'C-তে relationship সরাসরি memory layout-এ দেখা যায়: value হিসেবে embedded `struct` হলো Composition (একসাথে alloc/free), আর external pointer রাখা হলো Aggregation/Association।',
            en: 'In C, relationships appear directly in memory layout: embedding a `struct` by value models Composition (shared lifetime), while storing a pointer to externally managed data models Aggregation or Association.',
          },
          code: `typedef struct {
    int price;
} LineItem;

typedef struct {
    LineItem item;   // Composition: owned directly inside Order
} Order;

typedef struct {
    const char *name;
} Teacher;

typedef struct {
    Teacher *lead;   // Aggregation: pointer to independent Teacher
} Department;`,
        },
        php: {
          summary: {
            bn: 'PHP-তে `Order` যদি ভেতরে `new LineItem(...)` তৈরি করে তবে সেটি Composition; আর বাইরে তৈরি `Teacher` constructor-এ receive করলে সেটি Aggregation বা Association।',
            en: 'In PHP, when `Order` instantiates `new LineItem(...)` internally, it expresses Composition. Receiving an externally constructed `Teacher` expresses Aggregation or Association.',
          },
          code: `<?php
class LineItem {
    public function __construct(public string $title, public int $price) {}
}

class Order {
    /** @var LineItem[] */
    private array $items = [];

    public function addItem(string $title, int $price): void {
        // Composition: Order owns LineItem lifecycle
        $this->items[] = new LineItem($title, $price);
    }

    public function total(): int {
        return array_sum(array_map(fn(LineItem $i) => $i->price, $this->items));
    }
}`,
        },
      },
      takeaway: {
        bn: 'মনে রাখবে: কে কাকে তৈরি করে এবং কার সাথে কার lifecycle শেষ হয়—সেই উত্তরই ঠিক করে Association, Aggregation নাকি Composition।',
        en: 'Remember: asking who creates whom and whose lifecycle ends together distinguishes Association, Aggregation, and Composition.',
      },
    },
    {
      id: 'p5-t2',
      number: 2,
      titleBn: 'Composition over Inheritance কেন বলা হয়?',
      titleEn: 'Why "Composition over Inheritance"?',
      rawTitle: '2. Composition over Inheritance কেন বলা হয়? (Flexible Design)',
      explanation: {
        bn: 'Inheritance compile/class definition সময়ে শক্ত সম্পর্ক তৈরি করে; parent-এ পরিবর্তন হলে সব child প্রভাবিত হয়। Composition ("has-a") দিয়ে ছোট, focused capability object একসাথে জোড়া লাগানো যায়—ফলে runtime-এও behavior বদলানো সহজ এবং অযথা গভীর class hierarchy তৈরি হয় না।',
        en: 'Inheritance creates a rigid hierarchy where parent changes ripple through every subclass. Composition ("has-a") combines small, focused capability objects, letting behavior change flexibly even at runtime without deep class trees.',
      },
      realWorldExample: {
        bn: 'একটি Duck hierarchy বানাতে গিয়ে `FlyingDuck`, `SilentFlyingDuck`, `RubberNoFlyDuck` এভাবে ১০টি subclass বানালে কোড জটিল হয়। তার বদলে `Duck`-এর মধ্যে আলাদা `flyBehavior` ও `soundBehavior` দিলে যেকোনো combination সহজে তৈরি হয়।',
        en: 'Building subclasses like `FlyingDuck`, `SilentFlyingDuck`, and `RubberNoFlyDuck` explodes quickly. Giving a `Duck` pluggable `flyBehavior` and `soundBehavior` objects handles combinations cleanly.',
      },
      jsCode: `// Flexible composition instead of deep inheritance
const canEmail = {
  send(to, msg) { return \`Email to \${to}: \${msg}\`; },
};
const canLog = {
  log(entry) { return \`[LOG] \${entry}\`; },
};

class AlertService {
  constructor(sender, logger) {
    this.sender = sender;
    this.logger = logger;
  }
  alert(userEmail, text) {
    const result = this.sender.send(userEmail, text);
    return this.logger.log(result);
  }
}

const alerts = new AlertService(canEmail, canLog);
console.log(alerts.alert('dev@example.com', 'Server healthy'));`,
      practicalUseCase: {
        bn: 'React custom hooks ও component composition, Laravel/Symfony service pipelines এবং game character abilities (movement, attack, audio) যেখানে feature combination বারবার বদলায়।',
        en: 'Widely applied in React component composition and hooks, backend service pipelines, and game entity abilities where feature combinations shift frequently.',
      },
      whyItMatters: {
        bn: 'অপ্রয়োজনীয় subclass বিস্ফোরণ (class explosion) থামায় এবং parent-এর অপ্রত্যাশিত পরিবর্তনের ঝুঁকি কমায়।',
        en: 'Prevents subclass explosion and shields modules from fragile base-class changes.',
      },
      commonMistake: {
        bn: '"Inheritance কখনোই ব্যবহার করা যাবে না"—এমন ভাবা ভুল। সত্যিকারের "is-a" এবং ছোট hierarchy-তে inheritance এখনও পরিষ্কার; শুধু reuse-এর লোভে deep chain বানিও না।',
        en: 'Assuming inheritance is banned altogether. Shallow, genuine "is-a" hierarchies remain clear; avoid deep chains created merely to reuse code.',
      },
      techDetails: {
        c: {
          summary: {
            bn: 'C-তে inheritance নেই বলে composition-ই স্বাভাবিক। একটি `AlertService` struct একাধিক capability pointer বা helper struct ধারণ করে নমনীয়ভাবে কাজ করে।',
            en: 'Because C has no class inheritance, composition is the default. An `AlertService` struct simply combines pointers or embedded helper structs.',
          },
          code: `typedef void (*SendFn)(const char *to, const char *msg);
typedef void (*LogFn)(const char *entry);

typedef struct {
    SendFn send;
    LogFn log;
} AlertService;

void alert_notify(const AlertService *svc, const char *to, const char *msg) {
    svc->send(to, msg);
    svc->log("Alert dispatched");
}`,
        },
        php: {
          summary: {
            bn: 'PHP-তে constructor দিয়ে ছোট collaborator (`Sender`, `Logger`) compose করলে `extends`-এর বদলে নিরাপদে behavior বদলানো ও test করা যায়। (Trait ও composition-এর একটি option, তবে overuse এড়ানো ভালো।)',
            en: 'In PHP, composing small collaborators (`Sender`, `Logger`) via the constructor lets you swap and test behavior without `extends`. Traits exist too, though explicit object composition stays clearer to test.',
          },
          code: `<?php
interface Sender {
    public function send(string $to, string $message): string;
}

class AlertService {
    public function __construct(
        private Sender $sender,
        private Logger $logger
    ) {}

    public function alert(string $to, string $text): void {
        $result = $this->sender->send($to, $text);
        $this->logger->info($result);
    }
}`,
        },
      },
      takeaway: {
        bn: 'মনে রাখবে: আচরণ যোগ করতে সবসময় নতুন subclass নয়; ছোট capability object compose করে নাও।',
        en: 'Remember: favor assembling small capability objects over multiplying subclasses.',
      },
    },
    {
      id: 'p5-t3',
      number: 3,
      titleBn: 'Coupling ও Cohesion কী?',
      titleEn: 'What are Coupling and Cohesion?',
      rawTitle: '3. Coupling ও Cohesion কী? (Healthy Module Boundaries)',
      explanation: {
        bn: 'Coupling বলে একটি module অন্য module-এর ভেতরের details-এর ওপর কতটা নির্ভরশীল। Low (loose) coupling ভালো—কারণ এক জায়গায় বদলালে অন্য জায়গা ভাঙে না। Cohesion বলে একটি module-এর ভেতরের সব অংশ একই কাজের সাথে কতটা সম্পর্কিত। High cohesion ভালো—কারণ সম্পর্কিত logic এক জায়গায় থাকে।',
        en: 'Coupling measures how strongly one module depends on the internal details of another. Low (loose) coupling limits ripple effects during changes. Cohesion measures how closely the parts inside a single module belong to the same purpose. High cohesion keeps related logic together.',
      },
      realWorldExample: {
        bn: 'কোনো ভবনে প্রতিটি রুমের আলাদা সুইচবোর্ড থাকলে (low coupling, high cohesion) একটি রুমের মেরামতে পুরো বিল্ডিং অন্ধকার হয় না। সব তার এক জায়গায় জড়িয়ে থাকলে ছোট বদলেই বড় বিপত্তি ঘটে।',
        en: 'If each room has its own breaker panel (low coupling, high cohesion), fixing one room does not cut power to the building. Tangled shared wiring turns small edits into outages.',
      },
      jsCode: `// High cohesion: TaxCalculator focuses strictly on tax math
class TaxCalculator {
  constructor(rate) { this.rate = rate; }
  calculate(subtotal) { return subtotal * this.rate; }
}

// Low coupling: OrderSummary depends only on the calculate() contract
class OrderSummary {
  constructor(taxCalculator) {
    this.taxCalculator = taxCalculator;
  }
  build(subtotal) {
    const tax = this.taxCalculator.calculate(subtotal);
    return { subtotal, tax, total: subtotal + tax };
  }
}

const summary = new OrderSummary(new TaxCalculator(0.15));
console.log(summary.build(1000));`,
      practicalUseCase: {
        bn: 'বড় team codebase-এ feature-based folder structure, microservices boundary এবং API contract design—সবকিছুর মান বিচার করতে low coupling ও high cohesion ব্যবহৃত হয়।',
        en: 'Used to judge feature-based folder structures, module boundaries, API contracts, and service decomposition in growing team codebases.',
      },
      whyItMatters: {
        bn: 'High cohesion কোড পড়া ও refactor করা সহজ করে; low coupling change-এর ঝুঁকি ও testing খরচ কমায়।',
        en: 'High cohesion makes code readable and refactorable; low coupling reduces regression risk and testing friction.',
      },
      commonMistake: {
        bn: 'সম্পর্কিত ৫টি লাইনকে জোর করে ৫টি ফাইলে ভাগ করলে coupling বেড়ে যায় (indirection clutter), আর সবকিছু ১ ফাইলে রাখলে cohesion কমে যায়। ভারসাম্য জরুরি।',
        en: 'Over-splitting tightly related code into tiny files increases coupling and indirection, while stuffing unrelated logic into one file lowers cohesion. Balance matters.',
      },
      techDetails: {
        c: {
          summary: {
            bn: 'C-তে global variable শেয়ার করলে tight coupling তৈরি হয়। তার বদলে focused `.h`/`.c` module ও explicit struct parameter পাস করলে coupling কমে ও cohesion বাড়ে।',
            en: 'Sharing mutable global variables creates tight coupling in C. Passing explicit struct pointers across focused `.h`/`.c` modules lowers coupling and improves cohesion.',
          },
          code: `typedef struct {
    double rate;
} TaxCalculator;

double tax_calculate(const TaxCalculator *tc, double subtotal) {
    return subtotal * tc->rate;
}

double order_total_with_tax(const TaxCalculator *tc, double subtotal) {
    return subtotal + tax_calculate(tc, subtotal);
}`,
        },
        php: {
          summary: {
            bn: 'PHP-তে Facade বা global state-এর ওপর অতিরিক্ত নির্ভরতা coupling বাড়ায়। Focused namespace, small cohesive class এবং constructor parameter দিয়ে dependency স্পষ্ট রাখা ভালো।',
            en: 'Overusing global state or static helpers increases coupling in PHP. Small cohesive classes grouped by domain namespace with explicit constructor dependencies stay easier to maintain.',
          },
          code: `<?php
final class TaxCalculator {
    public function __construct(private float $rate) {}

    public function calculate(float $subtotal): float {
        return $subtotal * $this->rate;
    }
}

final class OrderSummary {
    public function __construct(private TaxCalculator $tax) {}

    public function build(float $subtotal): array {
        $taxAmount = $this->tax->calculate($subtotal);
        return ['subtotal' => $subtotal, 'tax' => $taxAmount, 'total' => $subtotal + $taxAmount];
    }
}`,
        },
      },
      takeaway: {
        bn: 'মনে রাখবে: ভালো modular design-এর লক্ষ্য হলো High Cohesion ও Low Coupling।',
        en: 'Remember: healthy modular design aims for high cohesion inside modules and low coupling between them.',
      },
    },
    {
      id: 'p5-t4',
      number: 4,
      titleBn: 'Interfaces, Abstract Classes ও Contracts',
      titleEn: 'Interfaces, Abstract Classes, and Contracts',
      rawTitle: '4. Interfaces, Abstract Classes ও Contracts',
      explanation: {
        bn: 'Interface একটি বিশুদ্ধ contract—বলে দেয় "কী কী method থাকবে", কিন্তু implementation দেয় না। Abstract class আংশিক implementation ও shared state ধারণ করতে পারে, আবার কিছু method child-এর ওপর ছেড়ে দেয়। JavaScript-এ native `interface` keyword নেই (TypeScript-এ আছে), তাই JS-এ structural contract বা documented base class ব্যবহৃত হয়।',
        en: 'An interface is a pure contract declaring what methods exist without providing implementation. An abstract class can share partial implementation and common state while leaving specific methods to subclasses. Plain JavaScript lacks a native `interface` keyword (TypeScript adds it), so JS relies on structural contracts or documented base classes.',
      },
      realWorldExample: {
        bn: 'Electrical wall socket হলো একটি Interface—ফ্যান, চার্জার বা ল্যাপটপ যেকোনো plug এই contract মেনে যুক্ত হতে পারে। একটি অর্ধ-তৈরি Form template যাতে common header আছে কিন্তু body আলাদাভাবে পূরণ করতে হয়, সেটি Abstract class-এর মতো।',
        en: 'A wall socket acts like an interface: any plug matching its shape can connect. A half-completed form template with a shared header and blank body sections behaves like an abstract class.',
      },
      jsCode: `// Abstract-style base class in JavaScript
class ReportExporter {
  export(data) {
    const header = this.buildHeader();
    return \`\${header}\\n\${this.formatBody(data)}\`;
  }
  buildHeader() {
    return '=== REPORT ===';
  }
  formatBody() {
    throw new Error('Subclasses must implement formatBody()');
  }
}

class CsvExporter extends ReportExporter {
  formatBody(data) {
    return data.map((row) => row.join(',')).join('\\n');
  }
}

console.log(new CsvExporter().export([['Item', 'Price'], ['Book', 300]]));`,
      practicalUseCase: {
        bn: 'Multiple storage drivers (`LocalStorage`, `S3Storage`), payment gateways, logging adapters এবং export formats (`PDF`, `CSV`, `JSON`) তৈরি করার সময় contract-ভিত্তিক design অপরিহার্য।',
        en: 'Essential when building interchangeable storage drivers (`LocalStorage`, `S3Storage`), payment gateways, logging adapters, and export formats (`PDF`, `CSV`, `JSON`).',
      },
      whyItMatters: {
        bn: 'Interface বিভিন্ন unrelated class-কে একই capability দিতে দেয়; Abstract class সত্যিকারের shared flow ও template logic reuse করতে সাহায্য করে।',
        en: 'Interfaces let unrelated classes share a capability; abstract classes let related subclasses share a common flow or template.',
      },
      commonMistake: {
        bn: 'কোনো shared state বা logic না থাকলেও অকারণে abstract class বানানো, অথবা একই কাজে অপ্রয়োজনীয়ভাবে উভয়ই ব্যবহার করে boilerplate বাড়ানো।',
        en: 'Creating an abstract class when there is no shared logic or state, or doubling up interface and abstract class without a real need.',
      },
      techDetails: {
        c: {
          summary: {
            bn: 'C-তে function pointer struct হলো interface-এর সমতুল্য। Common helper function-এর মধ্যে callback call করলে abstract class-এর Template Method pattern পাওয়া যায়।',
            en: 'In C, a struct of function pointers serves as an interface. Calling those callbacks inside a shared helper function mirrors the abstract class Template Method pattern.',
          },
          code: `typedef struct {
    void (*format_body)(const char *data);
} ExporterContract;

void run_export(const ExporterContract *exp, const char *data) {
    printf("=== REPORT ===\\n");
    exp->format_body(data);
}`,
        },
        php: {
          summary: {
            bn: 'PHP-তে `interface` (multiple implement করা যায়) ও `abstract class` (single extend, shared state/methods) উভয়ই built-inভাবে সমর্থিত।',
            en: 'PHP natively supports both `interface` (a class may implement several) and `abstract class` (single inheritance with shared state and concrete helpers).',
          },
          code: `<?php
interface Exporter {
    public function export(array $rows): string;
}

abstract class BaseReportExporter implements Exporter {
    public function export(array $rows): string {
        return "=== REPORT ===\\n" . $this->formatBody($rows);
    }

    abstract protected function formatBody(array $rows): string;
}

final class CsvExporter extends BaseReportExporter {
    protected function formatBody(array $rows): string {
        return implode("\\n", array_map(fn($r) => implode(',', $r), $rows));
    }
}`,
        },
      },
      takeaway: {
        bn: 'মনে রাখবে: শুধু capability চুক্তি চাইলে Interface; shared workflow বা state থাকলে Abstract class।',
        en: 'Remember: use an Interface for a pure capability contract; use an Abstract class when sharing workflow or base state.',
      },
    },
    {
      id: 'p5-t5',
      number: 5,
      titleBn: 'Dependency Injection (DI) ও Inversion of Control (IoC)',
      titleEn: 'Dependency Injection (DI) & Inversion of Control (IoC)',
      rawTitle: '5. Dependency Injection (DI) ও Inversion of Control (IoC)',
      explanation: {
        bn: 'একটি class যদি নিজে ভেতরে `new SmtpMailer()` তৈরি করে, তবে সে নিজেই dependency নিয়ন্ত্রণ করছে। Inversion of Control (IoC) মানে সেই নিয়ন্ত্রণ বাইরের caller বা container-এর হাতে ছেড়ে দেওয়া। Dependency Injection (DI) হলো IoC বাস্তবায়নের সবচেয়ে সাধারণ কৌশল—যেখানে constructor বা parameter দিয়ে প্রয়োজনীয় object বাইরে থেকে সরবরাহ করা হয়।',
        en: 'When a class calls `new SmtpMailer()` internally, it controls its own dependency. Inversion of Control (IoC) moves that control outward to the caller or framework container. Dependency Injection (DI) is the common technique for achieving IoC by supplying dependencies via constructors or parameters.',
      },
      realWorldExample: {
        bn: 'একজন driver-কে গাড়ি চালানোর সময় নিজে engine বানিয়ে নিতে হয় না; প্রস্তুত গাড়ি তাকে দেওয়া হয়। তেমনি `SignupService` নিজে mailer তৈরি না করে বাইরে থেকে পাঠানো mailer ব্যবহার করে।',
        en: 'A driver does not build an engine before driving; a ready vehicle is handed over. Likewise, `SignupService` uses a mailer provided from outside instead of constructing one internally.',
      },
      jsCode: `class ConsoleMailer {
  send(to, subject) {
    return \`Sent "\${subject}" to \${to}\`;
  }
}

class SignupService {
  constructor(mailer) {
    this.mailer = mailer; // Injected from outside (DI)
  }
  register(email) {
    return this.mailer.send(email, 'Welcome aboard');
  }
}

// Composition root wires dependencies together
const service = new SignupService(new ConsoleMailer());
console.log(service.register('user@example.com'));`,
      practicalUseCase: {
        bn: 'Automated unit test-এ fake/mock API client inject করা, production ও staging পরিবেশে ভিন্ন logger/cache driver wire করা এবং Laravel/NestJS IoC container ব্যবহার করা।',
        en: 'Powers unit testing with fake/mock API clients, environment-specific logger or cache wiring, and IoC containers in Laravel and NestJS.',
      },
      whyItMatters: {
        bn: 'Hardcoded dependency সরালে কোড সহজে test করা যায়, parallel team work সহজ হয় এবং driver বদলানো নিরাপদ হয়।',
        en: 'Removing hardcoded dependencies unlocks isolated unit testing, parallel development, and safer swaps.',
      },
      commonMistake: {
        bn: 'DI container ছাড়া DI করা যায় না—এটা ভুল ধারণা। Plain constructor parameter পাস করাই pure Dependency Injection।',
        en: 'Thinking you need a framework container to do DI. Passing dependencies through a plain constructor parameter is already pure Dependency Injection.',
      },
      techDetails: {
        c: {
          summary: {
            bn: 'C-তে IoC container না থাকলেও function pointer বা context struct `main()` থেকে inject করলে একই testability ও decoupling পাওয়া যায়।',
            en: 'Even without a container in C, injecting function pointers or context structs from `main()` provides the same testability and decoupling.',
          },
          code: `typedef void (*MailFn)(const char *to, const char *subject);

typedef struct {
    MailFn send_mail;
} SignupService;

void signup_register(const SignupService *svc, const char *email) {
    svc->send_mail(email, "Welcome aboard");
}`,
        },
        php: {
          summary: {
            bn: 'PHP ও Laravel-এ constructor type-hinting দেখলে Service Container স্বয়ংক্রিয়ভাবে সঠিক implementation resolve করে দেয়—এটি IoC ও DI-এর বাস্তব উদাহরণ।',
            en: 'In PHP and Laravel, constructor type hints let the Service Container automatically resolve bound implementations—IoC and DI working together.',
          },
          code: `<?php
interface Mailer {
    public function send(string $to, string $subject): void;
}

final class SignupService {
    public function __construct(private Mailer $mailer) {}

    public function register(string $email): void {
        $this->mailer->send($email, 'Welcome aboard');
    }
}`,
        },
      },
      takeaway: {
        bn: 'মনে রাখবে: যে class কাজ করে, সে যেন নিজে dependency তৈরি না করে; বাইরে থেকে receive করুক।',
        en: 'Remember: a class that does work should receive its dependencies from outside rather than building them itself.',
      },
    },
    {
      id: 'p5-t6',
      number: 6,
      titleBn: 'Immutability ও Value Objects',
      titleEn: 'Immutability and Value Objects',
      rawTitle: '6. Immutability ও Value Objects (Safer State)',
      explanation: {
        bn: 'Entity চেনা যায় তার unique ID দিয়ে (যেমন User #101—নাম বদলালেও সে একই user)। Value Object চেনা যায় তার মান দিয়ে (যেমন `Money(500, "BDT")`, `DateRange`, `Email`)—তার কোনো আলাদা ID নেই। Value Object সাধারণত immutable রাখা হয়; অর্থাৎ পরিবর্তনের বদলে নতুন Value Object ফেরত দেওয়া হয়।',
        en: 'An Entity is identified by a unique ID (User #101 remains the same user even if their name changes). A Value Object is defined purely by its values (`Money(500, "BDT")`, `DateRange`, `Email`) and carries no identity. Value Objects are usually immutable: operations return a new instance instead of mutating the existing one.',
      },
      realWorldExample: {
        bn: 'দুটি ১০০ টাকার নোটকে আমরা মানের দিক থেকে একই মনে করি (Value Object)। কিন্তু দুজন মানুষের জাতীয় পরিচয়পত্র আলাদা—একই নাম হলেও তারা আলাদা মানুষ (Entity)।',
        en: 'Two 100-taka notes represent the same value (Value Object). Two people sharing the same name remain distinct individuals with unique IDs (Entities).',
      },
      jsCode: `class Money {
  constructor(amount, currency) {
    if (amount < 0) throw new Error('Amount cannot be negative');
    this.amount = amount;
    this.currency = currency;
    Object.freeze(this); // Immutable
  }
  add(other) {
    if (this.currency !== other.currency) {
      throw new Error('Currency mismatch');
    }
    return new Money(this.amount + other.amount, this.currency);
  }
}

const price = new Money(500, 'BDT');
const updated = price.add(new Money(200, 'BDT'));
console.log(price.amount, updated.amount); // 500, 700`,
      practicalUseCase: {
        bn: 'Finance/billing-এ `Money`, authentication-এ validated `EmailAddress`, booking system-এ `DateRange` এবং React state update-এ accidental mutation bug এড়াতে ব্যবহৃত হয়।',
        en: 'Prevents accidental mutation bugs in billing (`Money`), validated `EmailAddress` fields, booking `DateRange` objects, and immutable React state updates.',
      },
      whyItMatters: {
        bn: 'Immutable Value Object শেয়ার করলেও কেউ গোপনে তার মান বদলাতে পারে না; ফলে side-effect ও concurrency bug অনেক কমে এবং validation এক জায়গায় থাকে।',
        en: 'Sharing immutable Value Objects prevents silent side effects, reduces state bugs, and keeps validation rules centralized.',
      },
      commonMistake: {
        bn: 'প্রতিটি বড় Entity-কে অকারণে deep-clone করে immutable বানানো performance ও complexity বাড়াতে পারে। ছোট domain value-তে immutability সবচেয়ে কার্যকর।',
        en: 'Forcing immutability onto massive mutable aggregates everywhere can hurt clarity and performance. It shines on small, meaningful domain values.',
      },
      techDetails: {
        c: {
          summary: {
            bn: 'C-তে `const` ও value হিসেবে struct return (`Money money_add(Money a, Money b)`) করলে মূল মান অক্ষত থাকে এবং immutable value semantics পাওয়া যায়।',
            en: 'In C, returning a struct by value (`Money money_add(Money a, Money b)`) leaves inputs untouched and gives clean value semantics.',
          },
          code: `typedef struct {
    int amount;
    const char *currency;
} Money;

Money money_add(Money a, Money b) {
    Money result = { a.amount + b.amount, a.currency };
    return result; // returns new value, original unchanged
}`,
        },
        php: {
          summary: {
            bn: 'PHP 8.2+-এ `readonly class Money` লিখলে প্রতিটি property স্বয়ংক্রিয়ভাবে immutable হয়ে যায়—domain Value Object লেখার সবচেয়ে পরিষ্কার আধুনিক উপায়।',
            en: 'In PHP 8.2+, `readonly class Money` enforces immutability at the language level, offering a clean, reliable way to model Value Objects.',
          },
          code: `<?php
final readonly class Money {
    public function __construct(
        public int $amount,
        public string $currency
    ) {
        if ($amount < 0) {
            throw new InvalidArgumentException('Amount cannot be negative');
        }
    }

    public function add(self $other): self {
        if ($this->currency !== $other->currency) {
            throw new InvalidArgumentException('Currency mismatch');
        }
        return new self($this->amount + $other->amount, $this->currency);
    }
}`,
        },
      },
      takeaway: {
        bn: 'মনে রাখবে: primitive string/number সব জায়গায় ছড়িয়ে না রেখে validation-সহ ছোট immutable Value Object তৈরি করো।',
        en: 'Remember: replace scattered raw primitives with small, validated, immutable Value Objects where rules matter.',
      },
    },
  ],
  comparisonSection: {
    heading: {
      bn: 'Object Relationships এক নজরে',
      en: 'Object Relationships at a Glance',
    },
    items: {
      bn: [
        'Association ("uses-a"): দুটো object একে অপরের সাথে যোগাযোগ করে, lifecycle স্বাধীন।',
        'Aggregation ("has-a", weak): parent child-কে ধারণ করে, কিন্তু child আলাদাভাবেও থাকতে পারে।',
        'Composition ("owns-a", strong): parent child তৈরি করে ও তার lifecycle নিয়ন্ত্রণ করে।',
        'Inheritance ("is-a"): subtype ও specialization প্রকাশ করে; hierarchy ছোট রাখা জরুরি।',
        'DI / IoC: object নিজে dependency তৈরি না করে বাইরে থেকে contract আকারে নেয়।',
        'Value Object: ID নয়, মান দিয়ে চেনা হয়; immutable রাখা safest।',
      ],
      en: [
        'Association ("uses-a"): objects collaborate while keeping independent lifecycles.',
        'Aggregation ("has-a", weak): parent holds a reference to a child that can exist on its own.',
        'Composition ("owns-a", strong): parent creates the child and governs its lifecycle.',
        'Inheritance ("is-a"): expresses specialization; keep hierarchies shallow.',
        'DI / IoC: objects receive dependencies through contracts instead of instantiating them internally.',
        'Value Object: defined by its values rather than an ID; keeping it immutable prevents silent bugs.',
      ],
    },
  },
  confusionsSection: {
    heading: {
      bn: 'সাধারণ বিভ্রান্তি পরিষ্কার করি',
      en: 'Clearing Up Common Confusions',
    },
    items: {
      bn: [
        'Composition মানেই সবসময় code reuse নয়; সঠিক ownership ও flexible boundary তৈরিই মূল লক্ষ্য।',
        'High cohesion মানেই বিশাল file নয়; সম্পর্কিত একটি দায়িত্বের সব নিয়ম এক জায়গায় থাকা।',
        'Interface মানেই অকারণে double abstraction নয়; একাধিক implementation বা testing boundary থাকলে ব্যবহার করো।',
        'Dependency Injection আর IoC Container একই নয়; constructor দিয়ে plain object পাস করাও DI।',
      ],
      en: [
        'Composition is not solely about code reuse; it defines clear ownership and flexible boundaries.',
        'High cohesion does not mean one giant file; it means keeping rules belonging to one responsibility together.',
        'Interfaces are not meant to duplicate every class; introduce them at real variation or testing boundaries.',
        'Dependency Injection is not the same as an IoC container; plain constructor parameters are already DI.',
      ],
    },
  },
  quickRevisionHeading: {
    bn: 'Part 05 — Quick Revision',
    en: 'Part 05 — Quick Revision',
  },
  quickRevision: {
    bn: [
      'Association-এ lifecycle স্বাধীন; Aggregation-এ weak ownership; Composition-এ strong ownership।',
      'গভীর inheritance chain এড়িয়ে ছোট capability object compose করা নমনীয়।',
      'ভালো module-এ High Cohesion ও Low Coupling থাকে।',
      'Contract-এর জন্য Interface; shared flow বা base state-এর জন্য Abstract class।',
      'Dependency Injection বাইরে থেকে collaborator সরবরাহ করে, যা testing ও change সহজ করে।',
      'Immutable Value Object validation এক জায়গায় রাখে এবং accidental mutation ঠেকায়।',
    ],
    en: [
      'Association has independent lifecycles; Aggregation is weak ownership; Composition is strong ownership.',
      'Composing small capability objects is more flexible than deep inheritance chains.',
      'Healthy modules aim for high cohesion and low coupling.',
      'Use Interfaces for contracts; use Abstract classes for shared flow or base state.',
      'Dependency Injection supplies collaborators from outside, improving testability and change safety.',
      'Immutable Value Objects centralize validation and prevent accidental mutation.',
    ],
  },
  selfCheck: {
    heading: {
      bn: 'Self-check',
      en: 'Self-check',
    },
    questions: {
      bn: [
        'Order delete হলে তার সব LineItem মুছে গেলে এটি কোন সম্পর্ক?',
        'Duck subclass বাড়তে থাকায় flyBehavior আলাদা object হিসেবে রাখা কোন নীতি?',
        'একটি class পরিবর্তন করলে অসংখ্য unrelated file ভাঙলে কোন সমস্যার ইঙ্গিত?',
        'SignupService constructor-এ Mailer interface গ্রহণ করলে এটি কোন technique?',
        'Money(500, "BDT") যেখানে add() নতুন object ফেরত দেয়—এটি কী ধরনের object?',
      ],
      en: [
        'If deleting an Order deletes all its LineItems, which relationship is that?',
        'Replacing a growing Duck subclass tree with a pluggable flyBehavior follows which guideline?',
        'If changing one class breaks many unrelated files, what design smell does that signal?',
        'Passing a Mailer interface into SignupService’s constructor is which technique?',
        'A Money(500, "BDT") object whose add() returns a new instance is what kind of object?',
      ],
    },
    answerKey: {
      bn: '১. Composition  ২. Composition over Inheritance  ৩. Tight (High) Coupling  ৪. Dependency Injection (DI)  ৫. Immutable Value Object',
      en: '1. Composition  2. Composition over Inheritance  3. Tight (High) Coupling  4. Dependency Injection (DI)  5. Immutable Value Object',
    },
  },
  discussionHeading: {
    bn: 'Discussion Questions',
    en: 'Discussion Questions',
  },
  discussionQuestions: {
    bn: [
      'তোমার বর্তমান project-এ কোন দুটি class tight coupling তৈরি করছে এবং কীভাবে তা কমানো যায়?',
      'একটি University system-এ Student, Course ও Enrollment-এর মধ্যে কোনটি Association, Aggregation বা Composition?',
      'কোন raw primitive value (যেমন email, phone, price) Value Object বানালে bug কমবে?',
    ],
    en: [
      'Which two classes in your current project are tightly coupled, and how could you loosen them?',
      'In a University system, how would you classify relationships among Student, Course, and Enrollment?',
      'Which raw primitive value (such as email, phone, or price) would prevent bugs if modeled as a Value Object?',
    ],
  },
};
