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

function resolveLocales(seo) {
  if (seo.lang === 'bn') {
    return { primary: 'bn_BD', alternate: 'en_US' };
  }
  return { primary: 'en_US', alternate: 'bn_BD' };
}

function mergeJsonLd(baseJsonLd, extraJsonLd) {
  const base = Array.isArray(baseJsonLd) ? baseJsonLd : baseJsonLd ? [baseJsonLd] : [];
  const extra = Array.isArray(extraJsonLd) ? extraJsonLd : extraJsonLd ? [extraJsonLd] : [];
  return [...base, ...extra].filter(Boolean);
}

export function buildHeadMarkup(seo, extraJsonLd = []) {
  const title = escapeHtml(seo.title);
  const desc = escapeHtml(seo.description);
  const canonical = seo.canonical ? escapeHtml(seo.canonical) : null;
  const robots = escapeHtml(seo.robots || 'index, follow');
  const ogType = escapeHtml(seo.ogType || 'website');
  const siteName = escapeHtml(SITE_NAME);
  const ogImage = escapeHtml(OG_IMAGE_URL);
  const ogAlt = escapeHtml(resolveOgImageAlt(seo));
  const { primary, alternate } = resolveLocales(seo);

  const hreflangTags = seo.alternates
    ? [
        `<link rel="alternate" hreflang="en" href="${escapeHtml(seo.alternates.en)}" />`,
        `<link rel="alternate" hreflang="bn" href="${escapeHtml(seo.alternates.bn)}" />`,
        `<link rel="alternate" hreflang="x-default" href="${escapeHtml(seo.alternates.xDefault)}" />`,
      ]
    : [];

  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${desc}" />`,
    `<meta name="robots" content="${robots}" />`,
    ...(canonical ? [`<link rel="canonical" href="${canonical}" />`] : []),
    ...hreflangTags,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:site_name" content="${siteName}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${desc}" />`,
    ...(canonical ? [`<meta property="og:url" content="${canonical}" />`] : []),
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${ogAlt}" />`,
    `<meta property="og:locale" content="${primary}" />`,
    `<meta property="og:locale:alternate" content="${alternate}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${desc}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    `<meta name="twitter:image:alt" content="${ogAlt}" />`,
  ];

  const jsonLdItems = mergeJsonLd(seo.jsonLd, extraJsonLd);
  if (jsonLdItems.length > 0) {
    const payload = jsonLdItems.length === 1 ? jsonLdItems[0] : jsonLdItems;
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

function syncHreflangLinks(alternates) {
  const existing = document.head.querySelectorAll('link[rel="alternate"][hreflang]');
  existing.forEach((el) => el.remove());
  if (!alternates) return;
  const pairs = [
    ['en', alternates.en],
    ['bn', alternates.bn],
    ['x-default', alternates.xDefault],
  ];
  for (const [hreflang, href] of pairs) {
    if (!href) continue;
    const link = document.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', hreflang);
    link.setAttribute('href', href);
    document.head.appendChild(link);
  }
}

export function applyClientSeo(seo, extraJsonLd = []) {
  if (typeof document === 'undefined' || !seo) return;

  const ogAlt = resolveOgImageAlt(seo);
  const { primary, alternate } = resolveLocales(seo);

  document.title = seo.title;
  upsertMeta('name', 'description', seo.description);
  upsertMeta('name', 'robots', seo.robots || 'index, follow');
  upsertCanonical(seo.canonical);
  syncHreflangLinks(seo.alternates);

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
  upsertMeta('property', 'og:locale', primary);
  upsertMeta('property', 'og:locale:alternate', alternate);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', seo.title);
  upsertMeta('name', 'twitter:description', seo.description);
  upsertMeta('name', 'twitter:image', OG_IMAGE_URL);
  upsertMeta('name', 'twitter:image:alt', ogAlt);

  const jsonLdItems = mergeJsonLd(seo.jsonLd, extraJsonLd);
  const existingJsonLd = document.getElementById('seo-jsonld');
  if (jsonLdItems.length > 0) {
    const payload = jsonLdItems.length === 1 ? jsonLdItems[0] : jsonLdItems;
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
