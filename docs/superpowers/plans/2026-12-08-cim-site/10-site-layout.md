# Plan 10 — Site layout and visual identity Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the plan 03 docs-style skeleton with the approved layout: one CIM header and
footer on every page, the "dirty CMYK" palette, a Ladybug-pattern home (render hero, what is CIM,
tools bento, framework diagram, cases timeline, two paths), a `/tools/` level with a Carcará front
page, and tools and cases kept as data so a new tool is one new entry.

**Architecture:** Approach A of the layout spec: Starlight stays. Its `Header`, `Footer` and `Hero`
components are overridden. Starlight sets `data-has-hero` on `<html>` when a page's frontmatter has
`hero`, and then skips the page title. The home uses that: its `hero` frontmatter makes the overridden
`Hero` render the CIM hero, and the header goes see-through only under `[data-has-hero]`. The home
sections are Astro components inside the `.mdx` body, opted out of markdown styles with
`not-content`. Splash pages (home, section fronts, tools index) have no sidebar; docs pages keep it.
Tools and cases are Astro content collections, one JSON file per entry, both locales in the same
file so the schema enforces them. UI copy goes through Starlight's own i18n collection
(`Astro.locals.t`). Pure helpers (`src/lib/*.mjs`) are tested with `node:test`.

**Tech Stack:** Astro 7.4 + `@astrojs/starlight` 0.43.2 (as merged in plan 03), `astro:assets`
`<Picture>` (sharp is installed), `astro/loaders` `glob`, `node:test`. No UI framework, no new npm
dependency.

**Spec:** `docs/superpowers/specs/2026-12-08-site-layout-design.md` (all of it; §6 is the design,
§8 the builder calls). Mockup: `docs/superpowers/specs/assets/2026-12-08-site-layout/home-mockup.src.html`
(markup lines 213–390, CSS 7–209, script 392–401). Base spec:
`docs/superpowers/specs/2026-12-08-cim-site-design.md` §8.2, §8.3, §8.8.

## Global Constraints

- Repo `~/Developer/lina-cim`, branch `plan/10-site-layout` from `main` (`2d7a397` or later).
  Commits `feat(site): …` / `build: …` / `docs: …`, ending with the Co-Authored-By line. Nothing
  pushed.
- Palette, exact hex (spec §6.1): magenta `#D60E4E`, magenta-deep `#A10B3C`, magenta-diagram
  `#EC2B7C`, cyan `#16B3D1`, cyan-deep `#078E98`, yellow `#E39C0D`, orange `#DD6C25`, ink `#373535`,
  gray `#737476`, gray-light `#BDB4AA`, page `#F2ECE4`, panel `#E5D9CC`, hairline `#DDD3C7`, control
  `#B9AFA4`. Tuning is allowed only toward the render and the diagram (Task 2 tunes the two that fail
  contrast). The render ramp is a data gradient only, never UI chrome.
- No other colours. No emoji. Icons: Phosphor only, vendored from
  `../lina-design-system/assets/icons/phosphor/` (MIT, LICENSE copied with them). Starlight's
  built-in UI icons stay where Starlight draws them.
- Fonts: Outfit and JetBrains Mono, already vendored. Forced light theme stays (plan 03).
- Base URL: only `site.json` knows the host and base. Every internal `href`/`src` goes through
  `localeHref` (Task 1) or `import.meta.env.BASE_URL`. `site.json` gains one key,
  `"repo": "https://github.com/lina-ufc/lina-cim"`, for the header and footer GitHub link.
- Locales: `pt-br` default, `en` second, same page tree (check stays in the build). UI strings in
  `src/content/i18n/pt-BR.json` and `src/content/i18n/en.json`, all keys prefixed `cim.`, the same
  key set in both (Task 1 makes a mismatch fail the build). PT copy is the mockup's, verbatim; EN is
  Claude's translation, flagged for owner review in the ledger.
- Owner-open placeholders ship as written in the mockup: `[nome]` (reachability tool name),
  `cor: [atributo]` (render colour). An unnamed tool links nowhere. Case pages are not created.
