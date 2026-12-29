import React, { createContext, useContext, useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { PARTS_MANIFEST, OVERALL_PROGRESS_KEYS } from '../data/partsManifest.js';
import { PATTERN_SLUG_SET } from '../topics/design-patterns/data/patternSeoMeta.js';
import { getCachedPart, getCachedPattern } from '../data/documentaryData.js';
import { isRouteReady, preloadRouteResources } from '../utils/routeLoader.js';
import { UI_STRINGS } from '../data/uiStrings.js';
import {
  SUBTOPIC_ID_TO_PATH,
  getRoutePathForTarget,
  getSeoForState,
  resolveRouteFromLocation,
} from '../data/seoRoutes.js';
import { applyClientSeo } from '../utils/seoHead.js';
import { buildFaqPageJsonLd } from '../utils/faqSchema.js';
import { initGA, trackPageView } from '../utils/analytics.js';

const AppContext = createContext(null);

const STORAGE_KEYS = {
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
      lang: initialRoute.lang === 'bn' ? 'bn' : 'en',
      hubId: initialRoute.hubId || null,
      partId: initialRoute.partId || null,
      patternSlug: initialRoute.patternSlug || null,
      subtopicSlug: initialRoute.subtopicSlug || null,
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
    lang: 'en',
    hubId: null,
    partId: null,
    patternSlug: null,
    subtopicSlug: null,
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

  // URL is the single source of truth for lang so SSR & client hydration match 100%
  const [lang, setLangState] = useState(initialResolved.lang);
  const [theme, setThemeState] = useState('light');
  const [activeHubId, setActiveHubIdState] = useState(initialResolved.hubId);
  const [activePartId, setActivePartIdState] = useState(initialResolved.partId);
  const [activePatternSlug, setActivePatternSlugState] = useState(initialResolved.patternSlug);
  const [activeSubtopicSlug, setActiveSubtopicSlugState] = useState(initialResolved.subtopicSlug);
  const [isNotFound, setIsNotFound] = useState(initialResolved.isNotFound);
  const [resourceVersion, setResourceVersion] = useState(0);
  const [isRouteLoading, setIsRouteLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [revisionChecks, setRevisionChecks] = useState({});
  const [discussionNotes, setDiscussionNotes] = useState({});

  useEffect(() => {
    const savedTheme = readStorage(STORAGE_KEYS.theme, 'light');
    if (savedTheme === 'light' || savedTheme === 'dark') setThemeState(savedTheme);

    const savedCollapsed = readStorage(STORAGE_KEYS.sidebarCollapsed, '0');
    setSidebarCollapsed(savedCollapsed === '1');

    setRevisionChecks(readJsonStorage(STORAGE_KEYS.checks, {}));
    setDiscussionNotes(readJsonStorage(STORAGE_KEYS.notes, {}));

    // Upgrade legacy query URLs (?part=part-09) and flat OOP/SOLID URLs to clean canonical paths
    if (typeof window !== 'undefined') {
      const liveResolved = resolveRouteFromLocation(
        window.location.pathname,
        window.location.search,
        getBaseUrl()
      );
      if (liveResolved.needsCanonicalReplace) {
        const nextUrl = getRoutePathForTarget(
          {
            lang: liveResolved.lang,
            hubId: liveResolved.hubId,
            partId: liveResolved.partId,
            patternSlug: liveResolved.patternSlug,
            subtopicSlug: liveResolved.subtopicSlug,
            hash: window.location.hash,
          },
          getBaseUrl()
        );
        try {
          window.history.replaceState(
            {
              lang: liveResolved.lang,
              hubId: liveResolved.hubId,
              partId: liveResolved.partId,
              pattern: liveResolved.patternSlug,
              subtopic: liveResolved.subtopicSlug,
            },
            '',
            nextUrl
          );
        } catch {}
      }
    }

    hasHydratedRef.current = true;
  }, []);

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
  }, [lang]);

  useEffect(() => {
    const currentRoute = {
      isNotFound,
      lang,
      hubId: activeHubId,
      partId: activePartId,
      patternSlug: activePatternSlug,
      subtopicSlug: activeSubtopicSlug,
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
  }, [isNotFound, lang, activeHubId, activePartId, activePatternSlug, activeSubtopicSlug]);

  const activePart = useMemo(
    () =>
      !isNotFound && !activeHubId && activePartId ? getCachedPart(activePartId) : null,
    [isNotFound, activeHubId, activePartId, resourceVersion]
  );

  useEffect(() => {
    const seo = getSeoForState({
      isNotFound,
      lang,
      hubId: activeHubId,
      partId: activePartId,
      patternSlug: activePatternSlug,
      subtopicSlug: activeSubtopicSlug,
    });
    const faqJsonLd = buildFaqPageJsonLd(activePart, activeSubtopicSlug, lang);
    applyClientSeo(seo, faqJsonLd ? [faqJsonLd] : []);

    initGA();
    const trackedPath = isNotFound
      ? `${window.location.pathname}${window.location.search}`
      : getRoutePathForTarget(
          {
            lang,
            hubId: activeHubId,
            partId: activePartId,
            patternSlug: activePatternSlug,
            subtopicSlug: activeSubtopicSlug,
          },
          getBaseUrl()
        );
    trackPageView({
      path: trackedPath,
      title: seo.title,
      location: window.location.href,
    });
  }, [isNotFound, lang, activeHubId, activePartId, activePatternSlug, activeSubtopicSlug, activePart]);

  const commitRouteTransition = useCallback(
    async ({
      isNotFound: nextNotFound = false,
      lang: nextLang,
      hubId: nextHubId = null,
      partId: nextPartId = null,
      patternSlug: nextPatternSlug = null,
      subtopicSlug: nextSubtopicSlug = null,
      hash = '',
      pushHistory = true,
      scrollToTop = true,
    }) => {
      const resolvedLang = nextLang === 'bn' ? 'bn' : nextLang === 'en' ? 'en' : lang;
      const nextRoute = {
        isNotFound: nextNotFound,
        lang: resolvedLang,
        hubId: nextHubId,
        partId: nextPartId,
        patternSlug: nextPatternSlug,
        subtopicSlug: nextSubtopicSlug,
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

      setLangState(resolvedLang);
      setIsNotFound(nextNotFound);
      setActiveHubIdState(nextHubId);
      setActivePartIdState(nextPartId);
      setActivePatternSlugState(nextPatternSlug);
      setActiveSubtopicSlugState(nextSubtopicSlug);

      if (pushHistory) {
        try {
          const nextUrl = getRoutePathForTarget(
            {
              lang: resolvedLang,
              hubId: nextHubId,
              partId: nextPartId,
              patternSlug: nextPatternSlug,
              subtopicSlug: nextSubtopicSlug,
              hash,
            },
            getBaseUrl()
          );
          window.history.pushState(
            {
              lang: resolvedLang,
              hubId: nextHubId,
              partId: nextPartId,
              pattern: nextPatternSlug,
              subtopic: nextSubtopicSlug,
            },
            '',
            nextUrl
          );
        } catch {}
      }

      if (hash && typeof window !== 'undefined') {
        requestAnimationFrame(() => {
          setTimeout(() => {
            const el = document.getElementById(String(hash).replace(/^#/, ''));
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
    [lang]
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
        lang: next.lang,
        hubId: next.hubId,
        partId: next.partId,
        patternSlug: next.patternSlug,
        subtopicSlug: next.subtopicSlug,
        pushHistory: false,
        scrollToTop: false,
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [commitRouteTransition]);

  const setLang = useCallback(
    (nextLang) => {
      const targetLang = nextLang === 'bn' ? 'bn' : 'en';
      if (targetLang === lang) return;
      if (isNotFound) {
        setLangState(targetLang);
        return;
      }
      commitRouteTransition({
        isNotFound: false,
        lang: targetLang,
        hubId: activeHubId,
        partId: activePartId,
        patternSlug: activePatternSlug,
        subtopicSlug: activeSubtopicSlug,
        hash: typeof window !== 'undefined' ? window.location.hash : '',
        pushHistory: true,
        scrollToTop: false,
      });
    },
    [
      lang,
      isNotFound,
      activeHubId,
      activePartId,
      activePatternSlug,
      activeSubtopicSlug,
      commitRouteTransition,
    ]
  );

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
    (scrollToTop = true, explicitLang) => {
      commitRouteTransition({
        isNotFound: false,
        lang: explicitLang ?? lang,
        hubId: null,
        partId: null,
        patternSlug: null,
        subtopicSlug: null,
        scrollToTop,
      });
    },
    [commitRouteTransition, lang]
  );

  const selectHub = useCallback(
    (hubId, scrollToTop = true) => {
      commitRouteTransition({
        isNotFound: false,
        lang,
        hubId,
        partId: null,
        patternSlug: null,
        subtopicSlug: null,
        scrollToTop,
      });
    },
    [commitRouteTransition, lang]
  );

  const selectPart = useCallback(
    (partId, scrollToTop = true) => {
      commitRouteTransition({
        isNotFound: false,
        lang,
        hubId: null,
        partId,
        patternSlug: null,
        subtopicSlug: null,
        scrollToTop,
      });
    },
    [commitRouteTransition, lang]
  );

  const selectSubtopic = useCallback(
    (partId, subtopicSlug, scrollToTop = true) => {
      if (!partId || !subtopicSlug || !SUBTOPIC_ID_TO_PATH[`${partId}:${subtopicSlug}`]) return;
      commitRouteTransition({
        isNotFound: false,
        lang,
        hubId: null,
        partId,
        patternSlug: null,
        subtopicSlug,
        scrollToTop,
      });
    },
    [commitRouteTransition, lang]
  );

  const selectPattern = useCallback(
    (slug, scrollToTop = true) => {
      if (!PATTERN_SLUG_SET.has(slug)) return;
      commitRouteTransition({
        isNotFound: false,
        lang,
        hubId: null,
        partId: 'part-07',
        patternSlug: slug,
        subtopicSlug: null,
        scrollToTop,
      });
    },
    [commitRouteTransition, lang]
  );

  const clearPattern = useCallback(
    (scrollToTop = true) => {
      commitRouteTransition({
        isNotFound: false,
        lang,
        hubId: null,
        partId: 'part-07',
        patternSlug: null,
        subtopicSlug: null,
        scrollToTop,
      });
    },
    [commitRouteTransition, lang]
  );

  const navigateToTarget = useCallback(
    (target) => {
      const targetLang = target?.lang === 'bn' ? 'bn' : target?.lang === 'en' ? 'en' : lang;
      if (!target || (!target.partId && !target.hubId)) {
        goHome(true, targetLang);
        return;
      }
      const {
        hubId = null,
        partId = null,
        patternSlug = null,
        subtopicSlug = null,
        hash = '',
      } = target;
      const nextHubId = hubId || null;
      const nextPartId = nextHubId ? null : partId || null;
      const validSubtopic =
        nextPartId && subtopicSlug && SUBTOPIC_ID_TO_PATH[`${nextPartId}:${subtopicSlug}`]
          ? subtopicSlug
          : null;
      const validPattern =
        !validSubtopic &&
        nextPartId === 'part-07' &&
        patternSlug &&
        PATTERN_SLUG_SET.has(patternSlug)
          ? patternSlug
          : null;
      commitRouteTransition({
        isNotFound: false,
        lang: targetLang,
        hubId: nextHubId,
        partId: nextPartId,
        patternSlug: validPattern,
        subtopicSlug: validSubtopic,
        hash,
        scrollToTop: true,
      });
    },
    [commitRouteTransition, goHome, lang]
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
      activeSubtopicSlug,
      goHome,
      selectHub,
      selectPart,
      selectSubtopic,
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
      activeSubtopicSlug,
      goHome,
      selectHub,
      selectPart,
      selectSubtopic,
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
