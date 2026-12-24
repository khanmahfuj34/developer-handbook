import React from 'react';
import { ArrowUp, ArrowUpRight, GitPullRequest, Github, Globe, Linkedin } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { CREATOR_PROFILE } from '../data/creatorProfile.js';

const SOCIAL_ICON_MAP = {
  linkedin: Linkedin,
  github: Github,
  portfolio: Globe,
};

export function SiteFooter({ showBackToTop = true }) {
  const { lang, t } = useApp();
  const activeLinks = CREATOR_PROFILE.links.filter((link) => Boolean(link.href));

  return (
    <footer className="site-footer">
      <div className="footer-creator-band" aria-labelledby="footer-creator-heading">
        <div className="footer-creator-info">
          <span id="footer-creator-heading" className="footer-creator-kicker">
            {CREATOR_PROFILE.heading[lang]}
          </span>
          <div className="footer-creator-identity">
            <strong className="footer-creator-name">{CREATOR_PROFILE.name}</strong>
            <span className="footer-creator-role">{CREATOR_PROFILE.role[lang]}</span>
          </div>
          <p className="footer-creator-bio">{CREATOR_PROFILE.description[lang]}</p>
        </div>

        {activeLinks.length > 0 && (
          <nav
            className="footer-creator-links"
            aria-label={lang === 'bn' ? 'সোশ্যাল লিংকসমূহ' : 'Creator social links'}
          >
            {activeLinks.map((link) => {
              const Icon = SOCIAL_ICON_MAP[link.id] || Globe;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                >
                  <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span>{link.label}</span>
                  <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
                </a>
              );
            })}
          </nav>
        )}
      </div>

      <div className="footer-bottom-row">
        <p className="footer-contribute-text">
          {CREATOR_PROFILE.contribution.prompt[lang]}
        </p>

        <div className="footer-bottom-actions">
          <a
            href={CREATOR_PROFILE.contribution.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-contribute-btn"
          >
            <GitPullRequest size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{CREATOR_PROFILE.contribution.ctaLabel[lang]}</span>
            <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
          </a>

          {showBackToTop && (
            <button
              type="button"
              className="icon-action-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <ArrowUp size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>{t.backToTop}</span>
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
