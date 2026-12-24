import { PARTS } from './documentaryData.js';
import { ALL_DESIGN_PATTERNS } from '../topics/design-patterns/data/index.js';
import { LARAVEL_UPCOMING_TOPIC } from '../topics/laravel-architecture/meta.js';

export const KNOWLEDGE_AREAS = [
  {
    id: 'oop-solid',
    icon: 'blocks',
    status: 'active',
    title: { bn: 'OOP ও SOLID Principles', en: 'OOP & SOLID Principles' },
    desc: {
      bn: 'OOP-এর মূল ধারণা, Four Pillars, Relationships এবং SOLID Principles (SRP, OCP, LSP, ISP, DIP) একসাথে সাজানো।',
      en: 'Core OOP concepts, Four Pillars, Relationships, and all five SOLID Principles unified in one structured track.',
    },
    meta: { bn: '৬টি মডিউল, ৩৪টি টপিক', en: '6 Modules, 34 Topics' },
    target: { hubId: 'oop' },
  },
  {
    id: 'design-patterns',
    icon: 'compass',
    status: 'active',
    title: { bn: 'Design Patterns', en: 'Design Patterns' },
    desc: {
      bn: 'Creational, Structural ও Behavioral শ্রেণির ২২টি classic pattern, প্রতিটির UML diagram ও Before/After কোডসহ।',
      en: 'All 22 classic Creational, Structural, and Behavioral patterns with custom SVG UML diagrams and real code.',
    },
    meta: { bn: '২২টি প্যাটার্ন', en: '22 Patterns' },
    target: { partId: 'part-07' },
  },
  {
    id: 'software-architecture',
    icon: 'landmark',
    status: 'active',
    title: { bn: 'Software Architecture', en: 'Software Architecture' },
    desc: {
      bn: 'Layered, MVC, Clean, Hexagonal, Monolith বনাম Microservices এবং DDD বাস্তব উদাহরণ ও interview Q&A সহ।',
      en: 'Layered, MVC, Clean, Hexagonal, Monolith vs Microservices, and DDD with interview Q&A and roadmap.',
    },
    meta: { bn: '১৮টি Q&A ও রোডম্যাপ', en: '18 Q&A & Roadmap' },
    target: { partId: 'part-08' },
  },
  {
    id: 'nestjs-architecture',
    icon: 'server',
    status: 'active',
    title: { bn: 'NestJS Architecture', en: 'NestJS Architecture' },
    desc: {
      bn: 'Modules, providers, Dependency Injection, ১২-ধাপের request lifecycle, folder structure ও execution flow।',
      en: 'Modules, providers, Dependency Injection, 12-step request lifecycle, folder structure, and execution flow.',
    },
    meta: { bn: '১৩টি পার্ট, ২০টি Q&A', en: '13 Parts, 20 Q&A' },
    target: { partId: 'part-09' },
  },
  LARAVEL_UPCOMING_TOPIC,
];

export const FUTURE_DOMAINS = [
  {
    id: 'frontend-engineering',
    icon: 'layout',
    title: { bn: 'Frontend Engineering', en: 'Frontend Engineering' },
    desc: {
      bn: 'React, Next.js, Rendering, State Management, Performance।',
      en: 'React, Next.js, Rendering, State Management, Performance.',
    },
  },
  {
    id: 'backend-engineering',
    icon: 'server',
    title: { bn: 'Backend Engineering', en: 'Backend Engineering' },
    desc: {
      bn: 'Node.js, Express, NestJS internals, Laravel internals, API Engineering।',
      en: 'Node.js, Express, NestJS internals, Laravel internals, API Engineering.',
    },
  },
  {
    id: 'database-engineering',
    icon: 'database',
    title: { bn: 'Database Engineering', en: 'Database Engineering' },
    desc: {
      bn: 'SQL, NoSQL, Indexing, Transactions, Query Optimization।',
      en: 'SQL, NoSQL, Indexing, Transactions, Query Optimization.',
    },
  },
  {
    id: 'api-integration',
    icon: 'webhook',
    title: { bn: 'API & Integration Engineering', en: 'API & Integration Engineering' },
    desc: {
      bn: 'REST, Authentication, OAuth, Webhooks, API Security।',
      en: 'REST, Authentication, OAuth, Webhooks, API Security.',
    },
  },
  {
    id: 'distributed-systems',
    icon: 'network',
    title: { bn: 'Distributed Systems', en: 'Distributed Systems' },
    desc: {
      bn: 'Redis, Message Queues, Event-driven Architecture, Concurrency।',
      en: 'Redis, Message Queues, Event-driven Architecture, Concurrency.',
    },
  },
  {
    id: 'testing-quality',
    icon: 'checkcircle',
    title: { bn: 'Testing & Quality Engineering', en: 'Testing & Quality Engineering' },
    desc: {
      bn: 'Unit, Integration, E2E, Automation, QA।',
      en: 'Unit, Integration, E2E, Automation, QA.',
    },
  },
  {
    id: 'devops-cloud',
    icon: 'container',
    title: { bn: 'DevOps & Cloud Engineering', en: 'DevOps & Cloud Engineering' },
    desc: {
      bn: 'Docker, CI/CD, Linux, Nginx, Cloud Deployment।',
      en: 'Docker, CI/CD, Linux, Nginx, Cloud Deployment.',
    },
  },
  {
    id: 'ai-engineering',
    icon: 'cpu',
    title: { bn: 'AI Engineering', en: 'AI Engineering' },
    desc: {
      bn: 'LLM, RAG, Agents, Tool Calling, MCP।',
      en: 'LLM, RAG, Agents, Tool Calling, MCP.',
    },
  },
];

