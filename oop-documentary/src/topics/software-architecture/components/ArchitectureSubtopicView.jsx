import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Clock,
  Search,
  X,
} from 'lucide-react';
import { useApp } from '../../../context/AppContext.jsx';
import { RouteLink } from '../../../components/RouteLink.jsx';
import { ArchitectureDiagram } from './ArchitectureDiagram.jsx';
import { MultiLangCode, renderInlineCode } from './ArchitectureView.jsx';

export function ArchitectureSubtopicView({ subtopicSlug }) {
  const { lang, activePart, t } = useApp();
  const isInterview = subtopicSlug === 'interview-questions';

  const [interviewFilter, setInterviewFilter] = useState('all');
  const [interviewQuery, setInterviewQuery] = useState('');
  // All 18 Q&As expanded by default so every FAQPage answer is visible in SSR HTML
  const [openQ, setOpenQ] = useState(() => {
    const init = {};
    (activePart?.partC?.questions || []).forEach((item) => {
      init[item.id] = true;
    });
    return init;
  });

  const filteredQuestions = useMemo(() => {
    const questions = activePart?.partC?.questions || [];
    const q = interviewQuery.trim().toLowerCase();
    return questions.filter((item) => {
      if (interviewFilter !== 'all' && item.category !== interviewFilter) return false;
      if (!q) return true;
      return `${item.q} ${item.a.bn} ${item.a.en}`.toLowerCase().includes(q);
    });
  }, [activePart, interviewFilter, interviewQuery]);

  const toggleQuestion = (id) => {
    setOpenQ((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAllQ = () => {
    const next = {};
    (activePart?.partC?.questions || []).forEach((q) => {
      next[q.id] = true;
    });
    setOpenQ(next);
  };

  const collapseAllQ = () => setOpenQ({});

  const title = isInterview
    ? lang === 'bn'
      ? 'Software Architecture ও Advanced OOP ইন্টারভিউ প্রশ্নোত্তর (১৮টি Q&A)'
      : 'Software Architecture & Advanced OOP Interview Questions (18 Q&A)'
    : lang === 'bn'
    ? 'Clean বনাম Hexagonal Architecture, Layered, MVC ও DDD'
    : 'Clean vs Hexagonal Architecture, Layered, MVC & DDD';

  const subtitle = isInterview
    ? lang === 'bn'
      ? 'Coupling, Cohesion, Dependency Injection, Clean Architecture, Hexagonal ও DDD বিষয়ক ১৮টি গুরুত্বপূর্ণ প্রশ্ন এবং সহজ উত্তর।'
      : 'Interview-focused answers covering Coupling, Cohesion, DI/IoC, Clean Architecture, Hexagonal (Ports & Adapters), and Domain-Driven Design.'
    : lang === 'bn'
    ? '৬টি জনপ্রিয় আর্কিটেকচারাল প্যাটার্ন—Layered, MVC, Clean, Hexagonal, Monolith vs Microservices ও DDD—ডায়াগ্রাম, কোড ও ট্রেড-অফসহ।'
    : 'Compare six essential software architectures side by side with SVG diagrams, JS/PHP/C examples, trade-offs, and practical selection rules.';

  const breadcrumbLabel = isInterview
    ? lang === 'bn'
      ? 'ইন্টারভিউ প্রশ্নোত্তর (১৮)'
      : 'Interview Questions (18)'
    : lang === 'bn'
    ? 'Clean, Hexagonal ও Patterns'
    : 'Clean vs Hexagonal & Patterns';

  return (
    <div className="catalog-wrap">
      <section id="subtopic-overview" className="part-hero">
        <nav className="doc-breadcrumb" aria-label="Breadcrumb">
          <RouteLink target={{}}>{t.homeBtn}</RouteLink>
          <ChevronRight size={13} strokeWidth={1.75} aria-hidden="true" />
          <RouteLink target={{ partId: 'part-08' }}>Software Architecture</RouteLink>
          <ChevronRight size={13} strokeWidth={1.75} aria-hidden="true" />
          <span aria-current="page">{breadcrumbLabel}</span>
        </nav>

        <div className="hero-badges">
          <span className="hero-part-pill">{activePart.partCode}</span>
          <span className="hero-meta-pill tabular">
            <Clock size={13} strokeWidth={1.75} aria-hidden="true" />
            {isInterview ? 10 : 16} {t.minReadSuffix}
          </span>
        </div>

        <h1 className="hero-title">{title}</h1>
        <p className="hero-subtitle">{subtitle}</p>
      </section>

      {isInterview ? (
        <section id="subtopic-content" className="summary-section">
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
              <Search size={15} className="search-icon" aria-hidden="true" />
              <input
                id="subtopic-arch-iq-search"
                name="archSubtopicInterviewSearch"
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
                  <X size={14} strokeWidth={1.75} />
                </button>
              )}
            </div>
          </div>

          <div className="iq-list">
            {filteredQuestions.length === 0 ? (
              <p className="empty-search">{t.noSearchResults}</p>
            ) : (
              filteredQuestions.map((item) => {
                const expanded = Boolean(openQ[item.id]);
                return (
                  <div key={item.id} className="iq-item">
                    <button
                      type="button"
                      className="iq-trigger"
                      aria-expanded={expanded}
                      onClick={() => toggleQuestion(item.id)}
                    >
                      <div className="iq-trigger-left">
                        <span className="pattern-cat-tag tabular">
                          {String(item.id).padStart(2, '0')}
                        </span>
                        <span className="iq-q-text">{item.q}</span>
                      </div>
                      <ChevronDown
                        size={17}
                        strokeWidth={1.75}
                        className={`iq-chevron ${expanded ? 'is-open' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    {expanded && (
                      <div className="iq-body">
                        <p className="iq-answer">{renderInlineCode(item.a[lang])}</p>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>
      ) : (
        <section id="subtopic-content" className="arch-section">
          <div className="category-header">
            <h2>{activePart.partB.heading[lang]}</h2>
            <p>{activePart.partB.intro[lang]}</p>
          </div>

          <div className="topics-stack">
            {activePart.partB.architectures.map((arch) => (
              <article key={arch.id} id={`arch-${arch.id}`} className="summary-section">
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
                    <BookOpen size={14} strokeWidth={1.75} aria-hidden="true" />
                    <span>Trade-off</span>
                  </div>
                  <p>{arch.tradeoff[lang]}</p>
                </div>
              </article>
            ))}
          </div>

          <div id="subtopic-extra" className="summary-section arch-gap">
            <h2 className="outcomes-heading">{activePart.partB.rulesHeading[lang]}</h2>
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
      )}

      <nav className="related-guides-bar" aria-label={lang === 'bn' ? 'আরও Architecture গাইড' : 'More Architecture guides'}>
        <span className="related-guides-label">
          {lang === 'bn' ? 'পরবর্তী ধাপ:' : 'Continue reading:'}
        </span>
        <div className="related-guides-links">
          <RouteLink target={{ partId: 'part-08' }} className="related-guide-link">
            <span>{lang === 'bn' ? 'সম্পূর্ণ Software Architecture গাইড' : 'Full Software Architecture Guide'}</span>
            <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
          </RouteLink>
          <RouteLink
            target={{
              partId: 'part-08',
              subtopicSlug: isInterview ? 'clean-vs-hexagonal' : 'interview-questions',
            }}
            className="related-guide-link"
          >
            <span>
              {isInterview
                ? lang === 'bn'
                  ? 'Clean বনাম Hexagonal Architecture'
                  : 'Clean vs Hexagonal Architecture'
                : lang === 'bn'
                ? '১৮টি Architecture ইন্টারভিউ প্রশ্নোত্তর'
                : '18 Architecture Interview Q&A'}
            </span>
            <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
          </RouteLink>
        </div>
      </nav>
    </div>
  );
}
