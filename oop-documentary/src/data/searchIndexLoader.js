import { loadAllParts } from './documentaryData.js';

let cachedSearchIndex = null;
let inFlightSearchIndex = null;

function buildIndexFromParts(parts) {
  const entries = [];

  for (const part of parts) {
    if (part.topics && part.topics.length > 0) {
      for (const topic of part.topics) {
        entries.push({
          id: `${part.id}-${topic.id}`,
          badge: part.partCode,
          titleBn: topic.titleBn,
          titleEn: topic.titleEn,
          snippetBn: topic.explanation?.bn || '',
          snippetEn: topic.explanation?.en || '',
          target: { partId: part.id, hash: topic.id },
        });
      }
    }
  }

  const patternsPart = parts.find((part) => part.id === 'part-07');
  for (const pat of patternsPart?.patterns || []) {
    entries.push({
      id: `pat-${pat.slug}`,
      badge: `Pattern ${String(pat.number).padStart(2, '0')}`,
      titleBn: pat.name.bn,
      titleEn: pat.name.en,
      snippetBn: pat.shortSummary.bn,
      snippetEn: pat.shortSummary.en,
      target: { partId: 'part-07', patternSlug: pat.slug },
    });
  }

  const archSections = [
    { id: 'arch-part-a', titleBn: 'Advanced OOP (Coupling, Cohesion, DI, IoC)', titleEn: 'Advanced OOP (Coupling, Cohesion, DI, IoC)' },
    { id: 'arch-part-b', titleBn: 'Software Architecture (Layered, MVC, Clean, Hexagonal, DDD)', titleEn: 'Software Architecture (Layered, MVC, Clean, Hexagonal, DDD)' },
    { id: 'arch-interview', titleBn: 'Top 18 Architecture Interview Questions', titleEn: 'Top 18 Architecture Interview Questions' },
    { id: 'arch-roadmap', titleBn: '4-Week Practical Learning Roadmap', titleEn: '4-Week Practical Learning Roadmap' },
    { id: 'arch-capstone', titleBn: 'Mini E-commerce Backend Capstone Project', titleEn: 'Mini E-commerce Backend Capstone Project' },
    { id: 'arch-glossary', titleBn: 'Architecture Glossary (Key Terms)', titleEn: 'Architecture Glossary (Key Terms)' },
  ];

  for (const s of archSections) {
    entries.push({
      id: s.id,
      badge: 'PART 08',
      titleBn: s.titleBn,
      titleEn: s.titleEn,
      snippetBn: 'Advanced OOP ও Software Architecture',
      snippetEn: 'Advanced OOP & Software Architecture',
      target: { partId: 'part-08', hash: s.id },
    });
  }

  for (const part of parts) {
    if (part.isStructuredGuide && part.sections) {
      for (const sec of part.sections) {
        entries.push({
          id: `${part.id}-${sec.id}`,
          badge: part.partCode,
          titleBn: sec.title.bn,
          titleEn: sec.title.en,
          snippetBn: sec.shortLabel.bn,
          snippetEn: sec.shortLabel.en,
          target: { partId: part.id, hash: sec.id },
        });
        if (sec.topics) {
          for (const top of sec.topics) {
            entries.push({
              id: `${part.id}-${top.id}`,
              badge: part.partCode,
              titleBn: top.heading.bn,
              titleEn: top.heading.en,
              snippetBn: sec.shortLabel.bn,
              snippetEn: sec.shortLabel.en,
              target: { partId: part.id, hash: top.id },
            });
          }
        }
      }
    }
  }

  return entries;
}

export async function loadGlobalSearchIndex() {
  if (cachedSearchIndex) return cachedSearchIndex;
  if (inFlightSearchIndex) return inFlightSearchIndex;

  inFlightSearchIndex = loadAllParts()
    .then((parts) => {
      cachedSearchIndex = buildIndexFromParts(parts);
      return cachedSearchIndex;
    })
    .finally(() => {
      inFlightSearchIndex = null;
    });

  return inFlightSearchIndex;
}
