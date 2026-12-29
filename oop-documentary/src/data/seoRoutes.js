import { PATTERN_SEO_INDEX, PATTERN_SLUG_SET } from '../topics/design-patterns/data/patternSeoMeta.js';
import { CREATOR_PROFILE } from './creatorProfile.js';

const rawSiteUrl =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL) ||
  (typeof process !== 'undefined' && process.env?.VITE_SITE_URL) ||
  'https://developerhandbook.pages.dev';

export const SITE_URL =
  String(rawSiteUrl).trim().replace(/\/+$/, '') || 'https://developerhandbook.pages.dev';
export const SITE_NAME = 'Dev Knowledge Hub';
export const REPO_URL = 'https://github.com/khanmahfuj34/developer-handbook';
export const AUTHOR_NAME = 'Mahfuj Khan';
export const AUTHOR_URL = 'https://github.com/khanmahfuj34';
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;

const PART_SEO_DEFINITIONS = [
  {
    partId: 'part-01',
    path: '/oop/foundation/',
    breadcrumbLabel: 'Understanding OOP',
    breadcrumbLabelBn: 'OOP-এর মূল ভিত্তি',
    title: 'OOP Fundamentals: Objects, Classes & Concepts | Dev Hub',
    titleBn: 'OOP বাংলা গাইড: Object, Class ও মূল ধারণা | Dev Hub',
    description:
      'Learn Object-Oriented Programming from scratch in Bengali and English with real-world examples, JavaScript, C, and PHP code comparisons, and revision notes.',
    descriptionBn:
      'সহজ বাংলায় Object-Oriented Programming শিখুন: Class, Object, বাস্তব উদাহরণ এবং JavaScript, C ও PHP কোড তুলনা ও রিভিশন নোটসহ।',
    keywords: [
      'Object-Oriented Programming',
      'OOP fundamentals',
      'classes and objects',
      'OOP tutorial Bengali English',
    ],
    articleSection: 'OOP & SOLID Principles',
    parentHub: 'oop',
    datePublished: '2026-12-23',
    dateModified: '2026-12-29',
  },
  {
    partId: 'part-02',
    path: '/oop/ai-era/',
    breadcrumbLabel: 'OOP in the Age of AI',
    breadcrumbLabelBn: 'AI যুগে OOP',
    title: 'Why OOP Matters in the AI Era: Engineering Guide | Dev Hub',
    titleBn: 'AI যুগে OOP কেন গুরুত্বপূর্ণ: সম্পূর্ণ গাইড | Dev Hub',
    description:
      'Discover why Object-Oriented Programming fundamentals stay essential when reviewing AI-generated code, managing architecture, and designing maintainable software.',
    descriptionBn:
      'AI-generated কোড রিভিউ, আর্কিটেকচার বোঝা ও maintainable সফটওয়্যার ডিজাইনে কেন OOP ভিত্তি আজও অপরিহার্য তা সহজ বাংলায় জানুন।',
    keywords: [
      'OOP in AI era',
      'software engineering fundamentals',
      'reviewing AI code',
      'Object-Oriented Programming',
    ],
    articleSection: 'OOP & SOLID Principles',
    parentHub: 'oop',
    datePublished: '2026-12-23',
    dateModified: '2026-12-29',
  },
  {
    partId: 'part-03',
    path: '/oop/core-fundamentals/',
    breadcrumbLabel: 'OOP Core Fundamentals',
    breadcrumbLabelBn: 'OOP Core Fundamentals',
    title: 'OOP Core Fundamentals: State, Behavior & Methods | Dev Hub',
    titleBn: 'OOP Core: State, Behavior ও Methods বাংলা | Dev Hub',
    description:
      'Deep dive into classes, objects, constructors, attributes, methods, and message passing across JavaScript, C, and PHP with bilingual explanations.',
    descriptionBn:
      'JavaScript, C ও PHP কোডসহ Class, Object, Constructor, Attributes, Methods এবং Message Passing-এর বিস্তারিত বাংলা টিউটোরিয়াল।',
    keywords: [
      'OOP core fundamentals',
      'state and behavior',
      'constructors and methods',
      'JavaScript PHP C OOP',
    ],
    articleSection: 'OOP & SOLID Principles',
    parentHub: 'oop',
    datePublished: '2026-12-23',
    dateModified: '2026-12-29',
  },
  {
    partId: 'part-04',
    path: '/oop/four-pillars/',
    breadcrumbLabel: 'Four Pillars of OOP',
    breadcrumbLabelBn: 'OOP-এর চারটি স্তম্ভ',
    title: 'Four Pillars of OOP: Encapsulation & Inheritance | Dev Hub',
    titleBn: 'OOP-এর ৪ স্তম্ভ: Encapsulation ও Polymorphism | Dev Hub',
    description:
      'Master Encapsulation, Abstraction, Inheritance, and Polymorphism with practical JavaScript, PHP, and C code examples, common mistakes, and self-checks.',
    descriptionBn:
      'Encapsulation, Abstraction, Inheritance ও Polymorphism শিখুন JavaScript, PHP ও C কোড, বাস্তব উদাহরণ এবং সাধারণ ভুলসহ সহজ বাংলায়।',
    keywords: [
      'OOP principles',
      'four pillars of OOP',
      'encapsulation abstraction inheritance polymorphism',
      'OOP interview prep',
    ],
    articleSection: 'OOP & SOLID Principles',
    parentHub: 'oop',
    datePublished: '2026-12-23',
    dateModified: '2026-12-29',
  },
  {
    partId: 'part-05',
    path: '/oop/relationships/',
    breadcrumbLabel: 'OOP Relationships',
    breadcrumbLabelBn: 'OOP Relationships',
    title: 'OOP Relationships: Composition & Coupling Guide | Dev Hub',
    titleBn: 'OOP Relationships: Composition ও Coupling বাংলা | Dev Hub',
    description:
      'Compare Association, Aggregation, Composition, Inheritance, Dependency, and Cohesion in OOP with clear bilingual explanations and multi-language code.',
    descriptionBn:
      'Association, Aggregation, Composition, Inheritance, Dependency ও Cohesion-এর পার্থক্য সহজ বাংলায় এবং JS, PHP ও C কোডসহ বুঝুন।',
    keywords: [
      'OOP relationships',
      'composition vs inheritance',
      'aggregation vs composition',
      'coupling and cohesion',
    ],
    articleSection: 'OOP & SOLID Principles',
    parentHub: 'oop',
    datePublished: '2026-12-23',
    dateModified: '2026-12-29',
  },
  {
    partId: 'part-06',
    path: '/oop/solid-principles/',
    breadcrumbLabel: 'SOLID Principles',
    breadcrumbLabelBn: 'SOLID Principles',
    title: 'SOLID Principles Guide: SRP, OCP, LSP, ISP & DIP | Dev Hub',
    titleBn: 'SOLID Principles বাংলা: SRP, OCP, LSP, ISP, DIP | Dev Hub',
    description:
      'Learn all five SOLID Principles through one practical shopping-cart story with JavaScript, PHP, and C implementations, common pitfalls, and answer keys.',
    descriptionBn:
      'একটি shopping-cart উদাহরণের মাধ্যমে SRP, OCP, LSP, ISP ও DIP নীতিমালা সহজ বাংলায়, JS, PHP ও C কোড এবং common mistakes সহ শিখুন।',
    keywords: [
      'SOLID principles',
      'Single Responsibility Principle',
      'Open Closed Principle',
      'Dependency Inversion Principle',
    ],
    articleSection: 'OOP & SOLID Principles - SOLID',
    parentHub: 'oop',
    datePublished: '2026-12-23',
    dateModified: '2026-12-29',
  },
  {
    partId: 'part-07',
    path: '/design-patterns/',
    breadcrumbLabel: 'Design Patterns',
    breadcrumbLabelBn: 'Design Patterns',
    title: 'Design Patterns: 22 Classic Patterns with UML | Dev Hub',
    titleBn: 'Design Patterns বাংলা: ২২টি Pattern ও UML গাইড | Dev Hub',
    description:
      'Complete catalog of 22 classic Creational, Structural, and Behavioral Design Patterns with custom SVG UML diagrams, flow visuals, and JS, PHP, and C code.',
    descriptionBn:
      'Creational (5), Structural (7) ও Behavioral (10) মিলিয়ে ২২টি classic Design Pattern সহজ বাংলায়, custom SVG UML ও JS/PHP/C কোডসহ।',
    keywords: [
      'Design Patterns',
      'Creational Structural Behavioral patterns',
      'software design patterns UML',
      'Gang of Four patterns',
    ],
    articleSection: 'Design Patterns',
    datePublished: '2026-12-23',
    dateModified: '2026-12-29',
  },
  {
    partId: 'part-08',
    path: '/software-architecture/',
    breadcrumbLabel: 'Software Architecture',
    breadcrumbLabelBn: 'Software Architecture',
    title: 'Software Architecture: Clean, Hexagonal, MVC & DDD | Dev Hub',
    titleBn: 'Software Architecture বাংলা: Clean, MVC ও DDD | Dev Hub',
    description:
      'Understand Layered, MVC, Clean, Hexagonal, Monolith vs Microservices, and DDD with Dependency Injection, 18 interview Q&A, a 4-week roadmap, and capstone.',
    descriptionBn:
      'Layered, MVC, Clean, Hexagonal, Monolith vs Microservices, DDD, DI, ১৮টি Interview Q&A ও ৪-সপ্তাহের রোডম্যাপসহ সম্পূর্ণ বাংলা গাইড।',
    keywords: [
      'Software Architecture',
      'Clean Architecture',
      'Hexagonal Architecture',
      'Dependency Injection',
      'MVC Layered DDD',
    ],
    articleSection: 'Software Architecture',
    datePublished: '2026-12-23',
    dateModified: '2026-12-29',
  },
  {
    partId: 'part-09',
    path: '/nestjs-architecture/',
    breadcrumbLabel: 'NestJS Architecture',
    breadcrumbLabelBn: 'NestJS Architecture',
    title: 'NestJS Architecture, DI & Request Lifecycle Guide | Dev Hub',
    titleBn: 'NestJS Architecture বাংলা: DI ও Lifecycle গাইড | Dev Hub',
    description:
      'Complete TypeScript backend guide covering NestJS modular architecture, folder structure, 12-step request lifecycle, DI/IoC, CQRS, and 20 interview Q&A.',
    descriptionBn:
      'NestJS modular architecture, folder structure, ১২-ধাপের request lifecycle, DI/IoC, CQRS ও ২০টি interview Q&A সহ সম্পূর্ণ বাংলা গাইড।',
    keywords: [
      'NestJS Architecture',
      'NestJS Request Lifecycle',
      'Dependency Injection',
      'Backend Development',
      'NestJS folder structure',
    ],
    articleSection: 'Backend Development',
    datePublished: '2026-12-23',
    dateModified: '2026-12-29',
  },
  {
    partId: 'part-10',
    path: '/laravel-architecture/',
    breadcrumbLabel: 'Laravel Architecture',
    breadcrumbLabelBn: 'Laravel Architecture',
    title: 'Laravel 13 Architecture, Lifecycle & REST API | Dev Hub',
    titleBn: 'Laravel 13 Architecture বাংলা: MVC ও REST API | Dev Hub',
    description:
      'Beginner-to-production Laravel 13 architecture guide covering MVC, Layered design, 15-step request lifecycle, folder structure, REST API flow, security, and deployment.',
    descriptionBn:
      'Laravel 13 MVC ও Layered architecture, ১৫-ধাপের request lifecycle, folder structure, REST API flow, security ও deployment-এর বাংলা গাইড।',
    keywords: [
      'Laravel 13 Architecture',
      'Laravel Request Lifecycle',
      'Laravel Service Container',
      'Laravel REST API',
      'Backend Development',
    ],
    articleSection: 'Backend Development',
    datePublished: '2026-12-24',
    dateModified: '2026-12-29',
  },
];

