import React from 'react';
import {
  ArrowRight,
  Blocks,
  Compass,
  Landmark,
  Layers,
  Server,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

const ICON_MAP = {
  blocks: Blocks,
  shield: Layers,
  compass: Compass,
  landmark: Landmark,
  server: Server,
};

export function CategoryCard({ category }) {
  const { lang, navigateToTarget, t } = useApp();
  const Icon = ICON_MAP[category.icon] || Blocks;
  const previewTopics = category.topics.slice(0, 3);

  return (
    <article className="track-card">
      <div className="track-card-top">
        <Icon size={22} strokeWidth={1.75} className="track-card-icon" aria-hidden="true" />
        <span className="track-level-label">{category.level[lang]}</span>
      </div>

      <h3 className="track-card-title">{category.title[lang]}</h3>
      <p className="track-card-desc">{category.description[lang]}</p>

      <ul className="track-topic-list">
        {previewTopics.map((topic, idx) => (
          <li key={idx}>
            <button
              type="button"
              className="track-topic-btn"
              onClick={() => navigateToTarget(topic.target)}
            >
              <span>{topic.label[lang]}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="track-card-footer">
        <span className="track-meta tabular">{category.meta[lang]}</span>
        <button
          type="button"
          className="track-open-btn"
          onClick={() => navigateToTarget(category.primaryTarget)}
          aria-label={`${t.hubOpenTrackBtn}: ${category.title[lang]}`}
        >
          <span>{t.hubOpenTrackBtn}</span>
          <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
