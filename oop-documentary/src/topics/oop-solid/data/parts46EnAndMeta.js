export const PARTS_46_META_EN = {
  'part-04': {
    titleBn: 'PART 04 — OOP-এর চারটি স্তম্ভ (The Four Pillars of OOP)',
    titleEn: 'PART 04 — The Four Pillars of OOP',
    subtitleBn: 'Detailed Bilingual Learning Document | বাংলা + Simple English | JavaScript, C, PHP',
    subtitleEn: 'Encapsulation, Abstraction, Inheritance & Polymorphism | JavaScript, C, PHP',
    accent: 'blue',
    goalEn:
      'Goal of this chapter: Not to memorize the names of the four pillars, but to understand which problem each pillar solves, how it works, where it is used, and where it is commonly misunderstood.',
    introHeadingEn: 'One Important Idea First',
    overviewHeadingEn: 'The Four Pillars at a Glance',
    overviewItemsEn: [
      'Encapsulation: keep an object’s data and the rules governing it together to protect valid state.',
      'Abstraction: expose the operations callers need while hiding unnecessary implementation details.',
      'Inheritance: let one class receive characteristics and behavior from another class to express specialization.',
      'Polymorphism: run different object-specific implementations through the same interface or operation.',
    ],
    overviewClosingEn:
      'Keep one thing in mind: the four pillars are not substitutes for each other. Encapsulation protects data and rules; Abstraction hides complexity behind a clear interface; Inheritance expresses relationships and specialization; Polymorphism lets different implementations share a single contract.',
    comparisonHeadingEn: 'Comparing the Four Pillars Side by Side',
    comparisonItemsEn: [
      'Encapsulation: how do we keep data and rules safe inside an object?',
      'Abstraction: what do we show to outside code, and which details do we hide?',
      'Inheritance: which class is a specialized kind of another class?',
      'Polymorphism: how does the same operation behave differently across objects?',
    ],
    confusionsHeadingEn: 'Clearing Up Common Confusions',
    confusionItemsEn: [
      'Encapsulation != Abstraction: Encapsulation focuses on state and access control; Abstraction focuses on complexity and the exposed interface.',
      'Inheritance != Polymorphism: Inheritance is a class relationship; Polymorphism is varying behavior through a shared contract. Polymorphism can work without inheritance via interfaces or duck typing.',
      'Not all OOP languages are identical: JavaScript and PHP offer class-based syntax; C lacks built-in classes/inheritance, though structs, modules, and function pointers can express similar ideas.',
      'Not everything needs a class: simple calculations and transformations are often clearer as plain functions.',
    ],
    selfCheckHeadingEn: 'Self-check',
    selfCheckQuestionsEn: [
      'Keeping Wallet balance private and exposing deposit() and withdraw() methods illustrates which pillar?',
      'Providing a simple ATM withdraw interface while hiding internal bank processing illustrates which pillar?',
      'Dog extends Animal illustrates which pillar?',
      'Calling send() the same way on Email and SMS objects to trigger different actions illustrates which pillar?',
    ],
    answerKeyEn: '1. Encapsulation  2. Abstraction  3. Inheritance  4. Polymorphism',
  },
  'part-06': {
    titleBn: 'PART 06 — SOLID Principles',
    titleEn: 'PART 06 — SOLID Principles',
    subtitleBn: 'Detailed Bilingual Learning Document | One Shopping Cart Story | JavaScript, C, PHP',
    subtitleEn: 'Five Design Guidelines via One Shopping Cart Story | JavaScript, C, PHP',
    accent: 'emerald',
    goalEn:
      'In this chapter, one consistent e-commerce shopping cart scenario runs through every principle. Cart, Order, Discount, Invoice, Notification, and Storage appear throughout so separate stories do not cause confusion.',
    introHeadingEn: 'What is SOLID?',
    overviewHeadingEn: 'The Five Principles at a Glance',
    overviewItemsEn: [
      'S — Single Responsibility Principle (SRP): a module or class should have one main reason to change.',
      'O — Open/Closed Principle (OCP): open for extension, closed for modification.',
      'L — Liskov Substitution Principle (LSP): subtypes must preserve expected behavior wherever their base type is used.',
      'I — Interface Segregation Principle (ISP): do not force clients to depend on methods they do not need.',
      'D — Dependency Inversion Principle (DIP): high-level policy should depend on abstractions rather than directly on low-level details.',
    ],
    overviewClosingEn:
      'The shopping-cart mapping stays consistent throughout: cart/product, invoice/printing, discount strategies, notification capabilities, and database repository.',
    comparisonHeadingEn: 'All Five Principles in One Shopping-Cart System',
    comparisonItemsEn: [
      'SRP: keep cart calculation, invoice formatting, printing, email, and persistence as separate responsibilities.',
      'OCP: add a new discount strategy instead of repeatedly editing the stable checkout flow.',
      'LSP: ensure every discount implementation honors the same valid behavior contract.',
      'ISP: separate invoice generation, printing, emailing, and saving capabilities according to client needs.',
      'DIP: make CheckoutService depend on the CartRepository abstraction rather than a concrete MySQL class.',
    ],
    confusionsHeadingEn: 'Most Common Confusions — Clear Answers',
    confusionItemsEn: [
      'SRP does not mean one class, one method; it means one cohesive responsibility or one main reason to change.',
      'OCP does not mean existing code can never be modified; it means reducing repeated edits to stable behavior by enabling extension.',
      'LSP does not mean merely inheriting from a parent; the subtype must preserve the parent’s behavioral contract.',
      'ISP does not mean more interfaces is always better; it means focused interfaces matched to client needs.',
      'DIP is not a synonym for Dependency Injection; it is the principle of pointing dependencies toward abstractions.',
      'DIP and OCP support each other, yet they differ: OCP is about extension; DIP is about dependency direction.',
      'Dependency Inversion Principle and Inversion of Control (IoC) are related but distinct: IoC is a broader design concept, and DI is one common technique.',
    ],
    selfCheckHeadingEn: 'Practice / Self-check',
    selfCheckQuestionsEn: [
      'If a Cart class calculates totals, generates PDFs, and sends emails, which principle raises a concern?',
      'If adding a new discount forces you to edit a large switch statement in checkout, which principle can improve the design?',
      'If a child discount class returns a negative price, which principle might be violated?',
      'If a class that only needs generate() is forced to implement print() and email(), which principle raises a concern?',
      'If CheckoutService creates its own MySQL connection directly, which principle points to a weak design?',
    ],
    answerKeyEn: '1. SRP  2. OCP  3. LSP  4. ISP  5. DIP',
  },
};

