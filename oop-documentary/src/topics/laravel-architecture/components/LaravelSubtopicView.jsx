import React, { useMemo } from 'react';
import { ArrowRight, ChevronRight, Clock } from 'lucide-react';
import { useApp } from '../../../context/AppContext.jsx';
import { RouteLink } from '../../../components/RouteLink.jsx';
import { LaravelCommandReference, LaravelTopicBlock } from './LaravelArchitectureView.jsx';

export function LaravelSubtopicView({ subtopicSlug }) {
  const { lang, activePart, t } = useApp();
  const isCommands = subtopicSlug === 'command-reference';

  const lifecycleSection = useMemo(
    () => activePart?.sections?.find((s) => s.id === 'laravel-part-04') || null,
    [activePart]
  );

  const summarySection = useMemo(
    () => activePart?.sections?.find((s) => s.id === 'laravel-part-17') || null,
    [activePart]
  );

  const title = isCommands
    ? lang === 'bn'
      ? 'PHP, Composer ও Laravel Artisan কমান্ড রেফারেন্স (১৫৩টি কমান্ড)'
      : 'PHP, Composer & Laravel Artisan Command Reference (153 Commands)'
    : lang === 'bn'
    ? 'Laravel 13 ১৫-ধাপের Request Lifecycle'
    : 'Laravel 13 15-Step Request Lifecycle';

  const subtitle = isCommands
    ? lang === 'bn'
      ? '২৩টি ক্যাটাগরিতে দৈনন্দিন ডেভেলপমেন্ট, Migration, Queue, Cache, Auth এবং Deployment-এর জন্য প্রয়োজনীয় ১৫৩টি কমান্ড — সার্চ ও ওয়ান-ক্লিক কপি সহ।'
      : 'Searchable cheat sheet of 153 essential PHP CLI, Composer, and Laravel Artisan commands grouped across 23 categories with one-click copy.'
    : lang === 'bn'
    ? 'public/index.php থেকে Service Container, Middleware, Routing, Controller, Eloquent ORM এবং HTTP Response পর্যন্ত সম্পূর্ণ Laravel 13 execution flow।'
    : 'Trace every HTTP request in Laravel 13 from public/index.php through Service Container, Middleware, Routing, Controller, Eloquent, and Response.';

  const breadcrumbLabel = isCommands
    ? lang === 'bn'
      ? 'Command Reference (১৫৩)'
      : 'Command Reference (153)'
    : 'Request Lifecycle';

  return (
    <div className="guide-wrap">
      <section id="subtopic-overview" className="part-hero">
        <nav className="doc-breadcrumb" aria-label="Breadcrumb">
          <RouteLink target={{}}>{t.homeBtn}</RouteLink>
          <ChevronRight size={13} strokeWidth={1.75} aria-hidden="true" />
          <RouteLink target={{ partId: 'part-10' }}>Laravel Architecture</RouteLink>
          <ChevronRight size={13} strokeWidth={1.75} aria-hidden="true" />
          <span aria-current="page">{breadcrumbLabel}</span>
        </nav>

        <div className="hero-badges">
          <span className="hero-part-pill">{activePart.partCode}</span>
          <span className="hero-meta-pill tabular">
            <Clock size={13} strokeWidth={1.75} aria-hidden="true" />
            {isCommands ? 14 : 11} {t.minReadSuffix}
          </span>
        </div>

        <h1 className="hero-title">{title}</h1>
        <p className="hero-subtitle">{subtitle}</p>
      </section>

      {isCommands ? (
        <section id="subtopic-content" className="guide-section-card">
          <LaravelCommandReference
            groups={activePart.commandGroups || []}
            warning={activePart.commandsWarning}
            lang={lang}
            t={t}
          />
        </section>
      ) : (
        <div className="guide-sections-stack">
          {lifecycleSection && (
            <section id="subtopic-content" className="guide-section-card">
              <header className="guide-section-head">
                <div>
                  <span className="pattern-cat-tag tabular">Part 04</span>
                  <h2 className="guide-section-title">{lifecycleSection.title[lang]}</h2>
                </div>
              </header>
              {lifecycleSection.topics?.map((topic) => (
                <LaravelTopicBlock key={topic.id} topic={topic} lang={lang} />
              ))}
            </section>
          )}

          {summarySection && (
            <section id="subtopic-extra" className="guide-section-card">
              <header className="guide-section-head">
                <div>
                  <span className="pattern-cat-tag tabular">Part 17</span>
                  <h2 className="guide-section-title">{summarySection.title[lang]}</h2>
                </div>
              </header>
              {summarySection.topics?.map((topic) => (
                <LaravelTopicBlock key={topic.id} topic={topic} lang={lang} />
              ))}
            </section>
          )}
        </div>
      )}

      <nav className="related-guides-bar" aria-label={lang === 'bn' ? 'আরও Laravel গাইড' : 'More Laravel guides'}>
        <span className="related-guides-label">
          {lang === 'bn' ? 'পরবর্তী ধাপ:' : 'Continue reading:'}
        </span>
        <div className="related-guides-links">
          <RouteLink target={{ partId: 'part-10' }} className="related-guide-link">
            <span>{lang === 'bn' ? 'সম্পূর্ণ Laravel 13 Architecture গাইড' : 'Full Laravel 13 Architecture Guide'}</span>
            <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
          </RouteLink>
          <RouteLink
            target={{
              partId: 'part-10',
              subtopicSlug: isCommands ? 'request-lifecycle' : 'command-reference',
            }}
            className="related-guide-link"
          >
            <span>
              {isCommands
                ? lang === 'bn'
                  ? '১৫-ধাপের Request Lifecycle'
                  : '15-Step Request Lifecycle'
                : lang === 'bn'
                ? '১৫৩টি Laravel কমান্ড রেফারেন্স'
                : '153 Laravel Command Reference'}
            </span>
            <ArrowRight size={13} strokeWidth={1.75} aria-hidden="true" />
          </RouteLink>
        </div>
      </nav>
    </div>
  );
}
