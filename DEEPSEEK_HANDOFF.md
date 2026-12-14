# MaxX Edu — Developer Handoff (DeepSeek)

Last updated: 2026-12-14
Repository: https://github.com/abduvosidmakhmudov-oss/MaxX-Edu-
Main branch: main
Development branch used for this change set: maxx-edu-fixes
Pull request: https://github.com/abduvosidmakhmudov-oss/MaxX-Edu-/pull/1
Latest reviewed commit: 03f4073b7b747ab4db6b7f9f9247b8a30cc054ee

## Instructions for the next AI/developer

Read this document before editing anything. Do not assume the app is production-ready just because CI passes. Do not revert, overwrite, or duplicate the changes described below. Inspect the current code first, make changes in a separate feature branch, and explain the exact files/lines changed. Preserve existing working behavior unless a deliberate change is justified.

## Files changed

### .github/workflows/validate.yml
- Added GitHub Actions workflow using Node.js 20.
- Runs `node --check app.js` and `node --check ext.js` on pushes to main / maxx-edu-fixes and pull requests targeting main.
- This is a syntax check only. It is NOT an end-to-end, browser, security, or educational-content test.

### app.js
Main frontend logic changes:
- Added `escapeHTML(value)` and applied escaping to key visible user-name/custom-content render paths. This is a partial mitigation; audit every dynamic HTML sink before claiming the app is XSS-safe.
- Corrected English spelling task pair direction so Uzbek prompts map to English answers.
- Removed the hard-coded default parent/admin PIN (1234) from client state.
- Parent panel is deliberately blocked with an explanatory message until real server-side parent authentication exists. Do not restore a shared client-side PIN.
- Removed client-side PIN persistence and unsafe profile PIN fields.
- Profile fetch now selects an explicit allowlist of columns instead of `select('*')`; sync reports errors to console.
- Removed speed-based mastery bonus; mastery is based on correct/total answers.
- Added `normalizeOption(value)` and `makeMCOptions(answer,candidates,count=4)`:
  - normalizes Unicode (NFKC), whitespace and case;
  - filters duplicate distractors;
  - returns no question if it cannot produce enough unique options.
- Multiple-choice generation in normal skills, diagnostics, and weekly challenge now uses the unique-option helper. Answer comparisons use normalized values.
- Diagnostic pool is restricted to supported content arrays and MC/puzzle mechanics; invalid/insufficient questions are skipped.
- Removed random numeric fallback answers that could be misleading or duplicate.
- Removed arbitrary screen-time increments per answer/skill launch. Active foreground time is tracked instead.
- Screen-time accounting uses non-negative integer seconds; daily/weekly challenge entry points respect limits.
- Weekly challenge uses ISO-week key, 10-question target and completion state; daily reward is 50 XP and weekly reward is 200 XP when passed.
- Weekly challenge results are not written as ordinary skill progress/activity log records.
- Added weekly completion UI state.
- Custom content prompt/answer and visible user names are escaped in key render paths.
- Restored browser zoom accessibility by removing restrictive viewport settings in index.html.

### ext.js
- Removed the “I completed it” self-report shortcut for speaking; progress is based on recognized target words.
- Speech recognition checks the target word token.
- Added adaptive recording for speaking success/failure and progress for map/drag-and-drop mechanics.
- Removed default client-side admin PIN and disabled admin panel until server authentication is implemented.
- Removed synthetic screen-time increments from extended skill launch.
- Removed old parent PIN prompt from time-limit flow.

### index.html
- Restored browser zoom by removing `maximum-scale=1,user-scalable=no` viewport restriction.

## Security and backend limitations — MUST NOT CLAIM FIXED

This repository is primarily frontend code. The following remain open:
1. Telegram Web App `initData` must be validated server-side. Never trust a Telegram user ID supplied only by the browser.
2. Supabase Row Level Security (RLS), table constraints, policies, and Edge Functions were not included in this repository review. Authorization cannot be verified from frontend code alone.
3. XP, mastery, streaks, progress and rewards may be client-manipulated unless backend rules validate and enforce them.
4. Parent/admin panel is intentionally unavailable until proper server-side authentication and authorization are implemented.
5. Screen-time tracking in a browser is client-side and can be manipulated; do not present it as tamper-proof parental control.
6. XSS review was partial. Search all `innerHTML`, template-string HTML, and user-controlled content sinks in both JS files. Apply context-appropriate escaping or DOM text APIs.
7. No full browser automation, mobile testing, Telegram Mini App integration test, or backend security test has been completed.

## QA / product-content items still requiring review

- Check age suitability, especially ages 1–2: prefer parent-child guided activities rather than independent quizzes.
- Review logic questions for contradictions and ambiguous assumptions (examples previously flagged: “all birds fly” vs penguins; “friend never lies”).
- Review memory sequence data for duplicate-value ambiguity (example: 1,1,2,3,5).
- Verify that activities labelled Sudoku are actual Sudoku, not a different puzzle.
- Review geography facts and wording (Australia as continent/country; “smallest continent” depends on convention).
- Verify historical simplifications and dates (e.g. 476 Western Roman Empire; Internet/ARPANET distinctions; Silk Road; Bukhara age claims).
- Finance questions must state assumptions for interest/compounding, loan term and fees.
- Habit-formation claims such as “21 days” must not be presented as universal.
- Communication/body-language content must avoid universal claims about eye contact.
- Explain that HTTPS does not guarantee a website is safe and VPNs do not guarantee privacy.
- Science and personal-development content needs subject-matter review and age-appropriate wording.

## Verification status at handoff

- GitHub Actions JavaScript syntax-check on commit `03f4073b7b747ab4db6b7f9f9247b8a30cc054ee`: passed.
- GitHub Pages build/deployment for the same commit: passed.
- These checks only confirm JavaScript syntax and Pages deployment. They do not confirm that every screen or game works correctly.
- Multiple-choice duplicate-option fix is implemented in the three identified generation paths, but it still needs manual in-app testing with varied skills and content.

## Suggested next work order

1. Inspect the current main branch and read this handoff before editing.
2. Run the app and test onboarding, age selection, diagnostics, each mechanic, progress persistence, daily/weekly challenges, screen-time behavior, and mobile layout.
3. Reproduce and fix any remaining duplicate/ambiguous multiple-choice options at the source content level as well as generator level.
4. Audit every dynamic HTML insertion in app.js and ext.js for XSS.
5. Design and implement server-side Telegram initData validation and Supabase RLS/Edge Function authorization before enabling parent/admin features or trusting XP/progress.
6. Perform educational-content QA with reliable sources and age-appropriate review.
7. For every proposed change, report: problem, root cause, files changed, exact behavior change, tests run, test result, and remaining risks.

## Rule
Do not re-enable insecure PIN behavior or claim production security based only on frontend changes or syntax-check success.
