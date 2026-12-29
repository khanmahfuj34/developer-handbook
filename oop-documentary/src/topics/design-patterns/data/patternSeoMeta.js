// Lightweight pure metadata for bilingual SEO routes and slug validation (keeps full pattern payloads lazy-loaded)
export const PATTERN_SEO_INDEX = [
  {
    "slug": "factory-method",
    "number": 1,
    "category": "creational",
    "nameEn": "Factory Method",
    "nameBn": "Factory Method",
    "shortSummaryEn": "Declares a creation method in a base class while letting subclasses decide which concrete product type gets created.",
    "shortSummaryBn": "Superclass-এ object তৈরির একটি common interface রাখে, কিন্তু subclass ঠিক করে কোন concrete object তৈরি হবে।"
  },
  {
    "slug": "abstract-factory",
    "number": 2,
    "category": "creational",
    "nameEn": "Abstract Factory",
    "nameBn": "Abstract Factory",
    "shortSummaryEn": "Produces families of related objects without binding client code to their concrete classes.",
    "shortSummaryBn": "Concrete class উল্লেখ না করেই সম্পর্কিত object-এর পুরো family (যেমন Modern Chair + Sofa + CoffeeTable) তৈরি করে।"
  },
  {
    "slug": "builder",
    "number": 3,
    "category": "creational",
    "nameEn": "Builder",
    "nameBn": "Builder",
    "shortSummaryEn": "Constructs complex objects step by step so the same building process can yield different representations.",
    "shortSummaryBn": "জটিল object-কে ধাপে ধাপে (step by step) তৈরি করে এবং একই নির্মাণ প্রক্রিয়া দিয়ে ভিন্ন রূপ তৈরি করতে দেয়।"
  },
  {
    "slug": "prototype",
    "number": 4,
    "category": "creational",
    "nameEn": "Prototype",
    "nameBn": "Prototype",
    "shortSummaryEn": "Copies existing objects without making your code depend on their concrete classes.",
    "shortSummaryBn": "Concrete class-এর ওপর নির্ভর না করেই বিদ্যমান একটি object-কে clone/copy করে নতুন object তৈরি করে।"
  },
  {
    "slug": "singleton",
    "number": 5,
    "category": "creational",
    "nameEn": "Singleton",
    "nameBn": "Singleton",
    "shortSummaryEn": "Ensures a class has only one instance and provides a single global access point to it.",
    "shortSummaryBn": "একটি class-এর কেবল একটি instance নিশ্চিত করে এবং সেই instance-এ একটি global access point দেয়।"
  },
  {
    "slug": "adapter",
    "number": 6,
    "category": "structural",
    "nameEn": "Adapter",
    "nameBn": "Adapter",
    "shortSummaryEn": "Allows objects with incompatible interfaces to collaborate through a translation wrapper.",
    "shortSummaryBn": "অসামঞ্জস্যপূর্ণ interface-এর দুটি object-কে একসাথে কাজ করতে সাহায্য করে (একটি wrapper হিসেবে)।"
  },
  {
    "slug": "bridge",
    "number": 7,
    "category": "structural",
    "nameEn": "Bridge",
    "nameBn": "Bridge",
    "shortSummaryEn": "Splits a class hierarchy into independent abstraction and implementation layers that evolve separately.",
    "shortSummaryBn": "বড় class hierarchy-কে Abstraction ও Implementation—দুটি স্বাধীন অংশে ভাগ করে যেন আলাদাভাবে বাড়ানো যায়।"
  },
  {
    "slug": "composite",
    "number": 8,
    "category": "structural",
    "nameEn": "Composite",
    "nameBn": "Composite",
    "shortSummaryEn": "Composes objects into tree structures so clients treat individual objects and groups uniformly.",
    "shortSummaryBn": "Object-গুলোকে tree structure-এ সাজিয়ে একক object ও পুরো group-কে একইভাবে handle করতে দেয়।"
  },
  {
    "slug": "decorator",
    "number": 9,
    "category": "structural",
    "nameEn": "Decorator",
    "nameBn": "Decorator",
    "shortSummaryEn": "Attaches new behaviors to objects dynamically by wrapping them inside decorator objects.",
    "shortSummaryBn": "একটি object-কে বিশেষ wrapper object-এর ভেতর মুড়িয়ে runtime-এ নতুন behavior যোগ করে।"
  },
  {
    "slug": "facade",
    "number": 10,
    "category": "structural",
    "nameEn": "Facade",
    "nameBn": "Facade",
    "shortSummaryEn": "Provides a simplified interface to a complex library, framework, or subsystem of classes.",
    "shortSummaryBn": "একটি জটিল library বা subsystem-এর সামনে একটি সহজ ও পরিষ্কার interface তৈরি করে।"
  },
  {
    "slug": "flyweight",
    "number": 11,
    "category": "structural",
    "nameEn": "Flyweight",
    "nameBn": "Flyweight",
    "shortSummaryEn": "Fits more objects into available RAM by sharing common intrinsic state across many instances.",
    "shortSummaryBn": "একই ধরনের বিশাল সংখ্যক object-এর common state শেয়ার করে RAM খরচ ব্যাপকভাবে কমায়।"
  },
  {
    "slug": "proxy",
    "number": 12,
    "category": "structural",
    "nameEn": "Proxy",
    "nameBn": "Proxy",
    "shortSummaryEn": "Acts as a substitute or placeholder for another object to control access, caching, or lazy loading.",
    "shortSummaryBn": "অন্য একটি object-এর substitute বা placeholder হিসেবে কাজ করে এবং সেটির access নিয়ন্ত্রণ করে।"
  },
  {
    "slug": "chain-of-responsibility",
    "number": 13,
    "category": "behavioral",
    "nameEn": "Chain of Responsibility",
    "nameBn": "Chain of Responsibility",
    "shortSummaryEn": "Passes requests along a chain of handlers where each decides to process the request or forward it.",
    "shortSummaryBn": "Request-কে একটি handler চেইনের মধ্য দিয়ে পাঠায়; প্রতিটি handler নিজে প্রক্রিয়া করে অথবা পরের handler-এ পাস করে।"
  },
  {
    "slug": "command",
    "number": 14,
    "category": "behavioral",
    "nameEn": "Command",
    "nameBn": "Command",
    "shortSummaryEn": "Turns a request into a standalone object so it can be parameterized, queued, logged, or undone.",
    "shortSummaryBn": "একটি request বা action-কে স্বতন্ত্র object-এ রূপান্তর করে যাতে queue, log, বা undo/redo করা যায়।"
  },
  {
    "slug": "iterator",
    "number": 15,
    "category": "behavioral",
    "nameEn": "Iterator",
    "nameBn": "Iterator",
    "shortSummaryEn": "Lets you traverse elements of a collection without exposing its underlying data structure.",
    "shortSummaryBn": "Collection-এর ভেতরের structure (list, stack, tree) না জানিয়েই তার সব উপাদান একে একে ঘুরে দেখায়।"
  },
  {
    "slug": "mediator",
    "number": 16,
    "category": "behavioral",
    "nameEn": "Mediator",
    "nameBn": "Mediator",
    "shortSummaryEn": "Reduces chaotic direct dependencies by forcing objects to communicate only through a mediator.",
    "shortSummaryBn": "Object-গুলোর সরাসরি বিশৃঙ্খল যোগাযোগ বন্ধ করে একটি কেন্দ্রীয় Mediator object-এর মাধ্যমে সমন্বয় করে।"
  },
  {
    "slug": "memento",
    "number": 17,
    "category": "behavioral",
    "nameEn": "Memento",
    "nameBn": "Memento",
    "shortSummaryEn": "Saves and restores an object’s previous state without exposing its internal implementation details.",
    "shortSummaryBn": "Object-এর internal encapsulation না ভেঙে তার আগের state-এর snapshot save ও restore করে।"
  },
  {
    "slug": "observer",
    "number": 18,
    "category": "behavioral",
    "nameEn": "Observer",
    "nameBn": "Observer",
    "shortSummaryEn": "Defines a subscription mechanism to notify multiple objects whenever an event occurs.",
    "shortSummaryBn": "একটি subscription mechanism তৈরি করে যেন কোনো event ঘটলে একাধিক object স্বয়ংক্রিয়ভাবে খবর পায়।"
  },
  {
    "slug": "state",
    "number": 19,
    "category": "behavioral",
    "nameEn": "State",
    "nameBn": "State",
    "shortSummaryEn": "Lets an object change its behavior when its internal state changes, as if switching classes.",
    "shortSummaryBn": "Object-এর internal state বদলালে তার আচরণও বদলে যায়—মনে হয় যেন object-টি class বদলে ফেলেছে।"
  },
  {
    "slug": "strategy",
    "number": 20,
    "category": "behavioral",
    "nameEn": "Strategy",
    "nameBn": "Strategy",
    "shortSummaryEn": "Defines a family of algorithms, puts each in its own class, and makes them interchangeable.",
    "shortSummaryBn": "একগুচ্ছ algorithm-কে আলাদা আলাদা class-এ রেখে runtime-এ একে অপরের সাথে swap করা যায়।"
  },
  {
    "slug": "template-method",
    "number": 21,
    "category": "behavioral",
    "nameEn": "Template Method",
    "nameBn": "Template Method",
    "shortSummaryEn": "Defines an algorithm skeleton in a superclass while letting subclasses override specific steps.",
    "shortSummaryBn": "Superclass-এ algorithm-এর মূল কাঠামো (skeleton) ঠিক করে দেয় এবং subclass-কে নির্দিষ্ট ধাপ override করতে দেয়।"
  },
  {
    "slug": "visitor",
    "number": 22,
    "category": "behavioral",
    "nameEn": "Visitor",
    "nameBn": "Visitor",
    "shortSummaryEn": "Separates algorithms from the object structures on which they operate.",
    "shortSummaryBn": "যে object-গুলোর ওপর কাজ করা হবে তাদের class থেকে algorithm-কে সম্পূর্ণ আলাদা রাখে।"
  }
];

export const PATTERN_SLUG_SET = new Set(PATTERN_SEO_INDEX.map((p) => p.slug));
