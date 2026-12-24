import docxContent from '../topics/oop-solid/data/docxContent.json';
import docxParts46 from '../topics/oop-solid/data/docxParts46.json';
import { PART_META_EN, TOPIC_TECH_DETAILS } from '../topics/oop-solid/data/techDetailsAndEn.js';
import { PARTS_46_META_EN, TOPICS_46_META } from '../topics/oop-solid/data/parts46EnAndMeta.js';
import { PART_05_DATA } from '../topics/oop-solid/data/part05Data.js';
import { PART_07_DATA } from '../topics/design-patterns/data/index.js';
import { PART_08_DATA } from '../topics/software-architecture/data/part08ArchitectureData.js';
import { PART_09_DATA } from '../topics/nestjs-architecture/data/index.js';
import { PART_10_DATA } from '../topics/laravel-architecture/data/index.js';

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

function buildPart123(part) {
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

function buildPart46(part) {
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

const parts123 = docxContent.map(buildPart123);
const [part04Raw, part06Raw] = docxParts46;

export const PARTS = [
  ...parts123,
  buildPart46(part04Raw),
  PART_05_DATA,
  buildPart46(part06Raw),
  PART_07_DATA,
  PART_08_DATA,
  PART_09_DATA,
  PART_10_DATA,
];
