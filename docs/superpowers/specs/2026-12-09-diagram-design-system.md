# Diagram design system

Date: 2026-12-09. Status: draft for the owner's review; applied to the five diagrams on the site
(record: [`../plans/2026-12-08-cim-site/records/diagram-review.md`](../plans/2026-12-08-cim-site/records/diagram-review.md)).

Sources:

- Moreira, *Modelando a percepção* (UFC, 2018): all 35 figures were viewed from the PDF, the 17 diagrams
  closely. Inventory: [`../plans/2026-12-08-cim-site/records/diagram-language-thesis.md`](../plans/2026-12-08-cim-site/records/diagram-language-thesis.md).
- The site palette, [`2026-12-08-site-layout-design.md`](2026-12-08-site-layout-design.md) §6.1, and the
  `--cim-*` variables in `src/styles/lina-theme.css`.

Code: tokens and classes in `src/styles/lina/diagram.css`; shared parts in
`src/components/diagrams/{Defs,Legend}.astro` and `shapes.mjs`.

## 1. Principles

### 1.1 What the thesis language is

The thesis draws every diagram with three hues on white. Cyan carries information that flows. Magenta
marks what leaves the system or stands apart from the flow: outputs, geometry, theory. Near-black
carries structure: servers, outlines, final products. Greys group things. Yellow and orange appear only in
the data ramp of maps and in 3D context buildings, never as diagram structure.

Shapes are few and flat: hexagon, circle, rectangle, square, disc, rounded chip. The one texture is a
fine 45° hatch that means "inside this software". Arrowheads are open chevrons. Lines are straight or
orthogonal with rounded elbows in dense figures (07, 25, 26, 27) and smooth S-curves in sparse ones (05).
Processes read left to right, hierarchies top-down. Nearly every figure has a legend drawn with the same
glyphs.

Measured from the PDF (figures are embedded as 300 ppi rasters, so these are samples, not vector values):

| Role | Thesis | Site token |
| --- | --- | --- |
| ink | `#231F20` | `--cim-ink` `#373535` |
| flow cyan | `#12B1D1` | `--cim-cyan` `#16B3D1` |
| magenta | `#EC086C` to `#EA1D76` | `--cim-magenta-diagram` `#EC2B7C` |
| chip grey | `#656262` | `--cim-gray` `#606062` |
| hatch | `#C5BEC3` on white | `--cim-control` on `--cim-panel` |

Stroke weights in the print: node outline about 1.4 pt, flow line about 1.1 pt, container outline about
0.4 pt, hatch lines about 0.3 pt at a 2.3 pt pitch. The ratio kept here is node = flow, container = half.

### 1.2 What changes for the web

1. **One meaning per shape and per line.** The thesis reuses the hexagon for server and for test, the
   circle for tool and for list, and broken magenta lines for three different things; each figure's legend
   sorts it out. On the site a reader meets the diagrams in any order, so the vocabulary in §3 and §4 is
   fixed across the whole site.
2. **No rotated or curved text.** Figure 03 rotates its labels and figure 07 sets the container name on
   an arc. Labels here are always horizontal; a container is named in a tab on its top edge.
3. **Colour is never the only signal.** Every line type differs from the others by dash pattern as well
   as hue, and a line that carries typed data starts at a data item of that type.
4. **A minimum label size.** No label is drawn smaller than 13 units, and no label renders below 10 CSS
   pixels (§6). Figure 04 of the thesis, at about 6 pt, is the counter-example.
5. **Text contrast.** Text on a filled glyph meets WCAG AA (4.5:1): page colour on ink, on `--cim-gray`,
   on `--cim-magenta` and on `--cim-magenta-deep`. The brighter `--cim-magenta-diagram` is for lines only.
6. **The legend is HTML,** beside the figure when there is room and below it otherwise, so it stays
   readable when the drawing scales.
7. **Dense figures are split or layered,** not shrunk. More than about 16 nodes or any unavoidable line
   crossing is a sign the figure needs two panels or an interactive version.
8. **The page face replaces the thesis slab serif.** Outfit for labels, JetBrains Mono for data, file
   and code names and for secondary lines. Only weights 400, 500 and 800 are vendored; a request for 700
   silently renders as 800.

## 2. Tokens

All lengths are SVG user units. The canvas widths in §5 are chosen so that one unit is close to one CSS
pixel on a desktop panel.

### 2.1 Colour roles