export const FEATURED_ARTICLES = [
  {
    id: 'nestjs-architecture',
    visual: 'backend',
    coverLabel: { bn: 'NestJS', en: 'NestJS' },
    coverSub: { bn: 'আর্কিটেকচার', en: 'Architecture' },
    category: { bn: 'ব্যাকএন্ড', en: 'Backend' },
    title: {
      bn: 'NestJS Architecture: সম্পূর্ণ ডিপ ডাইভ',
      en: 'NestJS Architecture: A Complete Deep Dive',
    },
    excerpt: {
      bn: 'Modules, providers, DI/IoC container এবং ১২ ধাপের request lifecycle সহজভাবে বুঝুন।',
      en: 'Understand modules, providers, DI/IoC, and the 12-step request lifecycle clearly.',
    },
    duration: { bn: '৩৫ মিনিট', en: '35 min read' },
    target: { partId: 'part-09' },
  },
  {
    id: 'clean-architecture',
    visual: 'rings',
    coverLabel: { bn: 'Clean', en: 'Clean' },
    coverSub: { bn: 'আর্কিটেকচার', en: 'Architecture' },
    category: { bn: 'আর্কিটেকচার', en: 'Architecture' },
    title: {
      bn: 'Clean ও Hexagonal Architecture উদাহরণসহ',
      en: 'Clean & Hexagonal Architecture Explained',
    },
    excerpt: {
      bn: 'Layered, MVC, Clean, DDD এবং Monolith vs Microservices বাস্তব trade-off সহ তুলনা।',
      en: 'Compare Layered, MVC, Clean, DDD, and Monolith vs Microservices trade-offs.',
    },
    duration: { bn: '১৮ মিনিট', en: '18 min read' },
    target: { partId: 'part-08', hash: 'arch-part-b' },
  },
  {
    id: 'solid-principles',
    visual: 'layers',
    coverLabel: { bn: 'SOLID', en: 'SOLID' },
    coverSub: { bn: 'নীতিমালা', en: 'Principles' },
    category: { bn: 'সফটওয়্যার ডিজাইন', en: 'Software Design' },
    title: {
      bn: 'SOLID Principles: বাস্তব উদাহরণসহ ব্যাখ্যা',
      en: 'SOLID Principles Explained with Examples',
    },
    excerpt: {
      bn: 'একটি shopping-cart গল্পের মাধ্যমে SRP, OCP, LSP, ISP ও DIP কোডসহ শিখুন।',
      en: 'Learn SRP, OCP, LSP, ISP, and DIP through one consistent JS, PHP, and C story.',
    },
    duration: { bn: '১৬ মিনিট', en: '16 min read' },
    target: { partId: 'part-06' },
  },
  {
    id: 'design-patterns-guide',
    visual: 'factory',
    coverLabel: { bn: '২২', en: '22' },
    coverSub: { bn: 'প্যাটার্নস', en: 'Patterns' },
    category: { bn: 'ডিজাইন প্যাটার্নস', en: 'Design Patterns' },
    title: {
      bn: 'Factory Method ও ২২টি Classic Design Pattern',
      en: 'Factory Method & 22 Classic Design Patterns',
    },
    excerpt: {
      bn: 'Custom SVG UML diagram, Before/After comparison এবং JS, PHP ও C কোডসহ catalog।',
      en: 'Explore Creational, Structural, and Behavioral patterns with UML and real code.',
    },
    duration: { bn: '১৪ মিনিট', en: '14 min read' },
    target: { partId: 'part-07', patternSlug: 'factory-method' },
  },
  {
    id: 'laravel-architecture-article',
    visual: 'layers',
    coverLabel: { bn: 'Laravel', en: 'Laravel' },
    coverSub: { bn: 'আর্কিটেকচার', en: 'Architecture' },
    category: { bn: 'PHP ব্যাকএন্ড', en: 'PHP Backend' },
    title: {
      bn: 'Laravel 13 Complete Architecture গাইড',
      en: 'Laravel 13 Complete Architecture Guide',
    },
    excerpt: {
      bn: 'MVC + Layered design, ১৫-ধাপের request lifecycle, REST API flow, security checklist ও deployment।',
      en: 'MVC + Layered design, 15-step request lifecycle, REST API flow, security checklist, and deployment.',
    },
    duration: { bn: '৪৫ মিনিট', en: '45 min read' },
    target: { partId: 'part-10' },
  },
];

