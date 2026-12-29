import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');
const SSR_ENTRY = path.join(SSR_DIR, 'entry-server.js');
const BASE_URL = process.env.GITHUB_ACTIONS ? '/developer-handbook/' : '/';
const TODAY = new Date().toISOString().slice(0, 10);

const BN_FONT_MARKUP = `<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap" />
    <link id="font-hind-siliguri" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap" media="print" onload="this.media='all'" />
    <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap" /></noscript>`;

function replaceSeoHead(template, headHtml) {
  return template.replace(/<!--SEO_HEAD-->[\s\S]*?<!--\/SEO_HEAD-->/, headHtml);
}

function injectLangAndFont(html, lang) {
  const isBn = lang === 'bn';
  let out = html.replace('<html lang="en"', `<html lang="${isBn ? 'bn' : 'en'}"`);
  out = out.replace('<!--BN_FONT-->', isBn ? BN_FONT_MARKUP : '');
  return out;
}

function injectAppHtml(template, appHtml) {
  return template.replace('<!--APP_HTML-->', appHtml);
}

function buildSitemapXml(routes) {
  const urls = routes
    .map((route) => {
      const altLinks = route.alternates
        ? `
    <xhtml:link rel="alternate" hreflang="en" href="${route.alternates.en}" />
    <xhtml:link rel="alternate" hreflang="bn" href="${route.alternates.bn}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${route.alternates.xDefault}" />`
        : '';
      return `  <url>
    <loc>${route.canonical}</loc>
    <lastmod>${route.lastmod || TODAY}</lastmod>${altLinks}
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/css" href="/sitemap.css"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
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
    const { appHtml, headHtml, lang } = await renderRoute(route.path, BASE_URL);
    if (!appHtml || appHtml.length < 200) {
      throw new Error(
        `Prerendered HTML unexpectedly short for ${route.path} (${appHtml?.length || 0} chars)`
      );
    }

    const html = injectAppHtml(injectLangAndFont(replaceSeoHead(template, headHtml), lang), appHtml);
    const outPath =
      route.path === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.path.replace(/^\/|\/$/g, ''), 'index.html');

    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, html, 'utf8');
    renderedCount += 1;
  }

  // Prerender true 404.html (noindex, follow, no canonical, no hreflang)
  const notFound = await renderRoute('/404.html', BASE_URL);
  const notFoundHtml = injectAppHtml(
    injectLangAndFont(replaceSeoHead(template, notFound.headHtml), 'en'),
    notFound.appHtml
  );
  await fs.writeFile(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');

  // Generate multilingual sitemap.xml & robots.txt
  await fs.writeFile(
    path.join(DIST_DIR, 'sitemap.xml'),
    buildSitemapXml(PUBLIC_SEO_ROUTES),
    'utf8'
  );
  await fs.writeFile(path.join(DIST_DIR, 'robots.txt'), buildRobotsTxt(SITE_URL), 'utf8');

  // Clean up temporary SSR bundle
  await fs.rm(SSR_DIR, { recursive: true, force: true });

  console.log(
    `Prerendered ${renderedCount} bilingual routes (EN + BN) + 404.html + multilingual sitemap.xml + robots.txt (site=${SITE_URL}, base=${BASE_URL})`
  );
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
