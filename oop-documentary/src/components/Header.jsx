import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Code2,
  Home,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import { HUB_CATEGORIES, KNOWLEDGE_AREAS } from '../data/hubCategories.js';
import { RouteLink } from './RouteLink.jsx';

export function Header({ progress }) {
  const {
    lang,
    setLang,
    theme,
    toggleTheme,
    setMobileMenuOpen,
    sidebarCollapsed,
    toggleSidebarCollapsed,
    goHome,
    navigateToTarget,
    isHome,
    overallProgress,
    t,
  } = useApp();

  const [topicsOpen, setTopicsOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const dropdownRef = useRef(null);

  const activeCategories = useMemo(
    () => HUB_CATEGORIES.filter((c) => c.status === 'active').sort((a, b) => a.order - b.order),
    []
  );

  const upcomingAreas = useMemo(
    () => KNOWLEDGE_AREAS.filter((area) => area.status === 'upcoming'),
    []
  );

  const focusGlobalSearch = () => {
    setMobileNavOpen(false);
    setTopicsOpen(false);
    const input = document.getElementById('hub-global-search');
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        input.focus({ preventScroll: true });
      }, 220);
    }
  };

  useEffect(() => {
    if (!isHome) {
      setTopicsOpen(false);
      setMobileNavOpen(false);
      return undefined;
    }

    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        focusGlobalSearch();
        return;
      }
      if (event.key === 'Escape') {
        setTopicsOpen(false);
        setMobileNavOpen(false);
      }
    };

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setTopicsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isHome]);

  const handleTrackClick = (target) => {
    setTopicsOpen(false);
    setMobileNavOpen(false);
    navigateToTarget(target);
  };

  const displayedPct = isHome ? overallProgress.percent : progress;

  return (
    <header className={`site-header ${isHome ? 'is-home-header' : ''}`}>
      <div className="header-inner">
        <div className="header-left">
          {!isHome ? (
            <>
              <button
                type="button"
                className="mobile-menu-btn"
                onClick={() => setMobileMenuOpen(true)}
                aria-label={t.openMenu}
              >
                <Menu size={20} strokeWidth={1.75} />
              </button>
              <button
                type="button"
                className="icon-action-btn desktop-sidebar-toggle"
                onClick={toggleSidebarCollapsed}
                aria-expanded={!sidebarCollapsed}
                aria-controls="doc-sidebar"
                aria-label={sidebarCollapsed ? t.showSidebar : t.hideSidebar}
                title={sidebarCollapsed ? t.showSidebar : t.hideSidebar}
              >
                {sidebarCollapsed ? (
                  <PanelLeftOpen size={17} strokeWidth={1.75} />
                ) : (
                  <PanelLeftClose size={17} strokeWidth={1.75} />
                )}
              </button>
            </>
          ) : (
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-expanded={mobileNavOpen}
              aria-controls="hub-mobile-nav"
              aria-label={mobileNavOpen ? t.closeMenu : t.openMenu}
            >
              {mobileNavOpen ? (
                <X size={20} strokeWidth={1.75} />
              ) : (
                <Menu size={20} strokeWidth={1.75} />
              )}
            </button>
          )}

          <RouteLink target={{}} className="brand-btn" onClick={() => setMobileNavOpen(false)}>
            <div className="brand-icon" aria-hidden="true">
              <Code2 size={20} strokeWidth={1.75} />
            </div>
            <div className="brand-text">
              <span className="brand-title">{t.brandTitle}</span>
              <span className="brand-subtitle">{t.brandSubtitle}</span>
            </div>
          </RouteLink>
        </div>

        {isHome && (
          <nav className="hub-top-nav" aria-label="Primary">
            <RouteLink target={{}} className="hub-nav-link is-active">
              <Home size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{t.navHome}</span>
            </RouteLink>

            <a href="#learning-paths" className="hub-nav-link">
              {t.navLearningPaths}
            </a>

            <div className="hub-nav-dropdown" ref={dropdownRef}>
              <button
                type="button"
                className={`hub-nav-link ${topicsOpen ? 'is-open' : ''}`}
                aria-expanded={topicsOpen}
                aria-haspopup="menu"
                onClick={() => setTopicsOpen((prev) => !prev)}
              >
                <span>{t.navTopics}</span>
                <ChevronDown
                  size={15}
                  strokeWidth={1.75}
                  className={`hub-chevron ${topicsOpen ? 'is-rotated' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {topicsOpen && (
                <div className="hub-dropdown-menu" role="menu" aria-label={t.navTopics}>
                  {activeCategories.map((category) => (
                    <RouteLink
                      key={category.id}
                      target={category.primaryTarget}
                      role="menuitem"
                      className="hub-dropdown-item"
                      onClick={() => setTopicsOpen(false)}
                    >
                      <span className="hub-dropdown-item-text">
                        <strong>{category.title[lang]}</strong>
                        <small>{category.meta[lang]}</small>
                      </span>
                      <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                    </RouteLink>
                  ))}

                  {upcomingAreas.map((area) => (
                    <div
                      key={area.id}
                      role="menuitem"
                      aria-disabled="true"
                      className="hub-dropdown-item is-upcoming"
                    >
                      <span className="hub-dropdown-item-text">
                        <strong>{area.title[lang]}</strong>
                      </span>
                      <span className="knowledge-upcoming-badge">{t.hubUpcomingBadge}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <a href="#featured-articles" className="hub-nav-link">
              {t.navArticles}
            </a>

            <a href="#about-hub" className="hub-nav-link">
              {t.navAbout}
            </a>
          </nav>
        )}

        <div className="header-right">
          {isHome ? (
            <button
              type="button"
              className="hub-search-trigger"
              onClick={focusGlobalSearch}
              aria-label={t.hubSearchPlaceholder}
            >
              <Search size={15} strokeWidth={1.75} aria-hidden="true" />
              <span className="hub-search-trigger-label">{t.navSearchTrigger}</span>
              <kbd className="hub-search-kbd">Ctrl K</kbd>
            </button>
          ) : (
            <>
              <RouteLink
                target={{}}
                className="icon-action-btn home-header-btn"
                aria-label={t.homeBtn}
              >
                <Home size={15} strokeWidth={1.75} />
                <span className="theme-btn-label">{t.homeBtn}</span>
              </RouteLink>

              <div className="progress-pill tabular" aria-live="polite">
                <span>
                  {t.progressLabel}: {displayedPct}%
                </span>
              </div>
            </>
          )}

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
            className="icon-action-btn theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.switchToLight : t.switchToDark}
            title={theme === 'dark' ? t.switchToLight : t.switchToDark}
          >
            {theme === 'dark' ? (
              <Sun size={16} strokeWidth={1.75} />
            ) : (
              <Moon size={16} strokeWidth={1.75} />
            )}
            {!isHome && (
              <span className="theme-btn-label">
                {theme === 'dark' ? t.switchToLight : t.switchToDark}
              </span>
            )}
          </button>
        </div>
      </div>

      {isHome && mobileNavOpen && (
        <nav id="hub-mobile-nav" className="hub-mobile-nav-panel" aria-label="Mobile navigation">
          <div className="hub-mobile-nav-links">
            <button
              type="button"
              className="hub-mobile-nav-link"
              onClick={() => {
                setMobileNavOpen(false);
                goHome(true);
              }}
            >
              {t.navHome}
            </button>
            <a
              href="#learning-paths"
              className="hub-mobile-nav-link"
              onClick={() => setMobileNavOpen(false)}
            >
              {t.navLearningPaths}
            </a>
            <a
              href="#featured-articles"
              className="hub-mobile-nav-link"
              onClick={() => setMobileNavOpen(false)}
            >
              {t.navArticles}
            </a>
            <a
              href="#developer-resources"
              className="hub-mobile-nav-link"
              onClick={() => setMobileNavOpen(false)}
            >
              {t.hubResourcesHeading}
            </a>
            <a
              href="#about-hub"
              className="hub-mobile-nav-link"
              onClick={() => setMobileNavOpen(false)}
            >
              {t.navAbout}
            </a>
          </div>

          <div className="hub-mobile-tracks">
            <span className="hub-mobile-tracks-label">{t.hubCategoriesHeading}</span>
            {activeCategories.map((category) => (
              <RouteLink
                key={category.id}
                target={category.primaryTarget}
                className="hub-mobile-track-btn"
                onClick={() => setMobileNavOpen(false)}
              >
                <span>{category.title[lang]}</span>
                <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </RouteLink>
            ))}

            {upcomingAreas.map((area) => (
              <div
                key={area.id}
                aria-disabled="true"
                className="hub-mobile-track-btn is-upcoming"
              >
                <span>{area.title[lang]}</span>
                <span className="knowledge-upcoming-badge">{t.hubUpcomingBadge}</span>
              </div>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
