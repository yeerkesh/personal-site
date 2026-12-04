# Bolt.new exchange 5: design pass (sent verbatim; Bolt ran out of tokens, nothing was applied)

Improve the visual design and fix one bug. Keep the file structure, all existing text and facts, and the three languages (kk, ru, en). Use only plain HTML, CSS and vanilla JS: no libraries, no CDNs, no external fonts, no new npm packages. Apply every change consistently in all three languages.

1. BUG: on /404.html the three links in .lang-options are invisible (light text on a light background). Fix it with a scoped rule (.error-page .lang-options a): dark text, white background, visible border, visible hover and focus. Do not change the root /index.html language picker.
2. Home page hero: large name and tagline on the left; on the right a large rounded figure with /assets/img/hiking.jpg (width 900, height 1200, alt text translated). On mobile stack the figure above the text. Below the hero add a strip of three facts, only these: "KBTU, Information Systems", "3rd year", "Almaty Marathon 2026, 42.2 km" (translate). Keep the four existing cards below.
3. Visual style: keep the pine-green and sand palette and add one warm accent colour (orange) for links, buttons, focus rings and hover borders. Stronger typographic hierarchy. Sticky header with subtle blur and shadow after scrolling. Animated underline on nav links. Cards lift slightly on hover with an accent border. Buttons get a small arrow micro-interaction.
4. Motion: elements fade and slide up when they enter the viewport (IntersectionObserver, small staggered delay). Disabled with prefers-reduced-motion; content stays visible if JavaScript fails.
5. Page layouts: Subjects as a responsive grid of cards with small inline SVG icons drawn by you (no icon libraries). Plans as a vertical timeline. Projects: decorative CSS-only browser-window frame around the project title.
6. Keep accessibility (WCAG 2.2 AA contrast, visible focus, skip link, alt text, keyboard menu) and 360-1920 px layout without horizontal scroll.
7. Do not add any new facts, claims, statistics, photos or text other than the translations required above.

(The full text sent to Bolt is also visible in the saved screenshot of that exchange.)
