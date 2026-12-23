import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { PARTS } from '../data/documentaryData.js';
import { PATTERN_BY_SLUG } from '../data/patterns/index.js';
import { UI_STRINGS } from '../data/uiStrings.js';

const AppContext = createContext(null);

const STORAGE_KEYS = {
  lang: 'oop_doc_lang',
  theme: 'oop_doc_theme',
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
  return PARTS[0].id;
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

  const selectPart = useCallback((partId, scrollToTop = true) => {
    setActivePartIdState(partId);
    setActivePatternSlugState(null);
    setMobileMenuOpen(false);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('part', partId);
      url.searchParams.delete('pattern');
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
      window.history.pushState({ partId: 'part-07', pattern: null }, '', url);
    } catch {}
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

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

  const activePart = useMemo(
    () => PARTS.find((p) => p.id === activePartId) || PARTS[0],
    [activePartId]
  );

  const activePartIndex = useMemo(
    () => PARTS.findIndex((p) => p.id === activePart.id),
    [activePart.id]
  );

  const activePattern = useMemo(
    () => (activePatternSlug ? PATTERN_BY_SLUG[activePatternSlug] || null : null),
    [activePatternSlug]
  );

  const t = UI_STRINGS[lang];

  const value = useMemo(
    () => ({
      lang,
      setLang,
      theme,
      toggleTheme,
      parts: PARTS,
      activePart,
      activePartId: activePart.id,
      activePartIndex,
      activePatternSlug,
      activePattern,
      selectPart,
      selectPattern,
      clearPattern,
      searchQuery,
      setSearchQuery,
      mobileMenuOpen,
      setMobileMenuOpen,
      revisionChecks,
      toggleRevisionCheck,
      resetPartRevision,
      discussionNotes,
      updateDiscussionNote,
      t,
    }),
    [
      lang,
      setLang,
      theme,
      toggleTheme,
      activePart,
      activePartIndex,
      activePatternSlug,
      activePattern,
      selectPart,
      selectPattern,
      clearPattern,
      searchQuery,
      mobileMenuOpen,
      revisionChecks,
      toggleRevisionCheck,
      resetPartRevision,
      discussionNotes,
      updateDiscussionNote,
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
