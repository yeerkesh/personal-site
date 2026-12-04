# AI log (source for 03_AI_Evidence.pdf)

Rule: keep exact prompts and COMPLETE responses (screenshots or export). Fill the dates from your own screenshots.

| # | Date | Tool / model | Phase | Prompt summary | Output used | Problems found | Changes made | Verification |
|---|---|---|---|---|---|---|---|---|
| 1 | TODO | Claude (claude.ai), model as shown in UI | Planning | Assignment slides to requirements, privacy, design, UML, first prompt | Requirements T1, risks T2, design T3, diagrams, prompt 01 | Marathon distance and project description misread at first; photos contained bystanders and a bib number | Corrected FR-05/FR-06, removed photos with people, chose public email | Finish-line photo, own knowledge, official results |
| 2 | TODO | Bolt.new | Implementation | docs/prompts/01_initial_prompt.md | First static trilingual site (21 pages + 404) | Leftover lockfile, external og:image tags, invented claims, Kazakh typos, portrait photos cropped | See exchange 3 | Opened files, grep for leftovers, browser |
| 3 | TODO | Bolt.new | Refactoring | docs/prompts/02_fix_prompt.md | Fixes applied | Bolt re-created an empty lockfile later | Removed it again in git history | Downloaded zip, grep, screenshots |
| 4 | TODO | Bolt.new | Implementation | docs/prompts/03_photos_prompt.md | Photos, Audi frame, marathon 42.2 km | Photos not in project; bib and bystanders still visible in uploaded files | Blurred bib, hid bystanders, re-uploaded | Screenshots on hosted site |
| 5 | TODO | Bolt.new | Design | docs/prompts/04_design_prompt.md | None (token limit reached) | Plan 0/7, nothing applied | Switched tool | Screenshot of Bolt |
| 6 | TODO | Claude | Implementation and debugging | Design pass and 404 bug (invisible link text) | Hero, reveal.js, grid, timeline, 404 fix | Reveal animation blocked hover lift (CSS specificity); fixed by removing reveal classes after entrance | Reviewed code myself | Playwright screenshots, no console errors, no horizontal scroll |
| 7 | TODO | Claude | Testing | T-01...T-18 test plan, traceability | docs/06_test_plan.md | | | |
| 8 | TODO | (agent) | Agentic review | Review code against requirements, security, accessibility, maintainability | | | | |

## Agentic review results (need: 3 accepted, 1 corrected, 1 rejected, with evidence)
TODO after review.