| Token | Value | Role |
| --- | --- | --- |
| `--dg-ink` | `--cim-ink` | structure: servers, outputs, node outlines, decisions, loops |
| `--dg-muted` | `--cim-gray` | secondary text, relation lines, view chips, data-item outline |
| `--dg-surface` | `--cim-page` | node fill, text on a dark fill |
| `--dg-ground` | `--cim-panel` | the panel behind a diagram, group bands, label tabs |
| `--dg-outline` | `--cim-gray-light` | container outline, rules |
| `--dg-hatch` | `--cim-control` | hatch, planned items |
| `--dg-flow` | `--cim-cyan` | continuous flow, background applications |
| `--dg-flow-text` | `--cim-cyan-deep` | cyan text, alphanumeric data fill, badges |
| `--dg-out` | `--cim-magenta-diagram` | discontinuous flow, geometry (lines and fills without text) |
| `--dg-accent` | `--cim-magenta` | magenta fill that carries text: theory discs |
| `--dg-accent-text` | `--cim-magenta-deep` | link pill, magenta text |

`--cim-yellow` and `--cim-orange` stay reserved for data ramps and charts. No new `--cim-*` colour was
needed.

### 2.2 Strokes, dashes, radii

| Token | Value | Use |
| --- | --- | --- |
| `--dg-sw-node` | 2 | outline of tools and phases |
| `--dg-sw-flow` | 2 | flow lines, loops |
| `--dg-sw-minor` | 1.5 | background applications, data items, relations |
| `--dg-sw-hair` | 1 | container outline, bands, rules, leader lines |
| `--dg-dash-out` | `0.1 6`, round caps, width 2.5 | round dots: discontinuous flow |
| `--dg-dash-rel` | `6 4` | relation that is not a flow |
| `--dg-dash-loop` | `2 4` | loop |
| `--dg-dash-planned` | `3 3` | planned, not implemented |
| `--dg-r-phase` | 8 | phase rectangle (owner, 2026-12-10: phases are rounded) |
| `--dg-r-output` | 2 | output square |
| `--dg-r-item` | 8 | data item |
| `--dg-r-box` | 8 | container, band |

The hatch is a 6-unit pattern rotated 45° with a 1.25-unit line in `--dg-hatch`. The server hexagon gets
rounded corners from a 6-unit round-joined stroke in its own colour, so its drawn radius is `r + 3`.

### 2.3 Arrowhead

One open chevron, as in the thesis: 12 × 12 units in user space (it does not grow with the line weight),
path `M3,1.5 L11,6 L3,10.5`, stroke 2, round caps and joins, tip at the end of the line, `orient="auto-start-reverse"`
so the same marker serves both ends. One marker per line colour: `flow`, `out`, `rel`.
A two-way flow is one line with a head at each end. A connection needs at least 32 units of length to
hold two heads.

### 2.4 Type

| Class | Size / weight | Face | Use |
| --- | --- | --- | --- |
| `.dg-title` | 16 / 800, −0.01em | sans | column or part heading inside a figure |
| (default) | 15 / 500 | sans | node name |
| `.dg-text` | 14 / 400 | sans | item in a list, text on a chip |
| `.dg-caps` | 13 / 800, +0.06em, upper case | sans | phase name, group title |
| `.dg-sub` | 13 / 400, +0.02em | mono | second line of a node, container tab, technical name, line label |
| `.dg-note` | 13 / 400 | sans | free note, text on a theory disc |

Modifiers: `.dg-on-dark` (page colour on a dark fill), `.dg-cool` (cyan text of a background application),
`.dg-halo` (a ground-coloured outline behind text that sits on hatch or crosses a line).
13 units is the floor. Text is sentence case; upper case only through `.dg-caps` or in a container tab.

### 2.5 Spacing

The base unit is **8**. Node centres, box edges and canvas sizes sit on multiples of 8; half-steps of 4
are allowed for circle radii and for elbows. Text baselines are the one exception: a single 15-unit line
centred in a node sits at `cy + 5`, two lines at `cy − 1` and `cy + 16`.

| Element | Size |
| --- | --- |
| tool circle | r 40 (r 44 when it holds two lines) |
| background application | r 28 |
| server hexagon | r 33 (drawn 36) beside tools; r 69 (drawn 72) as a hub |
| phase | 144 × 48 |
| data item | height 32; 56 with a second line; width to fit the longest label plus 12 each side |
| view chip | 80 × 32 |
| output square | 56 × 56 |
| theory disc | r 36 |
| link pill | 72 × 24, 12 units below its node |
| legend key | 28 × 20 (HTML) |
| gap between connected nodes | 32 or more |
| container | hatch inset 8 from the outline; 32 from outline to the nodes inside |
| container tab | 16 tall, centred on the top edge, 8 of padding each side of the text |
| outer margin | 8 or more |

