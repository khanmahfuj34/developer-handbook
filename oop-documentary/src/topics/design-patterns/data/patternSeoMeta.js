// Lightweight pure metadata for SEO routes and slug validation (keeps full pattern payloads lazy-loaded)
export const PATTERN_SEO_INDEX = [
  {
    "slug": "factory-method",
    "number": 1,
    "category": "creational",
    "nameEn": "Factory Method",
    "shortSummaryEn": "Declares a creation method in a base class while letting subclasses decide which concrete product type gets created."
  },
  {
    "slug": "abstract-factory",
    "number": 2,
    "category": "creational",
    "nameEn": "Abstract Factory",
    "shortSummaryEn": "Produces families of related objects without binding client code to their concrete classes."
  },
  {
    "slug": "builder",
    "number": 3,
    "category": "creational",
    "nameEn": "Builder",
    "shortSummaryEn": "Constructs complex objects step by step so the same building process can yield different representations."
  },
  {
    "slug": "prototype",
    "number": 4,
    "category": "creational",
    "nameEn": "Prototype",
    "shortSummaryEn": "Copies existing objects without making your code depend on their concrete classes."
  },
  {
    "slug": "singleton",
    "number": 5,
    "category": "creational",
    "nameEn": "Singleton",
    "shortSummaryEn": "Ensures a class has only one instance and provides a single global access point to it."
  },
  {
    "slug": "adapter",
    "number": 6,
    "category": "structural",
    "nameEn": "Adapter",
    "shortSummaryEn": "Allows objects with incompatible interfaces to collaborate through a translation wrapper."
  },
  {
    "slug": "bridge",
    "number": 7,
    "category": "structural",
    "nameEn": "Bridge",
    "shortSummaryEn": "Splits a class hierarchy into independent abstraction and implementation layers that evolve separately."
  },
  {
    "slug": "composite",
    "number": 8,
    "category": "structural",
    "nameEn": "Composite",
    "shortSummaryEn": "Composes objects into tree structures so clients treat individual objects and groups uniformly."
  },
  {
    "slug": "decorator",
    "number": 9,
    "category": "structural",
    "nameEn": "Decorator",
    "shortSummaryEn": "Attaches new behaviors to objects dynamically by wrapping them inside decorator objects."
  },
  {
    "slug": "facade",
    "number": 10,
    "category": "structural",
    "nameEn": "Facade",
    "shortSummaryEn": "Provides a simplified interface to a complex library, framework, or subsystem of classes."
  },
  {
    "slug": "flyweight",
    "number": 11,
    "category": "structural",
    "nameEn": "Flyweight",
    "shortSummaryEn": "Fits more objects into available RAM by sharing common intrinsic state across many instances."
  },
  {
    "slug": "proxy",
    "number": 12,
    "category": "structural",
    "nameEn": "Proxy",
    "shortSummaryEn": "Acts as a substitute or placeholder for another object to control access, caching, or lazy loading."
  },
  {
    "slug": "chain-of-responsibility",
    "number": 13,
    "category": "behavioral",
    "nameEn": "Chain of Responsibility",
    "shortSummaryEn": "Passes requests along a chain of handlers where each decides to process the request or forward it."
  },
  {
    "slug": "command",
    "number": 14,
    "category": "behavioral",
    "nameEn": "Command",
    "shortSummaryEn": "Turns a request into a standalone object so it can be parameterized, queued, logged, or undone."
  },
  {
    "slug": "iterator",
    "number": 15,
    "category": "behavioral",
    "nameEn": "Iterator",
    "shortSummaryEn": "Lets you traverse elements of a collection without exposing its underlying data structure."
  },
  {
    "slug": "mediator",
    "number": 16,
    "category": "behavioral",
    "nameEn": "Mediator",
    "shortSummaryEn": "Reduces chaotic direct dependencies by forcing objects to communicate only through a mediator."
  },
  {
    "slug": "memento",
    "number": 17,
    "category": "behavioral",
    "nameEn": "Memento",
    "shortSummaryEn": "Saves and restores an object’s previous state without exposing its internal implementation details."
  },
  {
    "slug": "observer",
    "number": 18,
    "category": "behavioral",
    "nameEn": "Observer",
    "shortSummaryEn": "Defines a subscription mechanism to notify multiple objects whenever an event occurs."
  },
  {
    "slug": "state",
    "number": 19,
    "category": "behavioral",
    "nameEn": "State",
    "shortSummaryEn": "Lets an object change its behavior when its internal state changes, as if switching classes."
  },
  {
    "slug": "strategy",
    "number": 20,
    "category": "behavioral",
    "nameEn": "Strategy",
    "shortSummaryEn": "Defines a family of algorithms, puts each in its own class, and makes them interchangeable."
  },
  {
    "slug": "template-method",
    "number": 21,
    "category": "behavioral",
    "nameEn": "Template Method",
    "shortSummaryEn": "Defines an algorithm skeleton in a superclass while letting subclasses override specific steps."
  },
  {
    "slug": "visitor",
    "number": 22,
    "category": "behavioral",
    "nameEn": "Visitor",
    "shortSummaryEn": "Separates algorithms from the object structures on which they operate."
  }
];

export const PATTERN_SLUG_SET = new Set(PATTERN_SEO_INDEX.map((p) => p.slug));
