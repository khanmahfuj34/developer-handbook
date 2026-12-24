import React from 'react';
import {
  AlertTriangle,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Globe,
  Lightbulb,
} from 'lucide-react';
import { CodeBlock } from '../../../components/CodeBlock.jsx';
import { TechDetailsPanel } from './TechDetailsPanel.jsx';
import { useApp } from '../../../context/AppContext.jsx';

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

export function TopicSection({ topic, isExpanded, onToggle }) {
  const { lang, activePart, t } = useApp();

  const primaryTitle = lang === 'bn' ? topic.titleBn : topic.titleEn;
  const secondaryTitle = lang === 'bn' ? topic.titleEn : topic.titleBn;
  const totalInPart = activePart.topics.length;

  return (
    <article id={topic.id} className="topic-card">
      <button
        type="button"
        className="topic-header-btn"
        onClick={() => onToggle(topic.id)}
        aria-expanded={isExpanded}
        aria-controls={`${topic.id}-panel`}
      >
        <div className="topic-header-left">
          <div className="topic-num-rail tabular" aria-hidden="true">
            {String(topic.number).padStart(2, '0')}
          </div>
          <div className="topic-title-wrap">
            <div className="topic-badge-line tabular">
              {t.topicBadgePrefix} {String(topic.number).padStart(2, '0')} / {String(totalInPart).padStart(2, '0')}
            </div>
            <h2 className="topic-title">{primaryTitle}</h2>
            <p className="topic-alt-title">{secondaryTitle}</p>
          </div>
        </div>

        <span className={`topic-chevron ${isExpanded ? 'open' : ''}`} aria-hidden="true">
          <ChevronDown size={18} />
        </span>
      </button>

      <div
        id={`${topic.id}-panel`}
        className={`accordion-collapse ${isExpanded ? 'open' : ''}`}
        aria-hidden={!isExpanded}
      >
        <div className="accordion-inner">
          <div className="topic-body">
            {/* Explanation */}
            <div className="editorial-block">
              <div className="editorial-label">
                <BookOpen size={14} />
                <span>{t.explanationLabel}</span>
              </div>
              <p>{topic.explanation[lang]}</p>
            </div>

            {/* Real-life Example */}
            <blockquote className="example-quote">
              <div className="editorial-label">
                <Globe size={14} />
                <span>{t.realWorldLabel}</span>
              </div>
              <p>{topic.realWorldExample[lang]}</p>
            </blockquote>

            {/* Verbatim JavaScript Code Example */}
            <div>
              <CodeBlock
                code={topic.jsCode}
                language="javascript"
                title={t.jsExampleLabel}
              />
            </div>

            {/* Practical Use Case (Parts 04–06) */}
            {topic.practicalUseCase && (
              <div className="editorial-block">
                <div className="editorial-label">
                  <Briefcase size={14} />
                  <span>{t.practicalUseCaseLabel}</span>
                </div>
                <p>{renderInlineCode(topic.practicalUseCase[lang])}</p>
              </div>
            )}

            {/* Why It Matters & Common Mistake */}
            <div className="two-col-insights">
              <div className="insight-item why">
                <div className="editorial-label">
                  <CheckCircle2 size={14} />
                  <span>{t.whyMattersLabel}</span>
                </div>
                <p>{topic.whyItMatters[lang]}</p>
              </div>

              <div className="insight-item mistake">
                <div className="editorial-label">
                  <AlertTriangle size={14} />
                  <span>{t.commonMistakeLabel}</span>
                </div>
                <p>{topic.commonMistake[lang]}</p>
              </div>
            </div>

            {/* C & PHP Technical Details */}
            <TechDetailsPanel techDetails={topic.techDetails} />

            {/* Key Takeaway */}
            <div className="takeaway-bar">
              <div className="editorial-label">
                <Lightbulb size={15} />
                <span>{t.takeawayLabel}</span>
              </div>
              <p>{topic.takeaway[lang]}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
