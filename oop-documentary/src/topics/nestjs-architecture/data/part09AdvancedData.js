export const NESTJS_INTERVIEW_QA = [
  {
    id: 1,
    level: 'beginner',
    q: '1. What is NestJS?',
    a: {
      bn: 'TypeScript-based Node.js backend framework।',
      en: 'A progressive TypeScript-based Node.js backend framework for building scalable server-side applications.',
    },
  },
  {
    id: 2,
    level: 'beginner',
    q: '2. What is a Module?',
    a: {
      bn: 'Application functionality organize করার building block।',
      en: 'The core building block used to organize related controllers, providers, and exports.',
    },
  },
  {
    id: 3,
    level: 'beginner',
    q: '3. What is a Controller?',
    a: {
      bn: 'HTTP Request handle করার component।',
      en: 'The presentation component responsible for handling incoming HTTP routes and returning responses.',
    },
  },
  {
    id: 4,
    level: 'beginner',
    q: '4. What is a Provider?',
    a: {
      bn: 'NestJS DI Container দ্বারা manage করা injectable component।',
      en: 'An injectable class, value, or factory managed by the NestJS Dependency Injection container.',
    },
  },
  {
    id: 5,
    level: 'beginner',
    q: '5. What is Dependency Injection?',
    a: {
      bn: 'Dependency বাইরে থেকে গ্রহণ করার design pattern।',
      en: 'A design pattern where a class receives its required dependencies from outside instead of creating them directly.',
    },
  },
  {
    id: 6,
    level: 'intermediate',
    q: '6. What is the difference between Middleware and Guard?',
    a: {
      bn: 'Middleware request preprocessing করে, Guard route access permission নির্ধারণ করে।',
      en: 'Middleware runs initial request preprocessing; Guards decide whether a request has permission to access a route.',
    },
  },
  {
    id: 7,
    level: 'intermediate',
    q: '7. What is the purpose of DTO?',
    a: {
      bn: 'Data structure এবং validation rules define করা।',
      en: 'Defines the contract shape and validation rules for incoming and outgoing data payloads.',
    },
  },
  {
    id: 8,
    level: 'intermediate',
    q: '8. What is an Interceptor?',
    a: {
      bn: 'Request এবং Response execution intercept এবং transform করার mechanism।',
      en: 'A mechanism that wraps handler execution to log, measure timing, or transform request/response data.',
    },
  },
  {
    id: 9,
    level: 'intermediate',
    q: '9. What is an Exception Filter?',
    a: {
      bn: 'Exception handle করে HTTP error response তৈরি করে।',
      en: 'Catches propagated exceptions and transforms them into consistent HTTP error responses.',
    },
  },
  {
    id: 10,
    level: 'intermediate',
    q: '10. What is the difference between Module imports and exports?',
    a: {
      bn: 'Imports অন্য Module-এর exported provider ব্যবহার করতে দেয়, exports নিজের provider অন্য Module-এর জন্য expose করে।',
      en: '`imports` grants access to another module’s exported providers; `exports` makes your own providers available to importing modules.',
    },
  },
  {
    id: 11,
    level: 'advanced',
    q: '11. Explain NestJS Dependency Injection internally.',
    a: {
      bn: 'NestJS module metadata এবং provider definitions ব্যবহার করে dependency graph resolve করে এবং প্রয়োজনীয় instances manage করে।',
      en: 'NestJS reads module metadata and provider definitions to build a dependency graph, resolve instances recursively, and manage their scopes.',
    },
  },
  {
    id: 12,
    level: 'advanced',
    q: '12. What is ExecutionContext?',
    a: {
      bn: 'ExecutionContext হলো একটি abstraction, যা বর্তমান handler, class এবং execution environment সম্পর্কে তথ্য সরবরাহ করে।',
      en: 'An abstraction providing metadata about the current route handler, controller class, and execution protocol (HTTP, RPC, WebSocket).',
    },
  },
  {
    id: 13,
    level: 'advanced',
    q: '13. What is the difference between Singleton and Request Scope?',
    a: {
      bn: 'Singleton provider সাধারণত shared application instance ব্যবহার করে, Request Scope প্রতিটি request-এর জন্য আলাদা instance তৈরি করে।',
      en: 'Singleton (`DEFAULT`) shares one instance across the app lifetime; `REQUEST` scope instantiates a fresh copy for each incoming request.',
    },
  },
  {
    id: 14,
    level: 'advanced',
    q: '14. What is Circular Dependency?',
    a: {
      bn: 'যখন দুই বা একাধিক dependency পরস্পরের ওপর নির্ভরশীল হয়।',
      en: 'Occurs when two or more classes or modules depend on each other directly or indirectly.',
    },
  },
  {
    id: 15,
    level: 'advanced',
    q: '15. What is the difference between Clean Architecture and Layered Architecture?',
    a: {
      bn: 'Layered Architecture responsibility অনুযায়ী layers ভাগ করে। Clean Architecture dependency direction এবং domain independence-এর ওপর বেশি গুরুত্ব দেয়।',
      en: 'Layered Architecture splits code by technical role; Clean Architecture strictly enforces inward dependency direction and domain independence.',
    },
  },
  {
    id: 16,
    level: 'advanced',
    q: '16. Why should Controllers remain thin?',
    a: {
      bn: 'যাতে HTTP handling এবং business logic আলাদা থাকে এবং application test ও maintain করা সহজ হয়।',
      en: 'Keeping controllers thin isolates HTTP concerns from business logic, making both easier to test, reuse, and maintain.',
    },
  },
  {
    id: 17,
    level: 'advanced',
    q: '17. How do you handle database transactions in NestJS?',
    a: {
      bn: 'Database ORM-এর transaction mechanism ব্যবহার করে একাধিক related operation atomicভাবে execute করা যায়।',
      en: 'Use your ORM’s transaction API (such as Prisma `$transaction`) so multiple related writes succeed or roll back atomically.',
    },
  },
  {
    id: 18,
    level: 'advanced',
    q: '18. How do you prevent sensitive data exposure?',
    a: {
      bn: 'DTO validation, response serialization, explicit field selection এবং proper authorization ব্যবহার করে।',
      en: 'Combine DTO validation (`whitelist: true`), explicit database field selection, response serialization, and strict authorization.',
    },
  },
  {
    id: 19,
    level: 'advanced',
    q: '19. How do you optimize NestJS performance?',
    a: {
      bn: 'Caching, efficient database queries, pagination, asynchronous processing, connection pooling এবং profiling ব্যবহার করে।',
      en: 'Apply caching, indexed/efficient queries, pagination, background queues, connection pooling, and profiling.',
    },
  },
  {
    id: 20,
    level: 'advanced',
    q: '20. When should you use Microservices?',
    a: {
      bn: 'যখন independent deployment, service-level scaling এবং organizational বা domain separation-এর প্রয়োজন থাকে।',
      en: 'Only when independent deployments, targeted scaling, or strong domain/team isolation justify the added operational complexity.',
    },
  },
];