export const TOPICS_46_META = {
  // ---------------- PART 04 ----------------
  'p4-t1': {
    titleEn: 'Encapsulation — Keeping Data and Rules Safe Together',
    commonMistakeEn:
      'Private does not mean nothing in the entire system can ever access the data; access rules depend on the language and module. Creating getters and setters for every property is not the goal of encapsulation either. Making fields private alone does not produce good encapsulation; meaningful methods and validation are required.',
    practicalUseCase: {
      bn: 'E-commerce wallet বা bank account balance, order status transition (`pending -> paid -> shipped`), inventory stock count (`stock >= 0`) এবং user role permission guard-এ encapsulation ব্যবহার করলে invalid state তৈরি হওয়া আটকানো যায়।',
      en: 'Used for e-commerce wallet and bank balances, valid order status transitions (`pending -> paid -> shipped`), inventory stock bounds (`stock >= 0`), and user permission checks so invalid states cannot slip in.',
    },
    cSummary: {
      bn: 'C-তে class বা `private` keyword নেই; তাই `struct` রেখে pointer-এর মাধ্যমে `deposit()` ও `get_balance()` function দিয়ে rules enforce করা হয়। Real module-এ `.h` file-এ opaque struct রেখে field আড়াল করা হয়।',
      en: 'C has no classes or `private` keyword, so rules are enforced via functions (`deposit()`, `get_balance()`) taking a struct pointer. In real C modules, exposing an opaque struct in the `.h` file hides internal fields.',
    },
    phpSummary: {
      bn: 'PHP-তে `private int $balance` direct mutation আটকায় এবং typed public method (`deposit(int $amount): void`) এর মাধ্যমেই শুধু valid state পরিবর্তন অনুমোদন করে।',
      en: 'In PHP, `private int $balance` blocks direct external mutation and lets only typed public methods like `deposit(int $amount): void` update state under valid rules.',
    },
  },
  'p4-t2': {
    titleEn: 'Abstraction — Show What Must Be Done, Not Always How It Happens',
    commonMistakeEn:
      'Abstraction does not mean only abstract classes or interfaces. APIs, functions, modules, and service boundaries can all provide abstraction. Encapsulation protects data and state; abstraction controls what is shown to the caller. The two are related, yet distinct.',
    practicalUseCase: {
      bn: 'Payment gateway wrapper (`PaymentService.pay()`), email/SMS sender, file storage adapter (local disk vs S3) এবং database query repository-তে abstraction রাখলে provider বদলালেও caller code স্থির থাকে।',
      en: 'Useful for payment gateway wrappers (`PaymentService.pay()`), notification senders, file storage adapters (local disk vs S3), and database repositories so swapping providers leaves caller code untouched.',
    },
    cSummary: {
      bn: 'C-তে public function header-এ সহজ operation (`pay(int amount)`) প্রকাশ করে ভেতরের validation, provider call ও receipt logic `.c` implementation file-এ লুকিয়ে রাখা হয়।',
      en: 'In C, exposing a clean public function (`pay(int amount)`) in the header keeps validation, provider calls, and receipt handling hidden inside the `.c` implementation.',
    },
    phpSummary: {
      bn: 'PHP-তে `interface PaymentMethod` স্পষ্ট contract প্রকাশ করে; `CardPayment` বা অন্য implementation-এর ভেতরের provider-specific ধাপ caller থেকে আলাদা থাকে।',
      en: 'In PHP, `interface PaymentMethod` defines the clean contract while `CardPayment` keeps provider-specific steps tucked behind `pay()`.',
    },
  },
  'p4-t3': {
    titleEn: 'Inheritance — Specializing a Child with Parent Characteristics',
    commonMistakeEn:
      'Using inheritance solely for code reuse is a mistake. Sharing a bit of common code does not create an "is-a" relationship. Deep inheritance chains make changes hard. In many cases, composition over inheritance is better. C has no built-in class inheritance; struct composition and functions can model a similar design, though that is not language-level inheritance.',
    practicalUseCase: {
      bn: 'Framework base classes (যেমন custom exception hierarchy: `DomainError -> ValidationError`, অথবা UI base widget), যেখানে সত্যিকারের "is-a" সম্পর্ক আছে এবং hierarchy ২-৩ স্তরের মধ্যে ছোট থাকে।',
      en: 'Appropriate for shallow, genuine "is-a" hierarchies such as custom exception trees (`DomainError -> ValidationError`) or specialized framework base classes kept to two or three levels.',
    },
    cSummary: {
      bn: 'C-তে built-in class inheritance নেই। তাই `Dog` struct-এর প্রথম field হিসেবে `Animal base;` রেখে struct composition ও function দিয়ে একই ধরনের design মডেল করা হয়।',
      en: 'C has no built-in class inheritance. Embedding `Animal base;` inside `Dog` models a shared base layout through struct composition rather than language-level inheritance.',
    },
    phpSummary: {
      bn: 'PHP-তে `class Dog extends Animal` সরাসরি parent-এর `public`/`protected` method ও property উত্তরাধিকার সূত্রে পায় এবং নিজের specialized `bark()` method যোগ করতে পারে।',
      en: 'In PHP, `class Dog extends Animal` inherits `public` and `protected` members directly and adds specialized behavior like `bark()`.',
    },
  },
  'p4-t4': {
    titleEn: 'Polymorphism — Same Call, Different Behavior',
    commonMistakeEn:
      'Polymorphism is not only method overloading. Runtime polymorphism typically appears through overriding or interface dispatch. C lacks built-in class polymorphism like C++ or Java, so function pointers dispatch behavior instead. In JavaScript, objects sharing the same method shape can be used polymorphically through duck typing.',
    practicalUseCase: {
      bn: 'Notification channels (`Email`, `SMS`, `Push`), payment methods (`Card`, `bKash`, `Cash`), report exporters (`PDF`, `CSV`, `Excel`) এবং plugin systems—যেখানে বড় `if/else` বা `switch` এড়ানো যায়।',
      en: 'Fits notification channels (`Email`, `SMS`, `Push`), payment methods (`Card`, `bKash`, `Cash`), report exporters (`PDF`, `CSV`, `Excel`), and plugin systems to avoid sprawling `if/else` or `switch` blocks.',
    },
    cSummary: {
      bn: 'C-তে `struct Notifier`-এর ভেতর `void (*send)(Notifier *, const char *)` function pointer রেখে runtime-এ ভিন্ন `email_send` ও `sms_send` implementation dispatch করা হয়।',
      en: 'In C, storing a function pointer (`void (*send)(Notifier *, const char *)`) inside `struct Notifier` lets `notify()` dispatch to `email_send` or `sms_send` at runtime.',
    },
    phpSummary: {
      bn: 'PHP-তে `notifyUser(Notifier $notifier)` type hint ব্যবহার করে interface contract মেনে `EmailNotifier` বা `SmsNotifier` উভয়কেই নিরাপদে চালানো যায়।',
      en: 'In PHP, typing `notifyUser(Notifier $notifier)` accepts any implementation obeying the `Notifier` contract, keeping the caller independent of concrete classes.',
    },
  },

  // ---------------- PART 06 ----------------
  'p6-t1': {
    titleEn: 'S — Single Responsibility Principle (SRP)',
    commonMistakeEn:
      '"One class = one method" is not SRP. Splitting every tiny line into its own class is also counterproductive. Divide responsibilities by cohesion and distinct reasons to change.',
    practicalUseCase: {
      bn: 'Laravel বা Express app-এ Controller শুধু request/response সামলায়, `Cart` বা Service business calculation করে, `InvoiceFormatter` presentation তৈরি করে এবং Repository database persistence সামলায়।',
      en: 'In Laravel or Express apps, Controllers handle HTTP, `Cart`/Services compute business rules, `InvoiceFormatter` shapes output, and Repositories handle database persistence.',
    },
    cSummary: {
      bn: 'C-তে `cart_add()` শুধু `Cart` struct-এর হিসাব বদলায়; invoice formatting ও file/DB saving আলাদা `.c` module ও function-এ রাখা হয়।',
      en: 'In C, `cart_add()` updates only the `Cart` struct state; invoice formatting and storage belong in separate `.c` modules and functions.',
    },
    phpSummary: {
      bn: 'PHP-তে `Cart` class items ও total রাখে এবং `InvoiceFormatter` শুধু string formatting করে—ফলে invoice layout বদলালে Cart logic অক্ষত থাকে।',
      en: 'In PHP, `Cart` owns items and totals while `InvoiceFormatter` handles string output, so invoice format changes never touch cart math.',
    },
  },
  'p6-t2': {
    titleEn: 'O — Open/Closed Principle (OCP)',
    commonMistakeEn:
      'OCP does not mean existing code can never be edited. Bug fixes and requirement changes naturally involve modification. The goal is to design variation points ahead of time to reduce repeated edits to stable code.',
    practicalUseCase: {
      bn: 'E-commerce discount coupon rules (fixed, percentage, seasonal, VIP), shipping fee calculators, tax rules এবং payment provider integrations যেখানে নতুন rule মানেই নতুন strategy class।',
      en: 'Ideal for e-commerce discount coupons (fixed, percentage, seasonal, VIP), shipping fee calculators, tax rules, and payment integrations where each new rule plugs in as a strategy.',
    },
    cSummary: {
      bn: 'C-তে `typedef int (*DiscountFn)(int);` function-pointer strategy ব্যবহার করলে `checkout()` না বদলেই নতুন discount function পাঠানো যায়।',
      en: 'In C, passing a `DiscountFn` function pointer lets `checkout()` accept new discount functions without modifying its own logic.',
    },
    phpSummary: {
      bn: 'PHP-তে `interface Discount` নতুন campaign (`TenPercentDiscount`, `FestivalDiscount`) যোগ করতে দেয় existing `checkout()` function এডিট না করেই।',
      en: 'In PHP, `interface Discount` lets you add campaigns like `TenPercentDiscount` or `FestivalDiscount` without editing the existing `checkout()` function.',
    },
  },
  'p6-t3': {
    titleEn: 'L — Liskov Substitution Principle (LSP)',
    commonMistakeEn:
      'LSP is not only about matching method signatures. Tightening preconditions, weakening postconditions, or changing expected exceptions and side effects can also break the contract.',
    practicalUseCase: {
      bn: 'Payment gateway, repository implementation বা discount strategy swap করার সময় নিশ্চিত করা যে কোনো subtype unexpected `null`, negative total বা অপ্রত্যাশিত exception দিয়ে caller-কে না ভাঙবে।',
      en: 'Critical when swapping payment gateways, repository implementations, or discount strategies so no subtype surprises callers with unexpected `null`, negative totals, or unhandled exceptions.',
    },
    cSummary: {
      bn: 'C-তে একই `DiscountFn` signature রাখা যথেষ্ট নয়; প্রতিটি implementation (`no_discount`, `ten_percent`) একই contract মেনে `0` থেকে `total`-এর মধ্যে মান ফেরত দেয়।',
      en: 'In C, matching `DiscountFn` signature is not enough; every implementation (`no_discount`, `ten_percent`) honors the contract by returning a non-negative value within `0..total`.',
    },
    phpSummary: {
      bn: 'PHP-তে `finalPrice(float $total, Discount $discount)` যেকোনো valid `Discount` implementation-এ নির্ভরযোগ্য ফল আশা করে—guard check দিয়ে contract পরিষ্কার রাখা হয়।',
      en: 'In PHP, `finalPrice(float $total, Discount $discount)` relies on every `Discount` honoring the exact same contract, reinforced by explicit argument checks.',
    },
  },
  'p6-t4': {
    titleEn: 'I — Interface Segregation Principle (ISP)',
    commonMistakeEn:
      'ISP does not mean creating a separate interface for every single method. Cohesive capabilities used together can stay in one interface. The goal is avoiding irrelevant methods forced onto clients.',
    practicalUseCase: {
      bn: 'Role-based service contracts (`Readable`, `Writable`, `Exportable`), invoice pipeline (`InvoiceGenerator`, `InvoicePrinter`, `InvoiceMailer`) এবং multi-capability workers যেখানে client কেবল দরকারি contract নেয়।',
      en: 'Fits role-based contracts (`Readable`, `Writable`, `Exportable`), invoice pipelines (`InvoiceGenerator`, `InvoicePrinter`, `InvoiceMailer`), and workers that only need a subset of capabilities.',
    },
    cSummary: {
      bn: 'C-তে একটি বিশাল callback struct না বানিয়ে `InvoiceGenerator`, `InvoicePrinter`, ও `InvoiceMailer` আলাদা struct-এ ভাগ করলে caller শুধু দরকারি capability নেয়।',
      en: 'In C, splitting callbacks into focused structs (`InvoiceGenerator`, `InvoicePrinter`, `InvoiceMailer`) avoids forcing callers to wire unused function pointers.',
    },
    phpSummary: {
      bn: 'PHP-তে একাধিক ছোট interface তৈরি করলে কোনো class-কে অপ্রয়োজনীয় method ফাঁকা রেখে বা `throw new Exception("Not supported")` দিয়ে implement করতে হয় না।',
      en: 'In PHP, smaller interfaces prevent classes from writing empty methods or throwing "Not supported" exceptions for operations they never need.',
    },
  },
  'p6-t5': {
    titleEn: 'D — Dependency Inversion Principle (DIP)',
    commonMistakeEn:
      'DIP and Dependency Injection are not the same thing. DIP is a design principle; Dependency Injection is a technique for supplying dependencies from outside that helps apply DIP. Creating an interface alone does not guarantee DIP—the dependency direction between high-level policy and low-level detail must also be right.',
    practicalUseCase: {
      bn: 'Unit testing-এ real MySQL/Redis/Stripe-এর বদলে fake/in-memory repository inject করা, এবং database বা queue driver পরিবর্তন করার সময় core business logic অক্ষত রাখা।',
      en: 'Allows injecting fake or in-memory repositories in unit tests instead of real MySQL/Redis/Stripe, and switching storage or queue drivers without rewriting core business rules.',
    },
    cSummary: {
      bn: 'C-তে `checkout()` নিজে storage logic hardcode না করে `SaveCartFn` function pointer parameter নেয়; test ও production-এ ভিন্ন save function inject করা যায়।',
      en: 'In C, `checkout()` accepts a `SaveCartFn` function pointer instead of hardcoding storage, allowing test and production code to supply different save functions.',
    },
    phpSummary: {
      bn: 'PHP-তে `CheckoutService` constructor-এ concrete `MySqlCartRepository`-এর বদলে `CartRepository` interface নেয়—Laravel Service Container ঠিক এই pattern-েই binding করে।',
      en: 'In PHP, `CheckoutService` takes the `CartRepository` interface in its constructor rather than `MySqlCartRepository`—the exact pattern used by Laravel’s Service Container.',
    },
  },
};
