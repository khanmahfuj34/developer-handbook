const GA_SCRIPT_ID = 'ga4-gtag-script';
const GA_ID_PATTERN = /^G-[A-Z0-9]+$/i;
const PLACEHOLDER_ID = 'G-XXXXXXXXXX';

let initializedMeasurementId = null;
let lastTrackedPath = null;

export function resolveMeasurementId(explicitId) {
  const raw = explicitId ?? import.meta.env?.VITE_GA_MEASUREMENT_ID ?? '';
  const id = String(raw).trim();
  if (!id || id.toUpperCase() === PLACEHOLDER_ID || !GA_ID_PATTERN.test(id)) {
    return null;
  }
  return id;
}

export function normalizeTrackPath(path) {
  const raw = String(path || '/').split('#')[0].trim();
  if (!raw) return '/';
  return raw.startsWith('/') ? raw : `/${raw}`;
}

export function initGA(explicitId) {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  const id = resolveMeasurementId(explicitId);
  if (!id) {
    return false;
  }

  const existingScript = document.getElementById(GA_SCRIPT_ID);
  if (
    initializedMeasurementId === id ||
    window.__DEV_HUB_GA_INITIALIZED__ === id ||
    (existingScript && existingScript.getAttribute('data-measurement-id') === id)
  ) {
    initializedMeasurementId = id;
    window.__DEV_HUB_GA_INITIALIZED__ = id;
    return true;
  }

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }

  if (!existingScript) {
    const script = document.createElement('script');
    script.id = GA_SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    script.setAttribute('data-measurement-id', id);
    document.head.appendChild(script);
  }

  window.gtag('js', new Date());
  window.gtag('config', id, { send_page_view: false });

  initializedMeasurementId = id;
  window.__DEV_HUB_GA_INITIALIZED__ = id;
  return true;
}

export function trackPageView({ path, title, location } = {}) {
  if (
    typeof window === 'undefined' ||
    typeof document === 'undefined' ||
    !initializedMeasurementId ||
    typeof window.gtag !== 'function'
  ) {
    return false;
  }

  const pagePath = normalizeTrackPath(
    path ?? `${window.location.pathname}${window.location.search}`
  );
  if (pagePath === lastTrackedPath) {
    return false;
  }

  lastTrackedPath = pagePath;
  window.gtag('event', 'page_view', {
    send_to: initializedMeasurementId,
    page_path: pagePath,
    page_title: title || document.title,
    page_location: location || window.location.href,
  });

  return true;
}

export function __resetAnalyticsStateForTests() {
  initializedMeasurementId = null;
  lastTrackedPath = null;
}
