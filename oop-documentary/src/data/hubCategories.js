import { PARTS } from './documentaryData.js';
import { ALL_DESIGN_PATTERNS } from './patterns/index.js';

export const HUB_STATS = [
  {
    id: 'tracks',
    icon: 'layers',
    value: '5',
    title: { bn: 'মূল লার্নিং ট্র্যাক', en: 'Core Learning Tracks' },
    sub: { bn: 'OOP থেকে NestJS Backend', en: 'OOP to NestJS Backend' },
  },
  {
    id: 'topics',
    icon: 'code',
    value: '74',
    title: { bn: 'বিস্তারিত টপিক', en: 'In-depth Topics' },
    sub: { bn: 'Part 01 থেকে Part 09', en: 'Parts 01 through 09' },
  },
  {
    id: 'patterns',
    icon: 'shapes',
    value: '22',
    title: { bn: 'ডিজাইন প্যাটার্ন', en: 'Design Patterns' },
    sub: { bn: 'SVG UML ও কোডসহ', en: 'With SVG UML & code' },
  },
  {
    id: 'architecture',
    icon: 'compass',
    value: '38',
    title: { bn: 'ইন্টারভিউ Q&A', en: 'Interview Q&A' },
    sub: { bn: 'Architecture ও NestJS', en: 'Architecture & NestJS' },
  },
];

