import { PARTS } from './documentaryData.js';
import { ALL_DESIGN_PATTERNS } from './patterns/index.js';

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
      bn: 'এখান থেকেই আপনার যাত্রা শুরু। OOP কী, AI যুগে fundamentals কেন জরুরি, Class/Object/State/Behavior, Four Pillars এবং object relationships সহজ বাংলা ও English-এ শিখুন।',
      en: 'Start your learning journey here. Master what OOP is, why fundamentals matter in the AI era, core building blocks, the Four Pillars, and object relationships.',
    },
    meta: {
      bn: '5টি পার্ট · 29টি টপিক',
      en: '5 parts · 29 topics',
    },
    primaryTarget: { partId: 'part-01' },
    topics: [
      {
        label: { bn: 'Part 01 — Understanding OOP', en: 'Part 01 — Understanding OOP' },
        target: { partId: 'part-01' },
      },
      {
        label: { bn: 'Part 02 — OOP in the Age of AI', en: 'Part 02 — OOP in the Age of AI' },
        target: { partId: 'part-02' },
      },
      {
        label: { bn: 'Part 03 — Core Fundamentals', en: 'Part 03 — Core Fundamentals' },
        target: { partId: 'part-03' },
      },
      {
        label: { bn: 'Part 04 — The Four Pillars of OOP', en: 'Part 04 — The Four Pillars of OOP' },
        target: { partId: 'part-04' },
      },
      {
        label: {
          bn: 'Part 05 — Relationships & Advanced Concepts',
          en: 'Part 05 — Relationships & Advanced Concepts',
        },
        target: { partId: 'part-05' },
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
      bn: 'বড় application কীভাবে design, test ও maintain করতে হয়—Layered, MVC, Clean, Hexagonal, Monolith vs Microservices, DDD, 18টি Interview Q&A এবং 4-week roadmap।',
      en: 'Learn how real applications are structured, tested, and maintained across Layered, MVC, Clean, Hexagonal, Monolith vs Microservices, DDD, 18 interview Q&A, and a 4-week roadmap.',
    },
    meta: {
      bn: 'Part 08 · 18 Q&A + Capstone',
      en: 'Part 08 · 18 Q&A + Capstone',
    },
    primaryTarget: { partId: 'part-08' },
    topics: [
      {
        label: { bn: 'Advanced OOP (Coupling, Cohesion, DI, IoC)', en: 'Advanced OOP (Coupling, Cohesion, DI, IoC)' },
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
        label: { bn: 'Mini E-commerce Capstone & Glossary', en: 'Mini E-commerce Capstone & Glossary' },
        target: { partId: 'part-08', hash: 'arch-capstone' },
      },
    ],
  },
  {
    id: 'solid-principles',
    status: 'active',
    order: 3,
    icon: 'shield',
    title: {
      bn: 'SOLID Principles',
      en: 'SOLID Principles',
    },
    description: {
      bn: 'একটি ধারাবাহিক shopping-cart গল্পের মাধ্যমে SRP, OCP, LSP, ISP ও DIP—প্রতিটির JavaScript, C ও PHP উদাহরণ এবং Self-check উত্তরসহ শিখুন।',
      en: 'Explore SRP, OCP, LSP, ISP, and DIP through one consistent shopping-cart story with JavaScript, C, and PHP code plus self-check answers.',
    },
    meta: {
      bn: 'Part 06 · 5টি Principle',
      en: 'Part 06 · 5 principles',
    },
    primaryTarget: { partId: 'part-06' },
    topics: [
      {
        label: { bn: 'S — Single Responsibility (SRP)', en: 'S — Single Responsibility (SRP)' },
        target: { partId: 'part-06', hash: 'p6-t1' },
      },
      {
        label: { bn: 'O — Open/Closed (OCP)', en: 'O — Open/Closed (OCP)' },
        target: { partId: 'part-06', hash: 'p6-t2' },
      },
      {
        label: { bn: 'L — Liskov Substitution (LSP)', en: 'L — Liskov Substitution (LSP)' },
        target: { partId: 'part-06', hash: 'p6-t3' },
      },
      {
        label: { bn: 'I — Interface Segregation (ISP)', en: 'I — Interface Segregation (ISP)' },
        target: { partId: 'part-06', hash: 'p6-t4' },
      },
      {
        label: { bn: 'D — Dependency Inversion (DIP)', en: 'D — Dependency Inversion (DIP)' },
        target: { partId: 'part-06', hash: 'p6-t5' },
      },
    ],
  },
  {
    id: 'design-patterns',
    status: 'active',
    order: 4,
    icon: 'compass',
    title: {
      bn: 'Design Patterns',
      en: 'Design Patterns',
    },
    description: {
      bn: 'Refactoring.Guru অনুসরণে ২২টি classic pattern—প্রতিটির dedicated page, custom SVG UML diagram, flow visual, Before/After এবং JS, PHP ও C কোড উদাহরণ।',
      en: 'All 22 classic patterns grounded in Refactoring.Guru, each with a dedicated page, custom SVG UML diagram, scenario flow, Before/After comparison, and JS, PHP, and C code.',
    },
    meta: {
      bn: 'Part 07 · 22টি Pattern',
      en: 'Part 07 · 22 patterns',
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

  // Scalable expansion tracks — flip status to 'active' and set primaryTarget when ready
  {
    id: 'database',
    status: 'planned',
    order: 5,
    icon: 'database',
    title: { bn: 'Database Engineering', en: 'Database Engineering' },
    description: {
      bn: 'Schema design, SQL indexing, normalization, transactions ও query tuning গাইড যুক্ত করার জন্য প্রস্তুত track।',
      en: 'Planned track for relational schema design, SQL indexing, normalization, transactions, and query tuning.',
    },
    meta: { bn: 'পরিকল্পিত', en: 'Planned' },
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
      bn: 'REST/GraphQL APIs, authentication, caching, background queues এবং observability নিয়ে ভবিষ্যতের module।',
      en: 'Planned track covering REST APIs, authentication, caching, background queues, and observability.',
    },
    meta: { bn: 'পরিকল্পিত', en: 'Planned' },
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
      bn: 'Semantic HTML, CSS layout, React state architecture, accessibility ও web performance-এর জন্য নির্ধারিত track।',
      en: 'Planned track for semantic HTML, CSS layout, React state architecture, accessibility, and performance.',
    },
    meta: { bn: 'পরিকল্পিত', en: 'Planned' },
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
      bn: 'Git workflows, CI/CD pipelines, Docker containers, Linux fundamentals এবং monitoring গাইড।',
      en: 'Planned track for Git workflows, CI/CD pipelines, Docker containers, Linux basics, and monitoring.',
    },
    meta: { bn: 'পরিকল্পিত', en: 'Planned' },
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
      bn: 'AI-assisted coding review, prompt context design, RAG basics ও evaluation workflow নিয়ে পরিকল্পিত অধ্যায়।',
      en: 'Planned track on reviewing AI-generated code, structured prompting, RAG basics, and evaluations.',
    },
    meta: { bn: 'পরিকল্পিত', en: 'Planned' },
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
      bn: 'OWASP Top 10, input validation, secret handling এবং secure deployment checklist যুক্ত করার track।',
      en: 'Planned track covering OWASP fundamentals, input validation, secret hygiene, and safe deployment.',
    },
    meta: { bn: 'পরিকল্পিত', en: 'Planned' },
    topics: [
      { label: { bn: 'Input Validation & Injection', en: 'Input Validation & Injection' } },
      { label: { bn: 'Auth & Access Control', en: 'Auth & Access Control' } },
      { label: { bn: 'Secrets & Config Safety', en: 'Secrets & Config Safety' } },
    ],
  },
];

