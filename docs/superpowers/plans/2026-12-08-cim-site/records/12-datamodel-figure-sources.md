# Data-model figure (`os-dados-no-centro`): what the source says

Date: 2026-12-10. An advisory read (Fable) of the panel "Dois domínios e um esquema por proposta"
(`src/components/diagrams/DataModelDiagram.astro`) against its source and against chapter 3. It decides
nothing; it lists what the figure may draw and proposes directions for the owner to pick. Page numbers are
printed pages.

Sources read: Gil, Almeida and Duarte (2011), pp. 143-150 in full, with fig. 1 (p. 145) read from a
945-pixel page image enlarged three times; the chapter body of `pt-br/approach/os-dados-no-centro.mdx`; the
current render; the component source. Small icons in fig. 1 (table, document, raster) are at the limit of
that image and are marked as uncertain below. No other source was opened.

## Fig. 1 (p. 145): what is drawn

- Two halves split by a dashed vertical rule: "Urban Environment" and "Design Process". Nothing crosses
  the rule. The caption calls them "two main schemas", with "groups and feature classes belonging to each
  domain".
- Twelve group boxes, each a header with feature-class rows. Each row has a small icon.
  - Landscape system: Orthophoto (raster), Topography (points), Land cover (polygon), Natural elements
    (line).
  - Boundaries system: Administrative, Urban blocks, Lots or parcels (all polygon).
  - Built system: Buildings (polygon), Frontages (line), Entrances (points), Urban furniture (points).
  - Mobility networks: Public transport, Streets, Waterways (lines), Crossings (points).
  - Information system: Land use (points), Population (polygon), Housing, Business, Climate (table,
    uncertain), Mobility (line), Site photos (raster), "…".
  - Site and design regulations: Development constraints, Density indices (document, uncertain), "…".
  - Site and design analysis: Accessibility metrics (points), Indicator results (polygon), "…".
  - Evaluation goals: Indicator benchmarks, Indicator weights (document, uncertain), "…".
  - Evaluation outcomes: Proposal comparison, Indicator scores (table, uncertain), "…".
  - Zones: Project boundaries, Character areas (polygon), "…".
  - Axes: Main axis, Site connections (line), "…".
  - Focal points: Landmarks, Points of interest (points), "…".
- That is 22 feature classes in the urban environment and 14 in the design process. The ellipsis row
  appears in the Information system and in all seven design-process groups, and in none of the other four.
- Links, all plain lines without heads or labels, drawn from group to group:
  - Urban environment, six: Landscape-Boundaries, Boundaries-Built, Landscape-Mobility networks, Mobility
    networks-Information system, Boundaries-Information system, Built-Information system.
  - Design process, three, as a chain: Regulations-Analysis-Evaluation goals-Evaluation outcomes.
  - Zones, Axes and Focal points stand in a second column with no links.
- Not drawn in fig. 1: the database, the proposal schemas, any tool, any data source, any indicator
  function, any user role, any flow.
- The figure has no key. The icons are never explained; the nearest text is "points, lines and polygons"
  (p. 147). Table 1 (p. 146) agrees with three of the readings: land cover, buildings and site-analysis
  indicators are polygon entities.

## Text around it (pp. 143-150)

- p. 144, a list of what "a spatial database can" do in general, before the model is introduced: manage
  user roles with differentiated access; be a platform to which design and analysis tools connect; store
  geometry and attributes together; import data, image, GIS and CAD formats; local or remote access; large
  quantities and selective queries; a single central repository.
- pp. 144-145: two knowledge domains. The urban environment "objectively describes the existing or planned
  urban environment"; the design process holds data "prescriptive, analytic or interpretative", "specific
  to an urban design project".
- p. 145: the domain codes `ue` and `dp`, and the twelve group codes: `lnd`, `blt`, `mbn`, `bnd`, `inf`;
  `zn`, `ax`, `fp`, `sdr`, `sda`, `evg`, `evo`.
- p. 145: groups 1-4 "represent the environment"; group 5 holds "spatial and pseudo-spatial data".
  Groups 6-8 hold "graphical elements of the spatial framework or master plan"; groups 9-12 hold "design
  support information": constraints, regulations, performance goals and assessment outcomes.
- p. 145: the two domains are "two separate schemas, and each design proposal is stored in its own schema
  with a structure identical to that of the urban environment schema".
- pp. 145-146: the urban environment schema "is used for site context analysis and visualization". The
  proposal schemas store the proposed environments "within the limits of the site boundary" and are
  "directly manipulated by the design generation process". The groups "provide a prefix for the naming
  convention of data tables".
- p. 146: fig. 1 shows "the main relations between feature classes"; the ellipsis marks groups that accept
  custom tables. The relations are not typed anywhere.
