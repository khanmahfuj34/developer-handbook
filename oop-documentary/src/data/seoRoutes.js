import { ALL_DESIGN_PATTERNS, DESIGN_PATTERN_CATEGORIES } from '../topics/design-patterns/data/index.js';
import { CREATOR_PROFILE } from './creatorProfile.js';

export const SITE_URL = 'https://developerhandbook.pages.dev';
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
    title: 'OOP Fundamentals Explained: Objects, Classes & Concepts | Dev Hub',
    description:
      'Learn Object-Oriented Programming from scratch in Bengali and English with real-world examples, JavaScript, C, and PHP code comparisons, and revision notes.',
    keywords: [
      'Object-Oriented Programming',
      'OOP fundamentals',
      'classes and objects',
      'OOP tutorial Bengali English',
    ],
    articleSection: 'OOP & SOLID Principles',
    parentHub: 'oop',
  },
  {
    partId: 'part-02',
    path: '/oop/ai-era/',
    breadcrumbLabel: 'OOP in the Age of AI',
    title: 'Why OOP Matters in the AI Era: Engineering Guide | Dev Hub',
    description:
      'Discover why Object-Oriented Programming fundamentals stay essential when reviewing AI-generated code, managing architecture, and designing maintainable software.',
    keywords: [
      'OOP in AI era',
      'software engineering fundamentals',
      'reviewing AI code',
      'Object-Oriented Programming',
    ],
    articleSection: 'OOP & SOLID Principles',
    parentHub: 'oop',
  },
  {
    partId: 'part-03',
    path: '/oop/core-fundamentals/',
    breadcrumbLabel: 'OOP Core Fundamentals',
    title: 'OOP Core Fundamentals: State, Behavior & Constructors | Dev Hub',
    description:
      'Deep dive into classes, objects, constructors, attributes, methods, and message passing across JavaScript, C, and PHP with bilingual explanations.',
    keywords: [
      'OOP core fundamentals',
      'state and behavior',
      'constructors and methods',
      'JavaScript PHP C OOP',
    ],
    articleSection: 'OOP & SOLID Principles',
    parentHub: 'oop',
  },
  {
    partId: 'part-04',
    path: '/oop/four-pillars/',
    breadcrumbLabel: 'Four Pillars of OOP',
    title: 'Four Pillars of OOP: Encapsulation, Inheritance & More | Dev Hub',
    description:
      'Master Encapsulation, Abstraction, Inheritance, and Polymorphism with practical JavaScript, PHP, and C code examples, common mistakes, and self-checks.',
    keywords: [
      'OOP principles',
      'four pillars of OOP',
      'encapsulation abstraction inheritance polymorphism',
      'OOP interview prep',
    ],
    articleSection: 'OOP & SOLID Principles',
    parentHub: 'oop',
  },
  {
    partId: 'part-05',
    path: '/oop/relationships/',
    breadcrumbLabel: 'OOP Relationships',
    title: 'OOP Relationships: Composition, Aggregation & Coupling | Dev Hub',
    description:
      'Compare Association, Aggregation, Composition, Inheritance, Dependency, and Cohesion in OOP with clear bilingual explanations and multi-language code.',
    keywords: [
      'OOP relationships',
      'composition vs inheritance',
      'aggregation vs composition',
      'coupling and cohesion',
    ],
    articleSection: 'OOP & SOLID Principles',
    parentHub: 'oop',
  },
  {
    partId: 'part-06',
    path: '/oop/solid-principles/',
    breadcrumbLabel: 'SOLID Principles',
    title: 'SOLID Principles Guide: SRP, OCP, LSP, ISP & DIP | Dev Hub',
    description:
      'Learn all five SOLID Principles through one practical shopping-cart story with JavaScript, PHP, and C implementations, common pitfalls, and answer keys.',
    keywords: [
      'SOLID principles',
      'Single Responsibility Principle',
      'Open Closed Principle',
      'Dependency Inversion Principle',
    ],
    articleSection: 'OOP & SOLID Principles - SOLID',
    parentHub: 'oop',
  },
  {
    partId: 'part-07',
    path: '/design-patterns/',
    breadcrumbLabel: 'Design Patterns',
    title: '22 Software Design Patterns with UML & Code Examples | Dev Hub',
    description:
      'Complete catalog of 22 classic Creational, Structural, and Behavioral Design Patterns with custom SVG UML diagrams, flow visuals, and JS, PHP, and C code.',
    keywords: [
      'Design Patterns',
      'Creational Structural Behavioral patterns',
      'software design patterns UML',
      'Gang of Four patterns',
    ],
    articleSection: 'Design Patterns',
  },
  {
    partId: 'part-08',
    path: '/software-architecture/',
    breadcrumbLabel: 'Software Architecture',
    title: 'Software Architecture: Clean, Hexagonal, MVC & DDD | Dev Hub',
    description:
      'Understand Layered, MVC, Clean, Hexagonal, Monolith vs Microservices, and DDD with Dependency Injection, 18 interview Q&A, a 4-week roadmap, and capstone.',
    keywords: [
      'Software Architecture',
      'Clean Architecture',
      'Hexagonal Architecture',
      'Dependency Injection',
      'MVC Layered DDD',
    ],
    articleSection: 'Software Architecture',
  },
  {
    partId: 'part-09',
    path: '/nestjs-architecture/',
    breadcrumbLabel: 'NestJS Architecture',
    title: 'NestJS Architecture, Folder Structure & Request Lifecycle | Dev Hub',
    description:
      'Complete TypeScript backend guide covering NestJS modular architecture, folder structure, 12-step request lifecycle, DI/IoC, CQRS, and 20 interview Q&A.',
    keywords: [
      'NestJS Architecture',
      'NestJS Request Lifecycle',
      'Dependency Injection',
      'Backend Development',
      'NestJS folder structure',
    ],
    articleSection: 'Backend Development',
  },
  {
    partId: 'part-10',
    path: '/laravel-architecture/',
    breadcrumbLabel: 'Laravel Architecture',
    title: 'Laravel 13 Complete Architecture: Lifecycle to Production | Dev Hub',
    description:
      'Beginner-to-production Laravel 13 architecture guide covering MVC, Layered design, 15-step request lifecycle, folder structure, REST API flow, security, and deployment.',
    keywords: [
      'Laravel 13 Architecture',
      'Laravel Request Lifecycle',
      'Laravel Service Container',
      'Laravel REST API',
      'Backend Development',
    ],
    articleSection: 'Backend Development',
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

function buildArticleJsonLd({ title, description, canonical, keywords, articleSection }) {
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
    inLanguage: ['bn', 'en'],
    image: OG_IMAGE_URL,
    articleSection,
    keywords: keywords.join(', '),
    author: buildAuthorNode(),
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  };
}