export const HUB_CATEGORIES = [
  {
    id: 'oop-core',
    status: 'active',
    order: 1,
    icon: 'blocks',
    title: {
      bn: 'OOP Core Concepts',
      en: 'OOP Core Concepts',
    },
    description: {
      bn: 'OOP কী, AI যুগে fundamentals কেন জরুরি, Class/Object, Four Pillars এবং relationships সহজ বাংলা ও English-এ শিখুন।',
      en: 'Build a strong foundation across OOP basics, AI-era engineering, classes, the Four Pillars, and object relationships.',
    },
    meta: {
      bn: '5 পার্ট, 29 টপিক',
      en: '5 Parts, 29 Topics',
    },
    level: {
      bn: 'Beginner Friendly',
      en: 'Beginner Friendly',
    },
    primaryTarget: { partId: 'part-01' },
    topics: [
      {
        label: { bn: 'Part 01: Understanding OOP', en: 'Part 01: Understanding OOP' },
        target: { partId: 'part-01' },
      },
      {
        label: { bn: 'Part 02: OOP in the Age of AI', en: 'Part 02: OOP in the Age of AI' },
        target: { partId: 'part-02' },
      },
      {
        label: { bn: 'Part 03: Core Fundamentals', en: 'Part 03: Core Fundamentals' },
        target: { partId: 'part-03' },
      },
      {
        label: { bn: 'Part 04: The Four Pillars of OOP', en: 'Part 04: The Four Pillars of OOP' },
        target: { partId: 'part-04' },
      },
      {
        label: {
          bn: 'Part 05: Relationships & Advanced Concepts',
          en: 'Part 05: Relationships & Advanced Concepts',
        },
        target: { partId: 'part-05' },
      },
    ],
  },
  {
    id: 'solid-principles',
    status: 'active',
    order: 2,
    icon: 'shield',
    title: {
      bn: 'SOLID Principles',
      en: 'SOLID Principles',
    },
    description: {
      bn: 'একটি ধারাবাহিক shopping-cart গল্পে SRP, OCP, LSP, ISP ও DIP, প্রতিটির JS, C ও PHP উদাহরণসহ শিখুন।',
      en: 'Five key design principles for maintainable, flexible, and scalable code with JS, C, and PHP examples.',
    },
    meta: {
      bn: 'Part 06, 5 Principle',
      en: 'Part 06, 5 Principles',
    },
    level: {
      bn: 'Practical Guide',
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
        label: { bn: 'L: Liskov Substitution (LSP)', en: 'L: Liskov Substitution (LSP)' },
        target: { partId: 'part-06', hash: 'p6-t3' },
      },
      {
        label: { bn: 'I: Interface Segregation (ISP)', en: 'I: Interface Segregation (ISP)' },
        target: { partId: 'part-06', hash: 'p6-t4' },
      },
      {
        label: { bn: 'D: Dependency Inversion (DIP)', en: 'D: Dependency Inversion (DIP)' },
        target: { partId: 'part-06', hash: 'p6-t5' },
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
      bn: 'Refactoring.Guru অনুসরণে ২২টি classic pattern, প্রতিটির dedicated page, custom SVG UML এবং Before/After কোড।',
      en: 'All 22 classic solutions grounded in Refactoring.Guru with custom SVG UML diagrams and Before/After code.',
    },
    meta: {
      bn: 'Part 07, 22 Pattern',
      en: 'Part 07, 22 Patterns',
    },
    level: {
      bn: 'With SVG UML',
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
      {
        label: { bn: 'Factory Method (Detail Page)', en: 'Factory Method (Detail Page)' },
        target: { partId: 'part-07', patternSlug: 'factory-method' },
      },
      {
        label: { bn: 'Observer (Detail Page)', en: 'Observer (Detail Page)' },
        target: { partId: 'part-07', patternSlug: 'observer' },
      },
    ],
  },
  {
    id: 'software-architecture',
    status: 'active',
    order: 4,
    icon: 'landmark',
    title: {
      bn: 'Software Architecture',
      en: 'Software Architecture',
    },
    description: {
      bn: 'Layered, MVC, Clean, Hexagonal, Monolith vs Microservices, DDD, 18টি Interview Q&A ও capstone গাইড।',
      en: 'Design robust systems across Layered, MVC, Clean, Hexagonal, DDD, 18 interview Q&A, and a capstone project.',
    },
    meta: {
      bn: 'Part 08, 18 Q&A',
      en: 'Part 08, 18 Q&A',
    },
    level: {
      bn: 'System Design',
      en: 'System Design',
    },
    primaryTarget: { partId: 'part-08' },
    topics: [
      {
        label: { bn: 'Advanced OOP (Coupling, Cohesion, DI)', en: 'Advanced OOP (Coupling, Cohesion, DI)' },
        target: { partId: 'part-08', hash: 'arch-part-a' },
      },
      {
        label: { bn: 'Layered, MVC, Clean & Hexagonal', en: 'Layered, MVC, Clean & Hexagonal' },
        target: { partId: 'part-08', hash: 'arch-part-b' },
      },
      {
        label: { bn: 'Top 18 Interview Questions', en: 'Top 18 Interview Questions' },
        target: { partId: 'part-08', hash: 'arch-interview' },
      },
      {
        label: { bn: '4-Week Practical Roadmap', en: '4-Week Practical Roadmap' },
        target: { partId: 'part-08', hash: 'arch-roadmap' },
      },
      {
        label: { bn: 'Mini E-commerce Capstone', en: 'Mini E-commerce Capstone' },
        target: { partId: 'part-08', hash: 'arch-capstone' },
      },
    ],
  },

  {
    id: 'nestjs-architecture',
    status: 'active',
    order: 5,
    icon: 'server',
    title: {
      bn: 'NestJS Architecture',
      en: 'NestJS Architecture',
    },
    description: {
      bn: 'TypeScript backend architecture, folder structure, request lifecycle, DI/IoC, CQRS, Clean Architecture ও 20টি interview Q&A।',
      en: 'Complete TypeScript backend guide covering modular folders, request lifecycle, DI/IoC, CQRS, and 20 interview Q&A.',
    },
    meta: {
      bn: 'Part 09, 13 পার্ট',
      en: 'Part 09, 13 Parts',
    },
    level: {
      bn: 'Backend Track',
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

  // Scalable expansion tracks: flip status to 'active' and add primaryTarget when ready
  {
    id: 'database',
    status: 'planned',
    order: 6,
    icon: 'database',
    title: { bn: 'Database Engineering', en: 'Database Engineering' },
    description: {
      bn: 'Schema design, SQL indexing, normalization, transactions ও query tuning গাইড।',
      en: 'Schema design, SQL indexing, normalization, transactions, and query tuning.',
    },
    meta: { bn: 'শীঘ্রই আসছে', en: 'Coming Soon' },
    topics: [
      { label: { bn: 'SQL Basics & Joins', en: 'SQL Basics & Joins' } },
      { label: { bn: 'Indexing & Transactions', en: 'Indexing & Transactions' } },
      { label: { bn: 'NoSQL Trade-offs', en: 'NoSQL Trade-offs' } },
    ],
  },
  {
    id: 'backend',
    status: 'planned',
    order: 6,
    icon: 'server',
    title: { bn: 'Backend Engineering', en: 'Backend Engineering' },
    description: {
      bn: 'REST APIs, authentication, caching, background queues এবং observability module।',
      en: 'REST APIs, authentication, caching, background queues, and observability.',
    },
    meta: { bn: 'শীঘ্রই আসছে', en: 'Coming Soon' },
    topics: [
      { label: { bn: 'REST API Design', en: 'REST API Design' } },
      { label: { bn: 'Auth & Sessions', en: 'Auth & Sessions' } },
      { label: { bn: 'Queues & Caching', en: 'Queues & Caching' } },
    ],
  },
  {
    id: 'frontend',
    status: 'planned',
    order: 7,
    icon: 'layout',
    title: { bn: 'Frontend Engineering', en: 'Frontend Engineering' },
    description: {
      bn: 'Semantic HTML, CSS layout, React state architecture, accessibility ও web performance।',
      en: 'Semantic HTML, CSS layout, React state architecture, accessibility, and performance.',
    },
    meta: { bn: 'শীঘ্রই আসছে', en: 'Coming Soon' },
    topics: [
      { label: { bn: 'Component Architecture', en: 'Component Architecture' } },
      { label: { bn: 'Accessibility Floor', en: 'Accessibility Floor' } },
      { label: { bn: 'Rendering Performance', en: 'Rendering Performance' } },
    ],
  },
  {
    id: 'devops',
    status: 'planned',
    order: 8,
    icon: 'container',
    title: { bn: 'DevOps & Deployment', en: 'DevOps & Deployment' },
    description: {
      bn: 'Git workflows, CI/CD pipelines, Docker containers ও monitoring গাইড।',
      en: 'Git workflows, CI/CD pipelines, Docker containers, and monitoring.',
    },
    meta: { bn: 'শীঘ্রই আসছে', en: 'Coming Soon' },
    topics: [
      { label: { bn: 'CI/CD Pipelines', en: 'CI/CD Pipelines' } },
      { label: { bn: 'Docker Fundamentals', en: 'Docker Fundamentals' } },
      { label: { bn: 'Monitoring & Logs', en: 'Monitoring & Logs' } },
    ],
  },
  {
    id: 'ai',
    status: 'planned',
    order: 9,
    icon: 'cpu',
    title: { bn: 'AI Engineering', en: 'AI Engineering' },
    description: {
      bn: 'AI-assisted coding review, prompt context design, RAG basics ও evaluation workflow।',
      en: 'Reviewing AI-generated code, structured prompting, RAG basics, and evaluations.',
    },
    meta: { bn: 'শীঘ্রই আসছে', en: 'Coming Soon' },
    topics: [
      { label: { bn: 'AI Code Review Checklists', en: 'AI Code Review Checklists' } },
      { label: { bn: 'Prompt & Context Design', en: 'Prompt & Context Design' } },
      { label: { bn: 'Evaluation Workflows', en: 'Evaluation Workflows' } },
    ],
  },
  {
    id: 'cybersecurity',
    status: 'planned',
    order: 10,
    icon: 'lock',
    title: { bn: 'Cybersecurity Basics', en: 'Cybersecurity Basics' },
    description: {
      bn: 'OWASP Top 10, input validation, secret handling এবং secure deployment checklist।',
      en: 'OWASP fundamentals, input validation, secret hygiene, and safe deployment.',
    },
    meta: { bn: 'শীঘ্রই আসছে', en: 'Coming Soon' },
    topics: [
      { label: { bn: 'Input Validation & Injection', en: 'Input Validation & Injection' } },
      { label: { bn: 'Auth & Access Control', en: 'Auth & Access Control' } },
      { label: { bn: 'Secrets & Config Safety', en: 'Secrets & Config Safety' } },
    ],
  },
];

export const BEGINNER_LEARNING_PATH = [
  {
    stepNumber: 1,
    stepLabel: { bn: 'ধাপ ১', en: 'Step 1' },
    icon: 'blocks',
    title: { bn: 'OOP Basics', en: 'OOP Basics' },
    desc: {
      bn: 'Part 01 থেকে 05 দিয়ে মূল ধারণা ও Four Pillars বুঝুন।',
      en: 'Understand the core concepts and Four Pillars across Parts 01 to 05.',
    },
    target: { partId: 'part-01' },
  },
  {
    stepNumber: 2,
    stepLabel: { bn: 'ধাপ ২', en: 'Step 2' },
    icon: 'shield',
    title: { bn: 'SOLID Principles', en: 'SOLID Principles' },
    desc: {
      bn: 'Part 06-এ shopping-cart গল্পে clean ও maintainable code লিখুন।',
      en: 'Write clean and maintainable code through the Part 06 shopping-cart guide.',
    },
    target: { partId: 'part-06' },
  },
  {
    stepNumber: 3,
    stepLabel: { bn: 'ধাপ ৩', en: 'Step 3' },
    icon: 'compass',
    title: { bn: 'Design Patterns', en: 'Design Patterns' },
    desc: {
      bn: 'Part 07-এ ২২টি reusable pattern UML ও কোডসহ শিখুন।',
      en: 'Learn all 22 reusable solution patterns with UML and code in Part 07.',
    },
    target: { partId: 'part-07' },
  },
  {
    stepNumber: 4,
    stepLabel: { bn: 'ধাপ ৪', en: 'Step 4' },
    icon: 'landmark',
    title: { bn: 'Software Architecture', en: 'Software Architecture' },
    desc: {
      bn: 'Part 08-এ scalable system design, 18 Q&A ও capstone শেষ করুন।',
      en: 'Design scalable systems with 18 interview Q&A and a capstone in Part 08.',
    },
    target: { partId: 'part-08' },
  },
];

export const FEATURED_TUTORIALS = [
  {
    id: 'what-is-oop',
    visual: 'blocks',
    title: {
      bn: 'OOP কী? একটি সম্পূর্ণ সূচনা',
      en: 'What is OOP? A Complete Introduction',
    },
    tags: [
      { bn: 'OOP', en: 'OOP' },
      { bn: 'Beginner', en: 'Beginner' },
    ],
    duration: { bn: '১২ মিনিট', en: '12 min' },
    target: { partId: 'part-01', hash: 'p1-t1' },
  },
  {
    id: 'nestjs-lifecycle',
    visual: 'layers',
    title: {
      bn: 'NestJS Architecture ও Request Lifecycle গাইড',
      en: 'NestJS Architecture & Request Lifecycle',
    },
    tags: [
      { bn: 'NestJS', en: 'NestJS' },
      { bn: 'Backend', en: 'Backend' },
    ],
    duration: { bn: '৩৫ মিনিট', en: '35 min' },
    target: { partId: 'part-09', hash: 'nest-part-3' },
  },
  {
    id: 'factory-method',
    visual: 'factory',
    title: {
      bn: 'Factory Method Pattern: UML ও কোডসহ',
      en: 'Factory Method Pattern with UML & Code',
    },
    tags: [
      { bn: 'Pattern', en: 'Pattern' },
      { bn: 'UML + Code', en: 'UML + Code' },
    ],
    duration: { bn: '১৪ মিনিট', en: '14 min' },
    target: { partId: 'part-07', patternSlug: 'factory-method' },
  },
  {
    id: 'clean-architecture',
    visual: 'rings',
    title: {
      bn: 'Clean ও Hexagonal Architecture উদাহরণসহ',
      en: 'Clean Architecture Explained with Examples',
    },
    tags: [
      { bn: 'Architecture', en: 'Architecture' },
      { bn: 'Intermediate', en: 'Intermediate' },
    ],
    duration: { bn: '১৮ মিনিট', en: '18 min' },
    target: { partId: 'part-08', hash: 'arch-part-b' },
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
