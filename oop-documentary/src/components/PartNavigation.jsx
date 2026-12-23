import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, Award } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { PART_LABELS_FOR_LINKS, RELATED_GUIDES_BY_PART } from '../data/seoRoutes.js';
import { RouteLink } from './RouteLink.jsx';

export function PartNavigation() {
  const { lang, parts, activePart, activePartIndex, t } = useApp();

  const prevPart = activePartIndex > 0 ? parts[activePartIndex - 1] : null;
  const nextPart = activePartIndex < parts.length - 1 ? parts[activePartIndex + 1] : null;
  const relatedIds = (activePart && RELATED_GUIDES_BY_PART[activePart.id]) || [];

  return (
    <section aria-label="Part navigation" style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
      {relatedIds.length > 0 && (
        <nav className="related-guides-bar" aria-label={lang === 'bn' ? 'সম্পর্কিত গাইড' : 'Related guides'}>
          <span className="related-guides-label">
            {lang === 'bn' ? 'সম্পর্কিত গাইড:' : 'Related guides:'}
          </span>
          <div className="related-guides-links">
            {relatedIds.map((rid) => (
              <RouteLink
                key={rid}
                target={{ partId: rid }}
                className="related-guide-link"
              >
                <span>{PART_LABELS_FOR_LINKS[rid] || rid}</span>
                <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
              </RouteLink>
            ))}
          </div>
        </nav>
      )}

      <div className="part-nav-grid">
        {prevPart ? (
          <RouteLink target={{ partId: prevPart.id }} className="part-nav-card">
            <span className="part-nav-label">
              <ArrowLeft size={14} />
              {t.prevPart}
            </span>
            <span className="part-nav-title">{prevPart.title[lang]}</span>
          </RouteLink>
        ) : (
          <button type="button" className="part-nav-card" disabled>
            <span className="part-nav-label">{t.prevPart}</span>
            <span className="part-nav-title">—</span>
          </button>
        )}

        {nextPart ? (
          <RouteLink target={{ partId: nextPart.id }} className="part-nav-card next">
            <span className="part-nav-label">
              {t.nextPart}
              <ArrowRight size={14} />
            </span>
            <span className="part-nav-title">{nextPart.title[lang]}</span>
          </RouteLink>
        ) : (
          <button type="button" className="part-nav-card next" disabled>
            <span className="part-nav-label">
              <Award size={14} />
              {t.nextPart}
            </span>
            <span className="part-nav-title">{t.completedPartNote}</span>
          </button>
        )}
      </div>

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
    </section>
  );
}