- Motion off under `prefers-reduced-motion: reduce` and below 860 px.
- Breakpoint: 860 px for the header nav collapse and the mobile hero.
- Gate: `npm test && npm run build`; browser checks through `preview_start` (`.claude/launch.json`).
- macOS and Windows: scripts use `node:path`/`node:fs`, no shell-only npm scripts beyond `&&`.

## Review Focus

1. **A link built without the base** works on `npm run dev` but 404s on Pages. Every task ends with
   the plan 03 grep: `grep -rhoE '(href|src)="/[^"]*"' dist | grep -v '"/lina-cim' | sort -u` prints
   nothing.
2. **A string key present in PT but not EN**: Starlight silently falls back to PT, so the EN site
   shows Portuguese. Pinned by `i18n key mismatch fails` (Task 1).
3. **A tool or case entry missing its `en` text**: must fail the build, not render blank. Pinned by
   the schema-break step in Task 1.
4. **Secondary text on the page colour below 4.5:1** (`gray`, `cyan-deep` as given fail). Pinned by
   `text tokens meet AA` (Task 2).
5. **The hero title over buildings** at widths between 860 and 1280 px, and the parallax running for
   reduced-motion users. Pinned by the 1024/1440/390 px and reduced-motion browser checks (Task 3).

---

### Task 1: Data layer — helpers, collections, UI strings, vendored assets

**Files:**
- Create: `src/lib/href.mjs`, `src/lib/href.test.mjs`, `src/lib/carcara.mjs`,
  `src/lib/carcara.test.mjs`, `scripts/sync-carcara.mjs`, `src/data/carcara-components.json`
  (generated), `src/content/tools/carcara.json`, `src/content/tools/reachability.json`,
  `src/content/cases/2017.json`, `2020.json`, `2022.json`, `2025.json`,
  `src/content/i18n/pt-BR.json`, `src/content/i18n/en.json`, `src/icons/**` (generated),
  `src/assets/lina-horizontal-creme.svg` (generated)
- Modify: `src/content.config.ts`, `scripts/check-locales.mjs`, `scripts/check-locales.test.mjs`,
  `scripts/sync-lina.mjs`, `package.json` (`test` script), `site.json`

