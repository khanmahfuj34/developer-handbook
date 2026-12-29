import React, { useEffect, useMemo, useRef } from 'react';
import {
  BookOpen,
  CheckCircle2,
  CheckSquare,
  Compass,
  GitCompare,
  Home,
  Layers,
  MessageSquare,
  Search,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { SUBTOPICS_BY_PART } from '../data/seoRoutes.js';
import { useSidebarActiveScroll } from '../hooks/useSidebarActiveScroll.js';
import { RouteLink } from './RouteLink.jsx';

export function Sidebar({ activeSectionId, onExpandTopic }) {
  const {
    lang,
    parts,
    isHome,
    activeHubId,
    activePart,
    activePartId,
    activePatternSlug,
    activeSubtopicSlug,
    searchQuery,
    setSearchQuery,
    mobileMenuOpen,
    setMobileMenuOpen,
    sidebarCollapsed,
    revisionChecks,
    t,
  } = useApp();

  const sidebarRef = useRef(null);
  const activeChapterKey =
    activeHubId === 'oop' ? 'hub:oop' : activePartId ? `part:${activePartId}` : null;

  useSidebarActiveScroll({
    containerRef: sidebarRef,
    activeChapterKey,
    isDesktopExpanded: !sidebarCollapsed,
    isMobileDrawerOpen: mobileMenuOpen,
    topOffset: 12,
  });

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTopics = useMemo(() => {
    if (
      !activePart ||
      activeHubId === 'oop' ||
      activePart.isDesignPatternsCatalog ||
      activePart.isArchitectureGuide ||
      activePart.isStructuredGuide
    ) {
      return [];
    }
    if (!normalizedQuery) return activePart.topics;
    return activePart.topics.filter((topic) => {
      const haystack = [
        topic.titleBn,
        topic.titleEn,
        topic.explanation.bn,
        topic.explanation.en,
        topic.realWorldExample.bn,
        topic.realWorldExample.en,
        topic.takeaway.bn,
        topic.takeaway.en,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [activePart, normalizedQuery]);

  const groupedPatterns = useMemo(() => {
    if (!activePart || !activePart.isDesignPatternsCatalog) return [];
    return activePart.categories
      .map((cat) => {
        const items = activePart.patterns.filter((pat) => {
          if (pat.category !== cat.id) return false;
          if (!normalizedQuery) return true;
          const haystack = [pat.name.en, pat.name.bn, pat.slug, pat.shortSummary.en, pat.shortSummary.bn]
            .join(' ')
            .toLowerCase();
          return haystack.includes(normalizedQuery);
        });
        return { ...cat, items };
      })
      .filter((group) => group.items.length > 0);
  }, [activePart, normalizedQuery]);

  const filteredParts = useMemo(() => {
    if ((!isHome && !activeHubId) || !normalizedQuery) return parts;
    return parts.filter((part) =>
      `${part.partCode} ${part.title.en} ${part.title.bn}`.toLowerCase().includes(normalizedQuery)
    );
  }, [parts, isHome, activeHubId, normalizedQuery]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  const handleTopicClick = (topicId) => {
    setMobileMenuOpen(false);
    if (onExpandTopic) {
      onExpandTopic(topicId);
    }
  };

  return (
    <>
      <div
        className={`sidebar-backdrop ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      <aside
        id="doc-sidebar"
        ref={sidebarRef}
        className={`sidebar-desktop ${mobileMenuOpen ? 'mobile-open' : ''}`}
        aria-label="Documentary navigation"
      >
        <div className="sidebar-drawer-header">
          <span className="brand-title">{t.brandTitle}</span>
          <button
            type="button"
            className="mobile-menu-btn"
            style={{ display: 'inline-flex' }}
            onClick={() => setMobileMenuOpen(false)}
            aria-label={t.closeMenu}
          >
            <X size={18} />
          </button>
        </div>

        <RouteLink
          target={{}}
          className={`sidebar-home-btn ${isHome ? 'active' : ''}`}
          aria-current={isHome ? 'page' : undefined}
        >
          <Home size={15} />
          <span>{t.homeBtn} — dev-knowledge-hub</span>
        </RouteLink>

        <div className="search-box">
          <Search size={15} className="search-icon" />
          <input
            id="sidebar-topic-search"
            name="topicSearch"
            type="search"
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              activePart?.isDesignPatternsCatalog ? t.patternSearchPlaceholder : t.searchPlaceholder
            }
            aria-label={t.searchPlaceholder}
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setSearchQuery('')}
              aria-label={t.clearSearch}
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="sidebar-section-label">{t.sidebarPartsLabel}</div>
        <nav className="parts-nav" aria-label="Parts">
          <RouteLink
            target={{ hubId: 'oop' }}
            className={`part-card-btn accent-teal ${activeHubId === 'oop' ? 'active' : ''}`}
            aria-current={activeHubId === 'oop' ? 'page' : undefined}
            data-chapter-active={activeHubId === 'oop' ? 'true' : undefined}
          >
            <div className="part-card-top">
              <span className="part-code-badge">OOP + SOLID</span>
              <span className="part-count">6 {t.oopModulesSuffix}</span>
            </div>
            <div className="part-card-title">{t.sidebarOopHubLabel}</div>
          </RouteLink>

          {(isHome || activeHubId ? filteredParts : parts).map((part) => {
            const isActive = part.id === activePartId;
            const countLabel = part.isDesignPatternsCatalog
              ? `${part.patternCount ?? part.patterns?.length ?? 0} ${t.patternsCountSuffix}`
              : part.isArchitectureGuide
              ? t.archCountLabel
              : part.isStructuredGuide
              ? `${part.sectionCount ?? part.sections?.length ?? 0} ${t.guideSectionsSuffix}`
              : `${part.topicCount ?? part.topics?.length ?? 0} ${t.topicsCountSuffix}`;
            return (
              <RouteLink
                key={part.id}
                target={{ partId: part.id }}
                className={`part-card-btn accent-${part.accent} ${isActive ? 'active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
                data-chapter-active={isActive ? 'true' : undefined}
              >
                <div className="part-card-top">
                  <span className="part-code-badge">{part.partCode}</span>
                  <span className="part-count">{countLabel}</span>
                </div>
                <div className="part-card-title">
                  {part.title[lang].replace(/^PART\s+\d+\s+—\s*/, '')}
                </div>
              </RouteLink>
            );
          })}
        </nav>

        <div className="sidebar-divider" />

        {activeHubId === 'oop' ? (
          <div className="sidebar-topics-list">
            {[
              { id: 'oop-overview', label: t.tocOopOverview },
              { id: 'oop-core-modules', label: t.tocOopCore },
              { id: 'oop-solid-module', label: t.tocOopSolid },
              { id: 'oop-next-steps', label: t.tocOopNext },
            ].map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`sidebar-topic-link ${activeSectionId === item.id ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sidebar-topic-num">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        ) : isHome || !activePart ? (
          <div className="sidebar-topics-list">
            <a
              href="#hub-path"
              className="sidebar-topic-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Compass size={14} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{t.tocHubPath}</span>
            </a>
            <a
              href="#hub-categories"
              className="sidebar-topic-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Layers size={14} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{t.tocHubCategories}</span>
            </a>
            <a
              href="#hub-upcoming"
              className="sidebar-topic-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              <BookOpen size={14} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{t.tocHubUpcoming}</span>
            </a>
          </div>
        ) : activePart.isDesignPatternsCatalog ? (
          <div className="sidebar-topics-list">
            <RouteLink
              target={{ partId: 'part-07' }}
              className={`sidebar-pattern-btn ${!activePatternSlug ? 'active' : ''}`}
            >
              <Layers size={14} style={{ flexShrink: 0 }} />
              <span>{t.allPatternsFilter}</span>
            </RouteLink>

            {groupedPatterns.length === 0 ? (
              <div className="empty-search">{t.noSearchResults}</div>
            ) : (
              groupedPatterns.map((group) => (
                <div key={group.id} className="sidebar-cat-group">
                  <div className="sidebar-cat-label">
                    {group.shortLabel[lang]} ({group.items.length})
                  </div>
                  {group.items.map((pat) => (
                    <RouteLink
                      key={pat.slug}
                      target={{ partId: 'part-07', patternSlug: pat.slug }}
                      className={`sidebar-pattern-btn ${activePatternSlug === pat.slug ? 'active' : ''}`}
                    >
                      <span className="sidebar-topic-num">
                        {String(pat.number).padStart(2, '0')}
                      </span>
                      <span>{pat.name[lang]}</span>
                    </RouteLink>
                  ))}
                </div>
              ))
            )}
          </div>
        ) : activePart.isStructuredGuide ? (
          <div className="sidebar-topics-list">
            {SUBTOPICS_BY_PART[activePart.id]?.length > 0 && (
              <div className="sidebar-cat-group">
                <div className="sidebar-cat-label">
                  {lang === 'bn' ? 'ডেডিকেটেড টপিক' : 'Focused Guides'}
                </div>
                <RouteLink
                  target={{ partId: activePart.id }}
                  className={`sidebar-pattern-btn ${!activeSubtopicSlug ? 'active' : ''}`}
                >
                  <Layers size={14} style={{ flexShrink: 0 }} />
                  <span>{lang === 'bn' ? 'সম্পূর্ণ গাইড' : 'Full Guide'}</span>
                </RouteLink>
                {SUBTOPICS_BY_PART[activePart.id].map((sub) => (
                  <RouteLink
                    key={sub.subtopicSlug}
                    target={{ partId: activePart.id, subtopicSlug: sub.subtopicSlug }}
                    className={`sidebar-pattern-btn ${activeSubtopicSlug === sub.subtopicSlug ? 'active' : ''}`}
                  >
                    <BookOpen size={13} style={{ flexShrink: 0 }} />
                    <span>{lang === 'bn' ? sub.breadcrumbLabelBn : sub.breadcrumbLabel}</span>
                  </RouteLink>
                ))}
              </div>
            )}
            {!activeSubtopicSlug &&
              activePart.sections
                .filter((sec) => {
                  if (!normalizedQuery) return true;
                  return `${sec.shortLabel.bn} ${sec.shortLabel.en} ${sec.title.bn} ${sec.title.en}`
                    .toLowerCase()
                    .includes(normalizedQuery);
                })
                .map((sec) => {
                  const done = Boolean(revisionChecks[`${activePart.id}-sec-${sec.id}`]);
                  return (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className={`sidebar-topic-link ${activeSectionId === sec.id ? 'active' : ''}`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <span className="sidebar-topic-num">
                        {done ? (
                          <CheckCircle2 size={13} style={{ color: 'var(--semantic-success)' }} />
                        ) : (
                          String(sec.partNumber).padStart(2, '0')
                        )}
                      </span>
                      <span>{sec.shortLabel[lang]}</span>
                    </a>
                  );
                })}
          </div>
        ) : activePart.isArchitectureGuide ? (
          <div className="sidebar-topics-list">
            {SUBTOPICS_BY_PART['part-08']?.length > 0 && (
              <div className="sidebar-cat-group">
                <div className="sidebar-cat-label">
                  {lang === 'bn' ? 'ডেডিকেটেড টপিক' : 'Focused Guides'}
                </div>
                <RouteLink
                  target={{ partId: 'part-08' }}
                  className={`sidebar-pattern-btn ${!activeSubtopicSlug ? 'active' : ''}`}
                >
                  <Layers size={14} style={{ flexShrink: 0 }} />
                  <span>{lang === 'bn' ? 'সম্পূর্ণ গাইড' : 'Full Guide'}</span>
                </RouteLink>
                {SUBTOPICS_BY_PART['part-08'].map((sub) => (
                  <RouteLink
                    key={sub.subtopicSlug}
                    target={{ partId: 'part-08', subtopicSlug: sub.subtopicSlug }}
                    className={`sidebar-pattern-btn ${activeSubtopicSlug === sub.subtopicSlug ? 'active' : ''}`}
                  >
                    <BookOpen size={13} style={{ flexShrink: 0 }} />
                    <span>{lang === 'bn' ? sub.breadcrumbLabelBn : sub.breadcrumbLabel}</span>
                  </RouteLink>
                ))}
              </div>
            )}
            {!activeSubtopicSlug &&
              [
                { id: 'arch-outcomes', label: t.tocArchOutcomes },
                { id: 'arch-part-a', label: t.tocArchPartA },
                { id: 'arch-part-b', label: t.tocArchPartB },
                { id: 'arch-interview', label: t.tocArchInterview },
                { id: 'arch-roadmap', label: t.tocArchRoadmap },
                { id: 'arch-capstone', label: t.tocArchCapstone },
                { id: 'arch-conclusion', label: t.tocArchConclusion },
                { id: 'arch-glossary', label: t.tocArchGlossary },
              ].map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`sidebar-topic-link ${activeSectionId === item.id ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="sidebar-topic-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item.label}</span>
                </a>
              ))}
          </div>
        ) : (
          <>
            <div className="sidebar-section-label">{t.sidebarTopicsLabel}</div>
            <div className="sidebar-topics-list">
              {filteredTopics.length === 0 ? (
                <div className="empty-search">{t.noSearchResults}</div>
              ) : (
                filteredTopics.map((topic) => (
                  <a
                    key={topic.id}
                    href={`#${topic.id}`}
                    className={`sidebar-topic-link ${activeSectionId === topic.id ? 'active' : ''}`}
                    onClick={() => handleTopicClick(topic.id)}
                  >
                    <span className="sidebar-topic-num">
                      {String(topic.number).padStart(2, '0')}
                    </span>
                    <span>{lang === 'bn' ? topic.titleBn : topic.titleEn}</span>
                  </a>
                ))
              )}
            </div>

            <div className="sidebar-divider" />

            <div className="sidebar-topics-list">
              <a
                href="#outcomes"
                className={`sidebar-topic-link ${activeSectionId === 'outcomes' ? 'active' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <BookOpen size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{activePart.learningOutcomes ? t.tocOutcomes : t.tocOverview}</span>
              </a>
              {(activePart.comparisonSection || activePart.confusionsSection) && (
                <a
                  href="#reference-summary"
                  className={`sidebar-topic-link ${
                    activeSectionId === 'reference-summary' ? 'active' : ''
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <GitCompare size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{t.tocSummary}</span>
                </a>
              )}
              {activePart.quickRevision && (
                <a
                  href="#quick-revision"
                  className={`sidebar-topic-link ${activeSectionId === 'quick-revision' ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <CheckSquare size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{t.tocRevision}</span>
                </a>
              )}
              {activePart.selfCheck && (
                <a
                  href="#self-check"
                  className={`sidebar-topic-link ${activeSectionId === 'self-check' ? 'active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <CheckCircle2 size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{t.tocSelfCheck}</span>
                </a>
              )}
              {activePart.discussionQuestions && (
                <a
                  href="#discussion-questions"
                  className={`sidebar-topic-link ${
                    activeSectionId === 'discussion-questions' ? 'active' : ''
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <MessageSquare size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{t.tocDiscussion}</span>
                </a>
              )}
            </div>
          </>
        )}
      </aside>
    </>
  );
}
