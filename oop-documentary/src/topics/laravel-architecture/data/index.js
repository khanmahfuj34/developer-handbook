import { LARAVEL_PARTS_1_TO_8 } from './part10CoreData.js';
import {
  LARAVEL_COMMAND_GROUPS,
  LARAVEL_COMMANDS_WARNING,
} from './part10CommandsData.js';
import {
  LARAVEL_ARCHITECTURAL_RULES,
  LARAVEL_COMPONENT_TABLE,
  LARAVEL_CONCLUSION,
  LARAVEL_PARTS_9_TO_17,
  LARAVEL_SECURITY_CHECKLIST,
} from './part10ProductionData.js';

export const PART_10_DATA = {
  id: 'part-10',
  partCode: 'PART 10',
  shortId: '10',
  accent: 'teal',
  isStructuredGuide: true,
  isLaravelGuide: true,
  estimatedMinutes: 55,
  badgeLabel: {
    bn: 'Beginner to Production-Level Guide',
    en: 'Beginner to Production-Level Guide',
  },
  specs: [
    { label: { bn: 'Framework', en: 'Framework' }, value: 'Laravel 13' },
    { label: { bn: 'Language', en: 'Language' }, value: 'PHP' },
    { label: { bn: 'Architecture', en: 'Architecture' }, value: 'MVC + Layered' },
    { label: { bn: 'API Style', en: 'API Style' }, value: 'RESTful API' },
    { label: { bn: 'Database', en: 'Database' }, value: 'MySQL / PostgreSQL' },
    { label: { bn: 'ORM', en: 'ORM' }, value: 'Eloquent ORM' },
  ],
  title: {
    bn: 'Laravel 13 Complete Architecture',
    en: 'Laravel 13 Complete Architecture',
  },
  subtitle: {
    bn: 'MVC থেকে শুরু করে Layered Architecture, ১৫ ধাপের Request Lifecycle, Folder Structure, Design Patterns, REST API Flow, Security, Performance, Testing এবং Production Deployment পর্যন্ত সম্পূর্ণ গাইড।',
    en: 'A complete beginner-to-production guide covering MVC, Layered Architecture, the 15-step request lifecycle, folder structure, design patterns, REST API flow, security, performance, testing, and deployment.',
  },
  goal: {
    bn: 'শুধু কোড লেখা নয়, প্রতিটি Laravel component-এর সুনির্দিষ্ট দায়িত্ব এবং ছোট Project থেকে Production-level REST API কীভাবে পরিষ্কারভাবে সাজাতে হয় তা বাস্তব উদাহরণ ও diagram-এর মাধ্যমে বোঝা।',
    en: 'Understand the exact responsibility of every Laravel component and how to structure clean, maintainable applications from small apps to production REST APIs.',
  },
  sections: [...LARAVEL_PARTS_1_TO_8, ...LARAVEL_PARTS_9_TO_17],
  securityChecklist: LARAVEL_SECURITY_CHECKLIST,
  commandGroups: LARAVEL_COMMAND_GROUPS,
  commandsWarning: LARAVEL_COMMANDS_WARNING,
  componentTable: LARAVEL_COMPONENT_TABLE,
  architecturalRules: LARAVEL_ARCHITECTURAL_RULES,
  conclusion: LARAVEL_CONCLUSION,
};
