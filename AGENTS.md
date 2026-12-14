# AGENTS.md

## Project
Arabic RTL static mockup ("منصة تمايز") of a special-education training platform. Plain HTML/CSS/vanilla JS: no build tool, package manager, tests, or lint. No backend, no framework; all progress lives in `localStorage`.

- Run locally with `python3 -m http.server 8000` from repo root, then open `/index.html`.
- Only external requests: Cairo font (`@import` in `css/styles.css`) and Google Translate TTS (with Web Speech fallback). All other assets are local relative paths.

## Pages and wiring
- `index.html`: demo login (prefilled credentials); saves `traineeName`/`username` and redirects to `dashboard.html`. No real auth.
- `dashboard.html`: progress stats and gated roadmap derived from `Tamayuz.getState()`.
- `pre-test.html`: inline 5-question pre-test; submits `preTestDone` + `preScore`, unlocking Unit 2.
- `unit.html`: Unit 2 hub; renders topics from `window.UNIT2_TOPICS` (loads only `js/unit2-content.js`).
- `lesson.html?topic=<id>`: `ld` (topic 1) is static markup in `lesson.html`; topics 2–8 and `summary` render from `window.UNIT2_CONTENT[id]` (`{ jumps, html }`) in `js/unit2-content.js`. `summary` also renders searchable references from `js/unit2-references.js` (loaded only by `lesson.html`).
- `quiz.html`: Unit 2 quiz by default; `?mode=final` is the post-test. Pass threshold is 70%.
- `certificate.html`: print/PDF via `window.print()`; `@media print` hides chrome. `researcher.html`: sample cohort + current user rows, CSV export with UTF-8 BOM.
- Every content page needs `<div id="app-header">`, `<div id="app-footer">`, `js/app.js`, and `Tamayuz.renderChrome('<pageId>')`. Header, footer, demo dock, and theme toggle are injected by JS, not in HTML (`index.html` has no header/footer hosts and gets a floating theme toggle).
- Copy the inline early `<head>` theme script (`tamayuz_theme` → `data-theme="dark"`) into any new page to prevent theme flash.

## State and gating (`js/app.js`)
- Global `window.Tamayuz`; localStorage keys `tamayuz_demo_state_v1` (state) and `tamayuz_theme`. `getState()` merges stored JSON over `DEFAULT_STATE`; `saveState(partial)` shallow-merges.
- `DEFAULT_STATE` has `unit1Done: true` and `loggedIn: true` so Unit 2 can be previewed once the pre-test is done.
- Gating: `preTestDone` unlocks Unit 2; `unit2LessonsDone` stores topic ids; `unit2QuizPassed` unlocks final exam; `finalExamPassed` unlocks certificate. Completing a lesson or passing any quiz also sets `preTestDone: true` (intentional preview bypass).
- There are no route guards: gating only changes rendered links/status, direct URLs always load.
- Demo dock "إعادة ضبط" calls `Tamayuz.resetDemo()` (clears state, redirects to `index.html`).

## Content and quiz gotchas
- Question arrays are duplicated inline: `PRE_QUESTIONS` in `pre-test.html`; `UNIT2_QUESTIONS` and `FINAL_QUESTIONS` in `quiz.html`. `FINAL_QUESTIONS` intentionally duplicates `PRE_QUESTIONS` for pre/post research comparison—keep them in sync. Pre-test hides correct answers; all questions must be answered.
- Dynamic topic HTML needs section `id`s matching its `jumps[].id`. Generic interactions in `lesson.html`: `.tab-btn[data-tab]` ↔ `.tab-panel#<id>`, and `.knowledge-check[data-kc-correct][data-kc-wrong]` with `.kc-option[data-correct="true|false"]`. RTI pyramid, video chapters, and LD card/table toggle are hardcoded to the static `ld` topic, not generic.
- Add topics to both `window.UNIT2_TOPICS` and `window.UNIT2_CONTENT` (matching ids); `unit2-references.js` currently holds 109 references.

## RTL, styling, TTS
- All UI is Arabic RTL (`<html lang="ar" dir="rtl">`); use `dir="ltr"` for Latin terms. Single stylesheet `css/styles.css` uses CSS variables and explicit `[data-theme="dark"]` overrides—new components need their own dark-theme rules.
- `renderChrome()` runs `initEnglishSpeech()`: `app.js` auto-wraps Latin terms in `main` with speaker buttons (and observes DOM mutations). Use `.term-en` (optional `data-speak`) for intended terms, `.cite-pill` to skip citations, `[data-no-tts]` to opt out. Avoid stray English text in `main` unless a speaker button is wanted.