const HOME_SEO_ENTRY = {
  path: '/',
  hubId: null,
  partId: null,
  patternSlug: null,
  title: 'Dev Knowledge Hub: Learn Software Engineering & Architecture',
  description:
    'A bilingual (Bangla & English) software engineering knowledge platform covering backend development, NestJS, software architecture, system design, SOLID, and OOP.',
  canonical: `${SITE_URL}/`,
  robots: 'index, follow',
  ogType: 'website',
  priority: '1.0',
  changefreq: 'weekly',
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      alternateName: 'Developer Handbook',
      url: `${SITE_URL}/`,
      description:
        'A bilingual (Bangla & English) software engineering knowledge platform covering programming, backend development, NestJS, software architecture, design patterns, and SOLID principles.',
      inLanguage: ['bn', 'en'],
      author: buildAuthorNode(),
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

const OOP_HUB_SEO_ENTRY = {
  path: '/oop/',
  hubId: 'oop',
  partId: null,
  patternSlug: null,
  title: 'OOP & SOLID Principles Complete Guide: Classes to DIP | Dev Hub',
  description: clampDescription(
    'Master Object-Oriented Programming and SOLID Principles in Bengali and English across 6 structured modules covering the Four Pillars, relationships, SRP, OCP, and DIP.'
  ),
  canonical: `${SITE_URL}/oop/`,
  robots: 'index, follow',
  ogType: 'website',
  priority: '0.9',
  changefreq: 'monthly',
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'OOP & SOLID Principles Complete Guide',
      description:
        'Structured bilingual learning hub uniting Object-Oriented Programming (Parts 01-05) and SOLID Principles (Part 06) with JavaScript, PHP, and C examples.',
      url: `${SITE_URL}/oop/`,
      inLanguage: ['bn', 'en'],
      isPartOf: {
        '@type': 'WebSite',
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
      author: buildAuthorNode(),
    },
    buildBreadcrumbJsonLd([
      { name: 'Home', url: `${SITE_URL}/` },
      { name: 'OOP & SOLID Principles', url: `${SITE_URL}/oop/` },
    ]),
  ],
};

