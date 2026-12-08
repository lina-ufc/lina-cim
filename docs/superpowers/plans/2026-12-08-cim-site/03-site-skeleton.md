# Plan 03 — Site skeleton Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** An Astro + Starlight site in `lina-cim` that builds to static HTML under one configurable
base URL. It has `pt-br` (default) and `en` locales with the same page tree, a build-time check that
fails when the two locales drift apart, and the LInA visual identity applied through its tokens.

**Architecture:** Starlight's own i18n, sidebar and search, configured from one `site.json` (site +
base). It has stub pages for every top-level section of the information architecture, in both
locales. `scripts/check-locales.mjs` (Node stdlib, tested with `node:test`) runs before
`astro build`. The LInA tokens and fonts are vendored from `../lina-design-system` by a copy script
and mapped onto Starlight's CSS variables. The theme is forced to light because LInA has no dark
palette.

**Tech Stack:** Node ≥ 22.12 (local: v26), npm, Astro + `@astrojs/starlight` (current major at
execution time; record exact versions in the ledger), `node:test`. No UI framework yet: islands
arrive in plan 05.

**Spec:** `docs/superpowers/specs/2026-12-08-cim-site-design.md` §6 (LInA, GitHub Pages), §7 (B
chosen), §8.2 (information architecture), §8.3 (bilingual + drift check), §8.8 (base URL is one
config value), §11 (default GitHub Pages domain assumed).

## Global Constraints

- All work in `~/Developer/lina-cim`, branch `plan/03-site-skeleton` from `main`. Commits follow
  `feat(site): …` / `build: …` / `docs: …` and end with the Co-Authored-By line. Nothing pushed, no
  GitHub repo created (plan 09).
- Locales: `pt-br` is the default, `en` is second. Starlight config:
  `defaultLocale: 'pt-br'`, `locales: { 'pt-br': { label: 'Português', lang: 'pt-BR' }, en: { label: 'English', lang: 'en' } }`.
  Pages are sibling files `src/content/docs/pt-br/<path>` and `src/content/docs/en/<path>`, with
  identical `<path>` in both.
- Base URL: `site.json` at the repo root, exactly
  `{ "site": "https://lina-ufc.github.io", "base": "/lina-cim" }`. `astro.config.mjs` imports it.
  No other file hardcodes the host or `/lina-cim`. Later, the exercise generator (Python, carcara)
  reads the same file.
- Site title: `{ 'pt-BR': 'Modelagem da Informação da Cidade', en: 'City Information Modeling' }`.
- LInA rules (`../lina-design-system/AGENTS.md`): colours only from LInA tokens, never invented;
  write "LInA"; no emoji; icons only Phosphor (Starlight's built-in UI icons stay; no new icons
  in this plan). The site consumes the tokens and does not restyle them.
- Stub page body: PT `Em construção.`, EN `Under construction.`. Real content comes in plans 06–08.
- `MAX_LAG_DAYS = 30` for the EN-older-than-PT warning.
- Gate: `npm test` (all `node:test` pass) and `npm run build` (locale check passes, `astro build`
  exits 0).
- macOS and Windows both work: scripts use `node:path` and `node:fs`. No shell-only npm scripts
  beyond `&&`.

## Review Focus

1. **A link or asset path without the base** works on `npm run dev` but 404s on GitHub Pages.
   Pinned by the `dist` grep in Task 1 Step 6.
2. **A page added, renamed or deleted in only one locale.** It must fail the build, not warn. Pinned
   by `missing pages fail` in Task 2.
3. **A visitor whose OS is set to dark mode** must still see the LInA light palette. Pinned by the
   dark-emulation check in Task 3 Step 6.
4. **A shallow clone or an uncommitted page** has no git date. The lag check must skip that page,
   not crash. Pinned by `missing dates skip lag` in Task 2.
5. **Running the locale check on Windows**: page paths must compare equal across locales whatever
   the OS separator. Pinned by `listPages returns posix paths` in Task 2.

---

### Task 1: Astro + Starlight scaffold, i18n, base URL, stub tree

**Files:**
- Create: `package.json`, `package-lock.json`, `astro.config.mjs`, `site.json`,
  `src/content.config.ts` (as the Starlight template generates it), `tsconfig.json`.
