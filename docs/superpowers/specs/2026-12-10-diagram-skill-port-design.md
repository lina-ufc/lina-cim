# Diagram skill and renderer ported from figure-system

Date: 2026-12-10. Status: approved by the owner on 2026-12-10.

## 1. Intent

The diagrams on the site are hand-placed SVG inside Astro components. Every coordinate is typed by
hand, so the rules of the site's diagram language (spec
[`2026-12-09-diagram-design-system.md`](2026-12-09-diagram-design-system.md)) hold only as far as each
drawing was careful: lines cross labels, spacing drifts, like nodes differ in size.

The owner's thesis work already solved this with **figure-system** (`_UNIPG/figure-system/`, Google
Drive): a renderer (`skills/figure/design-system/board.js`) whose primitives place nodes, groups and
connectors on a grid, plus a `/diagram` skill that fixes the procedure (content first, ask the format,
state the elements, build with primitives only, verify, learn from owner corrections).

This work brings both into lina-cim as an **independent copy**, adapted to the site. The site's palette,
glyphs and rules can then grow on their own without touching the thesis, the presentation or the master.

## 2. Goals, non-goals, anti-goals

Goals

1. A site renderer, ported from `board.js`, that draws the **2018 look** already specified for the site
   (hexagon server, tool circle, phase rectangle, output square, theory disc, data items, hatched
   container with tab, cyan flow, magenta output dots, grey relation dashes, open chevron).
2. A project skill `/diagram` adapted to the site: same procedure as the thesis skill, site paths,
   site checks, no LaTeX or PDF steps.
3. Each diagram is one `.mjs` script; its rendered SVG files are **committed** and inlined by Astro.
4. The `o-processo` cycle diagram (`CycleDiagram.astro`) redrawn through the new pipeline as the first
   worked example, replacing the hand-placed component.

Non-goals

- Syncing with figure-system (no `fs-pull`/`fs-push`, no `.figure-system` stamp). The copy diverges by
  design.
- Charts with data axes and maps.
- Redrawing the other seven diagrams in the first plan (they follow, one plan or batch each).
- Lucide and its network fetch. Icons, where a figure uses them, are Phosphor (regular weight), copied as
  SVG files into `src/diagrams/icons/` from `@phosphor-icons/core`; nothing is fetched at render time.

Anti-goals (failure even if it runs)

- Any change to `_UNIPG/figure-system/` or `phd_thesis2/`.
- A literal colour, stroke width or font size in an SVG: colours must stay CSS classes so dark mode and
  future palette changes keep working.
- Committed SVG that no longer matches its script (silently stale figure).
- Losing a link, a label in either locale, or the accessible name that the current components carry.

## 3. Constraints

- Stack: Astro + Starlight; tests `node --test` over `scripts/*.test.mjs` and `src/lib/*.test.mjs`;
  gate `npm test && npm run build`.
- The visual vocabulary, tokens, grid (8-unit base, canvases 768 × 432 and 432 × 432), connector rules
  (§4.1: ports, 4-unit gap, 16-unit lead, orthogonal 8-unit bends) and checklist (§8) of the 2026-12-09
  spec stay the source of truth. This work implements them in a renderer; it does not change them.
- `diagram.css` classes (`.dg-*`) carry every colour, stroke and type size; `Defs.astro` holds the hatch
  and arrowhead markers. Both are loaded site-wide.
- Bilingual: PT (default) and EN. Base path `/lina-cim`.
- figure-system lives on Drive; read it once to copy, never depend on it at build or test time.

## 4. Approaches considered

Look:

- **A. 2018 look built with the ported renderer** (chosen by the owner). Keeps the site's identity; the
  hexagon, hatch and the other §3 glyphs become renderer primitives.
- B. `board.js` look recoloured. Faster, closer to the thesis, but drops the identity the 2026-12-09
  spec settled.

Output:

- 1. Draw at site build (script imported by Astro, no files). Fewest moving parts, but no artefact to
  diff or review.
- **2. Committed SVG per locale** (chosen by the owner). A render command writes `<slug>.pt-br.svg` and
  `<slug>.en.svg`; Astro inlines the file. Diffable output, same workflow as the thesis. Cost: two
  files per figure and the risk of a stale render, handled by a test (§5.4).

Integration with figure-system:

- Synced consumer (rejected): couples the site to Drive and to the thesis rules.
- **Independent copy** (chosen): the owner can expand the skill and palette for the site only.

## 5. Design

### 5.1 Layout