export const NESTJS_ROADMAP_PHASES = [
  {
    phase: '01',
    topics: {
      bn: 'NestJS Fundamentals, Modules, Controllers, Providers',
      en: 'NestJS Fundamentals, Modules, Controllers, Providers',
    },
    level: 'Beginner',
  },
  {
    phase: '02',
    topics: {
      bn: 'Dependency Injection, Middleware, Guards',
      en: 'Dependency Injection, Middleware, Guards',
    },
    level: 'Intermediate',
  },
  {
    phase: '03',
    topics: {
      bn: 'DTO, Pipes, Interceptors, Filters',
      en: 'DTO, Pipes, Interceptors, Filters',
    },
    level: 'Intermediate',
  },
  {
    phase: '04',
    topics: {
      bn: 'PostgreSQL, Prisma, Authentication',
      en: 'PostgreSQL, Prisma, Authentication',
    },
    level: 'Intermediate',
  },
  {
    phase: '05',
    topics: {
      bn: 'Repository Pattern, SOLID, Design Patterns',
      en: 'Repository Pattern, SOLID, Design Patterns',
    },
    level: 'Advanced',
  },
  {
    phase: '06',
    topics: {
      bn: 'Clean Architecture, CQRS, Events',
      en: 'Clean Architecture, CQRS, Events',
    },
    level: 'Advanced',
  },
  {
    phase: '07',
    topics: {
      bn: 'Testing, Caching, Queues, Security',
      en: 'Testing, Caching, Queues, Security',
    },
    level: 'Advanced',
  },
  {
    phase: '08',
    topics: {
      bn: 'Docker, CI/CD, Monitoring, Deployment',
      en: 'Docker, CI/CD, Monitoring, Deployment',
    },
    level: 'Production',
  },
];

