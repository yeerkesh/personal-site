# T6. Test plan and traceability table

Site: https://yerkebulan.freedev.app  | Tester: Yerkebulan (manual), Әлішер (T-18), Claude (checks on the live site in a browser) | Date: 2026-12-06, final version
Add to T1: **AC-14** Given I open http://..., Then I am redirected to https and the padlock is shown. **AC-15** Given any Kazakh page, Then the letters ә ғ қ ң ө ұ ү һ і display correctly.
Change NFR-06 images to "up to 300 KB each".

| Test | Requirement / AC | What to do | Expected | Result (Pass/Fail) | Evidence / defect |
|---|---|---|---|---|---|
| T-01 | AC-01 | Open root URL in a private window, click "Қазақша" | Kazakh home page, menu in Kazakh, `lang="kk"` (View source) | Pass | Desktop screenshot of /kk/: Kazakh menu; `lang="kk"` confirmed in page source |
| T-02 | AC-02 | Open /ru/projects.html, click EN | /en/projects.html opens (same page, English) | Pass | From /ru/projects.html the EN link opened /en/projects.html; `lang="en"`, choice saved |
| T-03 | FR-09, NFR-02 | On /en/ click each of 7 menu items | Each page opens, current item highlighted, max 1-2 clicks | Pass | 7 menu items, current page highlighted; 281 internal links checked, none broken (07_automated_checks.md) |
| T-04 | AC-03 | Open Education (en, ru, kk) | KBTU, Information Systems, course 3, school visible | Pass | KBTU, Information Systems, 3rd year, Gymnasium No. 17 present |
| T-05 | AC-04, AC-06 | On every page press Ctrl+F: search `24B`, `GPA`, `grade`, `+7`, `Оценк` | No matches | Pass | Search over all pages for student ID, personal email, phone, GPA: no matches |
| T-06 | AC-05 | Open Subjects (3 languages) | 6 subjects with descriptions, no grades | Pass | 6 subject cards, no grades |
| T-07 | AC-07 | Projects: click "View on GitHub" | github.com/yeerkesh/dongelek-kz opens in a new tab | Pass | Opens github.com/yeerkesh/dongelek-kz in a new tab |
| T-08 | AC-08 | DevTools (F12) > Elements: find external links | Each has `rel="noopener noreferrer"` | Pass | Every target="_blank" link has rel="noopener noreferrer" |
| T-09 | AC-09 | F12 > device mode 360 px, open all pages | No horizontal scroll, burger menu opens and closes | Pass | No horizontal scroll at 360 px (automated); iPhone screenshots: burger menu opens and closes |
| T-10 | AC-10 | Press Tab through the menu | Focus outline is visible on every link/button | Pass | Tab moves focus to the menu button; visible 2.4 px orange outline |
| T-11 | AC-11 | Open Contact | GitHub and email shown, no phone, no address | Pass | GitHub and email only, no phone or address |
| T-12 | AC-12 | Read the privacy statement | Says no data collected, no trackers/cookies, only language saved | Pass | Statement says no data collected, no trackers or cookies, only language saved |
| T-13 | AC-13 | Open /does-not-exist | 404 page with 3 languages and home links | Pass | /does-not-exist returns HTTP 404 with the three-language page. Earlier run failed (defect D-01), fixed and retested |
| T-14 | AC-14 | Type http://yerkebulan.freedev.app | Redirects to https, padlock shown | Pass | http://yerkebulan.freedev.app/ru/projects.html redirected to https |
| T-15 | AC-15 | Open /kk/ pages on the hosted site | Kazakh letters render, no "?" or squares | Pass | ә ғ қ ң ө ұ ү һ і render on hosted /kk/ pages (desktop and iPhone screenshots) |
| T-16 | NFR-03, NFR-06 | Chrome DevTools > Lighthouse (mobile) on /en/ | Performance >= 90, Accessibility >= 90 (record real numbers) | Pass | Lighthouse mobile /en/: Performance 97, Accessibility 100, Best Practices 96, SEO 100. Note: InfinityFree adds a redirect to `?i=1` |
| T-17 | Browser compatibility | Open the site in Chrome + a second browser (Edge/Firefox) + phone | Same layout and working language switch | Pass | Desktop Chrome (kk, ru, en) and iPhone (kk, ru, en, open menu): same content, language switch works |
| T-18 | Manual user test | Ask one other person to find "marathon", "GitHub" and switch to English without help | They succeed; write down what confused them | Pass | Әлішер found the marathon, GitHub and switched to English without help. Only remark: block order on mobile differs from desktop (expected responsive layout, no change) |

## Defects found
| ID | Test | Description | Fix | Retest |
|---|---|---|---|---|
| D-01 | T-13 | Links on the 404 page invisible (white text on light background, style from the root language page) | Scoped rule `.error-page .lang-options a` with dark text (design pass, exchange 6) | T-13 Pass on 2026-12-06 |
| D-02 | Review R-04 | Rendering check reported lazy gallery photos as broken | Not a defect: files exist, photos load when the gallery is scrolled | Closed |