export const FEATURED_TUTORIALS = FEATURED_ARTICLES;

export const LEARNING_ROADMAPS = [
  {
    id: 'backend-roadmap',
    icon: 'server',
    level: { bn: 'শুরু থেকে অ্যাডভান্সড', en: 'Beginner to Advanced' },
    title: { bn: 'ব্যাকএন্ড ইঞ্জিনিয়ারিং রোডম্যাপ', en: 'Backend Engineering Roadmap' },
    desc: {
      bn: 'মৌলিক ধারণা থেকে প্রোডাকশন-রেডি NestJS ব্যাকএন্ড ও সিস্টেম ডিজাইন পর্যন্ত গোছানো ধাপ।',
      en: 'A structured path from programming fundamentals to NestJS backends and system architecture.',
    },
    steps: [
      { bn: 'মূল ভিত্তি', en: 'Fundamentals' },
      { bn: 'OOP ও SOLID', en: 'OOP & SOLID' },
      { bn: 'NestJS', en: 'NestJS' },
      { bn: 'আর্কিটেকচার', en: 'Architecture' },
      { bn: 'প্রজেক্ট', en: 'Capstone' },
    ],
    target: { partId: 'part-09', hash: 'nest-part-12' },
  },
  {
    id: 'design-roadmap',
    icon: 'compass',
    level: { bn: 'সাজানো ট্র্যাক', en: 'Structured Track' },
    title: { bn: 'সফটওয়্যার ডিজাইন ও আর্কিটেকচার পাথ', en: 'Software Design & Architecture Path' },
    desc: {
      bn: 'রক্ষণাবেক্ষণযোগ্য কোডবেস তৈরি করতে core OOP, SOLID নীতিমালা, ২২টি প্যাটার্ন এবং DDD একসাথে শিখুন।',
      en: 'Master clean abstractions across Core OOP, SOLID, 22 Design Patterns, and Clean Architecture.',
    },
    steps: [
      { bn: 'মূল OOP', en: 'Core OOP' },
      { bn: 'SOLID', en: 'SOLID' },
      { bn: 'প্যাটার্নস', en: 'Patterns' },
      { bn: 'Clean ও DDD', en: 'Clean & DDD' },
    ],
    target: { hubId: 'oop' },
  },
];

