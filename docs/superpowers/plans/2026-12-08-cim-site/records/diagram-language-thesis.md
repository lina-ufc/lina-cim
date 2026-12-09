# Diagram language in the 2018 thesis

Source: Moreira, *Modelando a percepção: o ambiente do patrimônio cultural edificado na regulação da forma urbana* (UFC, 2018). PDF copy `/private/tmp/claude-501/s/188302510027/scratchpad/thesis/t.pdf` (two-page spreads; "PDF p" below is the sheet index, "printed p" the page number in the book).
Crops: `/private/tmp/claude-501/s/188302510027/scratchpad/thesis/diagrams/` (one PNG per figure), contact sheet `/private/tmp/claude-501/s/188302510027/scratchpad/thesis/diagrams-sheet.png`.

## Diagrams found (35 figures, 17 are diagrams)

Representative set (cropped):

| Fig | Printed p | PDF p | What it shows |
| --- | --- | --- | --- |
| 02 | 63 | 32 | Basic regulatory planning as a linear chain of six boxes (describe problem, objectives, alternatives, choose, implement, monitor). |
| 03 | 63 | 32 | Same six stages as a ring of rounded wedges, every stage linked to every other with double-headed cyan arrows (contemporary planning, no sequence). |
| 04 | 67 | 34 | Ontology of the city (after Beirao 2012b): 32 coded classes in eight grey bands [01]-[08] under a "CIDADE" header; solid magenta = primary relations, dashed magenta = secondary. Densest diagram in the thesis. |
| 05 | 69 | 35 | Planning-process ontology (City Induction): three boxes (formulation, generation, evaluation) inside a hatched "GIS/CAD" container; hexagon "dados" in, black square "plano" out; magenta discs for supporting theories (space syntax, pattern language, shape grammar). |
| 06 | 69 | 35 | Beirao's CIM structure: BD, SIG, IVP, CAD, "medicoes e calculos" with cyan information-flow arrows; hatched container "interface de projeto". |
| 07 | 76 | 39 | The author's own framework: BD - VPN - SGBD - DPC - IVP/CAD, SIG and SAP below. The ancestor of `FrameworkDiagram.astro`. |
| 08 | 76 | 39 | Database as a radial tree: server at the centre, rings = databases, schemas, tables, columns; black dots = addressing by connection, white dots = addressing by query; SQL snippet as a callout. |
| 09 | 78 | 40 | Anatomy of the "ODBC Query" Grasshopper component: inputs cyan numbered pins left, outputs magenta pins right, legend of seven numbered items. |
| 10 | 79 | 40 | Three-step build of a connection-string cluster: yellow text panel with cyan highlighted variables, Concat wiring (orange wires), collapsed cluster. Real Grasshopper screenshots with overlays. |
| 11 | 80 | 41 | SQL query vs. result (WKB vs. WKT), cyan numbered callouts on code fragments. |
| 20 | 93 | 47 | Exploded axonometric of the VA_Id calculation: eight numbered stages, circular magnified insets, thin grey bracket connectors, labels as leader lines. |
| 21 | 95 | 48 | Same idea for context indices (cVA_Id). |
| 25 | 106 | 54 | Flowchart of shapefile creation from five municipal/federal sources (grouped rounded containers, grey data chips, cyan spatial / magenta tabular / black output). |
| 26 | 107 | 54 | Column-mapping matrix: four tall columns (SEUMA, IPLANFOR, SECULTFOR, FINAL COMPILATION in magenta outline); chips joined by dashed (compatibility) and solid (assignment) lines. |
| 27 | 109 | 55 | Algorithm flowchart for VA_Id: pink = geometry, cyan = numeric data, circles = lists, black hexagons = tests, dotted line = loop. |
| 32 | 116 | 59 | Same grammar, nested loop for cV_Id / CP_Id. |
| 35 | 122 | 62 | Same grammar, scenario simulation. |