## 3. Glyph vocabulary

One meaning per shape. A diagram uses the class; it never restyles the shape.

| Glyph | Class | Meaning |
| --- | --- | --- |
| hexagon, point up, ink fill | `.dg-server` | a server or database: data at rest |
| circle, ink outline | `.dg-tool` | a tool or application the user operates |
| smaller circle, cyan outline | `.dg-bg` | an application that runs in the background (VPN, driver) |
| rectangle, ink outline, caps label | `.dg-phase` | a phase or process step |
| square, ink fill | `.dg-output` | an output: plan, file, product |
| disc, magenta fill | `.dg-theory` | a supporting theory |
| rounded rectangle | `.dg-item` | a data item: a table group, a column, a model, a data structure |
| … grey fill | `.dg-item--view` | a view of the data: map, chart, 3D |
| … magenta fill | `.dg-item--geo` | geometry |
| pill, panel-tint fill, no outline | `.dg-opt` (`option()`) | one of an open set of alternatives, such as the theories a stage may choose; the last pill "…" keeps the set open (owner, 2026-12-11) |
| … deep-cyan fill | `.dg-item--num` | alphanumeric data |
| diamond, ink fill | `.dg-decision` | a decision or test |
| outline, rounded, with tab | `.dg-box` | a container |
| hatch inside a container | `url(#<id>-hatch)` | "inside this software environment" |
| flat band in the ground colour | `.dg-band` | a grouping: schema, category, institution |
| two offset copies behind a glyph | (repeat the glyph at +8, +16) | a stack: many of the same; only the front one is labelled, "1…n" |
| numbered circle, deep cyan | `.dg-badge` | an annotation, tied to a numbered list in HTML |
| pill, deep magenta, mono label | `a.dg-link` | a link to a tool or application page; the only interactive glyph |
| any glyph with a dashed light outline | `.dg-planned` | planned, not implemented |
| hexagon split on its vertical axis, left half ink, right half magenta | `.dg-server--split` | one database holding existing data (left) and data produced by the project (right), kept apart (Moreira 2018, fig. 06, after Beirão 2012a, p. 1127). The halves carry no text; they are named by labels beside them, or by an icon inside each half (§3.1). Produced data returning as next round's context is a short dotted `.dg-loop` under the hexagon, from right half to left half. |

How the thesis clashes are settled:

| Clash in the thesis | Here |
| --- | --- |
| hexagon = server (fig 07) and test (fig 27, 32, 35) | hexagon is the server; a test is a diamond |
| circle = tool (07) and list (27) | circle is a tool; a list is a stack of data items |
| cyan circle = background application (07) and list (27) | background application only |
| black square = plan (05), black rounded square = context update (05), black chip = shapefile (25) | one glyph: an output |
| dashed outline = analytical procedure (06) and construction guide (20) | dashed outline means planned; a procedure is a phase |
| grey chip = view (07) and used data (25, 26) | a data item; grey fill is a view of data, an unused item keeps the plain outline |
| hatched circle as container with a curved name (07) | a rounded container with a tab, so the circle stays a tool |

### 3.1 Icons (owner, 2026-12-10)

Icons are optional and never replace a label. When a figure uses them:

- Phosphor, regular weight, copied as SVG into `src/diagrams/icons/` from `@phosphor-icons/core`; never
  fetched at render time. Chosen for what the node does in the source, not for what it looks like (record
  the reason and page in the figure script).
- On a node: a tile with the ground colour, at the left of the title, inside the box; the box widens by the
  tile plus one gap. At least 4 units of clear space between the icon and every text line.
- In a split-hexagon half: the icon in the half's text colour, no tile.
- On a connector: the icon in the line's colour, no tile, beside the straight run, never on a bend.
- An icon adds no colour meaning; one icon per node; the same icon never stands for two things in a figure.
- Theory discs keep text only.

## 4. Line semantics

