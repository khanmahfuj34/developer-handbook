export const LARAVEL_SECURITY_CHECKLIST = [
  {
    id: 'auth',
    title: { bn: '30.1 Authentication', en: '30.1 Authentication' },
    bullets: {
      bn: [
        'Sanctum বা প্রয়োজন অনুযায়ী Passport ব্যবহার।',
        'Password Hash করা।',
        'Token Securely Store করা।',
        'Token Expiration ও Revocation Policy রাখা।',
      ],
      en: [
        'Use Sanctum (or Passport when OAuth2 is required).',
        'Always hash passwords securely.',
        'Store tokens safely on clients.',
        'Enforce token expiration and revocation policies.',
      ],
    },
  },
  {
    id: 'authz',
    title: { bn: '30.2 Authorization', en: '30.2 Authorization' },
    bullets: {
      bn: [
        'Policy এবং Gate ব্যবহার।',
        'User-specific Data Scope করা।',
        'অন্য User-এর Data Access Block করা।',
      ],
      en: [
        'Use Policies and Gates consistently.',
        'Scope queries to the owning user or tenant.',
        'Block unauthorized access to other users’ records.',
      ],
    },
  },
  {
    id: 'validation',
    title: { bn: '30.3 Validation', en: '30.3 Validation' },
    bullets: {
      bn: [
        'সব External Input Validate করা।',
        'File Upload Validate করা।',
        'Numeric এবং String Constraints রাখা।',
        'Request Size Limit করা।',
      ],
      en: [
        'Validate all external inputs via Form Requests.',
        'Validate file upload types and sizes.',
        'Enforce numeric and string bounds.',
        'Limit maximum request payload sizes.',
      ],
    },
  },
  {
    id: 'mass-assignment',
    title: { bn: '30.4 Mass Assignment Protection', en: '30.4 Mass Assignment Protection' },
    paragraphs: {
      bn: ['Model-এর `$fillable` বা `$guarded` সঠিকভাবে Configure করা।'],
      en: ['Explicitly configure `$fillable` or `$guarded` on every Eloquent model.'],
    },
    codeBlocks: [
      {
        language: 'php',
        title: { bn: 'Mass Assignment Guard', en: 'Mass Assignment Guard' },
        code: `protected $fillable = [
    'name',
    'price',
    'stock',
];`,
      },
    ],
  },
  {
    id: 'rate-limit',
    title: { bn: '30.5 Rate Limiting', en: '30.5 Rate Limiting' },
    paragraphs: {
      bn: ['একজন Client নির্দিষ্ট সময়ের মধ্যে কত Request করতে পারবে তা Limit করা।'],
      en: ['Limit how many requests a client may send within a given time window.'],
    },
  },
  {
    id: 'cors',
    title: { bn: '30.6 CORS', en: '30.6 CORS' },
    paragraphs: {
      bn: ['Cross-Origin Request-এর প্রয়োজন অনুযায়ী CORS Configure করা।'],
      en: ['Configure Cross-Origin Resource Sharing to allow only trusted origins.'],
    },
  },
  {
    id: 'secrets',
    title: { bn: '30.7 Secrets', en: '30.7 Secrets' },
    paragraphs: {
      bn: ['`.env` File GitHub-এ Commit করা যাবে না। Production Secret Environment বা Secret Manager-এ রাখা উচিত।'],
      en: ['Never commit `.env` files to GitHub. Store production secrets in environment variables or a secret manager.'],
    },
  },
  {
    id: 'error-handling',
    title: { bn: '30.8 Error Handling', en: '30.8 Error Handling' },
    paragraphs: {
      bn: ['Production-এ Debug Mode বন্ধ রাখতে হবে। Sensitive Stack Trace Client-কে Return করা উচিত নয়।'],
      en: ['Disable debug mode in production so sensitive stack traces are never exposed to clients.'],
    },
    codeBlocks: [
      {
        language: 'env',
        title: { bn: '.env (Production)', en: '.env (Production)' },
        code: `APP_DEBUG=false`,
      },
    ],
  },
  {
    id: 'https',
    title: { bn: '30.9 HTTPS', en: '30.9 HTTPS' },
    paragraphs: {
      bn: ['Production API-তে HTTPS ব্যবহার করা উচিত।'],
      en: ['Serve all production API traffic exclusively over HTTPS.'],
    },
  },
];

