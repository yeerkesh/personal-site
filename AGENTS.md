# AGENTS.md — scope and conventions for this project

## Scope

Static personal website for Yerkebulan. Plain HTML, CSS and vanilla
JavaScript only. No frameworks, no build step, no backend, no npm
dependencies. Everything deploys as-is to a static host.

## Commands

- Serve locally: `python3 -m http.server 8000` from the project root
  (any static server works).
- No build, test or lint tooling exists; validate by serving the site and
  checking pages in a browser.

## Layout

- Root: `index.html` (language gate/redirect), `404.html`.
- Per-language sites: `/kk/`, `/ru/`, `/en/` — each contains exactly seven
  pages with identical structure: `index`, `education`, `subjects`,
  `interests`, `projects`, `plans`, `contact`.
- Shared code: `assets/css/style.css`, `assets/js/lang.js`,
  `assets/js/nav.js`, `assets/js/contact.js`, `assets/img/`.

## Conventions

- `<html lang="kk|ru|en">` must match the folder; UTF-8; unique meaningful
  `<title>` per page; one `h1` per page.
- Same menu on every page: Home, Education, Subjects, Interests, Projects,
  Plans, Contact; current page marked with `aria-current="page"`.
- Language switcher (KK | RU | EN) links to the same page in another
  language folder; `lang.js` stores the choice in `localStorage` inside
  try/catch.
- Mobile-first responsive design, 360–1920 px, no horizontal scroll; burger
  menu is a real button with `aria-expanded`.
- Accessibility: skip link, visible focus, WCAG 2.2 AA contrast, alt text on
  every image, respect `prefers-reduced-motion`.
- Images referenced with `width`/`height` attributes; neutral CSS placeholder
  until real files exist under `assets/img/`.
- No analytics, cookies, trackers, external fonts or CDNs. External links
  carry `target="_blank" rel="noopener noreferrer"`.
- Contact email must not appear in plain HTML; built by JS, with `<noscript>`
  fallback.
- Do not invent facts, grades, awards or skills. Missing content gets a
  visible `TODO`.
- Keep all three languages content-identical: any content change is applied
  to all 21 pages.
