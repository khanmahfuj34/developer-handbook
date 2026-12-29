import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { resolveRouteFromLocation } from './data/seoRoutes.js';
import { preloadRouteResources } from './utils/routeLoader.js';
import { initGA } from './utils/analytics.js';
import './styles/global.css';

async function bootstrap() {
  const container = document.getElementById('root');
  const initialResolved = resolveRouteFromLocation(
    window.location.pathname,
    window.location.search,
    import.meta.env?.BASE_URL || '/'
  );

  await preloadRouteResources(initialResolved);
  initGA();

  const tree = (
    <React.StrictMode>
      <App
        initialRoute={{
          isNotFound: initialResolved.isNotFound,
          lang: initialResolved.lang,
          hubId: initialResolved.hubId || null,
          partId: initialResolved.partId,
          patternSlug: initialResolved.patternSlug,
          subtopicSlug: initialResolved.subtopicSlug || null,
        }}
      />
    </React.StrictMode>
  );

  if (
    container.hasChildNodes() &&
    container.innerHTML.trim().length > 0 &&
    !container.innerHTML.includes('<!--APP_HTML-->')
  ) {
    hydrateRoot(container, tree);
  } else {
    createRoot(container).render(tree);
  }
}

bootstrap();