export const NESTJS_PROJECT = {
  heading: {
    bn: '39. Recommended Practical Project: E-Commerce Backend',
    en: '39. Recommended Practical Project: E-Commerce Backend',
  },
  intro: {
    bn: 'একটি Production-oriented E-commerce Backend তৈরি করে সব concept হাতে-কলমে প্রয়োগ করো।',
    en: 'Build a production-oriented E-commerce backend to practice every NestJS architectural layer together.',
  },
  modulesTree: `E-Commerce Backend
│
├── Auth Module
├── Users Module
├── Products Module
├── Categories Module
├── Cart Module
├── Orders Module
├── Payments Module
├── Inventory Module
├── Reviews Module
└── Notifications Module`,
  features: {
    bn: [
      'User Registration & Login',
      'JWT Authentication',
      'Role-Based Authorization',
      'Product CRUD',
      'Product Search & Filtering',
      'Shopping Cart',
      'Checkout',
      'Payment Integration',
      'Order Management',
      'Inventory Management',
      'Email Notifications',
      'Pagination',
      'Global Exception Handling',
      'API Documentation',
      'Unit & E2E Testing',
    ],
    en: [
      'User Registration & Login',
      'JWT Authentication',
      'Role-Based Authorization',
      'Product CRUD',
      'Product Search & Filtering',
      'Shopping Cart',
      'Checkout',
      'Payment Integration',
      'Order Management',
      'Inventory Management',
      'Email Notifications',
      'Pagination',
      'Global Exception Handling',
      'API Documentation',
      'Unit & E2E Testing',
    ],
  },
  techStack: [
    { tech: 'NestJS', purpose: { bn: 'Backend Framework', en: 'Backend Framework' } },
    { tech: 'TypeScript', purpose: { bn: 'Programming Language', en: 'Programming Language' } },
    { tech: 'PostgreSQL', purpose: { bn: 'Relational Database', en: 'Relational Database' } },
    { tech: 'Prisma', purpose: { bn: 'ORM', en: 'ORM' } },
    { tech: 'JWT', purpose: { bn: 'Authentication', en: 'Authentication' } },
    { tech: 'Redis', purpose: { bn: 'Caching', en: 'Caching' } },
    { tech: 'BullMQ', purpose: { bn: 'Background Jobs', en: 'Background Jobs' } },
    { tech: 'Jest', purpose: { bn: 'Testing', en: 'Testing' } },
    { tech: 'Docker', purpose: { bn: 'Containerization', en: 'Containerization' } },
    { tech: 'Swagger', purpose: { bn: 'API Documentation', en: 'API Documentation' } },
  ],
};

export const NESTJS_REVISION_SUMMARY = {
  flows: [
    {
      title: { bn: 'Application Structure', en: 'Application Structure' },
      steps: ['Application', 'main.ts', 'AppModule', 'Feature Modules (Auth, Users, Products, Orders)'],
    },
    {
      title: { bn: 'Request Processing', en: 'Request Processing' },
      steps: ['Client', 'HTTP Server', 'Middleware', 'Guards', 'Interceptor (Before)', 'Pipes', 'Controller', 'Service', 'Repository', 'Database'],
    },
    {
      title: { bn: 'Response Processing', en: 'Response Processing' },
      steps: ['Database Result', 'Repository', 'Service', 'Controller', 'Interceptor (After)', 'HTTP Response', 'Client'],
    },
    {
      title: { bn: 'Exception Processing', en: 'Exception Processing' },
      steps: ['Exception', 'Error Propagation', 'Exception Filter', 'Error Response', 'Client'],
    },
  ],
  responsibilities: [
    { component: 'Module', role: { bn: 'Organize', en: 'Organize' } },
    { component: 'Controller', role: { bn: 'Receive', en: 'Receive' } },
    { component: 'Service', role: { bn: 'Process', en: 'Process' } },
    { component: 'Repository', role: { bn: 'Query', en: 'Query' } },
    { component: 'DTO', role: { bn: 'Structure', en: 'Structure' } },
    { component: 'Middleware', role: { bn: 'Preprocess', en: 'Preprocess' } },
    { component: 'Guard', role: { bn: 'Protect', en: 'Protect' } },
    { component: 'Pipe', role: { bn: 'Validate', en: 'Validate' } },
    { component: 'Interceptor', role: { bn: 'Intercept', en: 'Intercept' } },
    { component: 'Filter', role: { bn: 'Handle Errors', en: 'Handle Errors' } },
    { component: 'Provider', role: { bn: 'Supply Dependencies', en: 'Supply Dependencies' } },
    { component: 'DI Container', role: { bn: 'Manage Dependencies', en: 'Manage Dependencies' } },
  ],
};