const PART_SEO_ENTRIES = PART_SEO_DEFINITIONS.map((def) => {
  const canonical = `${SITE_URL}${def.path}`;
  const breadcrumbItems =
    def.parentHub === 'oop'
      ? [
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'OOP & SOLID Principles', url: `${SITE_URL}/oop/` },
          { name: def.breadcrumbLabel, url: canonical },
        ]
      : [
          { name: 'Home', url: `${SITE_URL}/` },
          { name: def.breadcrumbLabel, url: canonical },
        ];

  return {
    path: def.path,
    hubId: null,
    partId: def.partId,
    patternSlug: null,
    title: def.title,
    description: clampDescription(def.description),
    canonical,
    robots: 'index, follow',
    ogType: 'article',
    priority:
      def.partId === 'part-10' ||
      def.partId === 'part-09' ||
      def.partId === 'part-08' ||
      def.partId === 'part-07'
        ? '0.9'
        : '0.8',
    changefreq: 'monthly',
    jsonLd: [
      buildArticleJsonLd({
        title: def.title,
        description: clampDescription(def.description),
        canonical,
        keywords: def.keywords,
        articleSection: def.articleSection,
      }),
      buildBreadcrumbJsonLd(breadcrumbItems),
    ],
  };
});

const CATEGORY_NAME_MAP = Object.fromEntries(
  DESIGN_PATTERN_CATEGORIES.map((c) => [c.id, c.shortLabel.en])
);

const PATTERN_SEO_ENTRIES = ALL_DESIGN_PATTERNS.map((pat) => {
  const path = `/design-patterns/${pat.slug}/`;
  const canonical = `${SITE_URL}${path}`;
  const catLabel = CATEGORY_NAME_MAP[pat.category] || 'Design Pattern';
  const title = `${pat.name.en} Pattern (${catLabel}): UML & Code | Dev Hub`;
  const rawDesc = `Learn the ${pat.name.en} ${catLabel.toLowerCase()} design pattern: ${pat.shortSummary.en} Includes UML diagram, Before/After comparison, and JS, PHP, and C code.`;
  const description = clampDescription(rawDesc);

  return {
    path,
    hubId: null,
    partId: 'part-07',
    patternSlug: pat.slug,
    title,
    description,
    canonical,
    robots: 'index, follow',
    ogType: 'article',
    priority: '0.7',
    changefreq: 'monthly',
    jsonLd: [
      buildArticleJsonLd({
        title,
        description,
        canonical,
        keywords: [pat.name.en, `${pat.name.en} pattern`, `${catLabel} design pattern`, 'Design Patterns UML'],
        articleSection: `Design Patterns - ${catLabel}`,
      }),
      buildBreadcrumbJsonLd([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Design Patterns', url: `${SITE_URL}/design-patterns/` },
        { name: pat.name.en, url: canonical },
      ]),
    ],
  };
});

export const PUBLIC_SEO_ROUTES = [
  HOME_SEO_ENTRY,
  OOP_HUB_SEO_ENTRY,
  ...PART_SEO_ENTRIES,
  ...PATTERN_SEO_ENTRIES,
];

const SEO_BY_PATH = Object.fromEntries(
  PUBLIC_SEO_ROUTES.map((entry) => [entry.path, entry])
);