export const SUBTOPIC_SEO_DEFINITIONS = [
  {
    partId: 'part-09',
    subtopicSlug: 'request-lifecycle',
    path: '/nestjs-architecture/request-lifecycle/',
    parentPath: '/nestjs-architecture/',
    parentLabel: 'NestJS Architecture',
    parentLabelBn: 'NestJS Architecture',
    breadcrumbLabel: 'Request Lifecycle',
    breadcrumbLabelBn: 'Request Lifecycle',
    title: 'NestJS Request Lifecycle (12-Step Flow Diagram) | Dev Hub',
    titleBn: 'NestJS Request Lifecycle বাংলা: ১২ ধাপের ফ্লো | Dev Hub',
    description:
      'Visual 12-step NestJS request lifecycle guide: Middleware, Guards, Interceptors, Pipes, Controllers, Services, Repositories, and Exception Filters.',
    descriptionBn:
      'NestJS ১২-ধাপের request lifecycle বাংলায়: Middleware, Guards, Interceptors, Pipes, Controller, Service ও Exception Filter ফ্লো।',
    keywords: [
      'NestJS request lifecycle',
      'NestJS execution order',
      'NestJS middleware guard pipe interceptor',
      'NestJS lifecycle diagram',
    ],
    articleSection: 'Backend Development',
    hasFaqSchema: false,
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
  },
  {
    partId: 'part-09',
    subtopicSlug: 'interview-questions',
    path: '/nestjs-architecture/interview-questions/',
    parentPath: '/nestjs-architecture/',
    parentLabel: 'NestJS Architecture',
    parentLabelBn: 'NestJS Architecture',
    breadcrumbLabel: 'Interview Questions (20)',
    breadcrumbLabelBn: 'ইন্টারভিউ প্রশ্নোত্তর (২০)',
    title: 'NestJS Interview Questions: Top 20 Q&A Guide | Dev Hub',
    titleBn: 'NestJS ইন্টারভিউ প্রশ্নোত্তর: ২০টি প্রশ্ন (বাংলা) | Dev Hub',
    description:
      'Top 20 NestJS interview questions and concise answers across Beginner, Intermediate, and Advanced levels covering DI, Modules, Lifecycle, and CQRS.',
    descriptionBn:
      'NestJS-এর শীর্ষ ২০টি ইন্টারভিউ প্রশ্ন ও সহজ বাংলা উত্তর: DI, IoC, Modules, Request Lifecycle, Guard, Pipe ও CQRS কভার করা হয়েছে।',
    keywords: [
      'NestJS interview questions',
      'NestJS Q&A',
      'NestJS backend interview prep',
      'NestJS DI interview questions',
    ],
    articleSection: 'Backend Development',
    hasFaqSchema: true,
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
  },
  {
    partId: 'part-08',
    subtopicSlug: 'clean-vs-hexagonal',
    path: '/software-architecture/clean-vs-hexagonal/',
    parentPath: '/software-architecture/',
    parentLabel: 'Software Architecture',
    parentLabelBn: 'Software Architecture',
    breadcrumbLabel: 'Clean vs Hexagonal & Patterns',
    breadcrumbLabelBn: 'Clean, Hexagonal ও Patterns',
    title: 'Clean vs Hexagonal Architecture, MVC & DDD | Dev Hub',
    titleBn: 'Clean বনাম Hexagonal Architecture, MVC ও DDD | Dev Hub',
    description:
      'Compare Layered, MVC, Clean, Hexagonal (Ports & Adapters), Monolith vs Microservices, and DDD with SVG diagrams, trade-offs, and JS/PHP/C code.',
    descriptionBn:
      'Layered, MVC, Clean, Hexagonal, Monolith vs Microservices ও DDD-এর তুলনা SVG ডায়াগ্রাম, ট্রেড-অফ ও JS/PHP/C কোডসহ বাংলায়।',
    keywords: [
      'Clean vs Hexagonal architecture',
      'Ports and Adapters',
      'Layered MVC Clean Architecture',
      'DDD monolith microservices',
    ],
    articleSection: 'Software Architecture',
    hasFaqSchema: false,
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
  },
  {
    partId: 'part-08',
    subtopicSlug: 'interview-questions',
    path: '/software-architecture/interview-questions/',
    parentPath: '/software-architecture/',
    parentLabel: 'Software Architecture',
    parentLabelBn: 'Software Architecture',
    breadcrumbLabel: 'Interview Questions (18)',
    breadcrumbLabelBn: 'ইন্টারভিউ প্রশ্নোত্তর (১৮)',
    title: 'Software Architecture Interview Questions (18 Q&A) | Dev Hub',
    titleBn: 'Software Architecture ইন্টারভিউ: ১৮টি প্রশ্নোত্তর | Dev Hub',
    description:
      'Prepare with 18 Software Architecture and Advanced OOP interview questions covering Coupling, Cohesion, DI, Clean Architecture, Hexagonal, and DDD.',
    descriptionBn:
      'Software Architecture ও Advanced OOP-এর ১৮টি গুরুত্বপূর্ণ ইন্টারভিউ প্রশ্ন ও সহজ বাংলা উত্তর: Coupling, Cohesion, DI, Clean ও DDD।',
    keywords: [
      'Software architecture interview questions',
      'Clean architecture Q&A',
      'DDD interview questions',
      'Coupling cohesion DI interview',
    ],
    articleSection: 'Software Architecture',
    hasFaqSchema: true,
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
  },
  {
    partId: 'part-10',
    subtopicSlug: 'request-lifecycle',
    path: '/laravel-architecture/request-lifecycle/',
    parentPath: '/laravel-architecture/',
    parentLabel: 'Laravel Architecture',
    parentLabelBn: 'Laravel Architecture',
    breadcrumbLabel: 'Request Lifecycle',
    breadcrumbLabelBn: 'Request Lifecycle',
    title: 'Laravel 13 Request Lifecycle (15-Step Guide) | Dev Hub',
    titleBn: 'Laravel 13 Request Lifecycle: ১৫ ধাপের বাংলা গাইড | Dev Hub',
    description:
      'Step-by-step Laravel 13 request lifecycle from public/index.php through Service Container, Middleware, Routing, Controller, Eloquent, and Response.',
    descriptionBn:
      'public/index.php থেকে Service Container, Middleware, Routing, Controller, Eloquent ও Response পর্যন্ত Laravel 13-এর ১৫-ধাপের ফ্লো।',
    keywords: [
      'Laravel request lifecycle',
      'Laravel 13 lifecycle steps',
      'Laravel service container flow',
      'Laravel middleware routing lifecycle',
    ],
    articleSection: 'Backend Development',
    hasFaqSchema: false,
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
  },
  {
    partId: 'part-10',
    subtopicSlug: 'command-reference',
    path: '/laravel-architecture/command-reference/',
    parentPath: '/laravel-architecture/',
    parentLabel: 'Laravel Architecture',
    parentLabelBn: 'Laravel Architecture',
    breadcrumbLabel: 'Command Reference (153)',
    breadcrumbLabelBn: 'Command Reference (১৫৩)',
    title: 'PHP, Composer & Laravel Artisan Commands (153) | Dev Hub',
    titleBn: 'PHP, Composer ও Laravel Artisan কমান্ড চিটশিট | Dev Hub',
    description:
      'Searchable cheat sheet of 153 essential PHP, Composer, and Laravel Artisan commands across 23 categories with one-click copy and Bengali explanations.',
    descriptionBn:
      '২৩টি ক্যাটাগরিতে ১৫৩টি প্রয়োজনীয় PHP, Composer ও Laravel Artisan কমান্ডের সার্চেবল চিটশিট, বাংলা ব্যাখ্যা ও ওয়ান-ক্লিক কপি সহ।',
    keywords: [
      'Laravel artisan commands cheat sheet',
      'Composer commands list',
      'PHP CLI commands',
      'Laravel command reference',
    ],
    articleSection: 'Backend Development',
    hasFaqSchema: false,
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
  },
];

