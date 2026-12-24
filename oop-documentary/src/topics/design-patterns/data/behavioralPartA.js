export const BEHAVIORAL_PATTERNS_A = [
  {
    slug: 'chain-of-responsibility',
    number: 13,
    category: 'behavioral',
    name: { bn: 'Chain of Responsibility', en: 'Chain of Responsibility' },
    shortSummary: {
      bn: 'Request-কে একটি handler চেইনের মধ্য দিয়ে পাঠায়; প্রতিটি handler নিজে প্রক্রিয়া করে অথবা পরের handler-এ পাস করে।',
      en: 'Passes requests along a chain of handlers where each decides to process the request or forward it.',
    },
    whatIsIt: {
      bn: 'Chain of Responsibility প্রতিটি validation বা check-কে আলাদা handler object-এ রূপান্তর করে একটি শৃঙ্খলে (chain) যুক্ত করে। কোনো ধাপ ব্যর্থ হলে চেইন থেমে যায়, নয়তো পরের handler-এ যায়।',
      en: 'This pattern turns sequential checks into standalone handler objects linked into a chain. Each handler either processes the request and stops the chain, or forwards it to the next handler.',
    },
    problem: {
      bn: 'একটি online ordering system-এ order তৈরির আগে authentication, authorization, validation, caching ও rate limiting—একে একে check যোগ হতে থাকে। সব একই function-এ রাখলে কোড লম্বা ও এলোমেলো হয়ে যায়।',
      en: 'Online ordering systems gradually pile on authentication, permission checks, validation, caching, and rate limiting. Keeping every check in one giant function makes reuse and maintenance painful.',
    },
    whyNeeded: {
      bn: 'প্রতিটি check আলাদা handler-এ থাকলে যেকোনো order-এ চেইন সাজানো যায় এবং একটি check অন্য workflow-তেও reuse করা যায়।',
      en: 'Splitting checks into standalone handlers lets you compose, reorder, and reuse validation pipelines without touching existing handlers.',
    },
    howItWorks: {
      bn: [
        'Handler interface তৈরি করো যাতে `setNext(h)` এবং `handle(req)` থাকবে।',
        'BaseHandler class-এ next handler-এর reference রাখো ও default forwarding দাও।',
        'প্রতিটি check-এর জন্য ConcreteHandler বানাও।',
        'Client প্রয়োজন অনুযায়ী handler-গুলো একটার পর একটা জুড়ে দিয়ে প্রথম handler-এ request পাঠাবে।',
      ],
      en: [
        'Declare a Handler interface with a `handle(request)` method (and link helper `setNext`).',
        'Create a BaseHandler storing the next handler reference and providing default forwarding.',
        'Implement concrete handlers for each check or processing step.',
        'Assemble the chain in client code and pass requests to the head handler.',
      ],
    },
    realLifeAnalogy: {
      bn: 'কাস্টমার সাপোর্টে ফোন করলে প্রথমে স্বয়ংক্রিয় মেনু, তারপর জুনিয়র এজেন্ট, সমস্যা সমাধান না হলে সিনিয়র ইঞ্জিনিয়ার—যে ধাপে সমাধান হয় সেখানেই কাজ শেষ।',
      en: 'Calling technical support routes your issue from automated checks to a junior agent and finally an engineer—each tier handles it or forwards it onward.',
    },
    useCases: {
      bn: [
        'HTTP middleware pipeline (auth → role check → validation → controller)।',
        'Runtime-এ যেকোনো order-এ একাধিক handler চালানো দরকার হলে।',
      ],
      en: [
        'Middleware pipelines processing authentication, authorization, rate limits, and logging.',
        'When handlers must execute in a specific, runtime-configurable order.',
      ],
    },
    uml: {
      viewBox: '0 0 720 250',
      caption: {
        bn: 'প্রতিটি Handler তার পরের Handler-এর reference ধরে রাখে।',
        en: 'Each handler holds a reference to the next handler in the chain.',
      },
      nodes: [
        { id: 'h', x: 24, y: 24, w: 205, h: 90, stereotype: '<<interface>>', title: 'Handler', fields: [], methods: ['+ setNext(h)', '+ handle(req)'] },
        { id: 'bh', x: 295, y: 24, w: 210, h: 90, title: 'BaseHandler', fields: ['- next: Handler'], methods: ['+ setNext(h)', '+ handle(req)'] },
        { id: 'auth', x: 185, y: 164, w: 170, h: 72, title: 'AuthHandler', fields: [], methods: ['+ handle(req)'] },
        { id: 'role', x: 395, y: 164, w: 170, h: 72, title: 'RoleHandler', fields: [], methods: ['+ handle(req)'] },
      ],
      edges: [
        { from: 'bh', to: 'h', type: 'implements' },
        { from: 'bh', to: 'h', type: 'has', label: 'next' },
        { from: 'auth', to: 'bh', type: 'extends' },
        { from: 'role', to: 'bh', type: 'extends' },
      ],
    },
    flow: {
      title: { bn: 'Middleware Request Chain ফ্লো', en: 'Middleware Request Chain Flow' },
      steps: [
        { actor: { bn: 'Request', en: 'Request' }, action: { bn: 'চেইনে ঢোকে', en: 'Enters chain' }, detail: { bn: 'প্রথম handler-এ', en: 'Starts at head' } },
        { actor: { bn: 'Auth', en: 'Auth' }, action: { bn: 'Token যাচাই', en: 'Checks token' }, detail: { bn: 'Fail হলে থামে', en: 'Stops if invalid' } },
        { actor: { bn: 'Role', en: 'Role' }, action: { bn: 'Permission দেখে', en: 'Checks role' }, detail: { bn: 'Ok হলে forward', en: 'Passes if allowed' } },
        { actor: { bn: 'Order', en: 'Order' }, action: { bn: 'কাজ সম্পন্ন', en: 'Executes action' }, detail: { bn: 'চেইন শেষ', en: 'Chain complete' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'এক বিশাল check function-এর বদলে আলাদা ও reorderable handler চেইন।',
        en: 'Splits a monolithic validation block into composable, reorderable handlers.',
      },
      beforeTitle: { bn: 'Before (Monolithic Checks)', en: 'Before (Monolithic Checks)' },
      beforeCode: `function createOrder(req) {
  if (!req.user) return 'Unauthorized';
  if (req.role !== 'admin') return 'Forbidden';
  if (!req.items.length) return 'Empty cart';
  return 'Order created';
}`,
      afterTitle: { bn: 'After (Chain)', en: 'After (Chain)' },
      afterCode: `auth.setNext(roleCheck).setNext(createOrder);
const result = auth.handle(req);`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: 'Fluent `setNext()` দিয়ে যেকোনো middleware chain সাজিয়ে চালানো যায়।',
          en: '`setNext()` links handlers so each returns early on failure or delegates to the next link.',
        },
        code: `class Handler {
  setNext(next) { this.next = next; return next; }
  handle(req) { return this.next ? this.next.handle(req) : 'Order created'; }
}
class AuthHandler extends Handler {
  handle(req) {
    if (!req.loggedIn) return '401 Unauthorized';
    return super.handle(req);
  }
}
class RoleHandler extends Handler {
  handle(req) {
    if (req.role !== 'admin') return '403 Forbidden';
    return super.handle(req);
  }
}
const auth = new AuthHandler();
auth.setNext(new RoleHandler());
console.log(auth.handle({ loggedIn: true, role: 'admin' }));`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `abstract class Middleware` দিয়ে Express/Laravel-এর মতো request chain বানানো যায়।',
          en: 'PHP implements linked request checks using an abstract `Middleware` base class.',
        },
        code: `<?php
abstract class Middleware {
    private ?Middleware $next = null;
    public function linkWith(Middleware $next): Middleware {
        $this->next = $next;
        return $next;
    }
    public function check(array $req): string {
        return $this->next ? $this->next->check($req) : 'Order created';
    }
}
class AuthMiddleware extends Middleware {
    public function check(array $req): string {
        if (empty($req['loggedIn'])) return '401 Unauthorized';
        return parent::check($req);
    }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে linked-list struct (`next` pointer + function pointer) দিয়ে চেইন বানানো হয়।',
          en: 'C models the chain as a linked list of handler structs carrying a function pointer.',
        },
        code: `#include <stdio.h>
typedef struct Handler {
    int (*check)(int logged_in);
    struct Handler *next;
} Handler;

int run_chain(Handler *h, int logged_in) {
    while (h) {
        if (!h->check(logged_in)) return 0;
        h = h->next;
    }
    return 1;
}`,
      },
    },
    pros: {
      bn: [
        'Request handling-এর ক্রম (order) নিয়ন্ত্রণ করা যায়।',
        'SRP: কাজ শুরু করা আর কাজ করা আলাদা থাকে।',
        'OCP: পুরোনো code না ভেঙে নতুন handler যোগ করা যায়।',
      ],
      en: [
        'Lets you control and reorder handler execution easily.',
        'Single Responsibility Principle: separates senders from processing steps.',
        'Open/Closed Principle: add new handlers without breaking existing ones.',
      ],
    },
    cons: {
      bn: ['চেইনের কোনো handler request গ্রহণ না করলে কিছু request unhandled থেকে যেতে পারে।'],
      en: ['Some requests may end up unhandled if no link processes them.'],
    },
    whenToUse: {
      bn: 'যখন একাধিক check বা handler-কে নির্দিষ্ট বা পরিবর্তনশীল ক্রমে চালাতে হয়।',
      en: 'Use it when processing requests through sequential, configurable middleware steps.',
    },
    commonMistakes: {
      bn: ['চেইনের শেষে fallback বা unhandled case না রাখা।'],
      en: ['Forgetting to handle requests that reach the end of the chain without matching.'],
    },
    keyTakeaway: {
      bn: 'দীর্ঘ if/else validation-কে চেইনে জুড়ে দাও—প্রতিটি ধাপ ছোট, স্বাধীন ও পুনর্ব্যবহারযোগ্য।',
      en: 'Turn long validation sequences into small, independent links in a handler chain.',
    },
    relatedSlugs: ['command', 'decorator', 'composite', 'observer'],
  },

  {
    slug: 'command',
    number: 14,
    category: 'behavioral',
    name: { bn: 'Command', en: 'Command' },
    shortSummary: {
      bn: 'একটি request বা action-কে স্বতন্ত্র object-এ রূপান্তর করে যাতে queue, log, বা undo/redo করা যায়।',
      en: 'Turns a request into a standalone object so it can be parameterized, queued, logged, or undone.',
    },
    whatIsIt: {
      bn: 'Command Pattern-এ একটি action-এর সব তথ্য (receiver, method, arguments) একটি object-এর ভেতর (`execute()` method সহ) রাখা হয়। ফলে button বা shortcut জানে না আসল কাজ কীভাবে হবে—সে শুধু `command.execute()` কল করে।',
      en: 'Command wraps a request and all its arguments inside a standalone object exposing `execute()`. Invokers like UI buttons trigger the command without knowing how the receiver performs the work.',
    },
    problem: {
      bn: 'একটি text editor-এ Save বাটন, keyboard shortcut ও menu item—সব একই কাজ করে। সরাসরি প্রতিটিতে business logic copy করলে duplicate তৈরি হয় এবং Undo/Redo বা task queue বানানো কঠিন হয়।',
      en: 'When toolbar buttons, menus, and keyboard shortcuts all trigger actions directly, logic gets duplicated and supporting undo/redo or queued execution becomes brittle.',
    },
    whyNeeded: {
      bn: 'Request নিজেই একটি object হলে সেটিকে history stack-এ রাখা, undo করা বা পরে queue থেকে চালানো সম্ভব হয়।',
      en: 'Reifying requests as objects unlocks undo stacks, macro composition, scheduling, and clean decoupling between UI and business logic.',
    },
    howItWorks: {
      bn: [
        'Command interface তৈরি করো যাতে `execute()` থাকবে (undo লাগলে `undo()`)।',
        'প্রতিটি action-এর জন্য ConcreteCommand class বানাও যা receiver-এর reference রাখে।',
        'Invoker (যেমন Button) একটি command reference রাখবে এবং click হলে `execute()` চালাবে।',
        'Client command তৈরি করে receiver ও invoker যুক্ত করবে।',
      ],
      en: [
        'Declare a Command interface with a single `execute()` method (and optional `undo()`).',
        'Implement concrete commands storing receiver references and arguments.',
        'Keep a command reference in invokers (e.g., buttons) and call `execute()` on triggers.',
        'Wire receivers, commands, and invokers together in client code.',
      ],
    },
    realLifeAnalogy: {
      bn: 'রেস্টুরেন্টে তুমি ওয়েটারকে অর্ডার দাও; ওয়েটার সেটি কাগজের স্লিপে (Command object) লিখে কিচেনের দেয়ালে আটকে দেয়। বাবুর্চি (Receiver) সময়মতো স্লিপ পড়ে রান্না করে।',
      en: 'At a restaurant, the waiter writes your order on a paper slip (the Command) and posts it on the kitchen rail. The chef (Receiver) reads the slip and cooks without talking directly to you.',
    },
    useCases: {
      bn: [
        'Undo/Redo history (editor, canvas app)।',
        'Queue, delay বা schedule করে কাজ চালানো (background jobs)।',
        'UI button ও keyboard shortcut-এ একই action reuse করা।',
      ],
      en: [
        'Implementing undo/redo histories and transactional rollbacks.',
        'Queueing, scheduling, or logging operations for deferred execution.',
        'Sharing one action across buttons, menus, and keyboard shortcuts.',
      ],
    },
    uml: {
      viewBox: '0 0 720 260',
      caption: {
        bn: 'Invoker শুধু Command interface কল করে; ConcreteCommand কাজটা Receiver-কে পাঠায়।',
        en: 'Invoker triggers the Command interface; ConcreteCommand delegates to the Receiver.',
      },
      nodes: [
        { id: 'inv', x: 20, y: 34, w: 165, h: 80, title: 'Button (Invoker)', fields: ['- cmd: Command'], methods: ['+ click()'] },
        { id: 'cmd', x: 255, y: 24, w: 185, h: 84, stereotype: '<<interface>>', title: 'Command', fields: [], methods: ['+ execute()', '+ undo()'] },
        { id: 'cc', x: 255, y: 164, w: 200, h: 82, title: 'CopyCommand', fields: ['- editor'], methods: ['+ execute()'] },
        { id: 'rec', x: 525, y: 164, w: 170, h: 82, title: 'Editor (Receiver)', fields: ['text'], methods: ['+ copy()'] },
      ],
      edges: [
        { from: 'inv', to: 'cmd', type: 'has', label: 'triggers' },
        { from: 'cc', to: 'cmd', type: 'implements' },
        { from: 'cc', to: 'rec', type: 'has', label: 'calls' },
      ],
    },
    flow: {
      title: { bn: 'Command Execute ও Undo ফ্লো', en: 'Command Execute & Undo Flow' },
      steps: [
        { actor: { bn: 'Shortcut / UI', en: 'Shortcut / UI' }, action: { bn: 'execute()', en: 'execute()' }, detail: { bn: 'Invoker জানে না detail', en: 'Decoupled trigger' } },
        { actor: { bn: 'Command', en: 'Command' }, action: { bn: 'State সেভ করে', en: 'Saves backup' }, detail: { bn: 'Undo-র জন্য', en: 'Supports undo' } },
        { actor: { bn: 'Receiver', en: 'Receiver' }, action: { bn: 'কাজ সম্পন্ন করে', en: 'Mutates text' }, detail: { bn: 'Editor-এ পরিবর্তন', en: 'Performs action' } },
        { actor: { bn: 'History', en: 'History' }, action: { bn: 'Stack-এ রাখে', en: 'Pushes history' }, detail: { bn: 'Ctrl+Z-এ undo()', en: 'Ready for undo' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'UI button-এ hardcoded call না রেখে reusable Command object পাঠানো।',
        en: 'Decouples triggers from concrete actions by wrapping calls in Command objects.',
      },
      beforeTitle: { bn: 'Before (Tightly Coupled UI)', en: 'Before (Tightly Coupled UI)' },
      beforeCode: `saveButton.onClick = () => {
  // Hard to reuse with Ctrl+S or undo
  editor.append('Hello');
};`,
      afterTitle: { bn: 'After (Command Object)', en: 'After (Command Object)' },
      afterCode: `const cmd = new AppendCommand(editor, 'Hello');
cmd.execute();
history.push(cmd); // later: history.pop().undo()`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: '`execute()` ও `undo()` সহ সাধারণ editor command history উদাহরণ।',
          en: 'A minimal editor command implementing both `execute()` and `undo()`.',
        },
        code: `class Editor {
  constructor() { this.text = ''; }
}
class AppendCommand {
  constructor(editor, addition) {
    this.editor = editor;
    this.addition = addition;
    this.backup = '';
  }
  execute() {
    this.backup = this.editor.text;
    this.editor.text += this.addition;
  }
  undo() { this.editor.text = this.backup; }
}
const ed = new Editor();
const cmd = new AppendCommand(ed, 'Hello OOP');
cmd.execute();
console.log(ed.text); // Hello OOP
cmd.undo();
console.log(ed.text); // ""`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `interface Command` দিয়ে queue বা history-তে যেকোনো command রাখা যায়।',
          en: 'PHP enforces `execute()` and `undo()` via the `Command` interface.',
        },
        code: `<?php
interface Command {
    public function execute(): void;
    public function undo(): void;
}
class AppendCommand implements Command {
    private string $backup = '';
    public function __construct(private object $editor, private string $text) {}
    public function execute(): void {
        $this->backup = $this->editor->text;
        $this->editor->text .= $this->text;
    }
    public function undo(): void { $this->editor->text = $this->backup; }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে function pointer + arguments সহ struct তৈরি করে command queue বা stack-এ রাখা হয়।',
          en: 'C packs an `execute` function pointer together with payload data in a command struct.',
        },
        code: `#include <stdio.h>
typedef struct Command {
    int delta;
    void (*execute)(int *target, int delta);
} Command;

void add_val(int *target, int d) { *target += d; }
int main(void) {
    int score = 10;
    Command c = { 5, add_val };
    c.execute(&score, c.delta);
    printf("Score: %d\\n", score); // 15
}`,
      },
    },
    pros: {
      bn: [
        'SRP: যে কাজ ডাকে এবং যে কাজ করে তাদের আলাদা রাখা যায়।',
        'OCP: পুরোনো code না ভেঙে নতুন command যোগ করা যায়।',
        'Undo/Redo এবং deferred execution/queue সহজে তৈরি করা যায়।',
      ],
      en: [
        'Single Responsibility Principle: decouples invokers from receivers.',
        'Open/Closed Principle: add new commands without altering existing callers.',
        'Enables undo/redo and queued or deferred execution.',
      ],
    },
    cons: {
      bn: ['Sender ও receiver-এর মাঝে অতিরিক্ত layer আসায় code কিছুটা বড় হয়।'],
      en: ['Adds extra command classes between senders and receivers.'],
    },
    whenToUse: {
      bn: 'যখন action-কে parameter হিসেবে পাঠাতে, queue করতে বা undo/redo support দিতে হবে।',
      en: 'Use it when operations must be queued, logged, parameterized, or reversible.',
    },
    commonMistakes: {
      bn: ['অত্যন্ত সাধারণ একটি button handler-এর জন্য অকারণে Command class তৈরি করা।'],
      en: ['Wrapping trivial one-line callbacks in Command classes without needing queuing or undo.'],
    },
    keyTakeaway: {
      bn: 'Action-কে object বানাও—তাহলে সেটিকে queue, log এবং undo সবই করা যাবে।',
      en: 'Turn an action into an object whenever you need to queue, log, or undo it.',
    },
    relatedSlugs: ['chain-of-responsibility', 'memento', 'prototype', 'composite'],
  },

  {
    slug: 'iterator',
    number: 15,
    category: 'behavioral',
    name: { bn: 'Iterator', en: 'Iterator' },
    shortSummary: {
      bn: 'Collection-এর ভেতরের structure (list, stack, tree) না জানিয়েই তার সব উপাদান একে একে ঘুরে দেখায়।',
      en: 'Lets you traverse elements of a collection without exposing its underlying data structure.',
    },
    whatIsIt: {
      bn: 'Iterator Pattern traversal (ঘুরে দেখার) logic-কে collection থেকে বের করে আলাদা Iterator object-এ রাখে। ফলে একই collection-এর ওপর একসাথে একাধিক স্বাধীন cursor দিয়ে ভিন্ন উপায়ে (forward, reverse, BFS, DFS) ঘোরা যায়।',
      en: 'Iterator extracts traversal logic out of a collection into a separate iterator object that tracks the current position, allowing multiple independent traversals over lists, trees, or graphs.',
    },
    problem: {
      bn: 'Array ঘুরে দেখা সহজ, কিন্তু tree বা graph ঘুরে দেখার (depth-first, breadth-first) অনেক পদ্ধতি থাকে। Collection-এর ভেতরে সব traversal algorithm রাখলে তার মূল দায়িত্ব (data রাখা) ভারী হয়ে যায়।',
      en: 'Trees and graphs support many traversal strategies (depth-first, breadth-first). Stuffing every traversal algorithm into the collection clutters its core storage responsibility.',
    },
    whyNeeded: {
      bn: 'Client শুধু `hasNext()` ও `next()` জানবে—ভেতরে data list নাকি tree হিসেবে আছে তা জানার কোনো দরকার নেই।',
      en: 'Clients iterate uniformly with `hasNext()` and `next()` without coupling to internal storage details.',
    },
    howItWorks: {
      bn: [
        'Iterator interface তৈরি করো (`hasNext()`, `next()`)।',
        'Collection interface-এ iterator ফেরত দেওয়ার একটি factory method রাখো।',
        'প্রতিটি traversal ধরনের জন্য ConcreteIterator বানাও যা নিজের position track করবে।',
        'Client loop চালিয়ে element সংগ্রহ করবে।',
      ],
      en: [
        'Define an Iterator interface with traversal operations (`hasNext()`, `next()`).',
        'Expose a method on collections that returns an iterator instance.',
        'Track current traversal position inside each concrete iterator independently.',
        'Consume elements through the iterator interface in client loops.',
      ],
    },
    realLifeAnalogy: {
      bn: 'রোম শহরে ঘোরার সময় তুমি নিজে রাস্তা না খুঁজে একটি virtual guide app ব্যবহার করো। Guide জানে পরবর্তী দর্শনীয় স্থান কোথায়—তুমি শুধু "next" চাপো।',
      en: 'A virtual tour guide app in Rome keeps track of which sights you have seen and leads you to the next stop regardless of the city’s complex layout.',
    },
    useCases: {
      bn: [
        'জটিল data structure (tree, graph, social network) client থেকে লুকিয়ে রাখতে।',
        'একই collection-এর ওপর সমান্তরালে একাধিক independent iteration চালাতে।',
      ],
      en: [
        'Hiding complex internal structures (trees, graphs, paginated APIs) from client code.',
        'Running multiple simultaneous or different traversals over one collection.',
      ],
    },
    uml: {
      viewBox: '0 0 700 250',
      caption: {
        bn: 'Collection একটি Iterator তৈরি করে; Client শুধু `hasNext()` ও `next()` ব্যবহার করে।',
        en: 'Collection returns an Iterator; Client iterates through `hasNext()` and `next()`.',
      },
      nodes: [
        { id: 'col', x: 24, y: 24, w: 205, h: 82, stereotype: '<<interface>>', title: 'Collection', fields: [], methods: ['+ createIterator()'] },
        { id: 'ccol', x: 24, y: 158, w: 205, h: 74, title: 'WordCollection', fields: ['- items[]'], methods: ['+ createIterator()'] },
        { id: 'it', x: 450, y: 24, w: 210, h: 86, stereotype: '<<interface>>', title: 'Iterator', fields: [], methods: ['+ hasNext(): bool', '+ next()'] },
        { id: 'cit', x: 450, y: 158, w: 210, h: 78, title: 'ReverseIterator', fields: ['- index'], methods: ['+ hasNext()', '+ next()'] },
      ],
      edges: [
        { from: 'ccol', to: 'col', type: 'implements' },
        { from: 'cit', to: 'it', type: 'implements' },
        { from: 'col', to: 'it', type: 'creates', label: 'returns' },
      ],
    },
    flow: {
      title: { bn: 'Iterator Traversal ফ্লো', en: 'Iterator Traversal Flow' },
      steps: [
        { actor: { bn: 'Client', en: 'Client' }, action: { bn: 'createIterator()', en: 'createIterator()' }, detail: { bn: 'Cursor পায়', en: 'Gets cursor' } },
        { actor: { bn: 'Loop', en: 'Loop' }, action: { bn: 'hasNext()?', en: 'hasNext()?' }, detail: { bn: 'আরও item আছে?', en: 'More items?' } },
        { actor: { bn: 'Iterator', en: 'Iterator' }, action: { bn: 'next() দেয়', en: 'Returns next()' }, detail: { bn: 'Index এগোয়', en: 'Advances cursor' } },
        { actor: { bn: 'Done', en: 'Done' }, action: { bn: 'Loop শেষ', en: 'Loop ends' }, detail: { bn: 'Internals লুকানো', en: 'Storage stays hidden' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'Internal array index বাইরে প্রকাশ করার বদলে uniform iterator ব্যবহার।',
        en: 'Hides internal indexing behind a standard iterator contract.',
      },
      beforeTitle: { bn: 'Before (Exposed Internals)', en: 'Before (Exposed Internals)' },
      beforeCode: `for (let i = collection.items.length - 1; i >= 0; i--) {
  console.log(collection.items[i]);
}`,
      afterTitle: { bn: 'After (Iterator)', en: 'After (Iterator)' },
      afterCode: `for (const item of collection.reverse()) {
  console.log(item);
}`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: 'JavaScript-এর built-in `Symbol.iterator` দিয়ে `for...of` loop-এ যেকোনো custom collection চালানো যায়।',
          en: 'Implementing `[Symbol.iterator]()` lets custom collections work natively with `for...of`.',
        },
        code: `class ReverseCollection {
  constructor(items) { this.items = items; }
  [Symbol.iterator]() {
    let i = this.items.length - 1;
    return {
      next: () => (i >= 0 ? { value: this.items[i--], done: false } : { done: true }),
    };
  }
}
for (const word of new ReverseCollection(['first', 'second', 'third'])) {
  console.log(word); // third, second, first
}`,
      },
      php: {
        summary: {
          bn: 'PHP-তে built-in `Iterator` বা generator (`yield`) দিয়ে memory-safe traversal করা হয়।',
          en: 'PHP supports `IteratorAggregate` with `yield` generators for clean iteration.',
        },
        code: `<?php
class ReverseCollection implements IteratorAggregate {
    public function __construct(private array $items) {}
    public function getIterator(): Traversable {
        for ($i = count($this->items) - 1; $i >= 0; $i--) {
            yield $this->items[$i];
        }
    }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে একটি `Iterator` struct-এ array pointer ও current `index` রেখে `next()` function দিয়ে ঘোরা হয়।',
          en: 'C tracks traversal state in a dedicated cursor struct passed to `it_next()`.',
        },
        code: `#include <stdio.h>
typedef struct { const int *data; int len; int idx; } IntIter;
int has_next(const IntIter *it) { return it->idx < it->len; }
int next_val(IntIter *it) { return it->data[it->idx++]; }`,
      },
    },
    pros: {
      bn: [
        'SRP: traversal algorithm collection থেকে আলাদা থাকে।',
        'OCP: পুরোনো code না ভেঙে নতুন collection ও iterator যোগ করা যায়।',
        'একসাথে একাধিক independent traversal চালানো যায় ও মাঝপথে থামিয়ে পরে শুরু করা যায়।',
      ],
      en: [
        'Single Responsibility Principle: separates traversal from storage.',
        'Open/Closed Principle: add new collections and iterators freely.',
        'Supports parallel independent traversals and pause/resume iteration.',
      ],
    },
    cons: {
      bn: ['খুব সাধারণ array-এর জন্য আলাদা Iterator class overkill হতে পারে।'],
      en: ['Overkill for simple flat arrays where built-in loops suffice.'],
    },
    whenToUse: {
      bn: 'Custom/complex collection-এর ভেতরের structure লুকাতে বা একাধিক traversal পদ্ধতি দিতে।',
      en: 'Use it when hiding complex collection internals or offering multiple traversal orders.',
    },
    commonMistakes: {
      bn: ['Collection-এর ভেতর একটিই shared `index` রেখে দিলে একসাথে দুটি loop একে অপরকে ভেঙে দেয়।'],
      en: ['Storing the cursor index on the collection itself, which breaks simultaneous loops.'],
    },
    keyTakeaway: {
      bn: 'Data রাখা আর data ঘুরে দেখা—দুটি আলাদা দায়িত্ব। Iterator দিয়ে cursor আলাদা করো।',
      en: 'Keep traversal state in an Iterator object, never inside the collection itself.',
    },
    relatedSlugs: ['composite', 'factory-method', 'memento', 'visitor'],
  },

  {
    slug: 'mediator',
    number: 16,
    category: 'behavioral',
    name: { bn: 'Mediator', en: 'Mediator' },
    shortSummary: {
      bn: 'Object-গুলোর সরাসরি বিশৃঙ্খল যোগাযোগ বন্ধ করে একটি কেন্দ্রীয় Mediator object-এর মাধ্যমে সমন্বয় করে।',
      en: 'Reduces chaotic direct dependencies by forcing objects to communicate only through a mediator.',
    },
    whatIsIt: {
      bn: 'Mediator Pattern একাধিক component-এর মধ্যে জটিল জাল-সদৃশ (many-to-many) সম্পর্ক ভেঙে দিয়ে সব যোগাযোগ একটি কেন্দ্রীয় hub-এর মাধ্যমে চালায়। এতে প্রতিটি component স্বাধীন থাকে।',
      en: 'Mediator eliminates tangled many-to-many connections between collaborating objects by routing all communication through a single mediator hub.',
    },
    problem: {
      bn: 'একটি profile edit dialog-এ text field, checkbox, ও button সরাসরি একে অপরের সাথে কথা বললে একটি control বদলালেই বাকিগুলো ভেঙে যায় এবং অন্য ফর্মে কোনো control reuse করা যায় না।',
      en: 'When form inputs, checkboxes, and buttons reference one another directly, changing one control ripples across the dialog and makes components impossible to reuse elsewhere.',
    },
    whyNeeded: {
      bn: 'Component-গুলো শুধু Mediator-কে event জানায় ("checked", "clicked"); পরবর্তী সিদ্ধান্ত Mediator নেয়। ফলে component reuse করা সহজ হয়।',
      en: 'Components simply notify the mediator when events happen; the mediator coordinates reactions, keeping components reusable.',
    },
    howItWorks: {
      bn: [
        'যেসব component একে অপরের ওপর বেশি নির্ভরশীল সেগুলো চিহ্নিত করো।',
        'Mediator interface তৈরি করো (`notify(sender, event)`)।',
        'ConcreteMediator-এ সব coordination logic একত্রিত করো।',
        'প্রতিটি component-এ শুধু Mediator-এর reference রাখো।',
      ],
      en: [
        'Identify tightly coupled components that talk directly to one another.',
        'Declare a Mediator interface (typically a `notify(sender, event)` method).',
        'Move coordination logic into a ConcreteMediator class.',
        'Give each component a reference only to the mediator interface.',
      ],
    },
    realLifeAnalogy: {
      bn: 'বিমানের পাইলটরা কে আগে নামবে তা নিয়ে সরাসরি একে অপরের সাথে কথা বলেন না; সব যোগাযোগ এয়ার ট্রাফিক কন্ট্রোল টাওয়ারের (Mediator) মাধ্যমে হয়।',
      en: 'Aircraft pilots never negotiate landings directly with every other plane; all coordination flows through the airport air-traffic control tower.',
    },
    useCases: {
      bn: [
        'জটিল UI form/dialog যেখানে অনেকগুলো control একে অপরের ওপর নির্ভর করে।',
        'Chat room hub যেখানে user-রা সরাসরি সবার reference না রেখে room-এ message পাঠায়।',
      ],
      en: [
        'Complex UI dialogs and forms with interdependent widgets.',
        'Chat rooms or collaboration hubs routing messages between participants.',
      ],
    },
    uml: {
      viewBox: '0 0 700 260',
      caption: {
        bn: 'Component-গুলো একে অপরকে চেনে না; সবাই শুধু `Mediator.notify()` কল করে।',
        en: 'Components never reference one another; all events flow through `Mediator.notify()`.',
      },
      nodes: [
        { id: 'med', x: 245, y: 20, w: 210, h: 82, stereotype: '<<interface>>', title: 'Mediator', fields: [], methods: ['+ notify(sender, evt)'] },
        { id: 'cmed', x: 235, y: 158, w: 230, h: 82, title: 'AuthDialog (Mediator)', fields: ['button, checkbox'], methods: ['+ notify(sender, evt)'] },
        { id: 'btn', x: 20, y: 164, w: 155, h: 68, title: 'Button', fields: ['- mediator'], methods: ['+ click()'] },
        { id: 'chk', x: 525, y: 164, w: 155, h: 68, title: 'Checkbox', fields: ['- mediator'], methods: ['+ toggle()'] },
      ],
      edges: [
        { from: 'cmed', to: 'med', type: 'implements' },
        { from: 'btn', to: 'med', type: 'uses', label: 'notify' },
        { from: 'chk', to: 'med', type: 'uses', label: 'notify' },
      ],
    },
    flow: {
      title: { bn: 'Control Tower Mediation ফ্লো', en: 'Mediator Coordination Flow' },
      steps: [
        { actor: { bn: 'Checkbox', en: 'Checkbox' }, action: { bn: 'toggle()', en: 'toggle()' }, detail: { bn: 'Event ঘটে', en: 'State changes' } },
        { actor: { bn: 'Notify', en: 'Notify' }, action: { bn: 'mediator.notify()', en: 'mediator.notify()' }, detail: { bn: 'Hub-এ খবর যায়', en: 'Informs mediator' } },
        { actor: { bn: 'Mediator', en: 'Mediator' }, action: { bn: 'সিদ্ধান্ত নেয়', en: 'Coordinates' }, detail: { bn: 'UI নিয়ম চালায়', en: 'Applies rules' } },
        { actor: { bn: 'Button', en: 'Button' }, action: { bn: 'enable / disable', en: 'Updates state' }, detail: { bn: 'Direct link নেই', en: 'No direct coupling' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'Component-গুলোর direct reference সরিয়ে সব সমন্বয় Mediator-এ আনা হয়েছে।',
        en: 'Removes tangled direct references between widgets by centralizing coordination.',
      },
      beforeTitle: { bn: 'Before (Mesh Coupling)', en: 'Before (Mesh Coupling)' },
      beforeCode: `checkbox.onChange = () => {
  submitBtn.disabled = !checkbox.checked;
  hintLabel.visible = !checkbox.checked;
};`,
      afterTitle: { bn: 'After (Mediator)', en: 'After (Mediator)' },
      afterCode: `checkbox.onChange = () => mediator.notify(checkbox, 'toggle');
// Mediator updates submitBtn and hintLabel centrally`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: '`AuthDialog` checkbox ও button-এর সব যোগাযোগ এক জায়গায় সমন্বয় করে।',
          en: '`AuthDialog` mediates between `Checkbox` and `Button` without coupling them directly.',
        },
        code: `class Component {
  constructor(mediator) { this.mediator = mediator; }
}
class Checkbox extends Component {
  check(val) { this.checked = val; this.mediator.notify(this, 'check'); }
}
class Button extends Component {
  constructor(m) { super(m); this.enabled = false; }
}
class AuthDialog {
  constructor() {
    this.agree = new Checkbox(this);
    this.submit = new Button(this);
  }
  notify(sender, event) {
    if (sender === this.agree && event === 'check') {
      this.submit.enabled = this.agree.checked;
    }
  }
}
const dialog = new AuthDialog();
dialog.agree.check(true);
console.log(dialog.submit.enabled); // true`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `interface Mediator` এর মাধ্যমে component-গুলো event notify করে।',
          en: 'PHP routes component events through a typed `Mediator` interface.',
        },
        code: `<?php
interface Mediator {
    public function notify(object $sender, string $event): void;
}
class AuthDialog implements Mediator {
    public bool $submitEnabled = false;
    public function notify(object $sender, string $event): void {
        if ($event === 'agreed') $this->submitEnabled = true;
    }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে module callback function-কে mediator hub হিসেবে ব্যবহার করে component-গুলো decoupled রাখা হয়।',
          en: 'C uses a central dispatcher function as the mediator coordinating sibling structs.',
        },
        code: `#include <stdio.h>
typedef struct { int submit_enabled; } DialogMediator;
void mediator_notify(DialogMediator *m, const char *event, int val) {
    if (event[0] == 'c') m->submit_enabled = val;
}`,
      },
    },
    pros: {
      bn: [
        'SRP: যোগাযোগের logic এক জায়গায় থাকে।',
        'OCP: component না বদলেই নতুন mediator বানানো যায়।',
        'Component-গুলোর মধ্যে coupling অনেক কমে এবং reuse সহজ হয়।',
      ],
      en: [
        'Single Responsibility Principle: centralizes interaction logic.',
        'Open/Closed Principle: swap mediators without changing components.',
        'Reduces coupling and improves component reusability.',
      ],
    },
    cons: {
      bn: ['সময়ের সাথে Mediator নিজেই বিশাল God Object হয়ে যেতে পারে।'],
      en: ['A mediator can gradually bloat into a hard-to-maintain god object.'],
    },
    whenToUse: {
      bn: 'যখন একাধিক object একে অপরের সাথে জটিলভাবে জড়িয়ে পড়ায় পরিবর্তন ও reuse কঠিন হয়ে যায়।',
      en: 'Use it when direct peer-to-peer links make a set of objects hard to change or reuse.',
    },
    commonMistakes: {
      bn: ['Mediator-এ business logic-ও গুঁজে দিয়ে বিশাল God Object বানানো।'],
      en: ['Packing unrelated domain logic into the mediator instead of just routing interactions.'],
    },
    keyTakeaway: {
      bn: 'Object-দের মধ্যে মাকড়সার জাল তৈরি না করে সব বার্তা একটি Mediator টাওয়ার দিয়ে পাঠাও।',
      en: 'Replace tangled peer-to-peer links with a focused Mediator control tower.',
    },
    relatedSlugs: ['facade', 'observer', 'chain-of-responsibility', 'command'],
  },

  {
    slug: 'memento',
    number: 17,
    category: 'behavioral',
    name: { bn: 'Memento', en: 'Memento' },
    shortSummary: {
      bn: 'Object-এর internal encapsulation না ভেঙে তার আগের state-এর snapshot save ও restore করে।',
      en: 'Saves and restores an object’s previous state without exposing its internal implementation details.',
    },
    whatIsIt: {
      bn: 'Memento Pattern state snapshot তৈরির দায়িত্ব সরাসরি সেই object-কেই (Originator) দেয়, যার ভেতরে সব private field-এর access আছে। বাইরের Caretaker শুধু snapshot জমা রাখে ও সময়মতো ফিরিয়ে দেয়—ভেতরের data পড়তে পারে না।',
      en: 'Memento lets the Originator create immutable state snapshots of itself. A Caretaker stores those opaque snapshots in a history stack and hands them back on undo without inspecting private fields.',
    },
    problem: {
      bn: 'একটি text editor-এ Undo ফিচার বানাতে গেলে সব field কপি করে রাখতে হয়। কিন্তু বাইরে থেকে কপি করতে গেলে `private` field পড়া যায় না, আর ভবিষ্যতে field বদলালে undo code ভেঙে যায়।',
      en: 'Building undo directly outside an object fails when state is private and breaks whenever internal fields are renamed or added.',
    },
    whyNeeded: {
      bn: 'Encapsulation অক্ষত রেখেই নিরাপদ snapshot ইতিহাস ও rollback তৈরি করা যায়।',
      en: 'Preserves full encapsulation while providing clean state snapshots and undo history.',
    },
    howItWorks: {
      bn: [
        'Originator class-এ `save()` method বানাও যা বর্তমান state দিয়ে একটি immutable Memento ফেরত দেয়।',
        'Originator-এ `restore(memento)` method যোগ করো যা আগের state ফিরিয়ে আনে।',
        'Caretaker একটি history stack-এ memento জমা রাখবে, কিন্তু ভেতরের field পরিবর্তন করবে না।',
      ],
      en: [
        'Add a `save()` method to the Originator returning an immutable Memento snapshot.',
        'Add a `restore(memento)` method on the Originator to revert its state.',
        'Keep a stack of snapshots inside a Caretaker without mutating their contents.',
      ],
    },
    realLifeAnalogy: {
      bn: 'ভিডিও গেমের Save Point বা text editor-এর snapshot—সংরক্ষিত ফাইলটি তুমি নিজে হাতে এডিট করো না, শুধু প্রয়োজন হলে সেখান থেকে restore করো।',
      en: 'Like a game checkpoint snapshot saved in a sealed envelope: the history manager keeps it safely and hands it back when you hit restore.',
    },
    useCases: {
      bn: [
        'Undo/Redo বা transactional rollback তৈরির জন্য।',
        'যেখানে সরাসরি field read করলে encapsulation নষ্ট হয়।',
      ],
      en: [
        'Producing state snapshots for undo, redo, or rollback workflows.',
        'When direct field access would break an object’s encapsulation.',
      ],
    },
    uml: {
      viewBox: '0 0 740 220',
      caption: {
        bn: 'Originator Memento তৈরি ও restore করে; Caretaker কেবল history stack সংরক্ষণ করে।',
        en: 'Originator creates and restores Mementos; Caretaker only holds the history stack.',
      },
      nodes: [
        { id: 'orig', x: 20, y: 40, w: 200, h: 100, title: 'Editor (Originator)', fields: ['- text'], methods: ['+ save(): Memento', '+ restore(m)'] },
        { id: 'mem', x: 290, y: 40, w: 185, h: 90, title: 'Memento', fields: ['- state (readonly)'], methods: ['+ getState()'] },
        { id: 'care', x: 540, y: 40, w: 180, h: 92, title: 'History (Caretaker)', fields: ['- stack: Memento[]'], methods: ['+ push(m)', '+ undo()'] },
      ],
      edges: [
        { from: 'orig', to: 'mem', type: 'creates', label: 'save()' },
        { from: 'care', to: 'mem', type: 'has', label: 'stores' },
      ],
    },
    flow: {
      title: { bn: 'Snapshot Save ও Restore ফ্লো', en: 'Snapshot Save & Restore Flow' },
      steps: [
        { actor: { bn: 'Editor', en: 'Editor' }, action: { bn: 'save()', en: 'save()' }, detail: { bn: 'Snapshot তৈরি', en: 'Creates snapshot' } },
        { actor: { bn: 'History', en: 'History' }, action: { bn: 'push(memento)', en: 'push(memento)' }, detail: { bn: 'Stack-এ জমা', en: 'Stored safely' } },
        { actor: { bn: 'Edit', en: 'Edit' }, action: { bn: 'Text বদলায়', en: 'Text changes' }, detail: { bn: 'নতুন state', en: 'New state' } },
        { actor: { bn: 'Undo', en: 'Undo' }, action: { bn: 'restore(m)', en: 'restore(m)' }, detail: { bn: 'আগের অবস্থা ফেরত', en: 'Reverts cleanly' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'বাইরে থেকে internal field কপি করার বদলে sealed Memento snapshot।',
        en: 'Replaces leaky external field backups with encapsulated Memento snapshots.',
      },
      beforeTitle: { bn: 'Before (Broken Encapsulation)', en: 'Before (Broken Encapsulation)' },
      beforeCode: `// External code peeks into internal fields
backups.push({ text: editor._text, cursor: editor._cursor });`,
      afterTitle: { bn: 'After (Memento)', en: 'After (Memento)' },
      afterCode: `history.push(editor.save());
// later
editor.restore(history.pop());`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: 'Private `#text` field বাইরে না জানিয়েই `save()` ও `restore()` দিয়ে Undo করা হয়।',
          en: '`Editor` keeps `#text` private while exposing `save()` and `restore()` snapshots.',
        },
        code: `class EditorMemento {
  #state;
  constructor(state) { this.#state = state; }
  getState() { return this.#state; }
}
class Editor {
  #text = '';
  write(str) { this.#text += str; }
  read() { return this.#text; }
  save() { return new EditorMemento(this.#text); }
  restore(m) { this.#text = m.getState(); }
}
const ed = new Editor();
const snap = ed.save();
ed.write('Draft v1');
ed.restore(snap);
console.log(ed.read()); // ""`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `readonly class EditorMemento` immutable snapshot নিশ্চিত করে।',
          en: 'PHP models immutable snapshots cleanly with `final readonly class`.',
        },
        code: `<?php
final readonly class EditorMemento {
    public function __construct(public string $text) {}
}
class Editor {
    private string $text = '';
    public function write(string $s): void { $this->text .= $s; }
    public function save(): EditorMemento { return new EditorMemento($this->text); }
    public function restore(EditorMemento $m): void { $this->text = $m->text; }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে fixed struct snapshot stack-এ push/pop করে state restore করা হয়।',
          en: 'C copies the state struct by value into a history stack array for simple rollback.',
        },
        code: `#include <stdio.h>
