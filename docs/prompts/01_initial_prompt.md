# Initial prompt (save verbatim; paste this exact text into the platform)

Build a static, multi-page, trilingual personal website for a university student. Output must be plain HTML, CSS and vanilla JavaScript only: no React, no Node build, no frameworks, no backend. It will be hosted on a static host.

## Structure (create exactly this)
- /index.html : language redirect (reads localStorage "lang", else shows 3 big links to /kk/, /ru/, /en/)
- /404.html : short message in Kazakh, Russian and English with links to each home page
- /kk/, /ru/, /en/ : each contains index.html, education.html, subjects.html, interests.html, projects.html, plans.html, contact.html (same structure in all three)
- /assets/css/style.css (one stylesheet), /assets/js/lang.js, /assets/js/nav.js, /assets/img/

## Requirements
- <html lang="kk|ru|en">, UTF-8, unique meaningful <title> per page, semantic header/nav/main/footer, one h1 per page.
- Same menu on every page: Home, Education, Subjects, Interests, Projects, Plans, Contact. Highlight the current page. Language switcher (KK | RU | EN) in the header on every page; each is a normal link to the SAME page in the other language folder. lang.js stores the chosen language in localStorage inside try/catch.
- Mobile-first, works from 360 px to 1920 px with no horizontal scroll; menu collapses into an accessible burger button on mobile (aria-expanded, keyboard operable).
- Accessibility: visible focus, WCAG 2.2 AA contrast, alt text on every image, skip-to-content link.
- Original design, not a template look: calm outdoor/sport mood, own color palette via CSS variables, system font stack. Subtle animations only (fade-in on load, hover states), respect prefers-reduced-motion.
- Images: use <img> with these paths and width/height attributes; until real files exist show a neutral CSS placeholder: /assets/img/marathon-finish.jpg, /assets/img/motorfest-audi-r8.jpg, /assets/img/motorfest-mercedes.jpg
- No analytics, cookies, trackers, external fonts or CDNs. External links use target="_blank" rel="noopener noreferrer".
- Contact email must NOT appear in plain HTML: build "yerkebulan.dev" + "@" + "gmail.com" in JS into a mailto link; add a <noscript> note.
- Do NOT invent any facts, grades, awards or skills. Use only the content below. Where something is missing write a visible TODO.

## Content (English; translate faithfully into Kazakh and Russian, natural wording, same meaning)
- Name: Yerkebulan. Tagline: "Information Systems student who likes running, hiking and cars."
- Education: Kazakh-British Technical University (KBTU), Information Systems, 3rd year. Previous school: Gymnasium No. 17 named after I. I. Trubitsyn.
- Subjects (course topics, no grades): Web Development; Databases; Object-Oriented Programming and Design; Algorithms and Data Structures; Cyber Security Fundamentals; IT Infrastructure and Computer Networks. One neutral sentence each describing what the subject covers in general.
- Interests: running, hiking, cars, active lifestyle.
- Achievements: took part in the Almaty Marathon on 27 September 2026 (TODO: add distance after checking the official results). Photo credit: "Photo: Almaty Marathon organizers".
- Cars: two photos from Motorfest (an Audi R8 and the author in a Mercedes AMG), photos taken by a friend.
- Projects: dongelek-kz, a small study web project: a car buy-and-sell classifieds site in the style of kolesa.kz. Link: https://github.com/yeerkesh/dongelek-kz . Profile: https://github.com/yeerkesh/
- Plans: apply to a master's program in Europe; work in backend / full-stack development; personal goals: triathlon, later Ironman and mountaineering.
- Contact: GitHub + email (built in JS). Privacy statement: the site collects no visitor data, uses no trackers or cookies; only the chosen language is saved in the browser; the email is a public contact address.

Also output a short README.md and AGENTS.md (scope, commands, conventions, acceptance criteria). Keep code clean: no unused code, no placeholder lorem ipsum.
