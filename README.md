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

### SPA Routing & Assets

- Cloudflare Pages automatically enables SPA fallback (serving `/index.html` with `200 OK` for unmatched routes) when no top-level `404.html` exists in `dist/`. No `_redirects` file is needed (adding `/* /index.html 200` on Cloudflare Pages triggers an infinite-loop warning).
- `vite.config.js` outputs root-relative `/assets/...` paths for Cloudflare Pages and switches to `/developer-handbook/` automatically when `GITHUB_ACTIONS` is set.
- No runtime environment variables are required.
