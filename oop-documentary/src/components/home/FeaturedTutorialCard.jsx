import React from 'react';
import { Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

function TutorialEmblem({ variant }) {
  if (variant === 'layers') {
    return (
      <svg viewBox="0 0 48 48" className="featured-emblem-svg" aria-hidden="true">
        <polygon points="24,8 42,16 24,24 6,16" className="fe-fill-accent" />
        <polyline points="6,24 24,32 42,24" className="fe-stroke-main" />
        <polyline points="6,32 24,40 42,32" className="fe-stroke-muted" />
      </svg>
    );
  }
  if (variant === 'factory') {
    return (
      <svg viewBox="0 0 48 48" className="featured-emblem-svg" aria-hidden="true">
        <rect x="8" y="8" width="12" height="12" rx="3" className="fe-stroke-main" />
        <rect x="28" y="8" width="12" height="12" rx="3" className="fe-fill-accent" />
        <rect x="18" y="28" width="12" height="12" rx="3" className="fe-stroke-main" />
        <line x1="14" y1="20" x2="22" y2="28" className="fe-stroke-muted" />
        <line x1="34" y1="20" x2="26" y2="28" className="fe-stroke-muted" />
      </svg>
    );
  }
  if (variant === 'rings') {
    return (
      <svg viewBox="0 0 48 48" className="featured-emblem-svg" aria-hidden="true">
        <circle cx="24" cy="24" r="18" className="fe-stroke-muted" />
        <circle cx="24" cy="24" r="12" className="fe-stroke-main" />
        <circle cx="24" cy="24" r="5" className="fe-fill-accent" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className="featured-emblem-svg" aria-hidden="true">
      <rect x="8" y="24" width="14" height="14" rx="2" className="fe-stroke-main" />
      <rect x="26" y="24" width="14" height="14" rx="2" className="fe-stroke-muted" />
      <rect x="17" y="10" width="14" height="14" rx="2" className="fe-fill-accent" />
    </svg>
  );
}

export function FeaturedTutorialCard({ tutorial }) {
  const { lang, navigateToTarget } = useApp();

  return (
    <button
      type="button"
      className="featured-card"
      onClick={() => navigateToTarget(tutorial.target)}
    >
      <div className="featured-card-emblem">
        <TutorialEmblem variant={tutorial.visual} />
      </div>

      <div className="featured-card-body">
        <h3 className="featured-card-title">{tutorial.title[lang]}</h3>

        <div className="featured-card-meta">
          <div className="featured-tags">
            {tutorial.tags.map((tag, idx) => (
              <span key={idx} className="featured-tag">
                {tag[lang]}
              </span>
            ))}
          </div>

          <span className="featured-duration tabular">
            <Clock size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>{tutorial.duration[lang]}</span>
          </span>
        </div>
      </div>
    </button>
  );
}
