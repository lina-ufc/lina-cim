# Review of the site diagrams against the diagram design system

Date: 2026-12-09. System: [`../../../specs/2026-12-09-diagram-design-system.md`](../../../specs/2026-12-09-diagram-design-system.md)
(checklist in §8). Thesis inventory: [`diagram-language-thesis.md`](diagram-language-thesis.md).

Checked in the preview browser at 1280 and 375 pixels after `npm test && npm run build` (both pass).
Sizes below are the rendered size of the smallest label.

| Diagram | Page | Before, 1280 / 375 | After, 1280 / 375 | Fixes |
| --- | --- | --- | --- | --- |
| `HubDiagram` | `/approach/` | 10.5 px / 7.7 px | 13.7 px / 10.1 px, no scroll | 7 |
| `TwoMeaningsDiagram` | `/approach/dois-sentidos/` | 14.9 px / 4.7 px | 12.2 px / 10 px, scrolls in panel | 8 |
| `DataModelDiagram` | `/approach/os-dados-no-centro/` | 14.9 px / 4.7 px | 12.2 px / 10 px, scrolls in panel | 10 |
| `CycleDiagram` | `/approach/o-processo/` | 13.7 px / 4.3 px | 12.2 px / 10 px, scrolls in panel | 10 |
| `FrameworkDiagram` | home | 8.3 px / 7 px | 11.2 px / 10 px, scrolls in card | 11 |

The panel diagrams are a little smaller on desktop than before because the legend now sits beside the
drawing; every label is still above the 12-pixel target.

Shared work, counted once: tokens and classes in `src/styles/lina/diagram.css` (added to `customCss`),
`Defs.astro` (hatch and arrowheads with prefixed ids), `Legend.astro` (one drawing per glyph),
`shapes.mjs` (`hex`). The five components lost their own `<style>` rules and literal colours.

No MDX was edited. The three panel captions still describe what is drawn.

## HubDiagram

Findings

1. `role="img"` on the svg hid the Carcará link inside it from assistive technology.
2. Canvas 520 × 460, off the grid; the pill overlapped the visual-modeller circle by about 3 units and
   hung beside the flow line with no clear owner.
3. `font-weight: 700` is not vendored and rendered as 800.
4. Secondary labels were 12 units: 7.7 px on a 375-pixel phone.
5. Own marker, stroke widths 2.2 and 1.8, sharp hexagon; scoped style block.

Fixes (7)

1. `role="group"`.
2. Square canvas 432 × 432, server at the centre, tools 144 and 152 units from it.
3. Pill moved 12 units under its node.
4. Weights from the type scale (500 for names).
5. Smallest text 13 units; minimum svg width 20.75rem, so the phone renders it at 10.1 px without scroll.
6. Shared arrowhead, flow stroke and server glyph.
7. Scoped styles removed.

Deferred: none. No legend, under the §5.5 exemption (every node names itself, the only line is flow).

## TwoMeaningsDiagram

Findings

1. Canvas 760 × 450; the right column ended 34 units above the left one.
2. Boxes were a fifth shape (radius 6, grey or ink outline, one with a grey fill) outside the vocabulary.
3. Solid arrows stated relations: grey for "then add" on the left, cyan flow for "structures" on the
   right (planning domain to ontology to database), where nothing flows.
4. The database-to-tool links were free diagonal curves.
5. No legend. Weight 700; 12-unit secondary text.
6. On a phone the figure scaled to 0.39: 4.7 px labels.

Fixes (8)

