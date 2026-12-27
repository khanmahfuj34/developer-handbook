import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { getSeoForState, resolveRouteFromLocation } from './data/seoRoutes.js';
import { buildHeadMarkup } from './utils/seoHead.js';
import { preloadRouteResources } from './utils/routeLoader.js';

export async function renderRoute(routePath, baseUrl = '/') {
  const resolved = resolveRouteFromLocation(routePath, '', baseUrl);
  await preloadRouteResources(resolved);
  const seo = getSeoForState(resolved);
  const appHtml = renderToString(
    <React.StrictMode>
      <App
        initialRoute={{
          isNotFound: resolved.isNotFound,
          hubId: resolved.hubId || null,
          partId: resolved.partId,
          patternSlug: resolved.patternSlug,
        }}
      />
    </React.StrictMode>
  );
  const headHtml = buildHeadMarkup(seo);
  return { appHtml, headHtml, seo };
}
