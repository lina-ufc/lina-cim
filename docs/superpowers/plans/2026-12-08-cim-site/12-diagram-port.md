# Plan 12 — Diagram renderer, site skill and the cycle figure — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Port figure-system's `board.js` into a site renderer that draws the 2018 diagram language. Add a
render command that writes committed SVG per locale, a test that catches stale renders, a `Diagram.astro`
wrapper and a site `/diagram` skill. Then draw the `o-processo` cycle figure (`cycle`) and its icon variant
(`cycle-b`).

**Architecture:** `src/lib/diagram/board.mjs` exports pure string primitives that emit `.dg-*` classes
only; they record every label box and connector segment, and `svg()` throws on any overflow or crossing.
One `.mjs` script per figure in `src/diagrams/` exports `meta` and `draw(locale)`. `scripts/diagram.mjs`
writes `<slug>.<locale>.svg`. `Diagram.astro` inlines the file and renders the HTML legend.

**Tech Stack:** Node ESM, `node --test`, Astro + Starlight. No new dependency.

**Spec:** [`../../specs/2026-12-10-diagram-skill-port-design.md`](../../specs/2026-12-10-diagram-skill-port-design.md)
(approved 2026-12-10). The visual rules come from [`../../specs/2026-12-09-diagram-design-system.md`](../../specs/2026-12-09-diagram-design-system.md).
The source record for the figure is [`records/12-cycle-figure-sources.md`](records/12-cycle-figure-sources.md).
Master renderer, read-only, used once to copy from:
`~/Library/CloudStorage/GoogleDrive-eugeniomoreira@iaud.ufc.br/My Drive/_UNIPG/figure-system/skills/figure/design-system/board.js`
(record its `git -C <figure-system> rev-parse --short HEAD` in the `board.mjs` header).

## Global Constraints

- Never write to `_UNIPG/figure-system/` or `phd_thesis2/`.
- The SVG output carries no literal colour, stroke width, dash or font size. `var(--dg-*)` inside an
  attribute is allowed (markers, hatch); anything else is a `.dg-*` class.
- Unit 8, half step 4. Wide canvas is 768 wide; its height grows in steps of 8. Type sizes and node sizes
  follow the 2026-12-09 spec §2.4 and §2.5. Text is never below 13 units.
- Connectors follow §4.1: perpendicular at a port, 4-unit `GAP`, 16-unit `LEAD`, orthogonal. Every bend is
  rounded (8), branches included.
- A label never leaves its node. The split hexagon is the one exception: its halves are named by labels
  beside them.
- No connector segment crosses any label box.
- Phases use `rx` 8 (`--dg-r-phase`, already changed in `diagram.css`).
- Icons are Phosphor regular, from `@phosphor-icons/core@2`, copied into `src/diagrams/icons/` together
  with the MIT licence. Nothing is fetched at render or build time.
- Base path comes from `site.json` (`base`), the same file `astro.config.mjs` reads.
- Gate: `npm test && npm run build`. The preview serves the build, so run `npm run build` before any
  browser check.
- Commits stay in this repo. The draft is committed alone as `diagram draft: cycle`, with only the figure
  files staged.

## Review Focus

1. **A PT or EN label longer than its node** (e.g. "FORMULATION" in EN caps). `svg()` must throw and
   name the label, and must not emit a clipped SVG. Test in Task 1.
2. **A connector passing through a label beside it** ("lê o contexto" next to the vertical run). The
   crossing check must use the label's full box, letter-spacing included. Test in Task 3.
3. **A stale committed SVG after an edit to the script or to `site.json` base.** `npm test` fails and
   names the slug. Test in Task 4.
4. **Dark mode.** The inlined SVG has no literal colour, so `diagram.css` repaints it. Test in Task 4
   (grep for `#` hex / `rgb(` / `font-size=` / `stroke-width=` outside `<defs>`).
5. **Two diagrams on one page** (`cycle` and `cycle-b` in the review period). Ids are prefixed per figure
   (`cy`, `cb`), so the markers and the hatch do not collide. Test in Task 4 (no shared `id=` values
   between the two renders).

---

### Task 1: Renderer core — canvas, defs, text with label boxes

**Files:**
- Create: `src/lib/diagram/board.mjs`, `src/lib/diagram/metrics.json`, `scripts/font-metrics.mjs`
- Test: `src/lib/diagram/board.test.mjs`
- Modify: `package.json` (`test` glob gains `"src/lib/diagram/*.test.mjs"`)

