import { NESTJS_PARTS_1_TO_7 } from './part09FoundationsData.js';
import {
  NESTJS_CONCLUSION,
  NESTJS_INTERVIEW_QA,
  NESTJS_PARTS_8_TO_13,
  NESTJS_PROJECT,
  NESTJS_RESOURCES,
  NESTJS_REVISION_SUMMARY,
  NESTJS_ROADMAP_PHASES,
} from './part09AdvancedData.js';

export const PART_09_DATA = {
  id: 'part-09',
  partCode: 'PART 09',
  shortId: '09',
  accent: 'teal',
  isStructuredGuide: true,
  estimatedMinutes: 35,
  badgeLabel: {
    bn: 'Beginner to Advanced, Backend Engineering, TypeScript',
    en: 'Beginner to Advanced, Backend Engineering, TypeScript',
  },
  title: {
    bn: 'NestJS Complete Architecture, Folder Structure & Request Lifecycle',
    en: 'NestJS Complete Architecture, Folder Structure & Request Lifecycle',
  },
  subtitle: {
    bn: 'এই ডকুমেন্টে NestJS-এর Architecture, Folder Structure, Module System, Dependency Injection, Request Lifecycle, Request-to-Response Flow, Database Interaction, Exception Handling এবং Advanced Software Architecture ধাপে ধাপে আলোচনা করা হয়েছে।',
    en: 'A step-by-step study guide covering NestJS architecture, modular folder structure, dependency injection, the HTTP request lifecycle, database interaction, exception handling, and advanced backend architecture.',
  },
  goal: {
    bn: 'শুধু কোড মুখস্থ না করে প্রতিটি NestJS component-এর ভেতরে কী হচ্ছে, কেন হচ্ছে এবং একটি HTTP Request কীভাবে Response হিসেবে ফিরে আসে তা পরিষ্কারভাবে বোঝা।',
    en: 'Understand what happens inside every NestJS layer and why each component exists instead of memorizing syntax.',
  },
  sections: [...NESTJS_PARTS_1_TO_7, ...NESTJS_PARTS_8_TO_13],
  interview: {
    questions: NESTJS_INTERVIEW_QA,
  },
  roadmap: {
    phases: NESTJS_ROADMAP_PHASES,
  },
  project: NESTJS_PROJECT,
  revision: NESTJS_REVISION_SUMMARY,
  conclusion: NESTJS_CONCLUSION,
  resources: NESTJS_RESOURCES,
};
