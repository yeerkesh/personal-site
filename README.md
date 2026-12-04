# Yerkebulan — personal website

Static, multi-page, trilingual (Kazakh, Russian, English) personal website
for Yerkebulan, an Information Systems student. Plain HTML, CSS and vanilla
JavaScript only — no frameworks, no backend, no build step. Hosted on a
static host.

## Structure

- `/index.html` — language gate: redirects to the saved language from
  `localStorage`, otherwise shows three large links (KK / RU / EN).
- `/404.html` — page-not-found message in all three languages.
- `/kk/`, `/ru/`, `/en/` — one site per language, each with the same seven
  pages: `index.html`, `education.html`, `subjects.html`, `interests.html`,
  `projects.html`, `plans.html`, `contact.html`.
- `assets/css/style.css` — the single stylesheet.
- `assets/js/lang.js` — language storage (in `try`/`catch`) and root redirect.
- `assets/js/nav.js` — accessible mobile menu toggle.
- `assets/js/contact.js` — builds the email `mailto:` link in the browser
  (the address is never in plain HTML).
- `assets/img/` — images. Until the real files exist, pages show a neutral
  CSS placeholder styled around the `<img>`.

## Running locally

Any static file server pointed at this folder works, for example:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. (A server is needed so the `/kk/`, `/ru/`,
`/en/` paths resolve; opening files via `file://` will not.)

## Conventions

- One `h1` per page, semantic `header`/`nav`/`main`/`footer`, unique `title`.
- The current page gets `aria-current="page"` in the menu; the current
  language gets `aria-current="true"` in the language switcher.
- External links use `target="_blank" rel="noopener noreferrer"`.
- All content is limited to the facts provided; missing items are marked
  with a visible `TODO`.
- No analytics, cookies, trackers, external fonts or CDNs.

## Acceptance criteria

- Works from 360 px to 1920 px with no horizontal scroll.
- Menu collapses to a burger button (real `<button>`, `aria-expanded`,
  keyboard operable) on mobile.
- Visible focus, WCAG 2.2 AA contrast, alt text on every image,
  skip-to-content link, `prefers-reduced-motion` respected.
- The contact email does not appear in plain HTML and is built by JS, with a
  `<noscript>` fallback note.

## Privacy rules
No grades, student ID, phone, home address or documents are published. No analytics, cookies or trackers. The contact email is a public address built in the browser by `assets/js/contact.js`.

## Licenses and credits
- Code: written for this project (generated with Bolt.new and Claude, reviewed and edited by the author).
- Icons: small inline SVGs drawn in the style of Feather Icons (MIT).
- Fonts: system font stack, nothing external.
- Photos: marathon photo purchased from the Almaty Marathon organizers (credit shown on the page); the hiking and Motorfest photos were taken by other people and are published with their permission.

## History note
The commit history was assembled on 2026-12-04 from saved snapshots of each real stage of work (first Bolt.new output, review fixes, photo changes, design pass). The commit dates therefore show the assembly date, not the original working dates. The AI log in `docs/ai_log.md` has the real sequence.
