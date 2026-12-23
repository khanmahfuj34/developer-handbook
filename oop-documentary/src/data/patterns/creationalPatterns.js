export const CREATIONAL_PATTERNS = [
  {
    slug: 'factory-method',
    number: 1,
    category: 'creational',
    name: { bn: 'Factory Method', en: 'Factory Method' },
    shortSummary: {
      bn: 'Superclass-এ object তৈরির একটি common interface রাখে, কিন্তু subclass ঠিক করে কোন concrete object তৈরি হবে।',
      en: 'Declares a creation method in a base class while letting subclasses decide which concrete product type gets created.',
    },
    whatIsIt: {
      bn: 'Factory Method হলো একটি Creational Pattern। সহজ কথায়, সরাসরি `new Truck()` বা `new Ship()` না লিখে একটি বিশেষ method (factory method) কল করা হয়, যা product তৈরি করে ফেরত দেয়। Subclass সেই method override করে ভিন্ন ধরনের product ফিরিয়ে দিতে পারে।',
      en: 'Factory Method is a creational pattern that replaces direct constructor calls (`new`) with a dedicated method declared in a creator class. Subclasses override this factory method to return different concrete products that share a common interface.',
    },
    problem: {
      bn: 'ধরো তুমি একটি logistics app বানিয়েছো যেটা প্রথমে শুধু Truck দিয়ে পণ্য পাঠায়। পুরো কোড `Truck` class-এর সাথে শক্তভাবে জুড়ে গেছে। এখন সমুদ্রপথে Ship যোগ করতে গেলে পুরো codebase জুড়ে `if/else` ও পরিবর্তন করতে হবে। পরে Train বা Plane এলে কোড আরও জটিল হয়ে পড়বে।',
      en: 'Suppose your logistics app starts by supporting only Truck deliveries, so business logic is tightly coupled to `Truck`. When customers request sea freight via Ship, adding it forces edits across the entire codebase and breeds brittle conditionals every time a new transport type arrives.',
    },
    whyNeeded: {
      bn: 'Business logic-কে concrete class (`Truck`, `Ship`) থেকে আলাদা না করলে প্রতিটি নতুন product পুরোনো tested code ভেঙে দেওয়ার ঝুঁকি বাড়ায়। Factory Method creation ও usage আলাদা করে কোডকে সহজে extend করার সুযোগ দেয়।',
      en: 'Without separating object creation from object use, every new variant forces edits to stable business logic. Factory Method isolates construction so new product types can plug in via subclasses without rewriting existing workflows.',
    },
    howItWorks: {
      bn: [
        'সব product-এর জন্য একটি common interface তৈরি করো (যেমন `Transport` যাতে `deliver()` আছে)।',
        'Creator class-এ একটি খালি বা default factory method যোগ করো যা ঐ common product interface ফেরত দেয়।',
        'Creator-এর ভেতরের সব সরাসরি `new` কল বদলে factory method কল বসাও।',
        'প্রতিটি product-এর জন্য আলাদা Creator subclass বানাও এবং factory method override করে নির্দিষ্ট product ফেরত দাও।',
        'Product-এর সংখ্যা খুব বেড়ে গেলে subclass বিস্ফোরণ এড়াতে base hierarchy reuse করা যায়।',
      ],
      en: [
        'Define a shared product interface containing operations meaningful to every product (for example, `Transport.deliver()`).',
        'Add a factory method to the base creator class returning that common product interface.',
        'Replace direct product constructor calls inside the creator’s business logic with calls to the factory method.',
        'Create a creator subclass for each product type and override the factory method to instantiate the matching product.',
        'Keep the creator hierarchy focused so subclass count stays manageable.',
      ],
    },
    realLifeAnalogy: {
      bn: 'একটি logistics company-র হেড অফিস জানে "ডেলিভারি প্ল্যান করতে হবে", কিন্তু তারা নিজে ট্রাক বা জাহাজ চালায় না। Road Logistics শাখা Truck তৈরি করে পাঠায়, আর Sea Logistics শাখা Ship তৈরি করে পাঠায়।',
      en: 'A logistics headquarters plans deliveries through one standard workflow without building vehicles itself. The Road branch creates Trucks, and the Sea branch creates Ships when asked for a transport.',
    },
    useCases: {
      bn: [
        'আগে থেকে জানা না থাকলে কোড কোন ধরনের object বা dependency নিয়ে কাজ করবে।',
        'Library বা framework তৈরি করতে যেখানে ব্যবহারকারীরা নিজের subclass দিয়ে internal component extend করতে পারবে।',
        'প্রতিবার নতুন object তৈরির বদলে database connection বা resource pool reuse করতে চাইলে।',
      ],
      en: [
        'When your code does not know beforehand the exact types and dependencies of the objects it must work with.',
        'When building frameworks or libraries whose users need a way to extend internal components.',
        'When reusing existing objects from a pool instead of rebuilding them every time.',
      ],
    },
    uml: {
      viewBox: '0 0 740 310',
      caption: {
        bn: 'Creator শুধু Transport interface-এর সাথে কথা বলে; subclass-গুলো concrete product তৈরি করে।',
        en: 'Creator depends only on the Transport interface; subclasses decide which concrete product to instantiate.',
      },
      nodes: [
        { id: 'creator', x: 30, y: 24, w: 230, h: 108, stereotype: '<<abstract>>', title: 'Logistics', fields: [], methods: ['+ planDelivery()', '+ createTransport(): Transport'] },
        { id: 'road', x: 20, y: 196, w: 150, h: 80, title: 'RoadLogistics', fields: [], methods: ['+ createTransport()'] },
        { id: 'sea', x: 190, y: 196, w: 150, h: 80, title: 'SeaLogistics', fields: [], methods: ['+ createTransport()'] },
        { id: 'prod', x: 460, y: 24, w: 230, h: 92, stereotype: '<<interface>>', title: 'Transport', fields: [], methods: ['+ deliver()'] },
        { id: 'truck', x: 420, y: 196, w: 135, h: 80, title: 'Truck', fields: [], methods: ['+ deliver()'] },
        { id: 'ship', x: 575, y: 196, w: 135, h: 80, title: 'Ship', fields: [], methods: ['+ deliver()'] },
      ],
      edges: [
        { from: 'road', to: 'creator', type: 'extends' },
        { from: 'sea', to: 'creator', type: 'extends' },
        { from: 'truck', to: 'prod', type: 'implements' },
        { from: 'ship', to: 'prod', type: 'implements' },
        { from: 'creator', to: 'prod', type: 'creates', label: 'returns' },
      ],
    },
    flow: {
      title: { bn: 'Logistics ডেলিভারি ফ্লো', en: 'Logistics Delivery Flow' },
      steps: [
        { actor: { bn: 'Client', en: 'Client' }, action: { bn: 'Logistics বাছে', en: 'Selects Creator' }, detail: { bn: 'config দেখে Road বা Sea', en: 'Chooses Road or Sea' } },
        { actor: { bn: 'planDelivery()', en: 'planDelivery()' }, action: { bn: 'Factory কল', en: 'Calls Factory Method' }, detail: { bn: 'createTransport()', en: 'createTransport()' } },
        { actor: { bn: 'Subclass', en: 'Subclass' }, action: { bn: 'Product তৈরি', en: 'Creates Product' }, detail: { bn: 'Truck বা Ship', en: 'Truck or Ship' } },
        { actor: { bn: 'Transport', en: 'Transport' }, action: { bn: 'deliver() চালায়', en: 'Runs deliver()' }, detail: { bn: 'Caller detail জানে না', en: 'Caller stays decoupled' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'সরাসরি if/else দিয়ে object তৈরির বদলে subclass-এ creation দায়িত্ব সরানো হয়েছে।',
        en: 'Replaces branching `new` calls inside business logic with a subclassed factory method.',
      },
      beforeTitle: { bn: 'Before (Tightly Coupled)', en: 'Before (Tightly Coupled)' },
      beforeCode: `function planDelivery(type) {
  let transport;
  if (type === 'road') transport = new Truck();
  else if (type === 'sea') transport = new Ship();
  // Every new mode forces edits right here
  return transport.deliver();
}`,
      afterTitle: { bn: 'After (Factory Method)', en: 'After (Factory Method)' },
      afterCode: `class Logistics {
  createTransport() { throw new Error('Override me'); }
  planDelivery() {
    const transport = this.createTransport();
    return transport.deliver();
  }
}
class RoadLogistics extends Logistics {
  createTransport() { return new Truck(); }
}
class SeaLogistics extends Logistics {
  createTransport() { return new Ship(); }
}`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: 'JavaScript-এ `Logistics` base class থেকে `RoadLogistics` ও `SeaLogistics` তৈরি করে নতুন transport যোগ করা যায়।',
          en: 'In JavaScript, `RoadLogistics` and `SeaLogistics` override `createTransport()` while reusing `planDelivery()`.',
        },
        code: `class Truck {
  deliver() { return 'Delivering by road in a truck'; }
}
class Ship {
  deliver() { return 'Delivering by sea in a ship'; }
}
class Logistics {
  createTransport() { throw new Error('Must override createTransport'); }
  planDelivery() {
    const transport = this.createTransport();
    return transport.deliver();
  }
}
class RoadLogistics extends Logistics {
  createTransport() { return new Truck(); }
}
class SeaLogistics extends Logistics {
  createTransport() { return new Ship(); }
}
console.log(new RoadLogistics().planDelivery());
console.log(new SeaLogistics().planDelivery());`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `interface Transport` এবং `abstract class Logistics` ব্যবহার করে strict contract নিশ্চিত করা হয়।',
          en: 'PHP pairs an explicit `Transport` interface with an `abstract class Logistics` declaring the factory method.',
        },
        code: `<?php
interface Transport {
    public function deliver(): string;
}
class Truck implements Transport {
    public function deliver(): string { return 'Delivering by road'; }
}
class Ship implements Transport {
    public function deliver(): string { return 'Delivering by sea'; }
}
abstract class Logistics {
    abstract public function createTransport(): Transport;
    public function planDelivery(): string {
        return $this->createTransport()->deliver();
    }
}
class RoadLogistics extends Logistics {
    public function createTransport(): Transport { return new Truck(); }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে class inheritance নেই; তাই function pointer দিয়ে creator strategy pass করে একই ধারণা দেখানো হয়।',
          en: 'C lacks class inheritance, so passing a constructor function pointer mimics delegating creation.',
        },
        code: `#include <stdio.h>
typedef const char *(*DeliverFn)(void);
typedef struct { DeliverFn deliver; } Transport;
typedef Transport (*FactoryFn)(void);

const char *truck_deliver(void) { return "Delivering by road"; }
const char *ship_deliver(void) { return "Delivering by sea"; }

Transport create_truck(void) { return (Transport){ truck_deliver }; }
Transport create_ship(void) { return (Transport){ ship_deliver }; }

void plan_delivery(FactoryFn factory) {
    Transport t = factory();
    printf("%s\\n", t.deliver());
}`,
      },
    },
    pros: {
      bn: [
        'Creator ও concrete product-এর মধ্যে tight coupling থাকে না।',
        'Single Responsibility Principle মেনে creation code এক জায়গায় থাকে।',
        'Open/Closed Principle: পুরোনো code না ভেঙে নতুন product যোগ করা যায়।',
      ],
      en: [
        'Prevents tight coupling between creator code and concrete products.',
        'Single Responsibility Principle: product creation logic lives in one place.',
        'Open/Closed Principle: add new product types without breaking existing client code.',
      ],
    },
    cons: {
      bn: ['প্রতিটি product-এর জন্য নতুন subclass বানানোর ফলে code-এ file/class সংখ্যা বেড়ে যেতে পারে।'],
      en: ['Requires introducing extra creator subclasses, which can complicate simple codebases.'],
    },
    whenToUse: {
      bn: 'যখন exact object type runtime-এ ঠিক হয় বা future-এ নতুন product variant আসার সম্ভাবনা থাকে—কিন্তু শুধু একটি product থাকলে সাধারণ `new` বা helper function যথেষ্ট।',
      en: 'Use it when exact product types vary at runtime or through extensions. Skip it when you only have one fixed class with no real variation.',
    },
    commonMistakes: {
      bn: [
        'সিম্পল একটি class-এর জন্য অকারণে creator hierarchy বানিয়ে ফেলা।',
        'Factory method থেকে interface-এর বদলে concrete class return type ধরে নেওয়া।',
      ],
      en: [
        'Adding a creator hierarchy when only one simple concrete type exists.',
        'Exposing concrete types instead of the shared product interface from the factory method.',
      ],
    },
    keyTakeaway: {
      bn: 'Object বানানোর জায়গা আলাদা করো: parent class ব্যবহারের নিয়ম জানুক, subclass ঠিক করুক কোন product তৈরি হবে।',
      en: 'Separate object creation from object use: let the base class run the workflow while subclasses choose the product.',
    },
    relatedSlugs: ['abstract-factory', 'builder', 'prototype', 'template-method', 'iterator'],
  },

  {
    slug: 'abstract-factory',
    number: 2,
    category: 'creational',
    name: { bn: 'Abstract Factory', en: 'Abstract Factory' },
    shortSummary: {
      bn: 'Concrete class উল্লেখ না করেই সম্পর্কিত object-এর পুরো family (যেমন Modern Chair + Sofa + CoffeeTable) তৈরি করে।',
      en: 'Produces families of related objects without binding client code to their concrete classes.',
    },
    whatIsIt: {
      bn: 'Factory Method যেখানে একটি product বানায়, Abstract Factory সেখানে একই style বা variant-এর একগুচ্ছ সম্পর্কিত product (product family) বানানোর interface দেয়। ফলে চেয়ার ও সোফা সবসময় একই থিমের (সবগুলো Modern অথবা সবগুলো Victorian) হবে।',
      en: 'Abstract Factory defines a factory interface containing creation methods for every product in a related family. Choosing a concrete factory guarantees that all created products belong to the same compatible variant.',
    },
    problem: {
      bn: 'একটি furniture shop simulator-এ Chair, Sofa ও CoffeeTable—প্রতিটি Modern, Victorian ও ArtDeco স্টাইলে আছে। Client code যদি সরাসরি আলাদা class তৈরি করে, তবে Modern চেয়ারের সাথে ভুল করে Victorian সোফা মিশে যেতে পারে, আর নতুন স্টাইল যোগ করতে অনেক কোড বদলাতে হবে।',
      en: 'In a furniture simulator with Chair, Sofa, and CoffeeTable across Modern, Victorian, and ArtDeco styles, manually mixing classes risks pairing a Modern chair with a Victorian sofa, and adding a new style touches client code everywhere.',
    },
    whyNeeded: {
      bn: 'সম্পর্কিত product-গুলো যেন পরস্পরের সাথে মানানসই থাকে এবং পুরো theme বা variant এক জায়গা থেকেই বদলানো যায়—সেজন্যই Abstract Factory দরকার।',
      en: 'It guarantees compatibility within a product family and lets an application switch an entire variant family by swapping a single factory object.',
    },
    howItWorks: {
      bn: [
        'Product type × variant-এর একটি matrix বানিয়ে নাও (যেমন Chair/Sofa × Modern/Victorian)।',
        'প্রতিটি product type-এর জন্য আলাদা abstract interface declare করো।',
        'AbstractFactory interface-এ সব product তৈরির method declare করো।',
        'প্রতিটি variant-এর জন্য ConcreteFactory class তৈরি করো।',
        'App শুরুতে config দেখে একটি concrete factory বেছে নেবে এবং client-এ শুধু interface পাস করবে।',
      ],
      en: [
        'Map out a matrix of distinct product types against their variants.',
        'Declare individual interfaces for each product type (e.g., `Chair`, `Sofa`).',
        'Declare an `AbstractFactory` interface listing a creation method for each product in the family.',
        'Implement one concrete factory class per variant.',
        'Select the concrete factory once at startup/configuration and pass it around by its abstract interface.',
      ],
    },
    realLifeAnalogy: {
      bn: 'একটি ফার্নিচার শোরুমে Modern Collection প্যাকেজ বাছাই করলে সেখান থেকে পাওয়া চেয়ার, সোফা ও টেবিল সবই Modern ডিজাইনের হয়—আলাদা আলাদা মিলিয়ে নেওয়ার ঝামেলা থাকে না।',
      en: 'Ordering from a furniture brand’s Modern collection ensures the chair, sofa, and coffee table all match consistently without checking each piece manually.',
    },
    useCases: {
      bn: [
        'যখন কোডকে একাধিক related product family নিয়ে কাজ করতে হয় কিন্তু concrete class-এর ওপর নির্ভর করা যাবে না।',
        'Cross-platform UI (Windows/macOS button + checkbox) বা light/dark component families।',
        'যখন একটি class-এ অনেকগুলো Factory Method জমে আলাদা দায়িত্ব তৈরি করে।',
      ],
      en: [
        'When code must work with various families of related products without coupling to concrete classes.',
        'Cross-platform UI toolkits producing matching buttons, checkboxes, and menus per OS.',
        'When a single class grows cluttered with too many distinct factory responsibilities.',
      ],
    },
    uml: {
      viewBox: '0 0 760 310',
      caption: {
        bn: 'Concrete factory-গুলো একই family-র matching Chair ও Sofa তৈরি করে।',
        en: 'Each concrete factory produces matching Chair and Sofa instances from the same style family.',
      },
      nodes: [
        { id: 'af', x: 24, y: 24, w: 230, h: 100, stereotype: '<<interface>>', title: 'FurnitureFactory', fields: [], methods: ['+ createChair(): Chair', '+ createSofa(): Sofa'] },
        { id: 'modf', x: 16, y: 190, w: 155, h: 86, title: 'ModernFactory', fields: [], methods: ['+ createChair()', '+ createSofa()'] },
        { id: 'vicf', x: 185, y: 190, w: 155, h: 86, title: 'VictorianFactory', fields: [], methods: ['+ createChair()', '+ createSofa()'] },
        { id: 'chair', x: 420, y: 24, w: 145, h: 82, stereotype: '<<interface>>', title: 'Chair', fields: [], methods: ['+ sitOn()'] },
        { id: 'sofa', x: 590, y: 24, w: 145, h: 82, stereotype: '<<interface>>', title: 'Sofa', fields: [], methods: ['+ lieOn()'] },
        { id: 'mchair', x: 420, y: 190, w: 145, h: 76, title: 'ModernChair', fields: [], methods: ['+ sitOn()'] },
        { id: 'msofa', x: 590, y: 190, w: 145, h: 76, title: 'ModernSofa', fields: [], methods: ['+ lieOn()'] },
      ],
      edges: [
        { from: 'modf', to: 'af', type: 'implements' },
        { from: 'vicf', to: 'af', type: 'implements' },
        { from: 'mchair', to: 'chair', type: 'implements' },
        { from: 'msofa', to: 'sofa', type: 'implements' },
        { from: 'af', to: 'chair', type: 'creates', label: 'creates' },
      ],
    },
    flow: {
      title: { bn: 'Matching Family তৈরির ফ্লো', en: 'Product Family Creation Flow' },
      steps: [
        { actor: { bn: 'App Config', en: 'App Config' }, action: { bn: 'Style বাছে', en: 'Picks Variant' }, detail: { bn: 'Modern বা Victorian', en: 'Modern or Victorian' } },
        { actor: { bn: 'Factory', en: 'Factory' }, action: { bn: 'createChair()', en: 'createChair()' }, detail: { bn: 'Matching Chair', en: 'Matching Chair' } },
        { actor: { bn: 'Factory', en: 'Factory' }, action: { bn: 'createSofa()', en: 'createSofa()' }, detail: { bn: 'Matching Sofa', en: 'Matching Sofa' } },
        { actor: { bn: 'Client', en: 'Client' }, action: { bn: 'একসাথে ব্যবহার', en: 'Uses Family' }, detail: { bn: 'সব একই theme-এর', en: 'Consistent family' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'আলাদা style check করার বদলে একটি factory family inject করা হয়।',
        en: 'Injects a single matching factory instead of scattering style checks for every item.',
      },
      beforeTitle: { bn: 'Before (Risk of Mismatch)', en: 'Before (Risk of Mismatch)' },
      beforeCode: `function furnish(style) {
  const chair = style === 'modern' ? new ModernChair() : new VictorianChair();
  // Easy to accidentally mix variants here
  const sofa = new VictorianSofa();
  return [chair, sofa];
}`,
      afterTitle: { bn: 'After (Abstract Factory)', en: 'After (Abstract Factory)' },
      afterCode: `function furnish(factory) {
  return [factory.createChair(), factory.createSofa()];
}
const room = furnish(new ModernFactory());`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: 'Client শুধু `factory.createChair()` ও `factory.createSofa()` কল করে; সব item একই variant-এর হয়।',
          en: 'Client code calls factory methods without naming any concrete furniture class.',
        },
        code: `class ModernChair { sitOn() { return 'Modern Chair'; } }
class ModernSofa { lieOn() { return 'Modern Sofa'; } }
class VictorianChair { sitOn() { return 'Victorian Chair'; } }
class VictorianSofa { lieOn() { return 'Victorian Sofa'; } }

class ModernFactory {
  createChair() { return new ModernChair(); }
  createSofa() { return new ModernSofa(); }
}
class VictorianFactory {
  createChair() { return new VictorianChair(); }
  createSofa() { return new VictorianSofa(); }
}

function buildRoom(factory) {
  return [factory.createChair().sitOn(), factory.createSofa().lieOn()];
}
console.log(buildRoom(new ModernFactory()));`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `FurnitureFactory` interface দিয়ে family contract compile-time-এ যাচাই করা যায়।',
          en: 'PHP enforces matching return contracts on every concrete factory via `FurnitureFactory`.',
        },
        code: `<?php
interface Chair { public function sitOn(): string; }
interface Sofa { public function lieOn(): string; }
interface FurnitureFactory {
    public function createChair(): Chair;
    public function createSofa(): Sofa;
}
class ModernChair implements Chair { public function sitOn(): string { return 'Modern Chair'; } }
class ModernSofa implements Sofa { public function lieOn(): string { return 'Modern Sofa'; } }
class ModernFactory implements FurnitureFactory {
    public function createChair(): Chair { return new ModernChair(); }
    public function createSofa(): Sofa { return new ModernSofa(); }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে function pointers-এর একটি struct পুরো factory family হিসেবে পাস করা হয়।',
          en: 'C bundles multiple creation function pointers into one factory struct.',
        },
        code: `#include <stdio.h>
typedef struct {
    const char *(*create_chair)(void);
    const char *(*create_sofa)(void);
} FurnitureFactory;

const char *modern_chair(void) { return "Modern Chair"; }
const char *modern_sofa(void) { return "Modern Sofa"; }

void build_room(const FurnitureFactory *f) {
    printf("%s + %s\\n", f->create_chair(), f->create_sofa());
}`,
      },
    },
    pros: {
      bn: [
        'একই factory থেকে পাওয়া সব product পরস্পরের সাথে compatible থাকে।',
        'Client ও concrete product-এর tight coupling এড়ানো যায়।',
        'SRP ও OCP মেনে নতুন variant family যোগ করা সহজ হয়।',
      ],
      en: [
        'Guarantees compatibility across products returned by the same factory.',
        'Eliminates tight coupling between client code and concrete product classes.',
        'Supports SRP and OCP when introducing new variant families.',
      ],
    },
    cons: {
      bn: ['নতুন অনেক interface ও class তৈরি হওয়ায় কোড বড় ও জটিল মনে হতে পারে।'],
      en: ['Increases code complexity because every product and variant adds interfaces and classes.'],
    },
    whenToUse: {
      bn: 'যখন একাধিক সম্পর্কিত product-এর matching set দরকার (যেমন UI themes বা cross-platform widgets)।',
      en: 'Use it when your system manages families of related objects that must match each other.',
    },
    commonMistakes: {
      bn: [
        'শুধু একটি product থাকলে Abstract Factory ব্যবহার করা (সেখানে Factory Method যথেষ্ট)।',
        'নতুন product type (যেমন Lamp) ঘন ঘন যোগ হলে সব factory interface বারবার বদলাতে হয়।',
      ],
      en: [
        'Choosing Abstract Factory for a single product type instead of Factory Method.',
        'Ignoring that adding a new product kind requires updating the abstract factory and all concrete factories.',
      ],
    },
    keyTakeaway: {
      bn: 'একটি product চাইলে Factory Method; সম্পর্কিত product-এর matching family চাইলে Abstract Factory।',
      en: 'Factory Method makes one product; Abstract Factory produces matching families of related products.',
    },
    relatedSlugs: ['factory-method', 'builder', 'prototype', 'facade', 'singleton'],
  },

  {
    slug: 'builder',
    number: 3,
    category: 'creational',
    name: { bn: 'Builder', en: 'Builder' },
    shortSummary: {
      bn: 'জটিল object-কে ধাপে ধাপে (step by step) তৈরি করে এবং একই নির্মাণ প্রক্রিয়া দিয়ে ভিন্ন রূপ তৈরি করতে দেয়।',
      en: 'Constructs complex objects step by step so the same building process can yield different representations.',
    },
    whatIsIt: {
      bn: 'Builder Pattern জটিল object-এর নির্মাণ কোডকে মূল class থেকে বের করে আলাদা Builder object-এ রাখে। Constructor-এ ১০-১৫টি parameter দেওয়ার বদলে শুধু দরকারি ধাপগুলো একে একে কল করে object তৈরি করা হয়।',
      en: 'Builder extracts complex object construction out of its class into dedicated builder objects. Instead of a telescoping constructor with dozens of optional parameters, you invoke only the configuration steps you need.',
    },
    problem: {
      bn: 'ধরো একটি `House` বা `Car` object বানাতে অনেকগুলো optional অংশ লাগে—দেয়াল, দরজা, গ্যারেজ, পুল, বাগান। একটি constructor-এ সব parameter রাখলে বেশিরভাগ কল-এ `null, false, null, true` এভাবে লিখতে হয়, যা পড়া কঠিন।',
      en: 'Complex objects often need laborious initialization with many optional fields. Putting everything in one constructor creates unreadable calls full of `null` and `false` placeholders, or forces a sprawl of subclasses.',
    },
    whyNeeded: {
      bn: 'একই ধাপগুলো ভিন্ন order বা config-এ চালিয়ে ভিন্ন representation বানানো যায় এবং অপ্রয়োজনীয় constructor parameter এড়ানো যায়।',
      en: 'It removes ugly telescoping constructors and lets the same step sequence assemble completely different product representations (for instance, a real Car and its printed Manual).',
    },
    howItWorks: {
      bn: [
        'Builder interface-এ সাধারণ নির্মাণ ধাপগুলো declare করো (যেমন `setSeats()`, `setEngine()`)।',
        'প্রতিটি representation-এর জন্য ConcreteBuilder class তৈরি করো।',
        'ফলাফল ফেরত দেওয়ার জন্য `getResult()` বা `build()` method রাখো।',
        'প্রয়োজন হলে Director class বানিয়ে common recipe-গুলো এক জায়গায় রাখো (optional)।',
        'Client builder বেছে ধাপগুলো চালিয়ে ফলাফল নেবে।',
      ],
      en: [
        'Define a common Builder interface listing the construction steps.',
        'Create concrete builder classes for each product representation.',
        'Add a method to retrieve the finished result (and reset the builder if reused).',
        'Optionally introduce a Director class that executes reusable step recipes.',
        'Client code chooses a builder and obtains the finished product.',
      ],
    },
    realLifeAnalogy: {
      bn: 'একটি বাড়ি বানাতে রাজমিস্ত্রি ধাপে ধাপে দেয়াল, ছাদ, দরজা-জানালা তৈরি করেন। একই নকশা থেকে সাধারণ কাঠের বাড়িও হতে পারে, আবার বিলাসবহুল পাথরের বাড়িও হতে পারে—দুটোর জন্য সবসময় পুল দরকার পড়ে না।',
      en: 'Building a house happens step by step: walls, roof, doors, windows. Optional features like a pool or garden are added only when requested, while the same crew steps can construct very different homes.',
    },
    useCases: {
      bn: [
        'অনেক optional parameter সহ "telescoping constructor" দূর করতে।',
        'একই ধাপে ভিন্ন representation তৈরি করতে (যেমন Car ও CarManual, অথবা HTML ও PDF report)।',
        'Composite tree বা জটিল config/HTTP request/SQL query builder বানাতে।',
      ],
      en: [
        'To eliminate telescoping constructors with many optional parameters.',
        'When your code must produce different representations of a product (e.g., Car and Manual).',
        'When assembling Composite trees or other intricate step-by-step configurations.',
      ],
    },
    uml: {
      viewBox: '0 0 760 280',
      caption: {
        bn: 'Director নির্দিষ্ট ক্রমে Builder-এর ধাপগুলো কল করে; ConcreteBuilder চূড়ান্ত product তৈরি করে।',
        en: 'Director orchestrates steps through the Builder interface; ConcreteBuilders assemble the final product.',
      },
      nodes: [
        { id: 'dir', x: 20, y: 34, w: 185, h: 90, title: 'Director', fields: ['- builder'], methods: ['+ makeSportsCar()'] },
        { id: 'bi', x: 270, y: 24, w: 220, h: 112, stereotype: '<<interface>>', title: 'CarBuilder', fields: [], methods: ['+ reset()', '+ setSeats(n)', '+ setEngine(e)'] },
        { id: 'cb', x: 270, y: 182, w: 220, h: 82, title: 'SportsCarBuilder', fields: ['- car'], methods: ['+ getResult(): Car'] },
        { id: 'prod', x: 560, y: 182, w: 165, h: 74, title: 'Car', fields: ['seats, engine'], methods: [] },
      ],
      edges: [
        { from: 'dir', to: 'bi', type: 'has', label: 'uses' },
        { from: 'cb', to: 'bi', type: 'implements' },
        { from: 'cb', to: 'prod', type: 'creates', label: 'builds' },
      ],
    },
    flow: {
      title: { bn: 'ধাপে ধাপে নির্মাণের ফ্লো', en: 'Step-by-Step Build Flow' },
      steps: [
        { actor: { bn: 'Builder', en: 'Builder' }, action: { bn: 'reset()', en: 'reset()' }, detail: { bn: 'ফাঁকা product শুরু', en: 'Starts fresh' } },
        { actor: { bn: 'Steps', en: 'Steps' }, action: { bn: 'setSeats / Engine', en: 'Configure parts' }, detail: { bn: 'শুধু দরকারি ধাপ', en: 'Only needed options' } },
        { actor: { bn: 'Optional', en: 'Optional' }, action: { bn: 'setGPS()', en: 'setGPS()' }, detail: { bn: 'প্রয়োজন হলে যোগ', en: 'Skip if not needed' } },
        { actor: { bn: 'build()', en: 'build()' }, action: { bn: 'getResult()', en: 'getResult()' }, detail: { bn: 'তৈরি object ফেরত', en: 'Returns final object' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'দীর্ঘ parameter list-এর বদলে স্পষ্ট ও পাঠযোগ্য chained steps।',
        en: 'Replaces an unreadable positional constructor with explicit named steps.',
      },
      beforeTitle: { bn: 'Before (Telescoping Constructor)', en: 'Before (Telescoping Constructor)' },
      beforeCode: `const car = new Car(2, 'V8', true, false, true, null, 'red');
// Hard to tell which boolean enables GPS vs sunroof`,
      afterTitle: { bn: 'After (Builder)', en: 'After (Builder)' },
      afterCode: `const car = new CarBuilder()
  .setSeats(2)
  .setEngine('V8')
  .withGPS()
  .build();`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: 'Fluent `return this` chaining দিয়ে JavaScript-এ ধাপে ধাপে object তৈরি করা সহজ।',
          en: 'Returning `this` from each setter lets JavaScript callers chain only the steps they need.',
        },
        code: `class CarBuilder {
  constructor() { this.car = { seats: 4, engine: 'Standard', gps: false }; }
  setSeats(count) { this.car.seats = count; return this; }
  setEngine(type) { this.car.engine = type; return this; }
  withGPS() { this.car.gps = true; return this; }
  build() {
    const result = this.car;
    this.car = { seats: 4, engine: 'Standard', gps: false };
    return result;
  }
}
const sports = new CarBuilder().setSeats(2).setEngine('V8').withGPS().build();
console.log(sports);`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `self` return type দিয়ে fluent Builder method chain তৈরি করা হয়।',
          en: 'PHP uses `: self` return types for readable, type-safe fluent builder chains.',
        },
        code: `<?php
class Car {
    public function __construct(
        public int $seats = 4,
        public string $engine = 'Standard',
        public bool $gps = false
    ) {}
}
class CarBuilder {
    private int $seats = 4;
    private string $engine = 'Standard';
    private bool $gps = false;
    public function setSeats(int $n): self { $this->seats = $n; return $this; }
    public function setEngine(string $e): self { $this->engine = $e; return $this; }
    public function withGPS(): self { $this->gps = true; return $this; }
    public function build(): Car { return new Car($this->seats, $this->engine, $this->gps); }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে struct pointer গ্রহণ করে ধাপে ধাপে default config modify করলে telescoping parameter এড়ানো যায়।',
          en: 'In C, initializing defaults in a struct and mutating fields via helper functions mirrors Builder.',
        },
        code: `#include <stdio.h>
typedef struct { int seats; const char *engine; int gps; } Car;
Car car_default(void) { return (Car){ 4, "Standard", 0 }; }
void set_seats(Car *c, int n) { c->seats = n; }
void set_engine(Car *c, const char *e) { c->engine = e; }
void enable_gps(Car *c) { c->gps = 1; }

int main(void) {
    Car c = car_default();
    set_seats(&c, 2); set_engine(&c, "V8"); enable_gps(&c);
    printf("%d seats, %s, gps=%d\\n", c.seats, c.engine, c.gps);
}`,
      },
    },
    pros: {
      bn: [
        'Object ধাপে ধাপে তৈরি করা যায়, অপ্রয়োজনীয় step বাদ দেওয়া যায়।',
        'একই নির্মাণ প্রক্রিয়া দিয়ে ভিন্ন representation তৈরি করা যায়।',
        'Single Responsibility Principle: জটিল assembly code business logic থেকে আলাদা থাকে।',
      ],
      en: [
        'Constructs objects step by step and lets you defer or skip optional steps.',
        'Reuses the same construction sequence for different product representations.',
        'Single Responsibility Principle: isolates intricate assembly code from business logic.',
      ],
    },
    cons: {
      bn: ['একাধিক নতুন class তৈরি করতে হয় বলে সাধারণ object-এর জন্য code বেড়ে যায়।'],
      en: ['Increases overall complexity because it introduces extra builder and optional director classes.'],
    },
    whenToUse: {
      bn: 'যখন কোনো object-এর constructor অনেকগুলো optional parameter-এ ভারী হয়ে যায় অথবা একই ধাপ থেকে একাধিক রূপ তৈরি করতে হয়।',
      en: 'Use it for complex objects with many optional configuration steps or multiple output representations.',
    },
    commonMistakes: {
      bn: [
        'দুটি-তিনটি simple field-এর জন্য Builder বানিয়ে অকারণে boilerplate বাড়ানো।',
        '`build()` কল করার পর internal state reset না করে একই builder দিয়ে পরের object দূষিত করা।',
      ],
      en: [
        'Using Builder for tiny objects with two or three mandatory fields.',
        'Forgetting to reset builder state before constructing a second object.',
      ],
    },
    keyTakeaway: {
      bn: 'Constructor দীর্ঘ ও বিভ্রান্তিকর হলে ধাপে ধাপে নির্মাণের দায়িত্ব Builder-কে দাও।',
      en: 'When constructors grow unreadable with options, move assembly into step-by-step Builder methods.',
    },
    relatedSlugs: ['factory-method', 'abstract-factory', 'composite', 'prototype'],
  },

  {
    slug: 'prototype',
    number: 4,
    category: 'creational',
    name: { bn: 'Prototype', en: 'Prototype' },
    shortSummary: {
      bn: 'Concrete class-এর ওপর নির্ভর না করেই বিদ্যমান একটি object-কে clone/copy করে নতুন object তৈরি করে।',
      en: 'Copies existing objects without making your code depend on their concrete classes.',
    },
    whatIsIt: {
      bn: 'Prototype Pattern cloning-এর দায়িত্ব সরাসরি সেই object-কেই দেয় যাকে কপি করতে হবে। একটি common `clone()` method থাকে, যা object-এর private field-সহ হুবহু কপি তৈরি করে ফেরত দেয়।',
      en: 'Prototype delegates the cloning job to the object itself. Objects supporting cloning implement a common `clone()` method so clients can duplicate them without knowing their concrete class or accessing private fields.',
    },
    problem: {
      bn: 'ধরো একটি object-এর হুবহু কপি বানাতে চাও। বাইরে থেকে `new` করে প্রতিটি field কপি করতে গেলে দুটি বাধা আসে: (১) কিছু field `private` হওয়ায় বাইরে থেকে পড়া যায় না, এবং (২) তোমার কোডকে concrete class-এর নাম জানতে হয়।',
      en: 'Copying an object from the outside fails when fields are `private` or hidden, and forces the caller to couple tightly to the concrete class name.',
    },
    whyNeeded: {
      bn: 'কখনো object-টি কোনো interface-এর মাধ্যমে third-party code থেকে আসে—তার আসল class তোমার জানাও না। `clone()` থাকলে concrete class না জেনেই নিরাপদ কপি পাওয়া যায়।',
      en: 'When objects arrive behind an interface from external code, you cannot even name their concrete class. Letting each object clone itself keeps copying decoupled and preserves private state.',
    },
    howItWorks: {
      bn: [
        'Prototype interface তৈরি করে `clone()` method declare করো।',
        'প্রতিটি Concrete class-এ copy constructor বা `clone()` implement করো যা সব field (private সহ) কপি করবে।',
        'Subclass হলে parent-এর cloning logic কল করে base field-গুলোও কপি করো।',
        'প্রয়োজন হলে একটি Prototype Registry তৈরি করে commonly used preset objectগুলো name দিয়ে সংরক্ষণ করো।',
      ],
      en: [
        'Create a Prototype interface declaring a `clone()` method.',
        'Implement cloning inside each class (often via a copy constructor) so private fields are copied safely.',
        'In subclasses, call the parent clone logic to copy inherited fields as well.',
        'Optionally maintain a Prototype Registry mapping preset names to preconfigured objects.',
      ],
    },
    realLifeAnalogy: {
      bn: 'জীববিজ্ঞানে একটি কোষ বিভাজিত হয়ে (mitotic cell division) নিজের মতো আরেকটি অভিন্ন কোষ তৈরি করে—মূল কোষটিই এখানে prototype হিসেবে কাজ করে।',
      en: 'Mitotic cell division mirrors Prototype closely: the original cell actively splits into an identical copy of itself rather than being assembled from raw parts outside.',
    },
    useCases: {
      bn: [
        'যেসব object কপি করতে হবে তাদের concrete class-এর ওপর নির্ভর করতে না চাইলে।',
        'একই ধরনের config নিয়ে অনেক subclass বানানোর বদলে pre-built preset clone করতে চাইলে।',
        'Editor-এ shape/document duplicate করা বা Command history কপি রাখা।',
      ],
      en: [
        'When code should copy objects without depending on their concrete classes.',
        'When cloning pre-configured presets can replace a tree of configuration subclasses.',
        'Duplicating shapes, documents, or command history entries in editors.',
      ],
    },
    uml: {
      viewBox: '0 0 680 260',
      caption: {
        bn: 'Client শুধু Prototype interface-এর `clone()` কল করে; concrete class জানার দরকার নেই।',
        en: 'Client invokes `clone()` on the Prototype interface without knowing the concrete class.',
      },
      nodes: [
        { id: 'client', x: 24, y: 36, w: 155, h: 72, title: 'Client', fields: [], methods: ['+ copy(p)'] },
        { id: 'proto', x: 255, y: 24, w: 195, h: 86, stereotype: '<<interface>>', title: 'ShapePrototype', fields: [], methods: ['+ clone(): Shape'] },
        { id: 'rect', x: 165, y: 166, w: 170, h: 76, title: 'Rectangle', fields: ['width, height'], methods: ['+ clone()'] },
        { id: 'circle', x: 375, y: 166, w: 170, h: 76, title: 'Circle', fields: ['radius, color'], methods: ['+ clone()'] },
      ],
      edges: [
        { from: 'client', to: 'proto', type: 'uses', label: 'clones' },
        { from: 'rect', to: 'proto', type: 'implements' },
        { from: 'circle', to: 'proto', type: 'implements' },
      ],
    },
    flow: {
      title: { bn: 'Clone তৈরির ফ্লো', en: 'Object Cloning Flow' },
      steps: [
        { actor: { bn: 'Client', en: 'Client' }, action: { bn: 'clone() কল', en: 'Calls clone()' }, detail: { bn: 'Interface ধরে', en: 'Via interface' } },
        { actor: { bn: 'Original', en: 'Original' }, action: { bn: 'Private field পড়ে', en: 'Reads private state' }, detail: { bn: 'ভেতর থেকে নিরাপদ', en: 'Internal access' } },
        { actor: { bn: 'Clone', en: 'Clone' }, action: { bn: 'নতুন instance', en: 'Creates copy' }, detail: { bn: 'Nested state সহ', en: 'Deep copy if needed' } },
        { actor: { bn: 'Client', en: 'Client' }, action: { bn: 'স্বাধীনভাবে বদলায়', en: 'Edits safely' }, detail: { bn: 'Original অক্ষত', en: 'Original untouched' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'বাইরে থেকে field কপি করার বদলে object নিজেই নিজেকে কপি করে।',
        en: 'Moves copying logic inside the class so callers stay decoupled and private state is preserved.',
      },
      beforeTitle: { bn: 'Before (Coupled External Copy)', en: 'Before (Coupled External Copy)' },
      beforeCode: `const copy = new Circle();
copy.radius = original.radius;
// Fails if private fields exist and breaks on subclasses`,
      afterTitle: { bn: 'After (Prototype)', en: 'After (Prototype)' },
      afterCode: `const copy = original.clone();
// Works through the interface without knowing Circle`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: 'JavaScript-এ `clone()` method nested object সহ নতুন instance তৈরি করে original-কে অক্ষত রাখে।',
          en: 'A `clone()` method returns a fresh instance with copied values (including nested objects).',
        },
        code: `class Circle {
  #secretTag;
  constructor(radius, color, tag = 'base') {
    this.radius = radius;
    this.color = color;
    this.#secretTag = tag;
  }
  clone() {
    return new Circle(this.radius, this.color, this.#secretTag);
  }
}
const redCircle = new Circle(10, 'red', 'preset-1');
const copy = redCircle.clone();
copy.color = 'blue';
console.log(redCircle.color, copy.color); // red blue`,
      },
      php: {
        summary: {
          bn: 'PHP-তে built-in `clone $obj` এবং `__clone()` magic method দিয়ে deep copy কাস্টমাইজ করা যায়।',
          en: 'PHP supports `clone $obj` natively, and `__clone()` handles deep-copying nested objects.',
        },
        code: `<?php
class Circle {
    public function __construct(
        public int $radius,
        private string $secretTag = 'base'
    ) {}
    public function cloneItem(): self {
        return clone $this;
    }
    public function __clone(): void {
        // Clone nested object properties here when needed
    }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে struct copy সরাসরি assignment বা `clone` helper দিয়ে করা হয়; pointer field থাকলে deep copy করতে হয়।',
          en: 'C duplicates flat structs by value; helper functions perform deep copies when pointers exist.',
        },
        code: `#include <stdio.h>
typedef struct { int radius; const char *color; } Circle;

Circle circle_clone(const Circle *src) {
    return *src; // copy by value (deep-copy pointers separately)
}
int main(void) {
    Circle a = { 10, "red" };
    Circle b = circle_clone(&a);
    b.color = "blue";
    printf("%s %s\\n", a.color, b.color);
}`,
      },
    },
    pros: {
      bn: [
        'Concrete class-এর সাথে coupling ছাড়াই object clone করা যায়।',
        'বারবার initialization code না লিখে pre-built prototype কপি করা যায়।',
        'জটিল config preset-এর জন্য inheritance-এর ভালো বিকল্প।',
      ],
      en: [
        'Clones objects without coupling callers to concrete classes.',
        'Eliminates repeated setup code by cloning pre-built prototypes.',
        'Provides a practical alternative to inheritance for configuration presets.',
      ],
    },
    cons: {
      bn: ['Circular reference থাকা জটিল object clone করা কঠিন হতে পারে।'],
      en: ['Cloning intricate objects with circular references can be tricky.'],
    },
    whenToUse: {
      bn: 'যখন runtime-এ পাওয়া অজানা concrete class-এর copy দরকার বা একই ধরনের config preset বারবার তৈরি করতে হয়।',
      en: 'Use it when copying objects behind interfaces or duplicating preconfigured templates.',
    },
    commonMistakes: {
      bn: [
        'Shallow copy করে nested object/array শেয়ার হয়ে গেলে একটি বদলালে অন্যটিও বদলে যায়।',
        'Circular reference থাকলে infinite recursion হয়ে stack overflow হতে পারে।',
      ],
      en: [
        'Accidentally performing a shallow copy so clones share mutable nested objects.',
        'Ignoring circular references during deep cloning.',
      ],
    },
    keyTakeaway: {
      bn: 'বাইরে থেকে field হাতড়ে কপি না করে object-কে নিজেই নিজের `clone()` বানাতে দাও।',
      en: 'Let objects copy themselves via `clone()` instead of peeking at their internals from outside.',
    },
    relatedSlugs: ['factory-method', 'abstract-factory', 'composite', 'decorator', 'memento'],
  },

  {
    slug: 'singleton',
    number: 5,
    category: 'creational',
    name: { bn: 'Singleton', en: 'Singleton' },
    shortSummary: {
      bn: 'একটি class-এর কেবল একটি instance নিশ্চিত করে এবং সেই instance-এ একটি global access point দেয়।',
      en: 'Ensures a class has only one instance and provides a single global access point to it.',
    },
    whatIsIt: {
      bn: 'Singleton Pattern একই সাথে দুটি কাজ করে (ফলে এটি Single Responsibility Principle ভাঙে): (১) পুরো program জুড়ে একটি class-এর কেবল একটি instance তৈরি নিশ্চিত করা, এবং (২) সেটি সব জায়গা থেকে access করার একটি static উপায় দেওয়া।',
      en: 'Singleton enforces two constraints at once (which violates the Single Responsibility Principle): ensuring only a single instance of a class exists, and exposing a global static access point to that instance.',
    },
    problem: {
      bn: 'কোনো shared resource—যেমন একটি single database connection বা configuration object—পুরো app-এ বারবার তৈরি হলে সমস্যা হয়। আবার সাধারণ global variable যেকোনো জায়গা থেকে overwrite হয়ে যেতে পারে।',
      en: 'Some shared resources like a single database pool should not be recreated repeatedly, yet plain global variables offer no protection against being accidentally overwritten.',
    },
    whyNeeded: {
      bn: 'Constructor `private` রেখে শুধু `getInstance()` method চালু রাখলে কেউ বাইরে থেকে দ্বিতীয় instance তৈরি বা replace করতে পারে না। প্রথমবার কল হলে তবেই lazy initialization হয়।',
      en: 'Hiding the constructor behind `getInstance()` guarantees lazy initialization of one cached instance that external code cannot overwrite.',
    },
    howItWorks: {
      bn: [
        'Instance জমা রাখার জন্য একটি private static field যোগ করো।',
        'একটি public static `getInstance()` method declare করো।',
        'Method-এর ভেতর lazy initialization দাও: প্রথমবার তৈরি করে cache করো, পরেরবার একইটি ফেরত দাও।',
        'Class-এর constructor private করো যাতে সরাসরি `new` কল না করা যায়।',
        'Client code-এ সব `new` কল বদলে `getInstance()` বসাও।',
      ],
      en: [
        'Add a private static field to cache the sole instance.',
        'Declare a public static `getInstance()` creation method.',
        'Lazily create the instance on the first call, cache it, and return that same object thereafter.',
        'Make the constructor private so direct instantiation is blocked.',
        'Replace client constructor calls with `getInstance()`.',
      ],
    },
    realLifeAnalogy: {
      bn: 'একটি দেশের অফিশিয়াল সরকার একটিই থাকে। ভেতরের ব্যক্তিরা বদলালেও "Government of X" নামটি সেই একক global access point হিসেবেই কাজ করে।',
      en: 'A country has only one official government. Regardless of the individuals serving in office, "The Government of X" acts as a single global access point.',
    },
    useCases: {
      bn: [
        'যখন পুরো program-এ একটি class-এর ঠিক একটি instance থাকা বাধ্যতামূলক (যেমন shared DB object)।',
        'সাধারণ global variable-এর ওপর কঠোর নিয়ন্ত্রণ দরকার হলে।',
      ],
      en: [
        'When a single shared resource instance must serve the entire program (such as a database handle).',
        'When you need stricter control than an unprotected global variable allows.',
      ],
    },
    uml: {
      viewBox: '0 0 540 210',
      caption: {
        bn: 'Constructor private থাকে; সবাই static `getInstance()` দিয়ে একই instance পায়।',
        en: 'The constructor stays private; clients always retrieve the cached instance via `getInstance()`.',
      },
      nodes: [
        { id: 'client', x: 24, y: 58, w: 145, h: 72, title: 'Client', fields: [], methods: ['+ run()'] },
        { id: 'sing', x: 255, y: 24, w: 250, h: 140, title: 'Database', fields: ['- static instance: Database'], methods: ['- Database()', '+ static getInstance(): Database', '+ query(sql)'] },
      ],
      edges: [
        { from: 'client', to: 'sing', type: 'uses', label: 'getInstance()' },
      ],
    },
    flow: {
      title: { bn: 'Lazy Singleton Access ফ্লো', en: 'Lazy Singleton Access Flow' },
      steps: [
        { actor: { bn: 'Client A', en: 'Client A' }, action: { bn: 'getInstance()', en: 'getInstance()' }, detail: { bn: 'instance null', en: 'Instance is null' } },
        { actor: { bn: 'Singleton', en: 'Singleton' }, action: { bn: 'নতুন তৈরি + cache', en: 'Creates & caches' }, detail: { bn: 'প্রথমবারই হয়', en: 'Only once' } },
        { actor: { bn: 'Client B', en: 'Client B' }, action: { bn: 'getInstance()', en: 'getInstance()' }, detail: { bn: 'instance আছে', en: 'Already cached' } },
        { actor: { bn: 'Result', en: 'Result' }, action: { bn: 'একই object', en: 'Same instance' }, detail: { bn: 'A === B সত্য', en: 'A === B is true' } },
      ],
    },
    beforeAfter: {
      caption: {
        bn: 'যেকেউ নতুন instance তৈরি বা global overwrite করতে পারার বদলে নিয়ন্ত্রিত একক access point।',
        en: 'Prevents uncontrolled global replacement and repeated instantiation.',
      },
      beforeTitle: { bn: 'Before (Uncontrolled Global)', en: 'Before (Uncontrolled Global)' },
      beforeCode: `let db = new Database();
// Anywhere in the codebase:
db = new Database(); // accidental duplicate or overwrite`,
      afterTitle: { bn: 'After (Singleton)', en: 'After (Singleton)' },
      afterCode: `const db1 = Database.getInstance();
const db2 = Database.getInstance();
console.log(db1 === db2); // true`,
    },
    codeExamples: {
      javascript: {
        summary: {
          bn: 'JavaScript class-এ static field `#instance` ও symbol/guard ব্যবহার করে সরাসরি দ্বিতীয় `new` আটকানো যায়।',
          en: 'A static private field caches the sole instance; a guard prevents extra direct construction.',
        },
        code: `class Database {
  static #instance = null;
  constructor() {
    if (Database.#instance) {
      return Database.#instance;
    }
    this.connected = true;
    Database.#instance = this;
  }
  static getInstance() {
    if (!Database.#instance) {
      new Database();
    }
    return Database.#instance;
  }
}
const a = Database.getInstance();
const b = Database.getInstance();
console.log(a === b); // true`,
      },
      php: {
        summary: {
          bn: 'PHP-তে `private __construct()` এবং `private __clone()` দিয়ে একটিই instance নিশ্চিত করা হয়।',
          en: 'PHP blocks direct instantiation via `private function __construct()` and returns the static cache.',
        },
        code: `<?php
final class Database {
    private static ?Database $instance = null;
    private function __construct() {}
    private function __clone() {}

    public static function getInstance(): Database {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }
}`,
      },
      c: {
        summary: {
          bn: 'C-তে function-এর ভেতর `static` struct রেখে pointer return করলে পুরো program-এ একটিই instance থাকে।',
          en: 'In C, a file-scoped or function-local `static` struct returned by pointer provides one instance.',
        },
        code: `#include <stdio.h>
typedef struct { int connected; } Database;

Database *db_get_instance(void) {
    static Database instance = { 0 };
    if (!instance.connected) {
        instance.connected = 1; // lazy init
    }
    return &instance;
}
int main(void) {
    Database *a = db_get_instance();
    Database *b = db_get_instance();
    printf("Same: %d\\n", a == b); // 1
}`,
      },
    },
    pros: {
      bn: [
        'নিশ্চিত থাকা যায় যে class-এর একটিই instance আছে।',
        'সেটিতে একটি global access point পাওয়া যায়।',
        'প্রথমবার প্রয়োজনের সময়ই object তৈরি হয় (lazy initialization)।',
      ],
      en: [
        'Guarantees that a class has only one instance.',
        'Provides a single global access point to that instance.',
        'Initializes the object lazily only when first requested.',
      ],
    },
    cons: {
      bn: [
        'Single Responsibility Principle ভাঙে (একসাথে দুটি সমস্যা সমাধান করে)।',
        'Bad design লুকিয়ে রাখতে পারে—component-গুলো একে অপরকে বেশি জেনে ফেলে।',
        'Multithreaded পরিবেশে একাধিক thread যেন দুবার instance না বানায় সেজন্য বাড়তি সতর্কতা লাগে।',
        'Unit test-এ mock করা কঠিন, কারণ constructor private ও static method override করা যায় না।',
      ],
      en: [
        'Violates the Single Responsibility Principle by solving two problems at once.',
        'Can mask tight coupling and poor architecture across modules.',
        'Requires extra synchronization care in multithreaded environments.',
        'Hard to unit test because private constructors and static methods resist mocking.',
      ],
    },
    whenToUse: {
      bn: 'খুব সীমিত ক্ষেত্রে ব্যবহার করো যেখানে সত্যিই একক instance বাধ্যতামূলক; বেশিরভাগ আধুনিক app-এ Dependency Injection-এর মাধ্যমে shared instance পাস করা সহজতর ও testable।',
      en: 'Use sparingly when a single instance is genuinely mandatory; otherwise, prefer injecting a shared instance via DI for easier testing.',
    },
    commonMistakes: {
      bn: [
        'Global variable এড়ানোর নামে সব সার্ভিসকেই Singleton বানিয়ে ফেলা।',
        'Multithreaded language-এ thread-safe locking ছাড়া lazy check লেখা।',
      ],
      en: [
        'Turning ordinary services into Singletons instead of injecting dependencies.',
        'Writing non-thread-safe lazy initialization in concurrent runtimes.',
      ],
    },
    keyTakeaway: {
      bn: 'Singleton একক instance নিশ্চিত করে ঠিকই, কিন্তু SRP ভাঙে ও testing কঠিন করে—তাই ভেবেচিন্তে ব্যবহার করো।',
      en: 'Singleton guarantees one instance, yet costs you SRP and easy testing—use it carefully.',
    },
    relatedSlugs: ['facade', 'flyweight', 'abstract-factory', 'builder', 'prototype'],
  },
];