export const LARAVEL_COMPONENT_TABLE = [
  { component: 'public/index.php', role: { bn: 'HTTP Entry Point', en: 'HTTP Entry Point' } },
  { component: 'bootstrap/app.php', role: { bn: 'Application Configuration', en: 'Application Configuration' } },
  { component: 'Service Provider', role: { bn: 'Application Bootstrap', en: 'Application Bootstrap' } },
  { component: 'Service Container', role: { bn: 'Dependency Resolution', en: 'Dependency Resolution' } },
  { component: 'Middleware', role: { bn: 'Request / Response Filtering', en: 'Request / Response Filtering' } },
  { component: 'Router', role: { bn: 'URL and Method Matching', en: 'URL and Method Matching' } },
  { component: 'Controller', role: { bn: 'HTTP Request Handling', en: 'HTTP Request Handling' } },
  { component: 'Form Request', role: { bn: 'Input Validation / Authorization', en: 'Input Validation / Authorization' } },
  { component: 'Policy', role: { bn: 'Resource Authorization', en: 'Resource Authorization' } },
  { component: 'Service', role: { bn: 'Business Workflow', en: 'Business Workflow' } },
  { component: 'Action', role: { bn: 'Specific Use Case', en: 'Specific Use Case' } },
  { component: 'DTO', role: { bn: 'Structured Data Transfer', en: 'Structured Data Transfer' } },
  { component: 'Repository', role: { bn: 'Data Access Abstraction', en: 'Data Access Abstraction' } },
  { component: 'Model', role: { bn: 'Database Entity / ORM Interaction', en: 'Database Entity / ORM Interaction' } },
  { component: 'Database', role: { bn: 'Persistent Data', en: 'Persistent Data' } },
  { component: 'API Resource', role: { bn: 'Response Transformation', en: 'Response Transformation' } },
  { component: 'Job', role: { bn: 'Background Processing', en: 'Background Processing' } },
  { component: 'Event', role: { bn: 'Notify that something happened', en: 'Notify that something happened' } },
  { component: 'Listener', role: { bn: 'React to an Event', en: 'React to an Event' } },
  { component: 'Notification', role: { bn: 'Deliver User Notifications', en: 'Deliver User Notifications' } },
  { component: 'Test', role: { bn: 'Verify Application Behavior', en: 'Verify Application Behavior' } },
];

export const LARAVEL_ARCHITECTURAL_RULES = [
  { bn: 'Controller-এ অপ্রয়োজনীয় Business Logic লিখবে না।', en: 'Keep unnecessary business logic out of controllers.' },
  { bn: 'Form Request দিয়ে External Input Validate করবে।', en: 'Validate all external input using Form Requests.' },
  { bn: 'Policy দিয়ে Resource Authorization করবে।', en: 'Enforce resource authorization through Policies.' },
  { bn: 'Service বা Action-এ প্রয়োজন অনুযায়ী Business Workflow রাখবে।', en: 'Place business workflows inside Services or Actions.' },
  { bn: 'Model-এ Relationship এবং Data-related Behavior রাখবে।', en: 'Keep relationships and data behavior on Eloquent Models.' },
  { bn: 'API Resource দিয়ে Response Structure Control করবে।', en: 'Control JSON response shape using API Resources.' },
  { bn: 'Heavy কাজ Queue-তে পাঠাবে।', en: 'Offload heavy or slow tasks onto Queues.' },
  { bn: 'Multiple Related Database Operation-এ Transaction ব্যবহার করবে।', en: 'Wrap multi-step database writes inside transactions.' },
  { bn: 'Service Container এবং Dependency Injection ব্যবহার করবে।', en: 'Leverage the Service Container and Dependency Injection.' },
  { bn: 'Automated Test লিখবে।', en: 'Write automated Feature and Unit tests.' },
  { bn: 'Sensitive Configuration Secure রাখবে।', en: 'Keep sensitive configuration and secrets secure.' },
  { bn: 'অপ্রয়োজনীয় Architecture Layer তৈরি করবে না।', en: 'Avoid creating unnecessary architectural layers.' },
  { bn: 'API Versioning ব্যবহার করবে যখন API Compatibility গুরুত্বপূর্ণ হয়।', en: 'Version APIs when backward compatibility matters.' },
  { bn: 'Database Query এবং Application Performance Monitor করবে।', en: 'Monitor database queries and application performance.' },
  { bn: 'Error Logging এবং Exception Handling সঠিকভাবে Configure করবে।', en: 'Configure structured error logging and exception handling.' },
];

