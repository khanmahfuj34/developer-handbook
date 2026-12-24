import React from 'react';
import { CheckSquare, RotateCcw } from 'lucide-react';
import { useApp } from '../../../context/AppContext.jsx';

export function QuickRevision() {
  const { lang, activePart, revisionChecks, toggleRevisionCheck, resetPartRevision, t } =
    useApp();

  if (!activePart.quickRevision) {
    return null;
  }

  const items = activePart.quickRevision[lang];
  const doneCount = items.filter((_, idx) => revisionChecks[`${activePart.id}-${idx}`]).length;
  const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0;

  return (
    <section id="quick-revision" className="summary-section">
      <div className="section-heading-row">
        <div>
          <h2 className="section-heading">
            <CheckSquare size={20} style={{ color: 'var(--accent-emerald)' }} />
            <span>{activePart.quickRevisionHeading[lang]}</span>
          </h2>
          <p className="section-subheading">{t.quickRevisionSub}</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span className="hero-meta-pill">
            {doneCount}/{items.length} {t.completedSuffix}
          </span>
          <button
            type="button"
            className="icon-action-btn"
            onClick={() => resetPartRevision(activePart.id)}
          >
            <RotateCcw size={13} />
            <span>{t.resetRevision}</span>
          </button>
        </div>
      </div>

      <div className="revision-progress-bar" aria-hidden="true">
        <div
          className="revision-progress-fill"
          style={{ transform: `scaleX(${pct / 100})` }}
        />
      </div>

      <div className="revision-list">
        {items.map((text, idx) => {
          const checkKey = `${activePart.id}-${idx}`;
          const checked = Boolean(revisionChecks[checkKey]);
          return (
            <label
              key={checkKey}
              className={`revision-item ${checked ? 'checked' : ''}`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleRevisionCheck(checkKey)}
              />
              <span>{text}</span>
            </label>
          );
        })}
      </div>
    </section>
  );
}
