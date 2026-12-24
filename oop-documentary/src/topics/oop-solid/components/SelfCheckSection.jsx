import React, { useEffect, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Lightbulb } from 'lucide-react';
import { useApp } from '../../../context/AppContext.jsx';

export function SelfCheckSection() {
  const { lang, activePart, activePartId, t } = useApp();
  const [showAnswers, setShowAnswers] = useState(false);

  useEffect(() => {
    setShowAnswers(false);
  }, [activePartId]);

  if (!activePart.selfCheck && !activePart.finalTakeaway) {
    return null;
  }

  return (
    <section id="self-check" className="summary-section">
      {activePart.selfCheck && (
        <div>
          <div className="section-heading-row">
            <div>
              <h2 className="section-heading">
                <CheckCircle2 size={19} style={{ color: 'var(--accent)' }} />
                <span>{activePart.selfCheck.heading[lang]}</span>
              </h2>
              <p className="section-subheading">{t.selfCheckSub}</p>
            </div>

            <button
              type="button"
              className="icon-action-btn"
              onClick={() => setShowAnswers((prev) => !prev)}
              aria-expanded={showAnswers}
              aria-controls={`${activePartId}-answer-key`}
            >
              {showAnswers ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{showAnswers ? t.hideAnswerKey : t.showAnswerKey}</span>
            </button>
          </div>

          <ol className="selfcheck-list">
            {activePart.selfCheck.questions[lang].map((question, idx) => (
              <li key={idx} className="selfcheck-item">
                <span className="selfcheck-num tabular">{idx + 1}.</span>
                <span>{question}</span>
              </li>
            ))}
          </ol>

          {showAnswers && (
            <div id={`${activePartId}-answer-key`} className="answer-key-box">
              <div className="editorial-label" style={{ color: 'var(--accent)' }}>
                <span>{t.answerKeyLabel}</span>
              </div>
              <p>{activePart.selfCheck.answerKey[lang]}</p>
            </div>
          )}
        </div>
      )}

      {activePart.finalTakeaway && (
        <div className="takeaway-bar final-takeaway-gap">
          <div className="editorial-label">
            <Lightbulb size={15} />
            <span>{activePart.finalTakeaway.heading[lang]}</span>
          </div>
          <p>{activePart.finalTakeaway[lang]}</p>
        </div>
      )}
    </section>
  );
}