export const DEVELOPER_RESOURCES = [
  {
    id: 'nestjs-lifecycle-sheet',
    icon: 'workflow',
    kind: { bn: 'চিটশিট', en: 'Cheatsheet' },
    title: { bn: 'NestJS ১২-ধাপের রিকোয়েস্ট লাইফসাইকেল', en: 'NestJS 12-Step Request Lifecycle' },
    desc: {
      bn: 'Middleware থেকে Guard, Interceptor, Pipe, Service, Repository ও Response পর্যন্ত flow।',
      en: 'Visual execution order from Middleware through Guards, Pipes, Services, and Filters.',
    },
    target: { partId: 'part-09', hash: 'nest-part-3' },
  },
  {
    id: 'patterns-uml-ref',
    icon: 'shapes',
    kind: { bn: 'রেফারেন্স', en: 'Reference' },
    title: { bn: '২২টি ডিজাইন প্যাটার্ন UML রেফারেন্স', en: '22 Design Patterns UML Reference' },
    desc: {
      bn: 'Creational, Structural ও Behavioral pattern-এর custom SVG UML ও Before/After কোড।',
      en: 'Browse all 22 classic patterns with custom SVG UML diagrams and comparisons.',
    },
    target: { partId: 'part-07' },
  },
  {
    id: 'interview-bank',
    icon: 'filetext',
    kind: { bn: 'ইন্টারভিউ ব্যাংক', en: 'Interview Bank' },
    title: { bn: '৩৮টি ব্যাকএন্ড ও আর্কিটেকচার প্রশ্নোত্তর', en: '38 Backend & Architecture Q&A' },
    desc: {
      bn: 'NestJS (২০টি) ও Software Architecture (১৮টি) beginner থেকে advanced প্রশ্নোত্তর।',
      en: 'Searchable interview Q&A covering NestJS (20) and Software Architecture (18).',
    },
    target: { partId: 'part-09', hash: 'nest-part-11' },
  },
  {
    id: 'ecommerce-capstone',
    icon: 'boxes',
    kind: { bn: 'প্রজেক্ট ব্লুপ্রিন্ট', en: 'Blueprint' },
    title: { bn: 'ই-কমার্স ব্যাকএন্ড ক্যাপস্টোন প্রজেক্ট', en: 'E-Commerce Backend Capstone' },
    desc: {
      bn: '১০টি module, ১৫টি required feature checklist ও recommended backend tech stack।',
      en: 'Production-oriented blueprint with 10 modules, 15 features, and stack breakdown.',
    },
    target: { partId: 'part-09', hash: 'nest-part-12' },
  },
  {
    id: 'arch-glossary',
    icon: 'bookopen',
    kind: { bn: 'গ্লসারি', en: 'Glossary' },
    title: { bn: 'সফটওয়্যার আর্কিটেকচার গ্লসারি', en: 'Software Architecture Glossary' },
    desc: {
      bn: 'Coupling, Cohesion, DI, IoC, Ports & Adapters এবং DDD সম্পর্কিত মূল পরিভাষা।',
      en: 'Quick definitions for Coupling, Cohesion, DI, IoC, Ports & Adapters, and DDD.',
    },
    target: { partId: 'part-08', hash: 'arch-glossary' },
  },
  {
    id: 'multilang-oop-ref',
    icon: 'code',
    kind: { bn: 'কোড গাইড', en: 'Code Guide' },
    title: { bn: 'JS, PHP ও C মাল্টি-ল্যাঙ্গুয়েজ রেফারেন্স', en: 'JS, PHP & C Multi-Language Reference' },
    desc: {
      bn: 'একই Four Pillars ধারণা JavaScript, PHP 8+ এবং C ভাষায় পাশাপাশি তুলনা করুন।',
      en: 'Compare Encapsulation, Abstraction, Inheritance, and Polymorphism across 3 languages.',
    },
    target: { partId: 'part-04' },
  },
];