**Interfaces:**
- Produces:
  - `localeHref(base: string, locale: 'pt-br'|'en', path = ''): string` — `'/lina-cim'` or
    `'/lina-cim/'`, `'en'`, `'tools/carcara/'` → `'/lina-cim/en/tools/carcara/'`; empty path →
    `'/lina-cim/en/'`. Never a double slash.
  - `switchLocale(pathname: string, base: string, to: 'pt-br'|'en'): string` — swaps the locale
    segment after the base; `'/lina-cim/pt-br/data/'` → `'/lina-cim/en/data/'`.
  - `groupCounts(components: {subcategory: string}[]): {subcategory: string, count: number}[]`,
    sorted by subcategory.
  - `compareKeys(pt: object, en: object): {missingInEn: string[], missingInPt: string[]}` exported
    from `scripts/check-locales.mjs`.
  - Collections `tools` and `cases` (`glob` loader, `**/*.json`), schema:
    - tools: `{ order: number, status: 'available'|'in-development', page?: string (locale-relative,
      e.g. 'tools/carcara/'), paper?: string, text: { 'pt-br': Loc, en: Loc } }`,
      `Loc = { name: string, summary: string, chips: string[] }`.
    - cases: `{ year: number, current: boolean, tool: reference('tools'), text: { 'pt-br': {title,
      line}, en: {title, line} } }`.
  - Collection `i18n`: `i18nLoader()` + `i18nSchema({ extend: z.record(z.string(), z.string()) })`
    or an explicit `z.object` — whichever Starlight 0.43 accepts for `cim.*` keys.
  - `src/icons/<weight>/<name>.svg` for exactly: `bold/buildings bold/database duotone/cube
    duotone/database duotone/flask duotone/graduation-cap duotone/magnifying-glass duotone/monitor
    duotone/stack duotone/target regular/books regular/github-logo regular/magnifying-glass
    thin/cube regular/list regular/caret-down` (the mockup's set plus menu and caret), plus
    `src/icons/LICENSE`.

- [ ] **Step 1: Write the failing tests**

`src/lib/href.test.mjs`: `localeHref('/lina-cim','en','tools/carcara/')` ===
`'/lina-cim/en/tools/carcara/'`; same with base `'/lina-cim/'`; `localeHref('/lina-cim','pt-br')` ===
`'/lina-cim/pt-br/'`; `localeHref('/','en','data/')` === `'/en/data/'`;
`switchLocale('/lina-cim/pt-br/data/','/lina-cim','en')` === `'/lina-cim/en/data/'`;
`switchLocale('/lina-cim/en/','/lina-cim/','pt-br')` === `'/lina-cim/pt-br/'`.

`src/lib/carcara.test.mjs`: synthetic `[{subcategory:'02.Q'},{subcategory:'01.M'},{subcategory:'02.Q'}]`
→ `[{subcategory:'01.M',count:1},{subcategory:'02.Q',count:2}]`; vendored file → counts sum to
`components.length` and there are 4 groups.

`scripts/check-locales.test.mjs`, test `i18n key mismatch fails`: `compareKeys({a:'',b:''},{a:''})`
→ `{missingInEn:['b'], missingInPt:[]}`; equal key sets → both empty.

- [ ] **Step 2: Run them, expect failure**

Change `package.json` `test` to `node --test "scripts/*.test.mjs" "src/lib/*.test.mjs"`.
Run: `npm test`. Expected: FAIL, modules/exports not found.

- [ ] **Step 3: Implement the helpers and the vendoring**

- `src/lib/href.mjs`, `src/lib/carcara.mjs` per the Interfaces.
- `compareKeys` in `scripts/check-locales.mjs`; its `main` also reads both i18n JSON files, prints
  `missing in en: <key>` / `missing in pt-br: <key>` and exits 1 on any mismatch.
- `scripts/sync-carcara.mjs`: copies `../carcara/docs/components.json` (or `argv[2]`) to
  `src/data/carcara-components.json`. Run it. (Plan 07 decides the final transport; this is the
  committed copy until then.)
- `scripts/sync-lina.mjs`: also copies the icon list above and `assets/icons/phosphor/LICENSE` into
  `src/icons/`, and `assets/logos/sand/lina-horizontal-creme.svg` into `src/assets/`. Run it; check
  `git diff --stat src/styles/lina` shows no token change (if it does, the design system moved:
  record it, keep the new files).

- [ ] **Step 4: Collections, strings, entries**

- `src/content.config.ts`: add `tools`, `cases`, `i18n` per the Interfaces.
- Tool entries: Carcará `order 1, status available, page 'tools/carcara/'`, PT text from the mockup
  tile (lines 264–273), chips `plugin Grasshopper · Rhino 8 · Windows + macOS`. Reachability
  `order 2, status in-development`, no `page`, `paper 'SIGraDi 2022'`, PT name `[nome] ·
  Alcançabilidade`, text from lines 274–280.
- Case entries from lines 353–356 (2025 `current: true`; 2022 `tool: reachability`, others
  `carcara`).
- `pt-BR.json`: every other visible PT string of the mockup (header, hero, argument, traits, tools
  section heads, the "Próximas ferramentas" tile, diagram labels and legend, cases heads, paths,
  footer, the 32-grid legend) under `cim.<section>.<item>` keys. `en.json`: same keys, translated.
- `site.json`: add `repo`.

- [ ] **Step 5: Verify, including the schema break**

Run: `npm test && npm run build`. Expected: all pass, `locales in sync: 11 pages`, build exit 0.
Then delete `text.en` from `reachability.json`, run `npm run build`: expected a content-schema error
naming `reachability`. Restore it. Delete one key from `en.json`, run `npm run build`: expected
`missing in en: <key>` and exit 1. Restore it.

- [ ] **Step 6: Commit**

```bash
git add package.json site.json scripts src/lib src/data src/content src/icons src/assets/lina-horizontal-creme.svg src/content.config.ts
git commit -m "feat(site): tools and cases collections, CIM strings and vendored icons"
```

---

### Task 2: Shell — palette, header, footer, information architecture

**Files:**
- Create: `src/components/Icon.astro`, `src/components/SiteHeader.astro`,
  `src/components/SiteFooter.astro`, `src/lib/contrast.test.mjs`,
  `src/content/docs/{pt-br,en}/tools/index.mdx`, `src/content/docs/{pt-br,en}/about/index.md`
- Move: `src/content/docs/{pt-br,en}/carcara/index.md` → `src/content/docs/{pt-br,en}/tools/carcara/index.md`
- Modify: `src/styles/lina-theme.css`, `astro.config.mjs`,
  `src/content/docs/{pt-br,en}/{approach,data,cases}/index.md` (frontmatter `template: splash`)

**Interfaces:**
- Consumes: `localeHref`, `switchLocale`, the `tools` collection, `cim.*` strings, `src/icons/**`,
  `site.json` `repo` (Task 1).
- Produces:
  - `<Icon name="duotone/database" size?: number class?: string />` — inlines the vendored SVG
    (`import.meta.glob('../icons/**/*.svg', { query: '?raw', import: 'default', eager: true })`);
    an unknown name throws at build time.
  - CSS custom properties `--cim-<token>` for every palette token (names as in Global Constraints,
    e.g. `--cim-magenta-deep`, `--cim-gray-light`), defined in `src/styles/lina-theme.css`.
  - Starlight overrides in `astro.config.mjs`: `Header: './src/components/SiteHeader.astro'`,
    `Footer: './src/components/SiteFooter.astro'` (Task 3 adds `Hero`).
  - Root class `cim-solid` on `<html>`, toggled by the header script when `scrollY > 40` on
    `[data-has-hero]` pages.

- [ ] **Step 1: Write the failing contrast test**

`src/lib/contrast.test.mjs`, test `text tokens meet AA`: read `src/styles/lina-theme.css`, collect
`--cim-<name>: #rrggbb`, compute WCAG contrast. Assert ≥ 4.5 for: ink/page, ink/panel, gray/page,
gray/panel, cyan-deep/page, magenta/page, page/magenta (button text), gray-light/ink, page/ink.

- [ ] **Step 2: Run it, expect failure**

Run: `npm test`. Expected: FAIL (no `--cim-*` yet).

- [ ] **Step 3: Palette and mapping**

Rewrite `lina-theme.css`: the `--cim-*` tokens, then the Starlight mapping moved onto them (page →
`--sl-color-bg`/`black`, panel → `gray-6/7`, `bg-nav`, `bg-sidebar`, inline code; hairline/control →
`gray-5/4` and hairlines; ink → text and `gray-1/2`; gray → `gray-3`; magenta → accent,
`accent-high` magenta-deep, `accent-low` panel). Keep the single light rule and `color-scheme: light`.
Run `npm test`: expected FAIL on gray and cyan-deep only. Darken each in lightness only, smallest
step that passes, and record old → new hex in the ledger.

- [ ] **Step 4: Header and footer**

- `SiteHeader.astro` (spec §6.3, mockup lines 213–228 and CSS): CIM tile + title (current locale)
  + other-language subtitle, linking to the locale home; nav Abordagem (`approach/`), Ferramentas
  (native `<details>` dropdown: each tool with a `page`, then "Todas" → `tools/`), Casos (`cases/`),
  Aprender (`<details>`: Dados `data/`, Banco de dados `setup/`, Exercícios `exercises/`, Glossário
  `glossary/`), Sobre (`about/`); right: Starlight's `Search` (import
  `virtual:starlight/components/Search`), PT | EN links via `switchLocale`, GitHub icon to `repo`.
  Below 860 px the nav becomes a `<details>` menu (Phosphor `list`). Open dropdowns close on outside
  click and Escape. Script: toggles `cim-solid` as above, passive listener.