```
src/lib/diagram/
  board.mjs          ← ported renderer (ES module), SETUP.web only
  board.test.mjs     ← primitive tests (node --test picks up src/lib/**? see 5.4)
src/diagrams/
  cycle.mjs          ← one script per figure: exports meta + draw(locale)
  cycle.pt-br.svg    ← committed render
  cycle.en.svg
  cycle.notes.md     ← owner tuning notes, when a figure gets them
src/components/diagrams/
  Diagram.astro      ← wrapper: inlines the SVG for the page locale, adds Legend
scripts/
  diagram.mjs        ← `npm run diagram [slug]`: renders one or all figures
  diagrams.test.mjs  ← re-renders every figure in memory, fails if a committed SVG differs
.claude/skills/diagram/
  SKILL.md           ← the site skill
  examples/README.md ← index of worked examples (the site figures themselves)
```

### 5.2 Renderer (`board.mjs`)

Ported from `board.js` (master copy at port time; record the figure-system commit in the header):

- Keep: the structure (`SETUP`, `span`, `node`, `group`, `conn`, `text`, `svg`), the rounded orthogonal
  path builder, the grid helpers, the guards that throw on rule breaks.
- Replace the thesis/presentation setups with one `SETUP.web` from the 2026-12-09 spec: unit 8, half
  step 4, canvases 768 × 432 / 432 × 432, type sizes from §2.4, node sizes from §2.5.
- Replace the node kinds with the §3 vocabulary: `server` (hexagon), `tool`, `bg`, `phase`, `output`,
  `theory`, `item` (variants view, geo, num), `decision`, `badge`, `link` (pill with `href`), `planned`
  modifier, `stack`. Groups: `box` (container with tab, optional hatch), `band`.
- Replace connector kinds with §4: `flow`, `flow--geo`, `out`, `rel`, `loop`, `planned`. Port and route
  logic comes from the existing `src/components/diagrams/shapes.mjs` (`port`, `link`, `GAP`, `LEAD`),
  which already encodes §4.1; it moves into the renderer and `connectors.test.mjs` follows it.
- Output emits **classes only** (`class="dg-server"`), never fill/stroke/font-size attributes. Marker and
  hatch ids are prefixed with the figure id, as `Defs.astro` does today.
- Drop: Lucide, pictograms, entity discs, animation tags, colour schemes, PDF.
- New check carried from the thesis skill: `text()` records each label's box (from a character-width
  table of Outfit and JetBrains Mono at the §2.4 sizes); `svg()` throws if any connector segment crosses a
  label box or a label leaves its node. This replaces the thesis `pdftotext -bbox` step with a check that
  runs in `npm test`.

### 5.3 Figure script

```js
// What it draws; source (page, or thesis figure with page); canvas; grid lines used.
import { SETUP, node, conn, group, svg } from '../lib/diagram/board.mjs';
export const meta = { id: 'cy', canvas: 'wide', legend: ['server', 'phase', 'theory', 'flow', 'rel', 'out'] };
const L = { 'pt-br': { aria: '…', /* labels, legend labels */ }, en: { /* same keys */ } };
export function draw(locale) { /* primitives only */ return svg(M, meta, L[locale].aria, body); }
```

Links resolve through `src/lib/href.mjs` with the base path, per locale, at render time.

### 5.4 Render, place, guard

- `npm run diagram` renders all figures; `npm run diagram cycle` renders one.
- `Diagram.astro` takes `slug`, picks `<slug>.<locale>.svg` through `import.meta.glob(..., { query: '?raw' })`,
  inlines it with `set:html` (inline, not `<img>`, so `diagram.css` and links work) inside the existing
  `.dg-figure` / `.dg-scroll` wrappers, and renders `Legend` from `meta.legend` with labels from the
  script's dictionary.
- `scripts/diagrams.test.mjs` imports every script, renders both locales in memory and compares with the
  committed files: a stale SVG fails `npm test`, with the message "run npm run diagram <slug>".
- The `test` script's globs must reach `src/lib/diagram/*.test.mjs` (add the glob).

### 5.5 The site skill (`.claude/skills/diagram/SKILL.md`)

Adapted from figure-system `skills/diagram/SKILL.md` and `skills/figure/SKILL.md`, merged into one file.

Kept from the thesis skill:

- Content first: read the page text and its sources; precision over completeness; ask when the source is
  ambiguous; a redraw keeps every element, relation, group and annotation.
- Ask the owner the format every time (horizontal, vertical, compact) with a recommendation, and which
  elements anchor the ends.
- State in chat, at most ten lines, the elements, relations, groups, type, canvas, the one colour meaning
  and the one highlight, before drawing.
