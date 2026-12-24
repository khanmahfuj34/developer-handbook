export const STRUCTURAL_PATTERNS = [
  {
    slug: 'adapter',
    number: 6,
    category: 'structural',
    name: { bn: 'Adapter', en: 'Adapter' },
    shortSummary: {
      bn: 'অসামঞ্জস্যপূর্ণ interface-এর দুটি object-কে একসাথে কাজ করতে সাহায্য করে (একটি wrapper হিসেবে)।',
      en: 'Allows objects with incompatible interfaces to collaborate through a translation wrapper.',
    },
    whatIsIt: {
      bn: 'Adapter হলো একটি Structural Pattern যা একটি object-এর interface-কে অনুবাদ করে অন্য একটি object-এর বোঝার মতো format-এ রূপান্তর করে। মূল class দুটিকে না বদলেই তাদের মধ্যে সেতুবন্ধন তৈরি হয়।',
      en: 'Adapter wraps an existing object and translates its interface into the format expected by client code, letting incompatible components work together without modifying either side.',
    },
    problem: {
      bn: 'একটি stock market app XML format-এ data ডাউনলোড করে দেখায়। পরে তুমি একটি 3rd-party analytics library যুক্ত করতে চাইলে—কিন্তু সেটি শুধু JSON নেয়। Library-টির source code তোমার হাতে নেই, আবার পুরো app বদলানোও ঝুঁকিপূর্ণ।',
      en: 'Your stock-monitoring app works with XML data, and you want to integrate a smart third-party analytics library that only accepts JSON. Changing the library is impossible and rewriting your app is risky.',
    },
    whyNeeded: {
      bn: 'ব্যবসায়িক logic-এর ভেতরে data conversion মিশিয়ে দিলে কোড নোংরা হয়। Adapter অনুবাদের কাজটিকে একটি আলাদা wrapper-এ আটকে রাখে।',
      en: 'Mixing conversion logic into core business code hurts clarity. Adapter isolates interface translation inside a single wrapper class.',
    },
    howItWorks: {
      bn: [
        'কোন দুটি class incompatible তা চিহ্নিত করো: client-এর interface আর 3rd-party/legacy service।',
        'Client interface মেনে চলে এমন একটি Adapter class তৈরি করো।',
        'Adapter-এর ভেতর service object-এর reference রাখো (composition)।',
        'Client method-এর ভেতর data convert করে wrapped service-এ call পাঠাও।',
      ],
      en: [
        'Identify the incompatible pair: your client interface and the target service.',
        'Create an Adapter class implementing the client-expected interface.',
        'Store a reference to the wrapped service inside the adapter (composition).',
        'Translate incoming data/calls in the adapter and forward them to the service.',
      ],
    },
    realLifeAnalogy: {
      bn: 'US থেকে ইউরোপে গেলে তোমার ল্যাপটপের US plug জার্মান socket-এ ঢোকে না। একটি power plug adapter মাঝে লাগালেই দুটো একসাথে কাজ করে।',
      en: 'When traveling from the US to Europe, a US laptop plug does not fit a German socket. A travel power adapter bridges the two incompatible shapes without rewiring either.',
    },
    useCases: {
      bn: [
        'Legacy class বা 3rd-party library-র interface তোমার app-এর সাথে না মিললে।',
        'একাধিক existing subclass-এ একই missing functionality যোগ করতে না চাইলে।',
      ],
      en: [
        'When integrating a legacy or third-party class whose interface does not match your code.',
        'When reusing subclasses that lack a shared method you cannot add directly.',
      ],
    },
    uml: {
      viewBox: '0 0 760 250',
      caption: {
        bn: 'Client শুধু Target interface জানে; Adapter call অনুবাদ করে Adaptee-তে পাঠায়।',
        en: 'Client talks to the Target interface; Adapter translates requests and delegates to Adaptee.',
      },
      nodes: [
        { id: 'client', x: 20, y: 36, w: 150, h: 74, title: 'Client', fields: [], methods: ['+ analyze(data)'] },
        { id: 'target', x: 245, y: 24, w: 190, h: 86, stereotype: '<<interface>>', title: 'XmlAnalyzer', fields: [], methods: ['+ analyzeXml(xml)'] },
        { id: 'adapt', x: 245, y: 154, w: 195, h: 82, title: 'XmlToJsonAdapter', fields: ['- service: JsonLib'], methods: ['+ analyzeXml(xml)'] },
        { id: 'svc', x: 525, y: 154, w: 205, h: 82, title: 'JsonAnalyticsLib', fields: [], methods: ['+ analyzeJson(json)'] },
      ],
      edges: [
        { from: 'client', to: 'target', type: 'uses' },
        { from: 'adapt', to: 'target', type: 'implements' },
        { from: 'adapt', to: 'svc', type: 'has', label: 'wraps' },
      ],
    },
    flow: {
      title: { bn: 'XML → JSON Adapter ফ্লো', en: 'XML-to-JSON Translation Flow' },
      steps: [
        { actor: { bn: 'App', en: 'App' }, action: { bn: 'XML data পাঠায়', en: 'Sends XML' }, detail: { bn: 'analyzeXml()', en: 'analyzeXml()' } },
        { actor: { bn: 'Adapter', en: 'Adapter' }, action: { bn: 'JSON-এ রূপান্তর', en: 'Converts format' }, detail: { bn: 'XML → JSON', en: 'XML → JSON' } },
        { actor: { bn: '3rd-party Lib', en: '3rd-party Lib' }, action: { bn: 'analyzeJson()', en: 'analyzeJson()' }, detail: { bn: 'Analysis চালায়', en: 'Runs analytics' } },
        { actor: { bn: 'App', en: 'App' }, action: { bn: 'ফলাফল পায়', en: 'Gets result' }, detail: { bn: 'App বদলাতে হয়নি', en: 'App stays unchanged' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'Business code-এ conversion logic না রেখে Adapter wrapper-এ রাখা হয়েছে।',
        en: 'Moves translation logic out of caller code into a reusable adapter class.',
      },
      beforeTitle: { bn: 'Before (Scattered Conversion)', en: 'Before (Scattered Conversion)' },
      beforeCode: `const json = convertXmlToJson(stockXml);
// Repeated everywhere analyticsLib is called
analyticsLib.analyzeJson(json);`,
      afterTitle: { bn: 'After (Adapter)', en: 'After (Adapter)' },
      afterCode: `const analyzer = new XmlToJsonAdapter(analyticsLib);
analyzer.analyzeXml(stockXml);`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: 'Legacy XML caller ও JSON analytics library-র মাঝে `XmlToJsonAdapter` কাজ করে।',
          en: '`XmlToJsonAdapter` wraps the JSON library so existing XML-oriented callers keep working.',
        },
        code: `class JsonAnalyticsLib {
  analyzeJson(data) { return \`Analyzed JSON price: \${data.price}\`; }
}
class XmlToJsonAdapter {
  constructor(jsonLib) { this.jsonLib = jsonLib; }
  analyzeXml(xml) {
    const match = xml.match(/<price>(\\d+)<\\/price>/);
    const jsonData = { price: Number(match ? match[1] : 0) };
    return this.jsonLib.analyzeJson(jsonData);
  }
}
const adapter = new XmlToJsonAdapter(new JsonAnalyticsLib());
console.log(adapter.analyzeXml('<stock><price>250</price></stock>'));`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `implements XmlAnalyzer` দিয়ে client contract মেনে incompatible service wrap করা হয়।',
          en: 'PHP implements the expected `XmlAnalyzer` interface while delegating to `JsonAnalyticsLib`.',
        },
        code: `<?php
interface XmlAnalyzer {
    public function analyzeXml(string $xml): string;
}
class JsonAnalyticsLib {
    public function analyzeJson(array $data): string {
        return 'Analyzed JSON price: ' . $data['price'];
    }
}
class XmlToJsonAdapter implements XmlAnalyzer {
    public function __construct(private JsonAnalyticsLib $lib) {}
    public function analyzeXml(string $xml): string {
        $obj = simplexml_load_string($xml);
        return $this->lib->analyzeJson(['price' => (int)$obj->price]);
    }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে adapter struct ও wrapper function দিয়ে এক signature-কে অন্য function-এ রূপান্তর করা হয়।',
          en: 'C wraps an incompatible function behind a shim matching the expected callback signature.',
        },
        code: `#include <stdio.h>
void json_analyze(int price) { printf("JSON price: %d\\n", price); }
void xml_adapter_analyze(int xml_price) {
    /* parse/convert XML value to JSON representation */
    json_analyze(xml_price);
}`,
      },
    },
    pros: {
      bn: [
        'Single Responsibility Principle: data/interface রূপান্তর মূল business logic থেকে আলাদা থাকে।',
        'Open/Closed Principle: client code না ভেঙে নতুন adapter যোগ করা যায়।',
      ],
      en: [
        'Single Responsibility Principle: keeps conversion code outside primary business logic.',
        'Open/Closed Principle: add new adapters without breaking existing clients.',
      ],
    },
    cons: {
      bn: ['নতুন interface ও class বাড়ায়; কখনো সরাসরি service class আপডেট করা সহজতর হয়।'],
      en: ['Adds extra wrapper classes; sometimes editing the target service directly is simpler.'],
    },
    whenToUse: {
      bn: 'যখন legacy বা 3rd-party library-র code বদলানো যায় না কিন্তু তোমার app-এর interface-এর সাথে মিলিয়ে চালাতে হয়।',
      en: 'Use it when connecting to incompatible external or legacy APIs that you cannot modify.',
    },
    commonMistakes: {
      bn: [
        'নিজের নতুন দুটি class-এর মধ্যে শুধু ভুল design ঢাকতে Adapter বসানো।',
        'Adapter-কে Facade-এর সাথে গুলিয়ে ফেলা (Adapter interface বদলায়, Facade সহজ করে)।',
      ],
      en: [
        'Using Adapter to patch mismatched classes you own and can cleanly refactor.',
        'Confusing Adapter (interface conversion) with Facade (subsystem simplification).',
      ],
    },
    keyTakeaway: {
      bn: 'Incompatible interface বদলাতে মূল কোড ভাঙবে না—মাঝে একটি Adapter বসিয়ে অনুবাদ করো।',
      en: 'Wrap incompatible interfaces with an Adapter instead of rewriting either side.',
    },
    relatedSlugs: ['bridge', 'decorator', 'proxy', 'facade'],
  },

  {
    slug: 'bridge',
    number: 7,
    category: 'structural',
    name: { bn: 'Bridge', en: 'Bridge' },
    shortSummary: {
      bn: 'বড় class hierarchy-কে Abstraction ও Implementation—দুটি স্বাধীন অংশে ভাগ করে যেন আলাদাভাবে বাড়ানো যায়।',
      en: 'Splits a class hierarchy into independent abstraction and implementation layers that evolve separately.',
    },
    whatIsIt: {
      bn: 'Bridge Pattern inheritance-এর বদলে composition ব্যবহার করে। একটি বিশাল class-কে দুটি স্বাধীন hierarchy-তে ভাগ করে: Abstraction (কন্ট্রোল লেয়ার, যেমন Remote) এবং Implementation (আসল কাজ, যেমন TV বা Radio)।',
      en: 'Bridge favors composition over inheritance by separating an abstraction (control interface, such as a Remote) from its implementation (platform/device, such as TV or Radio) so each hierarchy grows independently.',
    },
    problem: {
      bn: 'ধরো `Shape` class-এ `Circle` ও `Square` আছে। এখন `Red` ও `Blue` রঙ যোগ করতে গেলে ৪টি subclass (`RedCircle`, `BlueCircle`, `RedSquare`, `BlueSquare`) লাগে। নতুন ১টি shape আর ১টি রঙ যোগ করলেই class সংখ্যা গুণিতকভাবে বিস্ফোরিত হয়।',
      en: 'Extending `Shape` with both forms (`Circle`, `Square`) and colors (`Red`, `Blue`) causes combinatorial subclass growth (`RedCircle`, `BlueSquare`, etc.) every time a new shape or color appears.',
    },
    whyNeeded: {
      bn: 'একাধিক স্বাধীন dimension (যেমন Shape × Color বা Remote × Device) inheritance-এ আটকালে hierarchy জটিল হয়। Bridge দুটি অংশকে composition দিয়ে যুক্ত করে class বিস্ফোরণ থামায়।',
      en: 'When a class varies across multiple independent dimensions, inheritance multiplies subclasses. Bridge connects those dimensions through a reference instead.',
    },
    howItWorks: {
      bn: [
        'দুটি স্বাধীন dimension আলাদা করো (Abstraction বনাম Implementation)।',
        'Implementation interface তৈরি করো (যেমন `Device` যাতে `setVolume()`, `enable()` আছে)।',
        'Abstraction class-এ Implementation-এর একটি reference রাখো (এটাই bridge)।',
        'প্রতিটি platform/device-এর জন্য ConcreteImplementation বানাও এবং Abstraction স্বাধীনভাবে extend করো।',
      ],
      en: [
        'Identify the two orthogonal dimensions (abstraction vs. implementation).',
        'Define an Implementation interface with primitive operations.',
        'Store a reference to that Implementation inside the Abstraction class.',
        'Extend both hierarchies independently without combining them in subclasses.',
      ],
    },
    realLifeAnalogy: {
      bn: 'একটি Remote Control (Abstraction) আর একটি TV/Radio (Implementation) আলাদা। তুমি একই বেসিক রিমোট দিয়ে ভিন্ন ডিভাইস চালাতে পারো, আবার Advanced Remote (mute বাটনসহ) দিয়েও একই ডিভাইস চালাতে পারো।',
      en: 'A Remote Control (abstraction) and the TV/Radio (implementation) evolve independently: you can upgrade to an advanced remote with mute while using the same TV, or swap the TV brand while keeping the remote.',
    },
    useCases: {
      bn: [
        'একটি monolithic class যা একাধিক platform/DB driver-এ কাজ করে সেটিকে ভাগ করতে।',
        'একাধিক স্বাধীন dimension-এ (UI × OS, Remote × Device) class extend করতে।',
        'Runtime-এ implementation পরিবর্তন করতে চাইলে।',
      ],
      en: [
        'Splitting monolithic classes that have multiple variants (such as database drivers).',
        'Extending a class across several independent orthogonal dimensions.',
        'Switching implementations at runtime by swapping the bridged reference.',
      ],
    },
    uml: {
      viewBox: '0 0 740 280',
      caption: {
        bn: 'Remote (Abstraction) একটি Device (Implementation) reference ধরে রাখে—দুই দিক স্বাধীনভাবে extend হয়।',
        en: 'Remote holds a reference to Device; both hierarchies expand without multiplying subclasses.',
      },
      nodes: [
        { id: 'rem', x: 30, y: 24, w: 210, h: 96, title: 'Remote', fields: ['- device: Device'], methods: ['+ togglePower()', '+ volumeUp()'] },
        { id: 'adv', x: 30, y: 176, w: 210, h: 78, title: 'AdvancedRemote', fields: [], methods: ['+ mute()'] },
        { id: 'dev', x: 455, y: 24, w: 230, h: 96, stereotype: '<<interface>>', title: 'Device', fields: [], methods: ['+ isEnabled()', '+ setVolume(v)'] },
        { id: 'tv', x: 415, y: 176, w: 145, h: 78, title: 'TV', fields: ['volume'], methods: ['+ setVolume(v)'] },
        { id: 'radio', x: 580, y: 176, w: 145, h: 78, title: 'Radio', fields: ['volume'], methods: ['+ setVolume(v)'] },
      ],
      edges: [
        { from: 'rem', to: 'dev', type: 'has', label: 'bridge' },
        { from: 'adv', to: 'rem', type: 'extends' },
        { from: 'tv', to: 'dev', type: 'implements' },
        { from: 'radio', to: 'dev', type: 'implements' },
      ],
    },
    flow: {
      title: { bn: 'Remote → Device Bridge ফ্লো', en: 'Remote-to-Device Bridge Flow' },
      steps: [
        { actor: { bn: 'User', en: 'User' }, action: { bn: 'mute() চাপে', en: 'Calls mute()' }, detail: { bn: 'AdvancedRemote', en: 'On AdvancedRemote' } },
        { actor: { bn: 'Abstraction', en: 'Abstraction' }, action: { bn: 'Bridge delegate', en: 'Delegates call' }, detail: { bn: 'device.setVolume(0)', en: 'device.setVolume(0)' } },
        { actor: { bn: 'Device', en: 'Device' }, action: { bn: 'বাস্তব কাজ করে', en: 'Updates state' }, detail: { bn: 'TV বা Radio', en: 'TV or Radio' } },
        { actor: { bn: 'Result', en: 'Result' }, action: { bn: '২ দিক স্বাধীন', en: 'Independent growth' }, detail: { bn: 'নতুন TV/Remote সহজ', en: 'Add TV or Remote easily' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'Cartesian product subclass (`RedCircle`, `BlueSquare`) এর বদলে composition bridge।',
        en: 'Replaces exponential subclass combinations with a single bridged reference.',
      },
      beforeTitle: { bn: 'Before (Class Explosion)', en: 'Before (Class Explosion)' },
      beforeCode: `class RedCircle extends Shape {}
class BlueCircle extends Shape {}
class RedSquare extends Shape {}
class BlueSquare extends Shape {}`,
      afterTitle: { bn: 'After (Bridge)', en: 'After (Bridge)' },
      afterCode: `class Shape {
  constructor(color) { this.color = color; }
}
class Circle extends Shape {}
const c = new Circle(new RedColor());`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: '`Remote` ও `AdvancedRemote` যেকোনো `Device` implementation (`TV`, `Radio`) চালাতে পারে।',
          en: '`Remote` subclasses operate any `Device` object through the bridged reference.',
        },
        code: `class TV {
  constructor() { this.volume = 30; }
  setVolume(v) { this.volume = v; }
  status() { return \`TV vol: \${this.volume}\`; }
}
class Remote {
  constructor(device) { this.device = device; }
  volumeUp() { this.device.setVolume(this.device.volume + 10); }
}
class AdvancedRemote extends Remote {
  mute() { this.device.setVolume(0); }
}
const tv = new TV();
const remote = new AdvancedRemote(tv);
remote.volumeUp();
console.log(tv.status()); // TV vol: 40
remote.mute();
console.log(tv.status()); // TV vol: 0`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `Remote` constructor-এ `Device` interface inject করে দুই hierarchy আলাদা রাখা হয়।',
          en: 'PHP injects the `Device` interface into `Remote`, keeping both trees independent.',
        },
        code: `<?php
interface Device {
    public function setVolume(int $percent): void;
    public function getVolume(): int;
}
class TV implements Device {
    private int $volume = 30;
    public function setVolume(int $p): void { $this->volume = $p; }
    public function getVolume(): int { return $this->volume; }
}
class Remote {
    public function __construct(protected Device $device) {}
    public function volumeUp(): void {
        $this->device->setVolume($this->device->getVolume() + 10);
    }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে `Remote` struct-এ `Device *` pointer রেখে runtime-এ ডিভাইস বদলানো যায়।',
          en: 'C holds a `Device *` pointer inside `Remote` to separate control logic from device drivers.',
        },
        code: `#include <stdio.h>
typedef struct { void (*set_volume)(int); } Device;
typedef struct { const Device *device; } Remote;

void tv_volume(int v) { printf("TV volume -> %d\\n", v); }
void remote_mute(const Remote *r) { r->device->set_volume(0); }`,
      },
    },
    pros: {
      bn: [
        'Platform-independent class ও app তৈরি করা যায়।',
        'Client উচ্চ-স্তরের abstraction-এর সাথে কাজ করে; platform detail লুকানো থাকে।',
        'Open/Closed ও Single Responsibility Principle মানে।',
      ],
      en: [
        'Builds platform-independent classes and applications.',
        'Keeps client code talking to high-level abstractions.',
        'Supports Open/Closed and Single Responsibility Principles.',
      ],
    },
    cons: {
      bn: ['খুব cohesive বা একক ছোট class-এ প্রয়োগ করলে অকারণে জটিলতা বাড়ে।'],
      en: ['Can make highly cohesive, simple classes unnecessarily complicated.'],
    },
    whenToUse: {
      bn: 'যখন দুই বা ততোধিক স্বাধীন dimension একসাথে বাড়তে থাকে (নতুন feature ও নতুন platform)।',
      en: 'Use it when a concept grows along two or more independent axes simultaneously.',
    },
    commonMistakes: {
      bn: [
        'Adapter-এর সাথে গুলিয়ে ফেলা—Adapter পরে অসামঞ্জস্য মেরামত করে; Bridge শুরুতেই আলাদা নকশা করে।',
      ],
      en: ['Confusing Bridge (up-front separation) with Adapter (retrofitting incompatible APIs).'],
    },
    keyTakeaway: {
      bn: 'দুই দিকে subclass গুণিতকভাবে বাড়তে দেখলে Bridge দিয়ে আলাদা করে composition-এ জুড়ে দাও।',
      en: 'When subclass combinations multiply along two axes, split them with a Bridge.',
    },
    relatedSlugs: ['adapter', 'strategy', 'state', 'abstract-factory'],
  },

  {
    slug: 'composite',
    number: 8,
    category: 'structural',
    name: { bn: 'Composite', en: 'Composite' },
    shortSummary: {
      bn: 'Object-গুলোকে tree structure-এ সাজিয়ে একক object ও পুরো group-কে একইভাবে handle করতে দেয়।',
      en: 'Composes objects into tree structures so clients treat individual objects and groups uniformly.',
    },
    whatIsIt: {
      bn: 'Composite Pattern-এ একটি পাতা (leaf, যেমন Product) এবং একটি কনটেইনার (box, যার ভেতর Product বা আরও ছোট Box থাকে) একই common interface মেনে চলে। ফলে client recursiveভাবে পুরো গাছের দাম বা কাজ একই মেথডে বের করতে পারে।',
      en: 'Composite gives both simple leaf elements (like a Product) and container elements (like a Box holding items or nested Boxes) the exact same interface, enabling uniform recursive traversal.',
    },
    problem: {
      bn: 'একটি অর্ডারে একাধিক Box থাকতে পারে এবং প্রতিটি Box-এর ভেতরে Product বা আরও ছোট Box থাকতে পারে। পুরো অর্ডারের দাম বের করতে client যদি সব nested level manually চেক করে, কোড ভীষণ জটিল হয়ে যাবে।',
      en: 'Orders often contain nested Boxes of Products and smaller Boxes. Checking types and nesting depth manually in client code quickly breaks down.',
    },
    whyNeeded: {
      bn: 'একই `getPrice()` method পাতা ও বাক্স দুটোতেই থাকলে client না ভেবেই যেকোনো গভীরতার tree হিসাব করতে পারে।',
      en: 'Giving leaves and containers a shared `getPrice()` operation lets clients calculate totals recursively across arbitrary tree depths.',
    },
    howItWorks: {
      bn: [
        'Model-টি tree হিসেবে প্রকাশ করা যায় কি না নিশ্চিত করো।',
        'Component interface তৈরি করো (যেমন `OrderComponent` যাতে `getPrice()` আছে)।',
        'Leaf class বানাও যা সরাসরি নিজের মান ফেরত দেয়।',
        'Container class বানাও যা child array রাখে এবং প্রতিটি child-এর `getPrice()` যোগ করে ফেরত দেয়।',
      ],
      en: [
        'Confirm your domain naturally forms a tree of simple items and containers.',
        'Declare a shared Component interface (`getPrice()`).',
        'Implement Leaf classes doing the concrete work directly.',
        'Implement Container classes holding children and delegating recursively to them.',
      ],
    },
    realLifeAnalogy: {
      bn: 'সেনাবাহিনীর কাঠামো: Army → Division → Brigade → Platoon → Squad → Soldier। ওপর থেকে একটি আদেশ দিলে সেটি পুরো tree বেয়ে নিচের প্রতিটি সৈনিক পর্যন্ত পৌঁছে যায়।',
      en: 'Military hierarchies mirror Composite: orders flow uniformly from Army down through Divisions, Brigades, Squads, and individual Soldiers.',
    },
    useCases: {
      bn: [
        'Tree-like structure (file system folders/files, UI component trees, order boxes)।',
        'Client code যেন simple item ও complex group-কে একইভাবে handle করতে পারে।',
      ],
      en: [
        'Implementing tree-like structures (files/folders, UI widgets, nested boxes).',
        'When clients should treat leaf items and complex nested containers identically.',
      ],
    },
    uml: {
      viewBox: '0 0 700 280',
      caption: {
        bn: 'Product (Leaf) ও Box (Composite) উভয়ই একই `OrderItem` interface মেনে চলে।',
        en: 'Both Product (Leaf) and Box (Composite) implement the shared `OrderItem` interface.',
      },
      nodes: [
        { id: 'client', x: 20, y: 36, w: 145, h: 70, title: 'Client', fields: [], methods: ['+ checkout(item)'] },
        { id: 'comp', x: 255, y: 24, w: 200, h: 82, stereotype: '<<interface>>', title: 'OrderItem', fields: [], methods: ['+ getPrice(): number'] },
        { id: 'leaf', x: 165, y: 174, w: 165, h: 80, title: 'Product', fields: ['- price'], methods: ['+ getPrice()'] },
        { id: 'box', x: 385, y: 174, w: 225, h: 90, title: 'Box', fields: ['- children: OrderItem[]'], methods: ['+ add(item)', '+ getPrice()'] },
      ],
      edges: [
        { from: 'client', to: 'comp', type: 'uses' },
        { from: 'leaf', to: 'comp', type: 'implements' },
        { from: 'box', to: 'comp', type: 'implements' },
        { from: 'box', to: 'comp', type: 'has', label: 'children' },
      ],
    },
    flow: {
      title: { bn: 'Recursive Tree Price ফ্লো', en: 'Recursive Tree Evaluation Flow' },
      steps: [
        { actor: { bn: 'Root Box', en: 'Root Box' }, action: { bn: 'getPrice()', en: 'getPrice()' }, detail: { bn: 'Children loop করে', en: 'Iterates children' } },
        { actor: { bn: 'Product', en: 'Product' }, action: { bn: 'সরাসরি price দেয়', en: 'Returns price' }, detail: { bn: 'Leaf node', en: 'Base case' } },
        { actor: { bn: 'Sub Box', en: 'Sub Box' }, action: { bn: 'আবার recurse', en: 'Recurses deeper' }, detail: { bn: 'ভেতরের items যোগ', en: 'Sums inner items' } },
        { actor: { bn: 'Total', en: 'Total' }, action: { bn: 'মোট মূল্য ফেরত', en: 'Returns sum' }, detail: { bn: 'একই call-এ সমাধান', en: 'Uniform interface' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'Type check ও nested loop-এর বদলে uniform recursive `getPrice()`।',
        en: 'Replaces manual type checks and nested loops with uniform recursive delegation.',
      },
      beforeTitle: { bn: 'Before (Manual Type Checks)', en: 'Before (Manual Type Checks)' },
      beforeCode: `function calcTotal(node) {
  if (node.kind === 'product') return node.price;
  return node.items.reduce((s, x) => s + calcTotal(x), 0);
}`,
      afterTitle: { bn: 'After (Composite)', en: 'After (Composite)' },
      afterCode: `// Both Product and Box implement getPrice()
const total = rootBox.getPrice();`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: 'একই `getPrice()` interface-এ single Product ও nested Box হিসাব করা হয়।',
          en: '`Product` and `Box` share `getPrice()`, so nesting works cleanly to any depth.',
        },
        code: `class Product {
  constructor(price) { this.price = price; }
  getPrice() { return this.price; }
}
class Box {
  constructor(children = []) { this.children = children; }
  add(item) { this.children.push(item); }
  getPrice() { return this.children.reduce((sum, c) => sum + c.getPrice(), 0); }
}
const smallBox = new Box([new Product(100), new Product(150)]);
const bigBox = new Box([smallBox, new Product(500)]);
console.log(bigBox.getPrice()); // 750`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `OrderItem` interface দিয়ে `Product` ও `Box` উভয়কে polymorphic array-তে রাখা হয়।',
          en: 'PHP enforces `OrderItem` across both leaves and containers for clean recursive sums.',
        },
        code: `<?php
interface OrderItem { public function getPrice(): int; }
class Product implements OrderItem {
    public function __construct(private int $price) {}
    public function getPrice(): int { return $this->price; }
}
class Box implements OrderItem {
    /** @param OrderItem[] $items */
    public function __construct(private array $items = []) {}
    public function getPrice(): int {
        return array_sum(array_map(fn(OrderItem $i) => $i->getPrice(), $this->items));
    }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে function pointer যুক্ত node struct ও child array দিয়ে recursive tree price বের করা হয়।',
          en: 'C models composite trees using node structs carrying a `get_price` pointer and child links.',
        },
        code: `#include <stdio.h>
typedef struct Node {
    int price;
    struct Node **children;
    int child_count;
} Node;

int node_price(const Node *n) {
    if (n->child_count == 0) return n->price;
    int sum = 0;
    for (int i = 0; i < n->child_count; i++) sum += node_price(n->children[i]);
    return sum;
}`,
      },
    },
    pros: {
      bn: [
        'জটিল tree structure polymorphism ও recursion দিয়ে সহজে handle করা যায়।',
        'Open/Closed Principle: পুরোনো code না ভেঙে নতুন element type যোগ করা যায়।',
      ],
      en: [
        'Simplifies working with complex trees via polymorphism and recursion.',
        'Open/Closed Principle: introduce new element types without altering existing callers.',
      ],
    },
    cons: {
      bn: ['খুব ভিন্ন ধরনের class-এর জন্য একটি common interface বানানো কঠিন হতে পারে।'],
      en: ['Can be hard to define one common interface when component types differ significantly.'],
    },
    whenToUse: {
      bn: 'যখন data কাঠামো স্বাভাবিকভাবেই একটি tree (যেমন UI tree, file/folder, nested menus)।',
      en: 'Use it whenever your core domain model naturally forms a tree.',
    },
    commonMistakes: {
      bn: [
        'Tree-না-হওয়া সাধারণ list-এ জোর করে Composite বসিয়ে over-generalization করা।',
      ],
      en: ['Forcing Composite onto flat lists that have no real hierarchy.'],
    },
    keyTakeaway: {
      bn: 'Tree structure হলে Leaf ও Container-কে একই interface দাও—এক কল-এ পুরো গাছ কাজ করবে।',
      en: 'Give leaves and containers the same interface so recursion handles trees cleanly.',
    },
    relatedSlugs: ['builder', 'chain-of-responsibility', 'decorator', 'flyweight', 'iterator', 'visitor'],
  },

  {
    slug: 'decorator',
    number: 9,
    category: 'structural',
    name: { bn: 'Decorator', en: 'Decorator' },
    shortSummary: {
      bn: 'একটি object-কে বিশেষ wrapper object-এর ভেতর মুড়িয়ে runtime-এ নতুন behavior যোগ করে।',
      en: 'Attaches new behaviors to objects dynamically by wrapping them inside decorator objects.',
    },
    whatIsIt: {
      bn: 'Decorator হলো একটি wrapper যা মূল object-এর মতো একই interface রাখে। ফলে একটার ওপর আরেকটা decorator স্তর হিসেবে জড়ানো যায় (যেমন Email + SMS + Slack notification)।',
      en: 'A Decorator implements the same interface as the object it wraps. Because wrappers stay interchangeable with the base object, you can stack several layers dynamically at runtime.',
    },
    problem: {
      bn: 'একটি Notification library প্রথমে শুধু Email পাঠাতো। পরে SMS, Facebook ও Slack যোগ হলো। এখন কেউ Email+SMS, কেউ SMS+Slack, কেউ সবগুলো চায়। প্রতিটি combination-এর জন্য subclass বানাতে গেলে class বিস্ফোরণ ঘটে।',
      en: 'Adding SMS, Facebook, and Slack combinations to an Email `Notifier` via inheritance multiplies subclasses exponentially (`EmailAndSmsNotifier`, `SmsAndSlackNotifier`, etc.).',
    },
    whyNeeded: {
      bn: 'Inheritance static (runtime-এ বদলানো যায় না) এবং single-parent। Decorator composition দিয়ে runtime-এ একাধিক behavior যেকোনো combination-এ যোগ করতে দেয়।',
      en: 'Inheritance is static and resists mixing combinations. Decorator lets you stack behaviors freely at runtime.',
    },
    howItWorks: {
      bn: [
        'Base component ও wrapper-এর জন্য একটি common interface নিশ্চিত করো (যেমন `Notifier.send()`)।',
        'একটি BaseDecorator class বানাও যা wrapped object-এর reference রাখে ও call delegate করে।',
        'প্রতিটি অতিরিক্ত আচরণের জন্য ConcreteDecorator তৈরি করো।',
        'Client প্রয়োজন অনুযায়ী wrapper একটার ভেতর আরেকটা সাজিয়ে ব্যবহার করবে।',
      ],
      en: [
        'Define a common component interface shared by core objects and wrappers.',
        'Create a BaseDecorator holding a reference to a wrapped component and delegating calls.',
        'Write concrete decorators extending the base wrapper with extra behavior before or after delegation.',
        'Stack wrappers dynamically in client code.',
      ],
    },
    realLifeAnalogy: {
      bn: 'শীতে ঠান্ডা লাগলে সোয়েটার পরো, তার ওপর জ্যাকেট, আর বৃষ্টি হলে রেইনকোট। প্রতিটি পোশাক তোমার মূল আচরণ (চলাফেরা) ধরে রেখেই নতুন সুরক্ষা যোগ করে।',
      en: 'Wearing a sweater, then a jacket, then a raincoat layers protection dynamically without changing who you are underneath.',
    },
    useCases: {
      bn: [
        'Runtime-এ existing code না ভেঙে extra behavior (compression, encryption, logging, multi-channel alert) যোগ করতে।',
        'Inheritance ব্যবহার করা জটিল বা `final` class extend করতে চাইলে।',
      ],
      en: [
        'Assigning extra behaviors dynamically at runtime (logging, encryption, compression, notifications).',
        'Extending behavior when inheritance is awkward or disallowed.',
      ],
    },
    uml: {
      viewBox: '0 0 720 290',
      caption: {
        bn: 'BaseDecorator নিজেও `Notifier` এবং ভেতরে আরেকটি `Notifier` wrap করে।',
        en: 'BaseDecorator both implements `Notifier` and wraps a `Notifier` instance for stacking.',
      },
      nodes: [
        { id: 'iface', x: 255, y: 20, w: 200, h: 80, stereotype: '<<interface>>', title: 'Notifier', fields: [], methods: ['+ send(msg)'] },
        { id: 'base', x: 60, y: 150, w: 185, h: 76, title: 'EmailNotifier', fields: [], methods: ['+ send(msg)'] },
        { id: 'dec', x: 380, y: 132, w: 230, h: 86, title: 'BaseDecorator', fields: ['- wrappee: Notifier'], methods: ['+ send(msg)'] },
        { id: 'sms', x: 325, y: 236, w: 145, h: 48, title: 'SMSDecorator', fields: [], methods: [] },
        { id: 'slack', x: 495, y: 236, w: 145, h: 48, title: 'SlackDecorator', fields: [], methods: [] },
      ],
      edges: [
        { from: 'base', to: 'iface', type: 'implements' },
        { from: 'dec', to: 'iface', type: 'implements' },
        { from: 'dec', to: 'iface', type: 'has', label: 'wraps' },
        { from: 'sms', to: 'dec', type: 'extends' },
        { from: 'slack', to: 'dec', type: 'extends' },
      ],
    },
    flow: {
      title: { bn: 'Stacked Decorator Call ফ্লো', en: 'Stacked Decorator Call Flow' },
      steps: [
        { actor: { bn: 'Client', en: 'Client' }, action: { bn: 'send("Hi")', en: 'send("Hi")' }, detail: { bn: 'SlackDecorator-এ', en: 'Outer wrapper' } },
        { actor: { bn: 'SlackDecorator', en: 'SlackDecorator' }, action: { bn: 'Slack + delegate', en: 'Sends Slack + next' }, detail: { bn: 'wrappee.send()', en: 'wrappee.send()' } },
        { actor: { bn: 'SMSDecorator', en: 'SMSDecorator' }, action: { bn: 'SMS + delegate', en: 'Sends SMS + next' }, detail: { bn: 'wrappee.send()', en: 'wrappee.send()' } },
        { actor: { bn: 'EmailNotifier', en: 'EmailNotifier' }, action: { bn: 'মূল Email পাঠায়', en: 'Core Email' }, detail: { bn: '৩টি channel সম্পন্ন', en: 'All 3 layers run' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'Subclass বিস্ফোরণ বদলে wrapper stack তৈরি করে behavior জোড়া লাগানো হয়।',
        en: 'Replaces combinatorial subclasses with composable runtime wrappers.',
      },
      beforeTitle: { bn: 'Before (Subclass Explosion)', en: 'Before (Subclass Explosion)' },
      beforeCode: `class EmailAndSmsNotifier extends Notifier {}
class EmailAndSlackNotifier extends Notifier {}
class EmailSmsSlackNotifier extends Notifier {}`,
      afterTitle: { bn: 'After (Decorator Stack)', en: 'After (Decorator Stack)' },
      afterCode: `let n = new EmailNotifier();
n = new SMSDecorator(n);
n = new SlackDecorator(n);
n.send('Deployment complete');`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: 'একটার ভেতর আরেকটা wrapper বসিয়ে runtime-এ যেকোনো channel combination বানানো যায়।',
          en: 'Wrapping `EmailNotifier` with `SMSDecorator` and `SlackDecorator` layers outputs dynamically.',
        },
        code: `class EmailNotifier {
  send(msg) { return [\`Email: \${msg}\`]; }
}
class NotifierDecorator {
  constructor(wrappee) { this.wrappee = wrappee; }
  send(msg) { return this.wrappee.send(msg); }
}
class SMSDecorator extends NotifierDecorator {
  send(msg) { return [...super.send(msg), \`SMS: \${msg}\`]; }
}
class SlackDecorator extends NotifierDecorator {
  send(msg) { return [...super.send(msg), \`Slack: \${msg}\`]; }
}
const stack = new SlackDecorator(new SMSDecorator(new EmailNotifier()));
console.log(stack.send('Alert!'));`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `NotifierDecorator` base class `Notifier` implement করে ও constructor-এ wrappee রাখে।',
          en: 'PHP implements `Notifier` on the decorator base and wraps another `Notifier` instance.',
        },
        code: `<?php
interface Notifier { public function send(string $msg): string; }
class EmailNotifier implements Notifier {
    public function send(string $msg): string { return "Email: {$msg}"; }
}
class BaseDecorator implements Notifier {
    public function __construct(protected Notifier $wrappee) {}
    public function send(string $msg): string { return $this->wrappee->send($msg); }
}
class SMSDecorator extends BaseDecorator {
    public function send(string $msg): string {
        return parent::send($msg) . " | SMS: {$msg}";
    }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে nested struct ও callback function pointer দিয়ে wrapper chain বানানো হয়।',
          en: 'C chains decorator structs where each wrapper calls the inner function pointer.',
        },
        code: `#include <stdio.h>
typedef struct Notifier {
    struct Notifier *inner;
    void (*send)(struct Notifier *, const char *);
} Notifier;

void email_send(Notifier *n, const char *m) { (void)n; printf("Email: %s\\n", m); }
void sms_send(Notifier *n, const char *m) {
    if (n->inner) n->inner->send(n->inner, m);
    printf("SMS: %s\\n", m);
}`,
      },
    },
    pros: {
      bn: [
        'নতুন subclass ছাড়াই runtime-এ behavior যোগ বা বাদ দেওয়া যায়।',
        'একাধিক wrapper stack করে behavior combine করা যায়।',
        'SRP মেনে বড় class-কে ছোট focused wrapper-এ ভাগ করা যায়।',
      ],
      en: [
        'Extends object behavior without creating new subclasses.',
        'Adds or removes stacked responsibilities at runtime.',
        'Single Responsibility Principle: splits monolithic behavior into focused wrappers.',
      ],
    },
    cons: {
      bn: [
        'Wrapper stack থেকে মাঝখানের একটি wrapper সরাতে ঝামেলা হতে পারে।',
        'Decorator-এর order বদলালে behavior বদলে যেতে পারে।',
      ],
      en: [
        'Removing a specific wrapper from the middle of a stack is awkward.',
        'Final behavior depends on the order in which decorators are stacked.',
      ],
    },
    whenToUse: {
      bn: 'যখন একাধিক optional behavior runtime-এ যেকোনো combination-এ লাগাতে হয় (যেমন middleware, logging, encryption)।',
      en: 'Use it when stacking optional behaviors dynamically at runtime.',
    },
    commonMistakes: {
      bn: [
        'Wrapper সাজানোর ক্রম (order) উপেক্ষা করা (যেমন encrypt-then-compress বনাম compress-then-encrypt)।',
      ],
      en: ['Ignoring wrapper order when operations are not commutative (e.g., encryption vs. compression).'],
    },
    keyTakeaway: {
      bn: 'Subclass-এর জঙ্গল না বানিয়ে Decorator wrapper দিয়ে runtime-এ behavior স্তরে স্তরে সাজাও।',
      en: 'Stack Decorator wrappers at runtime instead of creating subclasses for every combination.',
    },
    relatedSlugs: ['adapter', 'proxy', 'composite', 'chain-of-responsibility', 'strategy'],
  },

  {
    slug: 'facade',
    number: 10,
    category: 'structural',
    name: { bn: 'Facade', en: 'Facade' },
    shortSummary: {
      bn: 'একটি জটিল library বা subsystem-এর সামনে একটি সহজ ও পরিষ্কার interface তৈরি করে।',
      en: 'Provides a simplified interface to a complex library, framework, or subsystem of classes.',
    },
    whatIsIt: {
      bn: 'Facade Pattern হলো একটি সরল "দরজা" যা পেছনের অনেকগুলো জটিল class-এর initialization ও orchestration সামলায়। Client শুধু একটি সহজ method কল করেই প্রয়োজনীয় কাজ পেয়ে যায়।',
      en: 'Facade puts a simple entry point in front of a complex set of classes. It coordinates subsystem dependencies and call ordering so clients only interact with a clean high-level method.',
    },
    problem: {
      bn: 'একটি video conversion library ব্যবহার করতে গিয়ে client-কে ৬-৭টি class initialize করতে হয়, সঠিক order-এ method চালাতে হয়—ফলে business logic subsystem-এর detail-এ চাপা পড়ে যায়।',
      en: 'Working directly with a sophisticated library forces client code to initialize many objects, manage dependencies, and invoke methods in the exact right sequence.',
    },
    whyNeeded: {
      bn: 'পুরো app-এর code যেন জটিল subsystem-এর সাথে শক্তভাবে আটকে না থাকে; Facade শুধু দরকারি অংশটুকু সহজভাবে সামনে আনে।',
      en: 'It isolates your application code from subsystem complexity and prevents third-party details from leaking across the codebase.',
    },
    howItWorks: {
      bn: [
        'বিদ্যমান subsystem-এর তুলনায় একটি সহজ interface তৈরি করা যায় কি না দেখো।',
        'Facade class তৈরি করে subsystem-এর object-গুলোর সাথে কাজ delegate করো।',
        'Client code যেন শুধু Facade-এর মাধ্যমে কাজ করে; এতে subsystem আপগ্রেড করলে শুধু Facade বদলালেই হয়।',
        'Facade বেশি বড় হয়ে গেলে Additional Facade-এ ভাগ করে ফেলো।',
      ],
      en: [
        'Check whether a narrower, simpler interface covers your clients’ main needs.',
        'Create a Facade class that orchestrates subsystem objects behind clean methods.',
        'Route client calls through the facade to isolate subsystem upgrades.',
        'Split off an Additional Facade if one facade begins accumulating unrelated responsibilities.',
      ],
    },
    realLifeAnalogy: {
      bn: 'ফোনে দোকানে অর্ডার দেওয়ার সময় একজন operator তোমার Facade হিসেবে কাজ করেন। তিনিই ভেতরের inventory, payment gateway ও delivery team-এর সাথে সমন্বয় করেন—তোমাকে সবার সাথে আলাদা কথা বলতে হয় না।',
      en: 'A phone-order operator acts as a facade to a shop: you make one call, and the operator coordinates inventory, payment, and delivery behind the scenes.',
    },
    useCases: {
      bn: [
        'জটিল subsystem-এ একটি সহজ, সীমিত interface দরকার হলে।',
        'Architecture-কে layer-এ ভাগ করতে ও layer-গুলোর মধ্যে entry point তৈরি করতে।',
      ],
      en: [
        'When you need a limited, straightforward interface to a complex subsystem.',
        'When structuring a subsystem into clean architectural layers.',
      ],
    },
    uml: {
      viewBox: '0 0 720 260',
      caption: {
        bn: 'Client শুধু `VideoConverterFacade` জানে; পেছনের subsystem class-গুলো Facade সমন্বয় করে।',
        en: 'Client calls one method on `VideoConverterFacade`, which coordinates the underlying subsystem.',
      },
      nodes: [
        { id: 'client', x: 24, y: 84, w: 145, h: 72, title: 'Client', fields: [], methods: ['+ export()'] },
        { id: 'fac', x: 245, y: 74, w: 205, h: 90, title: 'VideoFacade', fields: [], methods: ['+ convert(file, fmt)'] },
        { id: 's1', x: 525, y: 20, w: 170, h: 58, title: 'CodecFactory', fields: [], methods: ['+ extract()'] },
        { id: 's2', x: 525, y: 98, w: 170, h: 58, title: 'BitrateReader', fields: [], methods: ['+ read()'] },
        { id: 's3', x: 525, y: 176, w: 170, h: 58, title: 'AudioMixer', fields: [], methods: ['+ fix()'] },
      ],
      edges: [
        { from: 'client', to: 'fac', type: 'uses' },
        { from: 'fac', to: 's1', type: 'uses' },
        { from: 'fac', to: 's2', type: 'uses' },
        { from: 'fac', to: 's3', type: 'uses' },
      ],
    },
    flow: {
      title: { bn: 'Video Convert Facade ফ্লো', en: 'Video Conversion Facade Flow' },
      steps: [
        { actor: { bn: 'Client', en: 'Client' }, action: { bn: 'convert(file)', en: 'convert(file)' }, detail: { bn: 'একটি সহজ কল', en: 'Single call' } },
        { actor: { bn: 'Facade', en: 'Facade' }, action: { bn: 'Codec + Bitrate', en: 'Runs codec/bitrate' }, detail: { bn: 'সঠিক order-এ', en: 'In exact order' } },
        { actor: { bn: 'AudioMixer', en: 'AudioMixer' }, action: { bn: 'Audio ঠিক করে', en: 'Fixes audio' }, detail: { bn: 'Subsystem detail', en: 'Internal step' } },
        { actor: { bn: 'Output', en: 'Output' }, action: { bn: 'নতুন ফাইল ফেরত', en: 'Returns result' }, detail: { bn: 'Client চিন্তা মুক্ত', en: 'Client stays clean' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'একাধিক subsystem call-এর বদলে একটি সহজ `facade.convert()` call।',
        en: 'Replaces multi-step subsystem wiring with a single high-level facade call.',
      },
      beforeTitle: { bn: 'Before (Exposed Subsystem)', en: 'Before (Exposed Subsystem)' },
      beforeCode: `const codec = new CodecFactory().extract(file);
const buf = new BitrateReader().read(file, codec);
const fixed = new AudioMixer().fix(buf);`,
      afterTitle: { bn: 'After (Facade)', en: 'After (Facade)' },
      afterCode: `const video = new VideoFacade().convert(file, 'mp4');`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: '`VideoFacade` সব internal step চালিয়ে একটি সহজ `convert()` API দেয়।',
          en: '`VideoFacade` hides multi-class setup behind one simple `convert()` method.',
        },
        code: `class CodecFactory { extract(f) { return \`codec(\${f})\`; } }
class BitrateReader { read(f, c) { return \`buf(\${f},\${c})\`; } }
class AudioMixer { fix(b) { return \`final(\${b})\`; } }

class VideoFacade {
  convert(file, format) {
    const codec = new CodecFactory().extract(file);
    const buffer = new BitrateReader().read(file, codec);
    return \`\${new AudioMixer().fix(buffer)}.\${format}\`;
  }
}
console.log(new VideoFacade().convert('clip', 'mp4'));`,
      },
      php: {
        summary: {
          bn: 'PHP-তে Facade class subsystem object সমন্বয় করে একটি পরিষ্কার public method প্রকাশ করে।',
          en: 'A PHP facade wraps multiple helper classes behind a single clean method.',
        },
        code: `<?php
class VideoFacade {
    public function convert(string $file, string $format): string {
        $codec = (new CodecFactory())->extract($file);
        $buffer = (new BitrateReader())->read($file, $codec);
        return (new AudioMixer())->fix($buffer) . '.' . $format;
    }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে একটি উচ্চ-স্তরের function (`convert_video`) একাধিক internal module function একসাথে চালায়।',
          en: 'C naturally implements facades as high-level module functions orchestrating lower-level calls.',
        },
        code: `#include <stdio.h>
void extract_codec(const char *f) { printf("codec %s\\n", f); }
void read_bitrate(const char *f) { printf("bitrate %s\\n", f); }
void fix_audio(void) { printf("audio fixed\\n"); }

void convert_video(const char *file) {
    extract_codec(file);
    read_bitrate(file);
    fix_audio();
}`,
      },
    },
    pros: {
      bn: ['Subsystem-এর জটিলতা থেকে নিজের code-কে সম্পূর্ণ আলাদা রাখা যায়।'],
      en: ['Isolates application code from the complexity of a subsystem.'],
    },
    cons: {
      bn: ['Facade ধীরে ধীরে পুরো app-এর সব class-এর সাথে coupled হয়ে God Object-এ পরিণত হতে পারে।'],
      en: ['Risks turning into a god object coupled to all classes in the application.'],
    },
    whenToUse: {
      bn: 'যখন একটি বড় জটিল subsystem-এর কিছু সাধারণ কাজ সহজ API দিয়ে ব্যবহার করতে হয়।',
      en: 'Use it when clients need a clean entry point into a complex subsystem.',
    },
    commonMistakes: {
      bn: ['সব সম্পর্কহীন feature একই Facade-এ গুঁজে God Object বানিয়ে ফেলা।'],
      en: ['Packing unrelated features into one giant facade instead of splitting additional facades.'],
    },
    keyTakeaway: {
      bn: 'জটিল subsystem-কে সহজ করতে Facade বানাও—তবে সেটিকে God Object হতে দিও না।',
      en: 'Simplify complex subsystems with a Facade, and split it before it becomes a god object.',
    },
    relatedSlugs: ['adapter', 'mediator', 'singleton', 'abstract-factory', 'proxy'],
  },

  {
    slug: 'flyweight',
    number: 11,
    category: 'structural',
    name: { bn: 'Flyweight', en: 'Flyweight' },
    shortSummary: {
      bn: 'একই ধরনের বিশাল সংখ্যক object-এর common state শেয়ার করে RAM খরচ ব্যাপকভাবে কমায়।',
      en: 'Fits more objects into available RAM by sharing common intrinsic state across many instances.',
    },
    whatIsIt: {
      bn: 'Flyweight একটি memory optimization pattern। এটি object-এর state-কে দুই ভাগে ভাগ করে: Intrinsic state (স্থির ও শেয়ারযোগ্য, যেমন গাছের texture/color) এবং Extrinsic state (পরিবর্তনশীল ও context-ভিত্তিক, যেমন গাছের x,y অবস্থান)।',
      en: 'Flyweight splits object state into immutable, shared intrinsic state (stored inside the flyweight) and unique extrinsic context state (passed in at runtime), drastically cutting memory use.',
    },
    problem: {
      bn: 'একটি video game-এ হাজার হাজার bullet, particle বা গাছ তৈরি করলে প্রতিটির ভেতর ভারী sprite/texture আলাদা করে জমা রাখা RAM শেষ করে দেয় ও game crash করে।',
      en: 'Creating millions of particles or trees in a game exhausts RAM when every single object carries its own duplicate copy of heavy textures and color data.',
    },
    whyNeeded: {
      bn: 'সত্যিই RAM সংকট তৈরি হলে common data-কে একটি shared immutable object-এ রেখে হাজারো instance সেই একই object reuse করতে পারে।',
      en: 'When profiling confirms massive object duplication is draining memory, sharing immutable state keeps memory footprints tiny.',
    },
    howItWorks: {
      bn: [
        'আগে নিশ্চিত করো সত্যিই huge object count-এর কারণে RAM সমস্যা হচ্ছে।',
        'Object-এর field গুলো ভাগ করো: intrinsic (immutable, shared) ও extrinsic (unique context)।',
        'Intrinsic field-গুলো Flyweight class-এ রেখে immutable করে দাও।',
        'একটি FlyweightFactory তৈরি করো যা cached flyweight-গুলো reuse করে।',
      ],
      en: [
        'Verify you genuinely have a RAM problem caused by huge numbers of similar objects.',
        'Split fields into intrinsic (constant, shared) and extrinsic (unique, passed per call).',
        'Keep intrinsic fields immutable inside the Flyweight class.',
        'Add a FlyweightFactory to cache and reuse existing flyweight instances.',
      ],
    },
    realLifeAnalogy: {
      bn: 'একটি বনে ১ লাখ গাছ আঁকতে গিয়ে ১ লাখ আলাদা texture image না রেখে শুধু "পাইন গাছ" ও "আম গাছ"-এর ২টি shared model রাখা হয়, আর প্রতিটি গাছের জন্য শুধু `(x, y)` স্থানাঙ্ক সংরক্ষণ করা হয়।',
      en: 'Rather than storing a separate heavy 3D texture for each of 100,000 trees, a forest stores one shared tree type per species and tracks only each tree’s `(x, y)` coordinates.',
    },
    useCases: {
      bn: [
        'শুধু তখনই যখন প্রোগ্রামে একসাথে বিশাল সংখ্যক একই ধরনের object রাখতে হয় এবং RAM কম পড়ে।',
        'Game particle systems, map rendering, text editor character glyph caching।',
      ],
      en: [
        'Only when a program must keep vast numbers of similar objects in memory simultaneously.',
        'Game particles, forest rendering, and shared glyph caches in text editors.',
      ],
    },
    uml: {
      viewBox: '0 0 740 260',
      caption: {
        bn: 'অনেক `Tree` context object একই immutable `TreeType` Flyweight শেয়ার করে।',
        en: 'Many lightweight `Tree` objects share a tiny cached pool of immutable `TreeType` flyweights.',
      },
      nodes: [
        { id: 'ctx', x: 24, y: 80, w: 185, h: 90, title: 'Tree (Context)', fields: ['x, y', '- type: TreeType'], methods: ['+ draw(canvas)'] },
        { id: 'fac', x: 280, y: 20, w: 200, h: 86, title: 'TreeFactory', fields: ['- cache: Map'], methods: ['+ getType(name, color)'] },
        { id: 'fw', x: 515, y: 120, w: 195, h: 96, title: 'TreeType (Flyweight)', fields: ['- name, color, texture'], methods: ['+ draw(canvas, x, y)'] },
      ],
      edges: [
        { from: 'ctx', to: 'fw', type: 'has', label: 'shares' },
        { from: 'fac', to: 'fw', type: 'creates', label: 'caches' },
      ],
    },
    flow: {
      title: { bn: 'Shared Flyweight Cache ফ্লো', en: 'Shared Flyweight Pool Flow' },
      steps: [
        { actor: { bn: 'Forest', en: 'Forest' }, action: { bn: 'plantTree(x,y)', en: 'plantTree(x,y)' }, detail: { bn: 'নতুন গাছ চায়', en: 'Requests species' } },
        { actor: { bn: 'Factory', en: 'Factory' }, action: { bn: 'cache চেক', en: 'Checks cache' }, detail: { bn: 'থাকলে reuse করে', en: 'Reuses if present' } },
        { actor: { bn: 'Tree', en: 'Tree' }, action: { bn: 'শুধু x,y রাখে', en: 'Stores x,y only' }, detail: { bn: 'Extrinsic state', en: 'Lightweight object' } },
        { actor: { bn: 'RAM', en: 'RAM' }, action: { bn: 'বিশাল সাশ্রয়', en: 'Memory saved' }, detail: { bn: 'হাজার গাছ, ১ texture', en: '1 texture, 1000s trees' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'প্রতিটি object-এ heavy texture copy না রেখে shared factory থেকে reuse।',
        en: 'Replaces per-instance texture duplication with a shared flyweight cache.',
      },
      beforeTitle: { bn: 'Before (Duplicate State)', en: 'Before (Duplicate State)' },
      beforeCode: `// 100,000 trees each hold their own heavy texture copy
trees.push({ x, y, name: 'Oak', texture: loadHeavyTexture('oak') });`,
      afterTitle: { bn: 'After (Flyweight)', en: 'After (Flyweight)' },
      afterCode: `const type = TreeFactory.getType('Oak', 'green');
trees.push(new Tree(x, y, type)); // shares 1 TreeType`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: '`TreeFactory` একটি Map-এ shared `TreeType` জমা রেখে memory reuse করে।',
          en: '`TreeFactory` caches immutable `TreeType` objects in a `Map` so thousands of trees reuse them.',
        },
        code: `class TreeType {
  constructor(name, color) { this.name = name; this.color = color; Object.freeze(this); }
  draw(x, y) { return \`\${this.name}(\${this.color}) @ (\${x},\${y})\`; }
}
class TreeFactory {
  static cache = new Map();
  static getType(name, color) {
    const key = \`\${name}_\${color}\`;
    if (!this.cache.has(key)) this.cache.set(key, new TreeType(name, color));
    return this.cache.get(key);
  }
}
const t1 = { x: 10, y: 20, type: TreeFactory.getType('Oak', 'green') };
const t2 = { x: 50, y: 80, type: TreeFactory.getType('Oak', 'green') };
console.log(t1.type === t2.type); // true`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `readonly class TreeType` এবং static cache array দিয়ে immutable flyweight তৈরি হয়।',
          en: 'PHP combines `readonly class TreeType` with a static factory pool for safe sharing.',
        },
        code: `<?php
final readonly class TreeType {
    public function __construct(public string $name, public string $color) {}
}
class TreeFactory {
    /** @var array<string, TreeType> */
    private static array $cache = [];
    public static function getType(string $name, string $color): TreeType {
        $key = "{$name}_{$color}";
        return self::$cache[$key] ??= new TreeType($name, $color);
    }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে অনেকগুলো `Tree` struct একই `const TreeType *` pointer শেয়ার করে memory বাঁচায়।',
          en: 'C stores a shared `const TreeType *` pointer inside each lightweight `Tree` struct.',
        },
        code: `#include <stdio.h>
typedef struct { const char *name; const char *color; } TreeType;
typedef struct { int x, y; const TreeType *type; } Tree;

int main(void) {
    const TreeType oak = { "Oak", "green" };
    Tree t1 = { 10, 20, &oak };
    Tree t2 = { 50, 80, &oak };
    printf("Same pointer: %d\\n", t1.type == t2.type);
}`,
      },
    },
    pros: {
      bn: ['বিপুল সংখ্যক একই ধরনের object থাকলে প্রচুর RAM সাশ্রয় করে।'],
      en: ['Saves substantial RAM when a program holds massive numbers of similar objects.'],
    },
    cons: {
      bn: [
        'Context data প্রতিবার হিসাব করতে হলে RAM বাঁচলেও CPU খরচ বাড়তে পারে।',
        'কোড বেশি জটিল হয়—নতুন team member-এর বুঝতে সময় লাগে।',
      ],
      en: [
        'May trade RAM savings for extra CPU cycles recalculating context data.',
        'Adds code complexity that can puzzle newcomers when no memory issue exists.',
      ],
    },
    whenToUse: {
      bn: 'কেবল তখনই যখন profile করে নিশ্চিত হয়েছো যে huge object count-এর কারণে RAM সমস্যা হচ্ছে।',
      en: 'Only use it after confirming a real RAM bottleneck from many similar objects.',
    },
    commonMistakes: {
      bn: [
        'RAM সংকট না থাকা সত্ত্বেও আগেভাগে Flyweight লাগিয়ে অযথা জটিলতা বাড়ানো।',
        'Shared intrinsic state-কে mutable রাখলে একটি object বদলালে সবার মান বদলে যায়।',
      ],
      en: [
        'Applying Flyweight prematurely without an actual memory bottleneck.',
        'Allowing intrinsic shared state to mutate.',
      ],
    },
    keyTakeaway: {
      bn: 'Flyweight একটি memory optimization—RAM সমস্যা নিশ্চিত হলে তবেই immutable shared state আলাদা করো।',
      en: 'Flyweight is strictly a memory optimization: share immutable state only when RAM demands it.',
    },
    relatedSlugs: ['composite', 'singleton', 'facade'],
  },

  {
    slug: 'proxy',
    number: 12,
    category: 'structural',
    name: { bn: 'Proxy', en: 'Proxy' },
    shortSummary: {
      bn: 'অন্য একটি object-এর substitute বা placeholder হিসেবে কাজ করে এবং সেটির access নিয়ন্ত্রণ করে।',
      en: 'Acts as a substitute or placeholder for another object to control access, caching, or lazy loading.',
    },
    whatIsIt: {
      bn: 'Proxy Pattern মূল service object-এর একই interface ধারণ করে। Request মূল object-এ পৌঁছানোর আগে বা পরে Proxy logging, caching, access check বা lazy initialization করতে পারে—client টেরই পায় না।',
      en: 'A Proxy shares the same interface as the real service object. It intercepts calls so it can perform access checks, caching, logging, or lazy initialization before or after forwarding to the real service.',
    },
    problem: {
      bn: 'ধরো একটি ভারী database query বা massive object অনেক resource নেয়, কিন্তু সবসময় সেটার দরকার পড়ে না। আবার বারবার একই data আনলে performance কমে। মূল class-এর code না বদলে এই নিয়ন্ত্রণ কোথায় রাখবে?',
      en: 'Expensive database objects or video downloads waste resources when initialized eagerly or called repeatedly, yet modifying the core service class mixes caching or security into business logic.',
    },
    whyNeeded: {
      bn: 'Client-কে না জানিয়েই access control, caching ও lazy lifecycle management যোগ করা যায় এবং মূল service class পরিষ্কার থাকে।',
      en: 'Proxy lets you add lazy initialization, caching, and access control transparently without altering the client or the service.',
    },
    howItWorks: {
      bn: [
        'Service interface তৈরি করো যেন Proxy ও মূল Service উভয়েই এটি implement করে।',
        'Proxy class-এ real service-এর একটি reference field রাখো।',
        'Proxy-র method-এ access check/cache/lazy init করে তারপর real service-এ call পাঠাও।',
        'Client code-এ real service-এর বদলে Proxy pass করো।',
      ],
      en: [
        'Ensure Proxy and the real Service implement the same Service interface.',
        'Store a reference to the real Service inside the Proxy.',
        'Run caching, lazy creation, or security checks inside Proxy methods before forwarding.',
        'Pass the Proxy wherever clients expect the Service interface.',
      ],
    },
    realLifeAnalogy: {
      bn: 'Credit card হলো bank account-এর একটি proxy, আর bank account হলো cash-এর proxy। দুটোতেই একই payment interface কাজ করে, কিন্তু card নিয়ে ঘোরার নিরাপত্তা ও সুবিধা বেশি।',
      en: 'A credit card acts as a proxy for your bank account (and cash). Both support paying for goods, yet the card adds convenient access control and avoids carrying bundles of cash.',
    },
    useCases: {
      bn: [
        'Lazy initialization (virtual proxy): ভারী object কেবল প্রথমবার দরকার হলে তৈরি করা।',
        'Access control (protection proxy): নির্দিষ্ট user-কে অনুমতি দেওয়া।',
        'Caching proxy, logging proxy, ও remote proxy (network service wrapper)।',
      ],
      en: [
        'Lazy initialization (virtual proxy) for heavyweight objects.',
        'Access control (protection proxy) restricting sensitive operations.',
        'Caching results, logging requests, or hiding remote network calls.',
      ],
    },
    uml: {
      viewBox: '0 0 680 250',
      caption: {
        bn: 'Proxy ও RealService একই `VideoService` interface implement করে; Proxy access নিয়ন্ত্রণ করে।',
        en: 'Proxy implements the same `VideoService` interface as `RealVideoService` to intercept calls.',
      },
      nodes: [
        { id: 'client', x: 20, y: 36, w: 145, h: 72, title: 'Client', fields: [], methods: ['+ render(id)'] },
        { id: 'iface', x: 245, y: 24, w: 195, h: 82, stereotype: '<<interface>>', title: 'VideoService', fields: [], methods: ['+ getVideo(id)'] },
        { id: 'proxy', x: 205, y: 158, w: 200, h: 80, title: 'CachedVideoProxy', fields: ['- service, - cache'], methods: ['+ getVideo(id)'] },
        { id: 'real', x: 455, y: 158, w: 195, h: 80, title: 'RealVideoService', fields: [], methods: ['+ getVideo(id)'] },
      ],
      edges: [
        { from: 'client', to: 'iface', type: 'uses' },
        { from: 'proxy', to: 'iface', type: 'implements' },
        { from: 'real', to: 'iface', type: 'implements' },
        { from: 'proxy', to: 'real', type: 'has', label: 'delegates' },
      ],
    },
    flow: {
      title: { bn: 'Caching Proxy Request ফ্লো', en: 'Caching Proxy Request Flow' },
      steps: [
        { actor: { bn: 'Client', en: 'Client' }, action: { bn: 'getVideo("v1")', en: 'getVideo("v1")' }, detail: { bn: 'Proxy-তে আসে', en: 'Hits proxy first' } },
        { actor: { bn: 'Proxy', en: 'Proxy' }, action: { bn: 'cache চেক', en: 'Checks cache' }, detail: { bn: 'Hit হলে সাথে সাথে দেয়', en: 'Returns immediately' } },
        { actor: { bn: 'RealService', en: 'RealService' }, action: { bn: 'Miss হলে fetch', en: 'Fetches on miss' }, detail: { bn: 'Proxy cache করে', en: 'Proxy caches result' } },
        { actor: { bn: 'Result', en: 'Result' }, action: { bn: 'দ্রুত response', en: 'Fast response' }, detail: { bn: 'Client জানেই না', en: 'Transparent to client' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'বারবার ভারী call করার বদলে Proxy caching যুক্ত করে।',
        en: 'Adds transparent caching and access control without touching the real service.',
      },
      beforeTitle: { bn: 'Before (Direct Heavy Calls)', en: 'Before (Direct Heavy Calls)' },
      beforeCode: `const svc = new RealVideoService();
svc.getVideo('intro'); // slow download
svc.getVideo('intro'); // slow download again`,
      afterTitle: { bn: 'After (Cached Proxy)', en: 'After (Cached Proxy)' },
      afterCode: `const svc = new CachedVideoProxy(new RealVideoService());
svc.getVideo('intro'); // slow once, then cached
svc.getVideo('intro'); // instant cache hit`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: '`CachedVideoProxy` cache hit হলে মূল `RealVideoService` কল না করেই দ্রুত data ফেরত দেয়।',
          en: '`CachedVideoProxy` caches fetched results and skips redundant calls to `RealVideoService`.',
        },
        code: `class RealVideoService {
  getVideo(id) { return \`Downloaded video:\${id}\`; }
}
class CachedVideoProxy {
  constructor(service) {
    this.service = service;
    this.cache = new Map();
  }
  getVideo(id) {
    if (!this.cache.has(id)) {
      this.cache.set(id, this.service.getVideo(id));
    }
    return this.cache.get(id);
  }
}
const video = new CachedVideoProxy(new RealVideoService());
console.log(video.getVideo('oop-1'));`,
      },
      php: {
        summary: {
          bn: 'PHP-তে Proxy একই `VideoService` interface implement করে cache ও lazy control রাখে।',
          en: 'PHP implements the same `VideoService` interface on the proxy to intercept and cache calls.',
        },
        code: `<?php
interface VideoService { public function getVideo(string $id): string; }
class RealVideoService implements VideoService {
    public function getVideo(string $id): string { return "Downloaded:{$id}"; }
}
class CachedVideoProxy implements VideoService {
    private array $cache = [];
    public function __construct(private VideoService $service) {}
    public function getVideo(string $id): string {
        return $this->cache[$id] ??= $this->service->getVideo($id);
    }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে proxy wrapper function call করার আগে static/struct cache চেক করে মূল function-কে বাঁচায়।',
          en: 'C uses a wrapper function that checks cached state before invoking the heavy target function.',
        },
        code: `#include <stdio.h>
const char *real_fetch(void) { return "heavy_video_data"; }
const char *proxy_fetch(void) {
    static const char *cached = NULL;
    if (!cached) cached = real_fetch();
    return cached;
}`,
      },
    },
    pros: {
      bn: [
        'Client না জেনেই service-কে নিয়ন্ত্রণ করা যায়।',
        'Service প্রস্তুত না থাকলেও Proxy কাজ করতে পারে।',
        'Open/Closed Principle: মূল service ও client না বদলেই নতুন proxy যোগ করা যায়।',
      ],
      en: [
        'Controls the service object transparently to clients.',
        'Manages service lifecycle and works even before the service initializes.',
        'Open/Closed Principle: introduce new proxies without modifying service or client.',
      ],
    },
    cons: {
      bn: [
        'নতুন class যোগ হওয়ায় কোড জটিল হতে পারে।',
        'অতিরিক্ত layer-এর কারণে response সামান্য বিলম্বিত হতে পারে।',
      ],
      en: [
        'Adds extra classes that raise code complexity.',
        'Extra interception layers can slightly delay responses.',
      ],
    },
    whenToUse: {
      bn: 'Lazy loading, caching, access control বা logging দরকার হলে যেখানে মূল service-এর interface অক্ষত রাখতে হবে।',
      en: 'Use it for lazy initialization, caching, protection, or logging behind the exact same interface.',
    },
    commonMistakes: {
      bn: [
        'Decorator ও Proxy-কে গুলিয়ে ফেলা—Decorator behavior বাড়ায় (client সাজায়); Proxy access নিয়ন্ত্রণ করে ও lifecycle নিজে সামলায়।',
      ],
      en: ['Confusing Proxy (access/lifecycle control) with Decorator (stacking extra behaviors).'],
    },
    keyTakeaway: {
      bn: 'একই interface রেখে মাঝে দারোয়ান বসাও—cache, lazy load আর নিরাপত্তা মূল class-এ নয়, Proxy-তে।',
      en: 'Keep the same interface and place caching, lazy loading, or access control inside a Proxy.',
    },
    relatedSlugs: ['adapter', 'decorator', 'facade', 'singleton'],
  },
];