1. Canvas 768 × 432, two 384-unit columns, rows on an 88-unit step; both columns end at y = 376.
2. All six boxes are data items (`.dg-item`), one style.
3. The five "adds" and "structures" links are relation lines (grey dashes, chevron).
4. The two read-and-write links are flow elbows with a head at each end.
5. Hexagon and circles use the shared server and tool glyphs.
6. Type roles; smallest text 13 units.
7. HTML legend with five keys (PT and EN strings added to the component's dictionary).
8. Scroll wrapper with a 37rem minimum; legend wraps below.

Deferred: the grey fill that marked "Edifício" as the base of the stack is gone; if the owner wants the
base singled out, it needs a glyph of its own.

## DataModelDiagram

Redraw of Gil, Almeida and Duarte (2011, p. 145, fig. 1). Content kept: one spatial database, the
urban-environment schema with five groups, the design-process schema with seven, one schema per proposal
with the structure of the urban environment, the link from process to proposals.

Findings

1. Canvas 760 × 420, columns and stack off the grid.
2. Schema headers were ink-filled rectangles, the output glyph.
3. Group rows were sharp rectangles, the phase glyph.
4. The labels "proposta 2" and "proposta n" were drawn and then covered by the rectangles in front.
5. "Same structure" was a magenta dashed curve: the discontinuous-flow colour for a structural relation,
   swung under the whole figure.
6. The container tab was a fixed 320 units, leaving a gap in the outline in English.
7. Unused classes (`.c`, `.mg`); no legend; weight 700.
8. 4.7 px labels on a phone.

Fixes (10)

1. Canvas 768 × 432; bands 232 wide from y = 56, rows on a 40-unit step.
2. Schemas are bands with a caps title.
3. Groups are data items.
4. Proposals are a stack: three offset bands, one label "proposta 1…n".
5. "Same structure" is a relation line routed as an elbow along y = 400, ending under the stack.
6. Its label sits beside the line with a halo over the hatch.
7. The database container follows the container pattern: outline, hatch inset 8, tab sized to the text.
8. The process-to-proposals arrow is a flow line on the grid.
9. HTML legend with five keys.
10. Type roles, scroll wrapper, scoped styles removed.

Deferred: the source figure was not at hand during this pass; the redraw keeps what the previous
version showed. Check the direction and meaning of the process-to-proposals arrow against the paper.

## CycleDiagram

Redraw of Moreira (2018, fig. 05), after Duarte et al. (2012, p. 84, fig. 1). Checked against the thesis
page: same nodes, same six flows and three tethers, same container.

Findings

1. Canvas 760 × 470 with the legend inside the svg, so the legend shrank with the drawing.
2. The figure was not mirrored; data and plan sat 8 units above the process axis.
3. Evaluation was tied to formulation and generation by four one-way curves, one of them without an
   arrowhead; the thesis draws two double-headed curves.
4. The theory tethers used the discontinuous-flow dots.
5. Disc text was 11 units in discs of radius 28.
6. Strokes 1.6 and 1.4, 9.6-unit arrowheads, sharp phase boxes, hatch at 8 units and 2 wide.
7. Weight 700; 4.3 px labels on a phone.

Fixes (10)

1. Canvas 768 × 432, mirrored on x = 384; data, process centre and plan on y = 216.
2. Phases 144 × 48 with the phase glyph.
3. Two double-headed curves from evaluation, as in the thesis.
4. Tethers are relation lines.
5. Discs radius 36 with 13-unit text.
6. Container pattern: outline, inset hatch, centred tab.
7. Shared flow stroke and arrowhead; data and plan use the server and output glyphs.
8. Legend moved to HTML.
9. Two legend keys added: the tether and the hatched environment.
10. Type roles, scroll wrapper, scoped styles removed.

Deferred: the tethers were magenta dots in the thesis; they are grey dashes here (spec §9, point 2).

## FrameworkDiagram (home)

Redraw of thesis fig. 07 and the `CIM_rev01` scheme. Content kept: BD, VPN, SGBD, DPC, IVP and CAD in a
row, SIG and SAP under SGBD, five view chips, the modeller container around IVP and CAD, the Carcará tag
under IVP, PostgreSQL+PostGIS as the SGBD's product.

Findings

1. The container name ran along an arc (`textPath`).
2. The container was a hatched circle: the tool glyph used as a container.
3. "PostgreSQL+PostGIS" was 10 units (8.3 px at 1280) and lay across the two curves leaving SGBD.
4. The Carcará tag was 11 units.
5. Links to SIG, SAP and the CAD outputs were free curves; the thesis uses elbows.
6. Canvas 800 × 560; hand-written hexagon points, not regular; one chip 84 wide among 100s.
7. The legend had no entry for the view chips (the thesis has one) and drew the discontinuous flow with
   a different dash from the diagram.
8. Ids `hatch`, `ah`, `ar` and `arcp` had no prefix.
9. Inline font sizes and three stroke widths (2.5, 1.6, 2); discontinuous flow as 5-5 dashes.
10. Phone: minimum width 560, so the note rendered at 7 px.

Fixes (11)

1. Container name in a horizontal tab.
2. Container is a rounded box with inset hatch.
3. Product note at 13 units above SGBD, clear of the connectors.
4. Tag at 13 units, 12 units under IVP, shared hover and focus style.
5. Elbow connectors with 8-unit corners, as in fig. 07.
6. Canvas 768 × 448 on the grid: tools on y = 120, SIG and SAP on y = 288, chips from y = 368.
7. Regular hexagon from `hex()`; all chips 80 × 32.
8. Legend drawn by `Legend.astro`; new key `cim.frame.legend.views` in `pt-BR.json` and `en.json`.
9. Ids prefixed `fw-`.
10. Text roles and stroke tokens; discontinuous flow as round dots, as in the thesis.
11. Minimum width 37rem inside the scrolling card.

Deferred

1. At 1280 the smallest text renders at 11.2 px, under the 12-pixel target, because the diagram shares
   the band with the text column. Reaching 12 needs the grid moved from 4fr/8fr to about 3.5fr/8.5fr: a
   home-layout decision.
2. On narrow screens the legend sits above the drawing (it lives in the text column), not below it.
3. The circle-to-box change alters the look approved in the home mockup (spec §9, point 2).

## Across all five

- Safari was not checked.
- The English chapters do not yet import the three panel diagrams; the components are ready for them.
- Other components may also ask for weight 700; only 400, 500 and 800 are vendored.