- Create: the stub pages, the same list under both `src/content/docs/pt-br/` and
  `src/content/docs/en/`: `index.mdx`, `approach/index.md`, `data/index.md`,
  `platforms/index.md`, `cases/index.md`, `carcara/index.md`, `setup/index.md`,
  `exercises/index.md`, `glossary.md`, `references.md`, `credits.md`.
- Modify: `CLAUDE.md` §12: Entry points `npm run dev`, verification gate `npm test && npm run build`
  (drop the "until then" clause). `README.md`: one "Run locally" block (`npm install`,
  `npm run dev`).

**Interfaces:**
- Produces: `site.json` (shape in Global Constraints); npm scripts `dev`, `build`, `preview`;
  `build` is `astro build` here and gets the locale check prepended in Task 2. Also `test`
  (filled in Task 2; here `node --test` with no files is fine, or omit until Task 2).

- [ ] **Step 1:** `git switch -c plan/03-site-skeleton`.
- [ ] **Step 2:** Scaffold into a scratch directory and copy the needed files in, because the repo
  root is not empty: `npm create astro@latest <scratch>/site -- --template starlight --no-install --no-git --yes`.
  Copy `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/content.config.ts` to the repo root.
  Drop the template's sample pages and assets. Set `"name": "lina-cim"`, `"private": true`,
  `"engines": { "node": ">=22.12.0" }`. Run `npm install`.
- [ ] **Step 3:** Configure `astro.config.mjs`:
  - `site` and `base` from `site.json`;
  - Starlight `title`, `defaultLocale` and `locales` exactly as in Global Constraints;
  - `redirects: { '/': <base> + '/pt-br/' }`, so the bare site root lands on the PT home;
  - `sidebar`: one group per section, in this order, each `{ label, translations: { en }, autogenerate: { directory } }`:

  | directory | label (pt-BR) | en |
  | --- | --- | --- |
  | `approach` | Abordagem | Approach |
  | `data` | Dados | Data |
  | `platforms` | Plataformas | Platforms |
  | `cases` | Casos | Cases |
  | `carcara` | Carcará | Carcará |
  | `setup` | Banco de dados | Database setup |
  | `exercises` | Exercícios | Exercises |

  After the groups come three single links (`glossary`, `references`, `credits`), labelled
  Glossário / Glossary, Referências / References, Créditos / Credits.
- [ ] **Step 4:** Write the stub pages. Frontmatter `title` is the section label in that locale
  (home: the site title). Body: the stub sentence. Each home `index.mdx` uses `template: splash`,
  a one-line hero tagline (PT `Um processo organizado em torno de dados.`, EN
  `A process organised around data.`) and a `CardGrid` with two `LinkCard`s:
  PT `Sou estudante` → `exercises/`, `Sou pesquisador(a)` → `approach/`;
  EN `I am a student` → `exercises/`, `I am a researcher` → `approach/`. The links are relative, so
  they keep the base and the locale.
- [ ] **Step 5:** `npm run build` → exits 0. `dist/pt-br/index.html` and `dist/en/index.html` exist,
  and `dist/index.html` redirects to `/lina-cim/pt-br/`.
- [ ] **Step 6: Base check.**
  `grep -rhoE '(href|src)="/[^/"][^"]*"' dist --include='*.html' | grep -v '="/lina-cim/' | sort -u`
  → no output. Then `npm run preview` and open `http://localhost:4321/lina-cim/pt-br/` and
  `/lina-cim/en/approach/`. Both render. The language picker switches between them, and the sidebar
  shows the seven groups plus three links in order.
- [ ] **Step 7:** Edit `CLAUDE.md` and `README.md` as listed under Files.
- [ ] **Step 8: Commit**
  ```bash
  git add package.json package-lock.json astro.config.mjs site.json tsconfig.json src CLAUDE.md README.md
  git commit -m "feat(site): Astro + Starlight skeleton with pt-br/en tree and base URL"
  ```

### Task 2: Locale drift check

**Files:**
- Create: `scripts/check-locales.mjs`, `scripts/check-locales.test.mjs`
- Modify: `package.json` scripts: `"test": "node --test scripts/"`,
  `"check:locales": "node scripts/check-locales.mjs"`,
  `"build": "node scripts/check-locales.mjs && astro build"`.