- CSS: on `[data-has-hero]:not(.cim-solid)` the Starlight `.header` wrapper is transparent with no
  border; otherwise page colour, `backdrop-filter: blur`, hairline bottom.
- `SiteFooter.astro` (spec §6.4.7, mockup 374–390): render Starlight's default footer first
  (`@astrojs/starlight/components/Footer.astro`, keeps pagination), then the ink band: creme LInA
  logo, credit line, columns Aprender / Ferramentas / Sobre (links to existing pages; Equipe and
  Publicações → `about/`; an unnamed tool is plain text; GitHub → `repo`), CC BY 4.0, PT · EN.
  Full-bleed on pages without `[data-has-sidebar]`; inside the content column otherwise.
- `astro.config.mjs`: register both overrides; logo removed from Starlight config (the header no
  longer shows it); sidebar entry `section('carcara', …)` becomes
  `section('tools/carcara', 'Carcará', 'Carcará')`; other entries unchanged (`platforms` stays, as
  in base spec §8.2).

- [ ] **Step 5: Information architecture**

`git mv` both `carcara/index.md` to `tools/carcara/index.md`. Add `tools/index.mdx` (splash, title
Ferramentas / Tools, stub body until Task 4) and `about/index.md` (title Sobre / About, stub body
`Em construção.` / `Under construction.`) in both locales. Add `template: splash` to the approach,
data and cases index pages.

