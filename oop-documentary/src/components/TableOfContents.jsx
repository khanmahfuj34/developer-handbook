import React, { useState } from 'react';
import { ChevronDown, List } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

function buildTocItems(activePart, activePattern, activeHubId, activeSubtopicSlug, lang, t) {
  if (activeHubId === 'oop') {
    return [
      { id: 'oop-overview', label: t.tocOopOverview },
      { id: 'oop-core-modules', label: t.tocOopCore },
      { id: 'oop-solid-module', label: t.tocOopSolid },
      { id: 'oop-next-steps', label: t.tocOopNext },
    ];
  }

  if (!activePart) return [];

  if (activeSubtopicSlug) {
    const items = [
      { id: 'subtopic-overview', label: t.tocOverview },
      {
        id: 'subtopic-content',
        label:
          activeSubtopicSlug === 'interview-questions'
            ? lang === 'bn'
              ? 'প্রশ্নোত্তর তালিকা'
              : 'Questions & Answers'
            : activeSubtopicSlug === 'command-reference'
            ? lang === 'bn'
              ? 'কমান্ড টেবিল (১৫৩)'
              : 'Command Reference (153)'
            : activeSubtopicSlug === 'clean-vs-hexagonal'
            ? lang === 'bn'
              ? '৬টি আর্কিটেকচার তুলনা'
              : '6 Architectures Compared'
            : lang === 'bn'
            ? 'রিকোয়েস্ট লাইফসাইকেল'
            : 'Request Lifecycle Steps',
      },
    ];
    if (activeSubtopicSlug === 'request-lifecycle') {
      items.push({
        id: 'subtopic-extra',
        label:
          activePart.id === 'part-10'
            ? lang === 'bn'
              ? 'রিকোয়েস্ট সারাংশ'
              : 'Request Summary'
            : lang === 'bn'
            ? 'বাস্তব API ফ্লো'
            : 'Real API Flow',
      });
    } else if (activeSubtopicSlug === 'clean-vs-hexagonal') {
      items.push({
        id: 'subtopic-extra',
        label: lang === 'bn' ? 'ব্যবহারিক নিয়মাবলি' : 'Selection Rules',
      });
    }
    return items;
  }

  if (activePart.isDesignPatternsCatalog) {
    if (activePattern) {
      return [
        { id: 'pat-what', label: t.patWhatTitle },
        { id: 'pat-problem', label: t.patProblemTitle },
        { id: 'pat-analogy', label: t.patAnalogyTitle },
        { id: 'pat-flow', label: t.patFlowTitle },
        { id: 'pat-how', label: t.patHowTitle },
        { id: 'pat-uml', label: t.patUmlTitle },
        { id: 'pat-compare', label: t.patCompareTitle },
        { id: 'pat-code', label: t.patCodeTitle },
        { id: 'pat-usecases', label: t.patUseCasesTitle },
        { id: 'pat-proscons', label: t.patProsConsTitle },
        { id: 'pat-mistakes', label: t.patMistakesTitle },
      ];
    }
    return [
      { id: 'catalog-overview', label: t.tocCatalogOverview },
      { id: 'cat-creational', label: t.tocCatCreational },
      { id: 'cat-structural', label: t.tocCatStructural },
      { id: 'cat-behavioral', label: t.tocCatBehavioral },
    ];
  }

  if (activePart.isArchitectureGuide) {
    return [
      { id: 'arch-outcomes', label: t.tocArchOutcomes },
      { id: 'arch-part-a', label: t.tocArchPartA },
      { id: 'arch-part-b', label: t.tocArchPartB },
      { id: 'arch-interview', label: t.tocArchInterview },
      { id: 'arch-roadmap', label: t.tocArchRoadmap },
      { id: 'arch-capstone', label: t.tocArchCapstone },
      { id: 'arch-conclusion', label: t.tocArchConclusion },
      { id: 'arch-glossary', label: t.tocArchGlossary },
    ];
  }

  if (activePart.isStructuredGuide) {
    return [
      { id: 'guide-overview', label: t.tocOverview },
      ...activePart.sections.map((s) => ({
        id: s.id,
        label: s.shortLabel[lang],
      })),
    ];
  }

  const items = [
    {
      id: 'outcomes',
      label: activePart.learningOutcomes ? t.tocOutcomes : t.tocOverview,
    },
    ...activePart.topics.map((topic) => ({
      id: topic.id,
      label: `${topic.number}. ${lang === 'bn' ? topic.titleBn : topic.titleEn}`,
      isTopic: true,
    })),
  ];

  if (activePart.comparisonSection || activePart.confusionsSection) {
    items.push({ id: 'reference-summary', label: t.tocSummary });
  }
  if (activePart.quickRevision) {
    items.push({ id: 'quick-revision', label: t.tocRevision });
  }
  if (activePart.selfCheck) {
    items.push({ id: 'self-check', label: t.tocSelfCheck });
  }
  if (activePart.discussionQuestions) {
    items.push({ id: 'discussion-questions', label: t.tocDiscussion });
  }
  return items;
}

export function TableOfContents({ activeSectionId, onExpandTopic }) {
  const { lang, activePart, activePattern, activeHubId, activeSubtopicSlug, t } = useApp();
  const items = buildTocItems(activePart, activePattern, activeHubId, activeSubtopicSlug, lang, t);

  const handleSelect = (item) => {
    if (item.isTopic && onExpandTopic) {
      onExpandTopic(item.id);
    }
  };

  return (
    <aside className="toc-desktop" aria-label={t.tocTitle}>
      <h3 className="toc-heading">
        <List size={14} />
        <span>{t.tocOnThisPage}</span>
      </h3>
      <nav className="toc-links">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`toc-link ${activeSectionId === item.id ? 'active' : ''}`}
            onClick={() => handleSelect(item)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}

export function MobileTableOfContents({ activeSectionId, onExpandTopic }) {
  const { lang, activePart, activePattern, activeHubId, activeSubtopicSlug, t } = useApp();
  const [open, setOpen] = useState(false);
  const items = buildTocItems(activePart, activePattern, activeHubId, activeSubtopicSlug, lang, t);

  return (
    <div className="toc-mobile">
      <button
        type="button"
        className="toc-mobile-trigger"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
          <List size={16} style={{ color: 'var(--accent)' }} />
          {t.tocTitle}
        </span>
        <ChevronDown
          size={17}
          style={{
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s ease',
          }}
        />
      </button>

      {open && (
        <div className="toc-mobile-body">
          <nav className="toc-links" style={{ marginTop: '0.65rem' }}>
            {items.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`toc-link ${activeSectionId === item.id ? 'active' : ''}`}
                onClick={() => {
                  setOpen(false);
                  if (item.isTopic && onExpandTopic) onExpandTopic(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