export const HUB_ID_TO_PATH = {
  oop: '/oop/',
};

export const LEGACY_FLAT_PATH_TO_PART_ID = {
  '/oop-foundation/': 'part-01',
  '/oop-ai-era/': 'part-02',
  '/oop-core-fundamentals/': 'part-03',
  '/oop-four-pillars/': 'part-04',
  '/oop-relationships/': 'part-05',
  '/solid-principles/': 'part-06',
};

export const PART_ID_TO_PATH = Object.fromEntries(
  PART_SEO_DEFINITIONS.map((def) => [def.partId, def.path])
);

export const PATH_TO_PART_ID = Object.fromEntries(
  PART_SEO_DEFINITIONS.map((def) => [def.path, def.partId])
);

export const SUBTOPIC_ID_TO_PATH = Object.fromEntries(
  SUBTOPIC_SEO_DEFINITIONS.map((def) => [`${def.partId}:${def.subtopicSlug}`, def.path])
);

export const SUBTOPIC_META_BY_KEY = Object.fromEntries(
  SUBTOPIC_SEO_DEFINITIONS.map((def) => [`${def.partId}:${def.subtopicSlug}`, def])
);

export const SUBTOPICS_BY_PART = SUBTOPIC_SEO_DEFINITIONS.reduce((acc, def) => {
  if (!acc[def.partId]) acc[def.partId] = [];
  acc[def.partId].push(def);
  return acc;
}, {});

