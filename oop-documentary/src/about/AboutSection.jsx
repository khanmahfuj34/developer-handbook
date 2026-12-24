import React from 'react';
import { useApp } from '../context/AppContext.jsx';

export function AboutSection() {
  const { t } = useApp();

  return (
    <section id="about-hub" className="landing-about-section">
      <div className="landing-about-head">
        <h2 className="landing-section-title">{t.hubAboutHeading}</h2>
        <p className="hub-about-text">{t.hubAboutLead}</p>
      </div>

      <div className="landing-about-grid">
        {t.hubAboutItems.map((item, idx) => (
          <div key={idx} className="landing-about-item">
            <h3>{item.title}</h3>
            <p className="hub-about-text">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
