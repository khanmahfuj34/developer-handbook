import React from 'react';
import { CheckCircle2, Clock, Compass, Layers, Maximize2, Minimize2, Target } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

export function PartHero({ allExpanded, onExpandAll, onCollapseAll }) {
  const { lang, activePart, t } = useApp();

  return (
    <section className={`part-hero accent-${activePart.accent}`}>
      <div className="hero-top-row">
        <div className="hero-badges">
          <span className="hero-part-pill">{activePart.partCode}</span>
          <span className="hero-meta-pill">
            <Layers size={13} />
            {activePart.topics.length} {t.topicsCountSuffix}
          </span>
          <span className="hero-meta-pill">
            <Clock size={13} />
            {activePart.estimatedMinutes} {t.minReadSuffix}
          </span>
        </div>

        <div className="hero-controls">
          <button
            type="button"
            className="icon-action-btn"
            onClick={allExpanded ? onCollapseAll : onExpandAll}
          >
            {allExpanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            <span>{allExpanded ? t.collapseAll : t.expandAll}</span>
          </button>
        </div>
      </div>

      <h1 className="hero-title">{activePart.title[lang]}</h1>
      <p className="hero-subtitle">{activePart.subtitle[lang]}</p>

      <div className="goal-callout">
        <div className="goal-callout-label">
          <Target size={14} />
          <span>{t.partGoalLabel}</span>
        </div>
        <p>{activePart.goal[lang]}</p>
      </div>

      <div id="outcomes" className="outcomes-card">
        {activePart.introBlock && (
          <div className="intro-block">
            <h2 className="outcomes-heading">
              <Compass size={16} style={{ color: 'var(--accent)' }} />
              <span>{activePart.introBlock.heading[lang]}</span>
            </h2>
            <p className="intro-text">{activePart.introBlock[lang]}</p>
          </div>
        )}

        {activePart.overviewList && (
          <div className={activePart.introBlock ? 'overview-block' : ''}>
            <h2 className="outcomes-heading">
              <CheckCircle2 size={16} style={{ color: 'var(--semantic-success)' }} />
              <span>{activePart.overviewList.heading[lang]}</span>
            </h2>
            <ul className="outcomes-list">
              {activePart.overviewList.items[lang].map((item, idx) => (
                <li key={idx} className="outcomes-item">
                  <CheckCircle2 size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {activePart.overviewList.closingNote?.[lang] && (
              <p className="overview-closing">{activePart.overviewList.closingNote[lang]}</p>
            )}
          </div>
        )}

        {activePart.learningOutcomes && (
          <div className={activePart.introBlock ? 'overview-block' : ''}>
            <h2 className="outcomes-heading">
              <Compass size={16} style={{ color: 'var(--semantic-success)' }} />
              <span>{activePart.outcomesHeading[lang]}</span>
            </h2>
            <ul className="outcomes-list">
              {activePart.learningOutcomes[lang].map((outcome, idx) => (
                <li key={idx} className="outcomes-item">
                  <CheckCircle2 size={16} />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