export const RELATED_GUIDES_BY_PART = {
  'part-01': ['part-03', 'part-04', 'part-06'],
  'part-02': ['part-04', 'part-06', 'part-08'],
  'part-03': ['part-04', 'part-05', 'part-06'],
  'part-04': ['part-05', 'part-06', 'part-07'],
  'part-05': ['part-06', 'part-07', 'part-08'],
  'part-06': ['part-04', 'part-07', 'part-08'],
  'part-07': ['part-06', 'part-08', 'part-09'],
  'part-08': ['part-06', 'part-07', 'part-09'],
  'part-09': ['part-06', 'part-08', 'part-10'],
  'part-10': ['part-06', 'part-08', 'part-09'],
};

function toLangPath(enPath, lang = 'en') {
  const clean = enPath.startsWith('/') ? enPath : `/${enPath}`;
  if (lang === 'bn') {
    return clean === '/' ? '/bn/' : `/bn${clean}`;
  }
  return clean;
}

function buildAlternates(enPath) {
  const enUrl = `${SITE_URL}${enPath}`;
  const bnUrl = `${SITE_URL}${toLangPath(enPath, 'bn')}`;
  return {
    en: enUrl,
    bn: bnUrl,
    xDefault: enUrl,
  };
}

function clampDescription(text, max = 160) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 3).replace(/\s+\S*$/, '')}...`;
}

function buildAuthorNode() {
  return {
    '@type': 'Person',
    name: AUTHOR_NAME,
    url: AUTHOR_URL,
  };
}

function buildBreadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function buildArticleJsonLd({
  title,
  description,
  canonical,
  keywords,
  articleSection,
  datePublished,
  dateModified,
  lang,
}) {
  const author = buildAuthorNode();
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: title.replace(/\s*\|\s*Dev Hub$/, ''),
    description,
    url: canonical,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonical,
    },
    inLanguage: lang,
    image: OG_IMAGE_URL,
    articleSection,
    keywords: keywords.join(', '),
    datePublished,
    dateModified,
    author,
    publisher: author,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: `${SITE_URL}${toLangPath('/', lang)}`,
    },
  };
}

function buildHomeEntry(lang) {
  const enPath = '/';
  const path = toLangPath(enPath, lang);
  const canonical = `${SITE_URL}${path}`;
  const isBn = lang === 'bn';
  const title = isBn
    ? 'Dev Knowledge Hub: বাংলায় সফটওয়্যার ইঞ্জিনিয়ারিং শিখুন'
    : 'Dev Knowledge Hub: Learn Software Engineering & Architecture';
  const description = isBn
    ? 'সহজ বাংলায় প্রোগ্রামিং গাইড: OOP, SOLID, ২২টি Design Pattern, Software Architecture, NestJS ও Laravel UML ডায়াগ্রাম এবং কোডসহ।'
    : 'Bilingual programming guides covering OOP, SOLID, 22 Design Patterns, Software Architecture, NestJS, and Laravel with UML diagrams and code examples.';
  const ogImageAlt = isBn
    ? 'Dev Knowledge Hub (বাংলা) - OOP, SOLID, Design Patterns, Architecture, NestJS ও Laravel'
    : 'Dev Knowledge Hub - Programming, OOP, SOLID, Design Patterns, Software Architecture, NestJS & Laravel';
  const searchTarget = isBn
    ? `${SITE_URL}/bn/?q={search_term_string}`
    : `${SITE_URL}/?q={search_term_string}`;

  return {
    lang,
    path,
    enPath,
    bnPath: toLangPath(enPath, 'bn'),
    hubId: null,
    partId: null,
    patternSlug: null,
    subtopicSlug: null,
    title,
    description,
    ogImageAlt,
    canonical,
    alternates: buildAlternates(enPath),
    lastmod: '2026-12-29',
    robots: 'index, follow',
    ogType: 'website',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        alternateName: 'Developer Handbook',
        url: canonical,
        description,
        inLanguage: lang,
        author: buildAuthorNode(),
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: searchTarget,
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: AUTHOR_NAME,
        url: AUTHOR_URL,
        sameAs: Array.from(
          new Set([
            AUTHOR_URL,
            REPO_URL,
            ...CREATOR_PROFILE.links.map((link) => link.href).filter(Boolean),
          ])
        ),
      },
    ],
  };
}

function buildOopHubEntry(lang) {
  const enPath = '/oop/';
  const path = toLangPath(enPath, lang);
  const canonical = `${SITE_URL}${path}`;
  const isBn = lang === 'bn';
  const title = isBn
    ? 'OOP ও SOLID Principles বাংলা গাইড: ৬টি মডিউল | Dev Hub'
    : 'OOP & SOLID Principles Guide: Classes to DIP | Dev Hub';
  const description = clampDescription(
    isBn
      ? 'সহজ বাংলায় Object-Oriented Programming (Parts 01–05) এবং SOLID Principles (Part 06) একসাথে: Four Pillars, Relationships ও কোড উদাহরণ।'
      : 'Master Object-Oriented Programming and SOLID Principles in Bengali and English across 6 structured modules covering the Four Pillars, relationships, SRP, OCP, and DIP.'
  );
  const ogImageAlt = isBn
    ? 'OOP ও SOLID Principles বাংলা গাইড - ৬টি মডিউল'
    : 'OOP & SOLID Principles Guide: Classes to DIP';

  return {
    lang,
    path,
    enPath,
    bnPath: toLangPath(enPath, 'bn'),
    hubId: 'oop',
    partId: null,
    patternSlug: null,
    subtopicSlug: null,
    title,
    description,
    ogImageAlt,
    canonical,
    alternates: buildAlternates(enPath),
    lastmod: '2026-12-29',
    robots: 'index, follow',
    ogType: 'website',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: isBn ? 'OOP ও SOLID Principles বাংলা গাইড' : 'OOP & SOLID Principles Guide',
        description,
        url: canonical,
        inLanguage: lang,
        datePublished: '2026-12-24',
        dateModified: '2026-12-29',
        isPartOf: {
          '@type': 'WebSite',
          name: SITE_NAME,
          url: `${SITE_URL}${toLangPath('/', lang)}`,
        },
        author: buildAuthorNode(),
        publisher: buildAuthorNode(),
      },
      buildBreadcrumbJsonLd([
        { name: isBn ? 'হোম' : 'Home', url: `${SITE_URL}${toLangPath('/', lang)}` },
        { name: isBn ? 'OOP ও SOLID Principles' : 'OOP & SOLID Principles', url: canonical },
      ]),
    ],
  };
}

function buildPartEntry(def, lang) {
  const isBn = lang === 'bn';
  const enPath = def.path;
  const path = toLangPath(enPath, lang);
  const canonical = `${SITE_URL}${path}`;
  const title = isBn ? def.titleBn : def.title;
  const description = clampDescription(isBn ? def.descriptionBn : def.description);
  const ogImageAlt = `${title.replace(/\s*\|\s*Dev Hub$/, '')} - ${SITE_NAME}`;
  const homeUrl = `${SITE_URL}${toLangPath('/', lang)}`;
  const breadcrumbItems =
    def.parentHub === 'oop'
      ? [
          { name: isBn ? 'হোম' : 'Home', url: homeUrl },
          { name: 'OOP & SOLID Principles', url: `${SITE_URL}${toLangPath('/oop/', lang)}` },
          { name: isBn ? def.breadcrumbLabelBn : def.breadcrumbLabel, url: canonical },
        ]
      : [
          { name: isBn ? 'হোম' : 'Home', url: homeUrl },
          { name: isBn ? def.breadcrumbLabelBn : def.breadcrumbLabel, url: canonical },
        ];

  return {
    lang,
    path,
    enPath,
    bnPath: toLangPath(enPath, 'bn'),
    hubId: null,
    partId: def.partId,
    patternSlug: null,
    subtopicSlug: null,
    title,
    description,
    ogImageAlt,
    canonical,
    alternates: buildAlternates(enPath),
    lastmod: def.dateModified,
    robots: 'index, follow',
    ogType: 'article',
    jsonLd: [
      buildArticleJsonLd({
        title,
        description,
        canonical,
        keywords: def.keywords,
        articleSection: def.articleSection,
        datePublished: def.datePublished,
        dateModified: def.dateModified,
        lang,
      }),
      buildBreadcrumbJsonLd(breadcrumbItems),
    ],
  };
}

function buildSubtopicEntry(def, lang) {
  const isBn = lang === 'bn';
  const enPath = def.path;
  const path = toLangPath(enPath, lang);
  const canonical = `${SITE_URL}${path}`;
  const title = isBn ? def.titleBn : def.title;
  const description = clampDescription(isBn ? def.descriptionBn : def.description);
  const ogImageAlt = `${title.replace(/\s*\|\s*Dev Hub$/, '')} - ${SITE_NAME}`;
  const homeUrl = `${SITE_URL}${toLangPath('/', lang)}`;
  const parentUrl = `${SITE_URL}${toLangPath(def.parentPath, lang)}`;

  return {
    lang,
    path,
    enPath,
    bnPath: toLangPath(enPath, 'bn'),
    hubId: null,
    partId: def.partId,
    patternSlug: null,
    subtopicSlug: def.subtopicSlug,
    title,
    description,
    ogImageAlt,
    canonical,
    alternates: buildAlternates(enPath),
    lastmod: def.dateModified,
    robots: 'index, follow',
    ogType: 'article',
    jsonLd: [
      buildArticleJsonLd({
        title,
        description,
        canonical,
        keywords: def.keywords,
        articleSection: def.articleSection,
        datePublished: def.datePublished,
        dateModified: def.dateModified,
        lang,
      }),
      buildBreadcrumbJsonLd([
        { name: isBn ? 'হোম' : 'Home', url: homeUrl },
        { name: isBn ? def.parentLabelBn : def.parentLabel, url: parentUrl },
        { name: isBn ? def.breadcrumbLabelBn : def.breadcrumbLabel, url: canonical },
      ]),
    ],
  };
}

const CATEGORY_NAME_MAP = {
  creational: 'Creational',
  structural: 'Structural',
  behavioral: 'Behavioral',
};

function buildPatternEntry(pat, lang) {
  const isBn = lang === 'bn';
  const enPath = `/design-patterns/${pat.slug}/`;
  const path = toLangPath(enPath, lang);
  const canonical = `${SITE_URL}${path}`;
  const catLabel = CATEGORY_NAME_MAP[pat.category] || 'Design Pattern';

  let title;
  if (isBn) {
    const fullBn = `${pat.nameEn} Pattern বাংলা: UML ও কোড | Dev Hub`;
    title = fullBn.length <= 60 ? fullBn : `${pat.nameEn} বাংলা: UML ও কোড | Dev Hub`;
  } else {
    const fullEn = `${pat.nameEn} Pattern (${catLabel}): UML & Code | Dev Hub`;
    title = fullEn.length <= 60 ? fullEn : `${pat.nameEn} Pattern: UML & Code | Dev Hub`;
  }

  const rawDesc = isBn
    ? `${pat.nameEn} (${catLabel}) ডিজাইন প্যাটার্ন সহজ বাংলায়: ${pat.shortSummaryBn || pat.shortSummaryEn} UML ডায়াগ্রাম, Before/After ও JS, PHP, C কোডসহ।`
    : `Learn the ${pat.nameEn} ${catLabel.toLowerCase()} design pattern: ${pat.shortSummaryEn} Includes UML diagram, Before/After comparison, and JS, PHP, and C code.`;
  const description = clampDescription(rawDesc);
  const ogImageAlt = `${title.replace(/\s*\|\s*Dev Hub$/, '')} - ${SITE_NAME}`;

  return {
    lang,
    path,
    enPath,
    bnPath: toLangPath(enPath, 'bn'),
    hubId: null,
    partId: 'part-07',
    patternSlug: pat.slug,
    subtopicSlug: null,
    title,
    description,
    ogImageAlt,
    canonical,
    alternates: buildAlternates(enPath),
    lastmod: '2026-12-29',
    robots: 'index, follow',
    ogType: 'article',
    jsonLd: [
      buildArticleJsonLd({
        title,
        description,
        canonical,
        keywords: [
          pat.nameEn,
          `${pat.nameEn} pattern`,
          `${catLabel} design pattern`,
          'Design Patterns UML',
        ],
        articleSection: `Design Patterns - ${catLabel}`,
        datePublished: '2026-12-23',
        dateModified: '2026-12-29',
        lang,
      }),
      buildBreadcrumbJsonLd([
        { name: isBn ? 'হোম' : 'Home', url: `${SITE_URL}${toLangPath('/', lang)}` },
        { name: 'Design Patterns', url: `${SITE_URL}${toLangPath('/design-patterns/', lang)}` },
        { name: pat.nameEn, url: canonical },
      ]),
    ],
  };
}

const EN_ROUTES = [
  buildHomeEntry('en'),
  buildOopHubEntry('en'),
  ...PART_SEO_DEFINITIONS.map((def) => buildPartEntry(def, 'en')),
  ...SUBTOPIC_SEO_DEFINITIONS.map((def) => buildSubtopicEntry(def, 'en')),
  ...PATTERN_SEO_INDEX.map((pat) => buildPatternEntry(pat, 'en')),
];

const BN_ROUTES = [
  buildHomeEntry('bn'),
  buildOopHubEntry('bn'),
  ...PART_SEO_DEFINITIONS.map((def) => buildPartEntry(def, 'bn')),
  ...SUBTOPIC_SEO_DEFINITIONS.map((def) => buildSubtopicEntry(def, 'bn')),
  ...PATTERN_SEO_INDEX.map((pat) => buildPatternEntry(pat, 'bn')),
];

export const PUBLIC_SEO_ROUTES = [...EN_ROUTES, ...BN_ROUTES];

const SEO_BY_PATH = Object.fromEntries(
  PUBLIC_SEO_ROUTES.map((entry) => [entry.path, entry])
);

export const NOT_FOUND_SEO = {
  lang: 'en',
  path: '/404.html',
  hubId: null,
  partId: null,
  patternSlug: null,
  subtopicSlug: null,
  title: '404 Page Not Found | Dev Knowledge Hub',
  description:
    'The requested documentation page could not be found. Browse OOP & SOLID Principles, Design Patterns, Software Architecture, NestJS, and Laravel guides.',
  canonical: null,
  alternates: null,
  robots: 'noindex, follow',
  ogType: 'website',
  jsonLd: [],
};

export const PART_LABELS_FOR_LINKS = Object.fromEntries(
  PART_SEO_DEFINITIONS.map((def) => [def.partId, def.breadcrumbLabel])
);

function normalizeBasePrefix(baseUrl = '/') {
  const raw = String(baseUrl || '/').trim();
  if (!raw || raw === '.' || raw === './' || raw === '/') return '';
  const withLead = raw.startsWith('/') ? raw : `/${raw}`;
  return withLead.endsWith('/') ? withLead.slice(0, -1) : withLead;
}

export function getRoutePathForTarget(target = {}, baseUrl = '/') {
  const prefix = normalizeBasePrefix(baseUrl);
  const {
    lang = 'en',
    hubId = null,
    partId = null,
    patternSlug = null,
    subtopicSlug = null,
    hash = '',
  } = target || {};
  let enPath = '/';

  if (hubId && HUB_ID_TO_PATH[hubId]) {
    enPath = HUB_ID_TO_PATH[hubId];
  } else if (partId && subtopicSlug && SUBTOPIC_ID_TO_PATH[`${partId}:${subtopicSlug}`]) {
    enPath = SUBTOPIC_ID_TO_PATH[`${partId}:${subtopicSlug}`];
  } else if (partId === 'part-07' && patternSlug) {
    enPath = `/design-patterns/${patternSlug}/`;
  } else if (partId && PART_ID_TO_PATH[partId]) {
    enPath = PART_ID_TO_PATH[partId];
  }

  const localizedPath = toLangPath(enPath, lang === 'bn' ? 'bn' : 'en');
  const hashSuffix = hash ? `#${String(hash).replace(/^#/, '')}` : '';
  return `${prefix}${localizedPath}${hashSuffix}`;
}