export const NOT_FOUND_SEO = {
  path: '/404.html',
  hubId: null,
  partId: null,
  patternSlug: null,
  title: '404 Page Not Found | Dev Knowledge Hub',
  description:
    'The requested documentation page could not be found. Browse OOP & SOLID Principles, Design Patterns, Software Architecture, NestJS, and Laravel guides.',
  canonical: `${SITE_URL}/`,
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
  const { hubId = null, partId = null, patternSlug = null, hash = '' } = target || {};
  let relPath = '/';

  if (hubId && HUB_ID_TO_PATH[hubId]) {
    relPath = HUB_ID_TO_PATH[hubId];
  } else if (partId === 'part-07' && patternSlug) {
    relPath = `/design-patterns/${patternSlug}/`;
  } else if (partId && PART_ID_TO_PATH[partId]) {
    relPath = PART_ID_TO_PATH[partId];
  }

  const hashSuffix = hash ? `#${String(hash).replace(/^#/, '')}` : '';
  return `${prefix}${relPath}${hashSuffix}`;
}

export function resolveRouteFromLocation(pathname = '/', search = '', baseUrl = '/') {
  const prefix = normalizeBasePrefix(baseUrl);
  let cleanPath = String(pathname || '/');

  if (prefix && cleanPath.startsWith(prefix)) {
    cleanPath = cleanPath.slice(prefix.length) || '/';
  }

  // Strip index.html suffix if opened via static file path
  cleanPath = cleanPath.replace(/\/index\.html$/i, '/');
  if (!cleanPath.startsWith('/')) cleanPath = `/${cleanPath}`;
  if (cleanPath !== '/' && !cleanPath.endsWith('/')) cleanPath = `${cleanPath}/`;

  // Backward-compatible legacy query params: ?part=part-09 & ?part=part-07&pattern=<slug>
  const params = new URLSearchParams(search || '');
  const queryPart = params.get('part');
  const queryPattern = params.get('pattern');

  if (cleanPath === '/' && queryPart && PART_ID_TO_PATH[queryPart]) {
    const validPattern =
      queryPart === 'part-07' &&
      queryPattern &&
      ALL_DESIGN_PATTERNS.some((p) => p.slug === queryPattern)
        ? queryPattern
        : null;
    return {
      isNotFound: false,
      hubId: null,
      partId: queryPart,
      patternSlug: validPattern,
      needsCanonicalReplace: true,
    };
  }

  // Legacy flat OOP & SOLID URLs upgrade cleanly to nested /oop/.../ canonicals
  if (LEGACY_FLAT_PATH_TO_PART_ID[cleanPath]) {
    return {
      isNotFound: false,
      hubId: null,
      partId: LEGACY_FLAT_PATH_TO_PART_ID[cleanPath],
      patternSlug: null,
      needsCanonicalReplace: true,
    };
  }

  if (cleanPath === '/404.html/' || cleanPath === '/404/') {
    return {
      isNotFound: true,
      hubId: null,
      partId: null,
      patternSlug: null,
      needsCanonicalReplace: false,
    };
  }

  const exactMatch = SEO_BY_PATH[cleanPath];
  if (exactMatch) {
    return {
      isNotFound: false,
      hubId: exactMatch.hubId || null,
      partId: exactMatch.partId || null,
      patternSlug: exactMatch.patternSlug || null,
      needsCanonicalReplace: false,
    };
  }

  return {
    isNotFound: true,
    hubId: null,
    partId: null,
    patternSlug: null,
    needsCanonicalReplace: false,
  };
}

export function getSeoForState({
  isNotFound = false,
  hubId = null,
  partId = null,
  patternSlug = null,
} = {}) {
  if (isNotFound) return NOT_FOUND_SEO;
  if (hubId && HUB_ID_TO_PATH[hubId]) {
    const hubEntry = SEO_BY_PATH[HUB_ID_TO_PATH[hubId]];
    if (hubEntry) return hubEntry;
  }
  if (partId === 'part-07' && patternSlug) {
    const patEntry = SEO_BY_PATH[`/design-patterns/${patternSlug}/`];
    if (patEntry) return patEntry;
  }
  if (partId && PART_ID_TO_PATH[partId]) {
    const partEntry = SEO_BY_PATH[PART_ID_TO_PATH[partId]];
    if (partEntry) return partEntry;
  }
  return HOME_SEO_ENTRY;
}
