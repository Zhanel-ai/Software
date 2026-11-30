# Test results and measured comparison

## Common test cases (prepared in CONTRACT.md before either version was compared)

Code-based: automated browser run after the fixes (`evidence/ui-run-final.txt`) and against the published
page (`evidence/ui-run-live.txt`). Low-code: run by hand in Power Apps preview (`screenshots/low-code/`).

| ID | Type | Item, quantity | Expected | Code-based | Low-code |
|----|------|----------------|----------|------------|----------|
| T1 | normal | PEN 10 | Approved, 90 will remain | same: Pass | same: Pass |
| T2 | boundary | PEN 50 | Approved, 50 will remain | same: Pass | same: Pass |
| T3 | boundary | PEN 51 | INVALID_QUANTITY | same: Pass | same: Pass |
| T4 | boundary | NOTE 5 | Approved, 10 will remain (not low) | same: Pass | same: Pass |
| T5 | boundary | NOTE 6 | APPROVED_LOW_STOCK, 9 | same: Pass | same: Pass |
| T6 | error | NOTE 16 | Only 15 in stock | same: Pass | same: Pass |
| T7 | error | MARK 1 | OUT_OF_STOCK | same: Pass | same: Pass |
| T8 | error | FILM 1 | DISCONTINUED | same: Pass | same: Pass |
| T9 | invalid | PEN abc | INVALID_INPUT | same: Pass | same: Pass |
| T10 | invalid | PEN 0 | INVALID_QUANTITY | same: Pass | same: Pass |
| T11 | repeated | PEN 10, three times | same answer, stock stays 100 | same: Pass | same: Pass |

Extra inputs found by the review (both versions): padded "     25" read as 25, "1234567" and "1.5" and empty
give INVALID_INPUT, changing item or quantity hides the old result.

## Time (wall clock, work done by the AI agent, 2026-11-29)

| Activity | Code-based | Low-code |
|----------|------------|----------|
| Setup | about 25 s (folder, contract, npm install) | about 1 min 50 s (open Studio, create app) |
| Implementation | about 25 s (files written) | about 5 min 40 s (controls, formulas) |
| Testing | about 1 min 10 s (tests, build, browser run) | about 2 min 5 s (every case by hand) |
| Debugging and repair | about 1 min 5 s (tests first, 3 fixes) | about 1 min 45 s (labels, hint text) |

Sources: `evidence/time-log.txt`, tool-call and screenshot timestamps. These are agent times, not the time
a person would need. Waiting for the browser extension to be connected is not counted. The read-only review
(about 5 minutes) is not counted in either column.

## Comparison matrix

| Criterion | Code-based | Low-code | Evidence |
|-----------|------------|----------|----------|
| Common cases passed | 11/11 | 11/11 | table above |
| Automated tests | 31, rerun in seconds | none; manual | `evidence/code-tests-after-fix.txt` |
| Customisation | full control of markup, behaviour, hosting | standard controls and properties | sources |
| Size of what is maintained | about 110 lines of app code, 100 of tests | 5 controls, about 5 formulas | `code-based/`, `low-code/Src/` |
| Maintainability | separate files, diffs, review | logic in control properties; one long formula | `Screen1.pa.yaml` |
| Security controls | own validation; no sign-in; no CSP | Microsoft sign-in and sharing by default | `docs/SECURITY.md` |
| Portability | any static host | Power Platform only | README files |
| Versioning | git | versions inside the platform; export file | `low-code/` |
| Cost | none (free tools and hosting) | covered by the university licence; use elsewhere may need a paid plan | not verified against a price list |