export function resolveRouteFromLocation(pathname = '/', search = '', baseUrl = '/') {
  const prefix = normalizeBasePrefix(baseUrl);
  let cleanPath = String(pathname || '/');

  if (prefix && cleanPath.startsWith(prefix)) {
    cleanPath = cleanPath.slice(prefix.length) || '/';
  }

  cleanPath = cleanPath.replace(/\/index\.html$/i, '/');
  if (!cleanPath.startsWith('/')) cleanPath = `/${cleanPath}`;
  if (cleanPath !== '/' && !cleanPath.endsWith('/')) cleanPath = `${cleanPath}/`;

  let lang = 'en';
  let innerPath = cleanPath;
  if (cleanPath === '/bn/' || cleanPath.startsWith('/bn/')) {
    lang = 'bn';
    innerPath = cleanPath.slice(3) || '/';
    if (!innerPath.startsWith('/')) innerPath = `/${innerPath}`;
  }

  const params = new URLSearchParams(search || '');
  const queryPart = params.get('part');
  const queryPattern = params.get('pattern');
  const searchQueryParam = params.get('q') || '';

  if (innerPath === '/' && queryPart && PART_ID_TO_PATH[queryPart]) {
    const validPattern =
      queryPart === 'part-07' && queryPattern && PATTERN_SLUG_SET.has(queryPattern)
        ? queryPattern
        : null;
    return {
      isNotFound: false,
      lang,
      hubId: null,
      partId: queryPart,
      patternSlug: validPattern,
      subtopicSlug: null,
      searchQueryParam: '',
      needsCanonicalReplace: true,
    };
  }

  if (LEGACY_FLAT_PATH_TO_PART_ID[innerPath]) {
    return {
      isNotFound: false,
      lang,
      hubId: null,
      partId: LEGACY_FLAT_PATH_TO_PART_ID[innerPath],
      patternSlug: null,
      subtopicSlug: null,
      searchQueryParam: '',
      needsCanonicalReplace: true,
    };
  }

  if (cleanPath === '/404.html/' || cleanPath === '/404/' || innerPath === '/404.html/' || innerPath === '/404/') {
    return {
      isNotFound: true,
      lang,
      hubId: null,
      partId: null,
      patternSlug: null,
      subtopicSlug: null,
      searchQueryParam: '',
      needsCanonicalReplace: false,
    };
  }

  const lookupPath = toLangPath(innerPath, lang);
  const exactMatch = SEO_BY_PATH[lookupPath];
  if (exactMatch) {
    return {
      isNotFound: false,
      lang: exactMatch.lang,
      hubId: exactMatch.hubId || null,
      partId: exactMatch.partId || null,
      patternSlug: exactMatch.patternSlug || null,
      subtopicSlug: exactMatch.subtopicSlug || null,
      searchQueryParam: innerPath === '/' ? searchQueryParam : '',
      needsCanonicalReplace: false,
    };
  }

  return {
    isNotFound: true,
    lang,
    hubId: null,
    partId: null,
    patternSlug: null,
    subtopicSlug: null,
    searchQueryParam: '',
    needsCanonicalReplace: false,
  };
}

