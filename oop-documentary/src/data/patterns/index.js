import { PATTERNS_CATALOG_META, DESIGN_PATTERN_CATEGORIES } from './catalogMeta.js';
import { CREATIONAL_PATTERNS } from './creationalPatterns.js';
import { STRUCTURAL_PATTERNS } from './structuralPatterns.js';
import { BEHAVIORAL_PATTERNS_A } from './behavioralPartA.js';
import { BEHAVIORAL_PATTERNS_B } from './behavioralPartB.js';

export const ALL_DESIGN_PATTERNS = [
  ...CREATIONAL_PATTERNS,
  ...STRUCTURAL_PATTERNS,
  ...BEHAVIORAL_PATTERNS_A,
  ...BEHAVIORAL_PATTERNS_B,
];

export const PATTERN_BY_SLUG = Object.fromEntries(
  ALL_DESIGN_PATTERNS.map((pattern) => [pattern.slug, pattern])
);

export { DESIGN_PATTERN_CATEGORIES };

export const PART_07_DATA = {
  ...PATTERNS_CATALOG_META,
  estimatedMinutes: 45,
  categories: DESIGN_PATTERN_CATEGORIES,
  patterns: ALL_DESIGN_PATTERNS,
  // Empty array keeps generic parts.length checks safe while Sidebar renders grouped patterns
  topics: [],
};
