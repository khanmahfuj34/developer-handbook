import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Compass,
  Lightbulb,
  Search,
  Target,
  X,
} from 'lucide-react';
import { useApp } from '../../../context/AppContext.jsx';
import { CodeBlock } from '../../../components/CodeBlock.jsx';
import { ArchitectureDiagram } from './ArchitectureDiagram.jsx';

export function renderInlineCode(text) {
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

export function MultiLangCode({ codeExamples, title }) {
  const { lang } = useApp();
  const [activeLang, setActiveLang] = useState('javascript');
  const current = codeExamples[activeLang];

  return (
    <div className="arch-code-wrap">
      <div className="tech-panel-header">
        <span className="tech-panel-sub">{renderInlineCode(current.summary[lang])}</span>
        <div className="tech-tabs" role="tablist" aria-label="Code language">
          {['javascript', 'php', 'c'].map((l) => (
            <button
              key={l}
              type="button"
              role="tab"
              aria-selected={activeLang === l}
              className={`tech-tab-btn ${activeLang === l ? 'active' : ''}`}
              onClick={() => setActiveLang(l)}
            >
              {l === 'javascript' ? 'JS' : l === 'php' ? 'PHP' : 'C'}
            </button>
          ))}
        </div>
      </div>
      <CodeBlock
        code={current.code}
        language={activeLang}
        title={`${title} (${activeLang === 'javascript' ? 'JavaScript' : activeLang.toUpperCase()})`}
      />
    </div>
  );
}

export function ArchitectureView() {
  const { lang, activePart, revisionChecks, toggleRevisionCheck, t } = useApp();
  const [interviewFilter, setInterviewFilter] = useState('all');
  const [interviewQuery, setInterviewQuery] = useState('');
  const [openQ, setOpenQ] = useState(() => ({ 1: true, 2: true, 3: true }));

  const filteredQuestions = useMemo(() => {
    const q = interviewQuery.trim().toLowerCase();
    return activePart.partC.questions.filter((item) => {
      if (interviewFilter !== 'all' && item.category !== interviewFilter) return false;
      if (!q) return true;
      return `${item.q} ${item.a.bn} ${item.a.en}`.toLowerCase().includes(q);
    });
  }, [activePart.partC.questions, interviewFilter, interviewQuery]);

  const toggleQuestion = (id) => {
    setOpenQ((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAllQ = () => {
    const next = {};
    activePart.partC.questions.forEach((q) => {
      next[q.id] = true;
    });
    setOpenQ(next);
  };

  const collapseAllQ = () => setOpenQ({});

  return (
    <div className="catalog-wrap">
      {/* Hero + Outcomes */}
      <section id="arch-outcomes" className="part-hero">
        <div className="hero-top-row">
          <div className="hero-badges">
            <span className="hero-part-pill">{activePart.partCode}</span>
            <span className="hero-meta-pill tabular">
              <Clock size={13} />
              {activePart.estimatedMinutes} {t.minReadSuffix}
            </span>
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

        <div className="outcomes-card">
          <h2 className="outcomes-heading">
            <Compass size={16} style={{ color: 'var(--semantic-success)' }} />
            <span>{activePart.outcomesHeading[lang]}</span>
          </h2>
          <ul className="outcomes-list">
            {activePart.learningOutcomes[lang].map((item, idx) => (
              <li key={idx} className="outcomes-item">
                <CheckCircle2 size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PART A — Advanced OOP Concepts */}
      <section id="arch-part-a" className="arch-section">
        <div className="category-header">
          <h2>{activePart.partA.heading[lang]}</h2>
          <p>{activePart.partA.intro[lang]}</p>
        </div>

        <div className="topics-stack">
          {activePart.partA.concepts.map((concept) => (
            <article key={concept.id} className="summary-section">
              <div className="arch-card-heading">
                <span className="pattern-num tabular">
                  {String(concept.number).padStart(2, '0')}
                </span>
                <h3>{concept.title[lang]}</h3>
              </div>
              <p className="detail-prose">{renderInlineCode(concept.explanation[lang])}</p>
              <blockquote className="example-quote arch-gap">
                <p>{renderInlineCode(concept.scenario[lang])}</p>
              </blockquote>
              {concept.bullets && (
                <ul className="reference-list">
                  {concept.bullets[lang].map((b, i) => (
                    <li key={i} className="reference-item">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              <MultiLangCode
                codeExamples={concept.codeExamples}
                title={concept.title.en.split('—')[0].trim()}
              />
              <div className="takeaway-bar arch-gap">
                <div className="editorial-label">
                  <Lightbulb size={14} />
                  <span>{t.whyMattersLabel}</span>
                </div>
                <p>{renderInlineCode(concept.whyItMatters[lang])}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="summary-section arch-gap">
          <h3 className="outcomes-heading">{activePart.partA.extraHeading[lang]}</h3>
          <div className="intro-cards-grid">
            {activePart.partA.extraConcepts.map((item) => (
              <div key={item.title.en} className="intro-info-card">
                <h4>{item.title[lang]}</h4>
                <p>{item.text[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PART B — Software Architecture */}
      <section id="arch-part-b" className="arch-section">
        <div className="category-header">
          <h2>{activePart.partB.heading[lang]}</h2>
          <p>{activePart.partB.intro[lang]}</p>
        </div>

        <div className="summary-section">
          <h3 className="outcomes-heading">{activePart.partB.whyHeading[lang]}</h3>
          <ul className="reference-list">
            {activePart.partB.whyBullets[lang].map((b, idx) => (
              <li key={idx} className="reference-item">
                {b}
              </li>
            ))}
          </ul>
          <p className="detail-prose">{activePart.partB.whyNote[lang]}</p>
        </div>

        <div className="topics-stack arch-gap">
          {activePart.partB.architectures.map((arch) => (
            <article key={arch.id} className="summary-section">
              <div className="arch-card-heading">
                <span className="pattern-num tabular">
                  {String(arch.number).padStart(2, '0')}
                </span>
                <h3>{arch.title[lang]}</h3>
              </div>
              <p className="detail-prose">{renderInlineCode(arch.explanation[lang])}</p>
              <ul className="reference-list">
                {arch.items[lang].map((item, i) => (
                  <li key={i} className="reference-item">
                    {item}
                  </li>
                ))}
              </ul>
              {arch.diagramType && <ArchitectureDiagram type={arch.diagramType} />}
              <blockquote className="example-quote arch-gap">
                <p>{renderInlineCode(arch.scenario[lang])}</p>
              </blockquote>
              {arch.codeExamples && (
                <MultiLangCode codeExamples={arch.codeExamples} title={arch.title.en} />
              )}
              <div className="takeaway-bar arch-gap">
                <div className="editorial-label">
                  <BookOpen size={14} />
                  <span>Trade-off</span>
                </div>
                <p>{arch.tradeoff[lang]}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="summary-section arch-gap">
          <h3 className="outcomes-heading">{activePart.partB.rulesHeading[lang]}</h3>
          <ol className="selfcheck-list">
            {activePart.partB.practicalRules[lang].map((rule, idx) => (
              <li key={idx} className="selfcheck-item">
                <span className="selfcheck-num tabular">{idx + 1}.</span>
                <span>{rule}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PART C — Top 18 Interview Questions */}
      <section id="arch-interview" className="summary-section">
        <div className="section-heading-row">
          <div>
            <h2 className="section-heading">{activePart.partC.heading[lang]}</h2>
            <p className="section-subheading detail-prose">{activePart.partC.intro[lang]}</p>
          </div>
          <div className="hero-controls">
            <button type="button" className="icon-action-btn" onClick={expandAllQ}>
              {t.expandAll}
            </button>
            <button type="button" className="icon-action-btn" onClick={collapseAllQ}>
              {t.collapseAll}
            </button>
          </div>
        </div>

        <div className="catalog-controls arch-gap-sm">
          <div className="category-filter-row" role="group" aria-label="Interview filters">
            {[
              { id: 'all', label: `${t.allFilterLabel} (18)` },
              { id: 'oop', label: 'Advanced OOP (7)' },
              { id: 'arch', label: 'Architecture (11)' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter-chip ${interviewFilter === f.id ? 'active' : ''}`}
                aria-pressed={interviewFilter === f.id}
                onClick={() => setInterviewFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="catalog-search-box">
            <Search size={15} className="search-icon" />
            <input
              id="interview-search"
              name="interviewSearch"
              type="search"
              className="search-input"
              value={interviewQuery}
              onChange={(e) => setInterviewQuery(e.target.value)}
              placeholder={t.interviewSearchPlaceholder}
              aria-label={t.interviewSearchPlaceholder}
            />
            {interviewQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setInterviewQuery('')}
                aria-label={t.clearSearch}
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        <div className="iq-list">
          {filteredQuestions.map((item) => {
            const isOpen = Boolean(openQ[item.id]);
            return (
              <div key={item.id} className="iq-item">
                <button
                  type="button"
                  className="iq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => toggleQuestion(item.id)}
                >
                  <span className="iq-q-left">
                    <span className="selfcheck-num tabular">
                      {String(item.id).padStart(2, '0')}
                    </span>
                    <span className="iq-q-text">{item.q}</span>
                  </span>
                  <ChevronDown
                    size={16}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                      flexShrink: 0,
                    }}
                  />
                </button>
                {isOpen && <p className="iq-answer">{item.a[lang]}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* PART D — 4-Week Learning Roadmap */}
      <section id="arch-roadmap" className="arch-section">
        <div className="category-header">
          <h2>{activePart.partD.heading[lang]}</h2>
          <p>{activePart.partD.intro[lang]}</p>
        </div>

        <div className="roadmap-grid">
          {activePart.partD.weeks.map((week) => {
            const checkKey = `part-08-week-${week.id}`;
            const done = Boolean(revisionChecks[checkKey]);
            return (
              <div key={week.id} className={`intro-info-card ${done ? 'roadmap-done' : ''}`}>
                <label className="roadmap-check-row">
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => toggleRevisionCheck(checkKey)}
                  />
                  <h3>{week.title[lang]}</h3>
                </label>
                <p><strong>Focus:</strong> {week.learn[lang]}</p>
                <p><strong>Task:</strong> {week.task[lang]}</p>
                <p><strong>Check:</strong> {week.check[lang]}</p>
              </div>
            );
          })}
        </div>

        <div className="summary-section arch-gap">
          <h3 className="outcomes-heading">{activePart.partD.methodHeading[lang]}</h3>
          <ol className="selfcheck-list">
            {activePart.partD.methodSteps[lang].map((step, idx) => (
              <li key={idx} className="selfcheck-item">
                <span className="selfcheck-num tabular">{idx + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Capstone Project */}
      <section id="arch-capstone" className="summary-section">
        <h2 className="section-heading">{activePart.capstone.heading[lang]}</h2>
        <p className="detail-prose">{activePart.capstone.intro[lang]}</p>
        <div className="revision-list arch-gap-sm">
          {activePart.capstone.items[lang].map((item, idx) => {
            const key = `part-08-cap-${idx}`;
            const checked = Boolean(revisionChecks[key]);
            return (
              <label key={key} className={`revision-item ${checked ? 'checked' : ''}`}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleRevisionCheck(key)}
                />
                <span>{item}</span>
              </label>
            );
          })}
        </div>
        <div className="takeaway-bar arch-gap">
          <p>{activePart.capstone.deliverables[lang]}</p>
        </div>
      </section>

      {/* Common Mistakes, Best Practices & Conclusion */}
      <section id="arch-conclusion" className="summary-section">
        <div className="two-col-insights" style={{ borderTop: 'none', paddingTop: 0 }}>
          <div className="insight-item mistake">
            <div className="editorial-label">
              <AlertTriangle size={14} />
              <span>{activePart.mistakesAndPractices.mistakesHeading[lang]}</span>
            </div>
            <ul className="compact-list">
              {activePart.mistakesAndPractices.mistakes[lang].map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>
          <div className="insight-item why">
            <div className="editorial-label">
              <CheckCircle2 size={14} />
              <span>{activePart.mistakesAndPractices.practicesHeading[lang]}</span>
            </div>
            <ul className="compact-list">
              {activePart.mistakesAndPractices.practices[lang].map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
        </div>

        <h2 className="section-heading arch-gap">{activePart.conclusion.heading[lang]}</h2>
        {activePart.conclusion.paragraphs[lang].map((p, i) => (
          <p key={i} className="detail-prose">
            {p}
          </p>
        ))}

        <div className="takeaway-bar arch-gap">
          <div className="editorial-label">
            <Lightbulb size={15} />
            <span>{t.takeawayLabel}</span>
          </div>
          <p>{activePart.conclusion.quote[lang]}</p>
        </div>
      </section>

      {/* Glossary */}
      <section id="arch-glossary" className="summary-section">
        <h2 className="section-heading">{activePart.glossary.heading[lang]}</h2>
        <div className="glossary-grid arch-gap-sm">
          {activePart.glossary.terms.map((item) => (
            <div key={item.term} className="glossary-card">
              <strong>{item.term}</strong>
              <p>{item.def[lang]}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
