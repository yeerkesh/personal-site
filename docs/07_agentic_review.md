# T7. Agentic code review

Reviewer: Claude (claude.ai project thread, Claude Opus 5.5), 2026-12-06.
Context given to the agent: requirements (docs/01_report_draft.md: FR, NFR, AC), repository map (AGENTS.md), constraints (static hosting on InfinityFree, no build step, no external resources, privacy rules) and all files in `index.html`, `404.html`, `kk/ ru/ en/`, `assets/`, `.htaccess`.
Prompt (summary): "Review this repository against the requirements, security, accessibility and maintainability. For each finding give file, problem, evidence and a concrete fix."

Every finding below was checked by me (Yerkebulan) before deciding. "How to verify" says how.

| ID | Area | Finding (file) | Evidence | Decision | What was done | How to verify |
|---|---|---|---|---|---|---|
| R-01 | Security | No security headers: the server sends no Content-Security-Policy, X-Content-Type-Options, Referrer-Policy or X-Frame-Options (`.htaccess`) | Response headers in DevTools > Network show none of them | **Accepted** | Added the headers inside `<IfModule mod_headers.c>` so the site still works if the module is missing. CSP allows only own files (`'self'`) and `data:` images, which matches NFR-05 (no external resources) | DevTools > Network > any page > Response Headers; Console shows no CSP errors |
| R-02 | Accessibility | Home page heading order: the four section cards used `<h2>` under the `<h2>` "Site sections", so screen-reader outline was flat (`*/index.html`) | Heading list (h1 > h2 Route > h3 stages, then h2 Site sections > h2 cards) | **Accepted** | Card titles changed to `<h3>` in kk, ru, en; style kept the same | View source or the HeadingsMap extension |
| R-03 | Maintainability | Unused CSS rules `.todo-note` and `.photo-stack` left from the first Bolt.new version (`assets/css/style.css`) | `grep` finds them only in the stylesheet, in no HTML file | **Accepted** | Rules removed | `grep -r "todo-note\|photo-stack" .` returns nothing |
| R-04 | Testing | The agent's rendering check (headless Chrome) reported 3 photos in the home galleries as "broken" (`bap-rest.jpg`, `karniz-rest.jpg`, `sledding-friends.jpg`) | Static check shows the files exist and every `src` is valid; the images sit in horizontally scrolled galleries with `loading="lazy"`, so they were simply not loaded yet | **Corrected** | Finding corrected from "broken images" to "lazy images off-screen, not a defect". No code change; the check result is recorded with this note | Open the home page, scroll a gallery sideways: all photos load. `ls assets/img` lists the files |
| R-05 | Maintainability | Suggested in the earlier review session (5 Dec): generate the 21 language pages from one template / one HTML page plus JSON translations loaded by JavaScript | Would cut duplicated markup | **Rejected** | Not done. It contradicts design decision D-01: separate files give the correct `lang` and `<title>` per page, work without JavaScript and are easier to test for accessibility. The site is small enough that triple editing is manageable | D-01 in the report; pages work with JavaScript disabled |
| R-06 | Performance | The home hero photo (largest element on the first screen) had no loading priority hint | Lighthouse "Largest Contentful Paint element" is the hero image | **Accepted** | Added `fetchpriority="high"` to the hero image; all photos below the fold keep `loading="lazy"` | View source of `*/index.html` |

Summary: 4 accepted, 1 corrected, 1 rejected.
