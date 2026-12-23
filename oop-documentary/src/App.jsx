import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext.jsx';
import { useReadingProgress } from './hooks/useReadingProgress.js';
import { useActiveSection } from './hooks/useActiveSection.js';
import { ReadingProgressBar } from './components/ReadingProgressBar.jsx';
import { Header } from './components/Header.jsx';
import { Sidebar } from './components/Sidebar.jsx';
import { PartHero } from './components/PartHero.jsx';
import { TopicSection } from './components/TopicSection.jsx';
import { QuickRevision } from './components/QuickRevision.jsx';
import { ReferenceSummarySection } from './components/ReferenceSummarySection.jsx';
import { SelfCheckSection } from './components/SelfCheckSection.jsx';
import { DiscussionSection } from './components/DiscussionSection.jsx';
import { MobileTableOfContents, TableOfContents } from './components/TableOfContents.jsx';
import { PartNavigation } from './components/PartNavigation.jsx';
import { DesignPatternsCatalog } from './components/patterns/DesignPatternsCatalog.jsx';
import { PatternDetailView } from './components/patterns/PatternDetailView.jsx';
import { ArchitectureView } from './components/architecture/ArchitectureView.jsx';

function DocumentaryShell() {
  const { activePart, activePartId, activePattern, activePatternSlug, t } = useApp();
  const viewKey = `${activePartId}:${activePatternSlug || 'overview'}`;
  const progress = useReadingProgress(viewKey);

  const [expandedTopics, setExpandedTopics] = useState(() => {
    const init = {};
    activePart.topics.forEach((topic) => {
      init[topic.id] = true;
    });
    return init;
  });

  useEffect(() => {
    const next = {};
    activePart.topics.forEach((topic) => {
      next[topic.id] = true;
    });
    setExpandedTopics(next);
  }, [activePartId]);

  const sectionIds = useMemo(() => {
    if (activePart.isDesignPatternsCatalog) {
      if (activePattern) {
        return [
          'pat-what',
          'pat-problem',
          'pat-analogy',
          'pat-flow',
          'pat-how',
          'pat-uml',
          'pat-compare',
          'pat-code',
          'pat-usecases',
          'pat-proscons',
          'pat-mistakes',
        ];
      }
      return ['catalog-overview', 'cat-creational', 'cat-structural', 'cat-behavioral'];
    }

    if (activePart.isArchitectureGuide) {
      return [
        'arch-outcomes',
        'arch-part-a',
        'arch-part-b',
        'arch-interview',
        'arch-roadmap',
        'arch-capstone',
        'arch-conclusion',
        'arch-glossary',
      ];
    }

    const ids = ['outcomes', ...activePart.topics.map((topic) => topic.id)];
    if (activePart.comparisonSection || activePart.confusionsSection) {
      ids.push('reference-summary');
    }
    if (activePart.quickRevision) {
      ids.push('quick-revision');
    }
    if (activePart.selfCheck) {
      ids.push('self-check');
    }
    if (activePart.discussionQuestions) {
      ids.push('discussion-questions');
    }
    return ids;
  }, [activePart, activePattern]);

  const activeSectionId = useActiveSection(sectionIds, viewKey);

  const handleToggleTopic = useCallback((topicId) => {
    setExpandedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  }, []);

  const handleExpandTopic = useCallback((topicId) => {
    setExpandedTopics((prev) => ({ ...prev, [topicId]: true }));
  }, []);

  const handleExpandAll = useCallback(() => {
    const next = {};
    activePart.topics.forEach((topic) => {
      next[topic.id] = true;
    });
    setExpandedTopics(next);
  }, [activePart.topics]);

  const handleCollapseAll = useCallback(() => {
    const next = {};
    activePart.topics.forEach((topic) => {
      next[topic.id] = false;
    });
    setExpandedTopics(next);
  }, [activePart.topics]);

  const allExpanded = useMemo(
    () => activePart.topics.every((topic) => expandedTopics[topic.id] !== false),
    [activePart.topics, expandedTopics]
  );

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>
      <ReadingProgressBar progress={progress} />
      <Header progress={progress} />

      <div className="app-shell">
        <Sidebar
          activeSectionId={activeSectionId}
          onExpandTopic={handleExpandTopic}
        />

        <main id="main-content" key={viewKey} className="main-content">
          {activePart.isDesignPatternsCatalog ? (
            <>
              <MobileTableOfContents
                activeSectionId={activeSectionId}
                onExpandTopic={handleExpandTopic}
              />
              {activePattern ? (
                <PatternDetailView pattern={activePattern} />
              ) : (
                <DesignPatternsCatalog />
              )}
              <PartNavigation />
            </>
          ) : activePart.isArchitectureGuide ? (
            <>
              <MobileTableOfContents
                activeSectionId={activeSectionId}
                onExpandTopic={handleExpandTopic}
              />
              <ArchitectureView />
              <PartNavigation />
            </>
          ) : (
            <>
              <PartHero
                allExpanded={allExpanded}
                onExpandAll={handleExpandAll}
                onCollapseAll={handleCollapseAll}
              />

              <MobileTableOfContents
                activeSectionId={activeSectionId}
                onExpandTopic={handleExpandTopic}
              />

              <section className="topics-stack" aria-label="Topics">
                {activePart.topics.map((topic) => (
                  <TopicSection
                    key={topic.id}
                    topic={topic}
                    isExpanded={expandedTopics[topic.id] !== false}
                    onToggle={handleToggleTopic}
                  />
                ))}
              </section>

              <ReferenceSummarySection />
              <QuickRevision />
              <SelfCheckSection />
              <DiscussionSection />
              <PartNavigation />
            </>
          )}
        </main>

        <TableOfContents
          activeSectionId={activeSectionId}
          onExpandTopic={handleExpandTopic}
        />
      </div>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <DocumentaryShell />
    </AppProvider>
  );
}
