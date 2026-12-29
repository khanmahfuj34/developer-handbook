import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext.jsx';
import { useReadingProgress } from './hooks/useReadingProgress.js';
import { useActiveSection } from './hooks/useActiveSection.js';
import { ReadingProgressBar } from './components/ReadingProgressBar.jsx';
import { Header } from './components/Header.jsx';
import { SiteFooter } from './components/SiteFooter.jsx';
import { getCachedDocChrome, getCachedView, getRouteViewKey } from './utils/routeLoader.js';

function RouteLoadingFallback({ lang }) {
  return (
    <div className="route-loading-fallback" role="status" aria-live="polite">
      <p>{lang === 'bn' ? 'ডকুমেন্টেশন লোড হচ্ছে...' : 'Loading documentation...'}</p>
    </div>
  );
}

function DocumentaryShell() {
  const {
    lang,
    isHome,
    isOopHub,
    isNotFound,
    resourceVersion,
    sidebarCollapsed,
    activeHubId,
    activePart,
    activePartId,
    activePattern,
    activePatternSlug,
    activeSubtopicSlug,
    t,
  } = useApp();

  const viewKey = isNotFound
    ? '404'
    : isHome
    ? 'home'
    : isOopHub
    ? 'hub:oop'
    : activeSubtopicSlug
    ? `${activePartId}:sub:${activeSubtopicSlug}`
    : `${activePartId}:${activePatternSlug || 'overview'}`;
  const progress = useReadingProgress(viewKey);

  const routeViewKey = getRouteViewKey({
    isNotFound,
    hubId: activeHubId,
    partId: activePartId,
    patternSlug: activePatternSlug,
    subtopicSlug: activeSubtopicSlug,
  });

  const ActiveView = useMemo(
    () => getCachedView(routeViewKey),
    [routeViewKey, resourceVersion]
  );

  const docChrome = useMemo(
    () => (!isHome && !isNotFound ? getCachedDocChrome() : null),
    [isHome, isNotFound, resourceVersion]
  );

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
  }, [activePartId, activePart]);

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
        'future-development',
        'about-hub',
      ];
    }
    if (isOopHub) {
      return ['oop-overview', 'oop-core-modules', 'oop-solid-module', 'oop-next-steps'];
    }
    if (!activePart) {
      return [];
    }
    if (activeSubtopicSlug) {
      const hasExtra =
        activeSubtopicSlug === 'request-lifecycle' ||
        activeSubtopicSlug === 'clean-vs-hexagonal';
      return hasExtra
        ? ['subtopic-overview', 'subtopic-content', 'subtopic-extra']
        : ['subtopic-overview', 'subtopic-content'];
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
  }, [isNotFound, isHome, isOopHub, activePart, activePattern, activeSubtopicSlug]);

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

  const SidebarComp = docChrome?.Sidebar || null;
  const TableOfContentsComp = docChrome?.TableOfContents || null;
  const MobileTableOfContentsComp = docChrome?.MobileTableOfContents || null;
  const PartNavigationComp = docChrome?.PartNavigation || null;

  const mobileToc = MobileTableOfContentsComp ? (
    <MobileTableOfContentsComp
      activeSectionId={activeSectionId}
      onExpandTopic={handleExpandTopic}
    />
  ) : null;

  const partNavigation = PartNavigationComp ? <PartNavigationComp /> : null;

  const renderMainContent = () => {
    if (!ActiveView) {
      return <RouteLoadingFallback lang={lang} />;
    }
    if (isNotFound) {
      return (
        <>
          <ActiveView />
          <SiteFooter showBackToTop={false} />
        </>
      );
    }
    if (isHome) {
      return (
        <>
          <ActiveView />
          <SiteFooter showBackToTop />
        </>
      );
    }
    if (isOopHub) {
      return (
        <>
          {mobileToc}
          <ActiveView />
        </>
      );
    }
    if (!activePart) {
      return <RouteLoadingFallback lang={lang} />;
    }
    if (activeSubtopicSlug) {
      return (
        <>
          {mobileToc}
          <ActiveView subtopicSlug={activeSubtopicSlug} />
          {partNavigation}
        </>
      );
    }
    if (activePart.isDesignPatternsCatalog) {
      return (
        <>
          {mobileToc}
          {activePattern ? <ActiveView pattern={activePattern} /> : <ActiveView />}
          {partNavigation}
        </>
      );
    }
    if (
      activePart.isArchitectureGuide ||
      activePart.isLaravelGuide ||
      activePart.isStructuredGuide
    ) {
      return (
        <>
          {mobileToc}
          <ActiveView />
          {partNavigation}
        </>
      );
    }
    return (
      <>
        <ActiveView
          activePart={activePart}
          expandedTopics={expandedTopics}
          allExpanded={allExpanded}
          onExpandAll={handleExpandAll}
          onCollapseAll={handleCollapseAll}
          onToggleTopic={handleToggleTopic}
          mobileToc={mobileToc}
        />
        {partNavigation}
      </>
    );
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>
      <ReadingProgressBar progress={progress} />
      <Header progress={progress} />

      <div
        className={`app-shell ${
          isHome || isNotFound ? 'home-layout' : sidebarCollapsed ? 'sidebar-collapsed' : ''
        }`}
      >
        {!isHome && !isNotFound && SidebarComp && (
          <SidebarComp activeSectionId={activeSectionId} onExpandTopic={handleExpandTopic} />
        )}

        <main
          id="main-content"
          key={viewKey}
          className={`main-content ${isHome || isNotFound ? 'home-main' : ''}`}
        >
          {renderMainContent()}
        </main>

        {!isHome && !isNotFound && TableOfContentsComp && (
          <TableOfContentsComp
            activeSectionId={activeSectionId}
            onExpandTopic={handleExpandTopic}
          />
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