- Table 1 (p. 146): schema names `urbanenvironment` and `designprocess`; tables `ue_lnd_landcover` and
  `ue_blt_buildings`. The design-process example is printed `ue_sda_indicators_site`, with the `ue` prefix
  under the `designprocess` schema: a slip in the source. It has a `proposal` attribute and `ind_1…ind_n`
  measurements.
- p. 147: PostgreSQL with PostGIS, linked to AutoCAD Map 3D. Source data arrived as Shape files and was
  loaded "directly into the database".
- p. 148: operations fell "from 40 minutes to 4 minutes". The tool's Formulation section sets up a project,
  loads data and sets indicator weights and performance levels; its Generation section starts a proposal
  "by creating a new schema in the database".
- p. 149: Evaluation tools run the analysis, map each indicator, compare proposals with each other and
  with a reference case, and score them against the performance levels. "The various indicator
  calculations have been implemented as plSQL functions in the PostGIS database itself". The AutoLisp
  front end sends PostgreSQL instructions to the database.
- p. 150: charts in Python with Matplotlib, connected through Psycopg, "to visualize the evaluation
  outcomes". The tool is still not integrated with the formulation and generation modules; the pilot
  measured four existing areas (pp. 147-148).

## The current figure, checked

Drawn, and not in fig. 1 (so "Redesenhado de … fig. 1" is not accurate; it is a composite of fig. 1 and
pp. 144-150):

- The database container, the proposal stack and its "same structure" relation (p. 145: sound).
- Data sources and the import arrow into the urban environment. Shape files are the pilot (p. 147); "CAD"
  and "image" come from the general list on p. 144. The source never says which schema the import targets;
  Table 2 (p. 147) supports the urban environment for the pilot.
- "Projeto / AutoCAD Map 3D" with a two-headed arrow to the proposals. The tool creates a proposal schema
  (p. 148) and reads the database (fig. 2 caption, p. 149), but the generation module was not integrated
  (p. 150), so "reads and writes proposals" overstates what was shown. The tool also reads the urban
  environment (orthophoto, thematic maps), which the figure does not draw.
- "Gráficos / Python · Matplotlib" reading results (p. 150: sound, but the arrow leaves the schema band,
  not the Evaluation outcomes group the source names).
- "Indicadores, funções PL/SQL dentro do banco" (p. 149). Three wordings disagree: the source prints
  "plSQL", the figure "PL/SQL" (the Oracle name), the chapter "SQL".
- Four flows around the indicators: proposals to indicators, indicators to Site and design analysis,
  Evaluation goals to indicators, indicators to Evaluation outcomes. Each is plausible from fig. 1's class
  names and Table 1, and none is stated by the source as a flow. They are the figure's own inference.
- "Perfis de usuário" as a data item inside the database, tied by dashed lines to two schemas and not to
  the proposals. On p. 144 user roles are a general capability of spatial databases, not a part of this
  model; the paper describes no implemented roles.
- The note "contexto do sítio e visualização" (pp. 145-146, with "analysis" dropped).

In fig. 1, and dropped: all 36 feature classes; the ellipsis rows; the icons; all nine links between
groups; the two-column split of the design process (groups 6-8 beside groups 9-12), which the text also
states (p. 145). The figure keeps the twelve group names and their order.

Against the chapter text:

- The section "Da ontologia ao esquema" says: one schema for the urban environment, one for the design
  process, one per proposal mirroring the environment, and group prefixes that name the tables. The figure
  draws the first three and not the prefixes.
- The section names the five urban-environment groups. It never names the seven design-process groups; the
  caption mentions three of them loosely ("regras, metas e resultados de avaliação").
- Nothing in this section mentions tools, import, indicator functions or user profiles. They appear in the
  first section as general arguments for a database, and AutoCAD Map 3D is named only in chapter 4. Charts,
  Python and Matplotlib appear nowhere in the essay.
- Wording differs between text and figure: "construído" and "Edificado"; "mobilidade" and "Redes de
  mobilidade"; "sistemas de informação" (plural; the source is singular) and "Sistema de informação".
- The caption says the identical structure "permite comparar propostas entre si e com o existente". The
  source states the identical structure (p. 145) and, separately, that the tool compares proposals with
  each other and with a reference case (p. 149). It does not give the first as the reason for the second.

Glyphs and lines:

- A set of functions is drawn as a phase; user profiles and file sources are drawn as data items. None of
  the three is what its glyph means in §3.
- Flows end on schemas at the top and on groups at the right: two levels in one figure.
- About twenty nodes and seven legend keys; §1.2 point 7 puts the limit near sixteen. Canvas 768 × 600.
- The source's own lines (relations between groups) are absent, while flows the source never draws carry
  the figure's only colour.