- Build with primitives only; a missing primitive goes into `board.mjs` and the 2026-12-09 spec, never
  into one figure.
- Hard rules: no connector crosses a label; minimum straight run; icons optional, Phosphor only (§5.7); one colour meaning per
  figure; legend whenever more than one line kind or a colour meaning.
- Hard rule (owner, 2026-12-10): a label never leaves its node. A node grows to the next §2.5 size, or
  its text breaks onto two lines, until every line fits with padding. The renderer throws on any
  overflow. One exception: the halves of the split hexagon carry no text. They are named by labels
  beside them, so the hexagon keeps its server size. Those labels obey the no-crossing rule.
- Phase rectangles have rounded corners (owner, 2026-12-10): `--dg-r-phase` goes from 2 to 8 in
  `diagram.css`, and §2.2 of the 2026-12-09 spec changes with it.
- Hard rule (owner, 2026-12-10): every bend is rounded, branches included. A connector that branches
  off another leaves it with the same 8-unit rounded corner, never a square T.
- Variants as `<slug>-b.mjs`; winner takes the canonical name, loser deleted.
- Owner tuning notes in `<slug>.notes.md`; draft committed alone as `diagram draft: <slug>`; harvest of
  owner corrections into rules on request; generalising corrections go into the renderer, the spec and
  the skill in the same turn.

Learned on the first figure (owner, 2026-12-10), written into the skill:

- Source check before layout. For a redraw, read the authors' original figure and the text around it,
  and the owner's own redraw of it (the 2018 thesis) when one exists. When the topology is contested, ask
  for an advisory read and keep it in `records/`. Never turn a hub or a set of two-way links into a
  one-way ring, and never tie a tool to a phase unless the source does.
- The owner's arrangement is the default. Start from the owner's earlier drawing of the same figure;
  change it only where the content changes, and say why.
- Show, don't ask in prose. Show the current figure on the site first, then two or three quick sketches
  of the options (format, merge, icons) for the owner to pick from. Each later owner correction is a new
  sketch, not a description.
- Precision in the caption. When the redraw departs from the source (merged nodes, a new glyph), the
  caption says "Adaptado de", naming every source figure used.
- Merge duplicate entities. If the same thing (a database) appears as several nodes, propose one node
  that shows its parts (the split hexagon), and draw the flows between its parts.
- Every owner correction that generalises goes into the 2026-12-09 spec, `diagram.css` and this skill in
  the same turn. On 2026-12-10 those were: phases rounded, every bend rounded including branches, labels
  never leave their node, the split hexagon, and icons (§3.1 of that spec).

- One figure at a time (owner, 2026-12-10). Never draw or review several figures in one pass. Each figure
  goes through its own rounds: the current figure shown, sketches, an owner pick, the render, then
  fine-tune rounds on the site until the owner approves. Only then does the next figure start.

Changed for the site:

- Paths, canvases, units and checks of this spec and the 2026-12-09 spec; no PDF, LaTeX, `\gls`, Lucide.
- Verify: `npm run diagram <slug>`, `npm test`, then `npm run build` and one look in the preview browser
  at 1280 and 375 pixels (checklist §8 items 16–17 of the 2026-12-09 spec). The memory rule holds: the
  preview serves the build.
- Place: `<Diagram slug="…" />` in the `.mdx` page, both locales; caption in the page text, never
  repeating the legend.
- Examples: the site's own figures, indexed in `examples/README.md` (slug, type, rules it tested). The
  thesis examples are not copied; the skill names the master path as read-only inspiration.

### 5.6 First figure

`o-processo` (replaces `CycleDiagram.astro`), drawn with the new pipeline in both locales. The old
component is deleted once the owner approves the new render. The draft is committed alone
(`diagram draft: cycle`) before owner tweaks.

Content, settled with the owner on 2026-12-10 after an advisory read of the sources (Duarte et al. 2012,
fig. 1, p. 84; Moreira 2018, figs. 05 and 06, p. 69):

- **Arrangement:** Moreira 2018 fig. 05, kept. Hatched container "SIG / CAD" with a tab. AVALIAÇÃO at
  top centre, FORMULAÇÃO bottom left, GERAÇÃO bottom right.
- **Theories:** sintaxe espacial above avaliação; linguagem de padrões below formulação; gramática da
  forma below geração. Each on a short tether drawn as `.dg-rel` (grey dashes). Fig. 05
  drew magenta dots, but on the site magenta dots mean a one-off export (2026-12-09 spec §4, open point
  2), so the tether follows the site rule unless the owner rules otherwise.
