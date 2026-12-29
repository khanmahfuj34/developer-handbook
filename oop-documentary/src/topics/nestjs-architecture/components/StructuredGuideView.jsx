import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  RotateCcw,
  Search,
  ShieldAlert,
  Target,
  X,
} from 'lucide-react';
import { useApp } from '../../../context/AppContext.jsx';
import { CodeBlock } from '../../../components/CodeBlock.jsx';
import { StructuredGuideDiagram } from './StructuredGuideDiagram.jsx';

export function renderFormattedText(text) {
  const chunks = String(text || '').split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return chunks.map((chunk, idx) => {
    if (chunk.startsWith('**') && chunk.endsWith('**') && chunk.length > 4) {
      return <strong key={idx}>{chunk.slice(2, -2)}</strong>;
    }
    if (chunk.startsWith('`') && chunk.endsWith('`') && chunk.length > 2) {
      return (
        <code key={idx} className="inline-code">
          {chunk.slice(1, -1)}
        </code>
      );
    }
    return chunk;
  });
}

function GuideTable({ table, lang }) {
  if (!table) return null;
  return (
    <div className="guide-table-block">
      {table.heading && <h4 className="guide-table-heading">{table.heading[lang]}</h4>}
      <div className="guide-table-wrap">
        <table className="guide-table">
          <thead>
            <tr>
              {table.headers[lang].map((col, idx) => (
                <th key={idx}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row[lang].map((cell, cIdx) => (
                  <td key={cIdx}>{renderFormattedText(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function GuideTopicContent({ topic, lang }) {
  return (
    <div id={topic.id} className="guide-topic">
      <h3 className="guide-topic-title">{topic.heading[lang]}</h3>

      {topic.paragraphs?.[lang]?.map((para, idx) => (
        <p key={idx} className="guide-prose">
          {renderFormattedText(para)}
        </p>
      ))}

      {topic.bullets?.[lang] && (
        <ul className="guide-list">
          {topic.bullets[lang].map((item, idx) => (
            <li key={idx}>{renderFormattedText(item)}</li>
          ))}
        </ul>
      )}

      {topic.subListTitle?.[lang] && (
        <p className="guide-sublist-title">{topic.subListTitle[lang]}</p>
      )}
      {topic.subList?.[lang] && (
        <ul className="guide-list">
          {topic.subList[lang].map((item, idx) => (
            <li key={idx}>{renderFormattedText(item)}</li>
          ))}
        </ul>
      )}

      {topic.diagram && <StructuredGuideDiagram diagram={topic.diagram} />}

      {topic.codeBlocks?.map((block, idx) => (
        <CodeBlock
          key={idx}
          code={block.code}
          language={block.language}
          title={block.title?.[lang]}
        />
      ))}

      {topic.table && <GuideTable table={topic.table} lang={lang} />}

      {topic.subtopics?.map((sub, sIdx) => (
        <div key={sIdx} className="guide-subtopic">
          <h4 className="guide-subtopic-title">{sub.title[lang]}</h4>

          {sub.paragraphs?.[lang]?.map((p, pIdx) => (
            <p key={pIdx} className="guide-prose">
              {renderFormattedText(p)}
            </p>
          ))}

          {sub.bullets?.[lang] && (
            <ul className="guide-list">
              {sub.bullets[lang].map((b, bIdx) => (
                <li key={bIdx}>{renderFormattedText(b)}</li>
              ))}
            </ul>
          )}

          {sub.codeBlocks?.map((block, bIdx) => (
            <CodeBlock
              key={bIdx}
              code={block.code}
              language={block.language}
              title={block.title?.[lang]}
            />
          ))}

          {sub.note && (
            <div className="guide-callout">
              <p>{renderFormattedText(sub.note[lang])}</p>
            </div>
          )}

          {sub.securityNote && (
            <div className="guide-note-security">
              <ShieldAlert size={16} strokeWidth={1.75} aria-hidden="true" />
              <p>{renderFormattedText(sub.securityNote[lang])}</p>
            </div>
          )}
        </div>
      ))}

      {topic.note && (
        <div className="guide-callout">
          <p>{renderFormattedText(topic.note[lang])}</p>
        </div>
      )}
    </div>
  );
}

export function StructuredGuideView() {
  const { lang, activePart, revisionChecks, toggleRevisionCheck, resetPartRevision, t } = useApp();
  const [interviewFilter, setInterviewFilter] = useState('all');
  const [interviewQuery, setInterviewQuery] = useState('');
  const [openQ, setOpenQ] = useState(() => ({ 1: true, 2: true, 6: true }));

  const progressStats = useMemo(() => {
    const keys = [];
    activePart.sections.forEach((s) => keys.push(`${activePart.id}-sec-${s.id}`));
    activePart.roadmap?.phases?.forEach((p) => keys.push(`${activePart.id}-phase-${p.phase}`));
    activePart.project?.features?.en?.forEach((_, idx) => keys.push(`${activePart.id}-feat-${idx}`));
    const completed = keys.filter((k) => Boolean(revisionChecks[k])).length;
    const total = keys.length;
    return {
      completed,
      total,
      percent: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  }, [activePart, revisionChecks]);

  const filteredQuestions = useMemo(() => {
    const list = activePart.interview?.questions || [];
    const q = interviewQuery.trim().toLowerCase();
    return list.filter((item) => {
      if (interviewFilter !== 'all' && item.level !== interviewFilter) return false;
      if (!q) return true;
      return `${item.q} ${item.a.bn} ${item.a.en}`.toLowerCase().includes(q);
    });
  }, [activePart.interview, interviewFilter, interviewQuery]);

  const toggleQuestion = (id) => {
    setOpenQ((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAllQ = () => {
    const next = {};
    (activePart.interview?.questions || []).forEach((item) => {
      next[item.id] = true;
    });
    setOpenQ(next);
  };

  const collapseAllQ = () => setOpenQ({});

  return (
    <div className="catalog-wrap guide-wrap">
      {/* Hero & Overall Guide Progress */}
      <section id="guide-overview" className="part-hero">
        <div className="hero-top-row">
          <div className="hero-badges">
            <span className="hero-part-pill">{activePart.partCode}</span>
            <span className="hero-meta-pill tabular">
              <Clock size={13} strokeWidth={1.75} aria-hidden="true" />
              {activePart.estimatedMinutes} {t.minReadSuffix}
            </span>
          </div>
          {activePart.badgeLabel && (
            <span className="hero-meta-pill">{activePart.badgeLabel[lang]}</span>
          )}
        </div>

        <h1 className="hero-title">{activePart.title[lang]}</h1>
        <p className="hero-subtitle">{activePart.subtitle[lang]}</p>

        <div className="goal-callout">
          <div className="goal-callout-label">
            <Target size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{t.partGoalLabel}</span>
          </div>
          <p>{activePart.goal[lang]}</p>
        </div>

        <div className="guide-progress-card">
          <div className="hub-progress-top">
            <span className="hub-progress-label">
              <CheckCircle2 size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{t.guideProgressTitle}</span>
            </span>
            <div className="guide-progress-right">
              <span className="tabular hub-progress-num">
                {progressStats.completed} / {progressStats.total} ({progressStats.percent}%)
              </span>
              {progressStats.completed > 0 && (
                <button
                  type="button"
                  className="guide-reset-btn"
                  onClick={() => resetPartRevision(activePart.id)}
                >
                  <RotateCcw size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>{t.resetRevision}</span>
                </button>
              )}
            </div>
          </div>
          <div className="revision-progress-bar" aria-hidden="true" style={{ marginBottom: 0 }}>
            <div
              className="revision-progress-fill"
              style={{ transform: `scaleX(${progressStats.percent / 100})` }}
            />
          </div>
        </div>
      </section>

      {/* Sections Stack */}
      <div className="guide-sections-stack">
        {activePart.sections.map((section) => {
          const secKey = `${activePart.id}-sec-${section.id}`;
          const isDone = Boolean(revisionChecks[secKey]);

          return (
            <section key={section.id} id={section.id} className="guide-section-card">
              <header className="guide-section-head">
                <div>
                  <span className="pattern-cat-tag tabular">
                    Part {String(section.partNumber).padStart(2, '0')}
                  </span>
                  <h2 className="guide-section-title">{section.title[lang]}</h2>
                </div>

                <button
                  type="button"
                  className={`guide-done-btn ${isDone ? 'is-done' : ''}`}
                  aria-pressed={isDone}
                  onClick={() => toggleRevisionCheck(secKey)}
                >
                  <Check size={14} strokeWidth={2} aria-hidden="true" />
                  <span>{isDone ? t.sectionDoneLabel : t.markSectionDone}</span>
                </button>
              </header>

              {/* Standard Topic Content */}
              {section.topics?.map((topic) => (
                <GuideTopicContent key={topic.id} topic={topic} lang={lang} />
              ))}

              {/* Special Kind: Interactive Interview Q&A */}
              {section.kind === 'interview' && activePart.interview && (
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
                    <label htmlFor="guide-interview-search" className="sr-only">
                      {t.interviewSearchPlaceholder}
                    </label>
                    <Search size={15} className="search-icon" aria-hidden="true" />
                    <input
                      id="guide-interview-search"
                      name="guideInterviewSearch"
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
              )}

              {/* Special Kind: Roadmap & Practical Project */}
              {section.kind === 'roadmap' && activePart.roadmap && (
                <div className="guide-roadmap-panel">
                  <h3 className="guide-topic-title">
                    {lang === 'bn' ? '38. Step-by-Step Learning Plan' : '38. Step-by-Step Learning Plan'}
                  </h3>

                  <div className="guide-roadmap-list">
                    {activePart.roadmap.phases.map((phase) => {
                      const pKey = `${activePart.id}-phase-${phase.phase}`;
                      const checked = Boolean(revisionChecks[pKey]);
                      return (
                        <label key={phase.phase} className={`guide-check-row ${checked ? 'checked' : ''}`}>
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleRevisionCheck(pKey)}
                          />
                          <span className="pattern-cat-tag tabular">Phase {phase.phase}</span>
                          <span className="guide-check-text">{phase.topics[lang]}</span>
                          <span className="guide-level-tag">{phase.level}</span>
                        </label>
                      );
                    })}
                  </div>

                  {activePart.project && (
                    <div className="guide-project-block">
                      <h3 className="guide-topic-title">{activePart.project.heading[lang]}</h3>
                      <p className="guide-prose">{activePart.project.intro[lang]}</p>

                      <CodeBlock
                        code={activePart.project.modulesTree}
                        language="tree"
                        title={lang === 'bn' ? 'Core Modules' : 'Core Modules'}
                      />

                      <h4 className="guide-table-heading">
                        {lang === 'bn' ? 'Required Features Checklist' : 'Required Features Checklist'}
                      </h4>
                      <div className="guide-features-grid">
                        {activePart.project.features[lang].map((feat, idx) => {
                          const fKey = `${activePart.id}-feat-${idx}`;
                          const checked = Boolean(revisionChecks[fKey]);
                          return (
                            <label key={idx} className={`guide-check-row compact ${checked ? 'checked' : ''}`}>
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleRevisionCheck(fKey)}
                              />
                              <span className="guide-check-text">{feat}</span>
                            </label>
                          );
                        })}
                      </div>

                      <GuideTable
                        table={{
                          heading: {
                            bn: 'Recommended Technology Stack',
                            en: 'Recommended Technology Stack',
                          },
                          headers: {
                            bn: ['Technology', 'Purpose'],
                            en: ['Technology', 'Purpose'],
                          },
                          rows: activePart.project.techStack.map((item) => ({
                            bn: [item.tech, item.purpose.bn],
                            en: [item.tech, item.purpose.en],
                          })),
                        }}
                        lang={lang}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Special Kind: Revision, Conclusion & Official Resources */}
              {section.kind === 'revision' && activePart.revision && (
                <div className="guide-revision-panel">
                  <h3 className="guide-topic-title">
                    {lang === 'bn'
                      ? '40. পুরো NestJS Architecture এক নজরে'
                      : '40. Complete NestJS Architecture at a Glance'}
                  </h3>

                  <div className="guide-flow-grid">
                    {activePart.revision.flows.map((flow, idx) => (
                      <div key={idx} className="guide-flow-card">
                        <h4 className="guide-flow-title">{flow.title[lang]}</h4>
                        <div className="guide-flow-steps">
                          {flow.steps.map((step, sIdx) => (
                            <React.Fragment key={sIdx}>
                              <span className="guide-flow-pill">{step}</span>
                              {sIdx < flow.steps.length - 1 && (
                                <ArrowRight
                                  size={13}
                                  strokeWidth={1.75}
                                  className="guide-flow-arrow"
                                  aria-hidden="true"
                                />
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <GuideTable
                    table={{
                      heading: {
                        bn: 'Component Responsibilities',
                        en: 'Component Responsibilities',
                      },
                      headers: {
                        bn: ['Component', 'মনে রাখার বিষয়'],
                        en: ['Component', 'Key Role'],
                      },
                      rows: activePart.revision.responsibilities.map((item) => ({
                        bn: [item.component, item.role.bn],
                        en: [item.component, item.role.en],
                      })),
                    }}
                    lang={lang}
                  />

                  {activePart.conclusion && (
                    <div className="guide-conclusion-block">
                      <h3 className="guide-topic-title">Conclusion</h3>
                      <p className="guide-prose">{activePart.conclusion.lead[lang]}</p>
                      <ul className="guide-list">
                        {activePart.conclusion.principles[lang].map((p, idx) => (
                          <li key={idx}>{renderFormattedText(p)}</li>
                        ))}
                      </ul>
                      <div className="guide-callout">
                        <p>{activePart.conclusion.highlight[lang]}</p>
                      </div>
                      <p className="guide-prose">
                        <strong>{t.studyRecLabel}: </strong>
                        {activePart.conclusion.studyRec[lang]}
                      </p>
                    </div>
                  )}

                  {activePart.resources?.length > 0 && (
                    <div className="guide-resources-block">
                      <h3 className="guide-topic-title">{t.resourcesHeading}</h3>
                      <ul className="guide-resource-list">
                        {activePart.resources.map((res, idx) => (
                          <li key={idx}>
                            <a
                              href={res.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="guide-resource-link"
                            >
                              <span>{res.label}</span>
                              <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