**Interfaces:**
- Produces:
  - `export const M` — `{ u: 8, w: 768, fs: { title: 16, node: 15, text: 14, caps: 13, sub: 13, note: 13 } }`.
  - `export function textWidth(str: string, cls: string): number` — uses `metrics.json` and the class's
    size, weight and letter-spacing (caps: uppercase, +0.06 em; sub: mono, +0.02 em).
  - `export function canvas(id: string): Canvas`, where `Canvas` holds `{ id, parts: string[],
    labels: Box[], segs: Seg[] }`. Every primitive below takes `c: Canvas` first and pushes into it.
  - `export function text(c, x, y, str, cls, { anchor = 'middle', inside }: { inside?: Box }): void` —
    records the label box `{x0, y0, x1, y1, str}`. If `inside` is given and the box is not inside it with
    8 units each side, it records an error.
  - `export function svg(c, { h, aria, role = 'img' }): string` — emits
    `<svg class="dg dg--wide" viewBox="0 0 768 h" role aria-label>`, then `defs(c.id)`, then the parts.
    It throws `Error('diagram <id>: ' + errors.join('; '))` if any error was recorded.
  - `defs(id)` — same markup as `src/components/diagrams/Defs.astro` (hatch, `flow`, `out`, `rel`
    markers), plus a `loop` marker in `var(--dg-ink)`.
- Metrics: `scripts/font-metrics.mjs` reads `src/styles/lina/fonts/{Outfit-Regular,Outfit-Medium,Outfit-ExtraBold,JetBrainsMono-Regular}.ttf`
  (cmap format 4, `hmtx`, `head.unitsPerEm`). For each font it writes advance widths per em for U+0020–U+007E
  and the PT accented letters (á à â ã é ê í ó ô õ ú ç and their capitals) to `metrics.json`. Run it once
  and commit the JSON.

- [ ] **Step 1: Write the failing tests** in `board.test.mjs`:
  `textWidth('avaliação','dg-caps') === textWidth('AVALIAÇÃO','dg-caps')` (caps uppercases first); `textWidth('ab','dg-sub') === 2 * textWidth('a','dg-sub')`
  (mono); `svg()` on a canvas holding `text(c,40,40,'FORMULATION','dg-caps',{inside:{x0:0,y0:20,x1:60,y1:60}})`
  throws with `/FORMULATION/`; a label that fits returns a string that starts with `<svg class="dg dg--wide"`
  and contains `id="cy-hatch"` when the id is `cy`.
- [ ] **Step 2:** `node --test src/lib/diagram/board.test.mjs` → FAIL (module missing).
- [ ] **Step 3:** Write `scripts/font-metrics.mjs`, run it (`node scripts/font-metrics.mjs`), then
  implement the Task 1 interfaces in `board.mjs`. Header comment: ported from figure-system `board.js` at
  `<sha>`; site setup only.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5: Commit** `feat(diagram): renderer core with label boxes and overflow check`.

### Task 2: Node primitives — phase, theory, server, split server, container, icon

**Files:**
- Modify: `src/lib/diagram/board.mjs`, `src/styles/lina/diagram.css`, `src/components/diagrams/Legend.astro`
- Create: `src/diagrams/icons/` (7 SVGs + `LICENSE`)
- Test: `src/lib/diagram/board.test.mjs`

**Interfaces:**
- Consumes: `canvas`, `text`, `M` (Task 1); `hex` from `src/components/diagrams/shapes.mjs`.
- Produces (each returns its node geometry in `shapes.mjs` form, ready for `port()`):
  - `phase(c, cx, cy, label, { w = 144, h = 48, icon }): Rect`. `.dg-phase` rect with `.dg-caps` label
    `inside` it. With `icon`, a ground-coloured 32×32 tile sits at the left inside 8 units of padding,
    and the box widens by 40 so that the label keeps 4 units clear of the icon.
  - `theory(c, cx, cy, lines: string[], { r = 36 }): Circle`. `.dg-theory` disc and `.dg-note dg-on-dark`
    lines `inside` the disc's inscribed square.
  - `server(c, cx, cy, { r = 33 }): Hex`. `.dg-server`.
  - `splitServer(c, cx, cy, { r = 33, left, right, icons }): Hex`. Two half-polygons,
    `.dg-server--split-a` (ink) and `.dg-server--split-b` (magenta), with a 2-unit page-colour seam.
    `left` and `right` are labels placed beside the top vertices (`.dg-sub`, anchors end and start); they
    are recorded for the crossing check but are exempt from `inside`. `icons: [left, right]` draws icons
    in the halves' on-dark colour.
  - `box(c, x, y, w, h, tab, { hatch = true }): Rect`. `.dg-box` with the hatch fill
    `url(#<id>-hatch)` inset 8, and a tab of 16 high centred on the top edge with `.dg-sub` text.
  - `icon(c, name, x, y, size, cls)`. Inlines the `<path>` elements of `src/diagrams/icons/<name>.svg`,
    scaled from 256 to `size`, with `fill: currentColor` set through `cls`. The name is read from disk:
    a missing file throws.
