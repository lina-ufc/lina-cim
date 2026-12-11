---
citekey: moreira2018modelando
zotero: GX3P2NGD (thesis type, UFC, Fortaleza); CZNCZ937 (journalArticle record of the same thesis, with abstract; URL http://repositorio.ufc.br/handle/riufc/37245)
pdf: BGND5S5U (CZNCZ937 copy, used for page claims); 4MQ2AJYK (GX3P2NGD copy)
type: thesis
pages: printed; one page is the unnumbered right-hand page after p. 124 (cited as p. 125, number to verify)
---

# Moreira (2018): Modelando a percepção

MOREIRA, Carlos Eugênio (SOUSA, Carlos Eugênio Moreira de, as catalogued). *Modelando a percepção: o ambiente do patrimônio cultural edificado na regulação da forma urbana*. 2018. Dissertação (Mestrado em Arquitetura e Urbanismo e Design) - Programa de Pós-Graduação em Arquitetura, Urbanismo e Design, Universidade Federal do Ceará, Fortaleza, 2018. Orientador: Daniel Ribeiro Cardoso; coorientador: José Nuno Dinis Cabral Beirão.

Owner's master's thesis: a CIM-structured information framework plus a tool set to evaluate the environmental relations ("ambiência") of built heritage; functional prototype tested with Fortaleza data. Abstract (record): "Preservation of the relationships a built cultural heritage keeps with its surroundings is fundamental ... traces origins of the issue; notion of environment (ambience, surroundings, visibility) investigated via historical, ontological and practice approaches ... proposes a CIM-structured information framework plus a tool set to evaluate environmental relations of built heritage; functional prototype tested with Fortaleza data." No abstract on the GX3P2NGD record.

## Excerpts

- **E1** p. 51 · `formulation` · checked · apud Rabello (2009)
  Note: neighbouring buildings must not disturb the ambience by volume, rhythm, height, colour or other architectural element.
- **E2** p. 83, 86 · `formulation`, `evaluation` · checked · apud Benedikt (1979)
  Note: visible surface area of an object as a measure of the information an observer receives from it; loss of visual access and imbalance between the information from the monument and from surrounding buildings both alter the ambience.
- **E3** p. 86, 89, 91 · `evaluation` · checked
  Note: three indices: visibility index (how visible the listed building is from public-access areas), visual reach index (territorial extent of that visibility), compared perception index (ratio between the visibility of the building and the sum of the visibilities of the context buildings); public-access areas as the domain.
- **E4** p. 121 · `generation`, `implementation-gap` · checked
  Note: future work: simulate scenarios in which existing buildings are replaced by the maximum building potential of the lot, recalculate the indices at each swap; basis for form-control rules, a list of the lots that really compose the surroundings, and negotiation of transfer of development rights. The current version handles description only.
- **E5** p. 125 (number to verify) · `evaluation`, `judgement`, `implementation-gap` · checked
  Note: only a share of the dimensions of ambience is evaluated; even with a fully developed system, discretionary judgement by the actors involved remains necessary.
- **E6** p. 65, 69 · `cycle`, `cim-term` · reader
  Note: presents the City Induction cycle, though not as a description of his own tool.
- **E7** p. 74 · `database`, `grasshopper` · reader
  Note: continuous flow of information between applications around a central repository, as described by Moreira (2018, p. 74); used in draft v2 for the working environment (GIS for mapping and spatial analysis; CAD with visual programming for design and indicators; both read from the database, results return to it).
- **E8** p. 65 · `cycle` · checked (via record 12)
  Note: maps formulation, generation and evaluation to pre-design, design and post-design. Conflicts with Duarte et al. (2012, pp. 95, 99), where evaluation comes early in design.
- **E9** p. 69 (figs. 05 and 06) · `cycle`, `database` · checked (via record 12)
  Note: fig. 05 keeps Duarte et al. fig. 1's topology (merged two-headed arrows, no edge labels, hatched GIS/CAD container, `dados` in, `plano` out). Fig. 06, after Beirão (2012a, p. 1127), draws one database split into existing and produced information, with SIG, IVP and CAD around it and a dashed node for measurements and calculations.
- **E10** p. 76 · `database`, `grasshopper` · checked (via record 12)
  Note: fig. 07 hangs the SIG, the statistics package (SAP) and IVP with CAD off the database, with no phases. Correction: `carcara-essay-sources.md` places fig. 07 on p. 77; it is on p. 76.
- **E11** p. 67 (PDF 34; embedded raster 2009 x 2571 px) · `ontology` · checked (traced)
  Note: fig. 04, the city ontology, redrawn from Beirão (2012, p. 93, fig. 9); solid line = primary relation, dashed = secondary. Edge list traced 2026-12-10 from the raster (see `12-ontology-figure-edges.md`): 8 systems; layout chosen by the owner 2026-12-10 (option E5: circular ring, systems as panels in thesis order 01-08, no CIDADE node, one port per class, cross-system links as clamped cubic B-splines, line colour = source system).
- **E12** p. 68 · `cycle` · reader
  Note: the diagram point used in the Carcará essay (record: "the diagram point is p. 68 only").
- **E13** p. 74 · `database`, `grasshopper`, `cim-term` · reader
  Note: no product name ("Carcará" has no hit in the full text); described as an unnamed "framework informacional" / "framework digital" / "dispositivo" / "protótipo", a prototype CIM in the Beirão (2012a) mould, composed of a DBMS, a GIS and an "algorithmic modeller" = CAD + visual programming interface (Rhino + Grasshopper); two parts: the informational framework and the toolset for ambience analysis that runs inside it (pp. 73-74). Clusters called "clusters criados para operação do sistema" (pp. 74, 108, 120, Quadros 04-06). The DB is the central repository every application connects to, keeping a continuous information flow; PostgreSQL free, active community, access to specific portions of data via SQL; PostGIS: geographic objects and spatial queries "at low level"; QGIS has native PostgreSQL connectivity; Rhino commercial but exports to many formats; Grasshopper free visual programming plugin. Grasshopper 6 vs 5 version caution (fn. 40).
- **E14** p. 68 · `grasshopper` · reader
  Note: a visual programming interface lets people use programming functionality without knowing a language and shows a process as a diagram (citing Beirão's line of work).
- **E15** p. 66 · `database` · reader · apud Gil, Almeida & Duarte (2011)
  Note: database advantages listed: access profiles per user, a connector between platforms with incremental adoption, wide range of data, single remote repository avoiding duplication.
- **E16** p. 75-77 (Figs 07-10) · `database`, `grasshopper` · reader
  Note: fig. 07 is the proposed structure (printed p. 77 in carcara-essay-sources.md; p. 76 in 12-cycle-figure-sources.md: see Analysis); a predictive-analysis package (SAP) is the author's "modest contribution" to Beirão's model (p. 75). Data hosted on the university IT secretariat servers, reached only through VPN plus DB user/password (p. 74). DB to Grasshopper needs an add-on (Slingshot!) plus an OS-level connection driver; the thesis used the ODBC standard (fn. 41, p. 75). Results go back to the DB so other apps read them as shapefile (p. 108, Fig 27). Relational model (p. 75, Fig 08); Slingshot's "ODBC Query" takes a connection string and a boolean toggle plus raw SQL; outputs an error string, a filtered list and the full result (p. 76, Fig 09: inputs CString, CToggle, Query, Column; outputs Out, CResult, QResult). Writing SQL as text is a barrier with low usability (p. 77); solution: Grasshopper clusters keeping the fixed SQL structure hidden and exposing the variable parts as inputs joined by text concatenation (p. 77, Fig 10).
- **E17** p. 77, 140-143 (Quadro 05) · `database`, `grasshopper` · reader
  Note: query layout: a first series of clusters browses the database's own structure, each output feeding the next: all schemas, all tables of a schema, all columns of a table, all values of a column; then geometry clusters. Quadro 05: Query Schemas, Tables, Columns, Values, Geometric Entities, Values with spatial filter (filter = a feature in another table chosen by column/value), Geometries with spatial filter, buffer-zone variants of both (filter = a user point plus radius, with SRID), Create Shapefile (writes a new geometry table, with a "replace table?" option). Every query cluster has CString and CToggle as inputs and an "Exceptions" text output.
- **E18** p. 77-79 (Fig 11) · `database`, `grasshopper` · reader
  Note: the DB stores geometry as hex-encoded well-known binary, unreadable for the modeller; fix: a PostGIS function translating to WKT, then native text operators split and reorganise the coordinates to rebuild the geometry in Rhino.
- **E19** p. 120-121, fn. 52 · `database` · reader
  Note: Fortaleza lies in UTM zone 24 S; Rhino shows representation errors at that magnitude and Grasshopper turns numbers above 6 digits into scientific notation. Solution: "coordinate correction parameters" on every geometry cluster (`_cX`, `_cY` typed as text, Quadro 05) embedding a PostGIS `ST_Translate` in the cluster's SQL, with the inverse applied when sending data back (pp. 120-121).
- **E20** p. 138-139, 144-145 (Quadros 04, 06) · `grasshopper` · reader
  Note: Quadro 04 "modeling" category includes Building Meshes (extrude footprints with a list of heights) and a duplicate-polyline index finder; Quadro 06 "surrounding analysis" category (potential visibility points on a grid, potentially visible surface, information units). The 2022 paper's five groups (Modelling, Queries, Utilities, Dataviz, Surrounding Analysis) grow from these three categories.
- **E21** p. 78-79 (Fig 12) · `grasshopper` · reader
  Note: test of the framework: three Fortaleza layers (neighbourhoods, building footprints with heights, squares/parks): filter five neighbourhood polygons by name, use as spatial filters on the other tables, extrude buildings by height, colour by value (cyan/yellow/magenta), compute distance to the nearest square. No plotting beyond coloured Rhino geometry (p. 79).
- **E22** p. 108, 116, 118-119, 122-124, 121, 124 · `implementation-gap`, `grasshopper` · reader
  Note: documented limits: Grasshopper has no native loops, so the Anemone plugin was added (pp. 108, 116); GH is single-core and analyses take hours; the author suggests moving the logic to C# (pp. 122-124, fn. 54); data not structured by a city ontology, forcing parallel clean-up processes (pp. 118-119); the system should be reusable beyond heritage; Lima (2017) used a preliminary version on informal settlements (p. 124); only the "description" scientific input is implemented, prediction and prescription are future work (p. 121). Data compiled into shapefiles (pp. 105-107).
- **E23** p. 64-66, 69 (Fig 05) · `pattern-language`, `design-pattern`, `cycle` · reader
  Note: section "a emergência dos CIM" (pp. 64-71): City Induction (Duarte et al. 2012) ontology plus three-phase process; pattern language (Alexander et al. 2013, 36th printing) as the basis of formulation/pre-design (pp. 65-66); Gamma et al. (1995) mentioned only as part of that project, not applied by the thesis to its own clusters (p. 66); Duarte (2005), Stiny (1980, 1981) discursive grammar for generation; Hillier & Hanson (1989) and Hillier & Iida (2005) space syntax for evaluation; Klosterman (1997, 2001) and Harris & Batty (1993) planning support systems (pp. 66, 73); Khemlani (2005, 2016) the basic CIM idea (pp. 64-65); Pettit et al. (2018), Vonk, Geertman & Schot (2005) PSS adoption bottlenecks (p. 64).
- **E24** p. 69, 106 (figs. 06, 25; PDF sheets 35, 54) · `cycle`, `database` · reader
  Note: diagram-language-thesis.md: fig. 06 is Beirão's CIM structure (BD, SIG, IVP, CAD, "medições e cálculos" with cyan information-flow arrows; hatched container "interface de projeto"); fig. 04 (p. 67, PDF 34) the ontology with 32 coded classes in eight grey bands [01]-[08] under a "CIDADE" header, the densest diagram; fig. 25 (p. 106) flowchart of shapefile creation from five municipal/federal sources. Caption pattern: "[FIGURA nn] sentence. Fonte: ...".
- **E25** p. 125 (PDF 63, right-hand column; unnumbered page after p. 124) · `judgement`, `evaluation` · checked (ARS ch4 review, 2026-12-11)
  > "ainda se farão necessárias apreciações de caráter discricionário pelos atores envolvidos no processo"
  Note: Supports that discretionary judgement remains even with a full system. Does not support "as impressões das pessoas ... são dados de avaliação" (review F06). Page number inferred.
- **E26** p. 69 (PDF 35, right column) · `cycle`, `ontology` · checked (ARS ch4 review, 2026-12-11)
  > "Redesenhada e traduzida pelo autor com base em Duarte et al. (2012, p. 84)."
  Note: Fig. 05 caption: ontology structure for the planning process in City Induction.

## Analysis

- Row "Heritage ambience" of the advisor's table: formulation = ambience as visual access to the listed building and balance with its context [F]; evaluation = visibility index, visual reach index, compared perception index [F]; generation = regulation of surroundings form from scenarios at maximum building potential, surroundings list, transfer of development rights [F, future work in the source].
- Surname mismatch: the Zotero catalogue lists the author as "Sousa", and Lima et al. 2020 cite it as "Sousa (2018)". On the site use Moreira, with an owner-chosen note on the library entry if wanted. Total page count not read.
- Derived papers (see their cards): Moreira, Cardoso & Beirão (2019) (QRAWVGAN = FQ9HNEBV); Simões, Cardoso & Moreira (2018); Moreira, Cardoso ... ICCSA bookSection (EFAV9QE6, not inspected). The advisor did not use Moreira, Cardoso & Beirão (2019) because its PDF in Zotero has no printed page numbers and the dissertation covers the same claims.
- Theory in library (collection _DISSERTAÇÃO / TRABALHO METODOLOGIA / PATRIMÔNIO): Cureau 2009 (IN6HWG7J), Viegas & Teixeira 2015 (JZJGS36E), Marchesan 2013 (Q59R4Z4S), Motta & Thompson 2010 (AZHW85JX), Menezes et al. (NS9V6R6F). No thesis-citation note found.
- Discourse survey: CZNCZ937 "Moreira (Sousa) 2018", information modelling (CIM keyword) as support to urban-form regulation; borderline group B.
- ABNT as used on the site: MOREIRA, E. Modelando a percepção: o ambiente do patrimônio cultural edificado na regulação da forma urbana. Dissertação (Mestrado em Arquitetura e Urbanismo e Design), Programa de Pós-Graduação em Arquitetura, Urbanismo e Design, Universidade Federal do Ceará, Fortaleza, 2018. Orientador: Daniel Ribeiro Cardoso; coorientador: José Nuno Dinis Cabral Beirão.
- Handoff record: the main session re-checked Moreira (2018) p. 121, 125 against the PDF; all hold.
- Fig. 07 page: p. 76 (record 12-cycle-figure-sources.md), not p. 77 as in `carcara-essay-sources.md`; the Carcará essay's note should be checked. Conflict between records noted in the back-fill report.
- Key finding for the Carcará essay: the thesis never uses the name "Carcará". It does NOT claim its own tool is built on Gamma-style design patterns: Gamma and Alexander appear only when describing City Induction (Duarte et al. 2012). The "built on design patterns" claim comes from the 2022 paper (see `moreira2022use.md`; synthesis note §2.5), not from the thesis. The thesis cites Alexander as the 2013 print (36th printing) of the same book; the synthesis table lists 1977.
- Page convention in carcara-essay-sources.md: printed page numbers; the PDF has 74 sheets, each a two-page spread (sheet n carries printed pages 2n-2 and 2n-1). Part pages: abstract p. 5; section "em busca de um sistema integrado..." pp. 74-81 (core); "modelando um processo de análise" pp. 82-95 (visual-access indices); "implementando o processo de análise" pp. 105-117; considerações finais pp. 118-125; apêndice pp. 134-145 (Quadro 03 variables 135-137).
- Then vs. now (record rows): thesis clusters (three categories) vs. plugin (32 components, four subcategories); Slingshot/ODBC raw SQL vs. psycopg2 (no ODBC); cluster = visual wiring of text concatenation vs. thin code.py over the pure-Python library; hex WKB to WKT vs. WKT converters, correction-free; `_cX`/`_cY` text vs. `Cx`/`Cy` validated numeric text never float()-parsed; browsing chain survives, spatial filter is now a drawn boundary, buffer variants no longer separate (check COMPONENTS.md); Building Meshes was a cluster, now Python in `crc_modules/rhino/building_mesh.py` (do not say C#); no plotting then vs. 04.Dataviz now; Surrounding Analysis group not carried over (do not promise). Do not claim a C# core or a speed measurement.
- Unresolved facts before publishing: how buffer-zone queries are exposed in the current plugin; whether the 2022 "Geometry Types" component has a successor; whether "design patterns" wording is acceptable given the spec silence.
- Title punctuation: ARS review ch1 F11(d): the essay prints "Modelando a percepção: o ambiente..." while carcara-essay-sources.md records it without punctuation; confirm against the title page. The thesis is cited as Sousa (2018) in these records; the owner's name is Moreira (see `moreira2018modelando` vs `sousa2020operationalization`).
- ARS review ch2 F11: the chapter cited the thesis only for the problem of coordinates, not the fix (pp. 120-121); say "problem, thesis fix, hardened rule".

## Used in

- `src/content/docs/pt-br/approach/o-processo.mdx` (proposed text: Formular, Avaliar, Gerar, limits).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/06-ch4-advisor.md` (claims 17-18, 32, 44, 50-51, 53, §2); `docs/superpowers/plans/2026-12-08-cim-site/records/06-citation-facts.md` (§6); `docs/superpowers/plans/2026-12-08-cim-site/records/10-zotero-sources.md` (§2). Cited as "Sousa (2018)" in `lima2020data.md`.
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/06-cim-discourse-survey.md`.
- Draft v2 (`docs/superpowers/plans/2026-12-08-cim-site/records/06-ch4-draft-v2.mdx`): Moreira (2018, p. 74).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/12-cycle-figure-sources.md`; `docs/superpowers/plans/2026-12-08-cim-site/records/12-ontology-figure-edges.md`.
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/carcara-essay-sources.md` (§0-§3).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/ars-review-ch1.md`, `docs/superpowers/plans/2026-12-08-cim-site/records/ars-review-ch2.md` (F11), `docs/superpowers/plans/2026-12-08-cim-site/records/diagram-language-thesis.md`, `docs/superpowers/plans/2026-12-08-cim-site/records/diagram-review.md` (CycleDiagram, checked against p. 69).
- Site: `src/content/docs/pt-br/approach/a-cidade-complexa.mdx` (Publication list and body citations); `src/content/docs/pt-br/approach/dois-sentidos.mdx` (Publication list and body citations); `src/content/docs/pt-br/approach/o-processo.mdx` (Publication list and body citations); `src/content/docs/pt-br/tools/carcara/ensaio/a-logica.mdx` (Publication list and body citations); `src/content/docs/pt-br/tools/carcara/ensaio/as-consultas.mdx` (Publication list and body citations)
- Review: `docs/superpowers/plans/2026-12-08-cim-site/records/ars-review-ch4-framework.md` (2026-12-11): pages checked at source for chapter 4 (excerpts E25-E26).