export const NESTJS_CONCLUSION = {
  lead: {
    bn: 'NestJS ভালোভাবে শেখার জন্য শুধু Controller, Service এবং Module-এর syntax জানা যথেষ্ট নয়। প্রতিটি component কেন আছে, কী দায়িত্ব পালন করে এবং অন্য component-এর সঙ্গে কীভাবে communicate করে সেটি বোঝা জরুরি।',
    en: 'Mastering NestJS takes more than memorizing controller, service, and module syntax. Understanding why each piece exists, what it owns, and how layers communicate is what builds reliable backends.',
  },
  principles: {
    bn: [
      '**Modular Architecture:** Application-কে feature অনুযায়ী ভাগ করতে হবে।',
      '**Separation of Concerns:** প্রতিটি component-এর নির্দিষ্ট দায়িত্ব থাকতে হবে।',
      '**Dependency Injection:** Dependency management সঠিকভাবে করতে হবে।',
      '**Request Lifecycle:** Request কীভাবে process হয় তা বুঝতে হবে।',
      '**Error Handling:** Consistent এবং secure error response নিশ্চিত করতে হবে।',
      '**Database Architecture:** Database access এবং business logic আলাদা রাখতে হবে।',
      '**Scalability:** Application বড় হওয়ার সঙ্গে সঙ্গে architecture maintainable রাখতে হবে।',
    ],
    en: [
      '**Modular Architecture:** Organize the codebase by cohesive business features.',
      '**Separation of Concerns:** Give every component one clear responsibility.',
      '**Dependency Injection:** Let the container manage dependency wiring cleanly.',
      '**Request Lifecycle:** Know the exact execution path of every request.',
      '**Error Handling:** Return consistent, secure HTTP error responses.',
      '**Database Architecture:** Separate data access concerns from business logic.',
      '**Scalability:** Keep the structure maintainable as the codebase grows.',
    ],
  },
  highlight: {
    bn: 'একটি HTTP Request কীভাবে Client থেকে Server-এ আসে, Middleware, Guard, Interceptor ও Pipe অতিক্রম করে Controller এবং Service-এর মাধ্যমে Database-এ পৌঁছায় এবং কীভাবে Response হিসেবে Client-এর কাছে ফিরে যায়, এই সম্পূর্ণ flow বুঝতে পারাই NestJS Architecture শেখার মূল ভিত্তি।',
    en: 'Understanding how an HTTP request travels from Client through Middleware, Guard, Interceptor, Pipe, Controller, Service, and Database, and returns as a shaped response, is the foundation of NestJS architecture.',
  },
  studyRec: {
    bn: 'প্রথমে Part 1 থেকে 5 ভালোভাবে বুঝবে। এরপর Part 6 থেকে 8-এর প্রতিটি component নিজে code করে দেখবে। সবশেষে Advanced Architecture এবং Practical Project-এ যাবে। এতে NestJS-এর ভিতরের architecture এবং বাস্তব implementation দুটোই পরিষ্কার হবে।',
    en: 'Start by mastering Parts 1 to 5, then code every component from Parts 6 to 8 yourself before moving into Advanced Architecture and the E-commerce Capstone project.',
  },
};

export const NESTJS_RESOURCES = [
  { label: 'NestJS Official Documentation', url: 'https://docs.nestjs.com/' },
  { label: 'NestJS Fundamentals (Custom Providers)', url: 'https://docs.nestjs.com/fundamentals/custom-providers' },
  { label: 'NestJS Request Lifecycle', url: 'https://docs.nestjs.com/faq/request-lifecycle' },
  { label: 'NestJS Modules', url: 'https://docs.nestjs.com/modules' },
  { label: 'NestJS Controllers', url: 'https://docs.nestjs.com/controllers' },
  { label: 'NestJS Providers', url: 'https://docs.nestjs.com/providers' },
  { label: 'NestJS Guards', url: 'https://docs.nestjs.com/guards' },
  { label: 'NestJS Interceptors', url: 'https://docs.nestjs.com/interceptors' },
  { label: 'NestJS Pipes', url: 'https://docs.nestjs.com/pipes' },
  { label: 'NestJS Exception Filters', url: 'https://docs.nestjs.com/exception-filters' },
];

