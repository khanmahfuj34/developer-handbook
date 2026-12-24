import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext.jsx';
import { useReadingProgress } from './hooks/useReadingProgress.js';
import { useActiveSection } from './hooks/useActiveSection.js';
import { ReadingProgressBar } from './components/ReadingProgressBar.jsx';
import { Header } from './components/Header.jsx';
import { Sidebar } from './components/Sidebar.jsx';
import { HomePage } from './home/HomePage.jsx';
import { NotFoundView } from './components/NotFoundView.jsx';
import { PartHero } from './topics/oop-solid/components/PartHero.jsx';
import { TopicSection } from './topics/oop-solid/components/TopicSection.jsx';
import { QuickRevision } from './topics/oop-solid/components/QuickRevision.jsx';
import { ReferenceSummarySection } from './topics/oop-solid/components/ReferenceSummarySection.jsx';
import { SelfCheckSection } from './topics/oop-solid/components/SelfCheckSection.jsx';
import { DiscussionSection } from './topics/oop-solid/components/DiscussionSection.jsx';
import { MobileTableOfContents, TableOfContents } from './components/TableOfContents.jsx';
import { PartNavigation } from './components/PartNavigation.jsx';
import { DesignPatternsCatalog } from './topics/design-patterns/components/DesignPatternsCatalog.jsx';
import { PatternDetailView } from './topics/design-patterns/components/PatternDetailView.jsx';
import { ArchitectureView } from './topics/software-architecture/components/ArchitectureView.jsx';
import { StructuredGuideView } from './topics/nestjs-architecture/components/StructuredGuideView.jsx';
import { LaravelArchitectureView } from './topics/laravel-architecture/components/LaravelArchitectureView.jsx';
import { OopHubView } from './topics/oop-solid/components/OopHubView.jsx';

function DocumentaryShell() {
  const {
    isHome,
    isOopHub,
    isNotFound,
    sidebarCollapsed,
    activePart,
    activePartId,
    activePattern,
    activePatternSlug,
    t,
  } = useApp();
  const viewKey = isNotFound
    ? '404'
    : isHome
    ? 'home'
    : isOopHub
    ? 'hub:oop'
    : `${activePartId}:${activePatternSlug || 'overview'}`;
  const progress = useReadingProgress(viewKey);

  const [expandedTopics, setExpandedTopics] = useState(() => {
    const init = {};
    if (activePart?.topics) {
      activePart.topics.forEach((topic) => {
        init[topic.id] = true;
      });
    }
    return init;
  });

  useEffect(() => {
    if (!activePart?.topics) return;
    const next = {};
    activePart.topics.forEach((topic) => {
      next[topic.id] = true;
    });
    setExpandedTopics(next);
  }, [activePartId]);

  const sectionIds = useMemo(() => {
    if (isNotFound) {
      return [];
    }
    if (isHome) {
      return [
        'knowledge-areas',
        'featured-articles',
        'learning-paths',
        'popular-docs',
        'developer-resources',
        'about-hub',
      ];
    }
    if (isOopHub) {
      return ['oop-overview', 'oop-core-modules', 'oop-solid-module', 'oop-next-steps'];
    }
    if (!activePart) {
      return [];
    }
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
    if (activePart.isStructuredGuide) {
      return ['guide-overview', ...activePart.sections.map((s) => s.id)];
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
  }, [isNotFound, isHome, isOopHub, activePart, activePattern]);

  const activeSectionId = useActiveSection(sectionIds, viewKey);

  const handleToggleTopic = useCallback((topicId) => {
    setExpandedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  }, []);

  const handleExpandTopic = useCallback((topicId) => {
    setExpandedTopics((prev) => ({ ...prev, [topicId]: true }));
  }, []);

  const handleExpandAll = useCallback(() => {
    if (!activePart?.topics) return;
    const next = {};
    activePart.topics.forEach((topic) => {
      next[topic.id] = true;
    });
    setExpandedTopics(next);
  }, [activePart]);

  const handleCollapseAll = useCallback(() => {
    if (!activePart?.topics) return;
    const next = {};
    activePart.topics.forEach((topic) => {
      next[topic.id] = false;
    });
    setExpandedTopics(next);
  }, [activePart]);

  const allExpanded = useMemo(
    () =>
      activePart?.topics
        ? activePart.topics.every((topic) => expandedTopics[topic.id] !== false)
        : true,
    [activePart, expandedTopics]
  );

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>
      <ReadingProgressBar progress={progress} />
      <Header progress={progress} />

      <div className={`app-shell ${isHome || isNotFound ? 'home-layout' : sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        {!isHome && !isNotFound && <Sidebar activeSectionId={activeSectionId} onExpandTopic={handleExpandTopic} />}

        <main id="main-content" key={viewKey} className={`main-content ${isHome || isNotFound ? 'home-main' : ''}`}>
          {isNotFound ? (
            <>
              <NotFoundView />
              <footer className="site-footer">
                <span>{t.footerText}</span>
              </footer>
            </>
          ) : isHome ? (
            <>
              <HomePage />
              <footer className="site-footer">
                <span>{t.footerText}</span>
                <button
                  type="button"
                  className="icon-action-btn"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  <ArrowUp size={14} />
                  <span>{t.backToTop}</span>
                </button>
              </footer>
            </>
          ) : isOopHub ? (
            <>
              <MobileTableOfContents
                activeSectionId={activeSectionId}
                onExpandTopic={handleExpandTopic}
              />
              <OopHubView />
            </>
          ) : activePart.isDesignPatternsCatalog ? (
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
          ) : activePart.isLaravelGuide ? (
            <>
              <MobileTableOfContents
                activeSectionId={activeSectionId}
                onExpandTopic={handleExpandTopic}
              />
              <LaravelArchitectureView />
              <PartNavigation />
            </>
          ) : activePart.isStructuredGuide ? (
            <>
              <MobileTableOfContents
                activeSectionId={activeSectionId}
                onExpandTopic={handleExpandTopic}
              />
              <StructuredGuideView />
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

        {!isHome && !isNotFound && (
          <TableOfContents activeSectionId={activeSectionId} onExpandTopic={handleExpandTopic} />
        )}
      </div>
    </>
  );
}

export default function App({ initialRoute = null } = {}) {
  return (
    <AppProvider initialRoute={initialRoute}>
      <DocumentaryShell />
    </AppProvider>
  );
}
