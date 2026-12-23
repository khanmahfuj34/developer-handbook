import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { PARTS } from '../data/documentaryData.js';
import { PATTERN_BY_SLUG } from '../data/patterns/index.js';
import { UI_STRINGS } from '../data/uiStrings.js';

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
    const raw = localStorage.getItem(key);
    return raw ? raw : fallback;
  } catch {
    return fallback;
  }
}

function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function getInitialPartId() {
  try {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('part');
    if (requested && PARTS.some((p) => p.id === requested)) {
      return requested;
    }
  } catch {}
  return null;
}

function getInitialPatternSlug() {
  try {
    const params = new URLSearchParams(window.location.search);
    const part = params.get('part');
    const slug = params.get('pattern');
    if (part === 'part-07' && slug && PATTERN_BY_SLUG[slug]) {
      return slug;
    }
  } catch {}
  return null;
}

export function AppProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.lang, 'bn');
    return saved === 'en' ? 'en' : 'bn';
  });

  const [theme, setThemeState] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.theme, 'dark');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [activePartId, setActivePartIdState] = useState(getInitialPartId);
  const [activePatternSlug, setActivePatternSlugState] = useState(getInitialPatternSlug);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.sidebarCollapsed, '0');
    return saved === '1';
  });

  const [revisionChecks, setRevisionChecks] = useState(() =>
    readJsonStorage(STORAGE_KEYS.checks, {})
  );
  const [discussionNotes, setDiscussionNotes] = useState(() =>
    readJsonStorage(STORAGE_KEYS.notes, {})
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang);
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {}
  }, [lang]);

  useEffect(() => {
    const onPopState = () => {
      setActivePartIdState(getInitialPartId());
      setActivePatternSlugState(getInitialPatternSlug());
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
        localStorage.setItem(STORAGE_KEYS.sidebarCollapsed, next ? '1' : '0');
      } catch {}
      return next;
    });
  }, []);

  const goHome = useCallback((scrollToTop = true) => {
    setActivePartIdState(null);
    setActivePatternSlugState(null);
    setMobileMenuOpen(false);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('part');
      url.searchParams.delete('pattern');
      url.hash = '';
      window.history.pushState({ partId: null, pattern: null }, '', url);
    } catch {}
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const selectPart = useCallback((partId, scrollToTop = true) => {
    setActivePartIdState(partId);
    setActivePatternSlugState(null);
    setMobileMenuOpen(false);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('part', partId);
      url.searchParams.delete('pattern');
      url.hash = '';
      window.history.pushState({ partId, pattern: null }, '', url);
    } catch {}
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const selectPattern = useCallback((slug, scrollToTop = true) => {
    if (!PATTERN_BY_SLUG[slug]) return;
    setActivePartIdState('part-07');
    setActivePatternSlugState(slug);
    setMobileMenuOpen(false);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('part', 'part-07');
      url.searchParams.set('pattern', slug);
      url.hash = '';
      window.history.pushState({ partId: 'part-07', pattern: slug }, '', url);
    } catch {}
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const clearPattern = useCallback((scrollToTop = true) => {
    setActivePartIdState('part-07');
    setActivePatternSlugState(null);
    setMobileMenuOpen(false);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('part', 'part-07');
      url.searchParams.delete('pattern');
      url.hash = '';
      window.history.pushState({ partId: 'part-07', pattern: null }, '', url);
    } catch {}
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateToTarget = useCallback((target) => {
    if (!target || !target.partId) {
      goHome(true);
      return;
    }
    const { partId, patternSlug = null, hash = '' } = target;
    setActivePartIdState(partId);
    setActivePatternSlugState(patternSlug && PATTERN_BY_SLUG[patternSlug] ? patternSlug : null);
    setMobileMenuOpen(false);

    try {
      const url = new URL(window.location.href);
      url.searchParams.set('part', partId);
      if (patternSlug && PATTERN_BY_SLUG[patternSlug]) {
        url.searchParams.set('pattern', patternSlug);
      } else {
        url.searchParams.delete('pattern');
      }
      url.hash = hash ? `#${hash}` : '';
      window.history.pushState({ partId, pattern: patternSlug }, '', url);
    } catch {}

    if (hash) {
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
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [goHome]);

  const toggleRevisionCheck = useCallback((key) => {
    setRevisionChecks((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem(STORAGE_KEYS.checks, JSON.stringify(next));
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
        localStorage.setItem(STORAGE_KEYS.checks, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const updateDiscussionNote = useCallback((key, value) => {
    setDiscussionNotes((prev) => {
      const next = { ...prev, [key]: value };
      try {
        localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const isHome = activePartId === null;

  const activePart = useMemo(
    () => (activePartId ? PARTS.find((p) => p.id === activePartId) || PARTS[0] : null),
    [activePartId]
  );

  const activePartIndex = useMemo(
    () => (activePart ? PARTS.findIndex((p) => p.id === activePart.id) : -1),
    [activePart]
  );

  const activePattern = useMemo(
    () => (activePatternSlug ? PATTERN_BY_SLUG[activePatternSlug] || null : null),
    [activePatternSlug]
  );

  // Real checklist progress strictly from user's saved localStorage checks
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
      activePart,
      activePartId,
      activePartIndex,
      activePatternSlug,
      activePattern,
      goHome,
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
      activePart,
      activePartId,
      activePartIndex,
      activePatternSlug,
      activePattern,
      goHome,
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
