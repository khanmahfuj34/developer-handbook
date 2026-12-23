import React from 'react';
import {
  ArrowRight,
  Blocks,
  Compass,
  Container,
  Cpu,
  Database,
  Landmark,
  Layout,
  Lock,
  Server,
  Shield,
} from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

const ICON_MAP = {
  blocks: Blocks,
  landmark: Landmark,
  shield: Shield,
  compass: Compass,
  database: Database,
  server: Server,
  layout: Layout,
  container: Container,
  cpu: Cpu,
  lock: Lock,
};

export function CategoryCard({ category }) {
  const { lang, navigateToTarget, t } = useApp();
  const Icon = ICON_MAP[category.icon] || Blocks;
  const isPlanned = category.status === 'planned';

  return (
    <article className={`category-card ${isPlanned ? 'is-planned' : ''}`}>
      <div className="category-card-head">
        <div className="category-icon-wrap" aria-hidden="true">
          <Icon size={18} />
        </div>
        <span className={`category-meta-pill tabular ${isPlanned ? 'planned' : ''}`}>
          {category.meta[lang]}
        </span>
      </div>

      <h3 className="category-card-title">{category.title[lang]}</h3>
      <p className="category-card-desc">{category.description[lang]}</p>

      <ul className="category-topic-list">
        {category.topics.map((topic, idx) => (
          <li key={idx}>
            {isPlanned ? (
              <span className="category-topic-static">{topic.label[lang]}</span>
            ) : (
              <button
                type="button"
                className="category-topic-btn"
                onClick={() => navigateToTarget(topic.target)}
              >
                <span>{topic.label[lang]}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </button>
            )}
          </li>
        ))}
      </ul>

      {!isPlanned && (
        <button
          type="button"
          className="category-explore-btn"
          onClick={() => navigateToTarget(category.primaryTarget)}
        >
          <span>{t.hubExploreBtn}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      )}
    </article>
  );
}