export const BEGINNER_LEARNING_PATH = [
  {
    step: '01',
    title: { bn: 'OOP Core Concepts', en: 'OOP Core Concepts' },
    desc: { bn: 'Part 01–05 দিয়ে ভিত্তি ও Four Pillars বুঝুন।', en: 'Build your foundation with Parts 01–05 and the Four Pillars.' },
    target: { partId: 'part-01' },
  },
  {
    step: '02',
    title: { bn: 'SOLID Principles', en: 'SOLID Principles' },
    desc: { bn: 'Part 06-এ shopping-cart গল্পে clean design শিখুন।', en: 'Learn maintainable design rules through Part 06.' },
    target: { partId: 'part-06' },
  },
  {
    step: '03',
    title: { bn: 'Design Patterns', en: 'Design Patterns' },
    desc: { bn: 'Part 07-এ ২২টি pattern UML ও কোডসহ দেখুন।', en: 'Explore all 22 classic patterns with UML and code in Part 07.' },
    target: { partId: 'part-07' },
  },
  {
    step: '04',
    title: { bn: 'Software Architecture', en: 'Software Architecture' },
    desc: { bn: 'Part 08-এ architecture, 18 Q&A ও capstone শেষ করুন।', en: 'Apply systems thinking, 18 Q&A, and capstone in Part 08.' },
    target: { partId: 'part-08' },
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

  return entries;
}