One side finding in the chapter text, outside the figure: "tarefas de edição e fusão de tabelas". The
source has "merging tiles, deleting records, and editing tables" (p. 147).

## Owner update (2026-12-10): an updated view, not a period piece

Two instructions arrived during this read. First: the figure shows the present platform, not the 2011
tooling; AutoCAD Map 3D is obsolete. Gil, Almeida and Duarte (2011) stay as the source of the schema
structure only. Second: neither the figure nor the chapter names Carcará; the platforms are drawn as
categories, as in the hub figure on the Abordagem front page (spatial DBMS, GIS, CAD with a visual
programming interface, statistics where relevant). Product names are optional and generic names preferred.

What this settles:

- Out, as 2011 tooling: AutoCAD Map 3D, Python with Matplotlib, the plSQL indicator box, Shape-file import.
- Out, as never part of the model: user profiles (p. 144, a general capability).
- In, from the source: the database, the three kinds of schema, the twelve groups and their codes, the
  "same structure" relation.
- In, as our update: the platform categories around the database and their read-and-write flow.

Where the update gets its content. I did not open these sources; the pages are the ones the chapters cite.

- Chapter 3, first section: the GIS, the design environment and the analysis tools all pass through the
  shared database.
- Chapter 4, "Banco, SIG e programação visual": three parts, the spatial database, a GIS and a CAD with a
  visual programming interface; "O SIG e o CAD leem e gravam no mesmo banco" (Beirão, Montenegro and
  Arrobas, 2012, pp. 1127-1128; Beirão and Duarte, 2018, pp. 233, 237).
- Gil, Almeida and Duarte themselves give the general claim: a spatial database "is a platform to which
  different design and analysis tools can connect" (p. 144).

Two limits on the update:

- No source ties a platform to a schema. Gil ties roles to schemas (the urban environment serves "site
  context analysis and visualization"; the proposals are "manipulated by the design generation process",
  pp. 145-146), and chapter 4 ties roles to platforms (the GIS analyses, the CAD draws). Joining the two
  into "GIS to urban environment, CAD to proposals" is ours. The flows should therefore end on the
  database, not on a schema.
- Where indicators are computed differs between the source (functions inside the database, p. 149) and the
  present platform (a calculation module in the visual programming interface, chapter 4). The figure draws
  neither; it draws where the results are kept, the analysis and evaluation-outcome groups.

## What the figure must say in chapter 3

In the shared spatial database, the groups of the ontology become structure, as in the model of Gil,
Almeida and Duarte: a schema for the urban environment with five groups, a schema for the design process
with seven, and one schema per proposal with the structure of the urban environment, each group giving its
code to the names of its tables. The platforms of the approach, a GIS and a CAD with a visual programming
interface, read and write that one database.

A possible reading, not to be drawn unless the text says it: the three kinds of schema line up with the
three databases Beirão (2012) foresees in the paragraph just before the panel (existing data, goals and
requirements, generated data), and with the front page's "dados existentes" and "dados produzidos no
projeto: o processo e as propostas".

## Directions

### A. Faithful redraw of fig. 1

- Elements: two domain bands; twelve groups with their 36 class rows and eight ellipsis rows (p. 145);
  icons for geometry type; nine links as dashed grey relations; the proposal stack added from p. 145.
- Canvas: 768 wide, about 680 to 720 tall. Around fifty nodes.
- Drops: nothing from fig. 1.
- For: a true redraw; shows that a group is a set of tables with a geometry type, and that the model is
  open to custom tables.
- Against: it is the period piece the owner ruled out, with no place for the present platform. Three times
  the density limit, and illegible on a phone. The chapter names none of the 36 classes. Coming right after
  chapter 2's ring of 32 classes, it reads as a second class inventory. The icons and the links have no key
  in the source, so their legend would be our interpretation.

### B. Schemas and groups, with the present platforms on the database (recommended)

From Gil, Almeida and Duarte (2011):

- container: spatial database, PostgreSQL with PostGIS (p. 147), hatched;
- band `urbanenvironment`, domain code `ue` (p. 145; Table 1, p. 146), with five group items, each with
  its code: `lnd`, `blt`, `mbn`, `bnd`, `inf` (p. 145);
- band `designprocess`, domain code `dp`, with seven group items and codes `zn`, `ax`, `fp`, `sdr`, `sda`,
  `evg`, `evo`, in two labelled sets as fig. 1 arranges them: elements of the plan (groups 6-8) and design
  support information (groups 9-12) (p. 145);
- a stack "proposta 1…n", one schema per proposal (p. 145);
- one mono note in the urban environment band with a table name, `ue_blt_buildings`, to show domain, group
  and class in the name (Table 1, p. 146). No design-process table name, because the source's only example
  is misprinted;
