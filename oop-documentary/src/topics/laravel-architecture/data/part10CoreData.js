export const LARAVEL_PARTS_1_TO_8 = [
  {
    id: 'laravel-part-01',
    partNumber: 1,
    shortLabel: {
      bn: 'Part 1: Software Architecture',
      en: 'Part 1: Software Architecture',
    },
    title: {
      bn: 'Part 1: Understanding Software Architecture',
      en: 'Part 1: Understanding Software Architecture',
    },
    topics: [
      {
        id: 'laravel-t1',
        heading: {
          bn: '1. Software Architecture কী?',
          en: '1. What is Software Architecture?',
        },
        paragraphs: {
          bn: [
            'Software Architecture হলো একটি Software Application কীভাবে তৈরি হবে, তার বিভিন্ন Component কীভাবে একে অপরের সঙ্গে যোগাযোগ করবে, কোন Component কী দায়িত্ব পালন করবে এবং পুরো System কীভাবে পরিচালিত হবে তার একটি সামগ্রিক Design।',
            'সহজ ভাষায়, ধরো তুমি একটি বড় E-commerce Application তৈরি করবে। এই Application-এ থাকবে:',
          ],
          en: [
            'Software Architecture is the overall design of how a software application is structured, how its components communicate with each other, which responsibilities each component owns, and how the whole system operates.',
            'In simple terms, imagine building a large e-commerce application containing:',
          ],
        },
        bullets: {
          bn: [
            'User Management',
            'Authentication',
            'Product Management',
            'Order Management',
            'Payment System',
            'Inventory Management',
            'Notification System',
            'Reporting System',
          ],
          en: [
            'User Management',
            'Authentication',
            'Product Management',
            'Order Management',
            'Payment System',
            'Inventory Management',
            'Notification System',
            'Reporting System',
          ],
        },
        subListTitle: {
          bn: 'এখন সব Code যদি একটি Controller বা একটি File-এর মধ্যে লিখে ফেলো, তাহলে Application ছোট অবস্থায় কাজ করলেও ভবিষ্যতে Maintain করা কঠিন হয়ে যাবে। কারণ:',
          en: 'If all code lives inside a single controller or file, the app may work while small, but it becomes very hard to maintain as it grows because:',
        },
        subList: {
          bn: [
            'Code অনেক বড় হয়ে যাবে।',
            'একই Logic বারবার লিখতে হবে।',
            'একটি Feature পরিবর্তন করলে অন্য Feature প্রভাবিত হতে পারে।',
            'Bug খুঁজে বের করা কঠিন হবে।',
            'Testing কঠিন হবে।',
            'নতুন Developer-এর জন্য Project বোঝা কঠিন হবে।',
          ],
          en: [
            'Files grow overly large and tangled.',
            'The same logic gets duplicated repeatedly.',
            'Changing one feature can unintentionally break another.',
            'Tracking down bugs becomes slow and risky.',
            'Writing automated tests becomes difficult.',
            'New developers struggle to understand the codebase.',
          ],
        },
        note: {
          bn: 'এই সমস্যাগুলো কমানোর জন্য Application-কে বিভিন্ন Layer এবং Component-এ ভাগ করা হয়। এই Design এবং Responsibility Distribution-ই Software Architecture-এর অংশ।',
          en: 'To reduce these problems, we split the application into clear layers and components. That design and responsibility distribution is the core of Software Architecture.',
        },
      },
      {
        id: 'laravel-t2',
        heading: {
          bn: '2. কেন Software Architecture প্রয়োজন?',
          en: '2. Why Do We Need Software Architecture?',
        },
        paragraphs: {
          bn: ['একটি ভালো Architecture সাধারণত নিচের বিষয়গুলো নিশ্চিত করতে সাহায্য করে:'],
          en: ['A well-designed architecture helps guarantee the following qualities:'],
        },
        subtopics: [
          {
            title: { bn: '2.1 Maintainability', en: '2.1 Maintainability' },
            paragraphs: {
              bn: ['Application-এর কোনো একটি Feature পরিবর্তন করতে হলে পুরো Application পরিবর্তন করতে হবে না।'],
              en: ['Changing a single feature should not force edits across the entire application.'],
            },
          },
          {
            title: { bn: '2.2 Scalability', en: '2.2 Scalability' },
            paragraphs: {
              bn: ['Application-এর User, Request এবং Data বাড়লেও System-কে প্রয়োজন অনুযায়ী Expand করা সহজ হয়।'],
              en: ['As users, requests, and data grow, the system can be expanded cleanly where needed.'],
            },
          },
          {
            title: { bn: '2.3 Reusability', en: '2.3 Reusability' },
            paragraphs: {
              bn: ['একই Business Logic বিভিন্ন Controller বা অন্য Component থেকে ব্যবহার করা যায়।'],
              en: ['The same business logic can be reused across multiple controllers, commands, or jobs.'],
            },
          },
          {
            title: { bn: '2.4 Testability', en: '2.4 Testability' },
            paragraphs: {
              bn: ['প্রতিটি Component আলাদাভাবে Test করা সহজ হয়।'],
              en: ['Each component can be tested independently with fewer brittle dependencies.'],
            },
          },
          {
            title: { bn: '2.5 Security', en: '2.5 Security' },
            paragraphs: {
              bn: ['Authentication, Authorization, Validation এবং অন্যান্য Security Responsibility আলাদা রাখা যায়।'],
              en: ['Authentication, authorization, validation, and other security concerns stay clearly isolated.'],
            },
          },
          {
            title: { bn: '2.6 Separation of Concerns', en: '2.6 Separation of Concerns' },
            paragraphs: {
              bn: ['প্রতিটি Component তার নির্দিষ্ট দায়িত্ব পালন করে। এতে প্রতিটি Component-এর দায়িত্ব পরিষ্কার থাকে।'],
              en: ['Every component focuses on one clear job, keeping responsibilities unambiguous:'],
            },
            bullets: {
              bn: [
                'Controller Request Handle করবে।',
                'Service Business Logic Execute করবে।',
                'Model Database-এর সঙ্গে কাজ করবে।',
                'Policy Permission Check করবে।',
                'Resource API Response Format করবে।',
              ],
              en: [
                'Controller handles HTTP requests.',
                'Service executes business logic.',
                'Model interacts with the database.',
                'Policy checks permissions.',
                'Resource formats API responses.',
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'laravel-part-02',
    partNumber: 2,
    shortLabel: {
      bn: 'Part 2: MVC Architecture',
      en: 'Part 2: MVC Architecture',
    },
    title: {
      bn: 'Part 2: Laravel কোন Architectural Pattern Follow করে?',
      en: 'Part 2: Architectural Pattern Behind Laravel (MVC)',
    },
    topics: [
      {
        id: 'laravel-t3',
        heading: {
          bn: '3. MVC Architecture',
          en: '3. MVC Architecture',
        },
        paragraphs: {
          bn: [
            'Laravel-এর Architecture বুঝতে হলে কয়েকটি Pattern এবং Principle বুঝতে হবে।',
            'MVC-এর পূর্ণরূপ **Model**, **View**, এবং **Controller**। এটি একটি Software Architectural Pattern, যেখানে Application-কে তিনটি প্রধান অংশে ভাগ করা হয়।',
          ],
          en: [
            'Understanding Laravel architecture starts with the patterns and principles beneath it.',
            'MVC stands for **Model**, **View**, and **Controller**. It divides an application into three primary areas of responsibility.',
          ],
        },
        subtopics: [
          {
            title: { bn: '3.1 Model', en: '3.1 Model' },
            paragraphs: {
              bn: [
                'Model-এর কাজ হলো Application-এর Data এবং Database-এর সঙ্গে Interaction করা। এখানে `Product` Model Database-এর `products` Table-এর সঙ্গে কাজ করবে।',
              ],
              en: [
                'The Model manages application data and database interactions. Here the `Product` model maps to the `products` database table.',
              ],
            },
            codeBlocks: [
              {
                language: 'php',
                title: { bn: 'app/Models/Product.php', en: 'app/Models/Product.php' },
                code: `class Product extends Model
{
    protected $fillable = [
        'name',
        'price',
        'stock',
    ];
}`,
              },
            ],
            bullets: {
              bn: [
                'Database Query করে।',
                'Record Create করে।',
                'Record Update করে।',
                'Record Delete করে।',
                'Relationship Define করে।',
                'Attribute Cast করে।',
                'প্রয়োজনে Domain-specific Behavior ধারণ করে।',
              ],
              en: [
                'Runs database queries.',
                'Creates new records.',
                'Updates existing records.',
                'Deletes records.',
                'Defines table relationships.',
                'Casts database attributes.',
                'Holds domain-specific behavior when appropriate.',
              ],
            },
          },
          {
            title: { bn: '3.2 View', en: '3.2 View' },
            paragraphs: {
              bn: [
                'View হলো User Interface-এর Presentation Layer। Laravel-এ Blade Template ব্যবহার করে View তৈরি করা হয়। View-এর কাজ হলো Data User-এর কাছে Display করা।',
              ],
              en: [
                'The View is the presentation layer responsible for rendering the UI. Laravel uses Blade templates to display data cleanly to users.',
              ],
            },
            codeBlocks: [
              {
                language: 'php',
                title: { bn: 'Controller View Return', en: 'Returning a View from Controller' },
                code: `return view('products.index', [
    'products' => $products,
]);`,
              },
              {
                language: 'blade',
                title: { bn: 'resources/views/products/index.blade.php', en: 'resources/views/products/index.blade.php' },
                code: `@foreach ($products as $product)
    <h2>{{ $product->name }}</h2>
    <p>{{ $product->price }}</p>
@endforeach`,
              },
            ],
          },
          {
            title: { bn: '3.3 Controller', en: '3.3 Controller' },
            paragraphs: {
              bn: [
                'Controller হলো HTTP Request Handling Layer। এটি Request গ্রহণ করে, প্রয়োজনীয় Application Component-কে কাজ করতে বলে এবং Response Return করে। এখানে Controller `Product` Model থেকে Data নিয়ে View-তে পাঠাচ্ছে।',
              ],
              en: [
                'The Controller handles incoming HTTP requests, delegates work to application components, and returns a response. Here it fetches records from `Product` and passes them to the view.',
              ],
            },
            codeBlocks: [
              {
                language: 'php',
                title: { bn: 'app/Http/Controllers/ProductController.php', en: 'app/Http/Controllers/ProductController.php' },
                code: `class ProductController extends Controller
{
    public function index()
    {
        $products = Product::all();

        return view('products.index', compact('products'));
    }
}`,
              },
            ],
          },
        ],
        diagram: {
          type: 'laravel-mvc',
          caption: {
            bn: 'MVC Flow: User থেকে HTTP Request -> Controller -> Model -> Database -> Controller -> View -> Browser।',
            en: 'MVC Flow: HTTP request from the user passes through Controller, Model, Database, and View back to the browser.',
          },
        },
        note: {
          bn: '**গুরুত্বপূর্ণ:** MVC একটি Architectural Pattern। কিন্তু Production-level Laravel Application-এ শুধু MVC দিয়ে সব Responsibility ভাগ করা যথেষ্ট নাও হতে পারে। এজন্য Layered Architecture এবং অন্যান্য Pattern ব্যবহার করা হয়।',
          en: '**Important:** MVC is a foundational pattern, but production-scale Laravel apps often need additional separation beyond raw MVC. That is why teams pair MVC with Layered Architecture and focused patterns.',
        },
      },
    ],
  },
  {
    id: 'laravel-part-03',
    partNumber: 3,
    shortLabel: {
      bn: 'Part 3: Layered Architecture',
      en: 'Part 3: Layered Architecture',
    },
    title: {
      bn: 'Part 3: Layered Architecture',
      en: 'Part 3: Layered Architecture',
    },
    topics: [
      {
        id: 'laravel-t4',
        heading: {
          bn: '4. Layered Architecture কী?',
          en: '4. What is Layered Architecture?',
        },
        paragraphs: {
          bn: [
            'Layered Architecture হলো Application-কে বিভিন্ন Responsibility-based Layer-এ ভাগ করার একটি পদ্ধতি। একটি Production-level Laravel Application-এ সাধারণত নিচের ৫টি Layer থাকতে পারে:',
            'সব Project-এ একইভাবে Layer তৈরি করতে হবে এমন নয়। Project-এর Complexity অনুযায়ী Architecture নির্বাচন করতে হয়।',
          ],
          en: [
            'Layered Architecture organizes an application into clear responsibility-based tiers. A production Laravel application commonly uses up to five layers:',
            'Not every project requires all five layers upfront. Choose the structure that matches actual project complexity.',
          ],
        },
        bullets: {
          bn: [
            '1. Presentation / HTTP Layer',
            '2. Application Layer',
            '3. Domain / Business Layer',
            '4. Data Access Layer',
            '5. Infrastructure Layer',
          ],
          en: [
            '1. Presentation / HTTP Layer',
            '2. Application Layer',
            '3. Domain / Business Layer',
            '4. Data Access Layer',
            '5. Infrastructure Layer',
          ],
        },
        diagram: {
          type: 'laravel-layers',
          caption: {
            bn: 'Production Laravel Application-এর ৫টি Layered Architecture স্তর।',
            en: 'Five-layer architecture stack for production Laravel applications.',
          },
        },
        subtopics: [
          {
            title: { bn: '4.1 Presentation / HTTP Layer', en: '4.1 Presentation / HTTP Layer' },
            paragraphs: {
              bn: ['এই Layer User বা External Client-এর সঙ্গে যোগাযোগ করে। এর মধ্যে Controllers, Middleware, Form Requests এবং API Resources থাকে।'],
              en: ['This layer communicates directly with users and external clients through controllers, middleware, form requests, and API resources.'],
            },
            codeBlocks: [
              {
                language: 'tree',
                title: { bn: 'HTTP Layer Directory', en: 'HTTP Layer Directory' },
                code: `app/Http/
    Controllers/
    Middleware/
    Requests/
    Resources/`,
              },
            ],
            bullets: {
              bn: [
                'HTTP Request গ্রহণ করা।',
                'Authentication Middleware চালানো।',
                'Input Validation করা।',
                'Authorization Check করা।',
                'Application Layer-এ কাজ পাঠানো।',
                'HTTP Response তৈরি করা।',
              ],
              en: [
                'Receive incoming HTTP requests.',
                'Run authentication and security middleware.',
                'Validate request payloads.',
                'Verify authorization permissions.',
                'Delegate execution to the application layer.',
                'Format and return HTTP responses.',
              ],
            },
          },
          {
            title: { bn: '4.2 Application Layer', en: '4.2 Application Layer' },
            paragraphs: {
              bn: ['এই Layer Application-এর Use Case বা Workflow পরিচালনা করে (যেমন Create Product, Place Order, Cancel Order, Process Payment, Register User)।'],
              en: ['This layer orchestrates application use cases and workflows such as Create Product, Place Order, Cancel Order, Process Payment, and Register User.'],
            },
            codeBlocks: [
              {
                language: 'tree',
                title: { bn: 'Application Layer Directory', en: 'Application Layer Directory' },
                code: `app/
    Actions/
    Services/
    DTOs/`,
              },
            ],
            bullets: {
              bn: [
                'Business Workflow Coordinate করা।',
                'একাধিক Service বা Domain Component ব্যবহার করা।',
                'Transaction পরিচালনা করা।',
                'প্রয়োজন অনুযায়ী Job Dispatch করা।',
              ],
              en: [
                'Coordinate multi-step business workflows.',
                'Compose multiple services or domain components.',
                'Manage database transactions.',
                'Dispatch background jobs when needed.',
              ],
            },
          },
          {
            title: { bn: '4.3 Domain / Business Layer', en: '4.3 Domain / Business Layer' },
            paragraphs: {
              bn: [
                'এই Layer-এ Application-এর মূল Business Rules থাকে। ছোট Project-এ এটি `app/Services/`-এ রাখা যেতে পারে, আর বড় Project-এ আলাদা `app/Domain/` folder ব্যবহার করা হয়।',
              ],
              en: [
                'This layer houses core business rules. Small projects can keep them in `app/Services/`, while larger codebases group them under `app/Domain/`.',
              ],
            },
            bullets: {
              bn: [
                'Stock Available না থাকলে Order করা যাবে না।',
                'Order Cancel হলে Inventory Restore করতে হবে।',
                'Payment Successful না হলে Order Paid হবে না।',
                'Monthly Budget অতিক্রম করলে Warning তৈরি হবে।',
              ],
              en: [
                'Orders cannot be placed if stock is unavailable.',
                'Canceling an order must restore inventory.',
                'An order cannot be marked paid without a confirmed payment.',
                'Exceeding a monthly budget should trigger a warning.',
              ],
            },
            codeBlocks: [
              {
                language: 'tree',
                title: { bn: 'Domain Layer Directory', en: 'Domain Layer Directory' },
                code: `app/
    Domain/
        Orders/
        Payments/
        Inventory/`,
              },
            ],
          },
          {
            title: { bn: '4.4 Data Access Layer', en: '4.4 Data Access Layer' },
            paragraphs: {
              bn: ['এই Layer Database-এর সঙ্গে যোগাযোগ করে। Model এবং প্রয়োজন অনুযায়ী Repository ব্যবহার করা যেতে পারে।'],
              en: ['This layer handles database persistence and queries through Eloquent models and optional repositories.'],
            },
            codeBlocks: [
              {
                language: 'tree',
                title: { bn: 'Data Access Directory', en: 'Data Access Directory' },
                code: `app/
    Models/
    Repositories/`,
              },
            ],
            bullets: {
              bn: [
                'Database Query',
                'Data Retrieval',
                'Data Persistence',
                'Relationship Management',
                'Query Encapsulation',
              ],
              en: [
                'Database queries',
                'Data retrieval',
                'Data persistence',
                'Relationship management',
                'Query encapsulation',
              ],
            },
            note: {
              bn: 'মনে রাখবে: Laravel-এ Repository Pattern বাধ্যতামূলক নয়। Eloquent Model অনেক ক্ষেত্রে সরাসরি Database Access-এর কাজ যথেষ্ট ভালোভাবে করে।',
              en: 'Remember: the Repository Pattern is optional in Laravel. Eloquent models already handle direct database access effectively for most apps.',
            },
          },
          {
            title: { bn: '4.5 Infrastructure Layer', en: '4.5 Infrastructure Layer' },
            paragraphs: {
              bn: [
                'এই Layer External System এবং Technical Infrastructure-এর সঙ্গে যোগাযোগ করে: Payment Gateway, Email Provider, SMS Gateway, Cloud Storage, External API, Redis, Queue এবং Third-party Services।',
              ],
              en: [
                'This layer connects to external systems and technical infrastructure: payment gateways, email/SMS providers, cloud storage, external APIs, Redis, queues, and third-party services.',
              ],
            },
            codeBlocks: [
              {
                language: 'tree',
                title: { bn: 'Optional Infrastructure Folder', en: 'Optional Infrastructure Folder' },
                code: `app/
    Integrations/
    Infrastructure/`,
              },
            ],
            note: {
              bn: 'এগুলো Laravel-এর বাধ্যতামূলক Default Folder নয়। প্রয়োজন অনুযায়ী তৈরি করা হয়।',
              en: 'These folders are not built-in Laravel defaults. Create them only when external integrations warrant isolation.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'laravel-part-04',
    partNumber: 4,
    shortLabel: {
      bn: 'Part 4: Request Lifecycle',
      en: 'Part 4: Request Lifecycle',
    },
    title: {
      bn: 'Part 4: Complete Laravel Request Lifecycle',
      en: 'Part 4: Complete Laravel Request Lifecycle',
    },
    topics: [
      {
        id: 'laravel-t5',
        heading: {
          bn: '5. Laravel Application Start কীভাবে হয়?',
          en: '5. How a Laravel Request Starts and Finishes (15 Steps)',
        },
        paragraphs: {
          bn: [
            'Laravel-এর প্রতিটি HTTP Request-এর একটি Entry Point থাকে: `public/index.php`। Web Server সাধারণত Request এই File-এর কাছে পাঠায় এবং এরপর Laravel Application Bootstrap হয়।',
          ],
          en: [
            'Every HTTP request enters Laravel through one entry point: `public/index.php`. The web server forwards traffic there, bootstrapping the application before routing the request.',
          ],
        },
        diagram: {
          type: 'laravel-lifecycle',
          caption: {
            bn: 'Laravel 13-এর ১৫ ধাপের পূর্ণাঙ্গ HTTP Request-to-Response Lifecycle।',
            en: 'Complete 15-step Laravel 13 HTTP request-to-response lifecycle.',
          },
        },
        subtopics: [
          {
            title: { bn: 'Step 1: public/index.php', en: 'Step 1: public/index.php' },
            codeBlocks: [
              {
                language: 'php',
                title: { bn: 'public/index.php', en: 'public/index.php' },
                code: `<?php

use Illuminate\\Foundation\\Application;
use Illuminate\\Http\\Request;

define('LARAVEL_START', microtime(true));

require __DIR__.'/../vendor/autoload.php';

$app = require_once __DIR__.'/../bootstrap/app.php';

$app->handleRequest(Request::capture());`,
              },
            ],
            bullets: {
              bn: [
                '1. PHP Execution শুরু হয়।',
                '2. Composer Autoloader Load হয়।',
                '3. Laravel Application তৈরি হয়।',
                '4. `Request::capture()` Incoming HTTP Request Capture করে।',
                '5. `handleRequest()` Request Laravel-এর HTTP Handling Process-এ পাঠায়।',
              ],
              en: [
                '1. PHP execution starts.',
                '2. Composer autoloader loads dependencies.',
                '3. Laravel application instance is created.',
                '4. `Request::capture()` captures the incoming HTTP request.',
                '5. `handleRequest()` passes it into Laravel HTTP handling.',
              ],
            },
          },
          {
            title: { bn: 'Step 2: bootstrap/app.php', en: 'Step 2: bootstrap/app.php' },
            paragraphs: {
              bn: ['এই File Application Base Path, Web ও API Route, Middleware এবং Exception Handling Configure করে Application Instance তৈরি করে।'],
              en: ['This file configures the base path, web/API routes, middleware, and exception handling to build the application instance.'],
            },
            codeBlocks: [
              {
                language: 'php',
                title: { bn: 'bootstrap/app.php (Laravel 13)', en: 'bootstrap/app.php (Laravel 13)' },
                code: `use Illuminate\\Foundation\\Application;
use Illuminate\\Foundation\\Configuration\\Middleware;
use Illuminate\\Foundation\\Configuration\\Exceptions;

return Application::configure(
    basePath: dirname(__DIR__)
)
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        //
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })
    ->create();`,
              },
            ],
            note: {
              bn: '`api.php` ব্যবহার করতে চাইলে Laravel-এর API Routing Install ও Configure থাকতে হবে।',
              en: 'To use `api.php`, ensure API routing is installed and configured in your Laravel app.',
            },
          },
          {
            title: { bn: 'Step 3: Service Providers', en: 'Step 3: Service Providers' },
            paragraphs: {
              bn: [
                'Laravel Application Bootstrap হওয়ার সময় Service Providers Register এবং Boot হয়। `register()` সাধারণত Dependency Binding Register করে এবং `boot()` Application-এর প্রয়োজনীয় Initialization সম্পন্ন করে।',
                'User-defined Service Provider সাধারণত `app/Providers/`-এ থাকে এবং Registration হয় `bootstrap/providers.php`-এ।',
              ],
              en: [
                'During bootstrap, Laravel registers and boots service providers. `register()` binds dependencies into the container, and `boot()` runs initialization logic.',
                'Custom service providers live in `app/Providers/` and are registered in `bootstrap/providers.php`.',
              ],
            },
            codeBlocks: [
              {
                language: 'php',
                title: { bn: 'register() ও boot() Methods', en: 'register() and boot() Methods' },
                code: `public function register(): void
{
    // Bind Services into Service Container
}

public function boot(): void
{
    // Bootstrap application services
}`,
              },
            ],
          },
          {
            title: { bn: 'Step 4: Middleware Pipeline', en: 'Step 4: Middleware Pipeline' },
            paragraphs: {
              bn: ['Application-এর Request Middleware Pipeline-এর মধ্য দিয়ে যায়। Middleware Request এবং Response উভয় দিকেই কাজ করতে পারে।'],
              en: ['Incoming requests flow through the global middleware pipeline, which can inspect or modify both requests and responses.'],
            },
            bullets: {
              bn: [
                'Request Inspect করা।',
                'Authentication Check করা।',
                'Rate Limiting করা।',
                'Request Logging করা।',
                'Security Check করা।',
                'Request Reject করা।',
                'Response Modify করা।',
              ],
              en: [
                'Inspect requests.',
                'Check authentication.',
                'Enforce rate limiting.',
                'Log requests.',
                'Run security checks.',
                'Reject invalid requests early.',
                'Modify outgoing responses.',
              ],
            },
          },
          {
            title: { bn: 'Step 5: Router', en: 'Step 5: Router' },
            paragraphs: {
              bn: ['Router Request-এর HTTP Method এবং URL Match করে। যেমন `GET /products` হলে `ProductController`-এর `index` Method Execute করার জন্য প্রস্তুত করবে।'],
              en: ['The router matches HTTP method and URI. For `GET /products`, it prepares `ProductController@index` for execution.'],
            },
            codeBlocks: [
              {
                language: 'php',
                title: { bn: 'Route Definition', en: 'Route Definition' },
                code: `Route::get('/products', [
    ProductController::class,
    'index'
]);`,
              },
            ],
          },
          {
            title: { bn: 'Step 6: Route Middleware', en: 'Step 6: Route Middleware' },
            paragraphs: {
              bn: ['নির্দিষ্ট Route-এর Middleware Execute হয়। User Authenticated না হলে Controller পর্যন্ত Request যাবে না।'],
              en: ['Route-specific middleware executes next. Unauthenticated users are stopped before reaching the controller.'],
            },
            codeBlocks: [
              {
                language: 'php',
                title: { bn: 'Protected Route Group', en: 'Protected Route Group' },
                code: `Route::middleware('auth:sanctum')->group(function () {

    Route::get('/profile', [
        ProfileController::class,
        'show'
    ]);

});`,
              },
            ],
          },
          {
            title: { bn: 'Step 7: Form Request Validation', en: 'Step 7: Form Request Validation' },
            paragraphs: {
              bn: ['Controller Method-এর Dependency হিসেবে Form Request থাকলে Laravel সেটি Resolve করে এবং Validation Process চালায়। Validation Fail হলে Controller Method Execute হওয়ার আগেই Error Response তৈরি হয়।'],
              en: ['When a Form Request is type-hinted on a controller method, Laravel resolves, authorizes, and validates it automatically before the controller runs.'],
            },
            codeBlocks: [
              {
                language: 'php',
                title: { bn: 'StoreProductRequest.php', en: 'StoreProductRequest.php' },
                code: `class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'price' => ['required', 'numeric', 'min:0'],
            'stock' => ['required', 'integer', 'min:0'],
        ];
    }
}`,
              },
            ],
          },
          {
            title: { bn: 'Step 8: Controller', en: 'Step 8: Controller' },
            paragraphs: {
              bn: ['Validation Pass হলে Controller Method Execute হয়। Controller Application-এর প্রয়োজনীয় Component Coordinate করে।'],
              en: ['Once validation passes, the controller runs and coordinates the components needed for the request.'],
            },
          },
          {
            title: { bn: 'Step 9: Policy / Authorization', en: 'Step 9: Policy / Authorization' },
            paragraphs: {
              bn: ['Policy Check করে User নির্দিষ্ট Resource-এর উপর নির্দিষ্ট Action করতে পারবে কি না।'],
              en: ['Policies verify whether the authenticated user is allowed to perform a specific action on a resource.'],
            },
            codeBlocks: [
              {
                language: 'php',
                title: { bn: 'Policy Check', en: 'Policy Check' },
                code: `$this->authorize('update', $product);`,
              },
            ],
          },
          {
            title: { bn: 'Step 10: Service Layer', en: 'Step 10: Service Layer' },
            paragraphs: {
              bn: ['Controller প্রয়োজন অনুযায়ী Service বা Action Class Call করে। Service Business Rules Execute করে।'],
              en: ['The controller calls a Service or Action class to execute business rules cleanly.'],
            },
          },
          {
            title: { bn: 'Step 11: Model / Database', en: 'Step 11: Model / Database' },
            paragraphs: {
              bn: ['Eloquent Model অথবা Query Builder Database-এর সঙ্গে যোগাযোগ করে।'],
              en: ['Eloquent models or Query Builder communicate with the database to read or write records.'],
            },
          },
          {
            title: { bn: 'Step 12: API Resource', en: 'Step 12: API Resource' },
            paragraphs: {
              bn: ['API Response-এর Data নির্দিষ্ট Structure-এ Transform করা হয়।'],
              en: ['API Resources transform model data into a consistent, safe JSON structure.'],
            },
          },
          {
            title: { bn: 'Step 13: HTTP Response', en: 'Step 13: HTTP Response' },
            paragraphs: {
              bn: ['Controller JSON, HTML, Redirect বা অন্য Response Return করে।'],
              en: ['The controller returns JSON, HTML, a redirect, or another HTTP response.'],
            },
          },
          {
            title: { bn: 'Step 14: Outbound Middleware', en: 'Step 14: Outbound Middleware' },
            paragraphs: {
              bn: ['Response Middleware Pipeline দিয়ে Reverse Order-এ ফিরে আসে।'],
              en: ['The response unwinds back through middleware in reverse order for logging, headers, or transformations.'],
            },
          },
          {
            title: { bn: 'Step 15: Browser / API Client', en: 'Step 15: Browser / API Client' },
            paragraphs: {
              bn: ['Laravel HTTP Handling Process Response Web Server-এর কাছে দেয় এবং Web Server সেটি Client-এর কাছে পাঠায়। এভাবেই Request-Response Lifecycle সম্পন্ন হয়।'],
              en: ['Laravel hands the final response to the web server, which sends it to the browser or API client to finish the lifecycle.'],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'laravel-part-05',
    partNumber: 5,
    shortLabel: {
      bn: 'Part 5: Folder Structure',
      en: 'Part 5: Folder Structure',
    },
    title: {
      bn: 'Part 5: Laravel Folder Structure',
      en: 'Part 5: Laravel Folder Structure',
    },
    topics: [
      {
        id: 'laravel-t6',
        heading: {
          bn: '6. Laravel Project-এর Root Structure',
          en: '6. Laravel Project Root Structure',
        },
        paragraphs: {
          bn: ['একটি সাধারণ Laravel Application-এর Root Structure এবং প্রতিটি Folder-এর দায়িত্ব নিচে দেওয়া হলো:'],
          en: ['Below is the root directory structure of a standard Laravel application and the role of each folder:'],
        },
        codeBlocks: [
          {
            language: 'tree',
            title: { bn: 'Laravel Root Directory', en: 'Laravel Root Directory' },
            code: `project-root/
│
├── app/
├── bootstrap/
├── config/
├── database/
├── public/
├── resources/
├── routes/
├── storage/
├── tests/
├── vendor/
│
├── .env
├── .env.example
├── artisan
├── composer.json
├── composer.lock
├── package.json
└── vite.config.js`,
          },
        ],
        subtopics: [
          {
            title: { bn: '6.1 app/ (Application Source Code)', en: '6.1 app/ (Application Source Code)' },
            paragraphs: {
              bn: ['এটি Application-এর মূল Source Code রাখার জায়গা। শেষের চারটি Folder (`Actions/`, `Services/`, `DTOs/`, `Repositories/`) প্রয়োজন অনুযায়ী Developer তৈরি করেন; সবগুলো Default Folder নয়।'],
              en: ['Stores core application classes. The last four folders (`Actions/`, `Services/`, `DTOs/`, `Repositories/`) are optional developer-added folders rather than Laravel defaults.'],
            },
            codeBlocks: [
              {
                language: 'tree',
                title: { bn: 'app/ Structure', en: 'app/ Structure' },
                code: `app/
│
├── Console/
├── Exceptions/
├── Http/
│   ├── Controllers/
│   ├── Middleware/
│   ├── Requests/
│   └── Resources/
├── Models/
├── Policies/
├── Providers/
│
├── Actions/       # Optional
├── Services/      # Optional
├── DTOs/          # Optional
└── Repositories/  # Optional`,
              },
              {
                language: 'php',
                title: { bn: 'app/Http/Controllers/ProductController.php', en: 'app/Http/Controllers/ProductController.php' },
                code: `class ProductController extends Controller
{
    public function index()
    {
        return Product::all();
    }
}`,
              },
              {
                language: 'php',
                title: { bn: 'app/Http/Middleware/CheckApiVersion.php', en: 'app/Http/Middleware/CheckApiVersion.php' },
                code: `class CheckApiVersion
{
    public function handle($request, Closure $next)
    {
        return $next($request);
    }
}`,
              },
            ],
            bullets: {
              bn: [
                '`Http/Requests/`: Form Request Validation (`StoreProductRequest.php`, `UpdateProductRequest.php`)।',
                '`Http/Resources/`: API Response Transform (`ProductResource.php`, `ProductCollection.php`)।',
                '`Models/`: Eloquent Model (`User.php`, `Product.php`, `Order.php`, `Payment.php`)।',
                '`Policies/`: Authorization Logic (`ProductPolicy.php`, `OrderPolicy.php`)।',
                '`Providers/`: Service Provider, Application Bootstrap ও Dependency Binding।',
                '`Console/` ও `Exceptions/`: Custom Artisan Commands ও Custom Exception Classes।',
                '`Actions/`: একক Use Case (`CreateOrder.php`, `CancelOrder.php`, `ProcessPayment.php`)।',
                '`Services/`: Reusable Business Workflow (`OrderService.php`, `PaymentService.php`, `InventoryService.php`)।',
                '`DTOs/`: এক Layer থেকে অন্য Layer-এ Structured Data পাঠানোর Data Transfer Object।',
                '`Repositories/`: Optional Data Access Abstraction।',
              ],
              en: [
                '`Http/Requests/`: Form Request validation (`StoreProductRequest.php`, `UpdateProductRequest.php`).',
                '`Http/Resources/`: API response transformation (`ProductResource.php`, `ProductCollection.php`).',
                '`Models/`: Eloquent models (`User.php`, `Product.php`, `Order.php`, `Payment.php`).',
                '`Policies/`: Authorization rules (`ProductPolicy.php`, `OrderPolicy.php`).',
                '`Providers/`: Service providers for bootstrapping and container bindings.',
                '`Console/` & `Exceptions/`: Custom Artisan commands and exception classes.',
                '`Actions/`: Single-purpose use cases (`CreateOrder.php`, `CancelOrder.php`, `ProcessPayment.php`).',
                '`Services/`: Reusable business workflows (`OrderService.php`, `PaymentService.php`, `InventoryService.php`).',
                '`DTOs/`: Data Transfer Objects carrying structured data across layers.',
                '`Repositories/`: Optional data access abstraction.',
              ],
            },
          },
          {
            title: { bn: '6.2 bootstrap/', en: '6.2 bootstrap/' },
            paragraphs: { bn: ['Application Start হওয়ার সময় কোন Configuration ও Provider Load হবে তা নির্ধারণ করে।'] },
            codeBlocks: [
              {
                language: 'tree',
                title: { bn: 'bootstrap/ Structure', en: 'bootstrap/ Structure' },
                code: `bootstrap/
├── app.php
├── providers.php
└── cache/`,
              },
            ],
          },
          {
            title: { bn: '6.3 config/', en: '6.3 config/' },
            paragraphs: { bn: ['Application-এর বিভিন্ন Environment এবং Infrastructure Settings আলাদা রাখে।'] },
            codeBlocks: [
              {
                language: 'tree',
                title: { bn: 'config/ Structure', en: 'config/ Structure' },
                code: `config/
├── app.php
├── auth.php
├── database.php
├── cache.php
├── filesystems.php
├── logging.php
├── mail.php
├── queue.php
└── session.php`,
              },
            ],
          },
          {
            title: { bn: '6.4 database/', en: '6.4 database/' },
            paragraphs: { bn: ['Database Schema, Testing Fake Data এবং Initial Seed Data থাকে।'] },
            codeBlocks: [
              {
                language: 'tree',
                title: { bn: 'database/ Structure', en: 'database/ Structure' },
                code: `database/
├── migrations/  # Database schema create/modify
├── factories/   # Testing & fake data generation
└── seeders/     # Initial / development data`,
              },
            ],
          },
          {
            title: { bn: '6.5 public/', en: '6.5 public/' },
            paragraphs: {
              bn: ['Public Entry Point (`index.php`) ও Public Assets (`favicon.ico`, `robots.txt`) থাকে। Web Server-এর Document Root `public/` হওয়া উচিত, যাতে Project-এর Sensitive Files সরাসরি Public Access না পায়।'],
              en: ['Contains `index.php` and public assets. The web server document root must point to `public/` so sensitive project files stay inaccessible.'],
            },
          },
          {
            title: { bn: '6.6 resources/', en: '6.6 resources/' },
            paragraphs: {
              bn: ['Frontend Source Files: `views/` (Blade templates), `css/` (raw CSS), এবং `js/` (frontend JavaScript)।'],
              en: ['Stores frontend source files: `views/` (Blade templates), `css/` (raw CSS), and `js/` (frontend JavaScript).'],
            },
          },
          {
            title: { bn: '6.7 routes/', en: '6.7 routes/' },
            paragraphs: {
              bn: [
                '`web.php` (Browser routes, Session ও CSRF), `api.php` (Stateless API routes, Token auth), এবং `console.php` (Console command ও Scheduling)।',
                'Laravel 13-এর নতুন Application-এ API Routing Setup এবং Sanctum Install করতে নিচের command চালানো যায়:',
              ],
              en: [
                'Contains `web.php` (session/CSRF browser routes), `api.php` (stateless token-authenticated API routes), and `console.php` (commands and scheduling).',
                'In a fresh Laravel 13 project, enable API routing and install Sanctum with:',
              ],
            },
            codeBlocks: [
              {
                language: 'bash',
                title: { bn: 'Install API Routing & Sanctum', en: 'Install API Routing & Sanctum' },
                code: `php artisan install:api`,
              },
            ],
          },
          {
            title: { bn: '6.8 storage/', en: '6.8 storage/' },
            paragraphs: {
              bn: ['Application-generated Files: `app/` (generated files ও user uploads), `framework/` (cache ও compiled views), এবং `logs/` (application logs)।'],
              en: ['Holds runtime files: `app/` (uploads/generated files), `framework/` (caches/compiled views), and `logs/` (application logs).'],
            },
          },
          {
            title: { bn: '6.9 tests/', en: '6.9 tests/' },
            paragraphs: {
              bn: ['Automated Tests: `Feature/` (User Login, API Product Create, Order Placement এর মতো পূর্ণাঙ্গ flow) এবং `Unit/` (ছোট Class বা Function আলাদাভাবে test)।'],
              en: ['Stores automated tests: `Feature/` (end-to-end flows like login, product creation, ordering) and `Unit/` (isolated classes or functions).'],
            },
          },
          {
            title: { bn: '6.10 vendor/', en: '6.10 vendor/' },
            paragraphs: {
              bn: ['Composer-এর মাধ্যমে Installed Dependency (Laravel Framework ও Third-party Packages)। এখানে নিজের Application Code লেখা হয় না।'],
              en: ['Composer-managed dependencies (Laravel framework and third-party packages). Never write application code here.'],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'laravel-part-06',
    partNumber: 6,
    shortLabel: {
      bn: 'Part 6: Production Structure',
      en: 'Part 6: Production Structure',
    },
    title: {
      bn: 'Part 6: Production-Level Architecture',
      en: 'Part 6: Production-Level Architecture',
    },
    topics: [
      {
        id: 'laravel-t7',
        heading: {
          bn: '7. Production Project-এ Folder Structure কেমন হতে পারে?',
          en: '7. Example Production REST API Folder Structure',
        },
        paragraphs: {
          bn: [
            'একটি বড় REST API Project-এর জন্য নিচের মতো Structure ব্যবহার করা যেতে পারে। এটি Laravel-এর Default Structure নয়; Laravel-এর উপর তৈরি একটি Example Production-oriented Architecture।',
          ],
          en: [
            'Large REST API projects often evolve into a structure like the one below. This is not Laravel’s default skeleton; it is a production-oriented example layered on top of Laravel.',
          ],
        },
        codeBlocks: [
          {
            language: 'tree',
            title: { bn: 'Production API app/ Structure', en: 'Production API app/ Structure' },
            code: `app/
│
├── Console/
│   └── Commands/
│
├── Exceptions/
│
├── Http/
│   ├── Controllers/
│   │   └── Api/
│   │       └── V1/
│   │           ├── AuthController.php
│   │           ├── ProductController.php
│   │           └── OrderController.php
│   │
│   ├── Middleware/
│   │   ├── EnsureApiVersion.php
│   │   └── LogApiRequest.php
│   │
│   ├── Requests/
│   │   ├── Auth/
│   │   ├── Product/
│   │   └── Order/
│   │
│   └── Resources/
│       ├── ProductResource.php
│       └── OrderResource.php
│
├── Models/
│   ├── User.php
│   ├── Product.php
│   ├── Order.php
│   └── Payment.php
│
├── Policies/
│   ├── ProductPolicy.php
│   └── OrderPolicy.php
│
├── Providers/
│   └── AppServiceProvider.php
│
├── Services/
│   ├── ProductService.php
│   ├── OrderService.php
│   └── PaymentService.php
│
├── Actions/
│   ├── Orders/
│   │   ├── CreateOrder.php
│   │   └── CancelOrder.php
│   └── Payments/
│       └── ProcessPayment.php
│
├── DTOs/
│   ├── CreateOrderData.php
│   └── PaymentData.php
│
├── Repositories/
│   ├── Contracts/
│   │   └── ProductRepositoryInterface.php
│   └── Eloquent/
│       └── EloquentProductRepository.php
│
├── Jobs/
│   ├── SendOrderConfirmation.php
│   └── ProcessPaymentWebhook.php
│
├── Events/
│   └── OrderPlaced.php
│
├── Listeners/
│   └── SendOrderNotification.php
│
└── Notifications/
    └── OrderConfirmationNotification.php`,
          },
        ],
        bullets: {
          bn: [
            'HTTP-related Code -> `Http/`',
            'Database Entity -> `Models/`',
            'Permission -> `Policies/`',
            'Business Workflow -> `Services/` অথবা `Actions/`',
            'Data Transfer -> `DTOs/`',
            'Data Access Abstraction -> `Repositories/`',
            'Background Processing -> `Jobs/`',
            'Event Communication -> `Events/` এবং `Listeners/`',
          ],
          en: [
            'HTTP handling -> `Http/`',
            'Database entities -> `Models/`',
            'Permissions -> `Policies/`',
            'Business workflows -> `Services/` or `Actions/`',
            'Data transfer -> `DTOs/`',
            'Data access abstraction -> `Repositories/`',
            'Background processing -> `Jobs/`',
            'Event communication -> `Events/` and `Listeners/`',
          ],
        },
        note: {
          bn: '**গুরুত্বপূর্ণ নিয়ম:** সব Project-এ সব Folder তৈরি করতে হবে না। শুধু Folder বেশি হলেই Architecture ভালো হয় না। একটি ছোট Project-এ Service, Repository, DTO, Action সব একসঙ্গে ব্যবহার করলে অপ্রয়োজনীয় Complexity তৈরি হতে পারে। প্রয়োজন অনুযায়ী Architecture বেছে নিতে হবে।',
          en: '**Key Rule:** Do not create every folder in every project. More folders do not automatically equal better architecture. Mixing Services, Repositories, DTOs, and Actions inside a tiny app creates unnecessary complexity.',
        },
      },
    ],
  },
  {
    id: 'laravel-part-07',
    partNumber: 7,
    shortLabel: {
      bn: 'Part 7: Design Patterns',
      en: 'Part 7: Design Patterns',
    },
    title: {
      bn: 'Part 7: Important Design Patterns',
      en: 'Part 7: Important Design Patterns in Laravel',
    },
    topics: [
      {
        id: 'laravel-t8',
        heading: { bn: '8. Dependency Injection (DI)', en: '8. Dependency Injection (DI)' },
        paragraphs: {
          bn: ['Dependency Injection হলো এমন একটি Design Pattern যেখানে কোনো Class তার প্রয়োজনীয় Dependency নিজে তৈরি না করে বাইরে থেকে গ্রহণ করে। Laravel Service Container-এর মাধ্যমে Dependency Resolve করতে পারে।'],
          en: ['Dependency Injection lets a class receive its dependencies from the outside instead of instantiating them directly. Laravel’s Service Container resolves these automatically.'],
        },
        codeBlocks: [
          {
            language: 'php',
            title: { bn: 'খারাপ উদাহরণ (Tight Coupling)', en: 'Bad Example (Tight Coupling)' },
            code: `class OrderController
{
    public function store()
    {
        $service = new OrderService();

        $service->create();
    }
}`,
          },
          {
            language: 'php',
            title: { bn: 'ভালো উদাহরণ (Constructor DI)', en: 'Good Example (Constructor DI)' },
            code: `class OrderController
{
    public function __construct(
        private OrderService $orderService
    ) {}

    public function store()
    {
        $this->orderService->create();
    }
}`,
          },
        ],
        bullets: {
          bn: ['Loose Coupling', 'Testability', 'Reusability', 'Maintainability'],
          en: ['Loose Coupling', 'Testability', 'Reusability', 'Maintainability'],
        },
      },
      {
        id: 'laravel-t9',
        heading: { bn: '9. Service Container এবং IoC', en: '9. Service Container and IoC' },
        paragraphs: {
          bn: ['IoC = Inversion of Control। এর অর্থ Object Creation এবং Dependency Management-এর দায়িত্ব নিজস্ব Class থেকে Container-এর কাছে দেওয়া। এখন কোনো Class `PaymentGatewayInterface` চাইলে Laravel `StripePaymentGateway` দিতে পারবে।'],
          en: ['IoC (Inversion of Control) shifts object creation and dependency resolution to Laravel’s Service Container. Whenever a class requests `PaymentGatewayInterface`, Laravel supplies `StripePaymentGateway`.'],
        },
        codeBlocks: [
          {
            language: 'php',
            title: { bn: 'Interface Binding in ServiceProvider', en: 'Interface Binding in ServiceProvider' },
            code: `$this->app->bind(
    PaymentGatewayInterface::class,
    StripePaymentGateway::class
);`,
          },
        ],
      },
      {
        id: 'laravel-t10',
        heading: { bn: '10. Service Layer Pattern', en: '10. Service Layer Pattern' },
        paragraphs: {
          bn: ['Service Layer Business Workflow Encapsulate করে। Controller শুধু Service Call করবে।'],
          en: ['The Service Layer encapsulates multi-step business workflows so controllers stay thin and readable.'],
        },
        codeBlocks: [
          {
            language: 'php',
            title: { bn: 'app/Services/OrderService.php', en: 'app/Services/OrderService.php' },
            code: `class OrderService
{
    public function create(array $data)
    {
        // Validate business rules
        // Check inventory
        // Create order
        // Calculate total
        // Return result
    }
}`,
          },
        ],
      },
      {
        id: 'laravel-t11',
        heading: { bn: '11. Repository Pattern', en: '11. Repository Pattern' },
        paragraphs: {
          bn: ['Repository Pattern Data Access Logic আলাদা রাখে, Persistence Implementation Replace করা সহজ করে এবং Testing-এ Fake বা Mock Repository ব্যবহার করতে দেয়।'],
          en: ['The Repository Pattern isolates data access behind a contract, simplifying replacement and test mocking.'],
        },
        codeBlocks: [
          {
            language: 'php',
            title: { bn: 'ProductRepositoryInterface.php', en: 'ProductRepositoryInterface.php' },
            code: `interface ProductRepositoryInterface
{
    public function find(int $id);

    public function create(array $data);

    public function all();
}`,
          },
          {
            language: 'php',
            title: { bn: 'EloquentProductRepository.php', en: 'EloquentProductRepository.php' },
            code: `class EloquentProductRepository
    implements ProductRepositoryInterface
{
    public function find(int $id)
    {
        return Product::findOrFail($id);
    }

    public function create(array $data)
    {
        return Product::create($data);
    }

    public function all()
    {
        return Product::query()->get();
    }
}`,
          },
        ],
        note: {
          bn: 'মনে রাখবে: Eloquent নিজেই একটি শক্তিশালী Active Record ORM। তাই প্রতিটি Model-এর জন্য Repository তৈরি করা বাধ্যতামূলক নয়; অপ্রয়োজনীয় Repository শুধু অতিরিক্ত Layer তৈরি করে।',
          en: 'Note: Eloquent is already a powerful Active Record ORM. Adding repositories for every model is optional and can introduce needless boilerplate.',
        },
      },
      {
        id: 'laravel-t12',
        heading: { bn: '12. DTO Pattern', en: '12. DTO Pattern' },
        paragraphs: {
          bn: ['DTO = Data Transfer Object। এক Layer থেকে অন্য Layer-এ নির্দিষ্ট Structure-এ Data পাঠানোর জন্য ব্যবহার করা হয়।'],
          en: ['A DTO (Data Transfer Object) carries strongly typed, explicit data structures between application layers.'],
        },
        codeBlocks: [
          {
            language: 'php',
            title: { bn: 'app/DTOs/CreateProductData.php', en: 'app/DTOs/CreateProductData.php' },
            code: `class CreateProductData
{
    public function __construct(
        public string $name,
        public float $price,
        public int $stock
    ) {}
}`,
          },
        ],
        bullets: {
          bn: ['Structured Data', 'Explicit Data Contract', 'Type Safety', 'Clear Method Signature'],
          en: ['Structured Data', 'Explicit Data Contract', 'Type Safety', 'Clear Method Signature'],
        },
      },
      {
        id: 'laravel-t13',
        heading: { bn: '13. Factory Pattern', en: '13. Factory Pattern' },
        paragraphs: {
          bn: ['Factory Pattern Object Creation Logic আলাদা করে।'],
          en: ['The Factory Pattern centralizes conditional object creation behind one clean method.'],
        },
        codeBlocks: [
          {
            language: 'php',
            title: { bn: 'PaymentGatewayFactory.php', en: 'PaymentGatewayFactory.php' },
            code: `class PaymentGatewayFactory
{
    public function make(string $provider)
    {
        return match ($provider) {
            'stripe' => new StripePaymentGateway(),
            'paypal' => new PaypalPaymentGateway(),
            default => throw new InvalidArgumentException(),
        };
    }
}`,
          },
        ],
      },
      {
        id: 'laravel-t14',
        heading: { bn: '14. Observer Pattern', en: '14. Observer Pattern' },
        paragraphs: {
          bn: ['কোনো Model Event ঘটলে নির্দিষ্ট Logic Execute করার জন্য Observer ব্যবহার করা যায়।'],
          en: ['Observers react to Eloquent model lifecycle events such as `created`, `updated`, or `deleted`.'],
        },
        codeBlocks: [
          {
            language: 'php',
            title: { bn: 'app/Observers/OrderObserver.php', en: 'app/Observers/OrderObserver.php' },
            code: `class OrderObserver
{
    public function created(Order $order): void
    {
        // React after order creation
    }
}`,
          },
        ],
      },
      {
        id: 'laravel-t15',
        heading: { bn: '15. Event-Driven Architecture', en: '15. Event-Driven Architecture' },
        paragraphs: {
          bn: ['Application-এর একটি Event ঘটলে অন্য Component Listener-এর মাধ্যমে কাজ করতে পারে। এতে Order Creation-এর সঙ্গে Notification Logic সরাসরি জড়িয়ে থাকে না।'],
          en: ['When an event fires, decoupled listeners react independently so core order creation never hard-codes email or analytics logic.'],
        },
        diagram: {
          type: 'laravel-events',
          caption: {
            bn: 'OrderPlaced Event থেকে একাধিক স্বাধীন Listener fan-out।',
            en: 'Decoupled fan-out from OrderPlaced event to independent listeners.',
          },
        },
      },
      {
        id: 'laravel-t16',
        heading: { bn: '16. Queue / Background Job Pattern', en: '16. Queue / Background Job Pattern' },
        paragraphs: {
          bn: ['যে কাজ Request-এর মধ্যে শেষ না করলেও চলে, সেটি Background Job-এ পাঠানো যায়। Queue Worker Job Execute করবে, ফলে User-এর HTTP Response দ্রুত পাঠানো সম্ভব হয়।'],
          en: ['Offload slow work that does not need to block the HTTP response onto a background queue worker so users get faster replies.'],
        },
        bullets: {
          bn: [
            'Email Sending',
            'Report Generation',
            'Image Processing',
            'Data Export',
            'External API Synchronization',
          ],
          en: [
            'Email Sending',
            'Report Generation',
            'Image Processing',
            'Data Export',
            'External API Synchronization',
          ],
        },
        codeBlocks: [
          {
            language: 'php',
            title: { bn: 'Dispatching a Background Job', en: 'Dispatching a Background Job' },
            code: `SendOrderConfirmation::dispatch($order);`,
          },
        ],
      },
    ],
  },
  {
    id: 'laravel-part-08',
    partNumber: 8,
    shortLabel: {
      bn: 'Part 8: REST API Architecture',
      en: 'Part 8: REST API Architecture',
    },
    title: {
      bn: 'Part 8: REST API Architecture',
      en: 'Part 8: REST API Architecture',
    },
    topics: [
      {
        id: 'laravel-t17',
        heading: { bn: '17. REST API কী?', en: '17. What is a REST API?' },
        paragraphs: {
          bn: ['REST-এর পূর্ণরূপ Representational State Transfer। এটি Web API Design-এর একটি Architectural Style, যেখানে Resource কেন্দ্রিক URL এবং HTTP Method ব্যবহার করে Client ও Server-এর মধ্যে Communication হয়।'],
          en: ['REST (Representational State Transfer) is an architectural style for web APIs using resource-oriented URLs and standard HTTP methods.'],
        },
        codeBlocks: [
          {
            language: 'http',
            title: { bn: 'RESTful Product Endpoints', en: 'RESTful Product Endpoints' },
            code: `GET     /api/v1/products
GET     /api/v1/products/10
POST    /api/v1/products
PUT     /api/v1/products/10
PATCH   /api/v1/products/10
DELETE  /api/v1/products/10`,
          },
        ],
        table: {
          heading: { bn: 'HTTP Methods', en: 'HTTP Methods' },
          headers: {
            bn: ['Method', 'কাজ'],
            en: ['Method', 'Action'],
          },
          rows: [
            { bn: ['GET', 'Data Read'], en: ['GET', 'Read data'] },
            { bn: ['POST', 'New Resource Create'], en: ['POST', 'Create new resource'] },
            { bn: ['PUT', 'Resource Replace / Full Update'], en: ['PUT', 'Replace / full update'] },
            { bn: ['PATCH', 'Partial Update'], en: ['PATCH', 'Partial update'] },
            { bn: ['DELETE', 'Resource Delete'], en: ['DELETE', 'Delete resource'] },
          ],
        },
        subListTitle: {
          bn: 'REST API-এর গুরুত্বপূর্ণ Principles:',
          en: 'Key REST API Principles:',
        },
        subList: {
          bn: [
            '1. Client-Server Separation',
            '2. Stateless Communication',
            '3. Cacheability',
            '4. Uniform Interface',
            '5. Layered System',
            '6. Code on Demand (Optional)',
          ],
          en: [
            '1. Client-Server Separation',
            '2. Stateless Communication',
            '3. Cacheability',
            '4. Uniform Interface',
            '5. Layered System',
            '6. Code on Demand (Optional)',
          ],
        },
        note: {
          bn: 'Stateless মানে Server সাধারণত প্রতিটি API Request-এর জন্য আগের Request-এর In-memory Conversation State-এর উপর নির্ভর করবে না। প্রতিটি Request-এর প্রয়োজনীয় Authentication এবং Context বহন করতে হবে।',
          en: 'Stateless means the server does not rely on in-memory session state from previous calls; every API request must carry its own authentication and context.',
        },
      },
    ],
  },
];