- [ ] **Step 6: Verify**

Run: `npm test && npm run build`. Expected: all pass, `locales in sync: 13 pages`, base grep empty.
`preview_start`, open `/lina-cim/en/data/` and `/lina-cim/pt-br/glossary/` at 1440 px: solid header
with CIM tile, nav, search opens, PT | EN switches to the same page in the other locale, both
dropdowns open/close (outside click, Escape), footer band in the column, sidebar present on the
glossary page. At 390 px: menu collapses, search and locale switch reachable. Console: no errors.
Screenshots to `records/10-screens/`.

- [ ] **Step 7: Commit**

```bash
git add -A src astro.config.mjs
git commit -m "feat(site): CIM header, footer, palette and the tools level"
```

---

### Task 3: Home

**Files:**
- Create: `src/components/home/Hero.astro`, `Argument.astro`, `ToolsBento.astro`,
  `FrameworkDiagram.astro`, `CasesTimeline.astro`, `Paths.astro`, `Home.astro`
- Modify: `src/content/docs/{pt-br,en}/index.mdx`, `astro.config.mjs` (`Hero` override)

**Interfaces:**
- Consumes: Task 1 helpers, collections and strings; `Icon`, `--cim-*` tokens (Task 2);
  `src/data/carcara-components.json` via `groupCounts`; `src/assets/render-fortaleza.png`.
- Produces: `<ToolsBento />` and `<CasesTimeline />` with no props (locale from
  `Astro.locals.starlightRoute.locale`), reused by Task 4. Every home section root carries
  `class="not-content"`.

- [ ] **Step 1: Hero** (spec §6.4.1, mockup 230–242)

