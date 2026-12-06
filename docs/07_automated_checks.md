# Automated checks (supporting T6), 2026-12-06

Run locally on the final version with a Python script (static checks) and headless Chrome via the DevTools protocol (rendering checks).

| Check | Scope | Result |
|---|---|---|
| `<html lang>` matches the folder (kk/ru/en) | 23 pages | Pass |
| `<meta charset="UTF-8">` and a non-empty `<title>` | 23 pages | Pass |
| Every `<img>` has `alt` and the file exists | 23 pages | Pass |
| Internal links point to existing files | 281 links | Pass |
| Every `target="_blank"` link has `rel="noopener noreferrer"` | 23 pages | Pass |
| No forbidden data (student ID, personal email, phone, IIN, GPA) | 23 pages | Pass |
| No horizontal scroll at 360 px | home, interests, projects, plans, subjects, education, contact, 404, root | Pass |
| No JavaScript exceptions in the console | same pages | Pass |

These checks do not replace the manual tests on the hosted site (T-01 to T-18 in 06_test_plan.md).
