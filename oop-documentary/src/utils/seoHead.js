import { OG_IMAGE_URL, SITE_NAME } from '../data/seoRoutes.js';

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function resolveOgImageAlt(seo) {
  if (seo.ogImageAlt) return seo.ogImageAlt;
  const cleanTitle = String(seo.title || SITE_NAME)
    .replace(/\s*\|\s*Dev Hub$/, '')
    .trim();
  return cleanTitle ? `${cleanTitle} - ${SITE_NAME}` : SITE_NAME;
}

export function buildHeadMarkup(seo) {
  const title = escapeHtml(seo.title);
  const desc = escapeHtml(seo.description);
  const canonical = seo.canonical ? escapeHtml(seo.canonical) : null;
  const robots = escapeHtml(seo.robots || 'index, follow');
  const ogType = escapeHtml(seo.ogType || 'website');
  const siteName = escapeHtml(SITE_NAME);
  const ogImage = escapeHtml(OG_IMAGE_URL);
  const ogAlt = escapeHtml(resolveOgImageAlt(seo));

  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${desc}" />`,
    `<meta name="robots" content="${robots}" />`,
    ...(canonical ? [`<link rel="canonical" href="${canonical}" />`] : []),
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:site_name" content="${siteName}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${desc}" />`,
    ...(canonical ? [`<meta property="og:url" content="${canonical}" />`] : []),
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${ogAlt}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:locale:alternate" content="bn_BD" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${desc}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    `<meta name="twitter:image:alt" content="${ogAlt}" />`,
  ];

  if (Array.isArray(seo.jsonLd) && seo.jsonLd.length > 0) {
    const payload = seo.jsonLd.length === 1 ? seo.jsonLd[0] : seo.jsonLd;
    const safeJson = JSON.stringify(payload).replace(/</g, '\\u003c');
    tags.push(`<script id="seo-jsonld" type="application/ld+json">${safeJson}</script>`);
  }

  return tags.join('\n    ');
}

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(attrName, attrValue) {
  const el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (el) el.remove();
}

function upsertCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!href) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function applyClientSeo(seo) {
  if (typeof document === 'undefined' || !seo) return;

  const ogAlt = resolveOgImageAlt(seo);

  document.title = seo.title;
  upsertMeta('name', 'description', seo.description);
  upsertMeta('name', 'robots', seo.robots || 'index, follow');
  upsertCanonical(seo.canonical);

  upsertMeta('property', 'og:type', seo.ogType || 'website');
  upsertMeta('property', 'og:site_name', SITE_NAME);
  upsertMeta('property', 'og:title', seo.title);
  upsertMeta('property', 'og:description', seo.description);
  if (seo.canonical) {
    upsertMeta('property', 'og:url', seo.canonical);
  } else {
    removeMeta('property', 'og:url');
  }
  upsertMeta('property', 'og:image', OG_IMAGE_URL);
  upsertMeta('property', 'og:image:width', '1200');
  upsertMeta('property', 'og:image:height', '630');
  upsertMeta('property', 'og:image:alt', ogAlt);
  upsertMeta('property', 'og:locale', 'en_US');
  upsertMeta('property', 'og:locale:alternate', 'bn_BD');

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', seo.title);
  upsertMeta('name', 'twitter:description', seo.description);
  upsertMeta('name', 'twitter:image', OG_IMAGE_URL);
  upsertMeta('name', 'twitter:image:alt', ogAlt);

  const existingJsonLd = document.getElementById('seo-jsonld');
  if (Array.isArray(seo.jsonLd) && seo.jsonLd.length > 0) {
    const payload = seo.jsonLd.length === 1 ? seo.jsonLd[0] : seo.jsonLd;
    const jsonText = JSON.stringify(payload);
    if (existingJsonLd) {
      existingJsonLd.textContent = jsonText;
    } else {
      const script = document.createElement('script');
      script.id = 'seo-jsonld';
      script.type = 'application/ld+json';
      script.textContent = jsonText;
      document.head.appendChild(script);
    }
  } else if (existingJsonLd) {
    existingJsonLd.remove();
  }
}