- CSS (classes only; colours from existing tokens):
  - `.dg-server--split-a { fill: var(--dg-ink) }`, `.dg-server--split-b { fill: var(--dg-out) }`,
    `.dg-seam { stroke: var(--dg-surface); stroke-width: 2 }`.
  - `.dg-tile { fill: var(--dg-ground) }`; `.dg-icon { color: var(--dg-ink) }`,
    `.dg-icon--flow { color: var(--dg-flow) }`, `.dg-icon--on-dark { color: var(--dg-surface) }`.
- Legend: add glyph keys `split` (the split hexagon at legend size) and `loop` (a `.dg-loop` line).
- Icons: `clipboard-text`, `git-fork`, `ranking`, `map-trifold`, `compass-tool`, `download-simple`,
  `upload-simple`, fetched once with
  `curl -sL https://unpkg.com/@phosphor-icons/core@2/assets/regular/<name>.svg`, plus the package's
  `LICENSE`.

- [ ] **Step 1: Write the failing tests:**
  - `phase()` with label `'GERAÇÃO'` returns `{kind:'rect', w:144, h:48}`; with `icon:'git-fork'`, `w`
    is 184.
  - `splitServer()` output contains both half classes, and its side labels end up in `c.labels`.
  - `icon(c,'nope',…)` throws `/nope/`.
  - `theory(c,…,['linguagem','de padrões'])` passes `svg()`, and `['linguagem de padrões']` on a single
    line at `r=36` throws.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Fetch the icons; implement the primitives, the CSS and the Legend keys.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5: Commit** `feat(diagram): node primitives, split server, Phosphor icons`.

### Task 3: Connectors — conn, branch, crossing check

**Files:**
- Modify: `src/lib/diagram/board.mjs`
- Test: `src/lib/diagram/board.test.mjs`

**Interfaces:**
- Consumes: `port`, `link`, `LEAD`, `GAP` from `src/components/diagrams/shapes.mjs` (re-exported from
  `board.mjs`; `shapes.mjs` stays where it is).
- Produces:
  - `conn(c, kind, a: Port, b: Port, { via, heads = 'end', label, labelAt }): void`. `kind` is one of
    `flow | out | rel | loop`; heads are `'end' | 'both' | 'none'`, using the `<id>-<kind>` markers. The
    path comes from `link(a, b, {via})`. Every straight run of the route is recorded in `c.segs`. A
    `label` is placed with `text()` 6 units off the middle of the longest run, on the side given by
    `labelAt` (`'left'|'right'|'above'|'below'`).
  - `branch(c, kind, from: {x, y, nx, ny}, b: Port, opts)`. The same as `conn`, starting at a point on an
    existing run, so the turn off the parent line is rounded like any other bend.
  - `svg()` adds an error for every segment that intersects a label box, the box grown by 2 units:
    `'<kind> crosses "<label>"'`.

- [ ] **Step 1: Write the failing tests:**
  - A vertical `conn` through the box of a `text()` label makes `svg()` throw `/crosses "lê o contexto"/`.
  - The same `conn` with the label moved 8 units clear passes.
  - `branch()` from `{x:100,y:262,nx:0,ny:-1}` to the west port of a phase emits a path that contains a
    `Q` (rounded turn).
  - A `conn` whose leads are shorter than 16 throws (via `link`).
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** `npm test` → PASS; `node --test src/lib/connectors.test.mjs` still PASS.
- [ ] **Step 5: Commit** `feat(diagram): connectors, rounded branches, label-crossing check`.

### Task 4: Render command, stale test, Diagram.astro

**Files:**
- Create: `scripts/diagram.mjs`, `scripts/diagrams.test.mjs`, `src/components/diagrams/Diagram.astro`
- Modify: `package.json` (add `"diagram": "node scripts/diagram.mjs"`)

**Interfaces:**
- Consumes: figure modules `src/diagrams/<slug>.mjs` exporting
  `meta = { id, legend: { 'pt-br': [glyph, label][], en: [...] } }` and `draw(locale: 'pt-br'|'en'): string`.
