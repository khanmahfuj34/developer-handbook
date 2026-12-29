export function stripInlineFormatting(text) {
  return String(text || '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildFaqPageJsonLd(part, subtopicSlug, lang = 'en') {
  if (!part || subtopicSlug !== 'interview-questions') {
    return null;
  }

  let questions = [];
  if (part.id === 'part-09' && Array.isArray(part.interview?.questions)) {
    questions = part.interview.questions;
  } else if (part.id === 'part-08' && Array.isArray(part.partC?.questions)) {
    questions = part.partC.questions;
  }

  if (questions.length === 0) {
    return null;
  }

  const locale = lang === 'bn' ? 'bn' : 'en';

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: questions.map((item) => {
      const qText = stripInlineFormatting(item.q);
      const aText = stripInlineFormatting(item.a?.[locale] || item.a?.en || '');
      return {
        '@type': 'Question',
        name: qText,
        acceptedAnswer: {
          '@type': 'Answer',
          text: aText,
        },
      };
    }),
  };
}
