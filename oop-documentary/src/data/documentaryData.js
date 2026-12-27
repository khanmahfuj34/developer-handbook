function estimateMinutes(topics) {
  const wordCount = topics.reduce((acc, topic) => {
    const text = [
      topic.explanation.en,
      topic.realWorldExample.en,
      topic.whyItMatters.en,
      topic.commonMistake.en,
      topic.takeaway.en,
      topic.practicalUseCase?.en || '',
      topic.jsCode,
      topic.techDetails?.c?.code || '',
      topic.techDetails?.php?.code || '',
    ].join(' ');
    return acc + text.split(/\s+/).filter(Boolean).length;
  }, 120);
  return Math.max(8, Math.round(wordCount / 145));
}

function buildPart123(part, PART_META_EN, TOPIC_TECH_DETAILS) {
  const metaEn = PART_META_EN[part.id];
  if (!metaEn) {
    throw new Error(`Missing English metadata for ${part.id}`);
  }

  const topics = part.topics.map((topic) => {
    const tech = TOPIC_TECH_DETAILS[topic.id];
    if (!tech) {
      throw new Error(`Missing C/PHP technical details for ${topic.id}`);
    }
    return {
      ...topic,
      techDetails: tech,
    };
  });

  return {
    id: part.id,
    partCode: part.partCode,
    shortId: part.shortId,
    title: {
      bn: metaEn.titleBn,
      en: metaEn.titleEn,
    },
    rawTitle: part.rawTitle,
    subtitle: {
      bn: metaEn.subtitleBn,
      en: metaEn.subtitleEn,
    },
    accent: metaEn.accent,
    estimatedMinutes: estimateMinutes(topics),
    goal: {
      bn: part.goal.bn,
      en: metaEn.goalEn,
    },
    outcomesHeading: {
      bn: part.outcomesHeadingBn,
      en: 'Learning Outcomes',
    },
    learningOutcomes: {
      bn: part.learningOutcomes.bn,
      en: metaEn.learningOutcomesEn,
    },
    topics,
    quickRevisionHeading: {
      bn: part.quickRevisionHeading,
      en: metaEn.quickRevisionHeadingEn,
    },
    quickRevision: {
      bn: part.quickRevision.bn,
      en: metaEn.quickRevisionEn,
    },
    discussionHeading: {
      bn: part.discussionHeading,
      en: 'Discussion Questions',
    },
    discussionQuestions: {
      bn: part.discussionQuestions.bn,
      en: metaEn.discussionQuestionsEn,
    },
  };
}

function buildPart46(part, PARTS_46_META_EN, TOPICS_46_META) {
  const metaEn = PARTS_46_META_EN[part.id];
  if (!metaEn) {
    throw new Error(`Missing English metadata for ${part.id}`);
  }

  const topics = part.topics.map((topic) => {
    const tMeta = TOPICS_46_META[topic.id];
    if (!tMeta) {
      throw new Error(`Missing bilingual metadata for ${topic.id}`);
    }
    return {
      id: topic.id,
      number: topic.number,
      titleBn: `${topic.label} — ${topic.taglineBn}`,
      titleEn: tMeta.titleEn,
      rawTitle: topic.rawTitle,
      explanation: topic.explanation,
      realWorldExample: topic.realWorldExample,
      jsCode: topic.jsCode,
      practicalUseCase: tMeta.practicalUseCase,
      whyItMatters: topic.whyItMatters,
      commonMistake: {
        bn: topic.commonMistake.bn,
        en: tMeta.commonMistakeEn,
      },
      takeaway: topic.takeaway,
      techDetails: {
        c: {
          summary: tMeta.cSummary,
          code: topic.cCode,
        },
        php: {
          summary: tMeta.phpSummary,
          code: topic.phpCode,
        },
      },
    };
  });

  const built = {
    id: part.id,
    partCode: part.partCode,
    shortId: part.shortId,
    title: {
      bn: metaEn.titleBn,
      en: metaEn.titleEn,
    },
    rawTitle: part.rawTitle,
    subtitle: {
      bn: metaEn.subtitleBn,
      en: metaEn.subtitleEn,
    },
    accent: metaEn.accent,
    estimatedMinutes: estimateMinutes(topics),
    goal: {
      bn: part.goal.bn,
      en: metaEn.goalEn,
    },
    introBlock: {
      heading: {
        bn: part.introBlock.headingBn,
        en: metaEn.introHeadingEn,
      },
      bn: part.introBlock.bn,
      en: part.introBlock.en,
    },
    overviewList: {
      heading: {
        bn:
          part.overviewList.headingBn === part.introBlock.headingBn
            ? 'এক নজরে পাঁচটি Principle'
            : part.overviewList.headingBn,
        en: metaEn.overviewHeadingEn,
      },
      items: {
        bn: part.overviewList.itemsBn,
        en: metaEn.overviewItemsEn,
      },
      closingNote: {
        bn: part.overviewList.closingNoteBn,
        en: metaEn.overviewClosingEn,
      },
    },
    topics,
    comparisonSection: {
      heading: {
        bn: part.comparisonSection.headingBn,
        en: metaEn.comparisonHeadingEn,
      },
      items: {
        bn: part.comparisonSection.itemsBn,
        en: metaEn.comparisonItemsEn,
      },
    },
    confusionsSection: {
      heading: {
        bn: part.confusionsSection.headingBn,
        en: metaEn.confusionsHeadingEn,
      },
      items: {
        bn: part.confusionsSection.itemsBn,
        en: metaEn.confusionItemsEn,
      },
    },
    selfCheck: {
      heading: {
        bn: part.selfCheck.headingBn,
        en: metaEn.selfCheckHeadingEn,
      },
      questions: {
        bn: part.selfCheck.questionsBn,
        en: metaEn.selfCheckQuestionsEn,
      },
      answerKey: {
        bn: part.selfCheck.answerKeyBn,
        en: metaEn.answerKeyEn,
      },
    },
  };

  if (part.finalTakeaway) {
    built.finalTakeaway = {
      heading: {
        bn: 'Final takeaway',
        en: 'Final takeaway',
      },
      bn: part.finalTakeaway.bn,
      en: part.finalTakeaway.en,
    };
  }

  return built;
}

