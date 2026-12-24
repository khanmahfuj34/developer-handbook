import React from 'react';
import { Clock } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { RouteLink } from '../components/RouteLink.jsx';

function ArticleCoverGraphic({ variant }) {
  if (variant === 'backend') {
    return (
      <svg viewBox="0 0 64 48" className="article-cover-svg" aria-hidden="true">
        <rect x="10" y="6" width="44" height="10" rx="2" className="fe-fill-accent" />
        <rect x="10" y="20" width="44" height="10" rx="2" className="fe-stroke-main" />
        <rect x="10" y="34" width="44" height="10" rx="2" className="fe-stroke-muted" />
      </svg>
    );
  }
  if (variant === 'rings') {
    return (
      <svg viewBox="0 0 64 48" className="article-cover-svg" aria-hidden="true">
        <circle cx="32" cy="24" r="20" className="fe-stroke-muted" />
        <circle cx="32" cy="24" r="13" className="fe-stroke-main" />
        <circle cx="32" cy="24" r="5" className="fe-fill-accent" />
      </svg>
    );
  }
  if (variant === 'factory') {
    return (
      <svg viewBox="0 0 64 48" className="article-cover-svg" aria-hidden="true">
        <rect x="8" y="6" width="16" height="14" rx="2" className="fe-stroke-main" />
        <rect x="40" y="6" width="16" height="14" rx="2" className="fe-fill-accent" />
        <rect x="24" y="28" width="16" height="14" rx="2" className="fe-stroke-main" />
        <line x1="16" y1="20" x2="29" y2="28" className="fe-stroke-muted" />
        <line x1="48" y1="20" x2="35" y2="28" className="fe-stroke-muted" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 48" className="article-cover-svg" aria-hidden="true">
      <polygon points="32,6 54,16 32,26 10,16" className="fe-fill-accent" />
      <polyline points="10,24 32,34 54,24" className="fe-stroke-main" />
      <polyline points="10,32 32,42 54,32" className="fe-stroke-muted" />
    </svg>
  );
}

export function FeaturedTutorialCard({ tutorial }) {
  const { lang } = useApp();

  return (
    <RouteLink target={tutorial.target} className="article-card">
      <div className="article-card-cover" aria-hidden="true">
        <ArticleCoverGraphic variant={tutorial.visual} />
        <span className="article-cover-label">{tutorial.coverLabel[lang]}</span>
        <span className="article-cover-sub">{tutorial.coverSub[lang]}</span>
      </div>

      <div className="article-card-body">
        <span className="article-card-cat">{tutorial.category[lang]}</span>
        <h3 className="article-card-title">{tutorial.title[lang]}</h3>
        <p className="article-card-excerpt">{tutorial.excerpt[lang]}</p>
        <div className="article-card-meta tabular">
          <Clock size={13} strokeWidth={1.75} aria-hidden="true" />
          <span>{tutorial.duration[lang]}</span>
        </div>
      </div>
    </RouteLink>
  );
}