Override registered in `astro.config.mjs`. Both `index.mdx` keep `template: splash` and get a
`hero:` frontmatter object with `title` (the locale's site title) so Starlight renders the override
and no page title. Render via `<Picture src={render} formats={['avif','webp']}
fallbackFormat="jpg" widths={[800, 1400, 2000, 2499]} sizes="94vw" loading="eager"
fetchpriority="high" alt=…>`. Full screen (`min-height: 100dvh`), pulled up under the fixed header,
render 94% wide bottom-left, title block in the upper-right with the panel halo, icon pills
(`bold/database`, `bold/buildings`), lede, "Comece aqui" → `exercises/`, researcher link →
`approach/`, credit pill with the ramp and `cor: [atributo]`. Parallax script ported from mockup
lines 395–400 (render 55% of scroll speed, title up at 25% and fading), disabled when
`prefers-reduced-motion: reduce` or `(max-width: 859px)` matches. Below 860 px: not full screen,
text above the render.

- [ ] **Step 2: Sections** (mockup 244–372)

- `Argument`: big line, paragraph, 2×2 traits with duotone icons.
- `ToolsBento`: Carcará tile (7 of 12 columns, two rows, ink) with status, summary, chips, the 32
  squares built server-side from `groupCounts` (colours per group in order: yellow, magenta, cyan,
  orange — mockup legend order 01–04), legend with per-group counts and the total, "Conhecer" →
  `page`. Other tools from the collection by `order`, linked only if `page` exists. Then the dashed
  "Próximas ferramentas" tile. No count is typed by hand.
- `FrameworkDiagram`: inline SVG ported from mockup lines 288–345 with `cim.diagram.*` labels and
  the legend. Nodes for a tool with a `page` are `<a>` to it. The Carcará tag under IVP stays (owner
  check pending, spec §9.2).
- `CasesTimeline`: from the `cases` collection sorted by year, `current` marked, chip = the
  referenced tool's name.
- `Paths`: student tile (magenta) steps → `approach/`, `data/`, `setup/`, `exercises/`; researcher
  tile (panel) steps → `approach/`, `approach/`, `cases/`, `tools/` (section fronts until chapters
  land, spec §8).
- `Home.astro` composes Argument, ToolsBento, FrameworkDiagram, CasesTimeline, Paths; both
  `index.mdx` bodies become `<Home />` only.

- [ ] **Step 3: Verify**

Run: `npm test && npm run build`. Expected: pass; base grep empty;
`find dist -name 'render-fortaleza*' -size +600k` prints nothing. `preview_start`, both locale
homes:
- 1440 and 1024 px: header see-through over the hero, solid after 40 px of scroll; title block never
  overlaps buildings (screenshot at the top and after 300 px of scroll); 32 squares, 6/9/7/10 in the
  legend; Carcará tile and diagram node open `tools/carcara/`; reachability tile and node are not
  links.
- 390 px: text above render, no parallax, header menu works.
- Reduced motion: the guard is in source, and at 390 px (same guard) `--py` on `.hero` stays unset
  after scrolling (`javascript_tool`): render does not move.
- EN home: no Portuguese UI string except proper names and the `[nome]` placeholder.
- Console: no errors. Screenshots to `records/10-screens/`.

- [ ] **Step 4: Commit**

```bash
git add src astro.config.mjs
git commit -m "feat(site): CIM home with render hero, tools bento, diagram, cases and paths"
```

---

### Task 4: Tools index and Carcará front page

**Files:**
- Create: `src/components/ToolFront.astro`
- Modify: `src/content/docs/{pt-br,en}/tools/index.mdx`,
  `src/content/docs/{pt-br,en}/tools/carcara/index.md` → `index.mdx`,
  `src/content/docs/{pt-br,en}/cases/index.md` → `index.mdx`

**Interfaces:**
- Consumes: `ToolsBento`, `CasesTimeline` (Task 3); `tools` collection; `groupCounts`.
- Produces: `<ToolFront id="carcara" />` — the per-tool front used by every future tool page.

- [ ] **Step 1: Pages**

- `tools/index.mdx`: section head strings + `<ToolsBento />`.
- `ToolFront`: name, status, summary, chips, `paper` when set, and for Carcará the component count
  per group from `groupCounts` with the plugin version from the vendored file's `pluginVersion`.
  Install, reference and exercises links arrive with plans 07–08; nothing is linked that does not
  exist.
- `tools/carcara/index.mdx`: `template: splash`, `<ToolFront id="carcara" />`.
- `cases/index.mdx`: `<CasesTimeline />` under the cases section head.
- The `.md` → `.mdx` renames happen in both locales in the same commit (the drift check counts
  `.md` vs `.mdx` as missing, plan 03 ledger).

- [ ] **Step 2: Verify**

Run: `npm test && npm run build`. Expected: pass, `locales in sync: 13 pages`, base grep empty.
Browser: `/lina-cim/pt-br/tools/`, `/lina-cim/en/tools/carcara/`, `/lina-cim/pt-br/cases/` at 1440
and 390 px: no sidebar, full-bleed footer, counts match the home, locale switch lands on the same
page. Screenshots to `records/10-screens/`.

- [ ] **Step 3: Commit**

```bash
git add src
git commit -m "feat(site): tools index, Carcará front page and cases timeline page"
```

---

## After the last task

Final branch review, ledger `records/10-site-layout-ledger.md` (versions, tuned hex values, EN copy
for owner review, open placeholders), `progress.md` updated, merge OK from the owner. Owner-open
items stay in spec §9 and `progress.md` "Open owner actions".