| Line | Class | Meaning |
| --- | --- | --- |
| solid cyan, chevron | `.dg-flow` | continuous flow: information moves live between the two ends |
| solid magenta, chevron | `.dg-flow.dg-flow--geo` | a flow that carries geometry (algorithm diagrams); starts at a geometry item |
| solid cyan from a deep-cyan item | `.dg-flow` | a flow that carries alphanumeric data; starts at an alphanumeric item |
| round magenta dots, chevron | `.dg-out` | discontinuous flow: an export made once, not kept in sync |
| dashed grey, chevron optional | `.dg-rel` | a relation that is not a flow: structures, derives from, is supported by, has the same structure as |
| dotted ink | `.dg-loop` | a loop back to an earlier step |
| dashed light outline or line | `.dg-planned` | planned, not implemented |
| thin grey, no head | `.dg-rule` | divider or leader line |

Solid means flow, and only flow. A line that states how two things relate, without anything travelling,
is dashed grey. The three broken patterns differ in rhythm (round dots, long dashes, short squares) and in
colour, so each survives without the other.

Routing:

- Straight when the two nodes share a row or a column.
- Otherwise an elbow with 8-unit rounded corners in technical figures (eight nodes or more, or parallel
  runs), and an S-curve in sparse conceptual figures. One figure uses one of the two.
- No diagonal straight lines. No crossings; if one cannot be avoided, the figure is too dense (§1.2, 7).
- A line label sits beside the line in `.dg-sub`, never rotated, with `.dg-halo` if it lies on hatch.

### 4.1 Connectors: how a line meets a node (owner, 2026-12-09)

Every connector arrives at, and leaves, a node **perpendicular to the node's edge**. This is a hard rule.

- **Ports.** A line attaches only at a port. Rectangles and data items: the midpoint of a side, or points
  spread evenly along it, at least 16 units apart and at least 8 units from a corner. Circles: the four
  compass points only. Server hexagon (pointy top): east and west meet the vertical flat sides; north and
  south meet the vertices on the symmetry axis. A line never ends at a corner.
- **Gap.** The line ends `GAP` = 4 units before the outline, so the arrow tip never touches or overlaps
  the stroke. A line without a head keeps the same gap.
- **Leads.** The first and last 16 units (`LEAD`) of every connector are straight and lie on the side's
  normal. The arrowhead sits on that straight lead, never on a bend or a curve.
- **Routes.** Elbows are orthogonal, with 8-unit rounded corners, and turn only between the two leads.
  S-curves are cubic, with both control points on the two normals (distance `max(24, 0.45 × length)`), so
  the tangent at each end is the normal. No diagonal straight segments.
- **Arrowhead.** One size for every line: the 12-unit open chevron of §2.3 (8 units deep, 9 wide), in user
  units, never scaled by the stroke. A two-way connection is one line with a head at each end. Two
  parallel lines between the same nodes are allowed only when they carry different things, 12 units apart.
- **Every bend is rounded, branches included** (owner, 2026-12-10). A connector that branches off
  another leaves it with the same 8-unit rounded corner, never a square T junction.
- **Several lines on one side** share the side evenly, centred on its midpoint. Lines entering one side
  never cross each other before reaching it.
- **Labels on lines** sit beside the straight lead or the middle run, 6 units off the line, in `.dg-sub`.
- **Implementation.** Do not hand-write connector paths. Build them with `port(node, side, offset)` and
  `link(a, b, { style, via })` from `src/components/diagrams/shapes.mjs`; `link` refuses a route whose
  leads are shorter than 16 units. `src/lib/connectors.test.mjs` checks the helper.

### 4.2 Ring figures (ontology, 2026-12-10)

