import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, ExternalLink, Layers, Search, X } from 'lucide-react';
import { useApp } from '../../../context/AppContext.jsx';
import { RouteLink } from '../../../components/RouteLink.jsx';

export function DesignPatternsCatalog() {
  const { lang, activePart, selectPattern, t } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [catalogSearch, setCatalogSearch] = useState('');

  const query = catalogSearch.trim().toLowerCase();

  const visibleCategories = useMemo(() => {
    return activePart.categories
      .filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
      .map((cat) => {
        const patterns = activePart.patterns.filter((pat) => {
          if (pat.category !== cat.id) return false;
          if (!query) return true;
          const haystack = [
            pat.name.en,
            pat.name.bn,
            pat.slug,
            pat.shortSummary.en,
            pat.shortSummary.bn,
            pat.whatIsIt.en,
          ]
            .join(' ')
            .toLowerCase();
          return haystack.includes(query);
        });
        return { ...cat, patterns };
      })
      .filter((cat) => cat.patterns.length > 0);
  }, [activePart, selectedCategory, query]);

  return (
    <div className="catalog-wrap">
      <section className="part-hero">
        <div className="hero-top-row">
          <div className="hero-badges">
            <span className="hero-part-pill">{activePart.partCode}</span>
            <span className="hero-meta-pill">
              <Layers size={13} />
              {activePart.patterns.length} {t.patternsCountSuffix}
            </span>
            <a
              href={activePart.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-meta-pill source-link-pill"
            >
              <ExternalLink size={12} />
              <span>{t.sourceCreditLabel}: Refactoring.Guru</span>
            </a>
          </div>
        </div>

        <h1 className="hero-title">{activePart.title[lang]}</h1>
        <p className="hero-subtitle">{activePart.subtitle[lang]}</p>

        <div className="goal-callout">
          <div className="goal-callout-label">
            <BookOpen size={14} />
            <span>{t.partGoalLabel}</span>
          </div>
          <p>{activePart.goal[lang]}</p>
        </div>

        <div id="catalog-overview" className="intro-cards-grid">
          {activePart.introCards.map((card) => (
            <div key={card.id} className="intro-info-card">
              <h2>{card.title[lang]}</h2>
              <p>{card.body[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="catalog-controls">
        <div className="category-filter-row" role="group" aria-label="Pattern categories">
          <button
            type="button"
            className={`filter-chip ${selectedCategory === 'all' ? 'active' : ''}`}
            aria-pressed={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
          >
            {t.allPatternsFilter}
          </button>
          {activePart.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter-chip ${selectedCategory === cat.id ? 'active' : ''}`}
              aria-pressed={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.shortLabel[lang]} ({cat.count})
            </button>
          ))}
        </div>

        <div className="catalog-search-box">
          <Search size={15} className="search-icon" />
          <input
            id="pattern-catalog-search"
            name="patternCatalogSearch"
            type="search"
            className="search-input"
            value={catalogSearch}
            onChange={(e) => setCatalogSearch(e.target.value)}
            placeholder={t.patternSearchPlaceholder}
            aria-label={t.patternSearchPlaceholder}
          />
          {catalogSearch && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setCatalogSearch('')}
              aria-label={t.clearSearch}
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {visibleCategories.length === 0 ? (
        <div className="summary-section">
          <p className="empty-search">{t.noSearchResults}</p>
        </div>
      ) : (
        visibleCategories.map((cat) => (
          <section key={cat.id} id={`cat-${cat.id}`} className="category-section">
            <div className="category-header">
              <h2>
                {cat.label[lang]} <span className="tabular category-count">({cat.patterns.length})</span>
              </h2>
              <p>{cat.description[lang]}</p>
            </div>

            <div className="patterns-grid">
              {cat.patterns.map((pattern) => (
                <RouteLink
                  key={pattern.slug}
                  target={{ partId: 'part-07', patternSlug: pattern.slug }}
                  className="pattern-card"
                >
                  <div className="pattern-card-top">
                    <span className="pattern-num tabular">
                      {String(pattern.number).padStart(2, '0')} / 22
                    </span>
                    <span className="pattern-cat-tag">{cat.shortLabel[lang]}</span>
                  </div>
                  <h3 className="pattern-card-title">{pattern.name[lang]}</h3>
                  <p className="pattern-card-summary">{pattern.shortSummary[lang]}</p>
                  <span className="pattern-card-cta">
                    {t.openPatternBtn}
                    <ArrowRight size={14} />
                  </span>
                </RouteLink>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
