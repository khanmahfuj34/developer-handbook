import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Blocks,
  BookOpen,
  Boxes,
  Check,
  CheckCircle2,
  Code2,
  Compass,
  Container,
  Cpu,
  Database,
  FileText,
  Landmark,
  Layers,
  Layout,
  Network,
  Play,
  Search,
  Server,
  Shapes,
  Webhook,
  Workflow,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import {
  DEVELOPER_RESOURCES,
  FEATURED_ARTICLES,
  FUTURE_DOMAINS,
  HUB_CATEGORIES,
  KNOWLEDGE_AREAS,
  LEARNING_ROADMAPS,
} from '../data/hubCategories.js';
import { CategoryCard } from './CategoryCard.jsx';
import { FeaturedTutorialCard } from '../articles/FeaturedTutorialCard.jsx';
import { HeroVisual } from './HeroVisual.jsx';
import { LearningPathCard } from '../learning-paths/LearningPathCard.jsx';
import { AboutSection } from '../about/AboutSection.jsx';
import { RouteLink } from '../components/RouteLink.jsx';

const AREA_ICON_MAP = {
  blocks: Blocks,
  compass: Compass,
  landmark: Landmark,
  server: Server,
  layers: Layers,
};

const RESOURCE_ICON_MAP = {
  workflow: Workflow,
  shapes: Shapes,
  filetext: FileText,
  boxes: Boxes,
  bookopen: BookOpen,
  code: Code2,
};

const FUTURE_ICON_MAP = {
  layout: Layout,
  server: Server,
  database: Database,
  webhook: Webhook,
  network: Network,
  checkcircle: CheckCircle2,
  container: Container,
  cpu: Cpu,
};

export function HomePage() {
  const { lang, navigateToTarget, t } = useApp();
  const [query, setQuery] = useState('');
  const [searchIndex, setSearchIndex] = useState(null);
  const searchLoadRef = useRef(null);

  const ensureSearchIndex = useCallback(() => {
    if (searchIndex || searchLoadRef.current) return;
    searchLoadRef.current = import('../data/searchIndexLoader.js')
      .then((mod) => mod.loadGlobalSearchIndex())
      .then((entries) => {
        setSearchIndex(entries);
      })
      .catch(() => {
        searchLoadRef.current = null;
      });
  }, [searchIndex]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const q = (params.get('q') || '').trim();
    if (q) {
      setQuery(q);
      ensureSearchIndex();
    }
  }, [ensureSearchIndex]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || !searchIndex) return [];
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

  const primaryAreas = useMemo(
    () => KNOWLEDGE_AREAS.filter((area) => area.status === 'active' && area.target),
    []
  );

  const upcomingAreas = useMemo(
    () => KNOWLEDGE_AREAS.filter((area) => area.status === 'upcoming'),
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

      {/* Utility Band: Global Search */}
      <section className="landing-utility-band" aria-label="Search articles and topics">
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
              onFocus={ensureSearchIndex}
              onChange={(e) => {
                const next = e.target.value;
                setQuery(next);
                if (next.trim()) ensureSearchIndex();
              }}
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
              {searchIndex === null ? (
                <p className="empty-search">
                  {lang === 'bn' ? 'সার্চ ইনডেক্স লোড হচ্ছে...' : 'Loading search index...'}
                </p>
              ) : searchResults.length === 0 ? (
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
      </section>

      {/* Section 2: Knowledge Domains (4 Active Learning Sections + 1 Upcoming Card) */}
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

        <div className="knowledge-grid-primary">
          {primaryAreas.map((area) => {
            const Icon = AREA_ICON_MAP[area.icon] || Blocks;
            return (
              <RouteLink key={area.id} target={area.target} className="knowledge-card is-active">
                <div className="knowledge-card-top">
                  <Icon size={20} strokeWidth={1.75} className="knowledge-icon" aria-hidden="true" />
                  {area.meta?.[lang] && (
                    <span className="knowledge-meta-label tabular">{area.meta[lang]}</span>
                  )}
                </div>
                <h3 className="knowledge-card-title">{area.title[lang]}</h3>
                <p className="knowledge-card-desc">{area.desc[lang]}</p>
                <span className="knowledge-card-cta">
                  <span>{t.hubReadGuideBtn}</span>
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </RouteLink>
            );
          })}
        </div>

        {upcomingAreas.length > 0 && (
          <div className="knowledge-upcoming-stack">
            {upcomingAreas.map((area) => {
              const Icon = AREA_ICON_MAP[area.icon] || Layers;
              return (
                <article
                  key={area.id}
                  className="knowledge-card is-upcoming"
                  aria-label={`${area.title[lang]} (${t.hubUpcomingBadge})`}
                >
                  <div className="knowledge-upcoming-main">
                    <div className="knowledge-upcoming-heading">
                      <Icon
                        size={20}
                        strokeWidth={1.75}
                        className="knowledge-icon is-muted"
                        aria-hidden="true"
                      />
                      <h3 className="knowledge-card-title">{area.title[lang]}</h3>
                      <span className="knowledge-upcoming-badge">{t.hubUpcomingBadge}</span>
                    </div>
                    <p className="knowledge-card-desc">{area.desc[lang]}</p>
                  </div>
                  <span className="knowledge-upcoming-note">{t.hubUpcomingNote}</span>
                </article>
              );
            })}
          </div>
        )}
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

      {/* Section 7: Future Development */}
      <section id="future-development" className="landing-section">
        <div className="landing-section-head">
          <div>
            <h2 className="landing-section-title">{t.hubFutureHeading}</h2>
            <p className="landing-section-sub">{t.hubFutureSub}</p>
          </div>
        </div>

        <div className="future-domains-grid">
          {FUTURE_DOMAINS.map((domain) => {
            const Icon = FUTURE_ICON_MAP[domain.icon] || Layers;
            return (
              <article
                key={domain.id}
                className="future-domain-card"
                aria-label={`${domain.title[lang]} (${t.hubFutureBadge})`}
              >
                <div className="future-domain-top">
                  <Icon
                    size={18}
                    strokeWidth={1.75}
                    className="knowledge-icon is-muted"
                    aria-hidden="true"
                  />
                  <span className="knowledge-upcoming-badge">{t.hubFutureBadge}</span>
                </div>
                <h3 className="future-domain-title">{domain.title[lang]}</h3>
                <p className="future-domain-desc">{domain.desc[lang]}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 8: About Strip */}
      <AboutSection />
    </div>
  );
}