- one relation, dashed grey, labelled "mesma estrutura", from the urban environment to the proposal stack
  (p. 145).

Our update:

- two application nodes outside the container, in the hub figure's glyph and wording: "SIG" and "CAD com
  interface de programação visual" (or the hub's "modelador algorítmico"). No product name, no Carcará;
- one two-headed cyan flow from each to the database, "lê e grava". It ends on the container's edge, with
  clear hatch between the edge and the schemas, so it reads as the database and not as one schema.

Layout and counts:

- Canvas 768 × about 592: the application row on top, the container below. Inside, a left column with the
  urban environment above and the proposal stack under it (the relation is a short vertical line), and a
  right column with the design process. The two applications sit symmetric on the axis, not centred over a
  column.
- Seventeen nodes, at the density limit. Five legend keys: database, schema, group of tables, application,
  and the two lines. One colour meaning: cyan is reading and writing.

Drops:

- From fig. 1, on purpose: feature classes, ellipsis rows, icons, and the nine links between groups. The
  chapter speaks of groups, and the source does not type the links.
- From the current figure: data sources, both 2011 tools, the indicator box and its four flows, user
  profiles, the site-context note.

For and against:

- For: every schema element has a page; the update is two nodes and one line kind, plainly marked as ours;
  no platform is tied to a schema; no overlap with the chapter 2 ring.
- Against: the platforms repeat the hub figure of the front page in a smaller form. The caption must
  separate the source from the update.

Switches for the owner:

- A third application, "Estatística e análise", to match the first section's "ferramentas de análise" and
  the hub. The default is two, as in chapter 4's three-part architecture.
- No applications at all: schemas only, 768 × about 480, fifteen nodes, no cyan. The leanest version, and
  the hub figure already carries the platforms; it does not show the update the owner asked for.
- The nine links of fig. 1 as unlabelled dashed relations. That needs the urban environment in two columns
  as in the source and a legend line that can only say "relação entre grupos, como na fonte". The default
  is to leave them out.

### C. The same, with flows drawn to each schema

- Elements: B, with the flows ending on schemas: the GIS on the urban environment, the CAD on the
  proposals, both reading the other's results, results written to the design process.
- Canvas: 768 × about 600. Six or more flow lines, crossings likely.
- For: shows who touches what.
- Against: each line joins a role from Gil (pp. 145-146) to a platform from chapter 4; no source draws or
  states it. The front page says the modeller also reads the existing situation and chapter 4 that the GIS
  reads the designs back, so an honest version needs nearly every pair connected.

Recommended: B. The schema structure stays with its source, page by page, and the update is limited to
what chapters 3 and 4 already say: the platforms read and write one database.

## Caption wording for B

Panel text (pt-br): "O banco separa o ambiente urbano existente do processo de projeto, e cada proposta
recebe um esquema próprio com a mesma estrutura do ambiente urbano. Os grupos dão o prefixo ao nome das
tabelas. Em volta do banco, o SIG e o CAD com interface de programação visual leem e gravam nele."

Source line (pt-br): "Fonte: esquemas e grupos adaptados de Gil, Almeida e Duarte (2011, p. 145, fig. 1, e
p. 145–146). As plataformas em torno do banco são atualização nossa; os autores usaram o AutoCAD Map 3D
(p. 147)."

Source line (en): "Source: schemas and groups adapted from Gil, Almeida and Duarte (2011, p. 145, fig. 1,
and pp. 145–146). The platforms around the database are our update; the authors used AutoCAD Map 3D
(p. 147)."

## Text edits that B needs (both locales)

1. Panel text and source line as above, replacing "Redesenhado de".
2. Cut "o que permite comparar propostas entre si e com o existente" from the caption, or state the two
   facts apart, each with its page (pp. 145, 149).
3. Name the seven design-process groups once, in the paragraph before the panel, with the split of p. 145:
   zones, axes and focal points as the graphic elements of the plan; regulations, analysis, evaluation goals
   and evaluation outcomes as design support information.
4. One wording for the groups in text and figure: "construído" or "edificado"; "sistema de informação" in
   the singular, as in the source.
5. One wording for the platforms in text and figure. Chapter 3 has "ambiente de projeto" in the first
   section and "CAD com interface de programação visual" in the last paragraph; the hub has "modelador
   algorítmico" and "interface visual de programação".
6. The last paragraph of chapter 3 ends "ligado ao banco pelo Carcará". Under the owner's correction that
   clause goes; the product names QGIS and Rhino with Grasshopper in the same sentence are the owner's call.
7. The panel `alt` and the figure's `aria-label` follow the new content.
