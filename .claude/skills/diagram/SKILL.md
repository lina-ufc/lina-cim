---
name: diagram
description: Use whenever a conceptual box-and-arrow figure is to be drawn, redrawn, reoriented or restyled for the lina-cim site, even when the owner does not type /diagram: process or cycle, architecture, data model, hub, hierarchy, taxonomy, decision, or a sketch to turn into a figure. Builds it with the site's renderer (src/lib/diagram/board.mjs) as one script per figure, and places it with the Diagram component. Not for charts with data axes, maps or tables.
---

# Diagram

Rulebook: `docs/superpowers/specs/2026-12-09-diagram-design-system.md` (tokens §2, glyphs §3, lines §4, grid §5, checklist §8). Port design and the reasons behind this skill: `docs/superpowers/specs/2026-12-10-diagram-skill-port-design.md`. Worked examples: `examples/README.md`. The thesis skill this adapts lives in `figure-system/skills/diagram/` on the owner's Drive; read it for inspiration only, never write there.

Charts with data axes and maps are not drawn here.

## One figure at a time

Never draw or review several figures in one pass (owner, 2026-12-10). Each figure goes through its own rounds: the current figure shown, sketches, an owner pick, the render, then fine-tune rounds on the site until the owner approves. Only then does the next figure start. The owner chooses the order.

## 1. Content first

1. Read the page text the figure belongs to and the sources it names. For a redraw, read the authors' original figure and the text around it, and the owner's own redraw of it (the 2018 thesis) when one exists. When the topology is contested, ask for an advisory read and keep it in `docs/superpowers/plans/2026-12-08-cim-site/records/` (example: `12-cycle-figure-sources.md`). Never turn a hub or a set of two-way links into a one-way ring, and never tie a tool to a phase unless the source does.
2. The owner's arrangement is the default. Start from the owner's earlier drawing of the same figure and change it only where the content changes; say why.
3. Look for a ready piece first: a primitive in `board.mjs`, or a figure in `src/diagrams/` that already draws something similar. Copy it; never redraw by hand what exists. Read the nearest example in `examples/README.md`.
4. Show, don't ask in prose. Show the current figure on the site first, then two or three quick sketches of the options (format, merge, icons) for the owner to pick from. Every later owner correction is a new sketch, not a description.
5. Ask the format every time, before drawing: horizontal (main flow left to right), vertical (top to bottom), or compact (no dominant flow). Give a recommendation with one line of reason, and ask which elements anchor the ends. Canvas is 768 × 432 or 432 × 432 (§5.1).
6. State in chat, at most ten lines: the elements, relations and groups, each traced to a source; the type, the canvas, the format chosen, the one colour meaning, the one highlight or none.
7. Precision over completeness: draw only what the source states. An ambiguous claim in the source: ask before drawing. A redraw keeps every element, relation, group, annotation and link the existing figure carries; when one does not fit, change the layout or ask, never drop it silently. Coordinates may move, content may not.
8. Merge duplicate entities. If the same thing (a database) appears as several nodes, propose one node that shows its parts (the split hexagon) and draw the flows between its parts.

## 2. Build

One script per figure: `src/diagrams/<slug>.mjs`, exporting `meta` (id, canvas, legend keys per locale) and `draw(locale)`. Header comment: what it draws, source (page, or thesis figure with page), canvas, grid lines used. Labels live in a per-locale dictionary with the same keys in `pt-br` and `en`. Links go through `src/lib/href.mjs` with the base path.

Draw only with the primitives exported by `src/lib/diagram/board.mjs`: `canvas`, `text`, `svg`, `phase`, `theory`, `server`, `splitServer`, `box`, `band`, `item`, `icon`, `conn` (`branch` is its alias for connectors that leave another connector), `port`, `link`. A missing primitive or option goes into `board.mjs` and the 2026-12-09 spec, never into one figure. Connector paths are never hand-written. Output is classes only (`dg-*`), no literal colour, width, dash, radius or font size; ids are prefixed with the figure id.

Hard rules, kept with their dates (the renderer throws on the first three):

- No connector crosses a text label (thesis rule, 2026-10-22). Every connector segment clears every label box.
- A label never leaves its node (owner, 2026-12-10). The node grows to the next §2.5 size, or the text breaks onto two lines, until every line fits with 8 units to spare each side. The one exception is the split hexagon: its halves carry no text and are named by labels beside them, which obey the no-crossing rule.
- Minimum straight run (thesis rule, 2026-10-22): the first and last 16 units of a connector are straight, on the node's normal, and the arrowhead never sits on a bend. Connected nodes are at least 32 units apart.
- Every bend is rounded, branches included (owner, 2026-12-10): 8-unit corners, never a square T.
- Phase rectangles have rounded corners (owner, 2026-12-10): `--dg-r-phase` is 8.
- Connectors meet nodes perpendicular, at a port, with a 4-unit gap (§4.1, owner, 2026-12-09).
- One colour meaning per figure, named in the legend. Solid line is flow, dashed grey a non-flow relation, dotted magenta a one-off export. Legend whenever there is more than one line kind or a colour meaning (§5.5).
- Icons are optional and never replace a label (owner, 2026-12-10, §3.1): Phosphor regular, copied as SVG into `src/diagrams/icons/`, never fetched at render time; chosen for what the node does in the source (record reason and page in the script); one per node; at least 4 units clear of every text line; theory discs keep text only.
- Nodes and box edges on the 8-unit grid; like nodes the same size; the figure has an axis.

## 3. Verify, cheapest first

1. `npm run diagram <slug>` renders both locales. A label crossing or overflow fails here.
2. `npm test`: re-renders every figure in memory and fails on a stale committed SVG, a literal value, or a connector or label break.
3. `npm run build`, then look in the preview browser. The preview serves the build, so build before every browser check. Check at 1280 px (smallest text 12 px or more) and at 375 px (smallest text 10 px or more, the drawing scrolls inside its panel, the page does not scroll sideways).
4. Walk the checklist, §8 of the 2026-12-09 spec, against the render.

## 4. Place

- `<Diagram slug="<slug>" />` in the `.mdx` page, for each locale whose page exists. The component inlines `src/diagrams/<slug>.<locale>.svg` and renders the legend from `meta.legend`.
- Caption in the page text, never repeating the legend. It names its sources. When the redraw departs from them (merged nodes, a new glyph), it says "Adaptado de" (EN: "Adapted from") and names every source figure used, with page.
- The text around the figure must agree with what is drawn.
- A superseded hand-placed component is deleted only when the owner approves the new render.
- Gate: `npm test && npm run build`.

## 5. Report and learn

- Report: slug, script and SVG paths, and at most five choices for the owner to check.
- Variants: when the owner asks for an alternative, write it as `<slug>-b.mjs` (then `-c`), place it right after the first, and keep one. Once the owner chooses, the winner takes the canonical name and the loser's script, SVGs and placement are deleted.
- Owner tuning notes: when the owner fine-tunes a figure over several rounds, write the rules into `src/diagrams/<slug>.notes.md` and point to it from the script header. Any later port of that figure reads the notes first.
- Commit the draft alone before the owner tweaks it: stage only the figure's files, message `diagram draft: <slug>`. The owner's later commits on those paths are the feedback.
- When the owner asks for a harvest: diff each `diagram draft:` commit against the current file, list the changes the owner made more than once, and propose at most ten rules for approval.
- An owner correction that generalises goes into the right place in the same turn: the 2026-12-09 spec when it is a rule, `src/styles/lina/diagram.css` when it is a token or glyph, `board.mjs` when it is code, this skill when it changes a step, and `examples/README.md` when a figure tested a new rule.
