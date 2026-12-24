import React from 'react';
import { GitCompare, HelpCircle } from 'lucide-react';
import { useApp } from '../../../context/AppContext.jsx';

export function ReferenceSummarySection() {
  const { lang, activePart } = useApp();
  const hasComparison = Boolean(activePart.comparisonSection);
  const hasConfusions = Boolean(activePart.confusionsSection);

  if (!hasComparison && !hasConfusions) {
    return null;
  }

  return (
    <section id="reference-summary" className="summary-section">
      {hasComparison && (
        <div className={hasConfusions ? 'reference-group spaced' : 'reference-group'}>
          <h2 className="section-heading">
            <GitCompare size={19} style={{ color: 'var(--accent)' }} />
            <span>{activePart.comparisonSection.heading[lang]}</span>
          </h2>
          <ul className="reference-list">
            {activePart.comparisonSection.items[lang].map((item, idx) => (
              <li key={idx} className="reference-item">
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {hasConfusions && (
        <div className="reference-group">
          <h2 className="section-heading">
            <HelpCircle size={19} style={{ color: 'var(--semantic-warning)' }} />
            <span>{activePart.confusionsSection.heading[lang]}</span>
          </h2>
          <ul className="reference-list">
            {activePart.confusionsSection.items[lang].map((item, idx) => (
              <li key={idx} className="reference-item">
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