export const NESTJS_PARTS_8_TO_13 = [
  {
    id: 'nest-part-8',
    partNumber: 8,
    shortLabel: { bn: 'Part 8: Application Lifecycle', en: 'Part 8: Application Lifecycle' },
    title: {
      bn: 'Part 8: Application Lifecycle',
      en: 'Part 8: Application Lifecycle',
    },
    topics: [
      {
        id: 'nest-t26',
        number: '26',
        heading: { bn: '26. Application Lifecycle কী?', en: '26. What is the Application Lifecycle?' },
        paragraphs: {
          bn: [
            'Application Lifecycle হলো Application শুরু হওয়া থেকে বন্ধ হওয়া পর্যন্ত বিভিন্ন initialization এবং shutdown process। এটি HTTP Request Lifecycle থেকে আলাদা।',
          ],
          en: [
            'The Application Lifecycle covers startup initialization and graceful shutdown events across the whole process, separate from per-request HTTP lifecycles.',
          ],
        },
        diagram: {
          type: 'nestjs-app-lifecycle',
          caption: {
            bn: 'NestJS Application Startup Flow এবং Shutdown Flow পাশাপাশি',
            en: 'Side-by-side NestJS application startup and graceful shutdown flows',
          },
        },
        table: {
          heading: { bn: 'Lifecycle Hooks', en: 'Lifecycle Hooks' },
          headers: { bn: ['Hook', 'দায়িত্ব'], en: ['Hook', 'Responsibility'] },
          rows: [
            { bn: ['onModuleInit', 'Module initialize হওয়ার পর'], en: ['onModuleInit', 'Runs once the host module dependencies are resolved'] },
            { bn: ['onApplicationBootstrap', 'Application bootstrap সম্পন্ন হওয়ার আগে'], en: ['onApplicationBootstrap', 'Runs once all modules initialize, before listening for connections'] },
            { bn: ['onModuleDestroy', 'Module destroy হওয়ার সময়'], en: ['onModuleDestroy', 'Runs after a termination signal is received'] },
            { bn: ['beforeApplicationShutdown', 'Application বন্ধ হওয়ার আগে'], en: ['beforeApplicationShutdown', 'Runs before connections close during shutdown'] },
            { bn: ['onApplicationShutdown', 'Application shutdown-এর সময়'], en: ['onApplicationShutdown', 'Runs after connections close as the app shuts down'] },
          ],
        },
        codeBlocks: [
          {
            language: 'typescript',
            title: { bn: 'database.service.ts (Lifecycle Hooks)', en: 'database.service.ts (Lifecycle Hooks)' },
            code: `@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    console.log('Database connected');
  }

  async onModuleDestroy() {
    console.log('Database disconnected');
  }
}`,
          },
          {
            language: 'typescript',
            title: { bn: 'Graceful Shutdown (main.ts)', en: 'Graceful Shutdown (main.ts)' },
            code: `app.enableShutdownHooks();`,
          },
        ],
      },
    ],
  },

  {
    id: 'nest-part-9',
    partNumber: 9,
    shortLabel: { bn: 'Part 9: Advanced Architecture', en: 'Part 9: Advanced Architecture' },
    title: {
      bn: 'Part 9: Advanced NestJS Architecture',
      en: 'Part 9: Advanced NestJS Architecture',
    },
    topics: [
      {
        id: 'nest-t27',
        number: '27',
        heading: { bn: '27. Layered Architecture', en: '27. Layered Architecture' },
        paragraphs: {
          bn: ['Layered Architecture-এ Application-কে বিভিন্ন দায়িত্ব অনুযায়ী ভাগ করা হয়।'],
          en: ['Layered Architecture divides an application into horizontal layers by technical responsibility.'],
        },
        diagram: {
          type: 'nestjs-layered',
          caption: {
            bn: 'Presentation -> Application -> Domain -> Infrastructure Layer Stack',
            en: 'Presentation, Application, Domain, and Infrastructure layer stack',
          },
        },
        subtopics: [
          {
            title: { bn: 'Presentation Layer', en: 'Presentation Layer' },
            paragraphs: { bn: ['HTTP Request এবং Response handle করে।'], en: ['Handles HTTP request and response interaction.'] },
            bullets: { bn: ['Controllers', 'DTOs', 'Guards', 'HTTP Decorators'], en: ['Controllers', 'DTOs', 'Guards', 'HTTP Decorators'] },
          },
          {
            title: { bn: 'Application Layer', en: 'Application Layer' },
            paragraphs: { bn: ['Application-এর Use Case এবং Business Workflow coordinate করে।'], en: ['Coordinates application use cases and business workflows.'] },
            bullets: { bn: ['Application Services', 'Use Cases', 'Commands', 'Queries'], en: ['Application Services', 'Use Cases', 'Commands', 'Queries'] },
          },
          {
            title: { bn: 'Domain Layer', en: 'Domain Layer' },
            paragraphs: { bn: ['Core Business Rules এবং Business Entities ধারণ করে।'], en: ['Holds core business rules and domain entities.'] },
            bullets: { bn: ['Entities', 'Value Objects', 'Domain Services', 'Domain Events'], en: ['Entities', 'Value Objects', 'Domain Services', 'Domain Events'] },
          },
          {
            title: { bn: 'Infrastructure Layer', en: 'Infrastructure Layer' },
            paragraphs: { bn: ['External technology এবং technical implementation পরিচালনা করে।'], en: ['Implements external technologies and persistence adapters.'] },
            bullets: { bn: ['Database', 'Repository Implementations', 'External APIs', 'Email Services', 'File Storage'], en: ['Database', 'Repository Implementations', 'External APIs', 'Email Services', 'File Storage'] },
          },
        ],
      },
      {
        id: 'nest-t28',
        number: '28',
        heading: { bn: '28. Clean Architecture', en: '28. Clean Architecture' },
        paragraphs: {
          bn: ['Clean Architecture-এর মূল লক্ষ্য হলো Business Logic-কে Framework এবং Database-এর ওপর অতিরিক্ত নির্ভরশীল না রাখা।'],
          en: ['Clean Architecture keeps core business logic independent from frameworks, ORMs, and external databases.'],
        },
        codeBlocks: [
          {
            language: 'tree',
            title: { bn: 'Clean Architecture users/ module', en: 'Clean Architecture users/ module' },
            code: `users/
│
├── domain/
│   ├── entities/
│   │   └── user.entity.ts
│   ├── interfaces/
│   │   └── user.repository.interface.ts
│   └── services/
│
├── application/
│   └── use-cases/
│       ├── create-user.use-case.ts
│       └── get-user.use-case.ts
│
├── infrastructure/
│   └── repositories/
│       └── prisma-user.repository.ts
│
└── presentation/
    ├── controllers/
    │   └── users.controller.ts
    └── dto/
        └── create-user.dto.ts`,
          },
        ],
        diagram: {
          type: 'nestjs-clean',
          caption: {
            bn: 'Dependency Direction: Presentation -> Application -> Domain, এবং Infrastructure implements Domain Interfaces',
            en: 'Inward dependency rule: both Application and Infrastructure depend on Domain abstractions',
          },
        },
        note: {
          bn: 'Infrastructure-এর implementation পরিবর্তন হলেও Core Business Rules যতটা সম্ভব অপরিবর্তিত থাকে।',
          en: 'Swapping infrastructure implementations leaves core domain rules largely untouched.',
        },
      },
      {
        id: 'nest-t29',
        number: '29',
        heading: { bn: '29. CQRS Architecture', en: '29. CQRS Architecture' },
        paragraphs: {
          bn: [
            'CQRS-এর পূর্ণরূপ Command Query Responsibility Segregation। এখানে Read এবং Write Operation আলাদা করা হয়। CQRS-এর জন্য NestJS-এর `@nestjs/cqrs` package ব্যবহার করা যায়।',
          ],
          en: [
            'CQRS (Command Query Responsibility Segregation) separates write models (Commands) from read models (Queries). NestJS supports this with `@nestjs/cqrs`.',
          ],
        },
        diagram: {
          type: 'nestjs-cqrs',
          caption: {
            bn: 'Command (Write Logic) এবং Query (Read Logic) আলাদা flow',
            en: 'Separate write (Command) and read (Query) execution paths',
          },
        },
        bullets: {
          bn: [
            '**Commands (Write):** `CreateUser`, `UpdateUser`, `DeleteUser`',
            '**Queries (Read):** `GetUser`, `GetUsers`, `SearchUsers`',
          ],
          en: [
            '**Commands (Write):** `CreateUser`, `UpdateUser`, `DeleteUser`',
            '**Queries (Read):** `GetUser`, `GetUsers`, `SearchUsers`',
          ],
        },
      },
      {
        id: 'nest-t30',
        number: '30',
        heading: { bn: '30. Event-Driven Architecture', en: '30. Event-Driven Architecture' },
        paragraphs: {
          bn: [
            'Event-Driven Architecture-এ কোনো ঘটনা ঘটলে তার ভিত্তিতে অন্য কাজ execute হয়। একটি User Registration event-এর পরে একাধিক independent process execute হতে পারে।',
          ],
          en: [
            'In Event-Driven Architecture, domain events trigger multiple independent downstream handlers without tight coupling.',
          ],
        },
        diagram: {
          type: 'nestjs-events',
          caption: {
            bn: 'User Registered Event থেকে Email, Profile ও Notification Service-এ fan-out',
            en: 'A single User Registered event triggers independent Email, Profile, and Notification handlers',
          },
        },
        bullets: {
          bn: ['Email Notification', 'Payment Confirmation', 'Order Processing', 'Activity Logging', 'Background Tasks'],
          en: ['Email Notification', 'Payment Confirmation', 'Order Processing', 'Activity Logging', 'Background Tasks'],
        },
      },
      {
        id: 'nest-t31',
        number: '31',
        heading: { bn: '31. Microservices Architecture', en: '31. Microservices Architecture' },
        paragraphs: {
          bn: ['Microservices Architecture-এ বড় Application-কে ছোট ছোট independently deployable service-এ ভাগ করা হয়।'],
          en: ['Microservices split a large system into smaller, independently deployable services communicating over a transport layer.'],
        },
        diagram: {
          type: 'nestjs-microservices',
          caption: {
            bn: 'API Gateway থেকে Auth, Users ও Orders Service এবং প্রতিটির আলাদা Database',
            en: 'API Gateway routing traffic to independently backed Auth, Users, and Orders services',
          },
        },
        bullets: {
          bn: ['TCP', 'RabbitMQ', 'Kafka', 'Redis Transport', 'gRPC'],
          en: ['TCP', 'RabbitMQ', 'Kafka', 'Redis Transport', 'gRPC'],
        },
        note: {
          bn: 'সব project-এ Microservices প্রয়োজন হয় না। অনেক ক্ষেত্রে Modular Monolith অধিক সহজ এবং কার্যকর।',
          en: 'Not every project needs microservices. A well-structured Modular Monolith is often simpler and more effective.',
        },
      },
    ],
  },

  {
    id: 'nest-part-10',
    partNumber: 10,
    shortLabel: { bn: 'Part 10: Architectural Concepts', en: 'Part 10: Architectural Concepts' },
    title: {
      bn: 'Part 10: Important Architectural Concepts',
      en: 'Part 10: Important Architectural Concepts',
    },
    topics: [
      {
        id: 'nest-t32',
        number: '32',
        heading: { bn: '32. Separation of Concerns', en: '32. Separation of Concerns' },
        paragraphs: {
          bn: ['একটি Class বা Module-এর একাধিক unrelated responsibility থাকা উচিত নয়। এভাবে আলাদা রাখলে code maintain করা সহজ হয়।'],
          en: ['Keep unrelated responsibilities out of a single class or module so code stays easy to test and evolve.'],
        },
        bullets: {
          bn: [
            '`Controller` = HTTP Request',
            '`Service` = Business Logic',
            '`Repository` = Database Query',
            '`DTO` = Data Structure',
            '`Guard` = Access Control',
            '`Pipe` = Validation',
          ],
          en: [
            '`Controller` = HTTP Request',
            '`Service` = Business Logic',
            '`Repository` = Database Query',
            '`DTO` = Data Structure',
            '`Guard` = Access Control',
            '`Pipe` = Validation',
          ],
        },
      },
      {
        id: 'nest-t33',
        number: '33',
        heading: { bn: '33. SOLID Principles in NestJS', en: '33. SOLID Principles in NestJS' },
        table: {
          heading: { bn: 'NestJS-এ SOLID Principles', en: 'SOLID Principles Summary' },
          headers: { bn: ['Principle', 'মূল ধারণা'], en: ['Principle', 'Core Idea'] },
          rows: [
            { bn: ['S: Single Responsibility', 'একটি Class-এর একটি মূল দায়িত্ব'], en: ['S: Single Responsibility', 'One clear reason for a class to change'] },
            { bn: ['O: Open/Closed', 'Extension-এর জন্য open, modification-এর জন্য closed'], en: ['O: Open/Closed', 'Open for extension, closed for modification'] },
            { bn: ['L: Liskov Substitution', 'Subclass-কে parent-এর জায়গায় ব্যবহার করা যাবে'], en: ['L: Liskov Substitution', 'Subtypes must safely substitute base types'] },
            { bn: ['I: Interface Segregation', 'ছোট ও প্রয়োজনীয় interface'], en: ['I: Interface Segregation', 'Prefer small, focused interfaces'] },
            { bn: ['D: Dependency Inversion', 'High-level module concrete implementation-এর ওপর নির্ভর করবে না'], en: ['D: Dependency Inversion', 'Depend on abstractions rather than concretions'] },
          ],
        },
      },
      {
        id: 'nest-t34',
        number: '34',
        heading: { bn: '34. Design Patterns in NestJS', en: '34. Design Patterns in NestJS' },
        table: {
          heading: { bn: 'সাধারণ ব্যবহৃত Design Patterns', en: 'Common Design Patterns in NestJS' },
          headers: { bn: ['Pattern', 'ব্যবহার'], en: ['Pattern', 'Use Case'] },
          rows: [
            { bn: ['Repository Pattern', 'Data Access Abstraction'], en: ['Repository Pattern', 'Data access abstraction'] },
            { bn: ['Factory Pattern', 'Object Creation'], en: ['Factory Pattern', 'Dynamic object creation'] },
            { bn: ['Strategy Pattern', 'Alternative Algorithms'], en: ['Strategy Pattern', 'Interchangeable algorithms (e.g. Passport auth)'] },
            { bn: ['Observer Pattern', 'Event Notification'], en: ['Observer Pattern', 'Event notifications and listeners'] },
            { bn: ['Adapter Pattern', 'External System Integration'], en: ['Adapter Pattern', 'HTTP/external library integration'] },
            { bn: ['Decorator Pattern', 'Additional Behavior'], en: ['Decorator Pattern', 'Declarative metadata and added behavior'] },
            { bn: ['Singleton Pattern', 'Shared Instance'], en: ['Singleton Pattern', 'Default shared provider instance'] },
            { bn: ['Dependency Injection', 'Dependency Management'], en: ['Dependency Injection', 'Automated dependency wiring'] },
          ],
        },
      },
    ],
  },

  {
    id: 'nest-part-11',
    partNumber: 11,
    shortLabel: { bn: 'Part 11: Interview Q&A (20)', en: 'Part 11: Interview Q&A (20)' },
    title: {
      bn: 'Part 11: Important Interview Questions (Beginner to Advanced)',
      en: 'Part 11: Important Interview Questions (Beginner to Advanced)',
    },
    kind: 'interview',
  },

  {
    id: 'nest-part-12',
    partNumber: 12,
    shortLabel: { bn: 'Part 12: Roadmap & Project', en: 'Part 12: Roadmap & Project' },
    title: {
      bn: 'Part 12: Practical Learning Roadmap & Capstone Project',
      en: 'Part 12: Practical Learning Roadmap & Capstone Project',
    },
    kind: 'roadmap',
  },

  {
    id: 'nest-part-13',
    partNumber: 13,
    shortLabel: { bn: 'Part 13: Revision & Resources', en: 'Part 13: Revision & Resources' },
    title: {
      bn: 'Part 13: Final Revision Notes, Conclusion & Resources',
      en: 'Part 13: Final Revision Notes, Conclusion & Resources',
    },
    kind: 'revision',
  },
];