// Active documentation handbooks aligned with the 4 primary learning sections
export const HUB_CATEGORIES = [
  {
    id: 'oop-solid',
    status: 'active',
    order: 1,
    icon: 'blocks',
    title: {
      bn: 'OOP & SOLID Principles',
      en: 'OOP & SOLID Principles',
    },
    description: {
      bn: 'OOP fundamentals, AI যুগের দৃষ্টিভঙ্গি, Four Pillars, Relationships এবং ৫টি SOLID নীতিমালা এক ট্র্যাকে।',
      en: 'Classes, the Four Pillars, object relationships, and all five SOLID Principles in one unified track.',
    },
    meta: {
      bn: '৬টি মডিউল, ৩৪টি টপিক',
      en: '6 Modules, 34 Topics',
    },
    level: {
      bn: 'মৌলিক ভিত্তি',
      en: 'Foundations',
    },
    primaryTarget: { hubId: 'oop' },
    topics: [
      {
        label: { bn: 'Part 01: Understanding OOP', en: 'Part 01: Understanding OOP' },
        target: { partId: 'part-01' },
      },
      {
        label: { bn: 'Part 04: The Four Pillars', en: 'Part 04: The Four Pillars' },
        target: { partId: 'part-04' },
      },
      {
        label: { bn: 'Part 06: SOLID Principles', en: 'Part 06: SOLID Principles' },
        target: { partId: 'part-06' },
      },
    ],
  },
  {
    id: 'design-patterns',
    status: 'active',
    order: 2,
    icon: 'compass',
    title: {
      bn: 'Design Patterns',
      en: 'Design Patterns',
    },
    description: {
      bn: 'Refactoring.Guru অনুসরণে ২২টি classic pattern, প্রতিটির SVG UML diagram ও Before/After কোড।',
      en: 'All 22 classic patterns with custom SVG UML diagrams, flow visuals, and Before/After code.',
    },
    meta: {
      bn: 'Part 07, 22 Pattern',
      en: 'Part 07, 22 Patterns',
    },
    level: {
      bn: 'SVG UML সহ',
      en: 'With SVG UML',
    },
    primaryTarget: { partId: 'part-07' },
    topics: [
      {
        label: { bn: 'Creational Patterns (5)', en: 'Creational Patterns (5)' },
        target: { partId: 'part-07', hash: 'cat-creational' },
      },
      {
        label: { bn: 'Structural Patterns (7)', en: 'Structural Patterns (7)' },
        target: { partId: 'part-07', hash: 'cat-structural' },
      },
      {
        label: { bn: 'Behavioral Patterns (10)', en: 'Behavioral Patterns (10)' },
        target: { partId: 'part-07', hash: 'cat-behavioral' },
      },
    ],
  },
  {
    id: 'software-architecture',
    status: 'active',
    order: 3,
    icon: 'landmark',
    title: {
      bn: 'Software Architecture',
      en: 'Software Architecture',
    },
    description: {
      bn: 'Layered, MVC, Clean, Hexagonal, Monolith vs Microservices, DDD, ১৮টি Interview Q&A ও capstone গাইড।',
      en: 'Layered, MVC, Clean, Hexagonal, DDD, 18 interview Q&A, a 4-week roadmap, and capstone.',
    },
    meta: {
      bn: 'Part 08, 18 Q&A',
      en: 'Part 08, 18 Q&A',
    },
    level: {
      bn: 'সিস্টেম ডিজাইন',
      en: 'System Design',
    },
    primaryTarget: { partId: 'part-08' },
    topics: [
      {
        label: { bn: 'Advanced OOP (Coupling, DI)', en: 'Advanced OOP (Coupling, DI)' },
        target: { partId: 'part-08', hash: 'arch-part-a' },
      },
      {
        label: { bn: 'Layered, MVC, Clean & DDD', en: 'Layered, MVC, Clean & DDD' },
        target: { partId: 'part-08', hash: 'arch-part-b' },
      },
      {
        label: { bn: 'Top 18 Interview Questions', en: 'Top 18 Interview Questions' },
        target: { partId: 'part-08', hash: 'arch-interview' },
      },
    ],
  },
  {
    id: 'nestjs-architecture',
    status: 'active',
    order: 4,
    icon: 'server',
    title: {
      bn: 'NestJS Architecture',
      en: 'NestJS Architecture',
    },
    description: {
      bn: 'TypeScript backend architecture, folder structure, request lifecycle, DI/IoC, CQRS ও ২০টি interview Q&A।',
      en: 'Modular folders, 12-step request lifecycle, DI/IoC, CQRS, Clean Architecture, and 20 Q&A.',
    },
    meta: {
      bn: 'Part 09, 13 পার্ট',
      en: 'Part 09, 13 Parts',
    },
    level: {
      bn: 'ব্যাকএন্ড ট্র্যাক',
      en: 'Backend Track',
    },
    primaryTarget: { partId: 'part-09' },
    topics: [
      {
        label: { bn: 'Folder Structure & Modules', en: 'Folder Structure & Modules' },
        target: { partId: 'part-09', hash: 'nest-part-2' },
      },
      {
        label: { bn: 'Request Lifecycle (12 Steps)', en: 'Request Lifecycle (12 Steps)' },
        target: { partId: 'part-09', hash: 'nest-part-3' },
      },
      {
        label: { bn: 'DI, IoC & 20 Interview Q&A', en: 'DI, IoC & 20 Interview Q&A' },
        target: { partId: 'part-09', hash: 'nest-part-11' },
      },
    ],
  },
  {
    id: 'laravel-architecture',
    status: 'active',
    order: 5,
    icon: 'layers',
    title: {
      bn: 'Laravel Architecture',
      en: 'Laravel Architecture',
    },
    description: {
      bn: 'Laravel 13-এর MVC + Layered Architecture, ১৫-ধাপের request lifecycle, REST API flow, security ও deployment।',
      en: 'Laravel 13 MVC + Layered Architecture, 15-step request lifecycle, REST API flow, security, and deployment.',
    },
    meta: {
      bn: 'Part 10, 18 পার্ট',
      en: 'Part 10, 18 Parts',
    },
    level: {
      bn: 'PHP ব্যাকএন্ড',
      en: 'PHP Backend',
    },
    primaryTarget: { partId: 'part-10' },
    topics: [
      {
        label: { bn: 'MVC & Layered Architecture', en: 'MVC & Layered Architecture' },
        target: { partId: 'part-10', hash: 'laravel-part-03' },
      },
      {
        label: { bn: '15-Step Request Lifecycle', en: '15-Step Request Lifecycle' },
        target: { partId: 'part-10', hash: 'laravel-part-04' },
      },
      {
        label: { bn: 'REST API Flow & Security', en: 'REST API Flow & Security' },
        target: { partId: 'part-10', hash: 'laravel-part-09' },
      },
    ],
  },
];

