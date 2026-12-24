import React from 'react';
import { ArrowRight, Compass, Server } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { RouteLink } from '../components/RouteLink.jsx';

const PATH_ICON_MAP = {
  server: Server,
  compass: Compass,
};

export function LearningPathCard({ roadmap }) {
  const { lang, t } = useApp();
  const Icon = PATH_ICON_MAP[roadmap.icon] || Compass;

  return (
    <RouteLink target={roadmap.target} className="roadmap-track-card">
      <div className="roadmap-track-top">
        <Icon size={20} strokeWidth={1.75} className="roadmap-track-icon" aria-hidden="true" />
        <span className="roadmap-level-pill">{roadmap.level[lang]}</span>
      </div>

      <h3 className="roadmap-track-title">{roadmap.title[lang]}</h3>
      <p className="roadmap-track-desc">{roadmap.desc[lang]}</p>

      <ol className="roadmap-nodes" aria-label={roadmap.title[lang]}>
        {roadmap.steps.map((step, idx) => (
          <li key={idx} className="roadmap-node">
            <span className="roadmap-node-dot" aria-hidden="true" />
            <span className="roadmap-node-label">{step[lang]}</span>
          </li>
        ))}
      </ol>

      <span className="roadmap-track-cta">
        <span>{t.hubStartPathBtn}</span>
        <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
      </span>
    </RouteLink>
  );
}
