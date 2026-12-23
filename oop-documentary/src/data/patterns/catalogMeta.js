export const PATTERNS_CATALOG_META = {
  id: 'part-07',
  partCode: 'PART 07',
  shortId: 'p7',
  isDesignPatternsCatalog: true,
  accent: 'blue',
  sourceUrl: 'https://refactoring.guru/design-patterns',
  title: {
    bn: 'PART 07 — Design Patterns (২২টি Classic Pattern)',
    en: 'PART 07 — Design Patterns (Complete 22-Pattern Catalog)',
  },
  rawTitle: 'PART 07 — Design Patterns',
  subtitle: {
    bn: 'Creational (5), Structural (7) ও Behavioral (10) | বাংলা + English | UML Diagram, Flow ও JS / PHP / C Code',
    en: 'Creational (5), Structural (7) & Behavioral (10) | Custom UML Diagrams, Flows & JS / PHP / C Code',
  },
  goal: {
    bn: 'এই অধ্যায়ের লক্ষ্য: Refactoring.Guru-এর সম্পূর্ণ ২২টি classic Design Pattern সহজ বাংলা ও Professional English-এ নিজের ভাষায় বোঝানো—কোন pattern কোন সমস্যার সমাধান করে, কীভাবে কাজ করে, UML structure কেমন এবং JavaScript, PHP ও C-তে কীভাবে প্রয়োগ করা যায়।',
    en: 'Goal of this chapter: Teach all 22 classic Design Patterns strictly grounded in Refactoring.Guru—explaining what problem each solves, how it works step by step, its UML structure, real-life analogies, and JavaScript, PHP, and C implementations.',
  },
  introCards: [
    {
      id: 'what-is-pattern',
      title: {
        bn: 'Design Pattern কী?',
        en: 'What is a Design Pattern?',
      },
      body: {
        bn: 'Design Pattern হলো software design-এ বারবার আসা সমস্যার পরীক্ষিত ও সাধারণ সমাধানের একটি blueprint। এটি কোনো copy-paste করার ready function বা library নয়; বরং নিজের project-এর প্রয়োজন অনুযায়ী কাস্টমাইজ করার একটি নকশা। Algorithm-এর মতো নির্দিষ্ট step-by-step recipe নয়, বরং উচ্চ-স্তরের সমাধানের ধারণা।',
        en: 'A design pattern is a reusable blueprint for a recurring software design problem. Unlike a library or ready-made function, you do not copy and paste it verbatim; you adapt the concept to fit your own codebase. Unlike an algorithm, which gives exact steps to reach a result, a pattern describes a higher-level structural approach.',
      },
    },
    {
      id: 'why-learn',
      title: {
        bn: 'কেন Design Pattern শেখা জরুরি?',
        en: 'Why Learn Design Patterns?',
      },
      body: {
        bn: 'অনেক developer pattern-এর নাম না জেনেও কাজ চালান, এমনকি অজান্তেই কিছু pattern ব্যবহার করেন। কিন্তু এগুলো জানা থাকলে দুটি বড় সুবিধা পাওয়া যায়: (১) OOP নীতিগুলোর ওপর ভিত্তি করে পরীক্ষিত সমাধানের toolkit তৈরি হয়, এবং (২) team-এর সবার মধ্যে একটি সাধারণ ভাষা তৈরি হয়—যেমন বড় ব্যাখ্যার বদলে বলা যায় "এখানে Factory বা Strategy ব্যবহার করি"।',
        en: 'Developers can work for years without formally learning patterns, and sometimes apply them unknowingly. Learning them intentionally gives you two clear advantages: a proven toolkit grounded in object-oriented design principles, and a shared vocabulary so teammates can communicate complex design choices briefly.',
      },
    },
    {
      id: 'classification',
      title: {
        bn: 'Pattern-এর শ্রেণিবিন্যাস (Classification)',
        en: 'How Patterns Are Classified',
      },
      body: {
        bn: 'জটিলতা ও ব্যাপ্তি অনুযায়ী সবচেয়ে নিচের স্তরে থাকে Idioms (একক ভাষায় সীমাবদ্ধ), আর সর্বোচ্চ স্তরে থাকে Architectural patterns (পুরো application-এর কাঠামো)। মাঝের স্তরে এই ২২টি Classic Pattern তাদের উদ্দেশ্য (intent) অনুযায়ী তিন ভাগে ভাগ করা হয়: Creational (object তৈরি), Structural (object ও class সংযোজন) এবং Behavioral (দায়িত্ব ও যোগাযোগ)।',
        en: 'Patterns vary in scope: idioms are low-level tricks tied to a single language, while architectural patterns organize an entire system. Between them sit these 22 classic patterns, grouped by intent into three families: Creational (object creation), Structural (assembling objects and classes), and Behavioral (algorithms and responsibility flow).',
      },
    },
  ],
};

export const DESIGN_PATTERN_CATEGORIES = [
  {
    id: 'creational',
    label: {
      bn: 'Creational Patterns',
      en: 'Creational Patterns',
    },
    shortLabel: {
      bn: 'Creational',
      en: 'Creational',
    },
    count: 5,
    description: {
      bn: 'এগুলো object তৈরির বিভিন্ন কৌশল দেয়, যা existing code-এর reuse ও flexibility বাড়ায় এবং object creation-এর জটিলতা আলাদা রাখে।',
      en: 'Creational design patterns provide flexible object-creation mechanisms that increase reuse of existing code and decouple construction details.',
    },
  },
  {
    id: 'structural',
    label: {
      bn: 'Structural Patterns',
      en: 'Structural Patterns',
    },
    shortLabel: {
      bn: 'Structural',
      en: 'Structural',
    },
    count: 7,
    description: {
      bn: 'এগুলো দেখায় কীভাবে ছোট object ও class-গুলোকে একসাথে জুড়ে বড় কাঠামো তৈরি করা যায়, যাতে কাঠামোটি নমনীয় ও কার্যকর থাকে।',
      en: 'Structural design patterns explain how to assemble objects and classes into larger structures while keeping them flexible and efficient.',
    },
  },
  {
    id: 'behavioral',
    label: {
      bn: 'Behavioral Patterns',
      en: 'Behavioral Patterns',
    },
    shortLabel: {
      bn: 'Behavioral',
      en: 'Behavioral',
    },
    count: 10,
    description: {
      bn: 'এগুলো algorithm এবং একাধিক object-এর মধ্যে দায়িত্ব বণ্টন ও যোগাযোগের নিরাপদ উপায় নির্ধারণ করে।',
      en: 'Behavioral design patterns focus on algorithms, object collaboration, and clean assignment of responsibilities between objects.',
    },
  },
];