- Produces:
  - `npm run diagram [slug]` writes `src/diagrams/<slug>.<locale>.svg` for both locales. With no slug it
    renders every `src/diagrams/*.mjs`.
  - `export async function renderAll(): Promise<Map<string, string>>` in `scripts/diagram.mjs`, keyed
    `<slug>.<locale>`, used by the test.
  - `<Diagram slug="cycle" />`. It reads the locale from `Astro.locals.starlightRoute.locale`, loads the
    raw SVG through `import.meta.glob('/src/diagrams/*.svg', { query: '?raw', import: 'default', eager: true })`
    and `meta` through an eager glob of `/src/diagrams/*.mjs`, and renders `.dg-figure` > `.dg-scroll` >
    `<Fragment set:html={svg} />` plus `<Legend id={meta.id} keys={meta.legend[locale]} />`.
- Links in a figure come from `localeHref(base, locale, path)`, with `base` read from `site.json`.

- [ ] **Step 1: Write the failing test** in `diagrams.test.mjs`. For every rendered key:
  - the committed file exists and equals the render, else fail with `run npm run diagram <slug>`;
  - outside `<defs>`, the SVG matches none of `/#[0-9a-f]{3,6}\b/i`, `/rgb\(/`, `/font-size=/` or
    `/stroke-width=/`;
  - the `id=` values of different slugs never repeat.
  With no figure yet, add a throwaway `src/diagrams/_probe.mjs` fixture (one phase) so the test has
  something to run on.
- [ ] **Step 2:** `npm test` → FAIL (no script, no committed SVG).
- [ ] **Step 3:** Implement `scripts/diagram.mjs` and `Diagram.astro`, then `npm run diagram`.
- [ ] **Step 4:** `npm test && npm run build` → PASS. Delete `_probe` and its SVGs, then rerun `npm test`
  → PASS (zero figures is valid).
- [ ] **Step 5: Commit** `feat(diagram): render command, stale-render test, Diagram wrapper`.

### Task 5: The cycle figure (draft)

**Files:**
- Create: `src/diagrams/cycle.mjs`, `src/diagrams/cycle.pt-br.svg`, `src/diagrams/cycle.en.svg`
- Modify: `src/content/docs/pt-br/approach/o-processo.mdx` (Panel at lines 60–65 only)

**Content:** spec §5.6, and nothing more.
- **Id:** `cy`.
- **Canvas:** 768 wide; height from the layout, in steps of 8.
- **Container:** `box` with tab "SIG / CAD" ("GIS / CAD" in EN), hatched.
- **Phases:** avaliação at top centre; formulação at bottom left; geração at bottom right.
- **Theories:** sintaxe espacial above avaliação; linguagem de padrões below formulação; gramática da
  forma below geração. Each tether is `rel`, with no head.
- **Process links:** formulação → geração `flow`. Avaliação ↔ formulação and avaliação ↔ geração, `flow`
  with `heads:'both'`, routed down from avaliação's south side with rounded bends.
- **Database:** `splitServer` below the container, with `left` "existente" / "existing" and `right`
  "produzido" / "produced".
- **Reading the context:** a `flow` from the west port of the left half runs left, then up to avaliação's
  west port. A `branch` from that vertical run goes to formulação's west port. Label "lê o contexto" /
  "reads the context".
- **Updating the context:** a `flow` from geração's east port runs right, then down to the right half's
  east port. Label "atualiza o contexto" / "updates the context".
- **Next round:** a `loop` from the produced half's south side to the existing half's south side, under
  the hexagon. Label "contexto da volta seguinte" / "context of the next round".
- **Legend:** `phase`, `theory`, `split`, `env`, `flow`, `rel`, `loop`.
- **`aria-label`:** say what the figure claims. Reuse `CycleDiagram.astro` lines 9–25 for the wording, minus
  the working-architecture layer.
- **Header comment:** the sources (Duarte et al. 2012, fig. 1, p. 84; Moreira 2018, figs. 05 and 06,
  p. 69), the record path, and the canvas and grid lines used.

- [ ] **Step 1:** Write `cycle.mjs` and run `npm run diagram cycle`. Iterate on coordinates until
  `svg()` stops throwing; fix by moving or resizing, never by loosening a check.
- [ ] **Step 2:** `npm test` → PASS.
- [ ] **Step 3:** In `o-processo.mdx`, replace `<CycleDiagram />` with `<Diagram slug="cycle" />` and fix
  the import. Change the last caption sentence to "Adaptado de Duarte et al. (2012, fig. 1) e Moreira
  (2018, figs. 05 e 06)." Drop the sentence about the working architecture if the Panel text still
  claims it. Keep `CycleDiagram.astro`; it is deleted after the owner approves.
