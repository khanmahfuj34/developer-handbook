export const NESTJS_PARTS_1_TO_7 = [
  {
    id: 'nest-part-1',
    partNumber: 1,
    shortLabel: { bn: 'Part 1: Architecture পরিচিতি', en: 'Part 1: Architecture Overview' },
    title: {
      bn: 'Part 1: Understanding NestJS Architecture',
      en: 'Part 1: Understanding NestJS Architecture',
    },
    topics: [
      {
        id: 'nest-t1',
        number: '1',
        heading: { bn: '1. What is NestJS?', en: '1. What is NestJS?' },
        paragraphs: {
          bn: [
            'NestJS হলো একটি progressive Node.js backend framework, যা TypeScript ব্যবহার করে scalable, maintainable এবং enterprise-level server-side application তৈরি করতে সাহায্য করে।',
            'NestJS-এর architecture মূলত কয়েকটি গুরুত্বপূর্ণ concept-এর ওপর ভিত্তি করে তৈরি:',
          ],
          en: [
            'NestJS is a progressive Node.js backend framework that uses TypeScript to build scalable, maintainable, enterprise-level server-side applications.',
            'NestJS architecture is built on several core software engineering concepts:',
          ],
        },
        bullets: {
          bn: [
            'Modular Architecture',
            'Dependency Injection',
            'Decorator-based Programming',
            'Separation of Concerns',
            'Layered Architecture',
            'Object-Oriented Programming',
          ],
          en: [
            'Modular Architecture',
            'Dependency Injection',
            'Decorator-based Programming',
            'Separation of Concerns',
            'Layered Architecture',
            'Object-Oriented Programming',
          ],
        },
        subListTitle: {
          bn: 'NestJS application-এর প্রতিটি অংশের আলাদা দায়িত্ব থাকে:',
          en: 'Each building block in a NestJS application has a focused responsibility:',
        },
        subList: {
          bn: [
            '`Module` application-এর functionality organize করে।',
            '`Controller` HTTP Request গ্রহণ করে।',
            '`Service` business logic পরিচালনা করে।',
            '`Repository` database operations পরিচালনা করে।',
            '`DTO` incoming data-এর structure নির্ধারণ করে।',
            '`Guard` access permission পরীক্ষা করে।',
            '`Pipe` validation এবং transformation করে।',
            '`Interceptor` request ও response intercept করে।',
            '`Exception Filter` error handle করে।',
          ],
          en: [
            '`Module` organizes application functionality into cohesive units.',
            '`Controller` receives incoming HTTP requests and returns responses.',
            '`Service` executes business logic and rules.',
            '`Repository` encapsulates database operations.',
            '`DTO` defines the shape and validation rules of incoming/outgoing data.',
            '`Guard` checks authentication and authorization permissions.',
            '`Pipe` handles input validation and transformation.',
            '`Interceptor` intercepts requests before and responses after handlers.',
            '`Exception Filter` catches and formats errors into HTTP responses.',
          ],
        },
      },
      {
        id: 'nest-t2',
        number: '2',
        heading: { bn: '2. NestJS High-Level Architecture', en: '2. NestJS High-Level Architecture' },
        paragraphs: {
          bn: [
            'প্রথমে একটি NestJS application-এর সম্পূর্ণ architecture বোঝা যাক। একটি সাধারণ NestJS backend application নিচের architectural layers নিয়ে গঠিত:',
          ],
          en: [
            'Let us start by understanding the complete architecture of a NestJS application. A typical NestJS backend is structured into these architectural layers:',
          ],
        },
        diagram: {
          type: 'nestjs-layers',
          caption: {
            bn: 'Client Request থেকে Database ও HTTP Response পর্যন্ত NestJS-এর ৭ স্তরের Architecture',
            en: 'Seven-tier NestJS architecture from Client Request through Database and back to HTTP Response',
          },
        },
        table: {
          heading: {
            bn: 'Architecture-এর প্রতিটি Layer-এর দায়িত্ব',
            en: 'Responsibility of Each Architectural Layer',
          },
          headers: {
            bn: ['Layer', 'দায়িত্ব'],
            en: ['Layer', 'Responsibility'],
          },
          rows: [
            {
              bn: ['Client', 'Request পাঠায় এবং Response গ্রহণ করে'],
              en: ['Client', 'Sends requests and receives responses'],
            },
            {
              bn: ['HTTP Adapter', 'HTTP Request গ্রহণ করে (Express / Fastify)'],
              en: ['HTTP Adapter', 'Receives HTTP requests (Express / Fastify)'],
            },
            {
              bn: ['Request Layer', 'Request processing, access control ও validation'],
              en: ['Request Layer', 'Request processing, access control, and validation'],
            },
            {
              bn: ['Presentation', 'Endpoint এবং HTTP interaction'],
              en: ['Presentation', 'Route endpoints and HTTP interaction'],
            },
            {
              bn: ['Application', 'Business logic ও use case execution'],
              en: ['Application', 'Business logic and use case execution'],
            },
            {
              bn: ['Data Access', 'Database query পরিচালনা'],
              en: ['Data Access', 'Manages database queries and ORM calls'],
            },
            {
              bn: ['Database', 'Data সংরক্ষণ ও retrieve করা'],
              en: ['Database', 'Persists and retrieves application data'],
            },
          ],
        },
        note: {
          bn: 'মনে রাখবে: সব NestJS application-এ Repository বা Use Case folder বাধ্যতামূলক নয়। এগুলো architectural design অনুযায়ী তৈরি করা হয়।',
          en: 'Note: Repository or Use Case folders are not mandatory in every NestJS app. They are added based on the chosen architectural design.',
        },
      },
    ],
  },

  {
    id: 'nest-part-2',
    partNumber: 2,
    shortLabel: { bn: 'Part 2: Folder Structure', en: 'Part 2: Folder Structure' },
    title: {
      bn: 'Part 2: NestJS Project Folder Structure',
      en: 'Part 2: NestJS Project Folder Structure',
    },
    topics: [
      {
        id: 'nest-t3',
        number: '3',
        heading: {
          bn: '3. Professional NestJS Folder Structure',
          en: '3. Professional NestJS Folder Structure',
        },
        paragraphs: {
          bn: [
            'একটি বড় backend application তৈরি করার সময় শুরু থেকেই সঠিক folder structure রাখা গুরুত্বপূর্ণ। কারণ project বড় হওয়ার সঙ্গে সঙ্গে নতুন feature, service, controller এবং database functionality যুক্ত হবে।',
            'নিচে একটি Feature-based Modular Architecture-এর উদাহরণ দেওয়া হলো:',
          ],
          en: [
            'Maintaining a clean folder structure from day one matters for large backends. As a project grows, new features, services, controllers, and database modules will be added continuously.',
            'Below is a production-oriented Feature-based Modular Architecture layout:',
          ],
        },
        codeBlocks: [
          {
            language: 'tree',
            title: {
              bn: '3.1 Complete Folder Structure (nestjs-backend/)',
              en: '3.1 Complete Folder Structure (nestjs-backend/)',
            },
            code: `nestjs-backend/
│
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
│
├── test/
│   ├── app.e2e-spec.ts
│   └── jest-e2e.json
│
├── src/
│   │
│   ├── main.ts
│   ├── app.module.ts
│   │
│   ├── config/
│   │   ├── app.config.ts
│   │   ├── database.config.ts
│   │   ├── jwt.config.ts
│   │   └── configuration.ts
│   │
│   ├── common/
│   │   ├── decorators/
│   │   │   ├── current-user.decorator.ts
│   │   │   └── public.decorator.ts
│   │   ├── guards/
│   │   │   ├── auth.guard.ts
│   │   │   └── roles.guard.ts
│   │   ├── interceptors/
│   │   │   ├── logging.interceptor.ts
│   │   │   └── response.interceptor.ts
│   │   ├── filters/
│   │   │   └── http-exception.filter.ts
│   │   ├── pipes/
│   │   │   └── parse-id.pipe.ts
│   │   ├── middleware/
│   │   │   └── logger.middleware.ts
│   │   ├── constants/
│   │   │   └── app.constants.ts
│   │   └── interfaces/
│   │       └── pagination.interface.ts
│   │
│   ├── database/
│   │   ├── database.module.ts
│   │   └── prisma.service.ts
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.module.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── dto/
│   │   │   │   ├── login.dto.ts
│   │   │   │   └── register.dto.ts
│   │   │   ├── strategies/
│   │   │   │   ├── jwt.strategy.ts
│   │   │   │   └── local.strategy.ts
│   │   │   └── guards/
│   │   │       └── local-auth.guard.ts
│   │   ├── users/
│   │   │   ├── users.module.ts
│   │   │   ├── users.controller.ts
│   │   │   ├── users.service.ts
│   │   │   ├── users.repository.ts
│   │   │   ├── dto/
│   │   │   │   ├── create-user.dto.ts
│   │   │   │   └── update-user.dto.ts
│   │   │   └── entities/
│   │   │       └── user.entity.ts
│   │   ├── products/
│   │   │   ├── products.module.ts
│   │   │   ├── products.controller.ts
│   │   │   ├── products.service.ts
│   │   │   ├── products.repository.ts
│   │   │   ├── dto/
│   │   │   │   ├── create-product.dto.ts
│   │   │   │   └── update-product.dto.ts
│   │   │   └── entities/
│   │   │       └── product.entity.ts
│   │   ├── orders/
│   │   │   ├── orders.module.ts
│   │   │   ├── orders.controller.ts
│   │   │   ├── orders.service.ts
│   │   │   ├── orders.repository.ts
│   │   │   ├── dto/
│   │   │   │   ├── create-order.dto.ts
│   │   │   │   └── update-order.dto.ts
│   │   │   └── entities/
│   │   │       └── order.entity.ts
│   │   └── payments/
│   │       ├── payments.module.ts
│   │       ├── payments.controller.ts
│   │       ├── payments.service.ts
│   │       └── payments.repository.ts
│   │
│   └── shared/
│       ├── utils/
│       ├── types/
│       └── helpers/
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── nest-cli.json
└── README.md`,
          },
        ],
        note: {
          bn: 'এটি একটি সম্ভাব্য production-oriented project structure। Project-এর complexity অনুযায়ী কিছু folder যোগ বা বাদ যেতে পারে।',
          en: 'This is a production-oriented baseline structure. Depending on project complexity, folders can be added or omitted.',
        },
      },
      {
        id: 'nest-t4',
        number: '4',
        heading: {
          bn: '4. Root-Level Folder ও File-এর কাজ',
          en: '4. Root-Level Folders & Files Explained',
        },
        subtopics: [
          {
            title: { bn: '4.1 src/', en: '4.1 src/' },
            paragraphs: {
              bn: [
                'এটি application-এর মূল source code directory। NestJS-এর Controller, Module, Service, Middleware এবং অন্যান্য application code এখানে থাকে।',
              ],
              en: [
                'The main source code directory of the application. Controllers, modules, services, middleware, and core logic live here.',
              ],
            },
          },
          {
            title: { bn: '4.2 main.ts', en: '4.2 main.ts' },
            paragraphs: {
              bn: ['এটি application-এর Entry Point। Application এখান থেকে bootstrap হয়।'],
              en: ['The entry point of the application where NestJS bootstraps the server.'],
            },
            codeBlocks: [
              {
                language: 'typescript',
                title: { bn: 'src/main.ts', en: 'src/main.ts' },
                code: `import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
}

bootstrap();`,
              },
            ],
            bullets: {
              bn: [
                'Application initialize করা।',
                'Root Module load করা।',
                'Global configuration setup করা।',
                'HTTP Server চালু করা।',
              ],
              en: [
                'Initialize the NestJS application instance.',
                'Load the root module (`AppModule`).',
                'Register global pipes, filters, guards, and configuration.',
                'Start listening on the HTTP server port.',
              ],
            },
          },
          {
            title: { bn: '4.3 app.module.ts', en: '4.3 app.module.ts' },
            paragraphs: {
              bn: ['এটি Application-এর Root Module।'],
              en: ['The root module that wires together all feature modules.'],
            },
            codeBlocks: [
              {
                language: 'typescript',
                title: { bn: 'src/app.module.ts', en: 'src/app.module.ts' },
                code: `import { Module } from '@nestjs/common';

@Module({
  imports: [
    UsersModule,
    AuthModule,
    ProductsModule,
    OrdersModule,
  ],
})
export class AppModule {}`,
              },
            ],
            bullets: {
              bn: [
                'Application-এর feature modules import করা।',
                'Global providers register করা।',
                'Application-level dependency organize করা।',
              ],
              en: [
                'Import application feature modules.',
                'Register global providers.',
                'Organize application-level dependency wiring.',
              ],
            },
          },
          {
            title: { bn: '4.4 config/', en: '4.4 config/' },
            paragraphs: {
              bn: ['Application-এর configuration-related code এখানে থাকে।'],
              en: ['Holds typed configuration loaders and environment mapping.'],
            },
            codeBlocks: [
              {
                language: 'tree',
                title: { bn: 'config/ structure', en: 'config/ structure' },
                code: `config/
├── app.config.ts
├── database.config.ts
├── jwt.config.ts
└── configuration.ts`,
              },
            ],
            bullets: {
              bn: [
                'Application port',
                'Database configuration',
                'JWT secret',
                'Token expiration',
                'Email configuration',
                'Cloud storage configuration',
              ],
              en: [
                'Application port',
                'Database connection settings',
                'JWT secret',
                'Token expiration',
                'Email service configuration',
                'Cloud storage configuration',
              ],
            },
            note: {
              bn: 'Configuration-এর sensitive value `.env` file-এ রাখা হয়।',
              en: 'Keep sensitive configuration values in `.env` and never commit them to version control.',
            },
          },
          {
            title: { bn: '4.5 common/', en: '4.5 common/' },
            paragraphs: {
              bn: [
                'এখানে reusable components রাখা হয়, যেগুলো application-এর একাধিক feature-এ ব্যবহার করা যায়।',
              ],
              en: ['Contains reusable cross-cutting building blocks shared across multiple features.'],
            },
            codeBlocks: [
              {
                language: 'tree',
                title: { bn: 'common/ structure', en: 'common/ structure' },
                code: `common/
├── decorators/
├── guards/
├── interceptors/
├── filters/
├── pipes/
├── middleware/
├── constants/
└── interfaces/`,
              },
            ],
            note: {
              bn: 'কখন Common Folder-এ রাখবে? যখন কোনো functionality একাধিক Module-এ প্রয়োজন হয় এবং সেটি সত্যিকার অর্থেই shared responsibility। একটি feature-এর নিজস্ব Guard বা DTO হলে সেটি ওই feature-এর ভেতরেই রাখা ভালো।',
              en: 'When to put code in `common/`? Only when it is genuinely shared across modules. Keep feature-specific guards or DTOs inside their own feature folder.',
            },
          },
          {
            title: { bn: '4.6 database/', en: '4.6 database/' },
            paragraphs: {
              bn: [
                'Database connection এবং database infrastructure এখানে থাকে। `PrismaService` database connection এবং query পরিচালনার জন্য ব্যবহার করা হয়।',
              ],
              en: [
                'Contains database connection setup and infrastructure providers. `PrismaService` manages database connections and queries.',
              ],
            },
            codeBlocks: [
              {
                language: 'tree',
                title: { bn: 'database/ structure', en: 'database/ structure' },
                code: `database/
├── database.module.ts
└── prisma.service.ts`,
              },
            ],
          },
          {
            title: { bn: '4.7 modules/', en: '4.7 modules/' },
            paragraphs: {
              bn: [
                'এখানে application-এর মূল feature modules থাকে। প্রতিটি feature module নিজের Controller, Service, DTO এবং প্রয়োজনীয় Repository manage করতে পারে।',
              ],
              en: [
                'Stores the core feature modules. Each module encapsulates its own controller, service, DTOs, and optional repository.',
              ],
            },
            codeBlocks: [
              {
                language: 'tree',
                title: { bn: 'modules/ structure', en: 'modules/ structure' },
                code: `modules/
├── auth/
├── users/
├── products/
├── orders/
└── payments/`,
              },
            ],
          },
          {
            title: { bn: '4.8 shared/', en: '4.8 shared/' },
            paragraphs: {
              bn: [
                'এখানে সাধারণ utility, reusable helper এবং shared TypeScript types রাখা যায়।',
              ],
              en: ['Stores generic utilities, reusable helpers, and shared TypeScript types.'],
            },
            codeBlocks: [
              {
                language: 'tree',
                title: { bn: 'shared/ structure', en: 'shared/ structure' },
                code: `shared/
├── utils/
├── types/
└── helpers/`,
              },
            ],
            note: {
              bn: 'তবে `common` এবং `shared`-এর মধ্যে দায়িত্বের overlap তৈরি করা যাবে না। একটি সুস্পষ্ট convention অনুসরণ করা উচিত।',
              en: 'Avoid overlapping responsibilities between `common/` and `shared/`. Pick and document one clear convention.',
            },
          },
        ],
      },
      {
        id: 'nest-t5',
        number: '5',
        heading: {
          bn: '5. Feature Module-এর ভেতরে কোন File-এর কী কাজ?',
          en: '5. Inside a Feature Module (Users Example)',
        },
        paragraphs: {
          bn: ['এবার `users` module-এর structure দেখি।'],
          en: ['Let us inspect how files inside the `users` feature module collaborate.'],
        },
        codeBlocks: [
          {
            language: 'tree',
            title: { bn: 'users/ module layout', en: 'users/ module layout' },
            code: `users/
│
├── users.module.ts
├── users.controller.ts
├── users.service.ts
├── users.repository.ts
│
├── dto/
│   ├── create-user.dto.ts
│   └── update-user.dto.ts
│
└── entities/
    └── user.entity.ts`,
          },
        ],
        subtopics: [
          {
            title: { bn: '5.1 users.module.ts', en: '5.1 users.module.ts' },
            paragraphs: {
              bn: [
                'এই file User-related components organize করে। এখানে Controller এবং Providers register করা হয়েছে।',
              ],
              en: ['Organizes user-related controllers and providers, exporting `UsersService` for other modules.'],
            },
            codeBlocks: [
              {
                language: 'typescript',
                title: { bn: 'users.module.ts', en: 'users.module.ts' },
                code: `@Module({
  controllers: [UsersController],
  providers: [
    UsersService,
    UsersRepository,
  ],
  exports: [UsersService],
})
export class UsersModule {}`,
              },
            ],
          },
          {
            title: { bn: '5.2 users.controller.ts', en: '5.2 users.controller.ts' },
            paragraphs: {
              bn: ['HTTP Request গ্রহণ করে।'],
              en: ['Handles incoming HTTP routes and delegates work to the service.'],
            },
            codeBlocks: [
              {
                language: 'typescript',
                title: { bn: 'users.controller.ts', en: 'users.controller.ts' },
                code: `@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }
}`,
              },
            ],
          },
          {
            title: { bn: '5.3 users.service.ts', en: '5.3 users.service.ts' },
            paragraphs: {
              bn: ['Business Logic পরিচালনা করে।'],
              en: ['Encapsulates business logic and coordinates repository calls.'],
            },
            codeBlocks: [
              {
                language: 'typescript',
                title: { bn: 'users.service.ts', en: 'users.service.ts' },
                code: `@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
  ) {}

  async findAll() {
    return this.usersRepository.findAll();
  }
}`,
              },
            ],
          },
          {
            title: { bn: '5.4 users.repository.ts', en: '5.4 users.repository.ts' },
            paragraphs: {
              bn: ['Database Query পরিচালনা করে।'],
              en: ['Isolates database queries behind a clean repository abstraction.'],
            },
            codeBlocks: [
              {
                language: 'typescript',
                title: { bn: 'users.repository.ts', en: 'users.repository.ts' },
                code: `@Injectable()
export class UsersRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findAll() {
    return this.prisma.user.findMany();
  }
}`,
              },
            ],
          },
          {
            title: { bn: '5.5 dto/', en: '5.5 dto/' },
            paragraphs: {
              bn: ['Request Data-এর structure এবং validation rules define করে।'],
              en: ['Defines the contract and validation rules for incoming request payloads.'],
            },
            codeBlocks: [
              {
                language: 'typescript',
                title: { bn: 'dto/create-user.dto.ts', en: 'dto/create-user.dto.ts' },
                code: `export class CreateUserDto {
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @MinLength(8)
  password: string;
}`,
              },
            ],
          },
          {
            title: { bn: '5.6 entities/', en: '5.6 entities/' },
            paragraphs: {
              bn: [
                'Entity বলতে কোনো business object বা data structure বোঝাতে পারে, যেমন `User`, `Product`, `Order`। তবে Prisma ব্যবহার করলে আলাদা Entity class সবসময় প্রয়োজন হয় না। Prisma schema-তেই database model define করা যায়।',
              ],
              en: [
                'Entities represent core business objects such as `User`, `Product`, or `Order`. When using Prisma, separate entity classes are optional because database models live in `schema.prisma`.',
              ],
            },
          },
        ],
      },
    ],
  },

  {
    id: 'nest-part-3',
    partNumber: 3,
    shortLabel: { bn: 'Part 3: Request Lifecycle', en: 'Part 3: Request Lifecycle' },
    title: {
      bn: 'Part 3: NestJS Request Lifecycle',
      en: 'Part 3: NestJS Request Lifecycle',
    },
    topics: [
      {
        id: 'nest-t6',
        number: '6',
        heading: { bn: '6. Request Lifecycle কী?', en: '6. What is the Request Lifecycle?' },
        paragraphs: {
          bn: [
            'Request Lifecycle হলো একটি HTTP Request Client থেকে NestJS Server-এ প্রবেশ করার পর থেকে Response Client-এর কাছে পৌঁছানো পর্যন্ত সম্পূর্ণ execution process।',
            'একটি Request শুধু Controller-এ যায় না। এর আগে এবং পরে বিভিন্ন component কাজ করে। উদাহরণস্বরূপ, একজন User Login করার জন্য নিচের Request পাঠিয়েছে:',
          ],
          en: [
            'The Request Lifecycle is the complete execution pipeline an HTTP request travels through from entering the NestJS server until the response returns to the client.',
            'A request does not go directly to a controller; multiple specialized layers run before and after it. For example, a user login request:',
          ],
        },
        codeBlocks: [
          {
            language: 'http',
            title: { bn: 'Login Endpoint', en: 'Login Endpoint' },
            code: `POST /api/auth/login`,
          },
          {
            language: 'json',
            title: { bn: 'Request Body', en: 'Request Body' },
            code: `{
  "email": "user@example.com",
  "password": "password123"
}`,
          },
        ],
      },
      {
        id: 'nest-t7',
        number: '7',
        heading: { bn: '7. Complete Request Lifecycle Diagram', en: '7. Complete Request Lifecycle Diagram' },
        paragraphs: {
          bn: [
            'নিচের diagram-টি ভালোভাবে বোঝো। এটি একটি সাধারণ HTTP request-এর execution order।',
          ],
          en: [
            'Study the execution order below carefully; it maps the standard HTTP request-to-response pipeline in NestJS.',
          ],
        },
        diagram: {
          type: 'nestjs-lifecycle',
          caption: {
            bn: 'Client Request থেকে Middleware, Guard, Interceptor, Pipe, Controller, Service, Repository, Database হয়ে Response ফেরার ক্রম',
            en: 'Complete execution order across Middleware, Guards, Interceptors, Pipes, Controller, Service, Repository, and Database',
          },
        },
        note: {
          bn: 'এখানে Database অংশটি Service থেকে শুরু হওয়া business execution-এর উদাহরণ। সব endpoint-এ Database Query প্রয়োজন হয় না।',
          en: 'The database layer is illustrative of a typical data-backed service call. Not every endpoint queries the database.',
        },
      },
      {
        id: 'nest-t8',
        number: '8',
        heading: {
          bn: '8. Request Lifecycle-এর প্রতিটি Step বিস্তারিত',
          en: '8. Every Step of the Request Lifecycle in Detail',
        },
        subtopics: [
          {
            title: { bn: 'Step 1: Client Request', en: 'Step 1: Client Request' },
            paragraphs: {
              bn: [
                'Client থেকে HTTP Request পাঠানো হয়। Client হতে পারে Web Browser, Mobile Application, Postman, Frontend Application অথবা অন্য কোনো Backend Service।',
              ],
              en: [
                'An HTTP request leaves the client (browser, mobile app, Postman, frontend SPA, or another backend service).',
              ],
            },
            bullets: {
              bn: ['HTTP Method', 'URL', 'Headers', 'Query Parameters', 'Route Parameters', 'Request Body', 'Cookies'],
              en: ['HTTP Method', 'URL', 'Headers', 'Query Parameters', 'Route Parameters', 'Request Body', 'Cookies'],
            },
            codeBlocks: [
              { language: 'http', title: { bn: 'Example Request', en: 'Example Request' }, code: `POST /api/users` },
            ],
          },
          {
            title: { bn: 'Step 2: HTTP Adapter', en: 'Step 2: HTTP Adapter' },
            paragraphs: {
              bn: [
                'NestJS সাধারণত Express অথবা Fastify-এর ওপর ভিত্তি করে HTTP server তৈরি করে। HTTP Adapter incoming request গ্রহণ করে এবং NestJS-এর routing system-এর সঙ্গে যুক্ত করে।',
              ],
              en: [
                'NestJS sits on top of Express (default) or Fastify. The HTTP Adapter receives raw incoming requests and bridges them into NestJS routing.',
              ],
            },
            bullets: {
              bn: ['Express Adapter', 'Fastify Adapter'],
              en: ['Express Adapter', 'Fastify Adapter'],
            },
          },
          {
            title: { bn: 'Step 3: Middleware', en: 'Step 3: Middleware' },
            paragraphs: {
              bn: [
                'Middleware Controller-এর আগে execute হয়। এর মূল কাজ Request-এর প্রাথমিক processing। এখানে `next()` পরবর্তী middleware বা routing pipeline-এ যাওয়ার অনুমতি দেয়।',
              ],
              en: [
                'Middleware executes before route handlers to perform initial request processing. Calling `next()` passes control onward.',
              ],
            },
            codeBlocks: [
              {
                language: 'typescript',
                title: { bn: 'logger.middleware.ts', en: 'logger.middleware.ts' },
                code: `@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    console.log(req.method);
    console.log(req.url);
    next();
  }
}`,
              },
            ],
            bullets: {
              bn: [
                'Request Logging',
                'Request ID Generation',
                'Cookie Parsing',
                'Request Preprocessing',
                'Custom Header Processing',
              ],
              en: [
                'Request Logging',
                'Request ID Generation',
                'Cookie Parsing',
                'Request Preprocessing',
                'Custom Header Processing',
              ],
            },
          },
          {
            title: { bn: 'Step 4: Guards', en: 'Step 4: Guards' },
            paragraphs: {
              bn: [
                'Guard পরীক্ষা করে Request কোনো Route-এ প্রবেশ করতে পারবে কিনা। এর দুটি প্রধান কাজ: Authentication ও Authorization। Guard `true` return করলে request এগিয়ে যায়, `false` return করলে reject হয়।',
              ],
              en: [
                'Guards determine whether a request is allowed to reach a route handler (authentication and authorization). Returning `true` proceeds; `false` rejects.',
              ],
            },
            codeBlocks: [
              {
                language: 'typescript',
                title: { bn: 'auth.guard.ts', en: 'auth.guard.ts' },
                code: `@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    return Boolean(request.user);
  }
}`,
              },
            ],
          },
          {
            title: { bn: 'Step 5: Interceptors Before', en: 'Step 5: Interceptors (Before)' },
            paragraphs: {
              bn: [
                'Interceptor Controller execute হওয়ার আগে কাজ করতে পারে। এখানে `next.handle()` পরবর্তী execution শুরু করে।',
              ],
              en: [
                'Interceptors can run extra logic before the controller executes. Calling `next.handle()` invokes the route handler.',
              ],
            },
            codeBlocks: [
              {
                language: 'typescript',
                title: { bn: 'logging.interceptor.ts', en: 'logging.interceptor.ts' },
                code: `@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ) {
    console.log('Before Controller');
    return next.handle();
  }
}`,
              },
            ],
          },
          {
            title: { bn: 'Step 6: Pipes', en: 'Step 6: Pipes' },
            paragraphs: {
              bn: [
                'Pipe মূলত দুই ধরনের কাজ করে: Validation ও Transformation। Validation fail হলে Controller execute হবে না।',
              ],
              en: [
                'Pipes perform input validation and transformation. If validation fails, the controller handler is never executed.',
              ],
            },
            codeBlocks: [
              {
                language: 'typescript',
                title: { bn: 'create-user.dto.ts', en: 'create-user.dto.ts' },
                code: `export class CreateUserDto {
  @IsEmail()
  email: string;

  @MinLength(8)
  password: string;
}`,
              },
              {
                language: 'typescript',
                title: { bn: 'Global ValidationPipe (main.ts)', en: 'Global ValidationPipe (main.ts)' },
                code: `app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
    transform: true,
    forbidNonWhitelisted: true,
  }),
);`,
              },
            ],
          },
          {
            title: { bn: 'Step 7: Controller', en: 'Step 7: Controller' },
            paragraphs: {
              bn: [
                'Controller Request গ্রহণ করে এবং Service call করে। এর দায়িত্ব: Route Handling, Request Data গ্রহণ, Service Call ও Response Return।',
              ],
              en: [
                'Controllers stay thin: they handle routing, extract request data, call the service, and return the result.',
              ],
            },
            codeBlocks: [
              {
                language: 'typescript',
                title: { bn: 'users.controller.ts', en: 'users.controller.ts' },
                code: `@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }
}`,
              },
            ],
          },
          {
            title: { bn: 'Step 8: Service', en: 'Step 8: Service' },
            paragraphs: {
              bn: [
                'Service হলো Business Logic Layer। এখানে existing user check করা হচ্ছে, business rule প্রয়োগ করা হচ্ছে এবং Repository call করা হচ্ছে।',
              ],
              en: [
                'The Service layer enforces business rules (e.g. checking duplicate email) and delegates persistence to the repository.',
              ],
            },
            codeBlocks: [
              {
                language: 'typescript',
                title: { bn: 'users.service.ts', en: 'users.service.ts' },
                code: `@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
  ) {}

  async create(dto: CreateUserDto) {
    const existingUser = await this.usersRepository.findByEmail(dto.email);
    if (existingUser) {
      throw new ConflictException('Email already exists');
    }
    return this.usersRepository.create(dto);
  }
}`,
              },
            ],
          },
          {
            title: { bn: 'Step 9: Repository', en: 'Step 9: Repository' },
            paragraphs: {
              bn: [
                'Repository Database-এর সঙ্গে যোগাযোগ করে। দায়িত্ব: Insert, Update, Delete, Find, Search, Pagination।',
              ],
              en: [
                'The Repository communicates directly with the ORM/database for insert, update, delete, find, search, and pagination operations.',
              ],
            },
            codeBlocks: [
              {
                language: 'typescript',
                title: { bn: 'users.repository.ts', en: 'users.repository.ts' },
                code: `@Injectable()
export class UsersRepository {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async create(data: CreateUserDto) {
    return this.prisma.user.create({
      data,
    });
  }
}`,
              },
            ],
          },
          {
            title: { bn: 'Step 10: Database', en: 'Step 10: Database' },
            paragraphs: {
              bn: ['Database Query execute করে এবং Result ফেরত দেয়। প্রাপ্ত result Repository-তে ফিরে আসে।'],
              en: ['Executes the SQL query and returns the persisted record back to the repository.'],
            },
            codeBlocks: [
              {
                language: 'sql',
                title: { bn: 'Example SQL Query', en: 'Example SQL Query' },
                code: `SELECT * FROM users WHERE email = 'user@example.com';`,
              },
            ],
          },
          {
            title: { bn: 'Step 11: Interceptors After', en: 'Step 11: Interceptors (After)' },
            paragraphs: {
              bn: [
                'Controller থেকে Response ফেরত আসার সময় Interceptor সেটিকে transform করতে পারে।',
              ],
              en: ['On the way back out, interceptors can wrap, map, or log the outgoing response payload.'],
            },
            codeBlocks: [
              {
                language: 'typescript',
                title: { bn: 'response.interceptor.ts', en: 'response.interceptor.ts' },
                code: `@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ) {
    return next.handle().pipe(
      map((data) => ({
        success: true,
        data,
      })),
    );
  }
}`,
              },
            ],
          },
          {
            title: { bn: 'Step 12: HTTP Response', en: 'Step 12: HTTP Response' },
            paragraphs: {
              bn: ['সবশেষে Client Response পায়। এভাবেই একটি successful request-এর lifecycle সম্পন্ন হয়।'],
              en: ['Finally, the formatted response arrives at the client, completing the request lifecycle.'],
            },
            codeBlocks: [
              {
                language: 'json',
                title: { bn: 'Final JSON Response', en: 'Final JSON Response' },
                code: `{
  "success": true,
  "data": {
    "id": 1,
    "name": "Mahfuj",
    "email": "user@example.com"
  }
}`,
              },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'nest-part-4',
    partNumber: 4,
    shortLabel: { bn: 'Part 4: Real API Flow', en: 'Part 4: Real API Flow' },
    title: {
      bn: 'Part 4: Request to Response, Real Execution Flow',
      en: 'Part 4: Request to Response, Real Execution Flow',
    },
    topics: [
      {
        id: 'nest-t9',
        number: '9',
        heading: { bn: '9. একটি বাস্তব API-এর সম্পূর্ণ Flow', en: '9. End-to-End Flow of a Real API' },
        paragraphs: {
          bn: [
            'ধরো, একজন User Registration করছে। নিচের endpoint ও payload দিয়ে সম্পূর্ণ journey ধাপে ধাপে দেখা যাক:',
          ],
          en: [
            'Let us trace a real user registration call end to end using the endpoint and payload below:',
          ],
        },
        codeBlocks: [
          { language: 'http', title: { bn: 'Endpoint', en: 'Endpoint' }, code: `POST /api/users` },
          {
            language: 'json',
            title: { bn: 'Request Payload', en: 'Request Payload' },
            code: `{
  "name": "Mahfuj",
  "email": "mahfuj@example.com",
  "password": "password123"
}`,
          },
        ],
        diagram: {
          type: 'nestjs-api-flow',
          caption: {
            bn: 'POST /api/users registration request-এর Guard, Validation (400), Service (409), Database Insert ও Response path',
            en: 'Decision branches inside POST /api/users including Guard, Validation (400), Duplicate Email (409), Hash Password, and DB Insert',
          },
        },
        subtopics: [
          {
            title: { bn: '9.1 Request Entry', en: '9.1 Request Entry' },
            paragraphs: {
              bn: ['Client -> `POST /api/users` -> NestJS HTTP Server Request গ্রহণ করবে।'],
              en: ['Client sends `POST /api/users` and the NestJS HTTP server accepts it.'],
            },
          },
          {
            title: { bn: '9.2 Middleware Execution', en: '9.2 Middleware Execution' },
            paragraphs: {
              bn: ['`LoggerMiddleware` HTTP Method এবং Request URL log করে `next()` call করে।'],
              en: ['`LoggerMiddleware` logs the HTTP method and request URL, then calls `next()`.'],
            },
          },
          {
            title: { bn: '9.3 Guard Execution', en: '9.3 Guard Execution' },
            paragraphs: {
              bn: [
                '`AuthGuard` পরীক্ষা করে authentication প্রয়োজন কিনা। Registration endpoint public হলে Authentication Guard সেটিকে public route হিসেবে allow করে।',
              ],
              en: [
                '`AuthGuard` checks whether authentication is required. Public registration routes bypass token enforcement.',
              ],
            },
          },
          {
            title: { bn: '9.4 Validation', en: '9.4 Validation' },
            paragraphs: {
              bn: [
                '`CreateUserDto` name, email ও password যাচাই করে। Fail হলে `400 Bad Request` ফেরত যায়; pass হলে Controller-এ যায়।',
              ],
              en: [
                '`CreateUserDto` checks name, email, and password. Failure returns `400 Bad Request`; success enters the controller.',
              ],
            },
          },
          {
            title: { bn: '9.5 Controller Execution', en: '9.5 Controller Execution' },
            paragraphs: {
              bn: ['`UsersController.create(dto)` সরাসরি `UsersService.create(dto)` call করে।'],
              en: ['`UsersController.create(dto)` delegates to `UsersService.create(dto)`.'],
            },
          },
          {
            title: { bn: '9.6 Service Execution', en: '9.6 Service Execution' },
            paragraphs: {
              bn: [
                '`UsersService` প্রথমে existing email check করে। থাকলে `409 Conflict`; না থাকলে password hash করে Repository call করে।',
              ],
              en: [
                '`UsersService` checks for duplicate emails (`409 Conflict` if found), hashes the password, and calls the repository.',
              ],
            },
          },
          {
            title: { bn: '9.7 Repository Execution', en: '9.7 Repository Execution' },
            paragraphs: {
              bn: ['`UsersRepository` -> `PrismaService` -> Database Query execute করে।'],
              en: ['`UsersRepository` calls `PrismaService` to issue the insert query.'],
            },
          },
          {
            title: { bn: '9.8 Database Execution', en: '9.8 Database Execution' },
            paragraphs: {
              bn: ['Database নতুন User তৈরি করে Result ফেরত দেয়।'],
              en: ['The database inserts the new user row and returns the created record.'],
            },
            codeBlocks: [
              {
                language: 'sql',
                title: { bn: 'Database Insert Query', en: 'Database Insert Query' },
                code: `INSERT INTO users (
  name,
  email,
  password
) VALUES (
  'Mahfuj',
  'mahfuj@example.com',
  'hashed_password'
);`,
              },
            ],
          },
          {
            title: { bn: '9.9 Response Execution', en: '9.9 Response Execution' },
            paragraphs: {
              bn: ['Database -> Repository -> Service -> Controller -> Interceptor -> HTTP Response -> Client।'],
              en: ['Result flows back: Database -> Repository -> Service -> Controller -> Interceptor -> HTTP Response -> Client.'],
            },
            codeBlocks: [
              {
                language: 'json',
                title: { bn: 'Final Registration Response', en: 'Final Registration Response' },
                code: `{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": 1,
    "name": "Mahfuj",
    "email": "mahfuj@example.com"
  }
}`,
              },
            ],
            securityNote: {
              bn: 'Security Note: Password কখনো Response-এ ফেরত দেওয়া যাবে না।',
              en: 'Security Note: Never return password hashes in API responses.',
            },
          },
        ],
      },
    ],
  },

  {
    id: 'nest-part-5',
    partNumber: 5,
    shortLabel: { bn: 'Part 5: Core Components', en: 'Part 5: Core Components' },
    title: {
      bn: 'Part 5: NestJS Core Components',
      en: 'Part 5: NestJS Core Components',
    },
    topics: [
      {
        id: 'nest-t10',
        number: '10',
        heading: { bn: '10. Module', en: '10. Module' },
        paragraphs: {
          bn: ['Module হলো Application-এর বিভিন্ন functionality organize করার ব্যবস্থা।'],
          en: ['Modules organize related application functionality into cohesive units.'],
        },
        codeBlocks: [
          {
            language: 'typescript',
            title: { bn: 'users.module.ts', en: 'users.module.ts' },
            code: `@Module({
  imports: [],
  controllers: [],
  providers: [],
  exports: [],
})
export class UsersModule {}`,
          },
        ],
        table: {
          heading: { bn: 'চারটি গুরুত্বপূর্ণ property', en: 'Four Key Module Properties' },
          headers: { bn: ['Property', 'কাজ'], en: ['Property', 'Purpose'] },
          rows: [
            { bn: ['imports', 'অন্য Module ব্যবহার করা'], en: ['imports', 'Import other modules whose exported providers are needed'] },
            { bn: ['controllers', 'Controller register করা'], en: ['controllers', 'Register HTTP route controllers'] },
            { bn: ['providers', 'Service ও Provider register করা'], en: ['providers', 'Register services and DI providers'] },
            { bn: ['exports', 'Provider অন্য Module-এ expose করা'], en: ['exports', 'Expose providers for use by importing modules'] },
          ],
        },
      },
      {
        id: 'nest-t11',
        number: '11',
        heading: { bn: '11. Controller', en: '11. Controller' },
        paragraphs: { bn: ['Controller HTTP Request handle করে।'], en: ['Controllers map HTTP routes and methods to handler functions.'] },
        codeBlocks: [
          {
            language: 'typescript',
            title: { bn: 'products.controller.ts', en: 'products.controller.ts' },
            code: `@Controller('products')
export class ProductsController {
  @Get()
  findAll() {}

  @Get(':id')
  findOne(@Param('id') id: string) {}

  @Post()
  create(@Body() dto: CreateProductDto) {}

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateProductDto,
  ) {}

  @Delete(':id')
  remove(@Param('id') id: string) {}
}`,
          },
        ],
      },
      {
        id: 'nest-t12',
        number: '12',
        heading: { bn: '12. Service', en: '12. Service' },
        paragraphs: { bn: ['Service Business Logic implement করে।'], en: ['Services hold core business logic and orchestrate repositories.'] },
        codeBlocks: [
          {
            language: 'typescript',
            title: { bn: 'products.service.ts', en: 'products.service.ts' },
            code: `@Injectable()
export class ProductsService {
  constructor(
    private readonly productsRepository: ProductsRepository,
  ) {}

  async findAll() {
    return this.productsRepository.findAll();
  }
}`,
          },
        ],
      },
      {
        id: 'nest-t13',
        number: '13',
        heading: { bn: '13. Provider', en: '13. Provider' },
        paragraphs: {
          bn: ['Provider হলো NestJS-এর Dependency Injection System-এর মাধ্যমে manage করা component। Provider হতে পারে:'],
          en: ['A Provider is any injectable component managed by the NestJS DI container, including:'],
        },
        bullets: {
          bn: ['Service', 'Repository', 'Factory', 'Helper Class', 'Custom Implementation'],
          en: ['Service', 'Repository', 'Factory', 'Helper Class', 'Custom Implementation'],
        },
        codeBlocks: [
          {
            language: 'typescript',
            title: { bn: 'Provider registration', en: 'Provider registration' },
            code: `@Module({
  providers: [UsersService],
})
export class UsersModule {}`,
          },
        ],
      },
      {
        id: 'nest-t14',
        number: '14',
        heading: { bn: '14. DTO (Data Transfer Object)', en: '14. DTO (Data Transfer Object)' },
        paragraphs: {
          bn: [
            'DTO-এর পূর্ণরূপ Data Transfer Object। এটি incoming এবং outgoing data-এর structure define করতে ব্যবহার করা যায়। সাধারণত Request Validation-এর জন্য `class-validator` ব্যবহার করা হয়।',
          ],
          en: [
            'DTO stands for Data Transfer Object. It defines incoming/outgoing data shapes and commonly pairs with `class-validator` for request validation.',
          ],
        },
        codeBlocks: [
          {
            language: 'typescript',
            title: { bn: 'create-product.dto.ts', en: 'create-product.dto.ts' },
            code: `export class CreateProductDto {
  @IsNotEmpty()
  name: string;

  @IsNumber()
  price: number;

  @IsOptional()
  description?: string;
}`,
          },
        ],
      },
      {
        id: 'nest-t15-19',
        number: '15-19',
        heading: {
          bn: '15 to 19. Middleware, Guard, Pipe, Interceptor & Exception Filter',
          en: '15 to 19. Middleware, Guard, Pipe, Interceptor & Exception Filter',
        },
        bullets: {
          bn: [
            '**15. Middleware:** Request-এর initial processing করে।',
            '**16. Guard:** Route Access Control করে।',
            '**17. Pipe:** Data Validation এবং Transformation করে।',
            '**18. Interceptor:** Request এবং Response-এর execution intercept করে।',
            '**19. Exception Filter:** Exception handle করে এবং নির্দিষ্ট Error Response তৈরি করে।',
          ],
          en: [
            '**15. Middleware:** Performs initial request preprocessing before routing.',
            '**16. Guard:** Enforces route-level authentication and authorization.',
            '**17. Pipe:** Validates and transforms incoming request data.',
            '**18. Interceptor:** Intercepts handler execution before and after the controller.',
            '**19. Exception Filter:** Catches thrown exceptions and builds consistent HTTP error responses.',
          ],
        },
      },
    ],
  },

  {
    id: 'nest-part-6',
    partNumber: 6,
    shortLabel: { bn: 'Part 6: DI & IoC Container', en: 'Part 6: DI & IoC Container' },
    title: {
      bn: 'Part 6: Dependency Injection & IoC Container',
      en: 'Part 6: Dependency Injection & IoC Container',
    },
    topics: [
      {
        id: 'nest-t20',
        number: '20',
        heading: { bn: '20. Dependency Injection কী?', en: '20. What is Dependency Injection?' },
        paragraphs: {
          bn: [
            'Dependency Injection হলো এমন একটি Design Pattern যেখানে কোনো Class তার প্রয়োজনীয় Dependency নিজে তৈরি না করে বাইরে থেকে গ্রহণ করে। এখানে `UsersService`-এর `UsersRepository` প্রয়োজন, NestJS নিজেই সেটি inject করে দেয়।',
          ],
          en: [
            'Dependency Injection is a design pattern where a class receives its dependencies from outside rather than instantiating them directly. NestJS injects `UsersRepository` into `UsersService` automatically.',
          ],
        },
        codeBlocks: [
          {
            language: 'typescript',
            title: { bn: 'Constructor Injection', en: 'Constructor Injection' },
            code: `@Injectable()
export class UsersService {
  constructor(
    private readonly usersRepository: UsersRepository,
  ) {}
}`,
          },
        ],
      },
      {
        id: 'nest-t21',
        number: '21',
        heading: { bn: '21. IoC Container কীভাবে কাজ করে?', en: '21. How the IoC Container Works' },
        paragraphs: {
          bn: ['IoC-এর পূর্ণরূপ Inversion of Control। NestJS-এর IoC Container নিচের কাজগুলো করে:'],
          en: ['IoC stands for Inversion of Control. The NestJS IoC Container performs these responsibilities:'],
        },
        bullets: {
          bn: [
            'Provider registration করে।',
            'Dependency graph তৈরি করে।',
            'Dependency resolve করে।',
            'Instance তৈরি করে।',
            'প্রয়োজনীয় Class-এ inject করে।',
          ],
          en: [
            'Registers providers declared in modules.',
            'Builds the dependency graph.',
            'Resolves constructor dependencies recursively.',
            'Creates and caches provider instances.',
            'Injects instances into dependent classes.',
          ],
        },
        diagram: {
          type: 'nestjs-ioc',
          caption: {
            bn: 'NestJS IoC Container-এর dependency chain: UsersController -> UsersService -> UsersRepository -> PrismaService',
            en: 'Dependency resolution graph managed by the NestJS IoC Container',
          },
        },
      },
      {
        id: 'nest-t22',
        number: '22',
        heading: { bn: '22. Provider Scope', en: '22. Provider Scope' },
        paragraphs: { bn: ['NestJS-এ তিন ধরনের Provider Scope রয়েছে:'], en: ['NestJS supports three provider scopes:'] },
        table: {
          heading: { bn: 'Provider Scopes', en: 'Provider Scopes' },
          headers: { bn: ['Scope', 'কাজ'], en: ['Scope', 'Behavior'] },
          rows: [
            { bn: ['DEFAULT', 'Application lifetime-এ সাধারণত একটি instance'], en: ['DEFAULT', 'Singleton shared across the application lifetime'] },
            { bn: ['REQUEST', 'প্রতিটি Request-এর জন্য নতুন instance'], en: ['REQUEST', 'New instance created per incoming request'] },
            { bn: ['TRANSIENT', 'প্রতিটি consumer-এর জন্য আলাদা instance'], en: ['TRANSIENT', 'Dedicated instance for each injecting consumer'] },
          ],
        },
        codeBlocks: [
          {
            language: 'typescript',
            title: { bn: 'Request-scoped provider', en: 'Request-scoped provider' },
            code: `@Injectable({
  scope: Scope.REQUEST,
})
export class RequestContextService {}`,
          },
        ],
        note: {
          bn: 'Request Scope প্রয়োজন না হলে Default Scope ব্যবহার করাই সাধারণত ভালো।',
          en: 'Prefer `DEFAULT` scope unless you genuinely need per-request isolation, since request scope bubbles up through dependents.',
        },
      },
    ],
  },

  {
    id: 'nest-part-7',
    partNumber: 7,
    shortLabel: { bn: 'Part 7: Exception Lifecycle', en: 'Part 7: Exception Lifecycle' },
    title: {
      bn: 'Part 7: Error Handling & Exception Lifecycle',
      en: 'Part 7: Error Handling & Exception Lifecycle',
    },
    topics: [
      {
        id: 'nest-t23',
        number: '23',
        heading: { bn: '23. Exception Handling কীভাবে কাজ করে?', en: '23. How Exception Handling Works' },
        paragraphs: {
          bn: ['Application-এর মধ্যে কোনো error ঘটলে NestJS Exception Handling System সেটি process করে।'],
          en: ['When an error is thrown inside the app, NestJS routes it to its Exception Layer for formatting.'],
        },
        codeBlocks: [
          {
            language: 'typescript',
            title: { bn: 'Throwing NotFoundException', en: 'Throwing NotFoundException' },
            code: `throw new NotFoundException('User not found');`,
          },
          {
            language: 'json',
            title: { bn: 'Generated HTTP Error Response', en: 'Generated HTTP Error Response' },
            code: `{
  "statusCode": 404,
  "message": "User not found",
  "error": "Not Found"
}`,
          },
        ],
      },
      {
        id: 'nest-t24',
        number: '24',
        heading: { bn: '24. Exception Flow Diagram', en: '24. Exception Flow Diagram' },
        diagram: {
          type: 'nestjs-exception',
          caption: {
            bn: 'Exception ঘটলে normal response pipeline বাদ দিয়ে Exception Filter-এ গিয়ে Error Response তৈরি হয়',
            en: 'When an exception occurs, propagation skips straight to a matching Exception Filter to produce the error response',
          },
        },
        note: {
          bn: 'Exception Filter normal successful response pipeline-এর অংশ নয়। এটি exception propagate হলে matching execution context-এ কাজ করে।',
          en: 'Exception Filters are not part of the normal success pipeline; they activate only when an exception propagates.',
        },
      },
      {
        id: 'nest-t25',
        number: '25',
        heading: { bn: '25. Common HTTP Exceptions', en: '25. Common HTTP Exceptions' },
        table: {
          heading: { bn: 'Built-in HTTP Exceptions', en: 'Built-in HTTP Exceptions' },
          headers: { bn: ['Exception', 'HTTP Status'], en: ['Exception', 'HTTP Status'] },
          rows: [
            { bn: ['BadRequestException', '400'], en: ['BadRequestException', '400'] },
            { bn: ['UnauthorizedException', '401'], en: ['UnauthorizedException', '401'] },
            { bn: ['ForbiddenException', '403'], en: ['ForbiddenException', '403'] },
            { bn: ['NotFoundException', '404'], en: ['NotFoundException', '404'] },
            { bn: ['ConflictException', '409'], en: ['ConflictException', '409'] },
            { bn: ['UnprocessableEntityException', '422'], en: ['UnprocessableEntityException', '422'] },
            { bn: ['InternalServerErrorException', '500'], en: ['InternalServerErrorException', '500'] },
            { bn: ['ServiceUnavailableException', '503'], en: ['ServiceUnavailableException', '503'] },
          ],
        },
      },
    ],
  },
];
