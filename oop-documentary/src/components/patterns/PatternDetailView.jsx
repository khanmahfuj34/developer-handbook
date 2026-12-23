import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Cpu,
  Globe,
  Lightbulb,
  ListOrdered,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { ALL_DESIGN_PATTERNS, DESIGN_PATTERN_CATEGORIES, PATTERN_BY_SLUG } from '../../data/patterns/index.js';
import { CodeBlock } from '../CodeBlock.jsx';
import { PatternUmlDiagram } from './PatternUmlDiagram.jsx';
import { PatternFlowVisual } from './PatternFlowVisual.jsx';

function renderInlineCode(text) {
  const parts = String(text || '').split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export function PatternDetailView({ pattern }) {
  const { lang, clearPattern, selectPattern, t } = useApp();
  const [codeLang, setCodeLang] = useState('javascript');
  const [compareMode, setCompareMode] = useState('before');

  useEffect(() => {
    setCodeLang('javascript');
    setCompareMode('before');
  }, [pattern.slug]);

  const category = DESIGN_PATTERN_CATEGORIES.find((c) => c.id === pattern.category);
  const currentIdx = ALL_DESIGN_PATTERNS.findIndex((p) => p.slug === pattern.slug);
  const prevPattern = currentIdx > 0 ? ALL_DESIGN_PATTERNS[currentIdx - 1] : null;
  const nextPattern =
    currentIdx < ALL_DESIGN_PATTERNS.length - 1 ? ALL_DESIGN_PATTERNS[currentIdx + 1] : null;

  const activeCode = pattern.codeExamples[codeLang];

  return (
    <article className="pattern-detail">
      <div className="pattern-detail-topbar">
        <button type="button" className="icon-action-btn" onClick={() => clearPattern(true)}>
          <ArrowLeft size={14} />
          <span>{t.backToCatalogBtn}</span>
        </button>

        <div className="hero-badges">
          <span className="hero-part-pill">{category ? category.shortLabel[lang] : pattern.category}</span>
          <span className="hero-meta-pill tabular">
            {t.patternBadgePrefix} {String(pattern.number).padStart(2, '0')} / 22
          </span>
        </div>
      </div>

      <header className="part-hero">
        <h1 className="hero-title">{pattern.name[lang]}</h1>
        <p className="hero-subtitle">{pattern.shortSummary[lang]}</p>
      </header>

      <section id="pat-what" className="summary-section">
        <h2 className="section-heading">
          <BookOpen size={19} style={{ color: 'var(--accent)' }} />
          <span>{t.patWhatTitle}</span>
        </h2>
        <p className="detail-prose">{renderInlineCode(pattern.whatIsIt[lang])}</p>
      </section>

      <section id="pat-problem" className="summary-section">
        <h2 className="section-heading">
          <AlertTriangle size={19} style={{ color: 'var(--semantic-warning)' }} />
          <span>{t.patProblemTitle}</span>
        </h2>
        <p className="detail-prose">{renderInlineCode(pattern.problem[lang])}</p>
        <div className="detail-sub-block">
          <h3>{t.patWhyTitle}</h3>
          <p className="detail-prose">{renderInlineCode(pattern.whyNeeded[lang])}</p>
        </div>
      </section>

      <section id="pat-analogy" className="summary-section">
        <h2 className="section-heading">
          <Globe size={19} style={{ color: 'var(--accent)' }} />
          <span>{t.patAnalogyTitle}</span>
        </h2>
        <blockquote className="example-quote">
          <p>{renderInlineCode(pattern.realLifeAnalogy[lang])}</p>
        </blockquote>
      </section>

      <section id="pat-flow" className="summary-section">
        <h2 className="section-heading">
          <Cpu size={19} style={{ color: 'var(--accent)' }} />
          <span>{t.patFlowTitle}</span>
        </h2>
        <PatternFlowVisual flow={pattern.flow} />
      </section>

      <section id="pat-how" className="summary-section">
        <h2 className="section-heading">
          <ListOrdered size={19} style={{ color: 'var(--accent)' }} />
          <span>{t.patHowTitle}</span>
        </h2>
        <ol className="selfcheck-list">
          {pattern.howItWorks[lang].map((step, idx) => (
            <li key={idx} className="selfcheck-item">
              <span className="selfcheck-num tabular">{idx + 1}.</span>
              <span>{renderInlineCode(step)}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="pat-uml" className="summary-section">
        <h2 className="section-heading">
          <span>{t.patUmlTitle}</span>
        </h2>
        <PatternUmlDiagram uml={pattern.uml} patternName={pattern.name.en} />
      </section>

      <section id="pat-compare" className="summary-section">
        <div className="section-heading-row">
          <div>
            <h2 className="section-heading">{t.patCompareTitle}</h2>
            <p className="section-subheading">{renderInlineCode(pattern.beforeAfter.caption[lang])}</p>
          </div>
          <div className="tech-tabs" role="tablist" aria-label="Before and After comparison">
            <button
              type="button"
              role="tab"
              aria-selected={compareMode === 'before'}
              className={`tech-tab-btn ${compareMode === 'before' ? 'active' : ''}`}
              onClick={() => setCompareMode('before')}
            >
              Before
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={compareMode === 'after'}
              className={`tech-tab-btn ${compareMode === 'after' ? 'active' : ''}`}
              onClick={() => setCompareMode('after')}
            >
              After
            </button>
          </div>
        </div>

        <CodeBlock
          code={
            compareMode === 'before'
              ? pattern.beforeAfter.beforeCode
              : pattern.beforeAfter.afterCode
          }
          language="javascript"
          title={
            compareMode === 'before'
              ? pattern.beforeAfter.beforeTitle[lang]
              : pattern.beforeAfter.afterTitle[lang]
          }
        />
      </section>

      <section id="pat-code" className="summary-section">
        <div className="section-heading-row">
          <h2 className="section-heading">{t.patCodeTitle}</h2>
          <div className="tech-tabs" role="tablist" aria-label="Implementation language">
            {['javascript', 'php', 'c'].map((l) => (
              <button
                key={l}
                type="button"
                role="tab"
                aria-selected={codeLang === l}
                className={`tech-tab-btn ${codeLang === l ? 'active' : ''}`}
                onClick={() => setCodeLang(l)}
              >
                {l === 'javascript' ? 'JS' : l === 'php' ? 'PHP' : 'C'}
              </button>
            ))}
          </div>
        </div>

        <p className="tech-summary">{renderInlineCode(activeCode.summary[lang])}</p>
        <CodeBlock
          code={activeCode.code}
          language={codeLang}
          title={`${pattern.name.en} — ${codeLang === 'javascript' ? 'JavaScript' : codeLang.toUpperCase()}`}
        />
      </section>

      <section id="pat-usecases" className="summary-section">
        <h2 className="section-heading">
          <Briefcase size={19} style={{ color: 'var(--accent)' }} />
          <span>{t.patUseCasesTitle}</span>
        </h2>
        <ul className="reference-list">
          {pattern.useCases[lang].map((uc, idx) => (
            <li key={idx} className="reference-item">
              {renderInlineCode(uc)}
            </li>
          ))}
        </ul>
      </section>

      <section id="pat-proscons" className="summary-section">
        <h2 className="section-heading" style={{ marginBottom: '1rem' }}>
          {t.patProsConsTitle}
        </h2>
        <div className="two-col-insights" style={{ borderTop: 'none', paddingTop: 0 }}>
          <div className="insight-item why">
            <div className="editorial-label">
              <CheckCircle2 size={14} />
              <span>{t.patProsLabel}</span>
            </div>
            <ul className="compact-list">
              {pattern.pros[lang].map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="insight-item mistake">
            <div className="editorial-label">
              <XCircle size={14} />
              <span>{t.patConsLabel}</span>
            </div>
            <ul className="compact-list">
              {pattern.cons[lang].map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="detail-sub-block">
          <h3>{t.patWhenLabel}</h3>
          <p className="detail-prose">{renderInlineCode(pattern.whenToUse[lang])}</p>
        </div>
      </section>

      <section id="pat-mistakes" className="summary-section">
        <h2 className="section-heading">
          <AlertTriangle size={19} style={{ color: 'var(--semantic-warning)' }} />
          <span>{t.patMistakesTitle}</span>
        </h2>
        <ul className="reference-list" style={{ marginBottom: '1rem' }}>
          {pattern.commonMistakes[lang].map((m, idx) => (
            <li key={idx} className="reference-item">
              {renderInlineCode(m)}
            </li>
          ))}
        </ul>
        <div className="takeaway-bar">
          <div className="editorial-label">
            <Lightbulb size={15} />
            <span>{t.takeawayLabel}</span>
          </div>
          <p>{renderInlineCode(pattern.keyTakeaway[lang])}</p>
        </div>
      </section>

      {pattern.relatedSlugs.length > 0 && (
        <section className="summary-section">
          <h2 className="section-heading">{t.patRelatedTitle}</h2>
          <div className="related-chips">
            {pattern.relatedSlugs.map((slug) => {
              const rel = PATTERN_BY_SLUG[slug];
              if (!rel) return null;
              return (
                <button
                  key={slug}
                  type="button"
                  className="filter-chip"
                  onClick={() => selectPattern(slug, true)}
                >
                  {rel.name[lang]}
                </button>
              );
            })}
          </div>
        </section>
      )}

      <nav className="part-nav-grid" aria-label="Pattern navigation">
        {prevPattern ? (
          <button
            type="button"
            className="part-nav-card"
            onClick={() => selectPattern(prevPattern.slug, true)}
          >
            <span className="part-nav-label">
              <ArrowLeft size={14} />
              {t.prevPattern}
            </span>
            <span className="part-nav-title">{prevPattern.name[lang]}</span>
          </button>
        ) : (
          <button
            type="button"
            className="part-nav-card"
            onClick={() => clearPattern(true)}
          >
            <span className="part-nav-label">
              <ArrowLeft size={14} />
              {t.backToCatalogBtn}
            </span>
            <span className="part-nav-title">{t.tocCatalogOverview}</span>
          </button>
        )}

        {nextPattern ? (
          <button
            type="button"
            className="part-nav-card next"
            onClick={() => selectPattern(nextPattern.slug, true)}
          >
            <span className="part-nav-label">
              {t.nextPattern}
              <ArrowRight size={14} />
            </span>
            <span className="part-nav-title">{nextPattern.name[lang]}</span>
          </button>
        ) : (
          <button
            type="button"
            className="part-nav-card next"
            onClick={() => clearPattern(true)}
          >
            <span className="part-nav-label">
              {t.backToCatalogBtn}
              <ArrowRight size={14} />
            </span>
            <span className="part-nav-title">{t.tocCatalogOverview}</span>
          </button>
        )}
      </nav>
    </article>
  );
}
