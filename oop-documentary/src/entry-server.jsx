import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { getSeoForState, resolveRouteFromLocation } from './data/seoRoutes.js';
import { getCachedPart } from './data/documentaryData.js';
import { buildHeadMarkup } from './utils/seoHead.js';
import { buildFaqPageJsonLd } from './utils/faqSchema.js';
import { preloadRouteResources } from './utils/routeLoader.js';

export async function renderRoute(routePath, baseUrl = '/') {
  const resolved = resolveRouteFromLocation(routePath, '', baseUrl);
  await preloadRouteResources(resolved);
  const seo = getSeoForState(resolved);
  const faqJsonLd = buildFaqPageJsonLd(
    getCachedPart(resolved.partId),
    resolved.subtopicSlug,
    resolved.lang
  );
  const appHtml = renderToString(
    <React.StrictMode>
      <App
        initialRoute={{
          isNotFound: resolved.isNotFound,
          lang: resolved.lang,
          hubId: resolved.hubId || null,
          partId: resolved.partId,
          patternSlug: resolved.patternSlug,
          subtopicSlug: resolved.subtopicSlug || null,
        }}
      />
    </React.StrictMode>
  );
  const headHtml = buildHeadMarkup(seo, faqJsonLd ? [faqJsonLd] : []);
  return { appHtml, headHtml, seo, lang: resolved.lang };
}
