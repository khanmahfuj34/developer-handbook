# developer-handbook

Bilingual (**বাংলা + English**) Developer Handbook covering Object-Oriented Programming (OOP), SOLID Principles, Design Patterns, and Software Architecture.

## What's Inside

- **`oop-documentary/`** — Interactive React + Vite web application (**Dev Knowledge Hub** homepage with scalable categories for OOP Core Concepts, Software Architecture, SOLID Principles, Design Patterns, plus planned tracks) featuring:
  - **Part 01:** Understanding OOP
  - **Part 02:** OOP in the Age of AI
  - **Part 03:** OOP Core Fundamentals
  - **Part 04:** The Four Pillars of OOP
  - **Part 05:** OOP Relationships & Advanced Concepts
  - **Part 06:** SOLID Principles
  - **Part 07:** Design Patterns (all 22 classic patterns across Creational, Structural, and Behavioral with custom SVG UML diagrams, flow visuals, Before/After comparisons, and JS/PHP/C examples)
  - **Part 08:** Advanced OOP & Software Architecture (Layered, MVC, Clean, Hexagonal, Monolith vs Microservices, DDD, 18 Interview Q&A, 4-Week Roadmap, Mini E-commerce Capstone, and Glossary)
  - **Part 09:** NestJS Complete Architecture, Folder Structure & Request Lifecycle (13 parts, 40 topics, 11 SVG diagrams, 20 Interview Q&A, 8-phase roadmap, E-Commerce Backend blueprint, and 10 official docs links)
  - Full-width justified bilingual reading layout, dark/light theme, live search, Table of Contents, reading progress bar, desktop sidebar toggle, and syntax-highlighted code workbench with Copy button.

## Run Locally

```bash
cd oop-documentary
npm install
npm run dev
```

Build for production:

```bash
cd oop-documentary
npm run build
```

## Deploy on Cloudflare Pages

The React + Vite app lives inside `oop-documentary/` rather than the repository root. Configure your GitHub-connected Cloudflare Pages project with these exact settings:

| Setting | Value |
| --- | --- |
| **Production branch** | `main` |
| **Root directory** | `oop-documentary` |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Environment variable** | `NODE_VERSION` = `20` (also pinned in `oop-documentary/.nvmrc`) |

### Prerendering, SEO & Routing

- `npm run build` runs Vite client build, SSR build (`src/entry-server.jsx`), and `scripts/prerender.mjs` to generate static HTML for all **32 public routes** (Homepage, Parts 01–09, and all 22 Design Pattern pages), plus `dist/404.html` (`noindex, follow`), `dist/sitemap.xml`, and `dist/robots.txt`.
- Legacy query URLs (such as `?part=part-09` and `?part=part-07&pattern=singleton`) remain supported and upgrade in-place to clean canonical paths via `history.replaceState`.
- `vite.config.js` outputs root-relative `/assets/...` paths for Cloudflare Pages and switches to `/developer-handbook/` automatically when `GITHUB_ACTIONS` is set.
- Run `npm run verify:seo` inside `oop-documentary/` after building to validate metadata, canonicals, JSON-LD, sitemap, robots.txt, assets, and HTTP responses.
- No runtime environment variables are required.

---

## Author

**Md Mahfuj Khan** (*Md Mahfuj Al Hossain Khan*)
- 🌐 Portfolio: [https://mdmahfujkhan.pages.dev](https://mdmahfujkhan.pages.dev)
- 🐙 GitHub: [@khanmahfuj34](https://github.com/khanmahfuj34)
- 💼 LinkedIn: [Md Mahfuj Al Hossain Khan](https://www.linkedin.com/in/md-mahfuj-al-hossain-khan-377835349)
