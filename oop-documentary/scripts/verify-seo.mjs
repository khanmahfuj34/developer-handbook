import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { PUBLIC_SEO_ROUTES, SITE_URL } from '../src/data/seoRoutes.js';

const DIST_DIR = path.join(process.cwd(), 'dist');

function extractTag(html, regex) {
  const m = regex.exec(html);
  return m ? m[1] : null;
}

function unescapeAttr(val) {
  return String(val || '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function mimeFor(filePath) {
  if (filePath.endsWith('.html')) return 'text/html; charset=utf-8';
  if (filePath.endsWith('.js')) return 'application/javascript; charset=utf-8';
  if (filePath.endsWith('.css')) return 'text/css; charset=utf-8';
  if (filePath.endsWith('.svg')) return 'image/svg+xml';
  if (filePath.endsWith('.png')) return 'image/png';
  if (filePath.endsWith('.xml')) return 'application/xml; charset=utf-8';
  if (filePath.endsWith('.txt')) return 'text/plain; charset=utf-8';
  if (filePath.endsWith('.webmanifest')) return 'application/manifest+json';
  return 'application/octet-stream';
}

async function verifyHtmlFiles() {
  const titles = new Set();
  const descriptions = new Set();
  const canonicals = new Set();
  const ogAlts = new Set();
  const referencedAssets = new Set();
  let jsonLdCount = 0;

  for (const route of PUBLIC_SEO_ROUTES) {
    const filePath =
      route.path === '/'
        ? path.join(DIST_DIR, 'index.html')
        : path.join(DIST_DIR, route.path.replace(/^\/|\/$/g, ''), 'index.html');

    const html = await fs.readFile(filePath, 'utf8');
    assert.ok(!html.includes('<!--APP_HTML-->'), `${route.path}: unreplaced <!--APP_HTML-->`);
    assert.ok(!html.includes('<!--SEO_HEAD-->'), `${route.path}: unreplaced <!--SEO_HEAD-->`);

    const rootInner = extractTag(html, /<div id="root">([\s\S]*?)<\/div>\s*<\/body>/);
    assert.ok(rootInner && rootInner.length > 500, `${route.path}: prerendered body too small`);

    const h1Matches = html.match(/<h1\b[^>]*>/g) || [];
    assert.equal(h1Matches.length, 1, `${route.path}: expected 1 <h1>, found ${h1Matches.length}`);

    const title = unescapeAttr(extractTag(html, /<title>([^<]+)<\/title>/));
    assert.ok(title && title.length >= 25 && title.length <= 60, `${route.path}: title length ${title?.length} out of [25, 60]: "${title}"`);
    assert.ok(!titles.has(title), `${route.path}: duplicate title "${title}"`);
    titles.add(title);

    const desc = unescapeAttr(extractTag(html, /<meta name="description" content="([^"]+)"/));
    assert.ok(desc && desc.length >= 80 && desc.length <= 160, `${route.path}: description length ${desc?.length} out of [80, 160]`);
    if (route.path === '/') {
      assert.ok(desc.length >= 145 && desc.length <= 155, `/: homepage description length ${desc.length} out of [145, 155]`);
    }
    assert.ok(!descriptions.has(desc), `${route.path}: duplicate description on ${route.path}`);
    descriptions.add(desc);

    const canonical = extractTag(html, /<link rel="canonical" href="([^"]+)"/);
    assert.equal(canonical, route.canonical, `${route.path}: canonical mismatch`);
    assert.ok(!canonicals.has(canonical), `${route.path}: duplicate canonical ${canonical}`);
    canonicals.add(canonical);

    const robots = extractTag(html, /<meta name="robots" content="([^"]+)"/);
    assert.equal(robots, 'index, follow', `${route.path}: unexpected robots "${robots}"`);

    assert.ok(html.includes('property="og:title"'), `${route.path}: missing og:title`);
    assert.ok(html.includes('property="og:description"'), `${route.path}: missing og:description`);
    assert.ok(html.includes('property="og:url"'), `${route.path}: missing og:url`);
    assert.ok(html.includes('property="og:image"'), `${route.path}: missing og:image`);
    assert.ok(html.includes('property="og:locale" content="en_US"'), `${route.path}: og:locale must be en_US`);
    assert.ok(html.includes('property="og:locale:alternate" content="bn_BD"'), `${route.path}: og:locale:alternate must be bn_BD`);
    const ogAlt = unescapeAttr(extractTag(html, /<meta property="og:image:alt" content="([^"]+)"/));
    const twAlt = unescapeAttr(extractTag(html, /<meta name="twitter:image:alt" content="([^"]+)"/));
    assert.ok(ogAlt && ogAlt === twAlt, `${route.path}: missing or mismatched og/twitter image alt`);
    assert.ok(!ogAlts.has(ogAlt), `${route.path}: duplicate og:image:alt "${ogAlt}"`);
    ogAlts.add(ogAlt);
    assert.ok(html.includes('name="twitter:card"'), `${route.path}: missing twitter:card`);
    assert.ok(html.includes('name="twitter:title"'), `${route.path}: missing twitter:title`);
    assert.ok(html.includes('rel="manifest"'), `${route.path}: missing webmanifest link`);

    const jsonLdRaw = extractTag(
      html,
      /<script id="seo-jsonld" type="application\/ld\+json">([\s\S]*?)<\/script>/
    );
    assert.ok(jsonLdRaw, `${route.path}: missing JSON-LD`);
    const parsed = JSON.parse(jsonLdRaw);
    const items = Array.isArray(parsed) ? parsed : [parsed];
    items.forEach((node) => {
      assert.equal(node['@context'], 'https://schema.org', `${route.path}: bad JSON-LD context`);
      assert.ok(node['@type'], `${route.path}: missing JSON-LD @type`);
      if (node['@type'] === 'TechArticle') {
        assert.match(String(node.datePublished || ''), /^\d{4}-\d{2}-\d{2}$/, `${route.path}: bad/missing datePublished`);
        assert.match(String(node.dateModified || ''), /^\d{4}-\d{2}-\d{2}$/, `${route.path}: bad/missing dateModified`);
        assert.ok(node.publisher && node.publisher['@type'] && node.publisher.name, `${route.path}: missing publisher`);
      }
    });
    jsonLdCount += items.length;

    const assetRegex = /(?:src|href)="(\/(?:assets\/[^"]+|favicon\.svg|apple-touch-icon\.png|site\.webmanifest))"/g;
    let match;
    while ((match = assetRegex.exec(html)) !== null) {
      referencedAssets.add(match[1]);
    }
  }

  // Check 404.html
  const notFoundHtml = await fs.readFile(path.join(DIST_DIR, '404.html'), 'utf8');
  assert.ok(
    notFoundHtml.includes('content="noindex, follow"'),
    '404.html must include noindex, follow'
  );
  assert.ok(!notFoundHtml.includes('rel="canonical"'), '404.html must NOT include a canonical link');
  assert.ok(!notFoundHtml.includes('property="og:url"'), '404.html must NOT include og:url');
  assert.equal((notFoundHtml.match(/<h1\b[^>]*>/g) || []).length, 1, '404.html must have one <h1>');

  // Verify all referenced static assets + og-image exist in dist/
  referencedAssets.add('/og-image.png');
  for (const rel of referencedAssets) {
    const abs = path.join(DIST_DIR, rel.replace(/^\//, ''));
    const stat = await fs.stat(abs);
    assert.ok(stat.size > 0, `Asset ${rel} is empty`);
  }

  return { routes: PUBLIC_SEO_ROUTES.length, jsonLdNodes: jsonLdCount, assets: referencedAssets.size };
}

async function verifySitemapAndRobots() {
  assert.equal(PUBLIC_SEO_ROUTES.length, 34, `Expected 34 canonical routes, got ${PUBLIC_SEO_ROUTES.length}`);

  const sitemap = await fs.readFile(path.join(DIST_DIR, 'sitemap.xml'), 'utf8');
  assert.ok(sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>'), 'Bad XML header');
  assert.ok(sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'), 'Bad urlset');
  assert.ok(!sitemap.includes('<changefreq>'), 'Sitemap must omit ignored <changefreq>');
  assert.ok(!sitemap.includes('<priority>'), 'Sitemap must omit ignored <priority>');

  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const lastmods = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
  assert.equal(locs.length, PUBLIC_SEO_ROUTES.length, 'Sitemap URL count mismatch');
  assert.equal(lastmods.length, PUBLIC_SEO_ROUTES.length, 'Sitemap lastmod count mismatch');
  lastmods.forEach((lm) => assert.match(lm, /^\d{4}-\d{2}-\d{2}$/, `Invalid lastmod: ${lm}`));
  assert.equal(new Set(locs).size, locs.length, 'Duplicate URLs in sitemap');

  const forbidden = [
    '/oop-foundation/',
    '/oop-ai-era/',
    '/oop-core-fundamentals/',
    '/oop-four-pillars/',
    '/oop-relationships/',
    '/solid-principles/',
  ];

  for (const loc of locs) {
    assert.ok(loc.startsWith(`${SITE_URL}/`), `Non-canonical origin in sitemap: ${loc}`);
    assert.ok(!loc.includes('?'), `Query parameter found in sitemap: ${loc}`);
    assert.ok(!loc.includes('404'), `404 URL found in sitemap: ${loc}`);
    const pathname = new URL(loc).pathname;
    for (const bad of forbidden) {
      assert.notEqual(pathname, bad, `Forbidden/redirected URL found in sitemap: ${loc}`);
    }
  }

  const redirects = await fs.readFile(path.join(DIST_DIR, '_redirects'), 'utf8');
  assert.ok(!redirects.includes('/* /index.html'), '_redirects must not contain wildcard SPA loop rule');
  const expectedRedirects = [
    '/oop-foundation /oop/foundation/ 301',
    '/oop-foundation/ /oop/foundation/ 301',
    '/oop-ai-era /oop/ai-era/ 301',
    '/oop-ai-era/ /oop/ai-era/ 301',
    '/oop-core-fundamentals /oop/core-fundamentals/ 301',
    '/oop-core-fundamentals/ /oop/core-fundamentals/ 301',
    '/oop-four-pillars /oop/four-pillars/ 301',
    '/oop-four-pillars/ /oop/four-pillars/ 301',
    '/oop-relationships /oop/relationships/ 301',
    '/oop-relationships/ /oop/relationships/ 301',
    '/solid-principles /oop/solid-principles/ 301',
    '/solid-principles/ /oop/solid-principles/ 301',
  ];
  for (const rule of expectedRedirects) {
    assert.ok(redirects.includes(rule), `Missing 301 redirect rule: ${rule}`);
  }

  const headersFile = await fs.readFile(path.join(DIST_DIR, '_headers'), 'utf8');
  assert.ok(headersFile.includes('application/xml; charset=utf-8'), '_headers missing sitemap UTF-8 Content-Type');
  assert.ok(headersFile.includes('text/plain; charset=utf-8'), '_headers missing robots.txt UTF-8 Content-Type');

  const robots = await fs.readFile(path.join(DIST_DIR, 'robots.txt'), 'utf8');
  assert.ok(robots.includes('User-agent: *'), 'robots.txt missing User-agent');
  assert.ok(robots.includes('Allow: /'), 'robots.txt missing Allow: /');
  assert.ok(
    robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`),
    'robots.txt missing canonical Sitemap line'
  );

  return { sitemapUrls: locs.length, redirectRules: expectedRedirects.length };
}

async function verifyStaticServerResponses() {
  const server = http.createServer(async (req, res) => {
    const cleanUrl = (req.url || '/').split('?')[0];
    let targetPath = path.join(DIST_DIR, decodeURIComponent(cleanUrl));
    try {
      const stat = await fs.stat(targetPath);
      if (stat.isDirectory()) {
        targetPath = path.join(targetPath, 'index.html');
      }
      const data = await fs.readFile(targetPath);
      res.writeHead(200, { 'Content-Type': mimeFor(targetPath) });
      res.end(data);
    } catch {
      const fallback = await fs.readFile(path.join(DIST_DIR, '404.html'));
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(fallback);
    }
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  const tests = [
    { path: '/', status: 200, contains: 'Dev Knowledge Hub' },
    { path: '/oop/', status: 200, contains: 'OOP &amp; SOLID Principles' },
    { path: '/oop/foundation/', status: 200, contains: 'OOP Fundamentals' },
    { path: '/oop/ai-era/', status: 200, contains: 'OOP' },
    { path: '/oop/core-fundamentals/', status: 200, contains: 'OOP Core Fundamentals' },
    { path: '/oop/four-pillars/', status: 200, contains: 'Four Pillars' },
    { path: '/oop/relationships/', status: 200, contains: 'OOP Relationships' },
    { path: '/oop/solid-principles/', status: 200, contains: 'SOLID Principles' },
    { path: '/design-patterns/', status: 200, contains: 'Design Patterns: 22 Classic Patterns' },
    { path: '/design-patterns/factory-method/', status: 200, contains: 'Factory Method Pattern' },
    { path: '/software-architecture/', status: 200, contains: 'Software Architecture' },
    { path: '/nestjs-architecture/', status: 200, contains: 'NestJS Architecture' },
    { path: '/sitemap.xml', status: 200, contains: '<urlset' },
    { path: '/robots.txt', status: 200, contains: 'Sitemap:' },
    { path: '/og-image.png', status: 200 },
    { path: '/icon-192.png', status: 200 },
    { path: '/icon-512.png', status: 200 },
    { path: '/laravel-architecture/', status: 200, contains: 'Laravel 13 Complete Architecture' },
    { path: '/non-existent-route-check/', status: 404, contains: 'noindex, follow' },
  ];

  try {
    for (const tc of tests) {
      const resp = await fetch(`${base}${tc.path}`);
      assert.equal(resp.status, tc.status, `HTTP ${tc.path}: expected ${tc.status}, got ${resp.status}`);
      if (tc.contains) {
        const text = await resp.text();
        assert.ok(text.includes(tc.contains), `HTTP ${tc.path}: missing "${tc.contains}"`);
      }
    }
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }

  return { testedEndpoints: tests.length };
}

async function verifyPerformanceAndPwa() {
  const indexHtml = await fs.readFile(path.join(DIST_DIR, 'index.html'), 'utf8');

  // Assert zero eager modulepreload links to data-* chunks on /
  const preloadMatches = [...indexHtml.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="([^"]+)"/g)].map(
    (m) => m[1]
  );
  const eagerDataPreloads = preloadMatches.filter((href) => href.includes('/assets/data-'));
  assert.equal(
    eagerDataPreloads.length,
    0,
    `dist/index.html must not eagerly modulepreload data chunks, found: ${eagerDataPreloads.join(', ')}`
  );

  // Assert non-blocking Google Fonts & no static Hind Siliguri stylesheet outside <script>
  assert.ok(
    indexHtml.includes('media="print"') && indexHtml.includes("onload=\"this.media='all'\""),
    'dist/index.html must load Google Fonts non-blocking with media="print" onload'
  );
  const htmlWithoutScripts = indexHtml.replace(/<script[\s\S]*?<\/script>/g, '');
  assert.ok(
    !htmlWithoutScripts.includes('Hind+Siliguri'),
    'dist/index.html must not statically load Hind Siliguri outside the conditional script'
  );

  // Verify PWA icons exist, have valid PNG magic + exact IHDR dimensions, and are registered in manifest
  const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const expectedIcons = [
    { file: 'icon-192.png', size: 192 },
    { file: 'icon-512.png', size: 512 },
  ];
  for (const ic of expectedIcons) {
    const buf = await fs.readFile(path.join(DIST_DIR, ic.file));
    assert.ok(buf.subarray(0, 8).equals(pngMagic), `${ic.file}: invalid PNG magic bytes`);
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    assert.equal(width, ic.size, `${ic.file}: expected width ${ic.size}, got ${width}`);
    assert.equal(height, ic.size, `${ic.file}: expected height ${ic.size}, got ${height}`);
  }

  const manifest = JSON.parse(await fs.readFile(path.join(DIST_DIR, 'site.webmanifest'), 'utf8'));
  const iconSrcs = (manifest.icons || []).map((i) => i.src);
  assert.ok(iconSrcs.includes('/icon-192.png'), 'site.webmanifest missing /icon-192.png');
  assert.ok(iconSrcs.includes('/icon-512.png'), 'site.webmanifest missing /icon-512.png');

  return {
    homeModulePreloads: preloadMatches.length,
    eagerDataPreloads: eagerDataPreloads.length,
    pwaIcons: expectedIcons.length,
  };
}

async function main() {
  const htmlStats = await verifyHtmlFiles();
  const xmlStats = await verifySitemapAndRobots();
  const pwaStats = await verifyPerformanceAndPwa();
  const httpStats = await verifyStaticServerResponses();
  console.log('SEO verification PASSED:', { ...htmlStats, ...xmlStats, ...pwaStats, ...httpStats });
}

main().catch((err) => {
  console.error('SEO verification FAILED:', err);
  process.exit(1);
});
