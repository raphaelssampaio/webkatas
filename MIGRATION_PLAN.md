# WebKatas — Migration / Handoff Plan

This file tracks project status across Claude Code sessions. It is **not** end-user documentation (see `README.md` for that) — it exists so a future session can pick up work without re-deriving context.

Update this file whenever you complete a meaningful chunk of work or change direction. Keep the "Pending" section accurate — that's the part future sessions will read first.

## Current status: functional MVP, not yet manually QA'd in a browser

All core code and content exists and the project type-checks and builds (`tsc --noEmit`, `next build` both pass). It has **not** been verified end-to-end by actually running `npm run dev` and clicking through exercises in a browser.

## What was done (by prompt, chronological)

1. **`src/lib/types.ts`** — `Language`, `Trail`, `LocalizedString`, `Exercise`, `UserProgress`, `TrailInfo` types; `LANGUAGE_NAMES` and `TRAILS` constants (4 trails: html, css, flexbox, javascript).

2. **`src/lib/runner.ts`** — `runCode(code, trail)` wraps user code in a minimal HTML doc (markup trails) or a JS-console-capturing doc (javascript trail) for iframe `srcdoc`. `runTests(code, tests, trail)` creates a hidden sandboxed iframe (`allow-scripts allow-same-origin`), injects a test-runner `<script>` that `eval`s each test expression and `postMessage`s results back, with a 5s timeout and cleanup.

3. **`src/lib/exercises.ts`** — server-side (`fs`/`path`) loader: `getAllExercises()`, `getExerciseById(id)`, `getExercisesByTrail(trail)`. Reads `src/data/exercises/*.json` at request time — no build step needed to add exercises.

4. **`src/lib/progress.ts`** — client-side `localStorage` wrapper: `getProgress()`, `markComplete(id)`, `setLanguage(lang)`, `isComplete(id)`. Storage key: `webkatas_progress`.

5. **Components** (`src/components/`):
   - `CodeEditor.tsx` — CodeMirror 6 wrapper, language extension switches by `trail`, `oneDark` theme + transparent-background override, controlled `value`/`onChange`.
   - `PreviewPanel.tsx` — sandboxed iframe driven by `runCode()`, spinner shown until `onLoad`. Spinner keyframes live in `globals.css` (not styled-jsx, to avoid keyframe-name scoping issues).
   - `OnboardingClient.tsx` — home screen: trail cards (emoji/title/description/count/Start), language dropdown, Buy Me a Coffee link.
   - `DashboardClient.tsx` — progress screen: per-trail progress bars, exercise checklist (✅/⬜), "continue where I left off" CTA.
   - `ExerciseClient.tsx` — 3-column exercise screen (theory+instructions w/ minimal markdown renderer / CodeEditor / PreviewPanel+test results). Run button calls `runTests()`; "Show solution" appears after 3 failed attempts; `markComplete()` fires only when all tests pass.

6. **`src/lib/i18n.ts`** — `UI_STRINGS` translation table (6 languages) for all non-exercise UI copy, `useI18n(language)` hook, `t(language, key)` helper. All three client screens consume this instead of hardcoded strings.

7. **App Router wiring** (`src/app/`):
   - `layout.tsx` — Inter font, `bg-background` (#0f172a), metadata (title/description), emoji favicon via inline SVG data URI.
   - `page.tsx` — server component, `getAllExercises()` → `OnboardingClient`.
   - `dashboard/page.tsx` — server component, `getAllExercises()` → `DashboardClient`.
   - `exercise/[id]/page.tsx` — server component, `getExerciseById()` + same-trail prev/next id computation, redirects to `/` if not found, → `ExerciseClient`.

8. **60 exercise JSON files** in `src/data/exercises/`:
   - HTML (`html-01`…`html-10`), CSS (`css-01`…`css-10`), Flexbox/Grid (`flexbox-01`…`flexbox-10`), JavaScript (`js-01`…`js-30`, split beginner/intermediate/advanced).
   - All fully localized (pt/en/es/it/fr/de) for `title`/`theory`/`instructions`; `starter`/`solution`/`tests` are plain, unlocalized code.
   - Generated via a throwaway Node script (not committed) for reliability across heavy multilingual JSON content, then validated: JSON parses, filenames match `id`, all 6 languages present, test expressions are syntactically valid JS, order sequences correct per trail, no duplicate ids.

9. **`README.md`** — replaced the default `create-next-app` placeholder with full project docs: badges (Buy Me a Coffee, MIT, PRs Welcome), 6-language title/description, "Why WebKatas?", trails table, tech stack, project structure, "Adding a new exercise" guide, contributing, support section.

10. **`MIGRATION_PLAN.md`** — this file.

## What is verified vs. assumed

**Verified (automated):**
- `npx tsc --noEmit` passes with zero errors.
- `npx next build` succeeds and produces all expected routes (`/`, `/dashboard`, `/exercise/[id]`).
- All 60 exercise JSON files parse, have all required keys/languages, valid test syntax, correct per-trail ordering, no duplicate ids.

**NOT yet verified (assumed correct, needs manual QA):**
- That the iframe sandbox/srcdoc/postMessage flow actually works end-to-end in a real browser (CSP, `allow-same-origin` + `allow-scripts` combo, `getComputedStyle` results, etc.) — only reasoned through, never run.
- That each exercise's `tests` array actually passes against its own `solution` and fails against its `starter`. This was checked by manual code review while writing, not by execution.
- That `markComplete`/`localStorage` progress persists and reflects correctly across page navigations.
- Visual/UX quality: spacing, responsiveness on narrow viewports, dark-theme contrast, CodeMirror sizing inside the 3-column exercise layout.
- The `:hover` CSS test and the `grid-template-columns: repeat(auto-fit, minmax(...))` test rely on inspecting `document.styleSheets` / computed grid-column values — these are reasoned to work cross-browser but unverified in practice.

## Pending / suggested next steps

1. **Manual QA pass (highest priority)** — run `npm run dev`, walk through at least one exercise per trail end-to-end: type starter code (should fail), type solution code (should pass all tests, mark complete, persist in dashboard). Use `/run` or `/verify` skill if available.
2. **Fix whatever QA finds** — especially around the iframe test-runner mechanics in `runner.ts`, since that's the piece most likely to have a subtle bug (timing, `postMessage` origin, sandbox flag interaction).
3. **No `git init` / commits have been made for any of this work** — check `git status` before starting; nothing has been committed yet as of this handoff.
4. **Consider adding more exercises** beyond the initial 60 if scope grows (the JSON-per-exercise format makes this low-friction — see README "Adding a new exercise").
5. **Lint setup** — `next lint` was never configured in this project (no `.eslintrc*` present); running `npx next lint` prompts an interactive setup wizard. Decide whether to set it up or skip it.
6. **No deployment configuration exists yet** (no Vercel project, no CI). Out of scope unless requested.
7. **Sister-project cross-links in README** point to `../nodekatas` and `../reactjskatas` as relative paths — these only resolve correctly if all three repos are siblings on disk; if they end up in separate repos/orgs, update those links to real URLs.
