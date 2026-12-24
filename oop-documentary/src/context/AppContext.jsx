import React, { createContext, useContext, useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { PARTS } from '../data/documentaryData.js';
import { PATTERN_BY_SLUG } from '../topics/design-patterns/data/index.js';
import { UI_STRINGS } from '../data/uiStrings.js';
import {
  getRoutePathForTarget,
  getSeoForState,
  resolveRouteFromLocation,
} from '../data/seoRoutes.js';
import { applyClientSeo } from '../utils/seoHead.js';

const AppContext = createContext(null);

const STORAGE_KEYS = {
  lang: 'oop_doc_lang',
  theme: 'oop_doc_theme',
  sidebarCollapsed: 'oop_doc_sidebar_collapsed',
  checks: 'oop_doc_revision_checks_v1',
  notes: 'oop_doc_discussion_notes_v1',
};

function readStorage(key, fallback) {
  try {
    if (typeof window === 'undefined') return fallback;
    const raw = window.localStorage.getItem(key);
    return raw ? raw : fallback;
  } catch {
    return fallback;
  }
}

function readJsonStorage(key, fallback) {
  try {
    if (typeof window === 'undefined') return fallback;
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function getBaseUrl() {
  return import.meta.env?.BASE_URL || '/';
}

function getInitialRouteState(initialRoute) {
  if (initialRoute) {
    return {
      isNotFound: Boolean(initialRoute.isNotFound),
      hubId: initialRoute.hubId || null,
      partId: initialRoute.partId || null,
      patternSlug: initialRoute.patternSlug || null,
      needsCanonicalReplace: false,
    };
  }
  if (typeof window !== 'undefined') {
    return resolveRouteFromLocation(
      window.location.pathname,
      window.location.search,
      getBaseUrl()
    );
  }
  return {
    isNotFound: false,
    hubId: null,
    partId: null,
    patternSlug: null,
    needsCanonicalReplace: false,
  };
}

export function AppProvider({ children, initialRoute = null }) {
  const initialResolved = useMemo(() => getInitialRouteState(initialRoute), [initialRoute]);
  const hasHydratedRef = useRef(false);

  // Deterministic defaults for SSR + first client render to avoid hydration mismatch
  const [lang, setLangState] = useState('en');
  const [theme, setThemeState] = useState('light');
  const [activeHubId, setActiveHubIdState] = useState(initialResolved.hubId);
  const [activePartId, setActivePartIdState] = useState(initialResolved.partId);
  const [activePatternSlug, setActivePatternSlugState] = useState(initialResolved.patternSlug);
  const [isNotFound, setIsNotFound] = useState(initialResolved.isNotFound);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [revisionChecks, setRevisionChecks] = useState({});
  const [discussionNotes, setDiscussionNotes] = useState({});

  // Hydrate persisted user preferences after mount
  useEffect(() => {
    const savedLang = readStorage(STORAGE_KEYS.lang, 'en');
    if (savedLang === 'en' || savedLang === 'bn') setLangState(savedLang);

    const savedTheme = readStorage(STORAGE_KEYS.theme, 'light');
    if (savedTheme === 'light' || savedTheme === 'dark') setThemeState(savedTheme);

    const savedCollapsed = readStorage(STORAGE_KEYS.sidebarCollapsed, '0');
    setSidebarCollapsed(savedCollapsed === '1');

    setRevisionChecks(readJsonStorage(STORAGE_KEYS.checks, {}));
    setDiscussionNotes(readJsonStorage(STORAGE_KEYS.notes, {}));

    // Upgrade legacy query URLs (?part=part-09) and flat OOP/SOLID URLs to clean canonical paths
    if (initialResolved.needsCanonicalReplace && typeof window !== 'undefined') {
      const nextUrl = getRoutePathForTarget(
        {
          hubId: initialResolved.hubId,
          partId: initialResolved.partId,
          patternSlug: initialResolved.patternSlug,
          hash: window.location.hash,
        },
        getBaseUrl()
      );
      try {
        window.history.replaceState(
          {
            hubId: initialResolved.hubId,
            partId: initialResolved.partId,
            pattern: initialResolved.patternSlug,
          },
          '',
          nextUrl
        );
      } catch {}
    }

    hasHydratedRef.current = true;
  }, [initialResolved]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (!hasHydratedRef.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    if (!hasHydratedRef.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {}
  }, [lang]);

  useEffect(() => {
    const seo = getSeoForState({
      isNotFound,
      hubId: activeHubId,
      partId: activePartId,
      patternSlug: activePatternSlug,
    });
    applyClientSeo(seo);
  }, [isNotFound, activeHubId, activePartId, activePatternSlug]);

  useEffect(() => {
    const onPopState = () => {
      const next = resolveRouteFromLocation(
        window.location.pathname,
        window.location.search,
        getBaseUrl()
      );
      setIsNotFound(next.isNotFound);
      setActiveHubIdState(next.hubId);
      setActivePartIdState(next.partId);
      setActivePatternSlugState(next.patternSlug);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const setLang = useCallback((nextLang) => {
    setLangState(nextLang === 'en' ? 'en' : 'bn');
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleSidebarCollapsed = useCallback(() => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEYS.sidebarCollapsed, next ? '1' : '0');
      } catch {}
      return next;
    });
  }, []);

  const goHome = useCallback((scrollToTop = true) => {
    setIsNotFound(false);
    setActiveHubIdState(null);
    setActivePartIdState(null);
    setActivePatternSlugState(null);
    setMobileMenuOpen(false);
    try {
      const nextUrl = getRoutePathForTarget({}, getBaseUrl());
      window.history.pushState({ hubId: null, partId: null, pattern: null }, '', nextUrl);
    } catch {}
    if (scrollToTop && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const selectHub = useCallback((hubId, scrollToTop = true) => {
    setIsNotFound(false);
    setActiveHubIdState(hubId);
    setActivePartIdState(null);
    setActivePatternSlugState(null);
    setMobileMenuOpen(false);
    try {
      const nextUrl = getRoutePathForTarget({ hubId }, getBaseUrl());
      window.history.pushState({ hubId, partId: null, pattern: null }, '', nextUrl);
    } catch {}
    if (scrollToTop && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const selectPart = useCallback((partId, scrollToTop = true) => {
    setIsNotFound(false);
    setActiveHubIdState(null);
    setActivePartIdState(partId);
    setActivePatternSlugState(null);
    setMobileMenuOpen(false);
    try {
      const nextUrl = getRoutePathForTarget({ partId }, getBaseUrl());
      window.history.pushState({ hubId: null, partId, pattern: null }, '', nextUrl);
    } catch {}
    if (scrollToTop && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const selectPattern = useCallback((slug, scrollToTop = true) => {
    if (!PATTERN_BY_SLUG[slug]) return;
    setIsNotFound(false);
    setActiveHubIdState(null);
    setActivePartIdState('part-07');
    setActivePatternSlugState(slug);
    setMobileMenuOpen(false);
    try {
      const nextUrl = getRoutePathForTarget({ partId: 'part-07', patternSlug: slug }, getBaseUrl());
      window.history.pushState({ hubId: null, partId: 'part-07', pattern: slug }, '', nextUrl);
    } catch {}
    if (scrollToTop && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const clearPattern = useCallback((scrollToTop = true) => {
    setIsNotFound(false);
    setActiveHubIdState(null);
    setActivePartIdState('part-07');
    setActivePatternSlugState(null);
    setMobileMenuOpen(false);
    try {
      const nextUrl = getRoutePathForTarget({ partId: 'part-07' }, getBaseUrl());
      window.history.pushState({ hubId: null, partId: 'part-07', pattern: null }, '', nextUrl);
    } catch {}
    if (scrollToTop && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateToTarget = useCallback((target) => {
    if (!target || (!target.partId && !target.hubId)) {
      goHome(true);
      return;
    }
    const { hubId = null, partId = null, patternSlug = null, hash = '' } = target;
    const nextHubId = hubId || null;
    const nextPartId = nextHubId ? null : partId || null;
    const validPattern =
      nextPartId === 'part-07' && patternSlug && PATTERN_BY_SLUG[patternSlug] ? patternSlug : null;
    setIsNotFound(false);
    setActiveHubIdState(nextHubId);
    setActivePartIdState(nextPartId);
    setActivePatternSlugState(validPattern);
    setMobileMenuOpen(false);

    try {
      const nextUrl = getRoutePathForTarget(
        { hubId: nextHubId, partId: nextPartId, patternSlug: validPattern, hash },
        getBaseUrl()
      );
      window.history.pushState(
        { hubId: nextHubId, partId: nextPartId, pattern: validPattern },
        '',
        nextUrl
      );
    } catch {}

    if (hash && typeof window !== 'undefined') {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 120);
      });
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [goHome]);

  const toggleRevisionCheck = useCallback((key) => {
    setRevisionChecks((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        window.localStorage.setItem(STORAGE_KEYS.checks, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const resetPartRevision = useCallback((partId) => {
    setRevisionChecks((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (k.startsWith(`${partId}-`)) {
          delete next[k];
        }
      });
      try {
        window.localStorage.setItem(STORAGE_KEYS.checks, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const updateDiscussionNote = useCallback((key, value) => {
    setDiscussionNotes((prev) => {
      const next = { ...prev, [key]: value };
      try {
        window.localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const isHome = !isNotFound && activePartId === null && activeHubId === null;
  const isOopHub = !isNotFound && activeHubId === 'oop';

  const activePart = useMemo(
    () => (!isNotFound && !activeHubId && activePartId ? PARTS.find((p) => p.id === activePartId) || PARTS[0] : null),
    [isNotFound, activeHubId, activePartId]
  );

  const activePartIndex = useMemo(
    () => (activePart ? PARTS.findIndex((p) => p.id === activePart.id) : -1),
    [activePart]
  );

  const activePattern = useMemo(
    () => (activePatternSlug ? PATTERN_BY_SLUG[activePatternSlug] || null : null),
    [activePatternSlug]
  );

  const overallProgress = useMemo(() => {
    const keys = [];
    for (const part of PARTS) {
      if (part.quickRevision?.en) {
        part.quickRevision.en.forEach((_, idx) => keys.push(`${part.id}-${idx}`));
      }
      if (part.partD?.weeks) {
        part.partD.weeks.forEach((w) => keys.push(`part-08-week-${w.id}`));
      }
      if (part.capstone?.items?.en) {
        part.capstone.items.en.forEach((_, idx) => keys.push(`part-08-cap-${idx}`));
      }
      if (part.isStructuredGuide) {
        part.sections?.forEach((s) => keys.push(`${part.id}-sec-${s.id}`));
        part.roadmap?.phases?.forEach((p) => keys.push(`${part.id}-phase-${p.phase}`));
        part.project?.features?.en?.forEach((_, idx) => keys.push(`${part.id}-feat-${idx}`));
        part.securityChecklist?.forEach((item) => keys.push(`${part.id}-sec-check-${item.id}`));
      }
    }
    const completedCount = keys.filter((k) => Boolean(revisionChecks[k])).length;
    const totalCount = keys.length;
    const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    return { completedCount, totalCount, percent };
  }, [revisionChecks]);

  const t = UI_STRINGS[lang];

  const value = useMemo(
    () => ({
      lang,
      setLang,
      theme,
      toggleTheme,
      parts: PARTS,
      isHome,
      isOopHub,
      isNotFound,
      activeHubId,
      activePart,
      activePartId,
      activePartIndex,
      activePatternSlug,
      activePattern,
      goHome,
      selectHub,
      selectPart,
      selectPattern,
      clearPattern,
      navigateToTarget,
      searchQuery,
      setSearchQuery,
      mobileMenuOpen,
      setMobileMenuOpen,
      sidebarCollapsed,
      toggleSidebarCollapsed,
      revisionChecks,
      toggleRevisionCheck,
      resetPartRevision,
      discussionNotes,
      updateDiscussionNote,
      overallProgress,
      t,
    }),
    [
      lang,
      setLang,
      theme,
      toggleTheme,
      isHome,
      isOopHub,
      isNotFound,
      activeHubId,
      activePart,
      activePartId,
      activePartIndex,
      activePatternSlug,
      activePattern,
      goHome,
      selectHub,
      selectPart,
      selectPattern,
      clearPattern,
      navigateToTarget,
      searchQuery,
      mobileMenuOpen,
      sidebarCollapsed,
      toggleSidebarCollapsed,
      revisionChecks,
      toggleRevisionCheck,
      resetPartRevision,
      discussionNotes,
      updateDiscussionNote,
      overallProgress,
      t,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
