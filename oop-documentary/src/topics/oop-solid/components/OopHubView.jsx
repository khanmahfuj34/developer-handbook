import React, { useMemo } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Blocks,
  ChevronRight,
  Clock,
  Layers,
  Shield,
} from 'lucide-react';
import { useApp } from '../../../context/AppContext.jsx';
import { RouteLink } from '../../../components/RouteLink.jsx';

const CORE_OOP_IDS = ['part-01', 'part-02', 'part-03', 'part-04', 'part-05'];

export function OopHubView() {
  const { lang, parts, t } = useApp();

  const coreModules = useMemo(
    () => CORE_OOP_IDS.map((id) => parts.find((p) => p.id === id)).filter(Boolean),
    [parts]
  );

  const solidModule = useMemo(
    () => parts.find((p) => p.id === 'part-06') || null,
    [parts]
  );

  const orderedModules = useMemo(
    () => (solidModule ? [...coreModules, solidModule] : coreModules),
    [coreModules, solidModule]
  );

  const totalTopics = useMemo(
    () => orderedModules.reduce((sum, mod) => sum + (mod.topics?.length || 0), 0),
    [orderedModules]
  );

  const totalMinutes = useMemo(
    () => orderedModules.reduce((sum, mod) => sum + (mod.estimatedMinutes || 0), 0),
    [orderedModules]
  );

  return (
    <div className="oop-hub-page">
      <section id="oop-overview" className="oop-hub-hero">
        <nav className="doc-breadcrumb" aria-label="Breadcrumb">
          <RouteLink target={{}}>{t.homeBtn}</RouteLink>
          <ChevronRight size={13} strokeWidth={1.75} aria-hidden="true" />
          <span aria-current="page">{t.oopHubTitle}</span>
        </nav>

        <div className="hero-badges">
          <span className="hero-part-pill">{t.oopHubBadge}</span>
          <span className="hero-meta-pill tabular">
            <Layers size={13} strokeWidth={1.75} aria-hidden="true" />
            {orderedModules.length} {t.oopModulesSuffix}
          </span>
          <span className="hero-meta-pill tabular">
            <Clock size={13} strokeWidth={1.75} aria-hidden="true" />
            {totalMinutes} {t.minReadSuffix}
          </span>
        </div>

        <h1 className="hero-title">{t.oopHubTitle}</h1>
        <p className="hero-subtitle">{t.oopHubLead}</p>

        <div className="oop-hub-stats">
          <div className="oop-hub-stat">
            <strong className="tabular">{orderedModules.length}</strong>
            <span>{t.oopStatModules}</span>
          </div>
          <div className="oop-hub-stat">
            <strong className="tabular">{totalTopics}</strong>
            <span>{t.oopStatTopics}</span>
          </div>
          <div className="oop-hub-stat">
            <strong>JS, PHP, C</strong>
            <span>{t.oopStatLanguages}</span>
          </div>
          <div className="oop-hub-stat">
            <strong>বাংলা + EN</strong>
            <span>{t.oopStatBilingual}</span>
          </div>
        </div>
      </section>

      <section id="oop-core-modules" className="oop-hub-section">
        <div className="oop-hub-section-head">
          <h2 className="landing-section-title">
            <Blocks size={20} strokeWidth={1.75} className="knowledge-icon" aria-hidden="true" />
            <span>{t.oopCoreHeading}</span>
          </h2>
          <p className="landing-section-sub">{t.oopCoreSub}</p>
        </div>

        <div className="oop-modules-grid">
          {coreModules.map((mod) => {
            const cleanTitle = mod.title[lang].replace(/^PART\s+\d+\s+[—-]\s*/, '');
            const previewTopics = (mod.topics || []).slice(0, 3);
            return (
              <RouteLink
                key={mod.id}
                target={{ partId: mod.id }}
                className="oop-module-card"
              >
                <div className="oop-module-top">
                  <span className="part-code-badge tabular">{mod.partCode}</span>
                  <span className="oop-module-meta tabular">
                    {mod.topics?.length || 0} {t.topicsCountSuffix}
                  </span>
                </div>

                <h3 className="oop-module-title">{cleanTitle}</h3>
                <p className="oop-module-desc">{mod.subtitle[lang]}</p>

                {previewTopics.length > 0 && (
                  <ul className="oop-module-topics">
                    {previewTopics.map((topic) => (
                      <li key={topic.id}>
                        {lang === 'bn' ? topic.titleBn : topic.titleEn}
                      </li>
                    ))}
                  </ul>
                )}

                <span className="knowledge-card-cta">
                  <span>{t.oopOpenModuleBtn}</span>
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </span>
              </RouteLink>
            );
          })}
        </div>
      </section>

      {solidModule && (
        <section id="oop-solid-module" className="oop-hub-section">
          <div className="oop-hub-section-head">
            <h2 className="landing-section-title">
              <Shield size={20} strokeWidth={1.75} className="knowledge-icon" aria-hidden="true" />
              <span>{t.oopSolidHeading}</span>
            </h2>
            <p className="landing-section-sub">{t.oopSolidSub}</p>
          </div>

          <article className="oop-solid-panel">
            <div className="oop-solid-panel-head">
              <div className="hero-badges">
                <span className="part-code-badge tabular">{solidModule.partCode}</span>
                <span className="hero-meta-pill tabular">
                  {solidModule.topics?.length || 0} {t.topicsCountSuffix}
                </span>
                <span className="hero-meta-pill tabular">
                  {solidModule.estimatedMinutes} {t.minReadSuffix}
                </span>
              </div>
              <h3 className="oop-solid-title">
                {solidModule.title[lang].replace(/^PART\s+\d+\s+[—-]\s*/, '')}
              </h3>
              <p className="oop-solid-desc">{solidModule.subtitle[lang]}</p>
            </div>

            <div className="oop-solid-principles">
              {(solidModule.topics || []).map((topic) => (
                <RouteLink
                  key={topic.id}
                  target={{ partId: 'part-06', hash: topic.id }}
                  className="oop-solid-chip"
                >
                  <span className="oop-solid-num tabular">
                    {String(topic.number).padStart(2, '0')}
                  </span>
                  <span>{lang === 'bn' ? topic.titleBn : topic.titleEn}</span>
                  <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
                </RouteLink>
              ))}
            </div>

            <div className="oop-solid-actions">
              <RouteLink target={{ partId: 'part-06' }} className="hub-btn-primary">
                <span>{t.oopOpenSolidBtn}</span>
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </RouteLink>
            </div>
          </article>
        </section>
      )}

      <section id="oop-next-steps" className="oop-hub-section">
        <div className="oop-hub-section-head">
          <h2 className="landing-section-title">{t.oopNextStepsHeading}</h2>
          <p className="landing-section-sub">{t.oopNextStepsSub}</p>
        </div>

        <ol className="oop-order-list">
          {orderedModules.map((mod, idx) => (
            <li key={mod.id}>
              <RouteLink target={{ partId: mod.id }} className="oop-order-link">
                <span className="oop-order-num tabular">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="oop-order-text">
                  <strong>{mod.title[lang].replace(/^PART\s+\d+\s+[—-]\s*/, '')}</strong>
                  <small className="tabular">
                    {mod.partCode}
                    {mod.estimatedMinutes ? ` (${mod.estimatedMinutes} ${t.minReadSuffix})` : ''}
                  </small>
                </span>
                <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </RouteLink>
            </li>
          ))}
        </ol>

        <nav className="related-guides-bar" aria-label={t.oopNextTracksLabel}>
          <span className="related-guides-label">{t.oopNextTracksLabel}:</span>
          <div className="related-guides-links">
            <RouteLink target={{ partId: 'part-07' }} className="related-guide-link">
              <span>Design Patterns</span>
              <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
            </RouteLink>
            <RouteLink target={{ partId: 'part-08' }} className="related-guide-link">
              <span>Software Architecture</span>
              <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
            </RouteLink>
            <RouteLink target={{ partId: 'part-09' }} className="related-guide-link">
              <span>NestJS Architecture</span>
              <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
            </RouteLink>
          </div>
        </nav>
      </section>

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
    </div>
  );
}
