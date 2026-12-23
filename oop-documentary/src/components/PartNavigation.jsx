import React from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, Award } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

export function PartNavigation() {
  const { lang, parts, activePartIndex, selectPart, t } = useApp();

  const prevPart = activePartIndex > 0 ? parts[activePartIndex - 1] : null;
  const nextPart = activePartIndex < parts.length - 1 ? parts[activePartIndex + 1] : null;

  return (
    <section aria-label="Part navigation" style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
      <div className="part-nav-grid">
        {prevPart ? (
          <button
            type="button"
            className="part-nav-card"
            onClick={() => selectPart(prevPart.id, true)}
          >
            <span className="part-nav-label">
              <ArrowLeft size={14} />
              {t.prevPart}
            </span>
            <span className="part-nav-title">{prevPart.title[lang]}</span>
          </button>
        ) : (
          <button type="button" className="part-nav-card" disabled>
            <span className="part-nav-label">{t.prevPart}</span>
            <span className="part-nav-title">—</span>
          </button>
        )}

        {nextPart ? (
          <button
            type="button"
            className="part-nav-card next"
            onClick={() => selectPart(nextPart.id, true)}
          >
            <span className="part-nav-label">
              {t.nextPart}
              <ArrowRight size={14} />
            </span>
            <span className="part-nav-title">{nextPart.title[lang]}</span>
          </button>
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
