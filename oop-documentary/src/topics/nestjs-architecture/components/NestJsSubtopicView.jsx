import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Clock,
  Search,
  X,
} from 'lucide-react';
import { useApp } from '../../../context/AppContext.jsx';
import { RouteLink } from '../../../components/RouteLink.jsx';
import { GuideTopicContent, renderFormattedText } from './StructuredGuideView.jsx';

export function NestJsSubtopicView({ subtopicSlug }) {
  const { lang, activePart, t } = useApp();
  const isInterview = subtopicSlug === 'interview-questions';

  const [interviewFilter, setInterviewFilter] = useState('all');
  const [interviewQuery, setInterviewQuery] = useState('');
  // All 20 Q&As expanded by default so every FAQPage answer is visible in SSR HTML
  const [openQ, setOpenQ] = useState(() => {
    const init = {};
    (activePart?.interview?.questions || []).forEach((item) => {
      init[item.id] = true;
    });
    return init;
  });

  const lifecycleSection = useMemo(
    () => activePart?.sections?.find((s) => s.id === 'nest-part-3') || null,
    [activePart]
  );

  const flowSection = useMemo(
    () => activePart?.sections?.find((s) => s.id === 'nest-part-4') || null,
    [activePart]
  );

  const filteredQuestions = useMemo(() => {
    const questions = activePart?.interview?.questions || [];
    const q = interviewQuery.trim().toLowerCase();
    return questions.filter((item) => {
      if (interviewFilter !== 'all' && item.level !== interviewFilter) return false;
      if (!q) return true;
      return `${item.q} ${item.a.bn} ${item.a.en}`.toLowerCase().includes(q);
    });
  }, [activePart, interviewFilter, interviewQuery]);

  const toggleQuestion = (id) => {
    setOpenQ((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAllQ = () => {
    const next = {};
    (activePart?.interview?.questions || []).forEach((q) => {
      next[q.id] = true;
    });
    setOpenQ(next);
  };

  const collapseAllQ = () => setOpenQ({});

  const title = isInterview
    ? lang === 'bn'
      ? 'NestJS ইন্টারভিউ প্রশ্নোত্তর (শীর্ষ ২০টি Q&A)'
      : 'NestJS Interview Questions: Top 20 Q&A'
    : lang === 'bn'
    ? 'NestJS ১২-ধাপের Request Lifecycle ও Execution Flow'
    : 'NestJS 12-Step Request Lifecycle & Execution Flow';

  const subtitle = isInterview
    ? lang === 'bn'
      ? 'Beginner, Intermediate ও Advanced লেভেলের ২০টি গুরুত্বপূর্ণ NestJS ইন্টারভিউ প্রশ্ন ও সহজ বাংলা উত্তর।'
      : 'Concise, interview-ready answers covering NestJS Modules, Dependency Injection, IoC, Lifecycle, Guards, Pipes, and CQRS.'
    : lang === 'bn'
    ? 'HTTP Request আসার পর Middleware, Guard, Interceptor, Pipe, Controller, Service, Repository ও Exception Filter কোন ক্রমে চলে তার বিস্তারিত চিত্র।'
    : 'Step-by-step execution order showing how Middleware, Guards, Interceptors, Pipes, Controllers, Services, and Exception Filters process every request.';

  const breadcrumbLabel = isInterview
    ? lang === 'bn'
      ? 'ইন্টারভিউ প্রশ্নোত্তর (২০)'
      : 'Interview Questions (20)'
    : 'Request Lifecycle';

  return (
    <div className="guide-wrap">
      <section id="subtopic-overview" className="part-hero">
        <nav className="doc-breadcrumb" aria-label="Breadcrumb">
          <RouteLink target={{}}>{t.homeBtn}</RouteLink>
          <ChevronRight size={13} strokeWidth={1.75} aria-hidden="true" />
          <RouteLink target={{ partId: 'part-09' }}>NestJS Architecture</RouteLink>
          <ChevronRight size={13} strokeWidth={1.75} aria-hidden="true" />
          <span aria-current="page">{breadcrumbLabel}</span>
        </nav>

        <div className="hero-badges">
          <span className="hero-part-pill">{activePart.partCode}</span>
          <span className="hero-meta-pill tabular">
            <Clock size={13} strokeWidth={1.75} aria-hidden="true" />
            {isInterview ? 12 : 10} {t.minReadSuffix}
          </span>
        </div>

        <h1 className="hero-title">{title}</h1>
        <p className="hero-subtitle">{subtitle}</p>
      </section>

      {isInterview ? (
        <section id="subtopic-content" className="guide-section-card">
          <div className="guide-interview-panel">
            <div className="guide-filter-row">
              <div className="guide-filter-btns" role="group" aria-label="Difficulty filter">
                {[
                  { id: 'all', label: t.allFilterLabel },
                  { id: 'beginner', label: t.beginnerLevel },
                  { id: 'intermediate', label: t.intermediateLevel },
                  { id: 'advanced', label: t.advancedLevel },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={`filter-pill ${interviewFilter === f.id ? 'active' : ''}`}
                    aria-pressed={interviewFilter === f.id}
                    onClick={() => setInterviewFilter(f.id)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="guide-qa-actions">
                <button type="button" className="icon-action-btn" onClick={expandAllQ}>
                  {t.expandAll}
                </button>
                <button type="button" className="icon-action-btn" onClick={collapseAllQ}>
                  {t.collapseAll}
                </button>
              </div>
            </div>

            <div className="search-box" style={{ marginBottom: '1rem' }}>
              <label htmlFor="subtopic-nest-iq-search" className="sr-only">
                {t.interviewSearchPlaceholder}
              </label>
              <Search size={15} className="search-icon" aria-hidden="true" />
              <input
                id="subtopic-nest-iq-search"
                name="nestSubtopicInterviewSearch"
                type="search"
                className="search-input"
                value={interviewQuery}
                onChange={(e) => setInterviewQuery(e.target.value)}
                placeholder={t.interviewSearchPlaceholder}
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
                          <span className="pattern-cat-tag">{item.level}</span>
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
                          <p className="iq-answer">{renderFormattedText(item.a[lang])}</p>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </section>
      ) : (
        <div className="guide-sections-stack">
          {lifecycleSection && (
            <section id="subtopic-content" className="guide-section-card">
              <header className="guide-section-head">
                <div>
                  <span className="pattern-cat-tag tabular">Part 03</span>
                  <h2 className="guide-section-title">{lifecycleSection.title[lang]}</h2>
                </div>
              </header>
              {lifecycleSection.topics?.map((topic) => (
                <GuideTopicContent key={topic.id} topic={topic} lang={lang} />
              ))}
            </section>
          )}

          {flowSection && (
            <section id="subtopic-extra" className="guide-section-card">
              <header className="guide-section-head">
                <div>
                  <span className="pattern-cat-tag tabular">Part 04</span>
                  <h2 className="guide-section-title">{flowSection.title[lang]}</h2>
                </div>
              </header>
              {flowSection.topics?.map((topic) => (
                <GuideTopicContent key={topic.id} topic={topic} lang={lang} />
              ))}
            </section>
          )}
        </div>
      )}

      <nav className="related-guides-bar" aria-label={lang === 'bn' ? 'আরও NestJS গাইড' : 'More NestJS guides'}>
        <span className="related-guides-label">
          {lang === 'bn' ? 'পরবর্তী ধাপ:' : 'Continue reading:'}
        </span>
        <div className="related-guides-links">
          <RouteLink target={{ partId: 'part-09' }} className="related-guide-link">
            <span>{lang === 'bn' ? 'সম্পূর্ণ NestJS Architecture গাইড' : 'Full NestJS Architecture Guide'}</span>
            <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
          </RouteLink>
          <RouteLink
            target={{
              partId: 'part-09',
              subtopicSlug: isInterview ? 'request-lifecycle' : 'interview-questions',
            }}
            className="related-guide-link"
          >
            <span>
              {isInterview
                ? lang === 'bn'
                  ? '১২-ধাপের Request Lifecycle'
                  : '12-Step Request Lifecycle'
                : lang === 'bn'
                ? '২০টি NestJS ইন্টারভিউ প্রশ্নোত্তর'
                : '20 NestJS Interview Q&A'}
            </span>
            <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
          </RouteLink>
        </div>
      </nav>
    </div>
  );
}
