import React, { createContext, useContext, useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { PARTS_MANIFEST, OVERALL_PROGRESS_KEYS } from '../data/partsManifest.js';
import { PATTERN_SLUG_SET } from '../topics/design-patterns/data/patternSeoMeta.js';
import { getCachedPart, getCachedPattern } from '../data/documentaryData.js';
import { isRouteReady, preloadRouteResources } from '../utils/routeLoader.js';
import { UI_STRINGS } from '../data/uiStrings.js';
import {
  getRoutePathForTarget,
  getSeoForState,
  resolveRouteFromLocation,
} from '../data/seoRoutes.js';
import { applyClientSeo } from '../utils/seoHead.js';
import { initGA, trackPageView } from '../utils/analytics.js';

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

const BENGALI_FONT_URL =
  'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap';

function ensureBengaliFontLoaded() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('font-hind-siliguri')) return;
  const link = document.createElement('link');
  link.id = 'font-hind-siliguri';
  link.rel = 'stylesheet';
  link.href = BENGALI_FONT_URL;
  document.head.appendChild(link);
}

export function AppProvider({ children, initialRoute = null }) {
  const initialResolved = useMemo(() => getInitialRouteState(initialRoute), [initialRoute]);
  const hasHydratedRef = useRef(false);
  const navSeqRef = useRef(0);

  // Deterministic defaults for SSR + first client render to avoid hydration mismatch
  const [lang, setLangState] = useState('en');
  const [theme, setThemeState] = useState('light');
  const [activeHubId, setActiveHubIdState] = useState(initialResolved.hubId);
  const [activePartId, setActivePartIdState] = useState(initialResolved.partId);
  const [activePatternSlug, setActivePatternSlugState] = useState(initialResolved.patternSlug);
  const [isNotFound, setIsNotFound] = useState(initialResolved.isNotFound);
  const [resourceVersion, setResourceVersion] = useState(0);
  const [isRouteLoading, setIsRouteLoading] = useState(false);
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
    if (lang === 'bn') {
      ensureBengaliFontLoaded();
    }
    if (!hasHydratedRef.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {}
  }, [lang]);

  useEffect(() => {
    const currentRoute = {
      isNotFound,
      hubId: activeHubId,
      partId: activePartId,
      patternSlug: activePatternSlug,
    };
    if (isRouteReady(currentRoute)) return undefined;
    let cancelled = false;
    setIsRouteLoading(true);
    preloadRouteResources(currentRoute)
      .then(() => {
        if (!cancelled) {
          setResourceVersion((v) => v + 1);
          setIsRouteLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsRouteLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [isNotFound, activeHubId, activePartId, activePatternSlug]);

  useEffect(() => {
    const seo = getSeoForState({
      isNotFound,
      hubId: activeHubId,
      partId: activePartId,
      patternSlug: activePatternSlug,
    });
    applyClientSeo(seo);

    initGA();
    const trackedPath = isNotFound
      ? `${window.location.pathname}${window.location.search}`
      : getRoutePathForTarget(
          {
            hubId: activeHubId,
            partId: activePartId,
            patternSlug: activePatternSlug,
          },
          getBaseUrl()
        );
    trackPageView({
      path: trackedPath,
      title: seo.title,
      location: window.location.href,
    });
  }, [isNotFound, activeHubId, activePartId, activePatternSlug]);

  const commitRouteTransition = useCallback(
    async ({
      isNotFound: nextNotFound = false,
      hubId: nextHubId = null,
      partId: nextPartId = null,
      patternSlug: nextPatternSlug = null,
      hash = '',
      pushHistory = true,
      scrollToTop = true,
    }) => {
      const nextRoute = {
        isNotFound: nextNotFound,
        hubId: nextHubId,
        partId: nextPartId,
        patternSlug: nextPatternSlug,
      };
      const seq = ++navSeqRef.current;
      setMobileMenuOpen(false);

      if (!isRouteReady(nextRoute)) {
        setIsRouteLoading(true);
        try {
          await preloadRouteResources(nextRoute);
        } catch {
          if (seq === navSeqRef.current) {
            setIsRouteLoading(false);
          }
          return;
        }
        if (seq !== navSeqRef.current) return;
        setResourceVersion((v) => v + 1);
        setIsRouteLoading(false);
      }

      setIsNotFound(nextNotFound);
      setActiveHubIdState(nextHubId);
      setActivePartIdState(nextPartId);
      setActivePatternSlugState(nextPatternSlug);

      if (pushHistory) {
        try {
          const nextUrl = getRoutePathForTarget(
            { hubId: nextHubId, partId: nextPartId, patternSlug: nextPatternSlug, hash },
            getBaseUrl()
          );
          window.history.pushState(
            { hubId: nextHubId, partId: nextPartId, pattern: nextPatternSlug },
            '',
            nextUrl
          );
        } catch {}
      }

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
      } else if (scrollToTop && typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  useEffect(() => {
    const onPopState = () => {
      const next = resolveRouteFromLocation(
        window.location.pathname,
        window.location.search,
        getBaseUrl()
      );
      commitRouteTransition({
        isNotFound: next.isNotFound,
        hubId: next.hubId,
        partId: next.partId,
        patternSlug: next.patternSlug,
        pushHistory: false,
        scrollToTop: false,
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [commitRouteTransition]);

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

  const goHome = useCallback(
    (scrollToTop = true) => {
      commitRouteTransition({
        isNotFound: false,
        hubId: null,
        partId: null,
        patternSlug: null,
        scrollToTop,
      });
    },
    [commitRouteTransition]
  );

  const selectHub = useCallback(
    (hubId, scrollToTop = true) => {
      commitRouteTransition({
        isNotFound: false,
        hubId,
        partId: null,
        patternSlug: null,
        scrollToTop,
      });
    },
    [commitRouteTransition]
  );

  const selectPart = useCallback(
    (partId, scrollToTop = true) => {
      commitRouteTransition({
        isNotFound: false,
        hubId: null,
        partId,
        patternSlug: null,
        scrollToTop,
      });
    },
    [commitRouteTransition]
  );

  const selectPattern = useCallback(
    (slug, scrollToTop = true) => {
      if (!PATTERN_SLUG_SET.has(slug)) return;
      commitRouteTransition({
        isNotFound: false,
        hubId: null,
        partId: 'part-07',
        patternSlug: slug,
        scrollToTop,
      });
    },
    [commitRouteTransition]
  );

  const clearPattern = useCallback(
    (scrollToTop = true) => {
      commitRouteTransition({
        isNotFound: false,
        hubId: null,
        partId: 'part-07',
        patternSlug: null,
        scrollToTop,
      });
    },
    [commitRouteTransition]
  );

  const navigateToTarget = useCallback(
    (target) => {
      if (!target || (!target.partId && !target.hubId)) {
        goHome(true);
        return;
      }
      const { hubId = null, partId = null, patternSlug = null, hash = '' } = target;
      const nextHubId = hubId || null;
      const nextPartId = nextHubId ? null : partId || null;
      const validPattern =
        nextPartId === 'part-07' && patternSlug && PATTERN_SLUG_SET.has(patternSlug)
          ? patternSlug
          : null;
      commitRouteTransition({
        isNotFound: false,
        hubId: nextHubId,
        partId: nextPartId,
        patternSlug: validPattern,
        hash,
        scrollToTop: true,
      });
    },
    [commitRouteTransition, goHome]
  );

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
    () =>
      !isNotFound && !activeHubId && activePartId ? getCachedPart(activePartId) : null,
    [isNotFound, activeHubId, activePartId, resourceVersion]
  );

  const activePartIndex = useMemo(
    () =>
      !isNotFound && !activeHubId && activePartId
        ? PARTS_MANIFEST.findIndex((p) => p.id === activePartId)
        : -1,
    [isNotFound, activeHubId, activePartId]
  );

  const activePattern = useMemo(
    () => (activePatternSlug ? getCachedPattern(activePatternSlug) : null),
    [activePatternSlug, resourceVersion]
  );

  const overallProgress = useMemo(() => {
    const totalCount = OVERALL_PROGRESS_KEYS.length;
    const completedCount = OVERALL_PROGRESS_KEYS.filter((k) => Boolean(revisionChecks[k])).length;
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
      parts: PARTS_MANIFEST,
      isHome,
      isOopHub,
      isNotFound,
      isRouteLoading,
      resourceVersion,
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
      isRouteLoading,
      resourceVersion,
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
