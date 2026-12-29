import { getCachedPart, loadPartData } from '../data/documentaryData.js';

const VIEW_CACHE = new Map();
const IN_FLIGHT_VIEWS = new Map();
let DOC_CHROME_CACHE = null;
let IN_FLIGHT_CHROME = null;

export function getRouteViewKey(route = {}) {
  const {
    isNotFound = false,
    hubId = null,
    partId = null,
    patternSlug = null,
    subtopicSlug = null,
  } = route;
  if (isNotFound) return 'not-found';
  if (!hubId && !partId) return 'home';
  if (hubId === 'oop') return 'hub-oop';
  if (partId && subtopicSlug) {
    if (partId === 'part-09') return 'subtopic-nestjs';
    if (partId === 'part-08') return 'subtopic-architecture';
    if (partId === 'part-10') return 'subtopic-laravel';
  }
  if (partId === 'part-07') {
    return patternSlug ? 'pattern-detail' : 'patterns-catalog';
  }
  if (partId === 'part-08') return 'architecture';
  if (partId === 'part-09') return 'nestjs';
  if (partId === 'part-10') return 'laravel';
  return 'oop-part';
}

export function needsDocChrome(route = {}) {
  const key = getRouteViewKey(route);
  return key !== 'home' && key !== 'not-found';
}

export function getCachedView(key) {
  return VIEW_CACHE.get(key) || null;
}

export function getCachedDocChrome() {
  return DOC_CHROME_CACHE;
}

export function isRouteReady(route = {}) {
  const viewKey = getRouteViewKey(route);
  if (!VIEW_CACHE.has(viewKey)) return false;
  if (needsDocChrome(route) && !DOC_CHROME_CACHE) return false;
  if (route?.partId && !getCachedPart(route.partId)) return false;
  return true;
}

function loadViewComponent(viewKey) {
  if (VIEW_CACHE.has(viewKey)) {
    return Promise.resolve(VIEW_CACHE.get(viewKey));
  }
  if (IN_FLIGHT_VIEWS.has(viewKey)) {
    return IN_FLIGHT_VIEWS.get(viewKey);
  }

  let loader;
  switch (viewKey) {
    case 'home':
      loader = () => import('../home/HomePage.jsx').then((m) => m.HomePage);
      break;
    case 'not-found':
      loader = () => import('../components/NotFoundView.jsx').then((m) => m.NotFoundView);
      break;
    case 'hub-oop':
      loader = () =>
        import('../topics/oop-solid/components/OopHubView.jsx').then((m) => m.OopHubView);
      break;
    case 'oop-part':
      loader = () =>
        import('../topics/oop-solid/components/OopPartView.jsx').then((m) => m.OopPartView);
      break;
    case 'patterns-catalog':
      loader = () =>
        import('../topics/design-patterns/components/DesignPatternsCatalog.jsx').then(
          (m) => m.DesignPatternsCatalog
        );
      break;
    case 'pattern-detail':
      loader = () =>
        import('../topics/design-patterns/components/PatternDetailView.jsx').then(
          (m) => m.PatternDetailView
        );
      break;
    case 'architecture':
      loader = () =>
        import('../topics/software-architecture/components/ArchitectureView.jsx').then(
          (m) => m.ArchitectureView
        );
      break;
    case 'subtopic-architecture':
      loader = () =>
        import('../topics/software-architecture/components/ArchitectureSubtopicView.jsx').then(
          (m) => m.ArchitectureSubtopicView
        );
      break;
    case 'nestjs':
      loader = () =>
        import('../topics/nestjs-architecture/components/StructuredGuideView.jsx').then(
          (m) => m.StructuredGuideView
        );
      break;
    case 'subtopic-nestjs':
      loader = () =>
        import('../topics/nestjs-architecture/components/NestJsSubtopicView.jsx').then(
          (m) => m.NestJsSubtopicView
        );
      break;
    case 'laravel':
      loader = () =>
        import('../topics/laravel-architecture/components/LaravelArchitectureView.jsx').then(
          (m) => m.LaravelArchitectureView
        );
      break;
    case 'subtopic-laravel':
      loader = () =>
        import('../topics/laravel-architecture/components/LaravelSubtopicView.jsx').then(
          (m) => m.LaravelSubtopicView
        );
      break;
    default:
      loader = () => import('../home/HomePage.jsx').then((m) => m.HomePage);
      break;
  }

  const promise = Promise.resolve()
    .then(loader)
    .then((comp) => {
      VIEW_CACHE.set(viewKey, comp);
      return comp;
    })
    .finally(() => {
      IN_FLIGHT_VIEWS.delete(viewKey);
    });

  IN_FLIGHT_VIEWS.set(viewKey, promise);
  return promise;
}

function loadDocChrome() {
  if (DOC_CHROME_CACHE) {
    return Promise.resolve(DOC_CHROME_CACHE);
  }
  if (IN_FLIGHT_CHROME) {
    return IN_FLIGHT_CHROME;
  }

  IN_FLIGHT_CHROME = import('../components/DocChrome.js')
    .then((mod) => {
      DOC_CHROME_CACHE = mod;
      return mod;
    })
    .finally(() => {
      IN_FLIGHT_CHROME = null;
    });

  return IN_FLIGHT_CHROME;
}

export async function preloadRouteResources(route = {}) {
  const viewKey = getRouteViewKey(route);
  const tasks = [loadViewComponent(viewKey)];
  if (needsDocChrome(route)) {
    tasks.push(loadDocChrome());
  }
  if (route?.partId) {
    tasks.push(loadPartData(route.partId));
  }
  await Promise.all(tasks);
}
