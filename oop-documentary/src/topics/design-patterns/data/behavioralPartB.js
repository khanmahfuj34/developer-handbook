export const BEHAVIORAL_PATTERNS_B = [
  {
    slug: 'observer',
    number: 18,
    category: 'behavioral',
    name: { bn: 'Observer', en: 'Observer' },
    shortSummary: {
      bn: 'একটি subscription mechanism তৈরি করে যেন কোনো event ঘটলে একাধিক object স্বয়ংক্রিয়ভাবে খবর পায়।',
      en: 'Defines a subscription mechanism to notify multiple objects whenever an event occurs.',
    },
    whatIsIt: {
      bn: 'Observer Pattern-এ একটি Publisher (যার state বদলায়) তার সাথে যুক্ত Subscriber-দের তালিকা রাখে। কোনো গুরুত্বপূর্ণ event ঘটলে Publisher তালিকা ধরে সবাইকে স্বয়ংক্রিয়ভাবে `update()` পাঠিয়ে দেয়।',
      en: 'In Observer, a Publisher keeps a dynamic list of Subscribers interested in its events. Whenever state changes, the Publisher notifies every subscriber automatically without knowing their concrete classes.',
    },
    problem: {
      bn: 'একটি Store-এ নতুন iPhone আসার অপেক্ষায় অনেক Customer আছে। Customer প্রতিদিন দোকানে এসে খোঁজ নিলে সময় নষ্ট, আবার দোকানদার সবাইকে spam email পাঠালে অনাগ্রহী customer বিরক্ত হয়।',
      en: 'If customers repeatedly poll a store for a new product, traffic is wasted; if the store blasts every customer, uninterested buyers get spammed.',
    },
    whyNeeded: {
      bn: 'শুধু আগ্রহী subscriber-রাই event ঘটলে খবর পাবে, এবং Publisher ও Subscriber পরস্পরের concrete class থেকে স্বাধীন থাকবে।',
      en: 'Only interested subscribers receive notifications, and publishers stay decoupled from concrete subscriber types.',
    },
    howItWorks: {
      bn: [
        'Subscriber interface তৈরি করো যাতে `update(data)` method থাকবে।',
        'Publisher-এ subscriber array, `subscribe()` ও `unsubscribe()` method যোগ করো।',
        'State পরিবর্তন হলে Publisher লুপ চালিয়ে সব subscriber-কে notify করবে।',
        'Client runtime-এ subscriber যুক্ত বা বাদ দিতে পারবে।',
      ],
      en: [
        'Declare a Subscriber interface with an `update(data)` method.',
        'Maintain a subscriber list with `subscribe()` and `unsubscribe()` on the Publisher.',
        'Broadcast events to all current subscribers whenever relevant state changes.',
        'Attach or detach subscribers dynamically at runtime.',
      ],
    },
    realLifeAnalogy: {
      bn: 'পত্রিকা বা magazine subscription—তুমি একবার subscribe করলে নতুন সংখ্যা প্রকাশ হলেই সরাসরি তোমার বাসায় পৌঁছে যায়, রোজ দোকানে খোঁজ নিতে হয় না।',
      en: 'Like a magazine subscription: once you subscribe, the publisher sends each new issue straight to you instead of you checking the newsstand daily.',
    },
    useCases: {
      bn: [
        'একটি object বদলালে অজানা সংখ্যক অন্য object আপডেট করতে হলে (UI events, state stores)।',
        'Notification system, webhook/event emitter, reactive streams।',
      ],
      en: [
        'When state changes in one object must trigger updates in an unknown set of dependents.',
        'Event emitters, UI listeners, and stock/order alert systems.',
      ],
    },
    uml: {
      viewBox: '0 0 700 250',
      caption: {
        bn: 'Publisher শুধু `Subscriber` interface তালিকা রাখে; ConcreteSubscriber নিজের মতো প্রতিক্রিয়া জানায়।',
        en: 'Publisher stores a list of `Subscriber` interfaces and notifies them without coupling.',
      },
      nodes: [
        { id: 'pub', x: 24, y: 28, w: 230, h: 112, title: 'Store (Publisher)', fields: ['- subscribers[]'], methods: ['+ subscribe(s)', '+ unsubscribe(s)', '+ notify(data)'] },
        { id: 'sub', x: 420, y: 28, w: 220, h: 86, stereotype: '<<interface>>', title: 'Subscriber', fields: [], methods: ['+ update(product)'] },
        { id: 's1', x: 350, y: 162, w: 160, h: 72, title: 'EmailAlert', fields: [], methods: ['+ update(p)'] },
        { id: 's2', x: 525, y: 162, w: 160, h: 72, title: 'PushAlert', fields: [], methods: ['+ update(p)'] },
      ],
      edges: [
        { from: 'pub', to: 'sub', type: 'has', label: 'notifies' },
        { from: 's1', to: 'sub', type: 'implements' },
        { from: 's2', to: 'sub', type: 'implements' },
      ],
    },
    flow: {
      title: { bn: 'Event Subscription ফ্লো', en: 'Event Notification Flow' },
      steps: [
        { actor: { bn: 'Subscribers', en: 'Subscribers' }, action: { bn: 'subscribe()', en: 'subscribe()' }, detail: { bn: 'তালিকায় যুক্ত হয়', en: 'Joins list' } },
        { actor: { bn: 'Store', en: 'Store' }, action: { bn: 'নতুন stock আসে', en: 'New item arrives' }, detail: { bn: 'State change', en: 'Event occurs' } },
        { actor: { bn: 'Notify', en: 'Notify' }, action: { bn: 'update() broadcast', en: 'Broadcasts update()' }, detail: { bn: 'সবার কাছে যায়', en: 'Loops subscribers' } },
        { actor: { bn: 'Unsubscribe', en: 'Unsubscribe' }, action: { bn: 'Runtime-এ বাদ', en: 'Optional detach' }, detail: { bn: 'দরকার শেষে বন্ধ', en: 'Prevents leaks' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'বারবার polling বা hardcoded customer call-এর বদলে dynamic subscription।',
        en: 'Replaces polling or hardcoded notifications with dynamic event subscriptions.',
      },
      beforeTitle: { bn: 'Before (Hardcoded Alerts)', en: 'Before (Hardcoded Alerts)' },
      beforeCode: `function restock(item) {
  emailService.send('a@example.com', item);
  smsService.send('017...', item);
}`,
      afterTitle: { bn: 'After (Observer)', en: 'After (Observer)' },
      afterCode: `store.subscribe(emailAlert);
store.subscribe(smsAlert);
store.restock('Laptop'); // notifies all subscribers`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: '`Store` একটি `Set`-এ subscriber জমা রেখে `notify()` দিয়ে সবাইকে আপডেট করে।',
          en: '`Store` keeps subscribers in a `Set` and broadcasts events cleanly.',
        },
        code: `class Store {
  constructor() { this.subscribers = new Set(); }
  subscribe(sub) { this.subscribers.add(sub); }
  unsubscribe(sub) { this.subscribers.delete(sub); }
  restock(item) {
    this.subscribers.forEach((s) => s.update(item));
  }
}
const store = new Store();
const logger = { update: (item) => console.log('New stock:', item) };
store.subscribe(logger);
store.restock('New Phone');`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `interface Subscriber` দিয়ে publisher ও subscriber পুরোপুরি decoupled থাকে।',
          en: 'PHP enforces `Subscriber::update()` cleanly across any alert listener.',
        },
        code: `<?php
interface Subscriber { public function update(string $item): void; }
class Store {
    /** @var Subscriber[] */
    private array $subs = [];
    public function subscribe(Subscriber $s): void { $this->subs[] = $s; }
    public function restock(string $item): void {
        foreach ($this->subs as $sub) $sub->update($item);
    }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে function pointer-এর array রেখে event ঘটলে প্রতিটি callback চালানো হয়।',
          en: 'C stores an array of callback function pointers and invokes each on an event.',
        },
        code: `#include <stdio.h>
typedef void (*ObserverFn)(const char *event);
void notify_all(ObserverFn *subs, int count, const char *evt) {
    for (int i = 0; i < count; i++) subs[i](evt);
}`,
      },
    },
    pros: {
      bn: [
        'OCP: Publisher না বদলেই নতুন subscriber যোগ করা যায়।',
        'Runtime-এ object-গুলোর মধ্যে সম্পর্ক তৈরি ও বিচ্ছিন্ন করা যায়।',
      ],
      en: [
        'Open/Closed Principle: add new subscriber types without editing the publisher.',
        'Establishes and removes relationships dynamically at runtime.',
      ],
    },
    cons: {
      bn: ['Subscriber-রা সবসময় নির্দিষ্ট ক্রমে notify নাও হতে পারে।'],
      en: ['Notification order across subscribers may not be guaranteed unless enforced.'],
    },
    whenToUse: {
      bn: 'যখন একটি event ঘটলে একাধিক স্বাধীন object-কে তা জানাতে হবে।',
      en: 'Use it for event-driven updates across loosely coupled listeners.',
    },
    commonMistakes: {
      bn: ['Component ধ্বংস হওয়ার আগে `unsubscribe()` না করলে memory leak হয়।'],
      en: ['Forgetting to unsubscribe listeners, causing stale callbacks and memory leaks.'],
    },
    keyTakeaway: {
      bn: 'বারবার খোঁজ নেওয়া (polling) নয়—event ঘটলে Publisher নিজেই আগ্রহী Observer-দের খবর দেবে।',
      en: 'Skip polling: let Publishers broadcast events to registered Observers.',
    },
    relatedSlugs: ['mediator', 'chain-of-responsibility', 'command', 'state'],
  },

  {
    slug: 'state',
    number: 19,
    category: 'behavioral',
    name: { bn: 'State', en: 'State' },
    shortSummary: {
      bn: 'Object-এর internal state বদলালে তার আচরণও বদলে যায়—মনে হয় যেন object-টি class বদলে ফেলেছে।',
      en: 'Lets an object change its behavior when its internal state changes, as if switching classes.',
    },
    whatIsIt: {
      bn: 'State Pattern Finite-State Machine ধারণার ওপর ভিত্তি করে তৈরি। বিশাল `switch(this.state)` না লিখে প্রতিটি অবস্থাকে আলাদা class-এ রাখা হয় এবং Context বর্তমান state object-কে কাজ delegate করে।',
      en: 'Inspired by Finite-State Machines, State moves state-specific logic into separate classes. The Context delegates behavior to its current state object and swaps that object during transitions.',
    },
    problem: {
      bn: 'একটি Document বা Audio Player অনেক অবস্থায় থাকে (`Draft`, `Moderation`, `Published`)। প্রতিটি method-এ বড় `if/else` বা `switch` থাকলে নতুন state যোগ করা ভয়ঙ্কর হয়ে ওঠে।',
      en: 'When an object behaves differently across states (`Draft`, `Review`, `Published`), giant `switch` statements spread across every method quickly become fragile.',
    },
    whyNeeded: {
      bn: 'প্রতিটি state-এর নিয়ম নিজের ছোট class-এ থাকলে নতুন state যোগ করা ও transition বোঝা অনেক সহজ হয়।',
      en: 'Isolating each state’s rules in its own class eliminates bloated conditionals and clarifies transitions.',
    },
    howItWorks: {
      bn: [
        'Context class ঠিক করো যা বর্তমান state object ধরে রাখবে।',
        'State interface তৈরি করে common action methodগুলো declare করো।',
        'প্রতিটি অবস্থার জন্য ConcreteState class তৈরি করো।',
        'Context-এর method call গুলো current state object-এ delegate করো এবং transition হলে `setState()` দিয়ে বদলাও।',
      ],
      en: [
        'Choose the Context class holding the active state reference.',
        'Declare a State interface describing state-dependent actions.',
        'Create one ConcreteState class per state containing its specific rules.',
        'Delegate Context methods to the current state object and transition with `setState()`.',
      ],
    },
    realLifeAnalogy: {
      bn: 'স্মার্টফোনের বাটন: ফোন unlocked থাকলে বাটন চাপে অ্যাপ কাজ করে, locked থাকলে unlock screen আসে, আর battery কম থাকলে charging screen দেখায়।',
      en: 'A smartphone’s buttons behave differently depending on state: unlocked runs apps, locked wakes the lock screen, and low-battery shows the charging prompt.',
    },
    useCases: {
      bn: [
        'Order lifecycle (`Pending`, `Paid`, `Shipped`, `Cancelled`) বা Document workflow।',
        'বিশাল state-ভিত্তিক `switch` statement সরিয়ে পরিষ্কার করতে।',
      ],
      en: [
        'Modeling workflows like order lifecycles (`Pending`, `Paid`, `Shipped`) or document publishing.',
        'Eliminating bulky conditionals that depend on the current object state.',
      ],
    },
    uml: {
      viewBox: '0 0 700 250',
      caption: {
        bn: 'Document (Context) বর্তমান `State` object-এ call delegate করে; State transition ঘটতে পারে।',
        en: 'Context delegates actions to its current State object and swaps it on transitions.',
      },
      nodes: [
        { id: 'ctx', x: 24, y: 28, w: 205, h: 98, title: 'Document (Context)', fields: ['- state: State'], methods: ['+ setState(s)', '+ publish()'] },
        { id: 'st', x: 350, y: 24, w: 210, h: 82, stereotype: '<<interface>>', title: 'State', fields: [], methods: ['+ publish(doc)'] },
        { id: 's1', x: 270, y: 162, w: 165, h: 72, title: 'DraftState', fields: [], methods: ['+ publish(doc)'] },
        { id: 's2', x: 465, y: 162, w: 165, h: 72, title: 'PublishedState', fields: [], methods: ['+ publish(doc)'] },
      ],
      edges: [
        { from: 'ctx', to: 'st', type: 'has', label: 'delegates' },
        { from: 's1', to: 'st', type: 'implements' },
        { from: 's2', to: 'st', type: 'implements' },
      ],
    },
    flow: {
      title: { bn: 'Document State Transition ফ্লো', en: 'Document State Transition Flow' },
      steps: [
        { actor: { bn: 'Draft', en: 'Draft' }, action: { bn: 'publish()', en: 'publish()' }, detail: { bn: 'Review-এ পাঠায়', en: 'Moves to Review' } },
        { actor: { bn: 'Review', en: 'Review' }, action: { bn: 'approve()', en: 'approve()' }, detail: { bn: 'Published হয়', en: 'Moves to Published' } },
        { actor: { bn: 'Published', en: 'Published' }, action: { bn: 'publish()', en: 'publish()' }, detail: { bn: 'আর বদলাবে না', en: 'No-op / locked' } },
        { actor: { bn: 'Context', en: 'Context' }, action: { bn: 'if/else নেই', en: 'No switch blocks' }, detail: { bn: 'পরিষ্কার transition', en: 'Explicit rules' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'Method-এর ভেতরের `if/switch` সরিয়ে আলাদা state class ব্যবহার।',
        en: 'Replaces repeating state conditionals with cohesive state objects.',
      },
      beforeTitle: { bn: 'Before (State Conditionals)', en: 'Before (State Conditionals)' },
      beforeCode: `publish() {
  if (this.status === 'draft') this.status = 'published';
  else if (this.status === 'published') return 'Already live';
}`,
      afterTitle: { bn: 'After (State Pattern)', en: 'After (State Pattern)' },
      afterCode: `publish() {
  return this.state.publish(this);
}`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: '`DraftState` থেকে `PublishedState`-এ transition সরাসরি state object-এ থাকে।',
          en: 'Each state class owns its behavior and sets the next valid state on the document.',
        },
        code: `class PublishedState {
  publish() { return 'Already published'; }
}
class DraftState {
  publish(doc) {
    doc.setState(new PublishedState());
    return 'Moved to Published';
  }
}
class Document {
  constructor() { this.state = new DraftState(); }
  setState(s) { this.state = s; }
  publish() { return this.state.publish(this); }
}
const doc = new Document();
console.log(doc.publish()); // Moved to Published
console.log(doc.publish()); // Already published`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `interface DocState` প্রতিটি অবস্থার `publish()` আচরণ আলাদা রাখে।',
          en: 'PHP enforces the transition contract with `interface DocState`.',
        },
        code: `<?php
interface DocState { public function publish(Doc $doc): string; }
class PublishedState implements DocState {
    public function publish(Doc $doc): string { return 'Already published'; }
}
class DraftState implements DocState {
    public function publish(Doc $doc): string {
        $doc->setState(new PublishedState());
        return 'Moved to Published';
    }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে state handler function pointer বদলে দিয়ে finite-state machine বানানো হয়।',
          en: 'C swaps the active state function pointer inside a context struct.',
        },
        code: `#include <stdio.h>
typedef struct Doc Doc;
typedef void (*StateFn)(Doc *);
struct Doc { StateFn publish; };

void published_state(Doc *d) { (void)d; printf("Already published\\n"); }
void draft_state(Doc *d) { printf("Publishing...\\n"); d->publish = published_state; }`,
      },
    },
    pros: {
      bn: [
        'SRP: প্রতিটি অবস্থার কোড আলাদা class-এ গোছানো থাকে।',
        'OCP: পুরোনো state না বদলেই নতুন state যোগ করা যায়।',
        'Context-এর বিশাল `switch` বা `if/else` দূর করে।',
      ],
      en: [
        'Single Responsibility Principle: organizes each state in its own class.',
        'Open/Closed Principle: add new states without modifying existing ones.',
        'Eliminates bulky state conditionals from the context.',
      ],
    },
    cons: {
      bn: ['খুব কম state (মাত্র ২টি) ও কম পরিবর্তন হলে pattern-টি overkill মনে হতে পারে।'],
      en: ['Can be overkill for a tiny state machine with only a couple of states.'],
    },
    whenToUse: {
      bn: 'যখন object-এর আচরণ বর্তমান অবস্থার ওপর গভীরভাবে নির্ভর করে এবং state সংখ্যা বাড়তে থাকে।',
      en: 'Use it when object behavior changes sharply across several distinct states.',
    },
    commonMistakes: {
      bn: ['Strategy-র সাথে গুলিয়ে ফেলা—State-এ অবস্থাগুলো একে অপরকে চেনে ও transition ঘটায়; Strategy স্বাধীন algorithm বদলায়।'],
      en: ['Confusing State (interconnected transitions) with Strategy (independent swappable algorithms).'],
    },
    keyTakeaway: {
      bn: 'State অনুযায়ী বিশাল `switch` বাড়লে প্রতিটি অবস্থাকে নিজের State class দাও।',
      en: 'Replace sprawling state `switch` blocks with dedicated State classes.',
    },
    relatedSlugs: ['strategy', 'bridge', 'observer'],
  },

  {
    slug: 'strategy',
    number: 20,
    category: 'behavioral',
    name: { bn: 'Strategy', en: 'Strategy' },
    shortSummary: {
      bn: 'একগুচ্ছ algorithm-কে আলাদা আলাদা class-এ রেখে runtime-এ একে অপরের সাথে swap করা যায়।',
      en: 'Defines a family of algorithms, puts each in its own class, and makes them interchangeable.',
    },
    whatIsIt: {
      bn: 'Strategy Pattern কোনো একটি কাজ করার বিভিন্ন উপায়কে (algorithm) আলাদা class-এ ভাগ করে একটি common interface দেয়। Context জানে না কোন algorithm চলছে—সে শুধু `strategy.execute()` কল করে।',
      en: 'Strategy encapsulates alternative algorithms behind a shared interface so the Context can swap implementations at runtime without knowing their internals.',
    },
    problem: {
      bn: 'একটি navigation map app-এ প্রথমে শুধু গাড়ির route ছিল। পরে walking, cycling ও public transport যোগ করতে গিয়ে মূল Navigator class বিশাল ও ঝুঁকিপূর্ণ হয়ে পড়ে।',
      en: 'A navigation app starts with driving routes, then adds walking, cycling, and transit. Cramming every routing algorithm into one Navigator class makes changes risky.',
    },
    whyNeeded: {
      bn: 'নতুন routing বা pricing algorithm যোগ করতে মূল class ছুঁতে হয় না এবং runtime-এ user পছন্দের strategy বদলাতে পারে।',
      en: 'New routing or pricing rules plug in without modifying the Context, and users can switch strategies dynamically.',
    },
    howItWorks: {
      bn: [
        'Context-এ কোন algorithm বারবার বদলায় তা শনাক্ত করো।',
        'Strategy interface তৈরি করো (যেমন `buildRoute(a, b)`)।',
        'প্রতিটি algorithm-কে আলাদা ConcreteStrategy class-এ সরাও।',
        'Context-এ `setStrategy()` দিয়ে runtime-এ strategy বদলানোর ব্যবস্থা রাখো।',
      ],
      en: [
        'Identify the algorithm inside Context that varies frequently.',
        'Declare a Strategy interface shared by every variant.',
        'Extract each algorithm into its own ConcreteStrategy class.',
        'Hold a strategy reference in Context and allow swapping it via `setStrategy()`.',
      ],
    },
    realLifeAnalogy: {
      bn: 'এয়ারপোর্টে যাওয়ার অনেক কৌশল (Strategy) আছে: bus, cab বা bicycle। সময় ও বাজেট দেখে তুমি যাত্রার আগে সঠিক কৌশল বেছে নাও।',
      en: 'To reach the airport you can take a bus, cab, or bicycle. Each is an interchangeable travel strategy chosen based on time and budget.',
    },
    useCases: {
      bn: [
        'Payment, discount, tax, বা sorting algorithm runtime-এ বদলাতে।',
        'বড় `if/else` বা `switch` দিয়ে algorithm বাছাইয়ের বদলে clean pluggable class।',
      ],
      en: [
        'Swapping payment, discount, tax, or route-planning algorithms at runtime.',
        'Replacing giant conditional blocks that choose between algorithm variants.',
      ],
    },
    uml: {
      viewBox: '0 0 700 250',
      caption: {
        bn: 'Navigator (Context) runtime-এ যেকোনো `RouteStrategy` swap করতে পারে।',
        en: 'Navigator swaps any `RouteStrategy` implementation dynamically via one interface.',
      },
      nodes: [
        { id: 'ctx', x: 24, y: 28, w: 205, h: 98, title: 'Navigator', fields: ['- strategy'], methods: ['+ setStrategy(s)', '+ navigate(a, b)'] },
        { id: 'st', x: 350, y: 24, w: 220, h: 82, stereotype: '<<interface>>', title: 'RouteStrategy', fields: [], methods: ['+ buildRoute(a, b)'] },
        { id: 's1', x: 270, y: 162, w: 165, h: 72, title: 'DrivingRoute', fields: [], methods: ['+ buildRoute()'] },
        { id: 's2', x: 465, y: 162, w: 165, h: 72, title: 'WalkingRoute', fields: [], methods: ['+ buildRoute()'] },
      ],
      edges: [
        { from: 'ctx', to: 'st', type: 'has', label: 'uses' },
        { from: 's1', to: 'st', type: 'implements' },
        { from: 's2', to: 'st', type: 'implements' },
      ],
    },
    flow: {
      title: { bn: 'Runtime Strategy Swap ফ্লো', en: 'Runtime Strategy Swap Flow' },
      steps: [
        { actor: { bn: 'User', en: 'User' }, action: { bn: 'Mode বাছে', en: 'Selects mode' }, detail: { bn: 'Car / Walk / Bike', en: 'Car / Walk / Bike' } },
        { actor: { bn: 'Navigator', en: 'Navigator' }, action: { bn: 'setStrategy()', en: 'setStrategy()' }, detail: { bn: 'Strategy বদলায়', en: 'Swaps object' } },
        { actor: { bn: 'Strategy', en: 'Strategy' }, action: { bn: 'buildRoute()', en: 'buildRoute()' }, detail: { bn: 'নিজস্ব algorithm', en: 'Runs math' } },
        { actor: { bn: 'Result', en: 'Result' }, action: { bn: 'Route ফেরত', en: 'Route returned' }, detail: { bn: 'Context অপরিবর্তিত', en: 'Context untouched' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'Hardcoded routing conditional সরিয়ে interchangeable strategy object।',
        en: 'Replaces branching algorithm selection with pluggable strategy objects.',
      },
      beforeTitle: { bn: 'Before (Conditional Branches)', en: 'Before (Conditional Branches)' },
      beforeCode: `function route(mode, a, b) {
  if (mode === 'car') return \`Highway \${a}->\${b}\`;
  if (mode === 'walk') return \`Footpath \${a}->\${b}\`;
}`,
      afterTitle: { bn: 'After (Strategy)', en: 'After (Strategy)' },
      afterCode: `const nav = new Navigator(new DrivingRoute());
nav.navigate('Home', 'Airport');
nav.setStrategy(new WalkingRoute());`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: 'একই `Navigator` runtime-এ `DrivingRoute` থেকে `WalkingRoute`-এ সুইচ করতে পারে।',
          en: '`Navigator` delegates routing to whatever strategy object is currently installed.',
        },
        code: `class DrivingRoute { buildRoute(a, b) { return \`Drive: \${a} -> \${b}\`; } }
class WalkingRoute { buildRoute(a, b) { return \`Walk: \${a} -> \${b}\`; } }
class Navigator {
  constructor(strategy) { this.strategy = strategy; }
  setStrategy(s) { this.strategy = s; }
  navigate(a, b) { return this.strategy.buildRoute(a, b); }
}
const nav = new Navigator(new DrivingRoute());
console.log(nav.navigate('A', 'B'));
nav.setStrategy(new WalkingRoute());
console.log(nav.navigate('A', 'B'));`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `interface RouteStrategy` দিয়ে যেকোনো algorithm plug-in করা যায়।',
          en: 'PHP injects any `RouteStrategy` implementation into `Navigator`.',
        },
        code: `<?php
interface RouteStrategy { public function buildRoute(string $a, string $b): string; }
class DrivingRoute implements RouteStrategy {
    public function buildRoute(string $a, string $b): string { return "Drive: {$a} -> {$b}"; }
}
class Navigator {
    public function __construct(private RouteStrategy $strategy) {}
    public function navigate(string $a, string $b): string {
        return $this->strategy->buildRoute($a, $b);
    }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে function pointer (`typedef`) ই Strategy Pattern-এর সবচেয়ে স্বাভাবিক রূপ।',
          en: 'Passing a function pointer is the most idiomatic Strategy implementation in C.',
        },
        code: `#include <stdio.h>
typedef void (*RouteFn)(const char *, const char *);
void drive_route(const char *a, const char *b) { printf("Drive %s -> %s\\n", a, b); }
void walk_route(const char *a, const char *b) { printf("Walk %s -> %s\\n", a, b); }
void navigate(RouteFn strategy, const char *a, const char *b) { strategy(a, b); }`,
      },
    },
    pros: {
      bn: [
        'Runtime-এ algorithm বদলানো যায়।',
        'Algorithm-এর বিস্তারিত caller থেকে আলাদা থাকে।',
        'Inheritance-এর বদলে composition ব্যবহার করে ও OCP মানে।',
      ],
      en: [
        'Swaps algorithms cleanly at runtime.',
        'Isolates algorithm details from calling code.',
        'Replaces inheritance with composition and follows OCP.',
      ],
    },
    cons: {
      bn: ['কয়েকটি algorithm থাকলে ও সেগুলো খুব কম বদলালে অতিরিক্ত class জমে যেতে পারে।'],
      en: ['Adds extra classes when you have only a couple of rarely changing algorithms.'],
    },
    whenToUse: {
      bn: 'যখন একই কাজ করার একাধিক algorithm দরকার এবং runtime-এ সেগুলো swap করতে চাও।',
      en: 'Use it when multiple interchangeable algorithms solve the same task.',
    },
    commonMistakes: {
      bn: ['JavaScript-এ যেখানে simple function/callback দিলেই চলে সেখানে অকারণে boilerplate class বানানো।'],
      en: ['Writing heavy boilerplate classes when a simple function callback works cleanly in JS.'],
    },
    keyTakeaway: {
      bn: 'Algorithm আলাদা করো, একটি interface দাও—runtime-এ Strategy swap করা সহজ হবে।',
      en: 'Wrap interchangeable algorithms behind one Strategy interface so you can swap them freely.',
    },
    relatedSlugs: ['state', 'bridge', 'decorator', 'template-method'],
  },

  {
    slug: 'template-method',
    number: 21,
    category: 'behavioral',
    name: { bn: 'Template Method', en: 'Template Method' },
    shortSummary: {
      bn: 'Superclass-এ algorithm-এর মূল কাঠামো (skeleton) ঠিক করে দেয় এবং subclass-কে নির্দিষ্ট ধাপ override করতে দেয়।',
      en: 'Defines an algorithm skeleton in a superclass while letting subclasses override specific steps.',
    },
    whatIsIt: {
      bn: 'Template Method একটি algorithm-কে কতগুলো ধাপে ভাগ করে parent class-এ তাদের ক্রম নির্দিষ্ট রাখে। Subclass মূল ক্রম না বদলেই শুধু দরকারি ধাপগুলো নিজের মতো লেখে।',
      en: 'Template Method breaks an algorithm into steps inside a base class and fixes their execution order. Subclasses customize specific steps without altering the overall skeleton.',
    },
    problem: {
      bn: 'একটি data-mining app PDF, DOC ও CSV ফাইল পড়ে বিশ্লেষণ করে। প্রতিটি class-এ ফাইল open, parse, analyze, ও report—একই ধাপগুলো বারবার copy-paste করতে হয়।',
      en: 'Mining PDF, DOC, and CSV files repeats the same workflow—open, extract, parse, analyze, report—with duplicate scaffolding across every class.',
    },
    whyNeeded: {
      bn: 'Common ধাপ ও ক্রম parent class-এ তুলে আনলে duplication কমে এবং শুধু ভিন্ন অংশটুকু subclass-এ লিখতে হয়।',
      en: 'Pulling shared steps and ordering into the base class removes duplication while preserving safe extension points.',
    },
    howItWorks: {
      bn: [
        'Algorithm-কে পরিষ্কার ধাপে ভাগ করো।',
        'Abstract superclass-এ `templateMethod()` বানাও যা সঠিক ক্রমে ধাপগুলো চালাবে।',
        'ভিন্ন হওয়া ধাপগুলো abstract রাখো এবং optional ধাপগুলোতে default hook দাও।',
        'প্রতিটি format-এর জন্য subclass লিখে abstract ধাপগুলো পূরণ করো।',
      ],
      en: [
        'Break the algorithm into distinct, ordered steps.',
        'Add a base template method calling each step in sequence.',
        'Mark variant steps abstract and provide defaults or hooks for optional ones.',
        'Create subclasses overriding only the varying steps.',
      ],
    },
    realLifeAnalogy: {
      bn: 'একটি সাধারণ বাড়ির নকশা (architectural plan)—ভিত্তি, দেয়াল ও ছাদের ক্রম এক থাকে, কিন্তু ক্রেতার পছন্দমতো রঙ, জানালা বা বারান্দার ধাপ বদলানো যায়।',
      en: 'A standard housing blueprint keeps the structural sequence identical while letting buyers customize finishes, windows, or porches at specific extension points.',
    },
    useCases: {
      bn: [
        'Data parser/exporter যেখানে মূল pipeline এক কিন্তু format parsing আলাদা।',
        'একাধিক class-এ প্রায় একই algorithm copy-paste হয়ে থাকলে।',
      ],
      en: [
        'Document parsers or report pipelines sharing one skeleton across formats.',
        'Eliminating near-duplicate workflows across sibling classes.',
      ],
    },
    uml: {
      viewBox: '0 0 680 250',
      caption: {
        bn: 'Abstract `DataMiner` ধাপের ক্রম নিয়ন্ত্রণ করে; `PdfMiner` ও `CsvMiner` শুধু নির্দিষ্ট ধাপ override করে।',
        en: '`DataMiner` controls step order; subclasses override only the format-specific steps.',
      },
      nodes: [
        { id: 'base', x: 215, y: 20, w: 250, h: 102, stereotype: '<<abstract>>', title: 'DataMiner', fields: [], methods: ['+ mine(path)', '# extract()', '+ analyze()'] },
        { id: 'pdf', x: 120, y: 164, w: 185, h: 72, title: 'PdfMiner', fields: [], methods: ['# extract()'] },
        { id: 'csv', x: 375, y: 164, w: 185, h: 72, title: 'CsvMiner', fields: [], methods: ['# extract()'] },
      ],
      edges: [
        { from: 'pdf', to: 'base', type: 'extends' },
        { from: 'csv', to: 'base', type: 'extends' },
      ],
    },
    flow: {
      title: { bn: 'Template Pipeline ফ্লো', en: 'Template Method Pipeline Flow' },
      steps: [
        { actor: { bn: 'mine()', en: 'mine()' }, action: { bn: 'openFile()', en: 'openFile()' }, detail: { bn: 'Base step', en: 'Shared logic' } },
        { actor: { bn: 'Subclass', en: 'Subclass' }, action: { bn: 'extract()', en: 'extract()' }, detail: { bn: 'PDF বা CSV', en: 'Overridden step' } },
        { actor: { bn: 'Base', en: 'Base' }, action: { bn: 'analyze()', en: 'analyze()' }, detail: { bn: 'Shared logic', en: 'Same formula' } },
        { actor: { bn: 'Base', en: 'Base' }, action: { bn: 'close()', en: 'close()' }, detail: { bn: 'ক্রমে কোনো বদল নেই', en: 'Order preserved' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'Duplicate pipeline সরিয়ে base class-এ একক skeleton।',
        en: 'Moves duplicated pipeline steps up into one reusable base template.',
      },
      beforeTitle: { bn: 'Before (Duplicated Pipeline)', en: 'Before (Duplicated Pipeline)' },
      beforeCode: `class PdfMiner { mine() { open(); extractPdf(); analyze(); close(); } }
class CsvMiner { mine() { open(); extractCsv(); analyze(); close(); } }`,
      afterTitle: { bn: 'After (Template Method)', en: 'After (Template Method)' },
      afterCode: `class DataMiner {
  mine() { this.open(); this.extract(); this.analyze(); this.close(); }
}`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: '`DataMiner.mine()` ক্রম ধরে রাখে; `CsvMiner` ও `PdfMiner` শুধু `extract()` override করে।',
          en: '`DataMiner.mine()` defines the fixed sequence while subclasses customize `extract()`.',
        },
        code: `class DataMiner {
  mine(file) {
    const raw = this.extract(file);
    return this.analyze(raw);
  }
  extract() { throw new Error('Implement extract()'); }
  analyze(data) { return \`Analyzed: \${data}\`; }
}
class CsvMiner extends DataMiner {
  extract(file) { return \`CSV(\${file})\`; }
}
console.log(new CsvMiner().mine('sales.csv'));`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `final public function mine()` ব্যবহার করে subclass-কে মূল ক্রম বদলানো থেকে আটকানো হয়।',
          en: 'PHP marks the template method `final` so subclasses override steps without altering the order.',
        },
        code: `<?php
abstract class DataMiner {
    final public function mine(string $file): string {
        return $this->analyze($this->extract($file));
    }
    abstract protected function extract(string $file): string;
    protected function analyze(string $data): string { return "Analyzed: {$data}"; }
}
class CsvMiner extends DataMiner {
    protected function extract(string $file): string { return "CSV({$file})"; }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে common skeleton function-এর ভেতর custom `extract` function pointer কল করা হয়।',
          en: 'C mimics Template Method by invoking a callback function inside a fixed workflow function.',
        },
        code: `#include <stdio.h>
typedef const char *(*ExtractFn)(const char *);
void mine_data(const char *file, ExtractFn extract) {
    printf("Analyzed: %s\\n", extract(file));
}`,
      },
    },
    pros: {
      bn: [
        'Client কেবল নির্দিষ্ট ধাপ override করে; বাকি অংশে প্রভাব পড়ে না।',
        'Duplicate code base class-এ তুলে আনা যায়।',
      ],
      en: [
        'Lets subclasses override only specific steps without disturbing the whole algorithm.',
        'Eliminates duplicate pipeline code by pulling it into the superclass.',
      ],
    },
    cons: {
      bn: [
        'কিছু client মূল skeleton-এর মধ্যে সীমাবদ্ধ বোধ করতে পারে।',
        'অনেক ধাপ থাকলে maintenance কঠিন হয় ও LSP ভাঙার ঝুঁকি থাকে।',
      ],
      en: [
        'Some clients may feel constrained by the fixed skeleton.',
        'Many steps can complicate maintenance or risk violating LSP.',
      ],
    },
    whenToUse: {
      bn: 'যখন একাধিক class-এর workflow একই, শুধু ১-২টি ধাপ আলাদা।',
      en: 'Use it when sibling classes share the exact same workflow with minor step variations.',
    },
    commonMistakes: {
      bn: ['Template method-এর ধাপের সংখ্যা এত বাড়ানো যে subclass বানানোই কষ্টকর হয়ে পড়ে।'],
      en: ['Overloading the skeleton with too many required abstract hooks.'],
    },
    keyTakeaway: {
      bn: 'ক্রম এক রেখে শুধু ভিন্ন ধাপটুকু subclass-এ ছাড়ো—এটাই Template Method।',
      en: 'Fix the algorithm order once in the base class and customize individual steps in subclasses.',
    },
    relatedSlugs: ['factory-method', 'strategy'],
  },

  {
    slug: 'visitor',
    number: 22,
    category: 'behavioral',
    name: { bn: 'Visitor', en: 'Visitor' },
    shortSummary: {
      bn: 'যে object-গুলোর ওপর কাজ করা হবে তাদের class থেকে algorithm-কে সম্পূর্ণ আলাদা রাখে।',
      en: 'Separates algorithms from the object structures on which they operate.',
    },
    whatIsIt: {
      bn: 'Visitor Pattern নতুন behavior মূল class-এর ভেতরে না ঢুকিয়ে একটি আলাদা Visitor class-এ রাখে। প্রতিটি element একটি `accept(visitor)` method দিয়ে নিজেকে Visitor-এর কাছে তুলে ধরে (Double Dispatch)।',
      en: 'Visitor moves new operations out of element classes into a dedicated visitor object. Each element exposes an `accept(visitor)` method that routes the call back to the matching visitor method.',
    },
    problem: {
      bn: 'একটি geographic graph app-এ City, Industry ও Sightseeing node আছে। এখন পুরো graph-কে XML-এ export করতে চাইলে সব node class-এ নতুন code ঢোকাতে হবে—যা পুরোনো tested code ভেঙে দেওয়ার ঝুঁকি বাড়ায়।',
      en: 'Adding XML export to a stable graph of City, Industry, and Sightseeing nodes forces edits across every node class—risking regressions in mature code.',
    },
    whyNeeded: {
      bn: 'নতুন operation (XML export, JSON export, audit report) আলাদা Visitor class-এ লিখলে মূল node classগুলো অপরিবর্তিত থাকে।',
      en: 'Adding operations via new Visitor classes leaves stable element classes completely untouched.',
    },
    howItWorks: {
      bn: [
        'Visitor interface তৈরি করো যাতে প্রতিটি element type-এর জন্য আলাদা `visitX(elem)` method থাকবে।',
        'Element interface-এ `accept(visitor)` method যোগ করো।',
        'প্রতিটি element-এ `accept(v)` কল করবে `v.visitOwnType(this)` (double dispatch)।',
        'প্রতিটি নতুন operation-এর জন্য নতুন ConcreteVisitor বানাও।',
      ],
      en: [
        'Declare a Visitor interface with a `visitX(element)` method per element type.',
        'Add `accept(visitor)` to the Element interface.',
        'In each concrete element, implement `accept(v)` by calling `v.visitOwnType(this)`.',
        'Write a new ConcreteVisitor class for every new cross-cutting operation.',
      ],
    },
    realLifeAnalogy: {
      bn: 'একজন insurance agent প্রতিটি বিল্ডিংয়ে যান—residential building হলে medical insurance, bank হলে theft insurance, factory হলে fire insurance অফার করেন। বিল্ডিংগুলোকে নিজেদের বদলাতে হয় না।',
      en: 'An insurance agent visits each building in a neighborhood and offers a policy tailored to its type (home, bank, factory) without altering the buildings themselves.',
    },
    useCases: {
      bn: [
        'জটিল object structure বা Composite tree-এর ওপর একাধিক নতুন operation যোগ করতে।',
        'মূল class পরিষ্কার রেখে auxiliary logic (export, report, metrics) আলাদা রাখতে।',
      ],
      en: [
        'Running new operations across all elements of a complex tree or graph.',
        'Keeping auxiliary behaviors (exporting, reporting) outside stable domain classes.',
      ],
    },
    uml: {
      viewBox: '0 0 740 260',
      caption: {
        bn: 'Element `accept(visitor)` কল করলে Double Dispatch-এর মাধ্যমে সঠিক `visitX()` চলে।',
        en: 'Calling `accept(visitor)` triggers double dispatch to the matching `visit` method.',
      },
      nodes: [
        { id: 'el', x: 24, y: 24, w: 195, h: 82, stereotype: '<<interface>>', title: 'Place (Element)', fields: [], methods: ['+ accept(v: Visitor)'] },
        { id: 'city', x: 20, y: 162, w: 150, h: 72, title: 'City', fields: [], methods: ['+ accept(v)'] },
        { id: 'ind', x: 185, y: 162, w: 150, h: 72, title: 'Industry', fields: [], methods: ['+ accept(v)'] },
        { id: 'vis', x: 455, y: 24, w: 250, h: 96, stereotype: '<<interface>>', title: 'Visitor', fields: [], methods: ['+ visitCity(c)', '+ visitIndustry(i)'] },
        { id: 'xml', x: 455, y: 162, w: 250, h: 78, title: 'XmlExportVisitor', fields: [], methods: ['+ visitCity(c)', '+ visitIndustry(i)'] },
      ],
      edges: [
        { from: 'city', to: 'el', type: 'implements' },
        { from: 'ind', to: 'el', type: 'implements' },
        { from: 'xml', to: 'vis', type: 'implements' },
        { from: 'el', to: 'vis', type: 'uses', label: 'accept' },
      ],
    },
    flow: {
      title: { bn: 'Double Dispatch Visitor ফ্লো', en: 'Double Dispatch Visitor Flow' },
      steps: [
        { actor: { bn: 'Client', en: 'Client' }, action: { bn: 'place.accept(v)', en: 'place.accept(v)' }, detail: { bn: 'Node loop করে', en: 'Iterates nodes' } },
        { actor: { bn: 'City', en: 'City' }, action: { bn: 'v.visitCity(this)', en: 'v.visitCity(this)' }, detail: { bn: 'নিজেকে চিনিয়ে দেয়', en: 'Double dispatch' } },
        { actor: { bn: 'Visitor', en: 'Visitor' }, action: { bn: 'XML তৈরি করে', en: 'Exports XML' }, detail: { bn: 'Type-specific কাজ', en: 'Tailored action' } },
        { actor: { bn: 'Result', en: 'Result' }, action: { bn: 'Node অপরিবর্তিত', en: 'Nodes untouched' }, detail: { bn: 'নতুন Visitor সহজ', en: 'Easy new ops' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'সব node class-এ export logic না ঢুকিয়ে আলাদা Visitor class-এ রাখা।',
        en: 'Extracts export algorithms from every node class into one Visitor.',
      },
      beforeTitle: { bn: 'Before (Bloated Nodes)', en: 'Before (Bloated Nodes)' },
      beforeCode: `class City { toXml() {} toJson() {} toCsv() {} }
class Industry { toXml() {} toJson() {} toCsv() {} }`,
      afterTitle: { bn: 'After (Visitor)', en: 'After (Visitor)' },
      afterCode: `places.map((p) => p.accept(new XmlExportVisitor()));`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: 'প্রতিটি node `accept(visitor)` দিয়ে নিজেকে সঠিক `visit` method-এ পাঠায়।',
          en: 'Each node routes `accept(visitor)` to the matching visitor method.',
        },
        code: `class City {
  constructor(name) { this.name = name; }
  accept(visitor) { return visitor.visitCity(this); }
}
class Industry {
  constructor(name) { this.name = name; }
  accept(visitor) { return visitor.visitIndustry(this); }
}
class XmlExportVisitor {
  visitCity(c) { return \`<city>\${c.name}</city>\`; }
  visitIndustry(i) { return \`<industry>\${i.name}</industry>\`; }
}
const xml = new XmlExportVisitor();
console.log([new City('Dhaka'), new Industry('Tech')].map((x) => x.accept(xml)));`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `Visitor` interface type safety নিশ্চিত করে প্রতিটি element-এর জন্য।',
          en: 'PHP enforces explicit `visitCity`/`visitIndustry` methods on every Visitor.',
        },
        code: `<?php
interface Visitor {
    public function visitCity(City $c): string;
    public function visitIndustry(Industry $i): string;
}
class City {
    public function __construct(public string $name) {}
    public function accept(Visitor $v): string { return $v->visitCity($this); }
}
class XmlExportVisitor implements Visitor {
    public function visitCity(City $c): string { return "<city>{$c->name}</city>"; }
    public function visitIndustry(Industry $i): string { return "<industry>{$i->name}</industry>"; }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে tagged struct ও `switch` অথবা visitor struct function pointer দিয়ে dispatch করা হয়।',
          en: 'C dispatches based on a node tag to the matching callback in a Visitor struct.',
        },
        code: `#include <stdio.h>
typedef enum { NODE_CITY, NODE_INDUSTRY } NodeKind;
typedef struct { NodeKind kind; const char *name; } Place;
void xml_visit(const Place *p) {
    if (p->kind == NODE_CITY) printf("<city>%s</city>\\n", p->name);
    else printf("<industry>%s</industry>\\n", p->name);
}`,
      },
    },
    pros: {
      bn: [
        'OCP: মূল element class না বদলেই নতুন operation যোগ করা যায়।',
        'SRP: একই behavior-এর সব সংস্করণ একটি Visitor class-এ থাকে।',
        'Tree ঘুরে যাওয়ার সময় Visitor তথ্য জমা করতে পারে।',
      ],
      en: [
        'Open/Closed Principle: add new operations without editing element classes.',
        'Single Responsibility Principle: groups related behavior versions inside one class.',
        'Can accumulate state while traversing complex object structures.',
      ],
    },
    cons: {
      bn: [
        'Element hierarchy-তে নতুন class যোগ হলে সব Visitor আপডেট করতে হয়।',
        'Private field access পেতে সমস্যা হতে পারে।',
      ],
      en: [
        'Adding a new element class forces updates across every Visitor.',
        'Visitors may lack access to private fields inside elements.',
      ],
    },
    whenToUse: {
      bn: 'যখন element classগুলো স্থিতিশীল (খুব কম বদলায়) কিন্তু নতুন operation বারবার যোগ করতে হয়।',
      en: 'Use it when your element hierarchy rarely changes, yet new operations appear frequently.',
    },
    commonMistakes: {
      bn: ['নতুন node type ঘন ঘন যোগ হয় এমন hierarchy-তে Visitor ব্যবহার করা।'],
      en: ['Applying Visitor to hierarchies where new element types are added often.'],
    },
    keyTakeaway: {
      bn: 'Element স্থিতিশীল রেখে নতুন কাজ Visitor class-এ সরাও—মূল tree পরিষ্কার থাকবে।',
      en: 'Move new cross-cutting operations into a Visitor when your element classes stay stable.',
    },
    relatedSlugs: ['composite', 'iterator', 'command'],
  },
];
