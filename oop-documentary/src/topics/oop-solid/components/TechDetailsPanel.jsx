import React, { useState } from 'react';
import { Cpu } from 'lucide-react';
import { CodeBlock } from '../../../components/CodeBlock.jsx';
import { useApp } from '../../../context/AppContext.jsx';

function renderFormattedSummary(text) {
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

export function TechDetailsPanel({ techDetails }) {
  const { lang, t } = useApp();
  const [activeTech, setActiveTech] = useState('c');

  const current = techDetails[activeTech];

  return (
    <div className="tech-panel">
      <div className="tech-panel-header">
        <div className="tech-panel-title-wrap">
          <div className="tech-panel-title">
            <Cpu size={15} />
            <span>{t.techDetailsLabel}</span>
          </div>
          <span className="tech-panel-sub">{t.techDetailsSub}</span>
        </div>

        <div className="tech-tabs" role="tablist" aria-label="Technical language tabs">
          <button
            type="button"
            role="tab"
            aria-selected={activeTech === 'c'}
            className={`tech-tab-btn ${activeTech === 'c' ? 'active' : ''}`}
            onClick={() => setActiveTech('c')}
          >
            C
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTech === 'php'}
            className={`tech-tab-btn ${activeTech === 'php' ? 'active' : ''}`}
            onClick={() => setActiveTech('php')}
          >
            PHP 8+
          </button>
        </div>
      </div>

      <p className="tech-summary">{renderFormattedSummary(current.summary[lang])}</p>

      <CodeBlock
        code={current.code}
        language={activeTech}
        title={activeTech === 'c' ? 'C Implementation' : 'PHP 8+ Implementation'}
      />
    </div>
  );
}