A dense class graph (the City Induction ontology, `src/diagrams/ontology.mjs`) is drawn as a ring:
groups as panels around a circle, classes as nodes on it, one port per class facing the centre.
`board.mjs` gives the curves the elbow router cannot draw: `polar`, `sector` (panel or arc),
`bspline` + `curve` (links bundled through group hubs), `ringRoute` (arcs and radial runs with
8-unit rounded corners, for links that end on a whole group) and `ringHead` (a 9-unit chevron in a
group's colour). `text(…, { rotate })` sets names along the radius.

Exceptions to this spec for ring figures, **approved by the owner (2026-12-10)**: one colour per
group (`--dg-sys-01…08`, the line takes its source group's colour); curved, diagonal lines;
arrowheads of 9 units; primary relation solid, secondary dashed `4 3` in the group colour (not the
grey `.dg-rel`); class names at 12 units and codes at 11.5 (10.5 for three letters), kept legible by
`svg(…, { size: 'ring' })`: `.dg--ring` sets a 46rem minimum width, so the codes never drop under
10 px and the figure scrolls sideways inside its panel on a phone (owner, 2026-12-10).

## 5. Grid and layout

### 5.1 Canvases

| Canvas | viewBox | Where | Class |
| --- | --- | --- | --- |
| wide | `0 0 768 432` (96 × 54 units) | concept panels across the page, the home framework | `.dg.dg--wide` |
| square | `0 0 432 432` | the figure beside a front-page title | `.dg.dg--square` |

A wide canvas may grow in height by steps of 8 (the home framework is 448). It does not grow in width.
A square canvas holds at most six nodes.

### 5.2 Placing nodes

- Lay the nodes on rows and columns of the 8-unit grid first; draw lines after. Nodes of one kind share
  a size and, in a row, a centre line.
- Give the figure an axis. A process mirrors on the vertical centre (x = 384) with input and output on
  one horizontal line; a hub puts the server at the centre of the square.
- Flow reads left to right, hierarchy top to bottom. Inputs enter from the left edge, outputs leave on
  the right or at the bottom.
- Things that are alike line up: bottoms of the two columns in a comparison, tops of sibling groups.

### 5.3 Labels

- A label never leaves its node (owner, 2026-12-10, hard rule). It fits with 8 units to spare each side;
  otherwise the node grows to the next §2.5 size or the text breaks onto two lines, before the type
  shrinks. The renderer refuses an overflow. Only the split hexagon is named from outside.
- A second line (what the tool does, a file format) goes under the name in `.dg-sub`.
- A technical name for a node (the product behind "SGBD") goes above the node, clear of its connectors.
- Leader lines are a last resort, for annotated screenshots and axonometric figures: `.dg-rule`, straight,
  horizontal where possible, ending in a numbered badge.
- Text never sits bare on hatch or across a line.

### 5.4 Containers and groups

- A container is a `.dg-box` outline with the hatch drawn 8 units inside it when it stands for a software
  environment. Its name sits in a tab that interrupts the top edge: a `.dg-tab` rectangle in the ground
  colour, 16 tall, with the name in `.dg-sub`. The tab is centred for a symmetric figure and left-aligned
  (16 units from the corner) for a list-like one.
- A group inside a container is a `.dg-band` with its title in `.dg-caps` at the top left and its items
  as rows of `.dg-item`, 32 tall on a 40-unit step.
- Lines may cross a container's edge; they never run along it.

### 5.5 Legend

- A legend is required unless every glyph is labelled with its own name and the only line is continuous
  flow (the hub figure is the one exemption today).
- It lists every glyph and line type in the figure, in reading order: nodes, then lines, then containers.
- It is an HTML list (`Legend.astro`), drawn with the same classes as the figure. In a panel it sits to
  the right of the drawing when the panel is at least about 54rem wide and wraps below it otherwise. On
  the home page it sits in the text column.
- Legend wording is the figure's own: a redraw keeps the source's legend text.

## 6. Small screens

- The floor is **10 CSS pixels** for the smallest (13-unit) text; the target is 12 pixels or more in a
  full-width panel on a desktop screen (a wide canvas drawn at 709 pixels or more).
- The svg therefore has a minimum width: 37rem for a wide canvas and 20.75rem for a square one. Below
  that the `.dg-scroll` wrapper scrolls sideways and the drawing keeps its size. The legend stays outside
  the scroller, below the drawing, at its normal text size.
- A square canvas fits a 375-pixel phone without scrolling. A wide canvas scrolls about two screens.
- Build a simplified variant instead of scrolling when the figure is the page's main content on phones,
  or when it has a natural vertical reading (a chain of steps can stack). None of the current five does.
- The scroller needs no `tabindex`: current Chrome and Firefox make scrollers keyboard-focusable, and a
  narrow viewport is a touch device in practice. Add `tabindex="0"` if a wide diagram is ever placed in a
  fixed narrow column on desktop.

## 7. Implementation

A diagram is one Astro component with inline SVG and no client script.

```astro
---
// One line on what the figure shows; for a redraw, the source with page and figure number.
import Defs from './Defs.astro';
import Legend from './Legend.astro';
import { hex } from './shapes.mjs';

const locale = Astro.locals.starlightRoute.locale as 'pt-br' | 'en';
const L = { 'pt-br': { aria: '…', /* labels */ k: [/* legend */] }, en: { /* same keys */ } }[locale];
// State the canvas and the grid lines the nodes sit on.
---

<div class="dg-figure not-content">
	<div class="dg-scroll">
		<svg class="dg dg--wide" viewBox="0 0 768 432" role="img" aria-label={L.aria}>
			<Defs id="xx" />
			<!-- containers, then lines, then nodes, then text -->
		</svg>
	</div>
	<Legend id="xx" keys={[['server', L.k[0]], ['flow', L.k[1]]]} />
</div>
```

Rules:

- **Locale dictionary** in the component (`L`), both locales with the same keys, including the `aria`
  sentence and the legend labels. Strings shared with the page chrome may come from `Astro.locals.t`.
- **Ids are prefixed** with a two-letter code per diagram (`hub`, `tm`, `dm`, `cy`, `fw`), passed to
  `Defs` and `Legend`, so two diagrams can share a page. `Defs` provides `<id>-hatch`, `<id>-flow`,
  `<id>-out` and `<id>-rel`.
- **Classes, not attributes.** Shapes, lines and text take the `.dg-*` classes from `diagram.css`, which
  is loaded site-wide through `customCss`. A component has no `<style>` block for the drawing and no
  literal colour, stroke width or font size.
- **Accessible name.** `role="img"` with `aria-label` describing what the figure says, not what it looks
  like. If the figure holds a link, use `role="group"` instead, since `img` hides its children.
- **Paint order** is source order: hatch and container, lines, nodes, text. A line may start under the
  node it leaves.
- **`not-content`** on the wrapper keeps Starlight's Markdown styles off the legend. `contain: inline-size`
  on `.dg-scroll` stops the minimum width from widening a grid or flex ancestor.
- **Geometry in the frontmatter** when a shape repeats: an array of `[x, y, label]` mapped in the markup.
  Use `hex(cx, cy, r)` for the server.
- **New glyphs** are added to `diagram.css`, to the table in §3 and to `Legend.astro` together.

## 8. Checklist for reviewing a diagram

- [ ] Every connector meets its nodes perpendicular, at a port, with a 4-unit gap and a straight 16-unit lead under the arrowhead (§4.1); paths come from `port`/`link`.

Meaning

1. Does every shape carry its §3 meaning, and only that one?
2. Is every solid line a flow, every non-flow relation dashed grey, every one-off export dotted magenta?
3. For a redraw: are the nodes, links and directions those of the source, and is the source named in the
   component's first comment and in the caption?
4. Does the caption on the page still describe what is drawn?

Tokens

5. No literal colour, stroke width, dash, radius or font size in the component.
6. Only weights 400, 500 and 800; no text below 13 units.
7. Text on a fill uses `.dg-on-dark` on ink, grey, `--dg-accent` or the link pill only.

Grid

8. Canvas is 768 × 432 (or taller by 8s) or 432 × 432.
9. Node centres and box edges on the 8-unit grid; like nodes the same size; the figure has an axis.
10. Connected nodes at least 32 units apart; outer margin at least 8.
11. No diagonal straight lines, no crossings, one connector style.
12. No label overlaps a line, a node edge or bare hatch; no rotated or curved text.

13a. Every label inside its node; every bend rounded, branches included; icons follow §3.1.

Legend and access

13. Legend present (or the §5.5 exemption holds), listing every glyph and line type used.
14. `aria-label` in both locales; `role="group"` if there is a link; link has hover and focus states.
15. Ids prefixed; no id shared with another diagram.

Screens

16. At 1280 pixels the smallest text renders at 12 pixels or more (the home framework, in a two-column
    band, reaches 11.2 and is the known exception).
17. At 375 pixels the smallest text renders at 10 pixels or more, the drawing scrolls inside its panel
    and the page itself does not scroll sideways.
18. `npm test && npm run build` pass.

## 9. Open points

1. The colours and stroke ratios come from the PDF's raster figures. The vector originals on the owner's
   Drive (`__DISSERTAÇÃO/`, `__DEFESA/`) were not opened; if exact values matter, read them from
   `ESTRUTURA DISSERTAÇÃO EXPANDIDA.svg` or the `.ai` files.
2. Three choices change how the thesis looked and need the owner's word: the hatched circle of figure 07
   became a rounded container; the theory tethers of figure 05 went from magenta dots to grey dashes;
   relations in general are grey, which leaves magenta for outputs, geometry and theory.
3. The diamond, the loop, the numbered badge, the geometry and alphanumeric items and the planned style
   are defined but not yet drawn on the site. They will get their first test when an algorithm flowchart
   (thesis figures 27, 32, 35) or a component anatomy (figure 09) is redrawn.
4. The dense figures (04, 26) are not covered: they need the split or interactive treatment of §1.2, 7.
5. Safari was not checked. The CSS relies on `rx` as a property and on `contain: inline-size`.