export function buildGlobalSearchIndex() {
  const entries = [];

  for (const part of PARTS) {
    if (part.topics && part.topics.length > 0) {
      for (const topic of part.topics) {
        entries.push({
          id: `${part.id}-${topic.id}`,
          badge: part.partCode,
          titleBn: topic.titleBn,
          titleEn: topic.titleEn,
          snippetBn: topic.explanation?.bn || '',
          snippetEn: topic.explanation?.en || '',
          target: { partId: part.id, hash: topic.id },
        });
      }
    }
  }

  for (const pat of ALL_DESIGN_PATTERNS) {
    entries.push({
      id: `pat-${pat.slug}`,
      badge: `Pattern ${String(pat.number).padStart(2, '0')}`,
      titleBn: pat.name.bn,
      titleEn: pat.name.en,
      snippetBn: pat.shortSummary.bn,
      snippetEn: pat.shortSummary.en,
      target: { partId: 'part-07', patternSlug: pat.slug },
    });
  }

  const archSections = [
    { id: 'arch-part-a', titleBn: 'Advanced OOP (Coupling, Cohesion, DI, IoC)', titleEn: 'Advanced OOP (Coupling, Cohesion, DI, IoC)' },
    { id: 'arch-part-b', titleBn: 'Software Architecture (Layered, MVC, Clean, Hexagonal, DDD)', titleEn: 'Software Architecture (Layered, MVC, Clean, Hexagonal, DDD)' },
    { id: 'arch-interview', titleBn: 'Top 18 Architecture Interview Questions', titleEn: 'Top 18 Architecture Interview Questions' },
    { id: 'arch-roadmap', titleBn: '4-Week Practical Learning Roadmap', titleEn: '4-Week Practical Learning Roadmap' },
    { id: 'arch-capstone', titleBn: 'Mini E-commerce Backend Capstone Project', titleEn: 'Mini E-commerce Backend Capstone Project' },
    { id: 'arch-glossary', titleBn: 'Architecture Glossary (Key Terms)', titleEn: 'Architecture Glossary (Key Terms)' },
  ];

  for (const s of archSections) {
    entries.push({
      id: s.id,
      badge: 'PART 08',
      titleBn: s.titleBn,
      titleEn: s.titleEn,
      snippetBn: 'Advanced OOP ও Software Architecture',
      snippetEn: 'Advanced OOP & Software Architecture',
      target: { partId: 'part-08', hash: s.id },
    });
  }

  for (const part of PARTS) {
    if (part.isStructuredGuide && part.sections) {
      for (const sec of part.sections) {
        entries.push({
          id: `${part.id}-${sec.id}`,
          badge: part.partCode,
          titleBn: sec.title.bn,
          titleEn: sec.title.en,
          snippetBn: sec.shortLabel.bn,
          snippetEn: sec.shortLabel.en,
          target: { partId: part.id, hash: sec.id },
        });
        if (sec.topics) {
          for (const top of sec.topics) {
            entries.push({
              id: `${part.id}-${top.id}`,
              badge: part.partCode,
              titleBn: top.heading.bn,
              titleEn: top.heading.en,
              snippetBn: sec.shortLabel.bn,
              snippetEn: sec.shortLabel.en,
              target: { partId: part.id, hash: top.id },
            });
          }
        }
      }
    }
  }

  return entries;
}
