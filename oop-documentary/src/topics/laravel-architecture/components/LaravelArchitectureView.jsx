import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Target,
  Terminal,
  X,
} from 'lucide-react';
import { useApp } from '../../../context/AppContext.jsx';
import { CodeBlock } from '../../../components/CodeBlock.jsx';
import { RouteLink } from '../../../components/RouteLink.jsx';
import { LaravelDiagram } from './LaravelDiagram.jsx';

function renderFormattedText(text) {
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

function LaravelTable({ table, lang }) {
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

export function LaravelTopicBlock({ topic, lang }) {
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

      {topic.diagram && <LaravelDiagram diagram={topic.diagram} />}

      {topic.codeBlocks?.map((block, idx) => (
        <CodeBlock
          key={idx}
          code={block.code}
          language={block.language}
          title={block.title?.[lang]}
        />
      ))}

      {topic.table && <LaravelTable table={topic.table} lang={lang} />}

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

export function LaravelCommandReference({ groups, warning, lang, t }) {
  const [groupFilter, setGroupFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [copiedCmd, setCopiedCmd] = useState('');

  const totalCount = useMemo(
    () => groups.reduce((sum, g) => sum + g.commands.length, 0),
    [groups]
  );

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return groups
      .filter((g) => groupFilter === 'all' || g.group === groupFilter)
      .map((g) => {
        if (!q) return g;
        const catMatches = `${g.title.en} ${g.title.bn}`.toLowerCase().includes(q);
        if (catMatches) return g;
        const matchedCommands = g.commands.filter((row) =>
          `${row.cmd} ${row.desc.bn} ${row.desc.en}`.toLowerCase().includes(q)
        );
        return { ...g, commands: matchedCommands };
      })
      .filter((g) => g.commands.length > 0);
  }, [groups, groupFilter, query]);

  const matchedCount = useMemo(
    () => filteredGroups.reduce((sum, g) => sum + g.commands.length, 0),
    [filteredGroups]
  );

  const handleCopy = async (cmd) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(cmd);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = cmd;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedCmd(cmd);
    window.setTimeout(() => {
      setCopiedCmd((prev) => (prev === cmd ? '' : prev));
    }, 1600);
  };

  const tabs = [
    { id: 'all', label: lang === 'bn' ? `সব (${groups.length})` : `All (${groups.length})` },
    { id: 'php', label: 'PHP' },
    { id: 'composer', label: 'Composer' },
    { id: 'laravel', label: lang === 'bn' ? 'Laravel ও Make' : 'Laravel & Make' },
    { id: 'database', label: lang === 'bn' ? 'Routes, DB ও Cache' : 'Routes, DB & Cache' },
    { id: 'ops', label: lang === 'bn' ? 'Queues, Auth ও Deploy' : 'Queues, Auth & Deploy' },
  ];

  return (
    <div className="laravel-cmd-section">
      <div className="laravel-cmd-toolbar">
        <div className="guide-filter-btns" role="group" aria-label={lang === 'bn' ? 'কমান্ড ক্যাটাগরি ফিল্টার' : 'Command category filter'}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`filter-pill ${groupFilter === tab.id ? 'active' : ''}`}
              aria-pressed={groupFilter === tab.id}
              onClick={() => setGroupFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <span className="laravel-cmd-count tabular">
          <Terminal size={14} strokeWidth={1.75} aria-hidden="true" />
          {matchedCount} / {totalCount}
        </span>
      </div>

      <div className="search-box">
        <label htmlFor="laravel-cmd-search" className="sr-only">
          {lang === 'bn' ? 'কমান্ড বা বিবরণ খুঁজুন' : 'Search commands or descriptions'}
        </label>
        <Search size={15} className="search-icon" aria-hidden="true" />
        <input
          id="laravel-cmd-search"
          name="laravelCmdSearch"
          type="search"
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            lang === 'bn'
              ? 'কমান্ড খুঁজুন (যেমন: migrate, queue, route:list, composer audit)...'
              : 'Search commands (e.g. migrate, queue, route:list, composer audit)...'
          }
          autoComplete="off"
        />
        {query && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => setQuery('')}
            aria-label={t.clearSearch}
          >
            <X size={14} strokeWidth={1.75} />
          </button>
        )}
      </div>

      {filteredGroups.length === 0 ? (
        <p className="empty-search">{t.noSearchResults}</p>
      ) : (
        <div className="laravel-cmd-groups">
          {filteredGroups.map((group) => (
            <div key={group.id} className="laravel-cmd-group">
              <div className="laravel-cmd-group-head">
                <h3 className="guide-table-heading">{group.title[lang]}</h3>
                <span className="pattern-cat-tag tabular">{group.commands.length}</span>
              </div>

              <div className="guide-table-wrap">
                <table className="guide-table laravel-cmd-table">
                  <thead>
                    <tr>
                      <th scope="col">Command</th>
                      <th scope="col">
                        {lang === 'bn' ? 'কাজ ও কেন ব্যবহার হয়' : 'Purpose & When to Use'}
                      </th>
                      <th scope="col" className="laravel-cmd-action-col">
                        {t.copyCode}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.commands.map((row) => {
                      const isCopied = copiedCmd === row.cmd;
                      return (
                        <tr key={`${group.id}-${row.cmd}`}>
                          <td className="laravel-cmd-cell">
                            <code className="laravel-cmd-code">{row.cmd}</code>
                          </td>
                          <td>{row.desc[lang]}</td>
                          <td className="laravel-cmd-action-col">
                            <button
                              type="button"
                              className={`laravel-cmd-copy ${isCopied ? 'is-copied' : ''}`}
                              onClick={() => handleCopy(row.cmd)}
                              aria-label={`${isCopied ? t.copiedCode : t.copyCode}: ${row.cmd}`}
                              title={isCopied ? t.copiedCode : t.copyCode}
                            >
                              {isCopied ? (
                                <Check size={13} strokeWidth={2} aria-hidden="true" />
                              ) : (
                                <Copy size={13} strokeWidth={1.75} aria-hidden="true" />
                              )}
                              <span>{isCopied ? t.copiedCode : t.copyCode}</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {warning && (
        <div className="guide-note-security" role="note">
          <ShieldAlert size={18} strokeWidth={1.75} aria-hidden="true" />
          <p>{renderFormattedText(warning[lang])}</p>
        </div>
      )}
    </div>
  );
}

export function LaravelArchitectureView() {
  const { lang, activePart, revisionChecks, toggleRevisionCheck, resetPartRevision, t } = useApp();

  const progressStats = useMemo(() => {
    const keys = [];
    activePart.sections.forEach((s) => keys.push(`${activePart.id}-sec-${s.id}`));
    activePart.securityChecklist?.forEach((item) =>
      keys.push(`${activePart.id}-sec-check-${item.id}`)
    );
    const completed = keys.filter((k) => Boolean(revisionChecks[k])).length;
    const total = keys.length;
    return {
      completed,
      total,
      percent: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  }, [activePart, revisionChecks]);

  return (
    <div className="catalog-wrap guide-wrap">
      {/* Hero + Spec Strip + Saved Progress */}
      <section id="guide-overview" className="part-hero">
        <nav className="doc-breadcrumb" aria-label="Breadcrumb">
          <RouteLink target={{}}>{t.homeBtn}</RouteLink>
          <ChevronRight size={13} strokeWidth={1.75} aria-hidden="true" />
          <span aria-current="page">Laravel Architecture</span>
        </nav>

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

        {activePart.specs?.length > 0 && (
          <div className="laravel-spec-grid" aria-label={t.laravelSpecsLabel}>
            {activePart.specs.map((spec, idx) => (
              <div key={idx} className="laravel-spec-item">
                <span className="laravel-spec-label">{spec.label[lang]}</span>
                <strong className="laravel-spec-value">{spec.value}</strong>
              </div>
            ))}
          </div>
        )}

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

      {/* Sections Stack (Parts 01-17) */}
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

              {section.topics?.map((topic) => (
                <LaravelTopicBlock key={topic.id} topic={topic} lang={lang} />
              ))}

              {/* Part 12: Interactive Security Checklist */}
              {section.kind === 'security-checklist' && activePart.securityChecklist && (
                <div className="guide-topic">
                  <h3 className="guide-topic-title">
                    <ShieldCheck
                      size={18}
                      strokeWidth={1.75}
                      className="knowledge-icon"
                      aria-hidden="true"
                      style={{ verticalAlign: 'middle', marginRight: '0.4rem' }}
                    />
                    {lang === 'bn'
                      ? '30. Production API Security Checklist'
                      : '30. Production API Security Checklist'}
                  </h3>

                  <div className="laravel-security-list">
                    {activePart.securityChecklist.map((item) => {
                      const checkKey = `${activePart.id}-sec-check-${item.id}`;
                      const checked = Boolean(revisionChecks[checkKey]);

                      return (
                        <div
                          key={item.id}
                          className={`laravel-security-item ${checked ? 'is-checked' : ''}`}
                        >
                          <label className="laravel-security-head">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleRevisionCheck(checkKey)}
                            />
                            <span className="laravel-security-title">{item.title[lang]}</span>
                          </label>

                          {item.paragraphs?.[lang]?.map((p, pIdx) => (
                            <p key={pIdx} className="guide-prose">
                              {renderFormattedText(p)}
                            </p>
                          ))}

                          {item.bullets?.[lang] && (
                            <ul className="guide-list">
                              {item.bullets[lang].map((b, bIdx) => (
                                <li key={bIdx}>{renderFormattedText(b)}</li>
                              ))}
                            </ul>
                          )}

                          {item.codeBlocks?.map((block, bIdx) => (
                            <CodeBlock
                              key={bIdx}
                              code={block.code}
                              language={block.language}
                              title={block.title?.[lang]}
                            />
                          ))}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Part 16: PHP, Composer & Laravel Command Reference */}
              {section.kind === 'command-reference' && activePart.commandGroups && (
                <LaravelCommandReference
                  groups={activePart.commandGroups}
                  warning={activePart.commandsWarning}
                  lang={lang}
                  t={t}
                />
              )}

              {/* Part 17: End-to-End Request to Response Flow */}
              {section.kind === 'summary-flow' && section.summarySteps && (
                <div className="guide-topic">
                  <h3 className="guide-topic-title">
                    {lang === 'bn'
                      ? '34. Laravel Request to Response'
                      : '34. Complete Laravel Request to Response Flow'}
                  </h3>
                  <div className="guide-flow-card">
                    <div className="guide-flow-steps">
                      {section.summarySteps.map((step, idx) => (
                        <React.Fragment key={idx}>
                          <span className="guide-flow-pill">{step}</span>
                          {idx < section.summarySteps.length - 1 && (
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
                </div>
              )}

              {/* Part 18: Component Responsibility Table, 15 Rules & Final Conclusion */}
              {section.kind === 'summary-rules' && (
                <div className="guide-revision-panel">
                  {activePart.componentTable && (
                    <div className="guide-topic">
                      <h3 className="guide-topic-title">
                        {lang === 'bn'
                          ? '35. Component Responsibility Table'
                          : '35. Component Responsibility Table'}
                      </h3>
                      <LaravelTable
                        table={{
                          headers: {
                            bn: ['Component', 'Responsibility'],
                            en: ['Component', 'Responsibility'],
                          },
                          rows: activePart.componentTable.map((row) => ({
                            bn: [row.component, row.role.bn],
                            en: [row.component, row.role.en],
                          })),
                        }}
                        lang={lang}
                      />
                    </div>
                  )}

                  {activePart.architecturalRules && (
                    <div className="guide-topic">
                      <h3 className="guide-topic-title">
                        {lang === 'bn'
                          ? '36. Important Architectural Rules'
                          : '36. Important Architectural Rules'}
                      </h3>
                      <ol className="laravel-rules-grid">
                        {activePart.architecturalRules.map((rule, idx) => (
                          <li key={idx} className="laravel-rule-card">
                            <span className="oop-order-num tabular">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span>{rule[lang]}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {activePart.conclusion && (
                    <div className="guide-conclusion-block">
                      <h3 className="guide-topic-title">{t.laravelConclusionTitle}</h3>
                      <p className="guide-prose">{activePart.conclusion.lead[lang]}</p>
                      <div className="guide-callout">
                        <p>
                          <strong>{activePart.conclusion.highlight[lang]}</strong>
                        </p>
                      </div>
                      <p className="guide-prose">{activePart.conclusion.note[lang]}</p>
                      <div className="laravel-qualities-row">
                        {activePart.conclusion.qualities.map((q) => (
                          <span key={q} className="laravel-quality-pill">
                            {q}
                          </span>
                        ))}
                      </div>
                      <p className="guide-prose">{activePart.conclusion.closing[lang]}</p>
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