- [ ] **Step 4:** `npm test && npm run build`. Open `/lina-cim/pt-br/approach/o-processo/` in the
  preview at 1280 and 375 px. Check:
  - the smallest text renders at 12 px or more at 1280 and 10 px or more at 375;
  - no label crosses a line;
  - nothing renders black in dark mode;
  - there are no console errors.
- [ ] **Step 5: Commit** only `src/diagrams/cycle.*`, as `diagram draft: cycle`. **Stop: owner rounds
  (see One figure at a time).** `o-processo.mdx` is
  untracked work of plan 06: leave its edit uncommitted and note it in the ledger.

### Task 6: The icon variant `cycle-b` (draft)

**Files:**
- Create: `src/diagrams/cycle-b.mjs`, `cycle-b.pt-br.svg`, `cycle-b.en.svg`
- Modify: `o-processo.mdx` (second Diagram under the first, `{/* CHECK: keep one of cycle / cycle-b */}`)

**Content:** spec §5.7.
- **Base:** import the layout from `cycle.mjs`. Export a `layout(c, locale, { icons })` there instead of
  copying it.
- **Id:** `cb`.
- **Phase icons:** formulação `clipboard-text`, geração `git-fork`, avaliação `ranking`.
- **Database:** `map-trifold` in the left half and `compass-tool` in the right half; the side labels stay.
- **Connector marks:** `download-simple` beside the read run and `upload-simple` beside the update run,
  both `.dg-icon--flow`, 16 units in size, recorded as label boxes so they obey the crossing check.

- [ ] **Step 1:** Refactor `cycle.mjs` to export `layout`, write `cycle-b.mjs`, and run
  `npm run diagram`. `cycle.*.svg` must come out byte-identical; `npm test` proves it.
- [ ] **Step 2:** `npm test && npm run build`, then look at both figures in the preview at 1280 and 375 px.
- [ ] **Step 3: Commit** `src/diagrams/cycle-b.*` and `src/diagrams/cycle.mjs` as `diagram draft: cycle-b`.

### Task 7: Site skill and examples index

**Files:**
- Create: `.claude/skills/diagram/SKILL.md`, `.claude/skills/diagram/examples/README.md`
- Modify: `CLAUDE.md` § 12 (one line: "Diagrams: `/diagram` skill, `.claude/skills/diagram/SKILL.md`")

**Content:** the skill follows spec §5.5 in full: what is kept from the thesis skill, what was learned
on the first figure, and what changed for the site. Its sections are: 1 Content first (source check,
owner's arrangement as default, show the current figure and sketches, ask the format, state the elements
in ten lines or fewer), 2 Build (primitives only; the hard rules quoted with their dates), 3 Verify
(`npm run diagram`, `npm test`, `npm run build`, preview at 1280 and 375), 4 Place (`<Diagram>`; the
caption names its sources, "Adaptado de" when the figure departs from them), 5 Report and learn
(variants, notes, draft commit, harvest, same-turn updates to the 2026-12-09 spec, `diagram.css`,
`board.mjs` and the skill). Frontmatter `description` triggers on any box-and-arrow figure for the site.
The index lists `cycle` and `cycle-b`: type, source, the rules they tested.

- [ ] **Step 1:** Write both files and the `CLAUDE.md` line.
- [ ] **Step 2:** Check that every path the skill names exists (`ls`), and that `npm test` passes.
- [ ] **Step 3: Commit** `docs(diagram): site /diagram skill and examples index`.

## One figure at a time (owner, 2026-12-10)

Figures are never batched. Tasks 1–4 and 7 build the tool and run without the owner; tasks 5 and 6 are
**owner rounds**, not autonomous steps:

- Task 5 stops after its draft commit. The owner reviews `cycle` on the site, and each correction is one
  round: edit, `npm run diagram cycle`, rebuild, show the owner. Rules that generalise go into the
  2026-12-09 spec, `diagram.css`, `board.mjs` and the skill in the same round. Task 5 is done when the
  owner approves `cycle`.
- Task 6 starts only after that approval, and runs the same rounds for `cycle-b` until the owner picks one
  of the two. Then the loser and `CycleDiagram.astro` are deleted.
- The other seven site diagrams are redrawn one per later plan, each with the same rounds: sketches in
  chat first, then the render, then fine-tuning. Order: the owner chooses one at a time.
