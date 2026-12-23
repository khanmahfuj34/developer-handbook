import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');
const SSR_ENTRY = path.join(SSR_DIR, 'entry-server.js');
const BASE_URL = process.env.GITHUB_ACTIONS ? '/developer-handbook/' : '/';
const TODAY = new Date().toISOString().slice(0, 10);

function replaceSeoHead(template, headHtml) {
  return template.replace(
    /<!--SEO_HEAD-->[\s\S]*?<!--\/SEO_HEAD-->/,
    headHtml
  );
}

function injectAppHtml(template, appHtml) {
  return template.replace('<!--APP_HTML-->', appHtml);
}

function buildSitemapXml(routes) {
  const urls = routes
    .map(
      (route) => `  <url>
    <loc>${route.canonical}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function buildRobotsTxt(siteUrl) {
  return `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
}

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const template = await fs.readFile(templatePath, 'utf8');

  if (!template.includes('<!--SEO_HEAD-->') || !template.includes('<!--APP_HTML-->')) {
    throw new Error('dist/index.html is missing required <!--SEO_HEAD--> or <!--APP_HTML--> markers.');
  }

  const ssrModule = await import(pathToFileURL(SSR_ENTRY).href);
  const { renderRoute } = ssrModule;
  const { PUBLIC_SEO_ROUTES, SITE_URL } = await import(
    pathToFileURL(path.join(ROOT_DIR, 'src', 'data', 'seoRoutes.js')).href
  );

  let renderedCount = 0;
  for (const route of PUBLIC_SEO_ROUTES) {
    const { appHtml, headHtml } = renderRoute(route.path, BASE_URL);
    if (!appHtml || appHtml.length < 200) {
      throw new Error(`Prerendered HTML unexpectedly short for ${route.path} (${appHtml?.length || 0} chars)`);
    }

    const html = injectAppHtml(replaceSeoHead(template, headHtml), appHtml);
    const outPath =
      route.path === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.path.replace(/^\/|\/$/g, ''), 'index.html');

    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, html, 'utf8');
    renderedCount += 1;
  }

  // Prerender true 404.html (noindex, follow)
  const notFound = renderRoute('/404.html', BASE_URL);
  const notFoundHtml = injectAppHtml(
    replaceSeoHead(template, notFound.headHtml),
    notFound.appHtml
  );
  await fs.writeFile(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');

  // Generate sitemap.xml & robots.txt
  await fs.writeFile(
    path.join(DIST_DIR, 'sitemap.xml'),
    buildSitemapXml(PUBLIC_SEO_ROUTES),
    'utf8'
  );
  await fs.writeFile(
    path.join(DIST_DIR, 'robots.txt'),
    buildRobotsTxt(SITE_URL),
    'utf8'
  );

  // Clean up temporary SSR bundle
  await fs.rm(SSR_DIR, { recursive: true, force: true });

  console.log(
    `Prerendered ${renderedCount} public routes + 404.html + sitemap.xml + robots.txt (base=${BASE_URL})`
  );
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
