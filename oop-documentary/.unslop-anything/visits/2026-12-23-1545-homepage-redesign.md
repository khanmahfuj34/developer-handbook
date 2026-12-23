# Visit: Homepage Redesign (`dev-knowledge-hub`)

Date: 2026-12-23 15:45
Scope: `src/App.jsx`, `src/components/Header.jsx`, `src/components/home/*`, `src/data/hubCategories.js`, `src/data/uiStrings.js`, `src/styles/global.css`

## Verdict
Full-width educational landing page delivered with zero left sidebar on `/` and zero static unslop findings across 44 files. Tutorial routes (`?part=part-01`..`part-08`, `?part=part-07&pattern=<slug>`), Sidebar, Table of Contents, and DOCX content remain untouched.

## What Changed
- Removed `<Sidebar />` from `/` (`App.jsx`) and switched `.app-shell.home-layout` to a full-width centered container (`max-width: 1240px`).
- Upgraded `Header.jsx` on `/` to a top navigation bar: Logo, Home, Learning Paths, Topics dropdown (accessible `role="menu"`, Escape & click-outside close), About, `Ctrl+K` search trigger, bilingual toggle (`বাংলা | English`), theme toggle, and mobile navigation panel.
- Added modular homepage components:
  - `src/components/home/HeroVisual.jsx`: Theme-adaptive 4-layer architecture progression SVG + interactive JS/PHP/C `BankAccount` snippet preview (single container, hairline divider).
  - `src/components/home/CategoryCard.jsx`: 4-column Core Learning Tracks cards (OOP Core Concepts, SOLID Principles, Design Patterns, Software Architecture).
  - `src/components/home/FeaturedTutorialCard.jsx`: Curated tutorial cards with custom geometric SVG emblems, tags, and reading time.
  - `src/components/home/HomePage.jsx`: Split Hero, grounded Stats Bar (`4`, `34`, `22`, `18`), global search + live checklist progress band, Core Learning Tracks, semantic `<ol>` Recommended Roadmap (Steps 1–4), Featured Tutorials + Upcoming Topics split, and About strip.
- Preserved `.sidebar-home-btn` styles in `global.css` so tutorial pages retain their Sidebar Home button styling.

## Detector & Wiring Results
- `npm run build`: Passed (`exit 0`, 1619 modules, `dist/assets/index-Cpg2N3Wg.css` 57.00 kB, `dist/assets/index-DEIu2tVW.js` 771.56 kB).
- `detect.js src index.html`: **0 findings across 44 files** (`exit 0`).
- `record.js --check`: `15/15 links, 5/5 fields, 80/80 handlers, 37/40 ids, 42/42 files`.

## Ask First (Intentional ID Renames)
- Renamed 3 homepage section anchor IDs from the old dashboard layout (`hub-path`, `hub-categories`, `hub-upcoming`) to semantic landing-page anchors (`learning-tracks`, `learning-journey`, `featured-tutorials`, `about-hub`). Zero tutorial links, fields, or handlers were removed.

## Not Checked
- Live browser screenshot verification (desktop/mobile/dark/light/200% zoom) and keyboard tab-order walkthrough were not run in this turn due to the earlier Chrome remote debugging timeout (`context deadline exceeded`).
- Performance profiling was not run.