- **Process links:** formulação → geração. Avaliação ↔ formulação and avaliação ↔ geração as two-headed
  links. These are fig. 1's program and plan going up and data coming down, merged as fig. 05 does.
- **Database:** one split hexagon below the container, replacing fig. 05's `dados` and `plano`. The left
  half, ink, is existing data; the right half, magenta, is produced data (fig. 06, after Beirão 2012a,
  p. 1127).
  - The existing half feeds formulação and avaliação from the left ("lê o contexto").
  - Geração writes to the produced half from the right ("atualiza o contexto").
  - A short dotted return from the produced half to the existing half carries "contexto da volta
    seguinte". This is an interpretation of p. 84, p. 93 and p. 101 of Duarte et al.; the produced data is
    re-read beside the existing data, never merged into it.
- **Not drawn:** platforms (QGIS, Grasshopper, Carcará). The page text covers them, and no phase is tied
  to a tool. Indicators, designer and stakeholders are not drawn either.
- **Connectors:** orthogonal with rounded bends (spec 2026-12-09 §4.1).
- **Caption:** "Adaptado de Duarte et al. (2012, fig. 1) e Moreira (2018, figs. 05 e 06)."
- **New glyph:** the split hexagon (existing/produced) is added to the vocabulary table of the
  2026-12-09 spec, to `diagram.css` and to the legend.
- **Page text:** the text must not call avaliação post-design, because Duarte et al. place it early
  (pp. 95, 99).

### 5.7 Icon test variant (`cycle-b`)

A second render of the first figure, same content and layout, to test whether icons help. The owner keeps
one after seeing both on the site (variants rule, §5.5).

- Phase tiles, left of the title, ground-coloured tile so no new colour meaning is added: formulação
  `clipboard-text` (the programme, p. 83), geração `git-fork` (alternative designs, p. 91; owner's
  choice), avaliação `ranking` (compares and ranks, p. 83). Phase boxes widen by one tile plus gap.
- Database halves, icon inside, side labels kept: existente `map-trifold`, produzido `compass-tool`.
- Connector marks in the line colour, no tile: `download-simple` on "lê o contexto", `upload-simple` on
  "atualiza o contexto".
- Theory discs keep text only.
- Thesis rule carried: an icon inside a node keeps at least 4 units clear of every text line.

## 6. Decided by the owner

- Independent copy, not a synced consumer (2026-12-10).
- 2018 look (A) (2026-12-10).
- Committed SVG per locale (2) (2026-12-10).
- Icon variant `cycle-b` with the §5.7 icons; geração `git-fork` (2026-12-10).
- First figure: fig. 05 arrangement, one split database, rounded bends, no platforms band (2026-12-10).
  Advisory record: `docs/superpowers/plans/2026-12-08-cim-site/records/12-cycle-figure-sources.md`.

## 7. Calls made in writing this spec (owner may overturn)

1. **`shapes.mjs` stays put in plan 1.** `board.mjs` imports `port`, `link`, `GAP`, `LEAD` from
   `src/components/diagrams/shapes.mjs`; the seven hand-placed diagrams keep importing it. It moves into
   `src/lib/diagram/` only when the last hand-placed diagram is redrawn.
2. **The redraw may move nodes and labels.** Content, relations, groups, annotations and links are
   fixed; coordinates are not. The label-crossing check is not loosened to fit the old drawing.
3. **Base path from one source.** `site.json` already holds `base` and `astro.config.mjs` reads it; the
   render script reads the same file, so a changed base re-renders and the stale test catches it.
4. **"Classes only" means no literal values.** `var(--dg-*)` in an attribute is allowed (markers and
   hatch in `Defs`, as today); a literal colour, width or size is not. The test greps for literals.
5. **EN page.** Both locale SVGs are rendered; only the PT page places the figure now. The EN page gets
   `<Diagram slug="cycle" />` when its translation lands.
6. **Plan 1 gates.** The PT page switches to `<Diagram>` in the draft commit; `CycleDiagram.astro` is
   kept until the owner approves the render, then deleted. Format and content of the first figure are
   settled (§5.6), so plan 1 needs no further owner gate before the draft.

## 8. Left to the builder

- Whether plan 1 stops after the renderer and skill or runs through the cycle draft in one sitting.
- How much of `board.js` survives verbatim versus rewritten for the new node kinds.
- The character-width table used for label boxes, and its tolerance.
- Whether `Legend.astro` and `Defs.astro` stay as they are or are folded into the renderer output.
- The remaining seven redraws: one figure per later plan, in the order the owner chooses.
