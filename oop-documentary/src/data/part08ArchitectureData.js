export const PART_08_DATA = {
  id: 'part-08',
  partCode: 'PART 08',
  shortId: 'p8',
  isArchitectureGuide: true,
  accent: 'emerald',
  estimatedMinutes: 35,
  title: {
    bn: 'PART 08 — Advanced OOP ও Software Architecture',
    en: 'PART 08 — Advanced OOP & Software Architecture',
  },
  rawTitle: 'PART 08 — Advanced OOP & Software Architecture',
  subtitle: {
    bn: 'সহজ বাংলা + Simple English | Practical Engineering Guide | JavaScript, PHP & C',
    en: 'Practical Engineering Guide | Layered, MVC, Clean, Hexagonal, Monolith vs Microservices & DDD',
  },
  goal: {
    bn: 'এই ডকুমেন্টটি OOP-এর Four Pillars, SOLID এবং Design Patterns-এর পরের ধাপ। লক্ষ্য হলো বড় application কীভাবে design, organize, test এবং maintain করতে হয় তা বোঝা। প্রতিটি বিষয় সহজ ভাষা, বাস্তব scenario ও ছোট code example দিয়ে ব্যাখ্যা করা হয়েছে।',
    en: 'This guide follows OOP foundations, the Four Pillars, SOLID, and Design Patterns. It explains how real applications are designed, organized, tested, and maintained through clear scenarios and practical code examples.',
  },
  outcomesHeading: {
    bn: 'Learning Outcomes',
    en: 'Learning Outcomes',
  },
  learningOutcomes: {
    bn: [
      'Coupling, Cohesion, Composition, Dependency Injection ও IoC বুঝতে পারবে।',
      'Layered, MVC, Clean ও Hexagonal Architecture-এর উদ্দেশ্য ও trade-off ব্যাখ্যা করতে পারবে।',
      'ছোট e-commerce example-এ responsibility ও dependency আলাদা করতে পারবে।',
      'Interview-তে definition-এর পাশাপাশি example ও trade-off দিয়ে উত্তর দিতে পারবে।',
      'নিজে practice করার জন্য roadmap অনুসরণ করতে পারবে।',
    ],
    en: [
      'Understand Coupling, Cohesion, Composition, Dependency Injection, and IoC.',
      'Explain the purpose and trade-offs of Layered, MVC, Clean, and Hexagonal Architecture.',
      'Separate responsibilities and dependencies inside a practical e-commerce example.',
      'Answer interview questions with definitions, examples, and clear trade-offs.',
      'Follow a structured 4-week hands-on roadmap to practice real architecture design.',
    ],
  },
  partA: {
    heading: {
      bn: 'PART A — Advanced OOP Concepts',
      en: 'PART A — Advanced OOP Concepts',
    },
    intro: {
      bn: 'Advanced OOP মানে জটিল class বানানো নয়; object-গুলোর সম্পর্ক, dependency, responsibility এবং change কীভাবে manage করতে হয় তা বোঝা।',
      en: 'Advanced OOP is not about making complicated classes. It is about managing relationships, dependencies, responsibilities, and change.',
    },
    concepts: [
      {
        id: 'coupling',
        number: 1,
        title: {
          bn: 'Coupling — এক অংশ আরেক অংশের ওপর কতটা নির্ভরশীল?',
          en: 'Coupling — How Strongly Do Modules Depend on Each Other?',
        },
        explanation: {
          bn: 'Coupling হলো software-এর দুইটি module বা class একে অপরের ওপর কতটা নির্ভর করে। এক class অন্য class-এর internal detail খুব বেশি জানলে coupling বেশি হয়। তখন এক জায়গায় change করলে অন্য জায়গাতেও change লাগতে পারে।',
          en: 'Coupling describes how strongly one module depends on another. When a class knows too much about another class’s internal details, coupling is high and changes can spread across the codebase.',
        },
        scenario: {
          bn: 'CheckoutService যদি নিজেই MySQL connection তৈরি করে, SQL query লেখে এবং payment provider call করে, তাহলে এটি অনেক technical detail-এর সঙ্গে tightly coupled।',
          en: 'If CheckoutService creates its own MySQL connection, writes SQL queries, and calls a payment provider directly, it is tightly coupled to many technical details.',
        },
        whyItMatters: {
          bn: 'Low coupling হলে database বা payment provider বদলানো এবং unit test-এ fake dependency ব্যবহার করা সহজ হয়। লক্ষ্য zero coupling নয়; controlled dependency।',
          en: 'Low coupling makes it easier to replace a database or payment provider and inject fakes in tests. The goal is controlled dependency, not zero coupling.',
        },
        codeExamples: {
          javascript: {
            summary: {
              bn: 'DOCX-এর JavaScript উদাহরণ: সরাসরি `MySqlDatabase` তৈরি না করে `orderRepository` inject করা হয়েছে।',
              en: 'Injecting `orderRepository` instead of instantiating `MySqlDatabase` keeps coupling controlled.',
            },
            code: `// Tightly coupled
class TightCheckoutService {
  checkout(order) {
    const db = new MySqlDatabase();
    db.save(order);
  }
}

// Looser coupling: inject the dependency
class CheckoutService {
  constructor(orderRepository) {
    this.orderRepository = orderRepository;
  }
  checkout(order) {
    return this.orderRepository.save(order);
  }
}`,
          },
          php: {
            summary: {
              bn: 'PHP-তে `interface OrderRepository` ব্যবহার করলে production MySQL ও test fake সহজে swap করা যায়।',
              en: 'In PHP, typing `OrderRepository` lets production MySQL and test fakes swap cleanly.',
            },
            code: `<?php
interface OrderRepository {
    public function save(array $order): bool;
}
class CheckoutService {
    public function __construct(private OrderRepository $orderRepository) {}
    public function checkout(array $order): bool {
        return $this->orderRepository->save($order);
    }
}`,
          },
          c: {
            summary: {
              bn: 'C-তে function pointer callback পাস করে `checkout` logic-কে storage detail থেকে আলাদা রাখা হয়।',
              en: 'In C, passing a save function pointer decouples checkout logic from storage internals.',
            },
            code: `#include <stdio.h>
typedef int (*SaveOrderFn)(int order_id);

int checkout(int order_id, SaveOrderFn save_fn) {
    return save_fn(order_id);
}`,
          },
        },
      },
      {
        id: 'cohesion',
        number: 2,
        title: {
          bn: 'Cohesion — একটি module-এর কাজগুলো কতটা সম্পর্কিত?',
          en: 'Cohesion — How Closely Related Are a Module’s Tasks?',
        },
        explanation: {
          bn: 'Cohesion হলো একটি class বা module-এর ভেতরের দায়িত্বগুলো কতটা related। একটি class-এর purpose পরিষ্কার হলে cohesion সাধারণত ভালো হয়।',
          en: 'Cohesion describes how closely related the responsibilities inside a module are. A module with one clear purpose usually has high cohesion.',
        },
        scenario: {
          bn: 'InvoiceFormatter শুধু invoice format করবে—এটি focused। কিন্তু একই class invoice format, email send, database save এবং password reset করলে cohesion কমে যায়।',
          en: 'InvoiceFormatter formatting invoices only is focused. Mixing invoice formatting, emailing, database saves, and password resets in one class destroys cohesion.',
        },
        whyItMatters: {
          bn: 'মনে রাখো: সাধারণত ভালো design low coupling এবং high cohesion-এর দিকে যায়। High cohesion মানে শুধু একটি method থাকা নয়; একই উদ্দেশ্যের একাধিক method থাকতে পারে।',
          en: 'Remember: good design generally aims for low coupling and high cohesion. High cohesion does not mean a class can have only one method.',
        },
        codeExamples: {
          javascript: {
            summary: {
              bn: 'Formatting ও email পাঠানোর কাজ দুটি আলাদা cohesive class-এ রাখা হয়েছে।',
              en: 'Invoice formatting and email delivery stay in two separate cohesive classes.',
            },
            code: `class InvoiceFormatter {
  format(order) {
    return \`Invoice #\${order.id}: \${order.total}\`;
  }
}
class InvoiceMailer {
  send(invoice, email) {
    // send invoice email
    return \`Sent "\${invoice}" to \${email}\`;
  }
}`,
          },
          php: {
            summary: {
              bn: 'PHP-তে `InvoiceFormatter` ও `InvoiceMailer` আলাদা class হলে এক পরিবর্তন অন্যটিকে ভাঙে না।',
              en: 'Separate PHP classes isolate formatting changes from mail delivery.',
            },
            code: `<?php
final class InvoiceFormatter {
    public function format(int $id, float $total): string {
        return "Invoice #{$id}: {$total}";
    }
}
final class InvoiceMailer {
    public function send(string $invoice, string $email): void {
        // send invoice email
    }
}`,
          },
          c: {
            summary: {
              bn: 'C-তে invoice format ও email send আলাদা `.c` module/function-এ রাখলে cohesion ভালো থাকে।',
              en: 'Separate focused C functions keep each module tied to one clear purpose.',
            },
            code: `#include <stdio.h>
void format_invoice(int id, double total, char *buf, size_t size) {
    snprintf(buf, size, "Invoice #%d: %.2f", id, total);
}
void send_invoice_email(const char *invoice, const char *email) {
    printf("Email to %s: %s\\n", email, invoice);
}`,
          },
        },
      },
      {
        id: 'composition',
        number: 3,
        title: {
          bn: 'Composition — object দিয়ে object তৈরি করা',
          en: 'Composition — Building Behavior from Objects',
        },
        explanation: {
          bn: 'Composition হলো একটি object-এর ভেতরে অন্য object ব্যবহার করে বড় behavior তৈরি করা। এটি “has-a” relationship বোঝাতে কাজে লাগে। যেমন Car has an Engine।',
          en: 'Composition builds a larger object by combining smaller objects. It is useful for “has-a” relationships, such as a Car having an Engine.',
        },
        scenario: {
          bn: 'Inheritance হলো “is-a”—Dog is an Animal। Composition হলো “has-a”—Car has an Engine। Composition অনেক সময় flexible, কারণ component বদলানো বা আলাদা test করা যায়। তবে inheritance সবসময় খারাপ নয়; domain relationship দেখে সিদ্ধান্ত নিতে হয়।',
          en: 'Inheritance models “is-a” (Dog is an Animal); composition models “has-a” (Car has an Engine). Composition is often more flexible because components can be swapped and tested independently.',
        },
        whyItMatters: {
          bn: 'ছোট replaceable component দিয়ে behavior সাজালে গভীর inheritance chain এড়ানো যায় এবং runtime-এ behaviour বদলানো সহজ হয়।',
          en: 'Assembling behavior from small replaceable parts avoids rigid deep hierarchies and simplifies isolated testing.',
        },
        codeExamples: {
          javascript: {
            summary: {
              bn: '`Car` object-এর ভেতর `Engine` object inject করে “has-a” সম্পর্ক তৈরি করা হয়েছে।',
              en: '`Car` composes an `Engine` instance to delegate starting behavior.',
            },
            code: `class Engine {
  start() { return 'Engine started'; }
}
class Car {
  constructor(engine) { this.engine = engine; }
  start() { return this.engine.start(); }
}
const car = new Car(new Engine());
console.log(car.start());`,
          },
          php: {
            summary: {
              bn: 'PHP-তে `Car` constructor-এ `Engine` receive করে composition বাস্তবায়ন করে।',
              en: 'PHP injects an `Engine` object into `Car` via constructor property promotion.',
            },
            code: `<?php
class Engine {
    public function start(): string { return 'Engine started'; }
}
class Car {
    public function __construct(private Engine $engine) {}
    public function start(): string { return $this->engine->start(); }
}`,
          },
          c: {
            summary: {
              bn: 'C-তে `Car` struct-এর ভেতর `Engine` embed করাই স্বাভাবিক composition।',
              en: 'C models composition directly by embedding `Engine` inside `Car`.',
            },
            code: `#include <stdio.h>
typedef struct { int horsepower; } Engine;
typedef struct { Engine engine; } Car;

void car_start(const Car *c) {
    printf("Engine started (%d HP)\\n", c->engine.horsepower);
}`,
          },
        },
      },
      {
        id: 'di',
        number: 4,
        title: {
          bn: 'Dependency Injection (DI)',
          en: 'Dependency Injection (DI)',
        },
        explanation: {
          bn: 'কোনো class নিজের প্রয়োজনীয় dependency নিজে তৈরি না করে বাইরে থেকে পেলে তাকে Dependency Injection বলে। Constructor injection একটি সহজ ও প্রচলিত পদ্ধতি।',
          en: 'Dependency Injection means providing a class with the dependencies it needs instead of having it create them itself. Constructor injection is the most common approach.',
        },
        scenario: {
          bn: 'Production-এ EmailNotifier এবং test-এ FakeNotifier দেওয়া যায়। OrderService-এর business logic বদলাতে হয় না।',
          en: 'Production can pass EmailNotifier while unit tests pass FakeNotifier without touching OrderService’s business logic.',
        },
        whyItMatters: {
          bn: 'Dependency Injection-এর ৩টি প্রচলিত ধরন আছে: Constructor Injection (constructor দিয়ে), Setter Injection (setter method দিয়ে) এবং Method Injection (নির্দিষ্ট method call-এর সময়)।',
          en: 'Three common forms of DI exist: Constructor Injection (via constructor), Setter Injection (via setter method), and Method Injection (passed per method call).',
        },
        bullets: {
          bn: [
            'Constructor Injection — constructor দিয়ে dependency দেওয়া।',
            'Setter Injection — setter method দিয়ে dependency দেওয়া।',
            'Method Injection — নির্দিষ্ট method call-এর সময় dependency দেওয়া।',
          ],
          en: [
            'Constructor Injection — supply dependencies through the constructor.',
            'Setter Injection — supply optional dependencies through a setter method.',
            'Method Injection — pass dependencies directly into a specific method call.',
          ],
        },
        codeExamples: {
          javascript: {
            summary: {
              bn: 'OrderService বাইরে থেকে `notifier` গ্রহণ করে, নিজে `new EmailNotifier()` করে না।',
              en: '`OrderService` receives `notifier` from the caller instead of building it internally.',
            },
            code: `class OrderService {
  constructor(notifier) {
    this.notifier = notifier;
  }
  placeOrder() {
    // save order...
    return this.notifier.send('Order confirmed');
  }
}
const emailNotifier = { send: (msg) => \`Email: \${msg}\` };
const service = new OrderService(emailNotifier);
console.log(service.placeOrder());`,
          },
          php: {
            summary: {
              bn: 'PHP ও Laravel-এ constructor type hint দিয়ে `Notifier` interface inject করা হয়।',
              en: 'PHP injects any `Notifier` implementation directly through `__construct()`.',
            },
            code: `<?php
interface Notifier { public function send(string $msg): string; }
class OrderService {
    public function __construct(private Notifier $notifier) {}
    public function placeOrder(): string {
        return $this->notifier->send('Order confirmed');
    }
}`,
          },
          c: {
            summary: {
              bn: 'C-তে caller function pointer inject করলে test ও production-এ ভিন্ন notifier চালানো যায়।',
              en: 'C passes a callback pointer into `OrderService` to swap real and fake notifiers.',
            },
            code: `#include <stdio.h>
typedef void (*NotifyFn)(const char *msg);
typedef struct { NotifyFn notify; } OrderService;

void place_order(const OrderService *svc) {
    svc->notify("Order confirmed");
}`,
          },
        },
      },
      {
        id: 'ioc',
        number: 5,
        title: {
          bn: 'Inversion of Control (IoC)',
          en: 'Inversion of Control (IoC)',
        },
        explanation: {
          bn: 'সাধারণ code-এ class নিজেই object তৈরি করে এবং flow control করে। IoC-তে control-এর কিছু অংশ framework বা external container manage করে। Dependency Injection হলো IoC অর্জনের একটি common technique।',
          en: 'In ordinary code, a class creates its own dependencies and controls the flow. With IoC, part of that control shifts to a framework or external container. DI is one common technique for achieving IoC.',
        },
        scenario: {
          bn: 'একটি web framework-এ route registration করার পর তুমি নিজে request loop চালাও না—framework-ই ঠিক সময়ে তোমার controller কল করে এবং dependency resolve করে দেয়।',
          en: 'In a web framework, you do not run the HTTP dispatch loop yourself; the framework calls your controller and resolves its dependencies when a request arrives.',
        },
        whyItMatters: {
          bn: 'DI বনাম IoC: IoC হলো broader principle; DI হলো dependency সরবরাহ করার technique। দুটো related, কিন্তু একই জিনিস নয়।',
          en: 'DI vs IoC: IoC is the broader principle; DI is a technique for supplying dependencies. They are related, not identical.',
        },
        codeExamples: {
          javascript: {
            summary: {
              bn: 'একটি ছোট composition root container কীভাবে dependency wiring নিয়ন্ত্রণ করে তা দেখো।',
              en: 'A minimal IoC registry wires implementations externally instead of inside business classes.',
            },
            code: `const container = new Map();
container.set('notifier', { send: (m) => console.log('Sent:', m) });
container.set('orderService', new OrderService(container.get('notifier')));

container.get('orderService').placeOrder();`,
          },
          php: {
            summary: {
              bn: 'PHP framework container interface-কে concrete class-এর সাথে bind করে auto-resolve করে।',
              en: 'PHP containers bind interfaces to concrete implementations outside the consumer.',
            },
            code: `<?php
// Conceptual container binding (like Laravel Service Container)
$container->bind(Notifier::class, EmailNotifier::class);
$orderService = $container->make(OrderService::class);`,
          },
          c: {
            summary: {
              bn: 'C-তে `main()` function composition root হিসেবে সব callback ও struct wire করে।',
              en: 'In C, `main()` acts as the outer composition root inverting control away from modules.',
            },
            code: `#include <stdio.h>
void email_notify(const char *m) { printf("Email: %s\\n", m); }
int main(void) {
    OrderService svc = { email_notify }; // wired at the outer boundary
    place_order(&svc);
    return 0;
}`,
          },
        },
      },
      {
        id: 'immutability',
        number: 6,
        title: {
          bn: 'Immutability — data অকারণে বদলাবে না',
          en: 'Immutability — Protecting Data from Accidental Mutation',
        },
        explanation: {
          bn: 'Immutable object তৈরি হওয়ার পর তার state পরিবর্তন করা যায় না; পরিবর্তন দরকার হলে নতুন object/value তৈরি হয়। এতে shared data অপ্রত্যাশিতভাবে বদলে যাওয়ার ঝুঁকি কমে।',
          en: 'An immutable object cannot have its state changed after creation. A new value is created when a change is needed, reducing unexpected changes to shared data.',
        },
        scenario: {
          bn: 'Shared state, predictable updates এবং concurrency-sensitive code-এ immutability বিশেষভাবে কাজে লাগে। তবে মনে রাখবে, সব data immutable করতে হবে এমন নয় এবং JavaScript-এর `Object.freeze` shallow—nested object নিজে থেকে deep-freeze হয় না।',
          en: 'Not every piece of data must be immutable. It shines in shared state, predictable updates, and concurrency-sensitive code. Remember that JavaScript’s `Object.freeze` is shallow; nested objects are not automatically frozen.',
        },
        whyItMatters: {
          bn: 'State বদলালে নতুন object ফেরত আসে বলে bug tracing, debugging ও React-এর মতো UI update সহজ ও নিরাপদ হয়।',
          en: 'Returning new values on updates makes debugging, state diffs, and shared data far more predictable.',
        },
        codeExamples: {
          javascript: {
            summary: {
              bn: '`Object.freeze` ও object spread (`...user`) দিয়ে নতুন updated object তৈরি করা হয়েছে।',
              en: 'Uses `Object.freeze` and spread syntax to produce a new copy without mutating `user`.',
            },
            code: `const user = Object.freeze({
  name: 'Rafi',
  role: 'student',
});
const updatedUser = {
  ...user,
  role: 'developer',
};
console.log(user.role, updatedUser.role); // student developer`,
          },
          php: {
            summary: {
              bn: 'PHP 8.2+-এ `final readonly class` দিয়ে language-level immutability পাওয়া যায়।',
              en: 'PHP 8.2+ enforces immutability natively with `final readonly class`.',
            },
            code: `<?php
final readonly class UserProfile {
    public function __construct(public string $name, public string $role) {}
    public function withRole(string $role): self {
        return new self($this->name, $role);
    }
}`,
          },
          c: {
            summary: {
              bn: 'C-তে `const` parameter ও value-return struct function দিয়ে মূল মান অপরিবর্তিত রাখা হয়।',
              en: 'C preserves immutability by passing `const` pointers and returning updated structs by value.',
            },
            code: `typedef struct { const char *name; const char *role; } User;
User with_role(const User *u, const char *new_role) {
    return (User){ u->name, new_role };
}`,
          },
        },
      },
    ],
    extraHeading: {
      bn: '৭. আরও কিছু গুরুত্বপূর্ণ Advanced OOP ধারণা',
      en: '7. Additional Advanced OOP Concepts',
    },
    extraConcepts: [
      {
        title: { bn: 'Interface-based Design', en: 'Interface-based Design' },
        text: {
          bn: 'Contract define করে implementation detail আলাদা রাখা।',
          en: 'Define a contract while separating implementation details.',
        },
      },
      {
        title: { bn: 'Object Lifecycle', en: 'Object Lifecycle' },
        text: {
          bn: 'Object কখন তৈরি, ব্যবহার এবং আর প্রয়োজন না হলে release হয় তা বোঝা।',
          en: 'Understand object creation, active use, and eventual release.',
        },
      },
      {
        title: { bn: 'Generics', en: 'Generics' },
        text: {
          bn: 'একই logic বিভিন্ন data type-এ type-safe ভাবে reuse করা।',
          en: 'Reuse logic across different data types with type safety.',
        },
      },
      {
        title: { bn: 'Exception Handling', en: 'Exception Handling' },
        text: {
          bn: 'Failure কীভাবে report ও handle হবে তা পরিষ্কারভাবে নির্ধারণ করা।',
          en: 'Decide consistently how failures are reported and handled.',
        },
      },
      {
        title: { bn: 'Separation of Concerns', en: 'Separation of Concerns' },
        text: {
          bn: 'ভিন্ন ধরনের কাজ আলাদা module বা layer-এ রাখা।',
          en: 'Keep distinct concerns inside separate modules or layers.',
        },
      },
    ],
  },
  partB: {
    heading: {
      bn: 'PART B — Software Architecture',
      en: 'PART B — Software Architecture',
    },
    intro: {
      bn: 'Software Architecture হলো software system-এর বড় নকশা—কোন অংশ কী দায়িত্ব নেবে, কীভাবে communicate করবে, data কোথায় থাকবে এবং change কীভাবে manage হবে। এটি শুধু folder structure বা diagram নয়; গুরুত্বপূর্ণ design decision ও trade-off-এর সমষ্টি।',
      en: 'Software Architecture is the high-level structure of a system: responsibilities, communication, data ownership, and how change is managed. It is more than folders or diagrams; it is a set of design decisions and trade-offs.',
    },
    whyHeading: {
      bn: '১. কেন Software Architecture দরকার?',
      en: '1. Why Do We Need Software Architecture?',
    },
    whyBullets: {
      bn: [
        'বড় application-কে বোঝার মতো ছোট অংশে ভাগ করতে।',
        'একটি feature-এর change যেন অপ্রাসঙ্গিক অংশে অযথা প্রভাব না ফেলে।',
        'Team member-দের responsibility ও boundary পরিষ্কার করতে।',
        'Testing, debugging, deployment ও scaling সহজ করতে।',
        'Security, performance, reliability ও maintenance-এর trade-off আগে থেকে ভাবতে।',
      ],
      en: [
        'Break large applications into smaller, understandable parts.',
        'Keep changes in one feature from rippling into unrelated modules.',
        'Clarify responsibilities and boundaries for team members.',
        'Simplify testing, debugging, deployment, and scaling.',
        'Reason early about security, performance, reliability, and maintenance trade-offs.',
      ],
    },
    whyNote: {
      bn: 'Architecture সব সমস্যা দূর করে না। ছোট project-এ ভুল architecture অকারণে complexity বাড়াতে পারে। তাই project size, team, domain ও expected change অনুযায়ী design বেছে নিতে হয়।',
      en: 'Architecture does not solve every problem. The wrong architecture can add unnecessary complexity to a small project. Choose based on project size, team, domain, and expected change.',
    },
    architectures: [
      {
        id: 'layered',
        number: 2,
        title: { bn: 'Layered Architecture (N-tier)', en: 'Layered Architecture (N-tier)' },
        explanation: {
          bn: 'Application-কে responsibility অনুযায়ী layer-এ ভাগ করা হয়। Backend-এ সাধারণত Presentation/Controller, Application/Service, Domain এবং Data Access/Repository layer থাকতে পারে।',
          en: 'The application is divided into layers by responsibility. A backend commonly has Presentation/Controller, Application/Service, Domain, and Data Access/Repository layers.',
        },
        items: {
          bn: [
            'Presentation: HTTP request নেয় ও response দেয়।',
            'Application/Service: use case বা workflow পরিচালনা করে।',
            'Domain: core business rules ও concepts রাখে।',
            'Data Access: database বা storage-এর সঙ্গে কথা বলে।',
          ],
          en: [
            'Presentation: handles HTTP requests and responses.',
            'Application/Service: orchestrates application workflows and use cases.',
            'Domain: holds core business rules and concepts.',
            'Data Access: communicates with databases and persistence.',
          ],
        },
        scenario: {
          bn: 'User checkout request পাঠায় → Controller request handle করে → CheckoutService business flow চালায় → OrderRepository database-এ save করে → response ফেরত যায়।',
          en: 'User sends a checkout request → Controller handles input → CheckoutService runs business flow → OrderRepository saves to the DB → response returns.',
        },
        tradeoff: {
          bn: 'সুবিধা: responsibility পরিষ্কার, onboarding ও testing সহজ হতে পারে। সীমাবদ্ধতা: অতিরিক্ত layer বা শুধু pass-through class অপ্রয়োজনীয় complexity বাড়ায়।',
          en: 'Benefit: clearer responsibilities and easier onboarding/testing. Trade-off: too many layers or pass-through classes add complexity.',
        },
        diagramType: 'layered',
        codeExamples: {
          javascript: {
            summary: {
              bn: 'Application layer (`CheckoutService`) rules যাচাই করে repository-তে save delegate করে।',
              en: '`CheckoutService` coordinates rules and delegates persistence to `orderRepository`.',
            },
            code: `class CheckoutService {
  constructor(orderRepository) {
    this.orderRepository = orderRepository;
  }
  checkout(orderData) {
    // validate rules and calculate order
    return this.orderRepository.save(orderData);
  }
}`,
          },
          php: {
            summary: {
              bn: 'PHP-তে Controller → Service → Repository লেয়ার স্পষ্টভাবে আলাদা রাখা যায়।',
              en: 'PHP cleanly separates Controller, Service, and Repository layers.',
            },
            code: `<?php
class CheckoutService {
    public function __construct(private OrderRepository $repo) {}
    public function checkout(array $orderData): bool {
        // validate rules and compute totals
        return $this->repo->save($orderData);
    }
}`,
          },
          c: {
            summary: {
              bn: 'C-তে UI/handler, service ও storage আলাদা `.c` module ও header file-এ ভাগ করা হয়।',
              en: 'C splits presentation, service logic, and storage into separate `.c`/`.h` layers.',
            },
            code: `int service_checkout(int order_id, int (*repo_save)(int)) {
    if (order_id <= 0) return -1;
    return repo_save(order_id);
}`,
          },
        },
      },
      {
        id: 'mvc',
        number: 3,
        title: { bn: 'MVC Architecture', en: 'MVC Architecture' },
        explanation: {
          bn: 'MVC মানে Model–View–Controller। এটি presentation ও application responsibility আলাদা করার একটি জনপ্রিয় pattern।',
          en: 'MVC stands for Model–View–Controller. It separates model-related data/behavior, presentation, and request coordination. The exact meaning of Model varies by framework.',
        },
        items: {
          bn: [
            'Model: framework অনুযায়ী data ও domain/business behavior-এর অংশ সামলায়।',
            'View: user interface বা presentation দেখায়।',
            'Controller: input নেয় এবং Model/View বা service-এর মধ্যে coordination করে।',
          ],
          en: [
            'Model: manages data and domain/business behavior according to the framework.',
            'View: renders the user interface or presentation.',
            'Controller: receives input and coordinates between Model/Service and View.',
          ],
        },
        scenario: {
          bn: 'Student course list দেখতে চাইলে Controller request নেয়, service/model থেকে data আনে এবং View-তে পাঠায়। MVC পুরো system architecture-এর সব সিদ্ধান্তের উত্তর নয়। React UI থাকলেও backend-এ MVC বা layered architecture থাকতে পারে।',
          en: 'When a student requests a course list, Controller fetches data from the service/model and passes it to the View. MVC is a useful pattern, not a complete answer to every architecture decision.',
        },
        tradeoff: {
          bn: 'সুবিধা: web app-এ দ্রুত শুরু ও clear separation। সীমাবদ্ধতা: সতর্ক না হলে Controller বা Model অতিরিক্ত মোটা ("Fat Controller") হয়ে যেতে পারে।',
          en: 'Benefit: fast setup and clear separation in web apps. Trade-off: without discipline, controllers or models can bloat into "fat" classes.',
        },
      },
      {
        id: 'clean',
        number: 4,
        title: { bn: 'Clean Architecture', en: 'Clean Architecture' },
        explanation: {
          bn: 'Clean Architecture-এর মূল ধারণা হলো business rules-কে framework, database ও delivery mechanism-এর মতো external detail থেকে আলাদা রাখা। Dependency direction ideally ভেতরের core policy/domain-এর দিকে যায়।',
          en: 'Clean Architecture aims to keep business rules independent of external details such as frameworks, databases, and delivery mechanisms. Dependencies should point inward toward core business rules.',
        },
        items: {
          bn: [
            'Entities / Domain: গুরুত্বপূর্ণ business rules ও domain model।',
            'Use Cases: application কী কাজ করবে তার workflow।',
            'Interface Adapters: controller, presenter, repository adapter।',
            'Frameworks & Drivers: database, web framework, UI ও external tools।',
          ],
          en: [
            'Entities / Domain: core business rules and domain models.',
            'Use Cases: application-specific workflows.',
            'Interface Adapters: controllers, presenters, and repository adapters.',
            'Frameworks & Drivers: databases, web frameworks, UI, and external tools.',
          ],
        },
        scenario: {
          bn: 'Checkout-এর business rules সরাসরি Express, Laravel বা MySQL-এর ওপর নির্ভর করবে না। Repository contract থাকবে; database adapter সেটি implement করবে।',
          en: 'Checkout business rules do not depend directly on Express, Laravel, or MySQL. A repository contract sits inside; the database adapter implements it from the outside.',
        },
        tradeoff: {
          bn: 'সুবিধা: core business logic test করা সহজ এবং framework/database বদলানোর প্রভাব কমতে পারে। Trade-off: ছোট CRUD app-এ অতিরিক্ত abstraction overengineering হতে পারে।',
          en: 'Benefit: core rules stay easy to test and resilient to framework changes. Trade-off: too many layers can become overengineering in small CRUD apps.',
        },
        diagramType: 'clean',
      },
      {
        id: 'hexagonal',
        number: 5,
        title: { bn: 'Hexagonal Architecture (Ports & Adapters)', en: 'Hexagonal Architecture (Ports & Adapters)' },
        explanation: {
          bn: 'Application core-কে কেন্দ্রে রাখা হয়। বাইরের system-এর সঙ্গে যোগাযোগ হয় Port ও Adapter দিয়ে। Port হলো core-এর প্রয়োজনীয় contract; Adapter হলো concrete integration বা implementation।',
          en: 'The application core stays at the center and communicates with external systems through ports and adapters. A port is a required contract; an adapter is a concrete integration.',
        },
        items: {
          bn: [
            'Core: domain ও use case logic (framework থেকে স্বাধীন)।',
            'Port: core-এর নির্ধারিত input/output contract (interface)।',
            'Adapter: HTTP, CLI, Stripe, MySQL বা Fake test implementation যা port মেনে চলে।',
          ],
          en: [
            'Core: framework-independent domain and use case logic.',
            'Port: an input or output contract defined by the core.',
            'Adapter: concrete HTTP, CLI, Stripe, MySQL, or Fake test integration implementing a port.',
          ],
        },
        scenario: {
          bn: 'Checkout core একটি PaymentGateway port ব্যবহার করে। StripeAdapter বা FakePaymentAdapter সেই contract implement করে। Core provider-এর internal API জানে না। (Clean ও Hexagonal দুটোই core-কে আলাদা করে, তবে terminology ও structure আলাদা।)',
          en: 'Checkout core uses a PaymentGateway port implemented by StripeAdapter or FakePaymentAdapter without knowing provider APIs. Clean and Hexagonal share the same goal using different framing.',
        },
        tradeoff: {
          bn: 'সুবিধা: external provider বদলানো ও test করা খুব সহজ। Trade-off: প্রতিটি integration-এ port ও adapter লেখায় boilerplate বাড়ে।',
          en: 'Benefit: easy provider swapping and fast isolated testing. Trade-off: extra boilerplate for ports and adapters around every external boundary.',
        },
        diagramType: 'hexagonal',
        codeExamples: {
          javascript: {
            summary: {
              bn: 'DOCX উদাহরণ: `Checkout` শুধু `paymentGateway.charge()` port জানে; test-এ `FakePaymentGateway` দেওয়া যায়।',
              en: '`Checkout` calls only the `charge()` port, letting tests pass `FakePaymentGateway`.',
            },
            code: `class Checkout {
  constructor(paymentGateway) {
    this.paymentGateway = paymentGateway;
  }
  pay(amount) {
    return this.paymentGateway.charge(amount);
  }
}

class FakePaymentGateway {
  charge(amount) {
    return { success: true, amount };
  }
}
console.log(new Checkout(new FakePaymentGateway()).pay(500));`,
          },
          php: {
            summary: {
              bn: 'PHP-তে `PaymentPort` interface এবং `FakePaymentAdapter` দিয়ে port-adapter boundary তৈরি করা হয়।',
              en: 'PHP enforces the port contract explicitly using `interface PaymentPort`.',
            },
            code: `<?php
interface PaymentPort {
    public function charge(float $amount): array;
}
class FakePaymentAdapter implements PaymentPort {
    public function charge(float $amount): array {
        return ['success' => true, 'amount' => $amount];
    }
}`,
          },
          c: {
            summary: {
              bn: 'C-তে function pointer port (`PaymentPort`) এর মাধ্যমে real বা fake adapter পাস করা হয়।',
              en: 'C passes a `PaymentPort` function-pointer struct into the checkout core.',
            },
            code: `typedef struct { int (*charge)(int amount); } PaymentPort;
int fake_charge(int amount) { return amount > 0 ? 1 : 0; }
int checkout_pay(const PaymentPort *port, int amount) {
    return port->charge(amount);
}`,
          },
        },
      },
      {
        id: 'monolith-micro',
        number: 6,
        title: { bn: 'Monolith vs Microservices', en: 'Monolith vs Microservices' },
        explanation: {
          bn: 'Monolith একটি application যা সাধারণত এক deployable unit হিসেবে build ও deploy হয় (module-গুলো একই codebase/runtime-এ থাকে)। Microservices-এ system ছোট independently deployable service-এ ভাগ হয় এবং API বা messaging দিয়ে communicate করে।',
          en: 'A monolith is built and deployed as a single application unit. A microservices system splits business capabilities into independently deployable services communicating via APIs or messaging.',
        },
        items: {
          bn: [
            'ছোট team বা early product-এর জন্য Modular Monolith অনেক সহজ ও কার্যকর।',
            'Independent scaling/deployment, clear boundaries এবং operational maturity থাকলে Microservices উপকারী।',
            'Microservices automatically better নয়: network failure, observability, distributed data consistency ও deployment জটিলতা বাড়ে।',
          ],
          en: [
            'For small teams or early products, a modular monolith is simpler and faster to evolve.',
            'Microservices help when you have independent scaling needs, clear boundaries, and operational maturity.',
            'Microservices are not automatically better: network failures, observability, distributed consistency, and deployment complexity increase.',
          ],
        },
        scenario: {
          bn: 'একটি নতুন e-commerce startup শুরুতে একটি Modular Monolith (Catalog, Cart, Orders, Payments module) দিয়ে চালু করা নিরাপদ; পরে traffic ও team অনেক বড় হলে প্রয়োজনীয় অংশ আলাদা service করা যায়।',
          en: 'Starting an e-commerce startup as a modular monolith lets teams ship reliably and extract separate services later only when scaling or team boundaries demand it.',
        },
        tradeoff: {
          bn: 'Trade-off: Monolith-এ deployment ও debugging সহজ কিন্তু scale/team boundary সীমিত হতে পারে; Microservices-এ autonomy বেশি কিন্তু operations খরচ বেশি।',
          en: 'Trade-off: Monoliths keep operations simple; Microservices buy deployment autonomy at significant operational cost.',
        },
      },
      {
        id: 'ddd',
        number: 7,
        title: { bn: 'Domain-Driven Design (DDD)', en: 'Domain-Driven Design (DDD)' },
        explanation: {
          bn: 'DDD হলো complex business domain বোঝা ও model করার approach। Developer ও domain expert shared language ব্যবহার করে business concepts, rules এবং boundaries পরিষ্কার করেন।',
          en: 'DDD is an approach to understanding and modeling complex business domains. Developers and domain experts share one language to clarify concepts, rules, and boundaries.',
        },
        items: {
          bn: [
            'Ubiquitous Language: team-এর shared business vocabulary।',
            'Entity: identity-সহ domain object।',
            'Value Object: identity নয়, value দিয়ে চেনা object।',
            'Aggregate: consistency boundary-সহ related object group (change সাধারণত aggregate root দিয়ে)।',
            'Bounded Context: নির্দিষ্ট domain model ও language-এর boundary।',
          ],
          en: [
            'Ubiquitous Language: shared business vocabulary across the whole team.',
            'Entity: domain object defined by a persistent identity.',
            'Value Object: object identified purely by its values, not an ID.',
            'Aggregate: group of related objects sharing a consistency boundary.',
            'Bounded Context: explicit boundary enclosing one domain model and language.',
          ],
        },
        scenario: {
          bn: 'Banking system-এ Account, Money, Transaction ও Ledger শুধু database table নয়; এগুলোর নিজস্ব business meaning ও rules আছে।',
          en: 'In a banking system, Account, Money, Transaction, and Ledger are not merely database tables; each carries strict domain meaning and invariants.',
        },
        tradeoff: {
          bn: 'সুবিধা: জটিল business rules-এ ভুল বোঝাবুঝি কমে। সীমাবদ্ধতা: simple CRUD project-এ full DDD অতিরিক্ত জটিল।',
          en: 'Benefit: aligns complex business rules closely with code. Trade-off: full tactical DDD is excessive for simple CRUD apps.',
        },
      },
    ],
    rulesHeading: {
      bn: '৮. Architecture বেছে নেওয়ার practical rules',
      en: '8. Practical Rules for Choosing an Architecture',
    },
    practicalRules: {
      bn: [
        'প্রথমে requirement ও domain বোঝো; আগে pattern বেছে নিয়ে problem খুঁজতে যেও না।',
        'ছোট application হলে simple modular structure দিয়ে শুরু করো।',
        'Business logic ও framework/database detail আলাদা রাখো।',
        'Variation বা testing-এর দরকার হলে abstraction ব্যবহার করো; অকারণে interface বানিও না।',
        'Team size, deployment, performance, security ও maintenance cost বিবেচনা করো।',
        'Decision-এর কারণ ও trade-off লিখে রাখো।',
      ],
      en: [
        'Understand requirements and the domain first; never pick a pattern before knowing the problem.',
        'Start small apps with a simple modular structure.',
        'Separate business logic from framework and database details.',
        'Introduce abstractions when variation or testing calls for them, not by habit.',
        'Weigh team size, deployment, performance, security, and maintenance costs.',
        'Record the reasoning and trade-offs behind each architecture decision.',
      ],
    },
  },
  partC: {
    heading: {
      bn: 'PART C — Top 18 Interview Questions',
      en: 'PART C — Top 18 Interview Questions',
    },
    intro: {
      bn: 'Interview-তে ভালো উত্তর মানে শুধু definition নয়। সংজ্ঞা বলো, ছোট example দাও, তারপর trade-off বা কখন ব্যবহার করবে তা বোঝাও।',
      en: 'A strong interview answer goes beyond a textbook definition: state the concept clearly, give a short example, and explain the trade-off or when to apply it.',
    },
    questions: [
      { id: 1, category: 'oop', q: 'What is coupling?', a: { bn: 'Module-গুলোর dependency-এর মাত্রা। Loose coupling-এ module contract দিয়ে communicate করে, internal detail জানে না।', en: 'The degree of dependency between modules. With loose coupling, modules talk through contracts without knowing internal details.' } },
      { id: 2, category: 'oop', q: 'What is cohesion?', a: { bn: 'একটি module-এর ভেতরের responsibility কতটা related। High cohesion হলে purpose পরিষ্কার।', en: 'How closely related the responsibilities inside one module are. High cohesion keeps a module’s purpose clear.' } },
      { id: 3, category: 'oop', q: 'Coupling vs Cohesion?', a: { bn: 'Coupling হলো module-গুলোর পারস্পরিক dependency; cohesion হলো একটি module-এর ভেতরের কাজগুলোর সম্পর্ক। লক্ষ্য low coupling, high cohesion।', en: 'Coupling is dependency between modules; cohesion is relatedness inside a module. Aim for low coupling and high cohesion.' } },
      { id: 4, category: 'oop', q: 'Composition vs Inheritance?', a: { bn: 'Is-a relationship হলে inheritance বিবেচনা করো; has-a বা replaceable component হলে composition প্রায়ই flexible।', en: 'Consider inheritance for genuine is-a relationships; prefer composition for has-a or replaceable components.' } },
      { id: 5, category: 'oop', q: 'What is Dependency Injection?', a: { bn: 'Dependency বাইরে থেকে object-এ provide করা, যাতে implementation বদলানো ও testing সহজ হয়।', en: 'Providing dependencies from outside an object so swapping implementations and unit testing stay easy.' } },
      { id: 6, category: 'oop', q: 'IoC vs DI?', a: { bn: 'IoC broader principle; DI dependency সরবরাহ করার technique।', en: 'IoC is the broader principle of handing over control; DI is a concrete technique for supplying dependencies.' } },
      { id: 7, category: 'oop', q: 'Why use interfaces?', a: { bn: 'Contract define করে implementation থেকে caller-কে আলাদা রাখতে এবং interchangeable implementation সম্ভব করতে।', en: 'To define contracts that decouple callers from concrete implementations and allow interchangeable swaps.' } },
      { id: 8, category: 'arch', q: 'What is Layered Architecture?', a: { bn: 'Application-কে presentation, service/application, domain ও data access-এর মতো responsibility layer-এ ভাগ করা।', en: 'Dividing an application into responsibility layers such as presentation, service/application, domain, and data access.' } },
      { id: 9, category: 'arch', q: 'Explain MVC.', a: { bn: 'Model data/domain behavior সামলায়, View presentation দেখায়, Controller input নেয় ও flow coordinate করে।', en: 'Model handles data/domain behavior, View renders presentation, and Controller receives input and coordinates flow.' } },
      { id: 10, category: 'arch', q: 'What is Clean Architecture?', a: { bn: 'Business rules-কে framework ও infrastructure detail থেকে স্বাধীন রাখার approach।', en: 'An approach keeping business rules independent of frameworks, databases, and infrastructure details.' } },
      { id: 11, category: 'arch', q: 'What is Hexagonal Architecture?', a: { bn: 'Ports ও adapters দিয়ে application core-কে external system থেকে আলাদা রাখে।', en: 'Isolates the application core from external systems through ports (contracts) and adapters (integrations).' } },
      { id: 12, category: 'arch', q: 'Clean vs Hexagonal Architecture?', a: { bn: 'দুটিই core-কে external details থেকে আলাদা করে; Clean Architecture layer/use-case framing দেয়, Hexagonal ports/adapters framing ব্যবহার করে।', en: 'Both isolate core logic from external details; Clean frames it via concentric layers/use cases, Hexagonal via ports and adapters.' } },
      { id: 13, category: 'arch', q: 'Monolith vs Microservices?', a: { bn: 'Monolith এক deployable application unit; microservices independently deployable business services। Microservices operational complexity বাড়ায়।', en: 'A monolith deploys as one unit; microservices deploy as independent business services at higher operational complexity.' } },
      { id: 14, category: 'arch', q: 'What is DDD?', a: { bn: 'Complex business domain model করা, shared language ও bounded context ব্যবহার করার approach।', en: 'An approach for modeling complex business domains using a ubiquitous language and bounded contexts.' } },
      { id: 15, category: 'arch', q: 'What is an Aggregate?', a: { bn: 'DDD-তে consistency boundary-সহ related domain objects-এর group; change সাধারণত aggregate root দিয়ে করা হয়।', en: 'A group of related domain objects sharing a consistency boundary in DDD, usually mutated through the aggregate root.' } },
      { id: 16, category: 'arch', q: 'What makes architecture maintainable?', a: { bn: 'Clear boundaries, cohesive modules, controlled dependencies, testability, observability ও simplicity।', en: 'Clear boundaries, cohesive modules, controlled dependencies, testability, observability, and simplicity.' } },
      { id: 17, category: 'arch', q: 'Is Clean Architecture necessary for every app?', a: { bn: 'না। ছোট app-এ মূল ধারণা সহজভাবে প্রয়োগ করাই যথেষ্ট; অতিরিক্ত layer overengineering হতে পারে।', en: 'No. Applying its core ideas simply is enough for small apps; extra layers can become overengineering.' } },
      { id: 18, category: 'arch', q: 'Why are microservices not always best?', a: { bn: 'Network, deployment, monitoring, data consistency ও operations জটিল হয়; modular monolith অনেক সময় উপযুক্ত।', en: 'Network, deployment, monitoring, data consistency, and operations add complexity; a modular monolith is often a better fit.' } },
    ],
  },
  partD: {
    heading: {
      bn: 'PART D — Practical Learning Roadmap (4 Weeks)',
      en: 'PART D — Practical Learning Roadmap (4 Weeks)',
    },
    intro: {
      bn: 'প্রতিদিন ৬০–৯০ মিনিট দিলে এই roadmap অনুসরণ করা যায়। সময় কম হলে প্রতিটি সপ্তাহ বেশি দিনে শেষ করো। লক্ষ্য topic tick করা নয়, নিজের হাতে design ও code করা।',
      en: 'With 60–90 minutes per day, this roadmap fits in four weeks—take longer if needed. The goal is designing and coding with your own hands, not ticking boxes.',
    },
    weeks: [
      {
        id: 'w1',
        title: { bn: 'Week 1 — Advanced OOP', en: 'Week 1 — Advanced OOP' },
        learn: { bn: 'Coupling, cohesion, composition, DI, IoC, immutability।', en: 'Coupling, cohesion, composition, DI, IoC, immutability.' },
        task: { bn: 'NotificationService বানাও। Email, SMS ও Fake notifier আলাদা implementation হিসেবে inject করো।', en: 'Build NotificationService and inject Email, SMS, and Fake notifier implementations.' },
        check: { bn: 'Service কি concrete class-এর ওপর নির্ভর করছে? আলাদা test করা যাচ্ছে?', en: 'Does the service depend on concrete classes? Can it be tested in isolation?' },
      },
      {
        id: 'w2',
        title: { bn: 'Week 2 — Layered Design & MVC', en: 'Week 2 — Layered Design & MVC' },
        learn: { bn: 'Controller, service, domain logic ও repository-এর দায়িত্ব বোঝো।', en: 'Responsibilities of controller, service, domain logic, and repository.' },
        task: { bn: 'Task Manager API বানাও: TaskController, TaskService, TaskRepository ও Task domain model।', en: 'Build a Task Manager API with TaskController, TaskService, TaskRepository, and Task model.' },
        check: { bn: 'Controller-এ business rule জমছে কি না? Repository কি HTTP detail জানে?', en: 'Are business rules creeping into the controller? Does the repository know HTTP details?' },
      },
      {
        id: 'w3',
        title: { bn: 'Week 3 — Clean & Hexagonal', en: 'Week 3 — Clean & Hexagonal' },
        learn: { bn: 'Dependency direction, ports/adapters, use case ও domain boundary বোঝো।', en: 'Dependency direction, ports/adapters, use cases, and domain boundaries.' },
        task: { bn: 'Checkout use case বানাও। PaymentGateway ও OrderRepository-এর fake adapter দিয়ে test চালাও।', en: 'Build a Checkout use case tested with fake PaymentGateway and OrderRepository adapters.' },
        check: { bn: 'Database/provider বদলালে use case code বদলাতে হচ্ছে কি?', en: 'Does switching the database or provider force edits to the use case?' },
      },
      {
        id: 'w4',
        title: { bn: 'Week 4 — Architecture Case Study', en: 'Week 4 — Architecture Case Study' },
        learn: { bn: 'Monolith vs microservices, DDD basics, trade-off ও documentation।', en: 'Monolith vs microservices, DDD basics, trade-offs, and documentation.' },
        task: { bn: 'E-commerce system-এর component diagram, request flow, data ownership এবং architecture decision record তৈরি করো।', en: 'Create a component diagram, request flow, data ownership map, and ADR for an e-commerce system.' },
        check: { bn: 'কেন এই architecture বেছে নিয়েছ, কী trade-off আছে, কীভাবে evolve করবে?', en: 'Why did you choose this architecture, what are the trade-offs, and how will it evolve?' },
      },
    ],
    methodHeading: {
      bn: 'কীভাবে শিখবে — Recommended Method',
      en: 'How to Learn — Recommended Method',
    },
    methodSteps: {
      bn: [
        'Problem-first: কোন pain point বা change এই design solve করছে তা বোঝো।',
        'নিজের ভাষায় concept ব্যাখ্যা করো—একজন beginner-কে ২ মিনিটে বোঝাতে পারছ কি না দেখো।',
        'ছোট working code লেখো; তারপর refactor করো।',
        'Before/After compare করো: responsibility, coupling, testing ও changeability কীভাবে বদলেছে?',
        'Unit test লিখে dependency fake করে দেখো।',
        'Diagram আঁকো: request flow এবং dependency direction দেখাও।',
        'নিজের project-এ প্রয়োগ করো, কিন্তু প্রয়োজন ছাড়া pattern/layer যোগ করো না।',
        'একটি note লেখো: problem, chosen design, alternative, trade-off ও lesson learned।',
      ],
      en: [
        'Problem-first: understand the pain point or change this design addresses.',
        'Explain the concept in your own words as if teaching a beginner in two minutes.',
        'Write small working code first, then refactor it.',
        'Compare Before vs After across responsibility, coupling, testing, and changeability.',
        'Write unit tests with faked dependencies.',
        'Sketch diagrams showing request flow and dependency direction.',
        'Apply to your own project without adding unnecessary layers or patterns.',
        'Record a short ADR note: problem, chosen design, alternative, trade-off, and lesson learned.',
      ],
    },
  },
  capstone: {
    heading: {
      bn: 'Final Practical Project — Mini E-commerce Backend',
      en: 'Final Practical Project — Mini E-commerce Backend',
    },
    intro: {
      bn: 'সব শেখা এক জায়গায় প্রয়োগ করতে ছোট e-commerce backend design করো। শুরুতে modular monolith যথেষ্ট।',
      en: 'Apply everything together by designing a small e-commerce backend. Starting with a modular monolith is completely sufficient.',
    },
    items: {
      bn: [
        'Catalog: product browse ও details।',
        'Cart: items, quantity ও total calculation।',
        'Checkout use case: order validate ও create।',
        'Payment port: provider-এর contract।',
        'Payment adapter: fake payment implementation।',
        'Order repository: persistence contract ও implementation।',
        'Notification adapter: order confirmation।',
        'Tests: cart calculation, checkout success/failure, invalid quantity, payment failure।',
      ],
      en: [
        'Catalog: product browsing and details.',
        'Cart: items, quantities, and total calculation.',
        'Checkout use case: order validation and creation.',
        'Payment port: provider-independent contract.',
        'Payment adapter: fake payment implementation.',
        'Order repository: persistence contract and implementation.',
        'Notification adapter: order confirmation.',
        'Tests: cart calculation, checkout success/failure, invalid quantity, payment failure.',
      ],
    },
    deliverables: {
      bn: 'Deliverables: architecture diagram, module structure, 5–10 unit tests, 2–3 integration tests এবং architecture decision/trade-off ব্যাখ্যা করা README।',
      en: 'Deliverables: architecture diagram, module structure, 5–10 unit tests, 2–3 integration tests, and a README explaining architecture decisions and trade-offs.',
    },
  },
  mistakesAndPractices: {
    mistakesHeading: { bn: 'Common Mistakes', en: 'Common Mistakes' },
    practicesHeading: { bn: 'Best Practices', en: 'Best Practices' },
    mistakes: {
      bn: [
        'ছোট CRUD app-এ অতিরিক্ত layer বা Clean Architecture চাপিয়ে overengineering করা।',
        'Zero coupling-এর পেছনে ছুটে অকারণে অসংখ্য pass-through class বানানো।',
        'শুরুতেই operational maturity ছাড়া Microservices বেছে নেওয়া।',
        'Controller বা Service-এর ভেতরে সরাসরি SQL query বা external SDK hardcode করা।',
      ],
      en: [
        'Overengineering small CRUD apps with unnecessary Clean Architecture layers.',
        'Chasing zero coupling with hollow pass-through classes.',
        'Adopting microservices before the team has clear boundaries and operational maturity.',
        'Hardcoding SQL queries or external SDK calls inside controllers and services.',
      ],
    },
    practices: {
      bn: [
        'Controlled dependency ও High Cohesion বজায় রাখো।',
        'শুরুতে Modular Monolith রাখো; প্রমাণিত প্রয়োজন হলেই service আলাদা করো।',
        'Variation বা testing-এর দরকার হলে interface/port ব্যবহার করো।',
        'প্রতিটি বড় সিদ্ধান্তের কারণ ও trade-off ADR note হিসেবে লিখে রাখো।',
      ],
      en: [
        'Aim for controlled dependencies and high cohesion inside focused modules.',
        'Start with a modular monolith and split services only when scaling demands it.',
        'Introduce interfaces or ports where variation or test isolation matters.',
        'Document important decisions and trade-offs concisely.',
      ],
    },
  },
  conclusion: {
    heading: {
      bn: 'Conclusion — শেষ কথা',
      en: 'Conclusion',
    },
    paragraphs: {
      bn: [
        'Advanced OOP ও Software Architecture শেখার উদ্দেশ্য বেশি class, interface বা folder তৈরি করা নয়। উদ্দেশ্য হলো responsibility পরিষ্কার রাখা, dependency নিয়ন্ত্রণ করা, change সহজ করা এবং system-কে test ও maintain করার মতো করে design করা।',
        'একজন ভালো Software Engineer শুধু “কোড চলছে কি না” দেখেন না। তিনি ভাবেন: code বুঝতে সহজ কি না, নতুন requirement এলে পরিবর্তন নিরাপদ কি না, failure হলে কোথায় খুঁজতে হবে এবং team-এর অন্য developer সহজে কাজ করতে পারবে কি না।',
        'AI code generate করতে সাহায্য করে। কিন্তু কোন architecture উপযুক্ত, কোন abstraction দরকার, কোথায় complexity অপ্রয়োজনীয় এবং generated code requirement ও security ঠিক রাখছে কি না—এসব বিচার করতে engineering fundamentals দরকার।',
      ],
      en: [
        'The goal of Advanced OOP and Software Architecture is not to create more classes, interfaces, or folders. It is to clarify responsibilities, control dependencies, support safe change, and build systems that can be tested and maintained.',
        'A strong software engineer looks beyond whether code works right now. They ask if it is clear to read, safe to modify when requirements shift, traceable during failures, and approachable for teammates.',
        'AI can generate code quickly, yet engineering fundamentals remain essential to judge architecture, abstractions, unnecessary complexity, requirements, and security.',
      ],
    },
    quote: {
      bn: 'Good software is not just code that works today; it is software people can understand, change, test, and trust tomorrow.',
      en: 'Good software is not just code that works today; it is software people can understand, change, test, and trust tomorrow.',
    },
  },
  glossary: {
    heading: {
      bn: 'Glossary — গুরুত্বপূর্ণ শব্দ',
      en: 'Glossary — Key Terms',
    },
    terms: [
      { term: 'Coupling', def: { bn: 'এক module অন্য module-এর ওপর কতটা নির্ভর করে।', en: 'How strongly one module depends on another.' } },
      { term: 'Cohesion', def: { bn: 'এক module-এর ভেতরের কাজগুলো কতটা সম্পর্কিত।', en: 'How closely related the tasks inside a module are.' } },
      { term: 'Composition', def: { bn: 'ছোট object একত্র করে বড় behavior তৈরি।', en: 'Combining smaller objects to build larger behavior.' } },
      { term: 'Dependency Injection', def: { bn: 'প্রয়োজনীয় dependency বাইরে থেকে provide করা।', en: 'Supplying required dependencies from outside an object.' } },
      { term: 'IoC', def: { bn: 'কিছু control framework বা external container-এর হাতে দেওয়া।', en: 'Handing parts of flow or object control to a framework or container.' } },
      { term: 'Layer', def: { bn: 'নির্দিষ্ট responsibility-সহ application-এর logical অংশ।', en: 'A logical slice of an application with a focused responsibility.' } },
      { term: 'Port', def: { bn: 'Core application-এর প্রয়োজনীয় contract।', en: 'A required input or output contract defined by the core.' } },
      { term: 'Adapter', def: { bn: 'এক contract বা external system-এর সঙ্গে যোগাযোগের implementation।', en: 'A concrete integration connecting a port to an external system.' } },
      { term: 'Bounded Context', def: { bn: 'DDD-তে নির্দিষ্ট domain model ও language-এর boundary।', en: 'The explicit boundary of a domain model and language in DDD.' } },
      { term: 'Trade-off', def: { bn: 'একটি সুবিধার বিনিময়ে অন্য cost বা limitation মেনে নেওয়া।', en: 'Accepting a cost or limitation in exchange for a benefit.' } },
    ],
  },
  topics: [],
};
