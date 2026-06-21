# WebKatas

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-support-FFDD00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/rsscode)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](#license)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](#contributing)

---

### 🇧🇷 Português (Brasil)

**WebKatas** é uma plataforma de exercícios práticos para aprender HTML, CSS, Flexbox/Grid e JavaScript direto no navegador, com correção automática e preview visual em tempo real.

### 🇬🇧 English

**WebKatas** is a hands-on exercise platform for learning HTML, CSS, Flexbox/Grid, and JavaScript right in your browser, with automatic grading and a live visual preview.

### 🇪🇸 Español

**WebKatas** es una plataforma de ejercicios prácticos para aprender HTML, CSS, Flexbox/Grid y JavaScript directamente en el navegador, con corrección automática y vista previa visual en tiempo real.

### 🇮🇹 Italiano

**WebKatas** è una piattaforma di esercizi pratici per imparare HTML, CSS, Flexbox/Grid e JavaScript direttamente nel browser, con correzione automatica e anteprima visiva in tempo reale.

### 🇫🇷 Français

**WebKatas** est une plateforme d'exercices pratiques pour apprendre HTML, CSS, Flexbox/Grid et JavaScript directement dans le navigateur, avec correction automatique et aperçu visuel en temps réel.

### 🇩🇪 Deutsch

**WebKatas** ist eine Plattform mit praktischen Übungen, um HTML, CSS, Flexbox/Grid und JavaScript direkt im Browser zu lernen, mit automatischer Bewertung und einer Live-Vorschau.

---

## Why WebKatas?

- **Live visual preview** — your HTML/CSS/JS renders instantly in a sandboxed iframe as you type, so you see exactly what your code produces.
- **No install, no build step** — there's no WebContainer, no Babel, no bundler in the loop. Everything runs natively in the browser via `srcdoc`.
- **6 languages supported** — PT (Brazilian Portuguese), EN, ES, IT, FR, DE. Every exercise's title, theory, and instructions are fully localized.
- **JSON-based content** — each exercise is a single, self-contained JSON file. No code changes needed to add or edit an exercise.
- **Sister project to [NodeKatas](../nodekatas) and [ReactJSKatas](../reactjskatas)** — part of the same family of hands-on, browser-first kata platforms.

## Trails

WebKatas currently ships 60 exercises across 4 trails:

| Trail | Exercises | Topics |
|---|---|---|
| 🟡 **HTML** | 10 | Headings, paragraphs, links, images, lists, tables, forms, semantic tags |
| 🔵 **CSS** | 10 | Inline styles, selectors, box model, fonts, colors, `:hover`, the cascade |
| 🟣 **Flexbox & Grid** | 10 | `display: flex`/`grid`, alignment, wrapping, `gap`, spans, responsive grids |
| ⚡ **JavaScript** | 30 | Variables → functions → objects/arrays → closures, prototypes, `this`, hoisting |

The JavaScript trail is split into three tiers of 10 exercises each: **beginner** (`js-01`–`js-10`), **intermediate** (`js-11`–`js-20`), and **advanced** (`js-21`–`js-30`, covering IIFEs, prototypes, closures, and the module pattern using ES5-style syntax).

## Tech stack

- **[Next.js 14](https://nextjs.org/)** (App Router) — server components load exercise data, client components run the editor/preview/test UI.
- **[CodeMirror 6](https://codemirror.net/)** — the code editor, with `@codemirror/lang-html`, `@codemirror/lang-css`, and `@codemirror/lang-javascript` switching by trail, themed with `@codemirror/theme-one-dark`.
- **Native browser `<iframe>`** — no WebContainers, no Babel. User code is wrapped in a minimal HTML document and injected via `srcdoc` into a sandboxed iframe (`allow-scripts allow-same-origin`) for both the live preview and test execution.
- **Tailwind CSS** — utility-first styling with a custom dark palette (`background`, `surface`, `accent`, `primary`).

## Project structure

```
src/
├── app/
│   ├── page.tsx                  # Home (trail selection) — server component
│   ├── dashboard/page.tsx        # Progress dashboard — server component
│   ├── exercise/[id]/page.tsx    # Exercise screen — server component
│   ├── layout.tsx                # Root layout (font, metadata, favicon)
│   └── globals.css
├── components/
│   ├── OnboardingClient.tsx      # Trail cards + language selector
│   ├── DashboardClient.tsx       # Progress bars + exercise checklist
│   ├── ExerciseClient.tsx        # 3-column exercise UI (theory / editor / preview+tests)
│   ├── CodeEditor.tsx            # CodeMirror 6 wrapper
│   └── PreviewPanel.tsx          # Sandboxed iframe preview
├── lib/
│   ├── types.ts                  # Language, Trail, Exercise, TrailInfo, etc.
│   ├── exercises.ts               # fs-based exercise loader (server-side)
│   ├── progress.ts                # localStorage-based progress tracking (client-side)
│   ├── runner.ts                  # Builds iframe srcdoc, runs tests via postMessage
│   └── i18n.ts                    # UI string translations (useI18n hook)
└── data/
    └── exercises/                 # One JSON file per exercise (60 total)
```

## Adding a new exercise

Every exercise is a single JSON file in `src/data/exercises/`, named after its `id` (e.g. `html-11-forms-advanced.json`). The file must match this shape exactly:

```json
{
  "id": "html-11-forms-advanced",
  "trail": "html",
  "order": 11,
  "title": {
    "pt": "...",
    "en": "...",
    "es": "...",
    "it": "...",
    "fr": "...",
    "de": "..."
  },
  "theory": {
    "pt": "...",
    "en": "...",
    "es": "...",
    "it": "...",
    "fr": "...",
    "de": "..."
  },
  "instructions": {
    "pt": "...",
    "en": "...",
    "es": "...",
    "it": "...",
    "fr": "...",
    "de": "..."
  },
  "starter": "<!-- fill here -->",
  "solution": "<form>...</form>",
  "tests": [
    "document.querySelector('form') !== null"
  ]
}
```

Field notes:

- `trail` must be one of `"html"`, `"css"`, `"flexbox"`, `"javascript"`.
- `order` controls position within the trail; must be unique per trail.
- `title`, `theory`, and `instructions` are `LocalizedString` objects — **all 6 languages are required**. `theory` should explain the *why*, not just the syntax; `instructions` should describe the expected behavior without giving away the exact solution.
- `starter`, `solution`, and `tests` are **not localized** — they're plain code shared across all languages.
- `starter` must contain a placeholder comment: `<!-- fill here -->` for HTML/CSS/Flexbox, or `// TODO` for JavaScript.
- For the JavaScript trail, use `var` (not `let`/`const`) for anything that needs to be checked by a test — `var` declarations at the top level of the iframe's `<script>` are exposed on `window`, which is how `tests` can read them.
- `tests` is an array of JS expression strings, each evaluated independently against the live DOM/`window` after the user's code runs. They should be strict enough that incomplete or incorrect code cannot pass.

No code changes are required to register a new exercise — `getAllExercises()` in `src/lib/exercises.ts` reads the directory at request time.

## Contributing

Contributions are welcome, especially:

- New exercises (see [Adding a new exercise](#adding-a-new-exercise) above).
- Fixes or improvements to existing translations.
- Bug fixes in the runner, editor, or UI components.

To contribute:

1. Fork the repository and create a branch for your change.
2. If adding an exercise, validate your JSON parses and that all 6 language fields are filled in.
3. Run `npm run dev` and manually verify your exercise: the starter code shouldn't pass the tests, and the solution should.
4. Open a pull request describing what you added or changed.

## Support this project

If WebKatas helped you learn or you'd like to support its development, consider buying me a coffee:

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-support-FFDD00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/rsscode)

## License

MIT
