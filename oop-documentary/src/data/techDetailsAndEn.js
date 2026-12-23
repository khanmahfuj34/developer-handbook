export const PART_META_EN = {
  'part-01': {
    titleBn: 'PART 01 — OOP বোঝা (Understanding OOP)',
    titleEn: 'PART 01 — Understanding OOP',
    subtitleBn: 'Bilingual Documentary Learning Material | বাংলা + English',
    subtitleEn: 'Foundations of Object-Oriented Thinking | Bilingual Documentary',
    accent: 'blue',
    goalEn:
      'Goal of this Part: Not to memorize definitions of OOP, but to understand why this programming approach emerged, what problems it solves, and how it helps a Software Engineer in practice.',
    learningOutcomesEn: [
      'Explain OOP as a programming paradigm rather than a programming language.',
      'Understand why OOP became popular and what kinds of complexity it helps manage.',
      'Recognize the difference between Procedural and Object-Oriented approaches.',
      'Understand how OOP relates to maintainability, reusability, extensibility, and collaboration.',
      'Know when OOP is beneficial and when over-engineered OOP design can be harmful.',
    ],
    quickRevisionHeadingEn: 'Part 01 — Quick Revision',
    quickRevisionEn: [
      'OOP is a programming paradigm, not a programming language.',
      'An object has state and behavior; a class can serve as a blueprint for creating objects.',
      'OOP helps organize complexity, though it does not guarantee good architecture by itself.',
      'Both procedural and OOP are valid; choose based on the problem.',
      'Maintainability, clear responsibilities, and controlled change are key reasons to learn OOP.',
    ],
    discussionQuestionsEn: [
      'In an online shopping cart, what data and behavior belong together inside the same object?',
      'In which situations can a simple function be a better design than a class?',
      'What kinds of problems arise when business rules are scattered across a large project?',
    ],
  },
  'part-02': {
    titleBn: 'PART 02 — AI যুগে OOP (OOP in the Age of AI)',
    titleEn: 'PART 02 — OOP in the Age of AI',
    subtitleBn: 'Vibe Coding, AI-assisted Development ও Engineering Fundamentals | বাংলা + English',
    subtitleEn: 'Vibe Coding, AI-Assisted Development & Engineering Fundamentals',
    accent: 'purple',
    goalEn:
      'Goal of this Part: Realistically understand why OOP and software engineering fundamentals still matter in the era of AI coding tools—without fear-mongering or exaggeration, focusing on what AI does well and where human judgment is essential.',
    learningOutcomesEn: [
      'Understand what vibe coding and AI-assisted development mean.',
      'Distinguish the benefits and risks of AI-generated code.',
      'Explain why code review, testing, architecture, and fundamentals remain essential.',
      'Understand how to use AI responsibly to build maintainable software.',
    ],
    quickRevisionHeadingEn: 'Part 02 — Quick Revision',
    quickRevisionEn: [
      'Vibe coding helps build prototypes quickly, but it is not an excuse to ship production code without review and testing.',
      'AI is helpful for boilerplate, explanations, and test drafting, though its output can still be wrong.',
      'OOP and fundamentals help you understand, evaluate, and improve AI-generated code.',
      'Maintainable code requires consistency, architecture, tests, and review.',
      "The engineer's responsibility is to judge requirements, quality, security, and production outcomes.",
    ],
    discussionQuestionsEn: [
      'What three things must you definitely verify before merging AI-generated code?',
      'Why do quality expectations differ between a prototype and a production feature?',
      'Even when AI speeds up development, why can testing never be skipped?',
    ],
  },
  'part-03': {
    titleBn: 'PART 03 — OOP-এর মূল ভিত্তি (Core Fundamentals)',
    titleEn: 'PART 03 — OOP Core Fundamentals',
    subtitleBn: 'Classes, Objects, State, Behavior ও Object Relationships | বাংলা + English',
    subtitleEn: 'Classes, Objects, State, Behavior & Object Relationships',
    accent: 'emerald',
    goalEn:
      'Goal of this Part: Clarify the vocabulary and building blocks of OOP before learning the Four Pillars. Examples are in JavaScript because this website uses React and JavaScript.',
    learningOutcomesEn: [
      'Understand the difference between a class and an object.',
      'Identify properties, attributes, methods, state, and behavior.',
      'Understand constructors and how instances are created.',
      'Gain an initial understanding of object identity and lifecycle.',
      'Understand how objects communicate with other objects.',
    ],
    quickRevisionHeadingEn: 'Part 03 — Quick Revision',
    quickRevisionEn: [
      'A class is a blueprint; an object is a specific instance.',
      'Properties/attributes represent data; methods represent actions or behavior.',
      "State is an object's current data; behavior is its actions and responses.",
      "A constructor sets up an object's initial state.",
      "Objects can collaborate by calling another object's methods or contracts.",
      'After this foundation, learning the Four Pillars is the next logical step.',
    ],
    discussionQuestionsEn: [
      'What are three possible properties and two methods of a Student object?',
      "What kinds of bugs can happen when an object's state becomes invalid?",
      'Why is it better for OrderService not to depend directly on a concrete email-sending implementation?',
    ],
  },
};