export const LARAVEL_CONCLUSION = {
  lead: {
    bn: 'Laravel শুধু একটি MVC Framework হিসেবে ব্যবহার করলেই এর সম্পূর্ণ ক্ষমতা পাওয়া যায় না। একটি Production-level Application তৈরি করতে হলে MVC-এর পাশাপাশি Layered Architecture, Dependency Injection, Service Container, Middleware Pipeline, Authorization, Service Layer, Database Transaction, API Resource, Queue, Event-Driven Design এবং Automated Testing সম্পর্কে বুঝতে হবে।',
    en: 'Using Laravel purely as raw MVC leaves much of its power unused. Production-grade Laravel apps combine MVC with Layered Architecture, Dependency Injection, Service Container, Middleware pipelines, Authorization, Services, DB Transactions, API Resources, Queues, Event-Driven design, and automated testing.',
  },
  highlight: {
    bn: 'প্রতিটি Component-এর একটি নির্দিষ্ট Responsibility থাকবে। একটি Component-এর কাজ অন্য Component-এর উপর অপ্রয়োজনীয়ভাবে চাপিয়ে দেওয়া যাবে না।',
    en: 'Every component should own one clear responsibility, without dumping unrelated work into neighbors.',
  },
  note: {
    bn: 'ভালো Architecture মানে বেশি Folder বা বেশি Class নয়। ভালো Architecture মানে:',
    en: 'Good architecture does not mean more folders or more classes. Good architecture means:',
  },
  qualities: [
    'Clear Responsibility',
    'Low Coupling',
    'High Cohesion',
    'Maintainability',
    'Testability',
    'Security',
    'Scalability',
  ],
  closing: {
    bn: 'এই বিষয়গুলো মাথায় রেখে Laravel Application Design করতে পারলে ছোট Project থেকে বড় Production-level Application পর্যন্ত Architecture তৈরি ও Maintain করা অনেক সহজ হবে।',
    en: 'With these qualities in mind, designing and maintaining Laravel applications from small projects to production systems becomes straightforward and reliable.',
  },
};