Skipped (not diagrams): 01 (sketches), 13-19 (isovist/visual-field explainers, mixed illustration), 22-24 (bar charts, same palette), 28-31, 33-34 (maps, renders).

## Visual grammar

Palette: three hues only. Cyan (~#00A9CE) = information flow, inputs, alphanumeric data, "background" tools. Magenta (~#E6007E) = outputs, geometric data, emphasis, theory, secondary relations. Near-black = structure, servers, tests, final products. Greys = containers, "used data", bands. Yellow only in Grasshopper screenshots and 3D (context buildings). Background white or very light grey panel. A cyan-to-yellow-to-magenta ramp is the data colour scale in maps (fig 12, 20, 33), so cyan = low, magenta = high leaks into the diagram code too.

Node shapes and meaning (consistent across figs 05-08, 27, 32, 35):
- Black hexagon: server / data source (fig 07 BD) and, in algorithm flowcharts, a **test** (fig 27 "e=m?"). Same shape, two meanings by chapter; legend disambiguates.
- Circle, black outline: computational tool (SGBD, IVP, CAD, SIG, SAP). Circle, cyan outline: background application (VPN, DPC). In algorithm figs, circle = list, filled circle = list item.
- Rounded rectangle, solid black outline: planning phase (fig 05) or computational application (fig 06). Dashed outline: analytical procedure (fig 06). Black filled square: product ("plano", shapefiles).
- Magenta disc: supporting theory (fig 05).
- Grey filled chip / rounded label: visualisation output (maps, charts, 3d) in 07; "used data" in 25-26; white chip = unused data.
- Coloured filled rectangle (small): data item; magenta = geometric, cyan = alphanumeric (27, 32).

Lines:
- Solid cyan with arrowheads: continuous information flow (arrows at both ends when bidirectional). Elbow and bezier curves both used.
- Dotted / dashed magenta with arrowheads: discontinuous flow (fig 07) or secondary relation (fig 04) or compatibility (fig 26). Meaning of dashed shifts by figure.
- Solid magenta: primary relation (04), tabular compatibility (25), geometry flow (27).
- Black dotted: loop (27, 32).
- Thin grey leader lines with no arrowheads: callouts in axonometric diagrams (20, 21). Thin grey brackets join stages.
- Orange/red wires and yellow panels: raw Grasshopper screenshots (10), not redrawn.

Grouping and containers:
- Grey band = system / category (04). Rounded white box with bold title = source institution (25, 26). Magenta thick outline = the result column (26). Hatched rectangle or circle (45-degree diagonal stripes, light grey) = software environment containing other tools (05, 06, 07). Rounded outlined box with label on the border = domain ("GIS/CAD", "INTERFACE DE PROJETO").
- Hatching is the one distinctive texture; it signals "inside this software".

Labels and typography:
- Condensed grotesque / humanist sans for node labels, small and light for secondary text; serif (the body face) for captions. Bold codes (AN, UU, VA_Id) with a small index number top-left in the node (04). Italic for foreign terms in captions.
- Numbered badges (cyan or magenta circles, 01-07) tie callouts to a legend list below (09, 10, 11). Stage numbers "01." bold in axonometrics (20).
- Curved text on a circle for the container label (07 "MODELADOR ALGORITMICO"). Rotated text in the ring figure 03 (hard to read).
- Caption pattern: "[FIGURA nn] sentence. Fonte: ..." centred under the figure.

Direction of flow: left to right for processes (02, 05, 07, 27, 32); top-down for hierarchy / databases (04, 07 lower half); radial for the database tree (08) and the ring (03); exploded axonometrics read top-left down then right (20). Elbow connectors with right angles dominate the dense figures.

Legend: nearly every figure carries one, bottom of the figure, two or three columns, with the exact glyphs used (05, 06, 07, 25, 26, 27, 32, 35). Legends are essential because shape and line meanings change between figures.

## Inconsistencies

- Hexagon = server in fig 07, = test in fig 27/32. Dashed magenta = discontinuous flow (07), secondary relation (04), compatibility (26). Dashed outline = analytical procedure (06) but also dashed circle guides in 20.
- Cyan outline circle = background app (07) vs. cyan outline circle = list (27).
- Fig 05 uses black square for "plano" and black rounded-square for "atualizacao" vs. fig 25 black = shapefile.
- Fig 02 is black-and-cyan with small serif caps; fig 04 is magenta-and-grey with sans; different type density.
- Fig 03 rotated labels reduce legibility; fig 04 type is ~6 pt equivalent.
- Screenshots (10) and renders (20) mix with vector diagrams in the same chapter.

## What works / what does not for the web

Works:
- Tiny palette (cyan flow / magenta product / black structure / grey container) maps directly to CSS variables and keeps diagrams on-brand.
- Shape vocabulary of circles, hexagons, rounded boxes, hatched container is simple to build as inline SVG.
- Numbered cyan badges with a legend are a good pattern for annotating screenshots and Grasshopper components; they can become real HTML (hover, focus) on the web.
- Component anatomy diagram (09) is the clearest teaching figure and the natural template for Carcara component reference pages (pins coloured by direction, numbered).
- Layered containers with a hatch for "inside this software" give hierarchy without extra colour.

Does not work:
- Fig 04 density (32 nodes, ~80 crossing lines): unreadable on a phone, needs interaction (highlight a class and its relations) or splitting by band.
- Rotated text (03), curved text (07 container label), 6 pt labels: fail on small screens and with screen readers.
- Colour-only distinction cyan vs. magenta for lines (flow vs. secondary) fails for colour-blind readers unless dash pattern also differs; the thesis does use dashes in 04/07, but not consistently.
- Overloaded glyph meanings (above) must be resolved before reuse: one meaning per shape across the site.
- Axonometric exploded diagrams (20, 21) are raster composites; as web figures they need alt text and a stepped, numbered reading order rather than one big image.
- Legend at the bottom is far from the nodes; on web put the legend beside the diagram or make nodes self-labelled.

## Comparison with `src/components/home/FrameworkDiagram.astro`

The component is a faithful redraw of fig 07 (and the CIM_rev01 scheme):
- Kept: black hexagon (BD), black-outline circles (SGBD, IVP, CAD, SIG, SAP), cyan-outline small circles (VPN, DPC), hatched circle container with curved label, solid cyan double-arrow flow, dashed magenta arrows to grey visualisation chips, legend with the same five glyphs, same left-to-right plus downward layout.
- Changed: grey chips get rounded corners and white text; sans font from the site; one added element (the "Carcara" pill tag, magenta-deep, a link) placed under IVP; an annotation "PostgreSQL+PostGIS" in mono under SGBD; panel background and rounded card; hatch drawn with CSS variable colours; the legend is HTML beside the diagram rather than under it.
- Not carried over from the thesis: numbered badges, containers with titled borders, grey bands, algorithm shapes (test hexagon, list circles, loop). The grammar is currently one figure wide.
- Meaning clash to avoid: the component uses hexagon only for the server, matching fig 07; do not reuse hexagon for tests if the algorithm flowcharts are redrawn, or give tests a diamond.

## Proposed carry-over (for the language definition)

1. Keep the palette and the five-glyph core from fig 07; add a diamond for decisions and a rounded rectangle for data items so the hexagon stays "server".
2. Fix meanings: cyan solid = continuous flow; magenta dashed = discontinuous flow; magenta solid = geometry; cyan fill = alphanumeric data; black dotted = loop; hatch = "inside software"; grey band/box = grouping; numbered cyan badge = annotation tied to HTML legend.
3. Component anatomy (fig 09) as the template for Carcara component pages; connection-string build (fig 10) as an annotated-screenshot pattern.
4. Split dense figures (04, 26) into layers or make them interactive; minimum label size, no rotated text; add dash pattern in addition to colour for colour-blind safety.
