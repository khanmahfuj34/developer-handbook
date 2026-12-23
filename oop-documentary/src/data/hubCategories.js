import { PARTS } from './documentaryData.js';
import { ALL_DESIGN_PATTERNS } from './patterns/index.js';

export const KNOWLEDGE_AREAS = [
  {
    id: 'programming',
    icon: 'code',
    status: 'active',
    title: { bn: 'প্রোগ্রামিং ও সিএস', en: 'Programming & CS' },
    desc: {
      bn: 'ল্যাঙ্গুয়েজ ফান্ডামেন্টালস, OOP, সমস্যা সমাধান ও মূল ধারণা।',
      en: 'Languages, core abstractions, problem solving, and CS foundations.',
    },
    target: { partId: 'part-01' },
  },
  {
    id: 'frontend',
    icon: 'layout',
    status: 'planned',
    title: { bn: 'ফ্রন্টএন্ড ডেভেলপমেন্ট', en: 'Frontend Development' },
    desc: {
      bn: 'React, সেমান্টিক HTML, আধুনিক CSS, স্টেট ও ওয়েব পারফরম্যান্স।',
      en: 'React, semantic HTML, CSS architecture, state, and performance.',
    },
  },
  {
    id: 'backend',
    icon: 'server',
    status: 'active',
    title: { bn: 'ব্যাকএন্ড ডেভেলপমেন্ট', en: 'Backend Development' },
    desc: {
      bn: 'Node.js, NestJS, API ডিজাইন, মিডলওয়্যার, DI ও রিকোয়েস্ট লাইফসাইকেল।',
      en: 'Node.js, NestJS, APIs, middleware, DI, and request lifecycle.',
    },
    target: { partId: 'part-09' },
  },
  {
    id: 'database',
    icon: 'database',
    status: 'planned',
    title: { bn: 'ডাটাবেস ইঞ্জিনিয়ারিং', en: 'Database Engineering' },
    desc: {
      bn: 'SQL, NoSQL, স্কিমা মডেলিং, ইনডেক্সিং ও ট্রানজেকশন।',
      en: 'SQL, NoSQL, schema modeling, indexing, and transactions.',
    },
  },
  {
    id: 'architecture',
    icon: 'landmark',
    status: 'active',
    title: { bn: 'সফটওয়্যার আর্কিটেকচার', en: 'Software Architecture' },
    desc: {
      bn: 'Layered, MVC, Clean, Hexagonal, DDD ও রক্ষণাবেক্ষণযোগ্য ডিজাইন।',
      en: 'Layered, MVC, Clean, Hexagonal, DDD, and SOLID design.',
    },
    target: { partId: 'part-08' },
  },
  {
    id: 'system-design',
    icon: 'network',
    status: 'active',
    title: { bn: 'সিস্টেম ডিজাইন', en: 'System Design' },
    desc: {
      bn: 'Monolith বনাম Microservices, CQRS, ইভেন্ট ও স্কেলেবল সিস্টেম।',
      en: 'Monolith vs Microservices, CQRS, events, and scalability.',
    },
    target: { partId: 'part-08', hash: 'arch-part-b' },
  },
  {
    id: 'devops',
    icon: 'container',
    status: 'planned',
    title: { bn: 'ডেভঅপস ও ক্লাউড', en: 'DevOps & Cloud' },
    desc: {
      bn: 'Docker, CI/CD পাইপলাইন, ডিপ্লয়মেন্ট ও অবজারভেবিলিটি।',
      en: 'Docker, CI/CD pipelines, deployments, and observability.',
    },
  },
  {
    id: 'cybersecurity',
    icon: 'lock',
    status: 'planned',
    title: { bn: 'সাইবার সিকিউরিটি', en: 'Cybersecurity' },
    desc: {
      bn: 'ওয়েব সিকিউরিটি, অথেনটিকেশন, ইনপুট ভ্যালিডেশন ও OWASP মূলনীতি।',
      en: 'Web security, authentication, validation, and OWASP basics.',
    },
  },
  {
    id: 'ai',
    icon: 'cpu',
    status: 'active',
    title: { bn: 'এআই ইঞ্জিনিয়ারিং', en: 'AI Engineering' },
    desc: {
      bn: 'AI যুগের সফটওয়্যার ইঞ্জিনিয়ারিং, কোড রিভিউ ও ডিজাইন জাজমেন্ট।',
      en: 'AI-era engineering, reviewing generated code, and core rigor.',
    },
    target: { partId: 'part-02' },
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
    target: { partId: 'part-01' },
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

// Active documentation handbooks (ordered to lead with broad engineering tracks)
export const HUB_CATEGORIES = [
  {
    id: 'nestjs-architecture',
    status: 'active',
    order: 1,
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
    id: 'software-architecture',
    status: 'active',
    order: 2,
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
    id: 'design-patterns',
    status: 'active',
    order: 3,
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
    id: 'solid-principles',
    status: 'active',
    order: 4,
    icon: 'shield',
    title: {
      bn: 'SOLID Principles',
      en: 'SOLID Principles',
    },
    description: {
      bn: 'একটি ধারাবাহিক shopping-cart গল্পে SRP, OCP, LSP, ISP ও DIP, প্রতিটির JS, C ও PHP উদাহরণসহ।',
      en: 'Five maintainability principles taught through one story with JS, PHP, and C examples.',
    },
    meta: {
      bn: 'Part 06, 5 Principle',
      en: 'Part 06, 5 Principles',
    },
    level: {
      bn: 'ব্যবহারিক গাইড',
      en: 'Practical Guide',
    },
    primaryTarget: { partId: 'part-06' },
    topics: [
      {
        label: { bn: 'S: Single Responsibility (SRP)', en: 'S: Single Responsibility (SRP)' },
        target: { partId: 'part-06', hash: 'p6-t1' },
      },
      {
        label: { bn: 'O: Open/Closed (OCP)', en: 'O: Open/Closed (OCP)' },
        target: { partId: 'part-06', hash: 'p6-t2' },
      },
      {
        label: { bn: 'D: Dependency Inversion (DIP)', en: 'D: Dependency Inversion (DIP)' },
        target: { partId: 'part-06', hash: 'p6-t5' },
      },
    ],
  },
  {
    id: 'oop-core',
    status: 'active',
    order: 5,
    icon: 'blocks',
    title: {
      bn: 'OOP Core Concepts',
      en: 'OOP Core Concepts',
    },
    description: {
      bn: 'OOP fundamentals, AI যুগে core rigor, Class/Object, Four Pillars এবং object relationships।',
      en: 'Core programming foundations covering classes, the Four Pillars, and object relationships.',
    },
    meta: {
      bn: '5 পার্ট, 29 টপিক',
      en: '5 Parts, 29 Topics',
    },
    level: {
      bn: 'মৌলিক ভিত্তি',
      en: 'Foundations',
    },
    primaryTarget: { partId: 'part-01' },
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
        label: { bn: 'Part 05: Relationships & Coupling', en: 'Part 05: Relationships & Coupling' },
        target: { partId: 'part-05' },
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