export const TOPIC_TECH_DETAILS = {
  // ---------------- PART 01 ----------------
  'p1-t1': {
    c: {
      summary: {
        bn: 'C ভাষা সরাসরি OOP-ভিত্তিক নয়, এতে class keyword নেই। তবুও `struct` দিয়ে state এবং সেই `struct`-এর pointer গ্রহণ করা function দিয়ে behavior সাজিয়ে OOP-এর মতো design করা যায়।',
        en: 'C is not natively object-oriented and has no `class` keyword. Yet you can model OOP by grouping state in a `struct` and passing a pointer to that `struct` into cohesive functions.',
      },
      code: `#include <stdio.h>

typedef struct {
    double balance;
} BankAccount;

void deposit(BankAccount *acc, double amount) {
    if (amount > 0) {
        acc->balance += amount;
    }
}

int main(void) {
    BankAccount account = {1000.0};
    deposit(&account, 500.0);
    printf("%.2f\\n", account.balance); // 1500.00
    return 0;
}`,
    },
    php: {
      summary: {
        bn: 'PHP 8+ একটি পূর্ণাঙ্গ class-based OOP language। `private` visibility ও strict type declaration দিয়ে object নিজের `balance` state সরাসরি পরিবর্তন হওয়া থেকে রক্ষা করতে পারে।',
        en: 'PHP 8+ is a full class-based OOP language. With `private` visibility and strict types, an object directly guards its `balance` state from unauthorized mutation.',
      },
      code: `<?php
declare(strict_types=1);

class BankAccount {
    public function __construct(
        private float $balance = 1000.0
    ) {}

    public function deposit(float $amount): void {
        if ($amount > 0) {
            $this->balance += $amount;
        }
    }

    public function getBalance(): float {
        return $this->balance;
    }
}

$account = new BankAccount();
$account->deposit(500.0);
echo $account->getBalance(); // 1500`,
    },
  },
  'p1-t2': {
    c: {
      summary: {
        bn: 'বড় C প্রোগ্রামে `Order`-এর rule ছড়িয়ে থাকলে bug ধরা কঠিন। তাই header (`.h`) file-এ `struct` ও function prototype রেখে `.c` file-এ business rule একত্রিত করা হয়।',
        en: 'In large C programs, scattering order rules invites bugs. Developers group the `struct` and function prototypes in a header (`.h`) and enforce business rules inside a single `.c` module.',
      },
      code: `typedef struct {
    double total;
} Order;

int order_apply_discount(Order *order, double rate) {
    if (rate < 0.0 || rate > 1.0) {
        return -1; // invalid rate error code
    }
    order->total *= (1.0 - rate);
    return 0;
}`,
    },
    php: {
      summary: {
        bn: 'PHP-তে `Order` domain class-এর ভেতরে exception ও typed method ব্যবহার করলে business rules এক জায়গায় সুরক্ষিত থাকে, controller বা view থেকে ছড়িয়ে পড়ে না।',
        en: 'In PHP, keeping validation and exceptions inside the `Order` domain class centralizes business rules instead of spreading them across controllers or views.',
      },
      code: `<?php
class Order {
    public function __construct(private float $total) {}

    public function applyDiscount(float $rate): void {
        if ($rate < 0 || $rate > 1) {
            throw new InvalidArgumentException('Invalid rate');
        }
        $this->total *= (1 - $rate);
    }

    public function total(): float {
        return $this->total;
    }
}`,
    },
  },
  'p1-t3': {
    c: {
      summary: {
        bn: 'C-তে interface keyword না থাকলেও `struct`-এর ভেতর function pointer রেখে shared contract তৈরি করা হয়। Linux kernel ও embedded systems-এ এই pattern বহুল ব্যবহৃত।',
        en: 'Although C lacks an `interface` keyword, function pointers inside a `struct` create shared contracts—a pattern widely used in the Linux kernel and embedded systems.',
      },
      code: `typedef struct {
    void (*send)(const char *message);
} Notifier;

void email_send(const char *msg) {
    printf("Email: %s\\n", msg);
}

void sms_send(const char *msg) {
    printf("SMS: %s\\n", msg);
}

void notify(const Notifier *channel, const char *msg) {
    channel->send(msg);
}`,
    },
    php: {
      summary: {
        bn: 'PHP-তে `interface` দিয়ে explicit contract নির্ধারণ করা হয়। নতুন notification channel যোগ করতে হলে caller function পরিবর্তন না করেই নতুন class `implements` করা যায়।',
        en: 'PHP uses explicit `interface` contracts. You can add new notification channels by implementing the interface without modifying the caller function.',
      },
      code: `<?php
interface Notifier {
    public function send(string $message): string;
}

class EmailNotification implements Notifier {
    public function send(string $message): string {
        return "Email: {$message}";
    }
}

class SmsNotification implements Notifier {
    public function send(string $message): string {
        return "SMS: {$message}";
    }
}

function notify(Notifier $channel, string $message): string {
    return $channel->send($message);
}`,
    },
  },
  'p1-t4': {
    c: {
      summary: {
        bn: 'C মূলত procedural paradigm-এর language; এতে compile-time class বা native inheritance নেই। তবুও opaque pointer (`typedef struct Dev Dev;`) দিয়ে data hiding ও modular thinking প্রয়োগ করা যায়।',
        en: 'C is primarily procedural, lacking native classes or inheritance. Still, opaque pointers (`typedef struct Dev Dev;`) let engineers apply data hiding and object-oriented thinking.',
      },
      code: `// Developer.h (opaque type — internals hidden)
typedef struct Developer Developer;
Developer *dev_create(const char *name);
void dev_introduce(const Developer *dev);

// Memory model differs sharply from JS prototypes`,
    },
    php: {
      summary: {
        bn: 'JavaScript যেখানে prototype-based, PHP সেখানে Java/C#-এর মতো class-based object model ব্যবহার করে। উভয় ভাষাতেই OOP paradigm ব্যবহার করা যায়, তবে syntax ও runtime আলাদা।',
        en: 'Whereas JavaScript is prototype-based, PHP uses a class-based object model similar to Java or C#. Both support the OOP paradigm with distinct syntax and runtime mechanics.',
      },
      code: `<?php
class Developer {
    public function __construct(public readonly string $name) {}

    public function introduce(): string {
        return "I am {$this->name}";
    }
}

$dev = new Developer('Nila');
echo $dev->introduce();`,
    },
  },
  'p1-t5': {
    c: {
      summary: {
        bn: 'Procedural style C-তে সবচেয়ে স্বাভাবিক ও দ্রুত—যেমন একটি pure calculation function। আর state ও ownership জটিল হলে `struct` + module functions দিয়ে object-like boundary বানানো হয়।',
        en: 'Procedural style is natural and fast in C for pure calculations. When state and ownership grow complex, pairing a `struct` with module functions creates clear object-like boundaries.',
      },
      code: `// Procedural
double calculate_total(double price, int quantity) {
    return price * quantity;
}

// Data + associated operation
typedef struct {
    double price;
    int quantity;
} CartItem;

double cart_item_total(const CartItem *item) {
    return item->price * item->quantity;
}`,
    },
    php: {
      summary: {
        bn: 'PHP একই project-এ procedural helper function এবং OOP class উভয়ই support করে। ছোট utility-র জন্য function এবং domain logic-এর জন্য class বেছে নেওয়া সবচেয়ে বাস্তবসম্মত।',
        en: 'PHP supports both standalone helper functions and OOP classes in the same project. Using functions for small utilities and classes for domain logic is pragmatic.',
      },
      code: `<?php
// Procedural helper
function calculateTotal(float $price, int $qty): float {
    return $price * $qty;
}

// Object-oriented domain item
class CartItem {
    public function __construct(
        public readonly float $price,
        public readonly int $quantity
    ) {}

    public function total(): float {
        return $this->price * $this->quantity;
    }
}`,
    },
  },
  'p1-t6': {
    c: {
      summary: {
        bn: 'Software Engineer হিসেবে C জানা থাকলে memory layout, pointer ownership ও modular `.h`/`.c` design বোঝা সহজ হয়—যা বড় legacy বা systems codebase-এ অপরিহার্য।',
        en: 'Knowing C helps engineers reason about memory layout, pointer ownership, and modular `.h`/`.c` boundaries—essential skills in legacy and systems codebases.',
      },
      code: `typedef struct {
    double price;
} Item;

double price_calculator_total(const Item *items, size_t count) {
    double sum = 0.0;
    for (size_t i = 0; i < count; i++) {
        sum += items[i].price;
    }
    return sum;
}`,
    },
    php: {
      summary: {
        bn: 'Laravel বা Symfony-এর মতো PHP framework-এ Controller, Service, Model ও Middleware—সবই OOP ও dependency injection-এর ওপর গড়ে উঠেছে।',
        en: 'PHP frameworks like Laravel and Symfony rely heavily on OOP and dependency injection across Controllers, Services, Models, and Middleware.',
      },
      code: `<?php
class PriceCalculator {
    /** @param array<int, array{price: float}> $items */
    public function calculate(array $items): float {
        return array_reduce(
            $items,
            fn(float $sum, array $item): float => $sum + $item['price'],
            0.0
        );
    }
}`,
    },
  },

  // ---------------- PART 02 ----------------
  'p2-t1': {
    c: {
      summary: {
        bn: 'AI-generated C code review না করে চালানো আরও ঝুঁকিপূর্ণ—কারণ off-by-one bug, signed/unsigned mismatch বা buffer overflow সরাসরি memory crash বা security hole তৈরি করে।',
        en: 'Running unreviewed AI-generated C code is especially risky because off-by-one errors, integer issues, or buffer overflows can cause crashes or serious security holes.',
      },
      code: `#include <stdbool.h>

// Always verify boundary conditions explicitly
bool is_adult(int age) {
    // Check realistic bounds as well as >= 18
    return age >= 18 && age <= 150;
}`,
    },
    php: {
      summary: {
        bn: 'PHP-তে `isValidAge()`-এর মতো validation AI দিলে strict type (`int`), boundary (`>= 18`), এবং server-side rule আছে কি না যাচাই করা আবশ্যক।',
        en: 'When AI generates PHP validation, verify strict types (`int`), inclusive boundaries (`>= 18`), and that enforcement actually happens on the server side.',
      },
      code: `<?php
declare(strict_types=1);

function isAdult(mixed $age): bool {
    return is_int($age) && $age >= 18;
}`,
    },
  },
  'p2-t2': {
    c: {
      summary: {
        bn: 'AI দ্রুত C unit test-এর draft দিতে পারে, কিন্তু boundary case (`0`, `-1`, `INT_MAX`, `NULL` pointer) cover করা হয়েছে কি না তা engineer-কেই নিশ্চিত করতে হয়।',
        en: 'AI can quickly draft C unit tests, but the engineer must verify critical boundary cases such as `0`, `-1`, `INT_MAX`, and `NULL` pointers.',
      },
      code: `#include <assert.h>
#include <stdbool.h>

bool is_adult(int age);

void run_tests(void) {
    assert(is_adult(0) == false);
    assert(is_adult(17) == false);
    assert(is_adult(18) == true);
    assert(is_adult(-5) == false); // edge case checked by engineer
}`,
    },
    php: {
      summary: {
        bn: 'PHPUnit বা Pest-এর test data provider AI দিয়ে তৈরি করে তারপর আসল business requirement ও edge case মিলিয়ে যাচাই করা সবচেয়ে কার্যকর workflow।',
        en: 'Drafting PHPUnit or Pest data providers with AI and then auditing them against real business rules and edge cases is an effective workflow.',
      },
      code: `<?php
$cases = [
    ['input' => 0, 'expected' => false],
    ['input' => 17, 'expected' => false],
    ['input' => 18, 'expected' => true],
    ['input' => 25, 'expected' => true],
];

foreach ($cases as $case) {
    assert(isAdult($case['input']) === $case['expected']);
}`,
    },
  },
  'p2-t3': {
    c: {
      summary: {
        bn: 'AI যদি payment logic সরাসরি এক জায়গায় hardcode করে দেয়, fundamentals জানা engineer function-pointer interface দিয়ে provider আলাদা করবেন—যাতে test ও swap করা সহজ হয়।',
        en: 'If AI hardcodes payment logic inline, an engineer grounded in fundamentals separates the provider behind a function-pointer interface for safe swapping and testing.',
      },
      code: `typedef struct {
    int (*pay)(void *ctx, double amount);
    void *ctx;
} PaymentGateway;

int demo_pay(void *ctx, double amount) {
    (void)ctx;
    return amount > 0 ? 1 : 0; // 1 = paid
}`,
    },
    php: {
      summary: {
        bn: 'PHP-তে `interface PaymentGateway` ব্যবহার করলে Stripe, bKash বা DemoGateway সহজেই বদলানো যায়। AI-এর output ঠিক এইভাবে decoupled কি না যাচাই করা জরুরি।',
        en: 'In PHP, defining a `PaymentGateway` interface lets you swap Stripe, bKash, or DemoGateway without changing caller code—a key check when reviewing AI-generated architecture.',
      },
      code: `<?php
interface PaymentGateway {
    /** @return array{status: string, amount: float} */
    public function pay(float $amount): array;
}

class DemoGateway implements PaymentGateway {
    public function pay(float $amount): array {
        return ['status' => 'paid', 'amount' => $amount];
    }
}`,
    },
  },
  'p2-t4': {
    c: {
      summary: {
        bn: 'C প্রজেক্টে error return convention একরকম না থাকলে (কোথাও `0`, কোথাও `-1`, কোথাও `NULL`) codebase quickly unreadable হয়ে যায়। একটি shared result struct consistency রাখে।',
        en: 'In C projects, inconsistent error conventions (mixing `0`, `-1`, and `NULL`) degrade readability fast. A shared result struct enforces a single contract.',
      },
      code: `typedef struct {
    int ok;
    const char *error_code;
    const char *error_message;
} ApiResult;

ApiResult result_ok(void) {
    return (ApiResult){1, NULL, NULL};
}

ApiResult result_fail(const char *code, const char *msg) {
    return (ApiResult){0, code, msg};
}`,
    },
    php: {
      summary: {
        bn: 'PHP API project-এ shared `ApiResponse` class বা static factory method ব্যবহার করলে AI নতুন endpoint বানালেও response format একই থাকে।',
        en: 'A shared `ApiResponse` helper with static factory methods ensures AI-generated endpoints keep returning the exact same JSON shape across a PHP API.',
      },
      code: `<?php
final class ApiResponse {
    public static function success(mixed $data): array {
        return ['ok' => true, 'data' => $data];
    }

    public static function failure(string $message, string $code): array {
        return [
            'ok' => false,
            'error' => ['message' => $message, 'code' => $code],
        ];
    }
}`,
    },
  },
  'p2-t5': {
    c: {
      summary: {
        bn: 'Input validation boundary তৈরি করা engineer-এর মৌলিক দায়িত্ব। C-তে `NULL` check ও string length সীমা পরীক্ষা না করলে memory corruption হতে পারে।',
        en: 'Establishing input validation boundaries is a core engineering duty. In C, skipping `NULL` checks or buffer length guards risks memory corruption.',
      },
      code: `#include <string.h>
#include <stdbool.h>

bool is_valid_email(const char *email) {
    if (email == NULL) return false;
    size_t len = strlen(email);
    return len > 3 && len < 254 && strchr(email, '@') != NULL;
}`,
    },
    php: {
      summary: {
        bn: 'PHP-তে `filter_var($email, FILTER_VALIDATE_EMAIL)` ও normalization (`trim`, `strtolower`) ব্যবহার করে safe validation boundary তৈরি করা হয়।',
        en: 'In PHP, combining `filter_var($email, FILTER_VALIDATE_EMAIL)` with normalization (`trim`, `strtolower`) establishes a reliable validation boundary.',
      },
      code: `<?php
function createUser(array $input): array {
    $email = trim((string)($input['email'] ?? ''));
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        throw new InvalidArgumentException('A valid email is required');
    }
    return ['email' => strtolower($email)];
}`,
    },
  },

  // ---------------- PART 03 ----------------
  'p3-t1': {
    c: {
      summary: {
        bn: 'C-তে class keyword না থাকায় `typedef struct Student` হলো blueprint-এর কাছাকাছি ধারণা, যা compiler-কে জানায় memory-তে কোন field-গুলো থাকবে।',
        en: 'Without a `class` keyword, `typedef struct Student` serves as the closest blueprint in C, telling the compiler what fields occupy memory.',
      },
      code: `typedef struct {
    char name[64];
    char student_id[20];
} Student;

void student_introduce(const Student *s) {
    printf("I am %s\\n", s->name);
}`,
    },
    php: {
      summary: {
        bn: 'PHP-তে `class Student` হলো explicit blueprint যেখানে property types, constructor promotion এবং method সরাসরি declare করা হয়।',
        en: 'In PHP, `class Student` is an explicit blueprint declaring typed properties, constructor promotion, and methods in one cohesive block.',
      },
      code: `<?php
class Student {
    public function __construct(
        public string $name,
        public string $studentId
    ) {}

    public function introduce(): string {
        return "I am {$this->name}";
    }
}`,
    },
  },
  'p3-t2': {
    c: {
      summary: {
        bn: 'একই `Student` struct থেকে stack বা heap-এ একাধিক variable বানালে প্রতিটির আলাদা memory address ও নিজস্ব data থাকে—এগুলোই আলাদা object/instance।',
        en: 'Allocating multiple `Student` variables on the stack or heap gives each its own memory address and independent field values—just like distinct instances.',
      },
      code: `Student s1 = {"Rafi", "CSE-101"};
Student s2 = {"Nila", "CSE-102"};

student_introduce(&s1); // I am Rafi
student_introduce(&s2); // I am Nila`,
    },
    php: {
      summary: {
        bn: 'PHP-তে `new Student(...)` প্রতিটি call-এ আলাদা object instance তৈরি করে। `$s1` ও `$s2` একই class-এর হলেও তাদের state সম্পূর্ণ স্বতন্ত্র।',
        en: 'In PHP, each `new Student(...)` call creates a separate object instance. `$s1` and `$s2` share the same class definition but hold independent state.',
      },
      code: `<?php
$s1 = new Student('Rafi', 'CSE-101');
$s2 = new Student('Nila', 'CSE-102');

echo $s1->introduce() . "\\n"; // I am Rafi
echo $s2->introduce() . "\\n"; // I am Nila`,
    },
  },
  'p3-t3': {
    c: {
      summary: {
        bn: 'C-তে `struct` field হলো data (property/attribute) এবং `car_accelerate()`/`car_brake()`-এর মতো function হলো সেই data-এর ওপর action (method)।',
        en: 'In C, `struct` fields hold data (properties/attributes), while functions like `car_accelerate()` and `car_brake()` act as methods manipulating that data.',
      },
      code: `typedef struct {
    const char *brand;
    int speed;
} Car;

void car_accelerate(Car *c) { c->speed += 10; }
void car_brake(Car *c) {
    c->speed = (c->speed - 10 > 0) ? c->speed - 10 : 0;
}`,
    },
    php: {
      summary: {
        bn: 'PHP-তে property naming সাধারণত noun (`$brand`, `$speed`) এবং method naming verb (`accelerate()`, `brake()`) দিয়ে লেখা হয়, যাতে data ও action পরিষ্কার থাকে।',
        en: 'In PHP, properties use nouns (`$brand`, `$speed`) and methods use verbs (`accelerate()`, `brake()`) to clearly distinguish data from behavior.',
      },
      code: `<?php
class Car {
    private int $speed = 0;

    public function __construct(public readonly string $brand) {}

    public function accelerate(): void {
        $this->speed += 10;
    }

    public function brake(): void {
        $this->speed = max(0, $this->speed - 10);
    }
}`,
    },
  },
  'p3-t4': {
    c: {
      summary: {
        bn: 'C-তে `MusicPlayer` struct-এর ভেতরে থাকা বর্তমান মান (`is_playing`, `volume`) হলো state। তবে compiler public/private enforce না করায় discipline মেনে helper function ব্যবহার করতে হয়।',
        en: 'In C, current field values (`is_playing`, `volume`) form state. Because C has no `private` keyword inside structs, teams rely on module discipline and helper functions.',
      },
      code: `typedef struct {
    int is_playing;
    int volume;
} MusicPlayer;

void player_play(MusicPlayer *p) { p->is_playing = 1; }
void player_pause(MusicPlayer *p) { p->is_playing = 0; }`,
    },
    php: {
      summary: {
        bn: 'PHP-তে `private` property ব্যবহার করে internal state বাইরের সরাসরি mutation থেকে রক্ষা করা যায়, ফলে valid state transition বজায় থাকে।',
        en: 'In PHP, marking state properties `private` prevents external code from pushing the object into an invalid state, preserving valid transitions.',
      },
      code: `<?php
class MusicPlayer {
    private bool $isPlaying = false;
    private int $volume = 50;

    public function play(): void { $this->isPlaying = true; }
    public function pause(): void { $this->isPlaying = false; }
    public function isPlaying(): bool { return $this->isPlaying; }
}`,
    },
  },
  'p3-t5': {
    c: {
      summary: {
        bn: 'C-তে automatic constructor নেই। তাই developer-রা `user_init()` বা `user_create()` function তৈরি করে struct-এর প্রাথমিক মান (initial state) সেট করেন, যেন garbage value না থাকে।',
        en: 'C has no automatic constructor. Developers write explicit `user_init()` or `user_create()` functions to initialize fields and avoid uninitialized garbage memory.',
      },
      code: `typedef struct {
    const char *name;
    const char *email;
    int is_active;
} User;

void user_init(User *u, const char *name, const char *email) {
    u->name = name;
    u->email = email;
    u->is_active = 1;
}`,
    },
    php: {
      summary: {
        bn: 'PHP-তে `__construct()` magic method `new User(...)` কলের সাথে সাথে চলে। PHP 8-এর Constructor Property Promotion দিয়ে initialization আরও সংক্ষিপ্ত ও পরিষ্কার হয়।',
        en: 'PHP calls `__construct()` automatically on `new User(...)`. PHP 8 Constructor Property Promotion keeps initialization concise and predictable.',
      },
      code: `<?php
class User {
    public function __construct(
        public string $name,
        public string $email,
        public bool $isActive = true
    ) {}
}

$user = new User('Asha', 'asha@example.com');`,
    },
  },
  'p3-t6': {
    c: {
      summary: {
        bn: 'JavaScript-এর মতো C-তে garbage collector নেই। Heap-এ `malloc()` দিয়ে তৈরি object ব্যবহার শেষে `free()` না করলে memory leak ঘটে—এখানে lifecycle পুরোপুরি manual।',
        en: 'Unlike JavaScript, C has no garbage collector. Objects allocated on the heap with `malloc()` must be explicitly released with `free()` or they leak memory.',
      },
      code: `#include <stdlib.h>

User *user = malloc(sizeof(User));
if (user != NULL) {
    user->name = "Asha";
    // ... use object ...
    free(user); // Manual cleanup ends object lifecycle
    user = NULL;
}`,
    },
    php: {
      summary: {
        bn: 'PHP reference counting ও cycle-collecting garbage collector ব্যবহার করে। Reference শূন্য হলে object destroy হয় এবং `__destruct()` method থাকলে সেটি call হয়।',
        en: 'PHP manages memory with reference counting and a cycle-collecting GC. Once references drop to zero, the object is destroyed and `__destruct()` runs if defined.',
      },
      code: `<?php
class FileLogger {
    public function __destruct() {
        // Automatically called when no references remain
        // or at the end of the request lifecycle
    }
}

$logger = new FileLogger();
unset($logger);`,
    },
  },
  'p3-t7': {
    c: {
      summary: {
        bn: 'C-তে একটি module অন্য module-কে সরাসরি call না করে callback/function pointer গ্রহণ করলে coupling কমে এবং unit testing সহজ হয়।',
        en: 'In C, passing a callback or function-pointer struct between modules lowers coupling and makes testing easier than hardcoding calls.',
      },
      code: `typedef void (*NotifyFn)(const char *to, const char *msg);

typedef struct {
    NotifyFn notify;
} OrderService;

void order_confirm(const OrderService *svc, const char *email) {
    svc->notify(email, "Order confirmed");
}`,
    },
    php: {
      summary: {
        bn: 'PHP ও Laravel-এ Constructor Dependency Injection সবচেয়ে জনপ্রিয় pattern—`OrderService` কোনো নির্দিষ্ট email library-র বদলে `Notifier` interface গ্রহণ করে।',
        en: 'Constructor Dependency Injection is idiomatic in PHP and Laravel—`OrderService` depends on a `Notifier` interface rather than a concrete mailer.',
      },
      code: `<?php
interface Notifier {
    public function send(string $to, string $message): string;
}

class OrderService {
    public function __construct(private Notifier $notifier) {}

    public function confirm(object $order): string {
        return $this->notifier->send($order->email, 'Order confirmed');
    }
}`,
    },
  },
  'p3-t8': {
    c: {
      summary: {
        bn: 'C-তে Encapsulation-এর পরবর্তী ধাপ হলো header-এ incomplete struct রাখা (opaque pointer), যাতে বাইরের code ভেতরের `balance` সরাসরি পরিবর্তন করতে না পারে।',
        en: 'The next step toward Encapsulation in C is exposing an incomplete struct (opaque pointer) in the header so external code cannot mutate `balance` directly.',
      },
      code: `// wallet.h — exposes contract only
typedef struct Wallet Wallet;
Wallet *wallet_create(void);
void wallet_deposit(Wallet *w, double amount);
double wallet_get_balance(const Wallet *w);`,
    },
    php: {
      summary: {
        bn: 'PHP-তে Four Pillars শেখার শুরুতেই `private` property (Encapsulation), `interface`/`abstract` (Abstraction), `extends` (Inheritance) ও Polymorphism-এর শক্ত ভিত্তি ব্যবহার করা হয়।',
        en: 'In PHP, the Four Pillars immediately build on this foundation: `private` state (Encapsulation), `interface`/`abstract` (Abstraction), `extends` (Inheritance), and Polymorphism.',
      },
      code: `<?php
class Wallet {
    private float $balance = 0.0;

    public function deposit(float $amount): void {
        if ($amount > 0) {
            $this->balance += $amount;
        }
    }

    public function getBalance(): float {
        return $this->balance;
    }
}`,
    },
  },
};
