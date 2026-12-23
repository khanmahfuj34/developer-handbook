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
    assert.ok(title && title.length >= 25, `${route.path}: missing/short <title>`);
    assert.ok(!titles.has(title), `${route.path}: duplicate title "${title}"`);
    titles.add(title);

    const desc = unescapeAttr(extractTag(html, /<meta name="description" content="([^"]+)"/));
    assert.ok(desc && desc.length >= 80, `${route.path}: missing/short meta description`);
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
  const sitemap = await fs.readFile(path.join(DIST_DIR, 'sitemap.xml'), 'utf8');
  assert.ok(sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>'), 'Bad XML header');
  assert.ok(sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'), 'Bad urlset');

  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(locs.length, PUBLIC_SEO_ROUTES.length, 'Sitemap URL count mismatch');
  assert.equal(new Set(locs).size, locs.length, 'Duplicate URLs in sitemap');

  for (const loc of locs) {
    assert.ok(loc.startsWith(`${SITE_URL}/`), `Non-canonical origin in sitemap: ${loc}`);
    assert.ok(!loc.includes('?'), `Query parameter found in sitemap: ${loc}`);
    assert.ok(!loc.includes('404'), `404 URL found in sitemap: ${loc}`);
  }

  const robots = await fs.readFile(path.join(DIST_DIR, 'robots.txt'), 'utf8');
  assert.ok(robots.includes('User-agent: *'), 'robots.txt missing User-agent');
  assert.ok(robots.includes('Allow: /'), 'robots.txt missing Allow: /');
  assert.ok(
    robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`),
    'robots.txt missing canonical Sitemap line'
  );

  return { sitemapUrls: locs.length };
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
    { path: '/oop-foundation/', status: 200, contains: 'OOP Fundamentals' },
    { path: '/solid-principles/', status: 200, contains: 'SOLID Principles' },
    { path: '/design-patterns/', status: 200, contains: '22 Software Design Patterns' },
    { path: '/design-patterns/factory-method/', status: 200, contains: 'Factory Method Pattern' },
    { path: '/software-architecture/', status: 200, contains: 'Software Architecture' },
    { path: '/nestjs-architecture/', status: 200, contains: 'NestJS Architecture' },
    { path: '/sitemap.xml', status: 200, contains: '<urlset' },
    { path: '/robots.txt', status: 200, contains: 'Sitemap:' },
    { path: '/og-image.png', status: 200 },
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

async function main() {
  const htmlStats = await verifyHtmlFiles();
  const xmlStats = await verifySitemapAndRobots();
  const httpStats = await verifyStaticServerResponses();
  console.log('SEO verification PASSED:', { ...htmlStats, ...xmlStats, ...httpStats });
}

main().catch((err) => {
  console.error('SEO verification FAILED:', err);
  process.exit(1);
});
