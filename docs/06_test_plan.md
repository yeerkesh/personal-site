# T6. Test plan and traceability table

Site: https://yerkebulan.freedev.app  | Tester: Yerkebulan | Date: 2026-12-04
Add to T1: **AC-14** Given I open http://..., Then I am redirected to https and the padlock is shown. **AC-15** Given any Kazakh page, Then the letters ә ғ қ ң ө ұ ү һ і display correctly.
Change NFR-06 images to "up to 300 KB each".

| Test | Requirement / AC | What to do | Expected | Result (Pass/Fail) | Evidence / defect |
|---|---|---|---|---|---|
| T-01 | AC-01 | Open root URL in a private window, click "Қазақша" | Kazakh home page, menu in Kazakh, `lang="kk"` (View source) | | screenshot |
| T-02 | AC-02 | Open /ru/projects.html, click EN | /en/projects.html opens (same page, English) | | screenshot |
| T-03 | FR-09, NFR-02 | On /en/ click each of 7 menu items | Each page opens, current item highlighted, max 1-2 clicks | | |
| T-04 | AC-03 | Open Education (en, ru, kk) | KBTU, Information Systems, course 3, school visible | | |
| T-05 | AC-04, AC-06 | On every page press Ctrl+F: search `24B`, `GPA`, `grade`, `+7`, `Оценк` | No matches | | |
| T-06 | AC-05 | Open Subjects (3 languages) | 6 subjects with descriptions, no grades | | |
| T-07 | AC-07 | Projects: click "View on GitHub" | github.com/yeerkesh/dongelek-kz opens in a new tab | | |
| T-08 | AC-08 | DevTools (F12) > Elements: find external links | Each has `rel="noopener noreferrer"` | | |
| T-09 | AC-09 | F12 > device mode 360 px, open all pages | No horizontal scroll, burger menu opens and closes | | screenshot |
| T-10 | AC-10 | Press Tab through the menu | Focus outline is visible on every link/button | | |
| T-11 | AC-11 | Open Contact | GitHub and email shown, no phone, no address | | |
| T-12 | AC-12 | Read the privacy statement | Says no data collected, no trackers/cookies, only language saved | | |
| T-13 | AC-13 | Open /does-not-exist | 404 page with 3 languages and home links | | |
| T-14 | AC-14 | Type http://yerkebulan.freedev.app | Redirects to https, padlock shown | | |
| T-15 | AC-15 | Open /kk/ pages on the hosted site | Kazakh letters render, no "?" or squares | | |
| T-16 | NFR-03, NFR-06 | Chrome DevTools > Lighthouse (mobile) on /en/ | Performance >= 90, Accessibility >= 90 (record real numbers) | | |
| T-17 | Browser compatibility | Open the site in Chrome + a second browser (Edge/Firefox) + phone | Same layout and working language switch | | |
| T-18 | Manual user test | Ask one other person to find "marathon", "GitHub" and switch to English without help | They succeed; write down what confused them | | notes |

## Defects found
| ID | Test | Description | Fix | Retest |
|---|---|---|---|---|
| D-01 | | | | |
