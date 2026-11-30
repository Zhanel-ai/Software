# Agentic review log

Reviewer: Claude Code read-only subagent, 2026-11-29. It read the initial version (commit 4ed812d) and changed
and ran nothing. Prompt and unedited output: `evidence/AI-raw-review.txt`.
Each finding was then checked separately: `evidence/review-probes.txt` (Node probes, mutation checks, browser).

| ID | Area | Finding | Verification | Class | Action |
|----|------|---------|--------------|-------|--------|
| F1 | Failure handling | Old result stays after item or quantity changes (main.js submit was the only listener) | Browser: after switching to MARK it still showed "Approved. 90 will remain." | Confirmed | Fixed |
| F2 | Correctness | maxlength="6" cuts typed or pasted text before validation (main.js) | Browser: 5 spaces + "25" was approved as 2; 7 digits became 6 | Confirmed | Fixed |
| F3 | Robustness | `items[code]` accepts prototype keys (validation.js) | Node: toString returned DISCONTINUED, not INVALID_INPUT | Confirmed (not reachable from the normal UI) | Fixed |
| F4 | Testing | Empty, decimal, 7-digit, unknown item, rule order not tested | Mutations: removing the digit limit or the unknown-item guard left 11/11 passing | Confirmed | Tests added |
| F5 | Testing | No tests for the user interface | Mutation: swapping Approved/Rejected text left 11/11 passing | Confirmed | UI tests added |
| F6 | Failure handling | No try/catch or fallback if checking or loading fails | No input from the UI makes the check throw; not reproduced | Plausible, unverified | Left, listed as limitation |
| F7 | Security | Item data inserted with innerHTML without escaping (main.js) | Code read: only constants from data.js reach innerHTML; user input is written with textContent | Unsupported as a current vulnerability (latent pattern) | Left, release condition |
| F8 | Maintainability | Item data not validated or frozen | Node: item without stock was approved with "NaN will remain" | Confirmed (needs broken data) | Left, listed as limitation |
| F9 | Maintainability | Digit limit written twice; no run instructions | Code and file listing | Confirmed | Fixed (maxlength removed, README added) |

## Fix evidence

- Regression tests were written first: 6 failed, 25 passed (`evidence/code-tests-before-fix.txt`).
- After the fixes: 31 passed (`evidence/code-tests-after-fix.txt`).
- Fixes: `Object.hasOwn` in `src/validation.js`; `maxlength` removed and a `clearResult` listener added in `main.js`.
- Browser re-check: the result hides on change; padded "25" is read as 25; 7 digits gives INVALID_INPUT.
