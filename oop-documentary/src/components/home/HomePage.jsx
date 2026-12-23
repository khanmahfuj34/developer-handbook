import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Blocks,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  Compass,
  Landmark,
  Layers,
  Play,
  Search,
  Shapes,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import {
  BEGINNER_LEARNING_PATH,
  FEATURED_TUTORIALS,
  HUB_CATEGORIES,
  HUB_STATS,
  buildGlobalSearchIndex,
} from '../../data/hubCategories.js';
import { CategoryCard } from './CategoryCard.jsx';
import { FeaturedTutorialCard } from './FeaturedTutorialCard.jsx';
import { HeroVisual } from './HeroVisual.jsx';

const STAT_ICON_MAP = {
  layers: Layers,
  code: Code2,
  shapes: Shapes,
  compass: Compass,
};

const ROADMAP_ICON_MAP = {
  blocks: Blocks,
  shield: Layers,
  compass: Compass,
  landmark: Landmark,
};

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

  const jumpToRoadmap = () => {
    const el = document.getElementById('learning-journey');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="landing-page">
      {/* Band 1: Split Hero */}
      <section className="landing-hero">
        <div className="landing-hero-copy">
          <p className="landing-hero-badge">{t.hubHeroBadge}</p>
          <h1 className="landing-hero-title">{t.hubHeroTitle}</h1>
          <p className="hub-hero-subtitle">{t.hubHeroSubtitle}</p>

          <div className="landing-cta-row">
            <button
              type="button"
              className="hub-btn-primary"
              onClick={() => navigateToTarget({ partId: 'part-01' })}
            >
              <Play size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{t.hubStartCta}</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="hub-btn-secondary"
              onClick={jumpToRoadmap}
            >
              <BookOpen size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{t.hubViewPathCta}</span>
            </button>
          </div>

          <ul className="landing-trust-list">
            <li>
              <Check size={15} strokeWidth={2} aria-hidden="true" />
              <span>{t.hubTrustBilingual}</span>
            </li>
            <li>
              <Check size={15} strokeWidth={2} aria-hidden="true" />
              <span>{t.hubTrustCode}</span>
            </li>
            <li>
              <Check size={15} strokeWidth={2} aria-hidden="true" />
              <span>{t.hubTrustScenarios}</span>
            </li>
          </ul>
        </div>

        <HeroVisual />
      </section>

      {/* Band 2: Grounded Stats Strip */}
      <section className="landing-stats-bar" aria-label="Curriculum overview">
        {HUB_STATS.map((stat) => {
          const Icon = STAT_ICON_MAP[stat.icon] || Layers;
          return (
            <div key={stat.id} className="landing-stat-item">
              <Icon size={20} strokeWidth={1.75} className="landing-stat-icon" aria-hidden="true" />
              <div className="landing-stat-text">
                <strong className="landing-stat-value tabular">{stat.value}</strong>
                <span className="landing-stat-title">{stat.title[lang]}</span>
                <span className="landing-stat-sub">{stat.sub[lang]}</span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Band 3: Search & Live Progress */}
      <section className="landing-utility-band" aria-label="Search and learning progress">
        <div className="landing-search-wrap">
          <label htmlFor="hub-global-search" className="sr-only">
            {t.hubSearchHeading}
          </label>
          <div className="landing-search-box">
            <Search size={17} strokeWidth={1.75} className="landing-search-icon" aria-hidden="true" />
            <input
              id="hub-global-search"
              name="hubGlobalSearch"
              type="search"
              className="landing-search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.hubSearchPlaceholder}
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setQuery('')}
                aria-label={t.clearSearch}
              >
                <X size={15} strokeWidth={1.75} />
              </button>
            )}
          </div>

          {query.trim() && (
            <div className="hub-search-results" role="region" aria-live="polite">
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
                    <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        <div className="landing-progress-box">
          <div className="hub-progress-top">
            <span className="hub-progress-label">
              <CheckCircle2 size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{t.hubProgressTitle}</span>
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
          <button
            type="button"
            className="landing-progress-action"
            onClick={() => navigateToTarget({ partId: 'part-01' })}
          >
            <span>{t.hubContinueBtn}</span>
            <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Band 4: Core Learning Tracks */}
      <section id="learning-tracks" className="landing-section">
        <div className="landing-section-head">
          <div>
            <p className="landing-section-kicker">{t.hubTracksKicker}</p>
            <h2 className="landing-section-title">{t.hubCategoriesHeading}</h2>
            <p className="landing-section-sub">{t.hubCategoriesSub}</p>
          </div>

          <button
            type="button"
            className="landing-text-action"
            onClick={() => navigateToTarget({ partId: 'part-01' })}
          >
            <span>{t.hubExploreAllTopics}</span>
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="tracks-grid">
          {activeCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Band 5: Recommended Learning Roadmap */}
      <section id="learning-journey" className="landing-section">
        <div className="landing-section-head">
          <div>
            <p className="landing-section-kicker">{t.hubRoadmapKicker}</p>
            <h2 className="landing-section-title">{t.hubPathHeading}</h2>
          </div>
          <p className="landing-section-aside">{t.hubPathSub}</p>
        </div>

        <ol className="roadmap-grid">
          {BEGINNER_LEARNING_PATH.map((item, idx) => {
            const Icon = ROADMAP_ICON_MAP[item.icon] || Blocks;
            return (
              <li key={item.stepNumber} className="roadmap-item">
                <button
                  type="button"
                  className="roadmap-card"
                  onClick={() => navigateToTarget(item.target)}
                >
                  <div className="roadmap-card-head">
                    <span className="roadmap-step-pill tabular">{item.stepLabel[lang]}</span>
                    <Icon size={18} strokeWidth={1.75} className="roadmap-icon" aria-hidden="true" />
                  </div>
                  <h3 className="roadmap-card-title">{item.title[lang]}</h3>
                  <p className="roadmap-card-desc">{item.desc[lang]}</p>
                </button>
                {idx < BEGINNER_LEARNING_PATH.length - 1 && (
                  <ArrowRight
                    size={16}
                    strokeWidth={1.75}
                    className="roadmap-connector"
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {/* Band 6: Featured Tutorials + Upcoming Topics */}
      <section id="featured-tutorials" className="landing-lower-split">
        <div className="landing-featured-col">
          <div className="landing-section-head compact">
            <div>
              <h2 className="landing-section-title">{t.hubFeaturedHeading}</h2>
              <p className="landing-section-sub">{t.hubFeaturedSub}</p>
            </div>
            <button
              type="button"
              className="landing-text-action"
              onClick={() => navigateToTarget({ partId: 'part-07' })}
            >
              <span>{t.hubViewAllBtn}</span>
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <div className="featured-grid">
            {FEATURED_TUTORIALS.map((tutorial) => (
              <FeaturedTutorialCard key={tutorial.id} tutorial={tutorial} />
            ))}
          </div>
        </div>

        <div className="landing-upcoming-col">
          <div className="landing-section-head compact">
            <div>
              <h2 className="landing-section-title">{t.hubUpcomingHeading}</h2>
              <p className="landing-section-sub">{t.hubUpcomingSub}</p>
            </div>
          </div>

          <ul className="upcoming-list">
            {plannedCategories.map((category) => (
              <li key={category.id} className="upcoming-row">
                <div className="upcoming-row-text">
                  <h3 className="upcoming-row-title">{category.title[lang]}</h3>
                  <p className="upcoming-row-desc">{category.description[lang]}</p>
                </div>
                <span className="upcoming-badge">{t.hubComingSoonBadge}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Band 7: About Strip */}
      <section id="about-hub" className="landing-about-section">
        <div className="landing-about-head">
          <h2 className="landing-section-title">{t.hubAboutHeading}</h2>
          <p className="hub-about-text">{t.hubAboutLead}</p>
        </div>

        <div className="landing-about-grid">
          {t.hubAboutItems.map((item, idx) => (
            <div key={idx} className="landing-about-item">
              <h3>{item.title}</h3>
              <p className="hub-about-text">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
