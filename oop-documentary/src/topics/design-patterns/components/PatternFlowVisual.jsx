import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../../../context/AppContext.jsx';

export function PatternFlowVisual({ flow }) {
  const { lang } = useApp();

  return (
    <div className="flow-frame">
      <div className="flow-title">{flow.title[lang]}</div>
      <div className="flow-steps">
        {flow.steps.map((step, idx) => (
          <React.Fragment key={idx}>
            <div className="flow-step-card">
              <div className="flow-step-top">
                <span className="flow-step-num tabular">{String(idx + 1).padStart(2, '0')}</span>
                <span className="flow-step-actor">{step.actor[lang]}</span>
              </div>
              <div className="flow-step-action">{step.action[lang]}</div>
              <div className="flow-step-detail">{step.detail[lang]}</div>
            </div>
            {idx < flow.steps.length - 1 && (
              <div className="flow-arrow" aria-hidden="true">
                <ArrowRight size={16} />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