export const LARAVEL_PARTS_9_TO_17 = [
  {
    id: 'laravel-part-09',
    partNumber: 9,
    shortLabel: {
      bn: 'Part 9: REST API Flow Example',
      en: 'Part 9: REST API Flow Example',
    },
    title: {
      bn: 'Part 9: একটি REST API কীভাবে কাজ করে? (Product Create)',
      en: 'Part 9: End-to-End REST API Flow (Product Create)',
    },
    topics: [
      {
        id: 'laravel-t18',
        heading: { bn: '18. Example: Product Create API', en: '18. Example: Product Create API' },
        paragraphs: {
          bn: ['ধরো, Next.js Frontend থেকে Laravel Backend-এ Product Create Request পাঠানো হচ্ছে।'],
          en: ['Suppose a Next.js frontend sends a Product Create request to your Laravel API backend:'],
        },
        codeBlocks: [
          {
            language: 'http',
            title: { bn: 'Frontend Request Headers', en: 'Frontend Request Headers' },
            code: `POST /api/v1/products
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json
Accept: application/json`,
          },
          {
            language: 'json',
            title: { bn: 'Request Body', en: 'Request Body' },
            code: `{
    "name": "Mechanical Keyboard",
    "price": 4500,
    "stock": 20
}`,
          },
        ],
        diagram: {
          type: 'laravel-rest-flow',
          caption: {
            bn: 'Complete API Request Flow: Next.js/Mobile থেকে 201 Created JSON Response পর্যন্ত।',
            en: 'End-to-end API flow from frontend request through validation, policy, service, DB, and Resource.',
          },
        },
      },
      {
        id: 'laravel-t19',
        heading: { bn: '19. API Route', en: '19. API Route' },
        paragraphs: {
          bn: ['`/v1/products` হলো Endpoint, `POST` হলো HTTP Method, `auth:sanctum` Authentication Middleware এবং `ProductController@store` Request Handle করবে।'],
          en: ['`/v1/products` is the endpoint, `POST` is the method, `auth:sanctum` guards authentication, and `ProductController@store` handles execution.'],
        },
        codeBlocks: [
          {
            language: 'php',
            title: { bn: 'routes/api.php', en: 'routes/api.php' },
            code: `use App\\Http\\Controllers\\Api\\V1\\ProductController;
use Illuminate\\Support\\Facades\\Route;

Route::middleware('auth:sanctum')->group(function () {

    Route::post('/v1/products', [
        ProductController::class,
        'store'
    ]);

});`,
          },
        ],
      },
      {
        id: 'laravel-t20',
        heading: { bn: '20. Authentication Middleware', en: '20. Authentication Middleware' },
        paragraphs: {
          bn: ['API Request-এর সঙ্গে Token পাঠানো হলে (`Authorization: Bearer YOUR_TOKEN`) Sanctum Token Database-এ Store ও Verify করে। Authenticated না হলে Controller Execute হবে না।'],
          en: ['Sanctum verifies the `Authorization: Bearer` token stored in the database. Unauthenticated requests stop before reaching the controller.'],
        },
      },
      {
        id: 'laravel-t21',
        heading: { bn: '21. Form Request', en: '21. Form Request' },
        paragraphs: {
          bn: ['Request Data Validate করে, প্রয়োজন হলে Form Request-level Authorization করে এবং Validated Data দেয়। Validation Fail হলে API Client সাধারণত HTTP 422 পাবে।'],
          en: ['Validates incoming payloads, optionally authorizes the request, and returns HTTP 422 automatically on validation failure.'],
        },
        codeBlocks: [
          {
            language: 'php',
            title: { bn: 'app/Http/Requests/StoreProductRequest.php', en: 'app/Http/Requests/StoreProductRequest.php' },
            code: `namespace App\\Http\\Requests;

use Illuminate\\Foundation\\Http\\FormRequest;

class StoreProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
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
        id: 'laravel-t22',
        heading: { bn: '22. Policy', en: '22. Policy' },
        paragraphs: {
          bn: ['User Product Create করতে পারবে কি না Check করে। শুধু Authentication থাকলেই Permission পাওয়া যায় না।'],
          en: ['Checks whether the authenticated user is allowed to create a product. Authentication alone does not grant permission.'],
        },
        codeBlocks: [
          {
            language: 'php',
            title: { bn: 'app/Policies/ProductPolicy.php', en: 'app/Policies/ProductPolicy.php' },
            code: `class ProductPolicy
{
    public function create(User $user): bool
    {
        return $user->is_admin;
    }
}`,
          },
        ],
        note: {
          bn: '**Authentication** = তুমি কে? | **Authorization** = তুমি কী করতে পারবে?',
          en: '**Authentication** = Who are you? | **Authorization** = What are you allowed to do?',
        },
      },
      {
        id: 'laravel-t23',
        heading: { bn: '23. Controller', en: '23. Controller' },
        codeBlocks: [
          {
            language: 'php',
            title: { bn: 'app/Http/Controllers/Api/V1/ProductController.php', en: 'app/Http/Controllers/Api/V1/ProductController.php' },
            code: `namespace App\\Http\\Controllers\\Api\\V1;

use App\\Http\\Controllers\\Controller;
use App\\Http\\Requests\\StoreProductRequest;
use App\\Http\\Resources\\ProductResource;
use App\\Services\\ProductService;

class ProductController extends Controller
{
    public function __construct(
        private ProductService $productService
    ) {}

    public function store(StoreProductRequest $request)
    {
        $this->authorize('create', Product::class);

        $product = $this->productService->create(
            $request->validated()
        );

        return new ProductResource($product);
    }
}`,
          },
        ],
        bullets: {
          bn: [
            '1. Validated Request গ্রহণ করা।',
            '2. Authorization Check করা।',
            '3. Service Call করা।',
            '4. API Resource Return করা।',
          ],
          en: [
            '1. Receive validated request data.',
            '2. Check authorization policy.',
            '3. Delegate work to the Service.',
            '4. Return an API Resource.',
          ],
        },
      },
      {
        id: 'laravel-t24',
        heading: { bn: '24. Service Layer', en: '24. Service Layer' },
        codeBlocks: [
          {
            language: 'php',
            title: { bn: 'app/Services/ProductService.php', en: 'app/Services/ProductService.php' },
            code: `namespace App\\Services;

use App\\Models\\Product;

class ProductService
{
    public function create(array $data): Product
    {
        // Business Rule
        if ($data['price'] <= 0) {
            throw new InvalidArgumentException(
                'Product price must be greater than zero.'
            );
        }

        return Product::create($data);
    }
}`,
          },
        ],
        note: {
          bn: 'Production Code-এ একই Rule-এর জন্য Validation এবং Domain-level Rule কোথায় থাকবে তা স্পষ্টভাবে নির্ধারণ করতে হবে। একই Check অকারণে একাধিক জায়গায় Copy করা উচিত নয়।',
          en: 'In production, decide clearly whether a rule belongs to input validation or domain logic rather than duplicating identical checks everywhere.',
        },
      },
      {
        id: 'laravel-t25',
        heading: { bn: '25. Model', en: '25. Model' },
        codeBlocks: [
          {
            language: 'php',
            title: { bn: 'app/Models/Product.php', en: 'app/Models/Product.php' },
            code: `namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;

class Product extends Model
{
    protected $fillable = [
        'name',
        'price',
        'stock',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'stock' => 'integer',
    ];
}`,
          },
        ],
      },
      {
        id: 'laravel-t26',
        heading: { bn: '26. API Resource', en: '26. API Resource' },
        codeBlocks: [
          {
            language: 'php',
            title: { bn: 'app/Http/Resources/ProductResource.php', en: 'app/Http/Resources/ProductResource.php' },
            code: `namespace App\\Http\\Resources;

use Illuminate\\Http\\Request;
use Illuminate\\Http\\Resources\\Json\\JsonResource;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'price' => $this->price,
            'stock' => $this->stock,
            'created_at' => $this->created_at,
        ];
    }
}`,
          },
        ],
        bullets: {
          bn: [
            'Database Model-কে API Response Format-এ Transform করা।',
            'Sensitive Field Hide করা।',
            'Relationship Data Control করা।',
            'Consistent JSON Structure দেওয়া।',
          ],
          en: [
            'Transform models into clean API response formats.',
            'Hide sensitive database attributes.',
            'Control serialized relationships explicitly.',
            'Guarantee consistent JSON envelopes.',
          ],
        },
      },
      {
        id: 'laravel-t27',
        heading: { bn: '27. Final API Response', en: '27. Final API Response' },
        codeBlocks: [
          {
            language: 'json',
            title: { bn: 'JSON Response Body', en: 'JSON Response Body' },
            code: `{
    "data": {
        "id": 101,
        "name": "Mechanical Keyboard",
        "price": "4500.00",
        "stock": 20,
        "created_at": "2026-12-24T10:30:00.000000Z"
    }
}`,
          },
          {
            language: 'http',
            title: { bn: 'HTTP Status', en: 'HTTP Status' },
            code: `201 Created`,
          },
        ],
      },
    ],
  },
  {
    id: 'laravel-part-10',
    partNumber: 10,
    shortLabel: {
      bn: 'Part 10: HTTP Status Codes',
      en: 'Part 10: HTTP Status Codes',
    },
    title: {
      bn: 'Part 10: HTTP Status Codes',
      en: 'Part 10: Important HTTP Status Codes',
    },
    topics: [
      {
        id: 'laravel-t28',
        heading: { bn: '28. গুরুত্বপূর্ণ Status Codes', en: '28. Essential Status Codes' },
        table: {
          headers: {
            bn: ['Status', 'Meaning', 'কখন ব্যবহার হয়'],
            en: ['Status', 'Meaning', 'When to Use'],
          },
          rows: [
            { bn: ['200', 'OK', 'Successful GET / Update'], en: ['200', 'OK', 'Successful GET / Update'] },
            { bn: ['201', 'Created', 'Resource Created'], en: ['201', 'Created', 'Resource Created'] },
            { bn: ['202', 'Accepted', 'Async Processing Accepted'], en: ['202', 'Accepted', 'Async Processing Accepted'] },
            { bn: ['204', 'No Content', 'Successful Delete'], en: ['204', 'No Content', 'Successful Delete'] },
            { bn: ['400', 'Bad Request', 'Malformed Request'], en: ['400', 'Bad Request', 'Malformed Request'] },
            { bn: ['401', 'Unauthorized', 'Authentication Missing / Invalid'], en: ['401', 'Unauthorized', 'Authentication Missing / Invalid'] },
            { bn: ['403', 'Forbidden', 'Permission নেই'], en: ['403', 'Forbidden', 'Permission denied'] },
            { bn: ['404', 'Not Found', 'Resource নেই'], en: ['404', 'Not Found', 'Resource not found'] },
            { bn: ['409', 'Conflict', 'State Conflict'], en: ['409', 'Conflict', 'State Conflict'] },
            { bn: ['422', 'Unprocessable Content', 'Validation Failed'], en: ['422', 'Unprocessable Content', 'Validation Failed'] },
            { bn: ['429', 'Too Many Requests', 'Rate Limit Exceeded'], en: ['429', 'Too Many Requests', 'Rate Limit Exceeded'] },
            { bn: ['500', 'Internal Server Error', 'Unexpected Server Error'], en: ['500', 'Internal Server Error', 'Unexpected Server Error'] },
            { bn: ['503', 'Service Unavailable', 'Temporary Service Failure'], en: ['503', 'Service Unavailable', 'Temporary Service Failure'] },
          ],
        },
      },
    ],
  },
  {
    id: 'laravel-part-11',
    partNumber: 11,
    shortLabel: {
      bn: 'Part 11: Database Architecture',
      en: 'Part 11: Database Architecture',
    },
    title: {
      bn: 'Part 11: Database Architecture',
      en: 'Part 11: Database Architecture',
    },
    topics: [
      {
        id: 'laravel-t29',
        heading: {
          bn: '29. Laravel কীভাবে Database-এর সঙ্গে যোগাযোগ করে?',
          en: '29. How Laravel Interacts with the Database',
        },
        paragraphs: {
          bn: ['Laravel Eloquent ORM এবং Query Builder ব্যবহার করে Database-এর সঙ্গে যোগাযোগ করে।'],
          en: ['Laravel communicates with relational databases via Eloquent ORM and the Query Builder.'],
        },
        codeBlocks: [
          {
            language: 'php',
            title: { bn: 'Eloquent Query', en: 'Eloquent Query' },
            code: `$products = Product::where('stock', '>', 0)->get();`,
          },
        ],
        diagram: {
          type: 'laravel-db-flow',
          caption: {
            bn: 'Database Operation Flow: Controller -> Service -> Model/Query Builder -> Database Connection -> MySQL/PostgreSQL।',
            en: 'Database operation path from controller down to MySQL or PostgreSQL.',
          },
        },
        subtopics: [
          {
            title: { bn: 'Relationships (One-to-One, One-to-Many, Many-to-Many)', en: 'Eloquent Relationships' },
            codeBlocks: [
              {
                language: 'php',
                title: { bn: 'One-to-One', en: 'One-to-One' },
                code: `public function profile()
{
    return $this->hasOne(Profile::class);
}`,
              },
              {
                language: 'php',
                title: { bn: 'One-to-Many', en: 'One-to-Many' },
                code: `public function orders()
{
    return $this->hasMany(Order::class);
}`,
              },
              {
                language: 'php',
                title: { bn: 'Many-to-Many', en: 'Many-to-Many' },
                code: `public function roles()
{
    return $this->belongsToMany(Role::class);
}`,
              },
            ],
          },
          {
            title: { bn: 'Database Transaction', en: 'Database Transaction' },
            paragraphs: {
              bn: ['একাধিক Database Operation একসঙ্গে সফল হওয়া প্রয়োজন হলে Transaction ব্যবহার করা উচিত। কোনো Operation Fail হলে Transaction Rollback হবে, ফলে Partial Data Save হওয়ার ঝুঁকি কমে।'],
              en: ['Wrap related writes in a transaction so any failure rolls back cleanly, preventing partial or corrupted records.'],
            },
            codeBlocks: [
              {
                language: 'php',
                title: { bn: 'Atomic Transaction Example', en: 'Atomic Transaction Example' },
                code: `use Illuminate\\Support\\Facades\\DB;

DB::transaction(function () use ($data) {

    $order = Order::create($data);

    OrderItem::create([
        'order_id' => $order->id,
        'product_id' => $data['product_id'],
        'quantity' => $data['quantity'],
    ]);

});`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'laravel-part-12',
    partNumber: 12,
    kind: 'security-checklist',
    shortLabel: {
      bn: 'Part 12: Security Checklist',
      en: 'Part 12: Security Checklist',
    },
    title: {
      bn: 'Part 12: Production-Level Security',
      en: 'Part 12: Production-Level Security Checklist',
    },
  },
  {
    id: 'laravel-part-13',
    partNumber: 13,
    shortLabel: {
      bn: 'Part 13: Performance',
      en: 'Part 13: Performance',
    },
    title: {
      bn: 'Part 13: Production Performance',
      en: 'Part 13: Production Performance Optimization',
    },
    topics: [
      {
        id: 'laravel-t31',
        heading: { bn: '31. Performance Optimization', en: '31. Performance Optimization' },
        subtopics: [
          {
            title: { bn: '31.1 Eager Loading', en: '31.1 Eager Loading' },
            paragraphs: { bn: ['N+1 Query Problem কমাতে:'] },
            codeBlocks: [
              {
                language: 'php',
                title: { bn: 'Prevent N+1 Queries', en: 'Prevent N+1 Queries' },
                code: `$orders = Order::with('user', 'items')->get();`,
              },
            ],
          },
          {
            title: { bn: '31.2 Pagination', en: '31.2 Pagination' },
            paragraphs: { bn: ['বড় Dataset একবারে Load না করে Pagination ব্যবহার করা।'] },
            codeBlocks: [
              {
                language: 'php',
                title: { bn: 'Paginate Results', en: 'Paginate Results' },
                code: `$products = Product::paginate(20);`,
              },
            ],
          },
          {
            title: { bn: '31.3 Database Index', en: '31.3 Database Index' },
            paragraphs: {
              bn: ['যেসব Column-এ Frequently Search বা Filter করা হয়, সেখানে উপযুক্ত Index ব্যবহার করা।'],
              en: ['Add database indexes on columns frequently used in WHERE, JOIN, or ORDER BY clauses.'],
            },
          },
          {
            title: { bn: '31.4 Cache', en: '31.4 Cache' },
            paragraphs: { bn: ['Frequently Accessed Data Cache করা।'] },
            codeBlocks: [
              {
                language: 'php',
                title: { bn: 'Cache::remember()', en: 'Cache::remember()' },
                code: `$products = Cache::remember(
    'products',
    300,
    fn () => Product::all()
);`,
              },
            ],
          },
          {
            title: { bn: '31.5 Queue', en: '31.5 Queue' },
            paragraphs: {
              bn: ['Heavy কাজ Background Job-এ পাঠানো।'],
              en: ['Move heavy processing into background queue jobs.'],
            },
          },
          {
            title: { bn: '31.6 Database Query Optimization', en: '31.6 Database Query Optimization' },
            bullets: {
              bn: [
                'অপ্রয়োজনীয় Column Select না করা।',
                'N+1 Query এড়ানো।',
                'Query Plan পরীক্ষা করা।',
                'উপযুক্ত Index তৈরি করা।',
                'Pagination এবং Filtering ব্যবহার করা।',
              ],
              en: [
                'Select only the columns you actually need.',
                'Eliminate N+1 queries with eager loading.',
                'Inspect slow query plans with EXPLAIN.',
                'Create targeted composite and lookup indexes.',
                'Enforce pagination and filtering.',
              ],
            },
          },
          {
            title: { bn: '31.7 Laravel Optimization', en: '31.7 Laravel Optimization' },
            paragraphs: {
              bn: ['Production Deployment-এ নিচের command চালিয়ে Cache ও Configuration Optimize করতে হবে:'],
              en: ['Cache routes, config, events, and views during production deployments:'],
            },
            codeBlocks: [
              {
                language: 'bash',
                title: { bn: 'Optimize for Production', en: 'Optimize for Production' },
                code: `php artisan optimize`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'laravel-part-14',
    partNumber: 14,
    shortLabel: {
      bn: 'Part 14: Testing Architecture',
      en: 'Part 14: Testing Architecture',
    },
    title: {
      bn: 'Part 14: Testing Architecture',
      en: 'Part 14: Testing Architecture',
    },
    topics: [
      {
        id: 'laravel-t32',
        heading: { bn: '32. Testing কেন প্রয়োজন?', en: '32. Why Automated Testing Matters' },
        paragraphs: {
          bn: ['Production Application-এ শুধু Code লিখলেই যথেষ্ট নয়; Code সঠিকভাবে কাজ করছে কি না সেটি স্বয়ংক্রিয়ভাবে Test করতে হয়।'],
          en: ['Writing code is not enough for production systems; automated tests prove your flows keep working as the codebase evolves.'],
        },
        subtopics: [
          {
            title: { bn: 'Unit Test', en: 'Unit Test' },
            paragraphs: { bn: ['একটি নির্দিষ্ট Class বা Function আলাদাভাবে Test করে।'] },
            codeBlocks: [
              {
                language: 'php',
                title: { bn: 'Unit Test Example', en: 'Unit Test Example' },
                code: `public function test_product_price_must_be_positive()
{
    $service = new ProductService();

    // Test business rule
}`,
              },
            ],
          },
          {
            title: { bn: 'Feature Test', en: 'Feature Test' },
            paragraphs: { bn: ['একটি সম্পূর্ণ HTTP Request Flow Test করে।'] },
            codeBlocks: [
              {
                language: 'php',
                title: { bn: 'Feature Test Example', en: 'Feature Test Example' },
                code: `public function test_authenticated_user_can_create_product()
{
    $user = User::factory()->create([
        'is_admin' => true,
    ]);

    $response = $this->actingAs($user)
        ->postJson('/api/v1/products', [
            'name' => 'Keyboard',
            'price' => 4500,
            'stock' => 10,
        ]);

    $response->assertCreated();
}`,
              },
            ],
          },
          {
            title: { bn: 'Integration Test', en: 'Integration Test' },
            paragraphs: {
              bn: ['একাধিক Component একসঙ্গে সঠিকভাবে কাজ করছে কি না পরীক্ষা করে:'],
              en: ['Verifies multiple components collaborating together:'],
            },
            bullets: {
              bn: ['Service + Database', 'Payment Integration', 'Repository + Database'],
              en: ['Service + Database', 'Payment Integration', 'Repository + Database'],
            },
          },
        ],
      },
    ],
  },
  {
    id: 'laravel-part-15',
    partNumber: 15,
    shortLabel: {
      bn: 'Part 15: Deployment Architecture',
      en: 'Part 15: Deployment Architecture',
    },
    title: {
      bn: 'Part 15: Production Deployment Architecture',
      en: 'Part 15: Production Deployment Architecture',
    },
    topics: [
      {
        id: 'laravel-t33',
        heading: {
          bn: '33. Laravel Application Production-এ কীভাবে চলে?',
          en: '33. How Laravel Runs in Production',
        },
        diagram: {
          type: 'laravel-deployment',
          caption: {
            bn: 'Production Deployment Stack: DNS -> CDN/WAF -> Nginx -> PHP-FPM -> Laravel App -> DB, Redis, Queue & Storage।',
            en: 'Standard production topology connecting Nginx, PHP-FPM, Laravel, Database, Redis, Queue Workers, and Storage.',
          },
        },
        subtopics: [
          {
            title: { bn: 'Nginx', en: 'Nginx' },
            paragraphs: {
              bn: ['Incoming HTTP Request গ্রহণ করে এবং PHP-FPM-এর মাধ্যমে Laravel Application Execute করায়।'],
              en: ['Receives incoming HTTP requests and forwards PHP execution to PHP-FPM.'],
            },
          },
          {
            title: { bn: 'PHP-FPM', en: 'PHP-FPM' },
            paragraphs: {
              bn: ['PHP Application Process করে।'],
              en: ['Processes PHP worker pools efficiently for concurrent requests.'],
            },
          },
          {
            title: { bn: 'Database', en: 'Database' },
            paragraphs: {
              bn: ['Persistent Data Store করে (MySQL / PostgreSQL)।'],
              en: ['Stores persistent relational data (MySQL / PostgreSQL).'],
            },
          },
          {
            title: { bn: 'Redis', en: 'Redis' },
            paragraphs: {
              bn: ['Cache, Session এবং Queue Backend হিসেবে ব্যবহার করা যেতে পারে।'],
              en: ['Acts as a high-speed cache, session store, and queue backend.'],
            },
          },
          {
            title: { bn: 'Queue Worker', en: 'Queue Worker' },
            paragraphs: {
              bn: ['Background Jobs Execute করে।'],
              en: ['Runs queued background jobs continuously via Supervisor or a process manager.'],
            },
          },
          {
            title: { bn: 'File Storage', en: 'File Storage' },
            paragraphs: {
              bn: ['User Upload এবং Generated Files Store করে।'],
              en: ['Persists user uploads and generated artifacts (local disk or S3-compatible object storage).'],
            },
          },
          {
            title: { bn: 'Scheduler', en: 'Scheduler' },
            paragraphs: {
              bn: ['Scheduled Task Execute করে।'],
              en: ['Triggers recurring cron tasks managed cleanly inside Laravel.'],
            },
          },
        ],
        note: {
          bn: 'Production-এ Queue Worker, Scheduler, PHP-FPM, Database এবং Cache Service-এর Availability ও Monitoring নিশ্চিত করতে হয়।',
          en: 'In production, monitor uptime and health across Queue Workers, Scheduler, PHP-FPM, Database, and Cache services.',
        },
      },
    ],
  },
  {
    id: 'laravel-part-16',
    partNumber: 16,
    kind: 'command-reference',
    shortLabel: {
      bn: 'Part 16: Command Reference',
      en: 'Part 16: Command Reference',
    },
    title: {
      bn: 'Part 16: PHP, Composer & Laravel Command Reference',
      en: 'Part 16: PHP, Composer & Laravel Command Reference',
    },
  },
  {
    id: 'laravel-part-17',
    partNumber: 17,
    kind: 'summary-flow',
    shortLabel: {
      bn: 'Part 17: Request Summary',
      en: 'Part 17: Request Summary',
    },
    title: {
      bn: 'Part 17: Complete Architecture Summary',
      en: 'Part 17: Complete Architecture Summary',
    },
    summarySteps: [
      'CLIENT',
      'WEB SERVER',
      'public/index.php',
      'bootstrap/app.php',
      'APPLICATION BOOTSTRAP',
      'MIDDLEWARE PIPELINE',
      'ROUTER',
      'ROUTE MIDDLEWARE',
      'FORM REQUEST',
      'CONTROLLER',
      'POLICY / GATE',
      'SERVICE / ACTION',
      'REPOSITORY (OPTIONAL)',
      'ELOQUENT MODEL',
      'DATABASE',
      'QUERY RESULT',
      'SERVICE',
      'CONTROLLER',
      'API RESOURCE / VIEW / JSON',
      'HTTP RESPONSE',
      'OUTBOUND MIDDLEWARE',
      'CLIENT',
    ],
  },
  {
    id: 'laravel-part-18',
    partNumber: 18,
    kind: 'summary-rules',
    shortLabel: {
      bn: 'Part 18: Rules & Conclusion',
      en: 'Part 18: Rules & Conclusion',
    },
    title: {
      bn: 'Part 18: Important Concepts, Rules & Final Conclusion',
      en: 'Part 18: Important Concepts, Rules & Final Conclusion',
    },
  },
];
