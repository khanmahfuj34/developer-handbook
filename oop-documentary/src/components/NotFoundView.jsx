import React from 'react';
import { ArrowRight, Home } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { HUB_CATEGORIES } from '../data/hubCategories.js';
import { RouteLink } from './RouteLink.jsx';

export function NotFoundView() {
  const { lang } = useApp();
  const activeTracks = HUB_CATEGORIES.filter((c) => c.status === 'active').sort(
    (a, b) => a.order - b.order
  );

  return (
    <section className="not-found-section" aria-labelledby="not-found-title">
      <p className="hero-part-pill tabular">404</p>
      <h1 id="not-found-title" className="landing-hero-title">
        {lang === 'bn' ? 'পেজটি পাওয়া যায়নি' : 'Page Not Found'}
      </h1>
      <p className="hub-hero-subtitle">
        {lang === 'bn'
          ? 'আপনি যে URL-টি খুলেছেন সেটি সরানো হয়েছে অথবা ভুল হতে পারে। নিচের মূল লার্নিং ট্র্যাকগুলো থেকে পড়া শুরু করুন।'
          : 'The URL you opened does not exist or may have moved. Jump back to the homepage or pick one of the core learning tracks below.'}
      </p>

      <div className="landing-cta-row">
        <RouteLink target={{}} className="hub-btn-primary">
          <Home size={16} strokeWidth={1.75} aria-hidden="true" />
          <span>{lang === 'bn' ? 'হোমপেজে ফিরে যান' : 'Back to Homepage'}</span>
        </RouteLink>
      </div>

      <nav className="not-found-links" aria-label={lang === 'bn' ? 'মূল ট্র্যাকসমূহ' : 'Core tracks'}>
        {activeTracks.map((track) => (
          <RouteLink
            key={track.id}
            target={track.primaryTarget}
            className="related-guide-link"
          >
            <span>{track.title[lang]}</span>
            <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </RouteLink>
        ))}
      </nav>
    </section>
  );
}