typedef struct { int value; } EditorState;
typedef struct { EditorState snap; } Memento;

Memento save_state(const EditorState *e) { return (Memento){ *e }; }
void restore_state(EditorState *e, Memento m) { *e = m.snap; }`,
      },
    },
    pros: {
      bn: [
        'Encapsulation না ভেঙেই object state-এর snapshot বানানো যায়।',
        'Caretaker ইতিহাস সামলায় বলে Originator class হালকা থাকে।',
      ],
      en: [
        'Captures state snapshots without violating encapsulation.',
        'Simplifies the Originator by delegating history management to the Caretaker.',
      ],
    },
    cons: {
      bn: [
        'খুব ঘন ঘন snapshot নিলে প্রচুর RAM খরচ হতে পারে।',
        'Originator ধ্বংস হলে অপ্রয়োজনীয় memento পরিষ্কার করতে Caretaker-কে নজর রাখতে হয়।',
      ],
      en: [
        'Frequent snapshots can consume substantial RAM.',
        'Caretakers must track Originator lifecycles to free obsolete snapshots.',
      ],
    },
    whenToUse: {
      bn: 'যখন encapsulation বজায় রেখে আগের অবস্থায় ফেরত যাওয়া (undo/rollback) দরকার।',
      en: 'Use it when you need undo or rollback snapshots without exposing private fields.',
    },
    commonMistakes: {
      bn: ['ইতিহাস stack-এর সীমা (max size) না রেখে memory leak ঘটানো।'],
      en: ['Allowing the history stack to grow unbounded in long-running editors.'],
    },
    keyTakeaway: {
      bn: 'Encapsulation ভাঙবে না—object নিজেই sealed Memento দিক, History শুধু জমা রাখুক।',
      en: 'Preserve encapsulation: let the Originator seal its own snapshot while Caretaker stores history.',
    },
    relatedSlugs: ['command', 'iterator', 'prototype'],
  },
];
