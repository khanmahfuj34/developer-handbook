import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Search, X } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import {
  BEGINNER_LEARNING_PATH,
  HUB_CATEGORIES,
  buildGlobalSearchIndex,
} from '../../data/hubCategories.js';
import { CategoryCard } from './CategoryCard.jsx';

export function HomePage() {
  const { lang, navigateToTarget, overallProgress, t } = useApp();
  const [query, setQuery] = useState('');

  const searchIndex = useMemo(() => buildGlobalSearchIndex(), []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return searchIndex
      .filter((item) =>
        `${item.titleEn} ${item.titleBn} ${item.snippetEn} ${item.snippetBn} ${item.badge}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 12);
  }, [query, searchIndex]);

  const activeCategories = useMemo(
    () => HUB_CATEGORIES.filter((c) => c.status === 'active').sort((a, b) => a.order - b.order),
    []
  );

  const plannedCategories = useMemo(
    () => HUB_CATEGORIES.filter((c) => c.status === 'planned').sort((a, b) => a.order - b.order),
    []
  );

  return (
    <div className="hub-home">
      {/* Hero Section */}
      <section className="hub-hero">
        <div className="hero-badges" style={{ marginBottom: '1rem' }}>
          <span className="hero-part-pill">dev-knowledge-hub</span>
          <span className="hero-meta-pill tabular">
            <BookOpen size={13} />
            {t.hubHeroStats}
          </span>
        </div>

        <h1 className="hub-hero-title">{t.hubHeroTitle}</h1>
        <p className="hub-hero-subtitle">{t.hubHeroSubtitle}</p>

        <div className="hub-cta-row">
          <button
            type="button"
            className="hub-btn-primary"
            onClick={() => navigateToTarget({ partId: 'part-01' })}
          >
            <span>{t.hubStartCta}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="hub-btn-secondary"
            onClick={() => navigateToTarget({ partId: 'part-08' })}
          >
            <span>{t.hubArchCta}</span>
          </button>
        </div>

        {/* Real Progress Tracker from localStorage */}
        <div className="hub-progress-card">
          <div className="hub-progress-top">
            <span className="hub-progress-label">
              <CheckCircle2 size={15} style={{ color: 'var(--semantic-success)' }} />
              {t.hubProgressTitle}
            </span>
            <span className="tabular hub-progress-num">
              {overallProgress.completedCount} / {overallProgress.totalCount} ({overallProgress.percent}%)
            </span>
          </div>
          <div className="revision-progress-bar" aria-hidden="true" style={{ marginBottom: 0 }}>
            <div
              className="revision-progress-fill"
              style={{ transform: `scaleX(${overallProgress.percent / 100})` }}
            />
          </div>
        </div>
      </section>

      {/* Global Search */}
      <section className="hub-search-section" aria-label="Search handbook">
        <div className="search-box" style={{ marginBottom: 0 }}>
          <Search size={16} className="search-icon" />
          <input
            id="hub-global-search"
            name="hubGlobalSearch"
            type="search"
            className="search-input hub-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.hubSearchPlaceholder}
            aria-label={t.hubSearchPlaceholder}
          />
          {query && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setQuery('')}
              aria-label={t.clearSearch}
            >
              <X size={15} />
            </button>
          )}
        </div>

        {query.trim() && (
          <div className="hub-search-results">
            {searchResults.length === 0 ? (
              <p className="empty-search">{t.noSearchResults}</p>
            ) : (
              searchResults.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="hub-search-item"
                  onClick={() => {
                    setQuery('');
                    navigateToTarget(item.target);
                  }}
                >
                  <div className="hub-search-item-left">
                    <span className="pattern-cat-tag tabular">{item.badge}</span>
                    <span className="hub-search-item-title">
                      {lang === 'bn' ? item.titleBn : item.titleEn}
                    </span>
                  </div>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              ))
            )}
          </div>
        )}
      </section>

      {/* Beginner 4-Step Path */}
      <section id="hub-path" className="arch-section">
        <div className="category-header">
          <h2>{t.hubPathHeading}</h2>
          <p>{t.hubPathSub}</p>
        </div>

        <div className="hub-path-grid">
          {BEGINNER_LEARNING_PATH.map((item) => (
            <button
              key={item.step}
              type="button"
              className="hub-path-card"
              onClick={() => navigateToTarget(item.target)}
            >
              <span className="pattern-num tabular">{item.step}</span>
              <h3>{item.title[lang]}</h3>
              <p>{item.desc[lang]}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Main Active Categories (OOP Core FIRST, Software Architecture SECOND) */}
      <section id="hub-categories" className="arch-section">
        <div className="category-header">
          <h2>{t.hubCategoriesHeading}</h2>
          <p>{t.hubCategoriesSub}</p>
        </div>

        <div className="hub-categories-grid">
          {activeCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Scalable Upcoming Tracks */}
      <section id="hub-upcoming" className="arch-section">
        <div className="category-header">
          <h2>{t.hubUpcomingHeading}</h2>
          <p>{t.hubUpcomingSub}</p>
        </div>

        <div className="hub-upcoming-grid">
          {plannedCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>
    </div>
  );
}