**Interfaces:**
- Consumes: the `src/content/docs/{pt-br,en}` layout from Task 1.
- Produces (named exports of `check-locales.mjs`):
  - `listPages(localeDir: string) -> string[]`: sorted paths of `.md`/`.mdx` files relative to
    `localeDir`, always `/`-separated;
  - `compareLocales({ pt: string[], en: string[], dates: Map<string, {pt: number|null, en: number|null}>, maxLagDays: number }) -> { missingInEn: string[], missingInPt: string[], lagging: { page: string, days: number }[] }`.
    Dates are unix seconds from git. A page is lagging when both dates exist and
    `pt - en > maxLagDays * 86400`. `days` is floored;
  - `MAX_LAG_DAYS = 30`.
  - The CLI part (run only when the file is the entry point) lists both locales, reads dates with
    `git log -1 --format=%ct -- <file>` (empty output or git failure → `null`), prints each missing
    page as `missing in en: <page>` / `missing in pt-br: <page>` and exits `1` if any. It prints each
    lagging page as `warning: en/<page> is <days> days older than pt-br` and exits `0`. When clean
    it prints `locales in sync: <n> pages`.

- [ ] **Step 1: Write the failing tests** in `scripts/check-locales.test.mjs` (`node:test`,
  `node:assert/strict`):
  - `listPages returns posix paths`: in a `fs.mkdtempSync` dir, create `a.md`, `sub/b.mdx`,
    `sub/c.txt` → `['a.md', 'sub/b.mdx']`.
  - `in sync`: `pt = en = ['a.md']`, `dates` with equal times → all three result arrays empty.
  - `missing pages fail`: `pt = ['a.md', 'b.md']`, `en = ['a.md', 'c.md']` →
    `missingInEn = ['b.md']`, `missingInPt = ['c.md']`.
  - `lag beyond limit warns`: `pt` date `en + 31 * 86400`, `maxLagDays 30` →
    `lagging = [{ page: 'a.md', days: 31 }]`; at `en + 30 * 86400` → `[]`.
  - `missing dates skip lag`: `{ pt: null, en: 1 }`, `{ pt: 1, en: null }` → `lagging = []`.
  - `en newer is fine`: `en > pt` → `lagging = []`.
- [ ] **Step 2:** `npm test` → fails (module or export missing).
- [ ] **Step 3:** Implement `scripts/check-locales.mjs` per Interfaces. Use
  `fs.readdirSync(dir, { recursive: true })` and `split(path.sep).join('/')`, and
  `child_process.execFileSync('git', [...])` with no shell. Detect the CLI with
  `import.meta.url === pathToFileURL(process.argv[1]).href`.
- [ ] **Step 4:** `npm test` → all pass.
- [ ] **Step 5:** Wire the scripts in `package.json`. Then check that the build is gated: rename
  `src/content/docs/en/credits.md` → `npm run build` exits non-zero and prints
  `missing in en: credits.md`. Restore it → `npm run build` exits 0 and prints
  `locales in sync: 11 pages`.
- [ ] **Step 6: Commit**
  ```bash
  git add scripts package.json
  git commit -m "feat(site): fail the build when pt-br and en pages drift"
  ```

### Task 3: LInA theme

**Files:**
- Create: `scripts/sync-lina.mjs`, which copies from a LInA design-system checkout (argument,
  default `../lina-design-system`) into the site and overwrites:
  - `tokens/{colors,typography,spacing,radius,elevation,motion}.css` → `src/styles/lina/`;
  - `assets/fonts/{Outfit-Light,Outfit-Regular,Outfit-Medium,Outfit-ExtraBold}.ttf`,
    `assets/fonts/JetBrainsMono-Regular.ttf`, `assets/fonts/OFL.txt`,
    `assets/fonts/OFL-JetBrainsMono.txt` → `src/styles/lina/fonts/`;
  - `assets/logos/sand/lina-horizontal-ferro.svg` → `src/assets/`;
  - then it writes `src/styles/lina/SOURCE` = `lina-design-system <git rev-parse --short HEAD of the source>`.
