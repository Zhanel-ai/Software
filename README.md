# Inventory Checker: code-based and low-code

One feature, "Can I issue this quantity?", built twice with the same inputs, rules and messages. All items and quantities are fictional. No login, database, payments or secrets.

* `docs/CONTRACT.md` - user, problem, acceptance criteria, data and common test cases
* `docs/REVIEW.md` - agentic review log (findings, verification, fixes)
* `code-based/` - Vite and vanilla JavaScript
* `low-code/` - Microsoft Power Apps canvas app (export, source, restrictions)
* `screenshots/`, `evidence/` - test runs of both versions

Live demo of the code-based version: https://github.com/Zhanel-ai/Software/tree/main/inventory-checker

## Run the code-based version

Needs Node.js 24 (tested with v24.13.1).

```bash
cd code-based
npm ci
npm run dev     # development server
npm test        # 31 tests
npm run build   # static site in dist/
npm run preview # serve the build
