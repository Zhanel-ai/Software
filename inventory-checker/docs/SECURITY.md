# Security notes

Scope: only this app, owned by the student. Nothing else was scanned or attacked.

## Threat model

Assets: correctness of the issue decision; the item data (fictional); the source repository and the
GitHub and university accounts used to publish.

Trust boundaries: (1) user's keyboard to the app; (2) static host (GitHub Pages) to the browser;
(3) Microsoft sign-in and tenant to the Power Apps app; (4) npm registry to the developer machine;
(5) AI agent to the developer machine and signed-in browser.

Attack surfaces and likely misuse:

| Surface | Misuse | Control now | Residual risk |
|---------|--------|-------------|---------------|
| Quantity field | Script or odd input | Whole-number check; output via textContent / Label text | Low |
| Item select | Value changed with developer tools | Own-property check (F3) | Low; anyone can change their own page |
| Client-side rules | User alters rules or data in the browser | None; the app only advises | Must not be used to authorise real stock |
| innerHTML for table and options | XSS if item data came from outside | Data is constant | Release condition |
| Public page and repository | Publishing personal data or secrets | Fictional data; pattern scan; no personal data in files | Author name is in the git history |
| Dependencies | Vulnerable or malicious package | Exact versions, lock file, npm audit | Audit knows only published advisories |
| Power Apps sharing | Shared too widely | Not shared with anyone | Owner must keep it so |

## Checks

- Input and output: only digits (up to 6) pass; results are written as text. No eval, no URL parameters read.
- Permissions: the web page asks for none; no cookies, storage or requests to other origins.
  Power Apps: no connectors or data sources; only the sample table of the default dropdown remains in the export.
- Public sharing: repository and Pages are public on purpose; the Power Apps app is not.
- Secrets: none needed; `evidence/secret-scan.txt` found no matches in all commits.
- Headers: the published page sends HSTS and `Access-Control-Allow-Origin: *`; no Content-Security-Policy
  (`evidence/headers-live.txt`). GitHub Pages does not let a repository set response headers.

## SAST, DAST, SCA

- SAST reads source code without running it. Applied: ESLint with security and no-unsanitized rules
  (`evidence/sast-eslint.txt`): 1 error (innerHTML, same as F7; only constants reach it) and 1 warning
  (object injection in validation.js; false positive, guarded by Object.hasOwn).
- DAST tests the running application from outside. Applied with a browser script against the local
  server only (`evidence/dast-local.txt`): script payloads, 100000 characters, tampered item values and a
  payload in the URL gave no dialog, no injected element and no page error. It is a small input test,
  not a full scanner.
- SCA checks third-party components. Applied: `npm audit` (0 known vulnerabilities); nothing from
  node_modules is shipped as a runtime dependency.
- For the low-code version only App checker was available (accessibility, formulas); the platform's own
  code cannot be scanned by the app owner.

## AI agent permissions and prompt injection

The assistant that built this had a shell, file writing and control of a browser already signed in to
the university and GitHub accounts. That is much more than the app needs. Limits used: the student
approved the publishing steps; the reviewer was a separate agent told to change nothing (it had no edit
tools but did have a shell, so this was partly an instruction, not a hard sandbox); git status was clean
after the review. Prompt-injection exposure: files, web pages and package text read by the agent could
contain instructions. Treat them as data, give the agent the least access needed, work with fictional
data, review diffs before publishing, and use a separate browser profile without personal sessions.