const PART_CACHE = new Map();
const IN_FLIGHT = new Map();
let PATTERN_MAP_CACHE = null;

const ORDERED_PART_IDS = [
  'part-01',
  'part-02',
  'part-03',
  'part-04',
  'part-05',
  'part-06',
  'part-07',
  'part-08',
  'part-09',
  'part-10',
];

function dedupeLoad(key, loader) {
  if (IN_FLIGHT.has(key)) return IN_FLIGHT.get(key);
  const promise = Promise.resolve()
    .then(loader)
    .finally(() => {
      IN_FLIGHT.delete(key);
    });
  IN_FLIGHT.set(key, promise);
  return promise;
}

export function getCachedPart(partId) {
  return partId ? PART_CACHE.get(partId) || null : null;
}

export function getCachedPattern(slug) {
  return slug && PATTERN_MAP_CACHE ? PATTERN_MAP_CACHE[slug] || null : null;
}

export async function loadPartData(partId) {
  if (!partId) return null;
  if (PART_CACHE.has(partId)) {
    return PART_CACHE.get(partId);
  }

  if (partId === 'part-01' || partId === 'part-02' || partId === 'part-03') {
    await dedupeLoad('group:oop-123', async () => {
      if (PART_CACHE.has('part-01') && PART_CACHE.has('part-02') && PART_CACHE.has('part-03')) {
        return;
      }
      const [contentMod, metaMod] = await Promise.all([
        import('../topics/oop-solid/data/docxContent.json'),
        import('../topics/oop-solid/data/techDetailsAndEn.js'),
      ]);
      const docxContent = contentMod.default || contentMod;
      const { PART_META_EN, TOPIC_TECH_DETAILS } = metaMod;
      for (const raw of docxContent) {
        const built = buildPart123(raw, PART_META_EN, TOPIC_TECH_DETAILS);
        PART_CACHE.set(built.id, built);
      }
    });
    return PART_CACHE.get(partId) || null;
  }

  if (partId === 'part-04' || partId === 'part-06') {
    await dedupeLoad('group:oop-46', async () => {
      if (PART_CACHE.has('part-04') && PART_CACHE.has('part-06')) {
        return;
      }
      const [contentMod, metaMod] = await Promise.all([
        import('../topics/oop-solid/data/docxParts46.json'),
        import('../topics/oop-solid/data/parts46EnAndMeta.js'),
      ]);
      const docxParts46 = contentMod.default || contentMod;
      const { PARTS_46_META_EN, TOPICS_46_META } = metaMod;
      const [part04Raw, part06Raw] = docxParts46;
      const part04 = buildPart46(part04Raw, PARTS_46_META_EN, TOPICS_46_META);
      const part06 = buildPart46(part06Raw, PARTS_46_META_EN, TOPICS_46_META);
      PART_CACHE.set(part04.id, part04);
      PART_CACHE.set(part06.id, part06);
    });
    return PART_CACHE.get(partId) || null;
  }

  if (partId === 'part-05') {
    return dedupeLoad('part:part-05', async () => {
      const mod = await import('../topics/oop-solid/data/part05Data.js');
      PART_CACHE.set('part-05', mod.PART_05_DATA);
      return mod.PART_05_DATA;
    });
  }

  if (partId === 'part-07') {
    return dedupeLoad('part:part-07', async () => {
      const mod = await import('../topics/design-patterns/data/index.js');
      PATTERN_MAP_CACHE = mod.PATTERN_BY_SLUG;
      PART_CACHE.set('part-07', mod.PART_07_DATA);
      return mod.PART_07_DATA;
    });
  }

  if (partId === 'part-08') {
    return dedupeLoad('part:part-08', async () => {
      const mod = await import('../topics/software-architecture/data/part08ArchitectureData.js');
      PART_CACHE.set('part-08', mod.PART_08_DATA);
      return mod.PART_08_DATA;
    });
  }

  if (partId === 'part-09') {
    return dedupeLoad('part:part-09', async () => {
      const mod = await import('../topics/nestjs-architecture/data/index.js');
      PART_CACHE.set('part-09', mod.PART_09_DATA);
      return mod.PART_09_DATA;
    });
  }

  if (partId === 'part-10') {
    return dedupeLoad('part:part-10', async () => {
      const mod = await import('../topics/laravel-architecture/data/index.js');
      PART_CACHE.set('part-10', mod.PART_10_DATA);
      return mod.PART_10_DATA;
    });
  }

  return null;
}

export async function loadAllParts() {
  const uniqueLoads = ['part-01', 'part-04', 'part-05', 'part-07', 'part-08', 'part-09', 'part-10'];
  await Promise.all(uniqueLoads.map((id) => loadPartData(id)));
  return ORDERED_PART_IDS.map((id) => PART_CACHE.get(id)).filter(Boolean);
}