export function getSeoForState({
  isNotFound = false,
  lang = 'en',
  hubId = null,
  partId = null,
  patternSlug = null,
  subtopicSlug = null,
} = {}) {
  if (isNotFound) return NOT_FOUND_SEO;
  const targetLang = lang === 'bn' ? 'bn' : 'en';

  if (hubId && HUB_ID_TO_PATH[hubId]) {
    const entry = SEO_BY_PATH[toLangPath(HUB_ID_TO_PATH[hubId], targetLang)];
    if (entry) return entry;
  }
  if (partId && subtopicSlug && SUBTOPIC_ID_TO_PATH[`${partId}:${subtopicSlug}`]) {
    const entry = SEO_BY_PATH[toLangPath(SUBTOPIC_ID_TO_PATH[`${partId}:${subtopicSlug}`], targetLang)];
    if (entry) return entry;
  }
  if (partId === 'part-07' && patternSlug) {
    const entry = SEO_BY_PATH[toLangPath(`/design-patterns/${patternSlug}/`, targetLang)];
    if (entry) return entry;
  }
  if (partId && PART_ID_TO_PATH[partId]) {
    const entry = SEO_BY_PATH[toLangPath(PART_ID_TO_PATH[partId], targetLang)];
    if (entry) return entry;
  }
  return SEO_BY_PATH[toLangPath('/', targetLang)];
}