- Create (vendored output of the script, committed): the files above.
- Create: `src/styles/lina/fonts.css` (hand-written; the design system's own `fonts.css` points to
  its own paths). Five `@font-face` rules with `url('./fonts/…')`, `font-display: swap`: Outfit
  300/400/500/800 and JetBrains Mono 400.
- Create: `src/styles/lina-theme.css`, the mapping below.
- Create: `src/components/ThemeSelect.astro` (renders nothing) and
  `src/components/ThemeProvider.astro` (an inline script that sets
  `document.documentElement.dataset.theme = 'light'`).
- Modify: `astro.config.mjs`: `logo: { src: './src/assets/lina-horizontal-ferro.svg', alt: 'LInA' }`;
  `customCss`: the six token files, then `fonts.css`, then `lina-theme.css`;
  `components: { ThemeSelect: …, ThemeProvider: … }`.

**Interfaces:**
- Consumes: the Task 1 config. Starlight's variable names: read them from the installed
  `node_modules/@astrojs/starlight/style/props.css`, never from memory.

Mapping (put it in one rule for `:root, ::backdrop, :root[data-theme='light'], [data-theme='light'] ::backdrop`,
so the light and dark selectors resolve to the same LInA values):

| Starlight role | LInA token |
| --- | --- |
| page background (`--sl-color-black` in light theme, `--sl-color-bg`) | `--surface-page` |
| nav, sidebar and inline-code backgrounds (`--sl-color-bg-nav`, `--sl-color-bg-sidebar`, `--sl-color-bg-inline-code`, lightest grays) | `--surface-panel` |
| hairlines (`--sl-color-hairline*`, mid grays) | `--border-hairline` / `--border-control` |
| body text (`--sl-color-white`, darkest grays, `--sl-color-text`) | `--text-body` |
| secondary text | `--text-muted` |
| accent / links (`--sl-color-accent`, `--sl-color-text-accent`) | `--accent-color` (ferro) |
| `--sl-color-accent-low` | `--surface-warm` (damasco) |
| `--sl-color-accent-high` | `--ferro-fundo` |
| `--sl-font` | `--font-sans` |
| `--sl-font-mono` | `--font-mono` |

Every value is a `var(--…)` from the LInA files. No literal colour appears in `lina-theme.css`.

- [ ] **Step 1:** Write `scripts/sync-lina.mjs` (Node stdlib; `fs.cpSync` / `copyFileSync`;
  `execFileSync('git', ['-C', src, 'rev-parse', '--short', 'HEAD'])`). Run
  `node scripts/sync-lina.mjs`. `git status --short` then lists exactly the files above, plus
  `SOURCE`.
- [ ] **Step 2:** Write `fonts.css`, `lina-theme.css` and the two component overrides. Edit the
  config.
- [ ] **Step 3:** `grep -nE '#[0-9a-fA-F]{3,8}\b|rgba?\(' src/styles/lina-theme.css src/styles/lina/fonts.css`
  → no output.
- [ ] **Step 4:** `npm test && npm run build` → pass.
- [ ] **Step 5:** `npm run preview`. In the built-in browser, screenshot `/lina-cim/pt-br/` and
  `/lina-cim/en/data/`. Expected: creme background, umbro text, ferro links and accent, nata
  sidebar, Outfit as the body font (check `getComputedStyle(document.body).fontFamily`), the LInA
  logo in the header, no theme toggle.
- [ ] **Step 6: Dark-preference check.** Emulate `prefers-color-scheme: dark` (resize_window
  `colorScheme: 'dark'`) and reload. `document.documentElement.dataset.theme === 'light'`, and the
  page background is still the creme value (`getComputedStyle(document.body).backgroundColor` →
  `rgb(250, 245, 198)`). Reset the emulation afterwards.
- [ ] **Step 7: Commit**
  ```bash
  git add scripts/sync-lina.mjs src/styles src/assets src/components astro.config.mjs
  git commit -m "feat(site): LInA tokens, fonts and logo as the Starlight theme"
  ```
- [ ] **Step 8:** The owner looks at the screenshots before merge. Merge `plan/03-site-skeleton`
  into `main` only with the owner's OK.

Deferred to later plans, on purpose: the GitHub Actions build/deploy workflow (plan 09, the first
time the repo exists on GitHub); how `components.json` reaches the site (plan 07); the glossary as
the terminology source (plan 06).
