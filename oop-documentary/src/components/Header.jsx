import React from 'react';
import { Code2, Home, Menu, Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

export function Header({ progress }) {
  const {
    lang,
    setLang,
    theme,
    toggleTheme,
    setMobileMenuOpen,
    goHome,
    isHome,
    overallProgress,
    t,
  } = useApp();

  const displayedPct = isHome ? overallProgress.percent : progress;

  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-left">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label={t.openMenu}
          >
            <Menu size={20} />
          </button>

          <button type="button" className="brand-btn" onClick={() => goHome(true)}>
            <div className="brand-icon" aria-hidden="true">
              <Code2 size={20} />
            </div>
            <div className="brand-text">
              <span className="brand-title">{t.brandTitle}</span>
              <span className="brand-subtitle">{t.brandSubtitle}</span>
            </div>
          </button>
        </div>

        <div className="header-right">
          {!isHome && (
            <button
              type="button"
              className="icon-action-btn home-header-btn"
              onClick={() => goHome(true)}
              aria-label={t.homeBtn}
            >
              <Home size={15} />
              <span className="theme-btn-label">{t.homeBtn}</span>
            </button>
          )}

          <div className="progress-pill tabular" aria-live="polite">
            <span>
              {t.progressLabel}: {displayedPct}%
            </span>
          </div>

          <div className="lang-toggle" role="group" aria-label="Language switch">
            <button
              type="button"
              className={`lang-btn ${lang === 'bn' ? 'active' : ''}`}
              aria-pressed={lang === 'bn'}
              onClick={() => setLang('bn')}
            >
              {t.langBn}
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
            >
              {t.langEn}
            </button>
          </div>

          <button
            type="button"
            className="icon-action-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.switchToLight : t.switchToDark}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            <span className="theme-btn-label">
              {theme === 'dark' ? t.switchToLight : t.switchToDark}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
