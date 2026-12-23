import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Boxes,
  Check,
  CheckCircle2,
  Code2,
  Container,
  Cpu,
  Database,
  FileText,
  Landmark,
  Layout,
  Lock,
  Network,
  Play,
  Search,
  Server,
  Shapes,
  Workflow,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import {
  DEVELOPER_RESOURCES,
  FEATURED_ARTICLES,
  HUB_CATEGORIES,
  KNOWLEDGE_AREAS,
  LEARNING_ROADMAPS,
  buildGlobalSearchIndex,
} from '../../data/hubCategories.js';
import { CategoryCard } from './CategoryCard.jsx';
import { FeaturedTutorialCard } from './FeaturedTutorialCard.jsx';
import { HeroVisual } from './HeroVisual.jsx';
import { LearningPathCard } from './LearningPathCard.jsx';
import { RouteLink } from '../RouteLink.jsx';

const AREA_ICON_MAP = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  landmark: Landmark,
  network: Network,
  container: Container,
  lock: Lock,
  cpu: Cpu,
};

const RESOURCE_ICON_MAP = {
  workflow: Workflow,
  shapes: Shapes,
  filetext: FileText,
  boxes: Boxes,
  bookopen: BookOpen,
  code: Code2,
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

  return (
    <div className="landing-page">
      {/* Section 1: Hero */}
      <section className="landing-hero">
        <div className="landing-hero-copy">
          <p className="landing-hero-badge">{t.hubHeroBadge}</p>
          <h1 className="landing-hero-title">{t.hubHeroTitle}</h1>
          <p className="hub-hero-subtitle">{t.hubHeroSubtitle}</p>

          <div className="landing-cta-row">
            <a href="#knowledge-areas" className="hub-btn-primary">
              <Play size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{t.hubStartCta}</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>

            <a href="#learning-paths" className="hub-btn-secondary">
              <BookOpen size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{t.hubViewPathCta}</span>
            </a>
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

      {/* Utility Band: Search & Saved Reading Progress */}
      <section className="landing-utility-band" aria-label="Search and reading progress">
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
          <RouteLink target={{ partId: 'part-09' }} className="landing-progress-action">
            <span>{t.hubContinueBtn}</span>
            <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </RouteLink>
        </div>
      </section>

      {/* Section 2: Explore Knowledge Areas (9 Broad Engineering Domains) */}
      <section id="knowledge-areas" className="landing-section">
        <div className="landing-section-head">
          <div>
            <h2 className="landing-section-title">{t.hubAreasTitle}</h2>
            <p className="landing-section-sub">{t.hubAreasSub}</p>
          </div>
          <a href="#popular-docs" className="landing-text-action">
            <span>{t.hubViewAllTopics}</span>
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>

        <div className="knowledge-grid">
          {KNOWLEDGE_AREAS.map((area) => {
            const Icon = AREA_ICON_MAP[area.icon] || Code2;
            const isActive = area.status === 'active' && area.target;

            if (isActive) {
              return (
                <RouteLink key={area.id} target={area.target} className="knowledge-card is-active">
                  <div className="knowledge-card-top">
                    <Icon size={20} strokeWidth={1.75} className="knowledge-icon" aria-hidden="true" />
                  </div>
                  <h3 className="knowledge-card-title">{area.title[lang]}</h3>
                  <p className="knowledge-card-desc">{area.desc[lang]}</p>
                  <span className="knowledge-card-cta">
                    <span>{t.hubReadGuideBtn}</span>
                    <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </RouteLink>
              );
            }

            return (
              <div key={area.id} className="knowledge-card is-planned">
                <div className="knowledge-card-top">
                  <Icon size={20} strokeWidth={1.75} className="knowledge-icon is-muted" aria-hidden="true" />
                  <span className="knowledge-planned-label">{t.hubPlannedLabel}</span>
                </div>
                <h3 className="knowledge-card-title">{area.title[lang]}</h3>
                <p className="knowledge-card-desc">{area.desc[lang]}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3 & 4: Featured Articles + Learning Paths Editorial Split */}
      <section className="editorial-split">
        <div id="featured-articles" className="editorial-col">
          <div className="landing-section-head compact">
            <div>
              <h2 className="landing-section-title">{t.hubFeaturedHeading}</h2>
              <p className="landing-section-sub">{t.hubFeaturedSub}</p>
            </div>
            <a href="#popular-docs" className="landing-text-action">
              <span>{t.hubViewAllBtn}</span>
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>

          <div className="articles-stack">
            {FEATURED_ARTICLES.map((article) => (
              <FeaturedTutorialCard key={article.id} tutorial={article} />
            ))}
          </div>
        </div>

        <div id="learning-paths" className="editorial-col">
          <div className="landing-section-head compact">
            <div>
              <h2 className="landing-section-title">{t.hubPathsHeading}</h2>
              <p className="landing-section-sub">{t.hubPathsSub}</p>
            </div>
            <RouteLink target={{ partId: 'part-09', hash: 'nest-part-12' }} className="landing-text-action">
              <span>{t.hubViewAllPaths}</span>
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </RouteLink>
          </div>

          <div className="roadmaps-stack">
            {LEARNING_ROADMAPS.map((roadmap) => (
              <LearningPathCard key={roadmap.id} roadmap={roadmap} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Popular Documentation Handbooks */}
      <section id="popular-docs" className="landing-section">
        <div className="landing-section-head">
          <div>
            <p className="landing-section-kicker">{t.hubTracksKicker}</p>
            <h2 className="landing-section-title">{t.hubCategoriesHeading}</h2>
            <p className="landing-section-sub">{t.hubCategoriesSub}</p>
          </div>
        </div>

        <div className="tracks-grid">
          {activeCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Section 6: Developer Resources */}
      <section id="developer-resources" className="landing-section">
        <div className="landing-section-head">
          <div>
            <h2 className="landing-section-title">{t.hubResourcesHeading}</h2>
            <p className="landing-section-sub">{t.hubResourcesSub}</p>
          </div>
        </div>

        <div className="resources-grid">
          {DEVELOPER_RESOURCES.map((res) => {
            const Icon = RESOURCE_ICON_MAP[res.icon] || BookOpen;
            return (
              <RouteLink key={res.id} target={res.target} className="resource-card">
                <div className="resource-card-top">
                  <Icon size={18} strokeWidth={1.75} className="knowledge-icon" aria-hidden="true" />
                  <span className="resource-kind-pill">{res.kind[lang]}</span>
                </div>
                <h3 className="resource-card-title">{res.title[lang]}</h3>
                <p className="resource-card-desc">{res.desc[lang]}</p>
                <span className="knowledge-card-cta">
                  <span>{t.hubOpenResourceBtn}</span>
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </RouteLink>
            );
          })}
        </div>
      </section>

      {/* Section 7: About Strip */}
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
