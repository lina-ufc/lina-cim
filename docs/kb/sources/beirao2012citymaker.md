---
citekey: beirao2012citymaker
zotero: QZ7KUZ2F
pdf: 8P9C9CH8 (duplicate TNGJ6DLK)
type: thesis
pages: printed = PDF - 2 (printed 39 = PDF 41)
---

# Beirão (2012): CItyMaker

BEIRÃO, J. N. *CItyMaker: designing grammars for urban design*. Tese (Doutorado), Delft University of Technology, Delft, 2012.

Generation module of City Induction. Urban grammars made of 45 Urban Induction Patterns (UIPs) in six sets, reverse-engineered from four plans (Praia, Moita, IJburg, Ypenburg). Ontology of the urban design process controls which UIP may follow. Two prototypes: Model A (AutoCAD Civil 3D) and Model B (Rhino + Grasshopper, with Nourian and Arrobas). Spacematrix density indicators updated move by move. Built as a tool usable on its own.

## Excerpts

- **E1** p. 39 (PDF 41) · `cycle` · checked · apud Lawson (2006)
  > "Lawson explains the design activity as a problem and solution negotiation process using analysis, synthesis and evaluation, in which the order is not really mandatory"
  Note: cite as Lawson (2006 apud Beirão, 2012, p. 39). Same page: design may start from a hypothetical solution, a "primary generator" (Darke 1979). Also p. 75–76: feedback loops "in any direction".
- **E2** p. 42 (PDF 44) · `evaluation`, `reference-values`, `analysis-vs-evaluation` · reader
  > "Evaluation is based on analytical procedures but compares the results of these procedures with a previously validated system of values that is set as a benchmark."
- **E3** p. 42 · `reference-values` · reader
  Note: benchmarks tie to programmatic goals, which evolve in negotiation with the design, so their definition "can become caught up in a closed circle". No globally valid benchmark system.
- **E4** p. 111 (PDF 113) · `cycle`, `scale` · reader
  > "a UIP, being a discursive grammar, contains a formulation-generation-evaluation structure that is locally applied if a set of circumstances is recognised"
- **E5** p. 125 (PDF 127) · `cycle`, `evaluation`, `formulation` · reader
  > Point 10 "concerns the real feedback loop where the information produced by the evaluation returns to formulation and generation in order to fine-tune the goals and designs."
- **E6** p. 108 (PDF 110) · `ontology` · reader
  > the ontology plays "a fundamental role in communicating between the three City Induction modules: 4CityPlan… CItyMaker… and EvModule."
- **E7** p. 227 (PDF 229) · `cim-term` · reader
  > "the structure proposed at the level of the City Induction goals is, in fact, a City Information Model (CIM), for which CItyMaker represents the design environment."
  Note: check against the Carcará framing before citing.
- **E8** p. 242 · `theory-choice`, `evaluation` · reader
  > "CItyMaker only generates the data needed for evaluation and does not constrain design exploration in any way."
- **E9** p. 31; p. 242 (PDF 244) · `implementation-gap` · reader
  Note: "an autonomous urban design tool that can be used independently of the formulation and evaluation models"; scope "involves only the design phase and does not include programme formulation or design evaluation".
- **E10** p. 239 (PDF 241); p. 243 · `database`, `implementation-gap` · reader
  Note: "no data has been exported to the City Induction database yet" (Model B); ontologies of formulation and generation still to be merged.
- **E11** p. 87 (PDF 89) · `formulation`, `generation` · reader
  Note: "the consequent of the programme formulation machine becomes the predicate of the design generation machine". Tight coupling: open theory still needs shared vocabulary.
- **E12** p. 116–117 (PDF 118–119) · `cycle` · reader
  Note: 11-step cycle: context analysis (formulation), programme formulation, drawing base, specification check, reference selection, UIP generation, parameters, reflective loop, plan output, evaluation, loop back.
- **E13** p. 175, 209–210, 234 · `evaluation`, `density` · reader
  Note: continuous density feedback; "ongoing evaluations… before considering a solution for more extensive evaluation procedures" (p. 234). Dorst's determined vs. undetermined components (p. 209).
- **E14** p. 125 (PDF 127) · `database`, `alternatives` · reader
  Note: generation databases: existing data; goals and requirements; generated data incl. a register of UIP sequence, options and parameters. "History registry (not implemented yet)" (p. 239). No per-alternative schema.
- **E15** p. 36–38, 113, 250 · `generation`, `alternatives` · reader
  Note: flexibility = "design of systems of solutions rather than one single solution"; the plan is "an illustrative instantiation" of a customised grammar.
- **E16** p. 85–87 · `participation`, `formulation` · reader
  Note: "Design machine 1", participatory vision (fact and concept patterns) before programme formulation.
- **E17** p. 41 · `database`, `grasshopper` · reader
  Note: CAD would support synthesis better if "reading data directly from the GIS database and generating new data… in the GIS database".
- **E18** p. 205, 239–240, 251 · `grasshopper` · reader
  Note: Model B in Rhino/Grasshopper; limits: feed-forward only, no recursion, slow on large areas, two environments. Topology-based evaluation (space syntax) not integrated in real time (p. 240).
- **E19** p. 173 fn 25; p. 210 · `generation` · reader
  Note: outputs "provide data for the elaboration of the plan's regulations"; layouts ending in "regulations for block design rather than specific morphological types".
- **E20** p. 39 · `cycle`, `database` · reader
  Note: claims record S4: design (incl. context and evaluation) is a negotiation of analysis, synthesis and evaluation in no fixed order (Lawson); in practice the three use separate procedures and tools; better integration of GIS and CAD tools and attention to data flow ("information support") improves results.
- **E21** p. 40 · `database`, `grasshopper`, `implementation-gap` · reader
  Note: analysis and design live in different software cultures (analysis in GIS, design in CAD); interoperability fails technically (topology, data-to-representation links) and methodologically (GIS data are queried not altered; designers want to alter).
- **E22** p. 39 and note 2 · `participation`, `scale` · reader
  Note: urban design differs from architecture: the object is a system of objects, shaped by many, often unknowable stakeholders; adds unpredictability.
- **E23** p. 27-29 · `cim-term`, `density` · reader
  Note: distinguishes design-support tools (analysis, simulation) from design tools; simulation informs design but has different goals; density indicators are common currency among designers, stakeholders and municipal planners.
- **E24** p. 29 · `cycle`, `formulation`, `generation`, `evaluation` · reader
  Note: City Induction idea: integrate CAD into a GIS environment to use existing urban-analysis tools directly with generative design tools; three modules: formulation (4CityPlan), generation (CItyMaker), evaluation (EvModule).
- **E25** p. 77 · `ontology`, `database` · reader
  Note: section 4.6: GIS problems named as data compatibility, relations between data kinds, keeping links during design operations, CAD-GIS interoperability; all need shared representations; ontologies are the usual device, built as interoperability devices for data sharing.
- **E26** p. 78 · `ontology`, `cim-term` · reader
  Note: ontologies are by definition incomplete and evolve; weak top-level structure forces rebuilding while detail is easy to refine; CityGML is extensive but mismatches street classification work such as Marshall 2002, so a city-design ontology is not settled by a standard.
- **E27** p. 125 · `database` · reader
  Note: CItyMaker needs three kinds of databases: existing data (context, regulations, standards), goals and requirements, generated data including a register of the design sequence.
- **E28** p. 171, 173 · `ontology`, `generation` · reader
  Note: design ontology organised as thematic systems: street, built, property, natural, reference, public space, activity, detail (city character); relations between classes (primary/secondary) govern which patterns may apply and give inheritance and a layered structure (points/lines/polygons per class) keeping output GIS-compatible.
- **E29** p. 173 · `ontology`, `density`, `grasshopper` · reader
  Note: the ontology stores definitions, measures and density goals used in data-based decisions; the parallel grammar structure by class and geometry type guarantees GIS-appropriate output.
- **E30** p. 180-183 · `grasshopper`, `theory-choice` · reader
  Note: survey of platforms (CityCAD, CityEngine, CityZoom, Civil 3D) against 11 criteria derived from "what a CIM should be" (ontology, regulations, context, programme formulation, design patterns, generative model, indicators, data-design interaction, visualisation, evaluation, API); none met all; API availability decided the choice. Also pp. 40, 181-183 in thread T5.
- **E31** p. 222-223 · `grasshopper` · reader
  Note: Model A (AutoCAD, GIS-integrated, data stored in DB, heavy coding) vs Model B (Rhino + Grasshopper, easy to extend, real-time update, GIS only linkable, slow with heavy geometry).
- **E32** p. 227 · `cim-term`, `ontology` · reader
  > "BIM is, in fact, the structure in question and as such the answer is yes"
  Note: CIM argued as BIM's analogue: BIM has an ontology of walls, windows, rooms; CIM one of axes, streets, components, blocks, buildings, plots. To meet BIM sceptics' complaint about early decisions, CItyMaker starts from axes, a GIS-native element.
- **E33** p. 227-230 · `cim-term`, `ontology`, `generation`, `grasshopper` · reader
  Note: recommendations for CIM development: (1) a GIS-compatible ontology of the urban design process (not only the environment) including base measurements for indicators; (2) generative features; (3) hide grammars, use urban-designer language via design patterns; (4) abstract, customisable patterns; (5) indicators captured from the model; (6) visible, queryable information; (7) reactive model; (8) selectable design moves; goals include compatibility with GIS and storing design-driven information in GIS.
- **E34** p. 233 · `participation`, `alternatives` · reader
  Note: flexibility is the answer to complexity: design systems able to absorb change, support negotiation rather than top-down decision.
- **E35** p. 93 (fig. 9) · `ontology` · checked (via record 12)
  Note: source figure of the city ontology that Moreira (2018, fig. 04, p. 67) redraws; eight systems.
- **E36** p. 31 (PDF 33) · `generation`, `implementation-gap` · checked (ARS ch4 review, 2026-12-11)
  > "an autonomous urban design tool that can be used independently of the formulation and evaluation models"
- **E37** p. 38 (PDF 40) · `generation`, `alternatives` · checked (ARS ch4 review, 2026-12-11)
  > "the design of systems of solutions rather than one single solution"
  Note: Weak support for pp. 36-38 as cited at chapter 4 L116 (rules define a system of solutions).
- **E38** p. 39 (PDF 41) · `cycle` · checked (ARS ch4 review, 2026-12-11)
  > "a hypothetical solution – a primary generator (Darke, 1979)"
  Note: Apud Darke; the proposal that comes first and forces the problem description to adjust.
- **E39** p. 42 (PDF 44) · `reference-values` · checked (ARS ch4 review, 2026-12-11)
  > "the definition of benchmarks can become caught up in a closed circle"
  Note: Context: benchmarks relate to programmatic goals, and problem formulation evolves through negotiation with the solution.
- **E40** p. 75 (PDF 77) · `cycle` · checked (ARS ch4 review, 2026-12-11)
  > "design is negotiation between problem and solution through analysis, synthesis and evaluation"
  Note: Apud Lawson (2006): "Lawson (2006) proposes ... stating that design is negotiation between problem and solution".
- **E41** p. 87 (PDF 89) · `formulation`, `generation` · checked (ARS ch4 review, 2026-12-11)
  > "the consequent of the programme formulation machine (Design machine 2) becomes the predicate of the design generation machine"
- **E42** p. 108 (PDF 110) · `ontology` · checked (ARS ch4 review, 2026-12-11)
  > "a fundamental role in communicating between the three City Induction modules"
  Note: Original: "It also plays a fundamental role in communicating between the three City Induction modules" (the city ontology).
- **E43** p. 125 (PDF 127) · `database`, `alternatives` · checked (ARS ch4 review, 2026-12-11)
  > "a register of the design sequence (defined in terms of patterns, optional rules and parameters)"
  Note: The recipe stored with each alternative (chapter 4, L124).
- **E44** p. 234 (PDF 236) · `evaluation`, `density` · checked (ARS ch4 review, 2026-12-11)
  > "ongoing evaluations of his/her design decisions before considering a solution for more extensive evaluation procedures"
- **E45** p. 126 (PDF 128) · `generation` · checked (ARS ch4 review, 2026-12-11)
  > "Input Urban Parameters / Control Parameters"
  Note: Table 8 heading. Weak support for pp. 124-126 as cited at chapter 4 L92; the formulation link rests on Duarte et al. p. 94.

## Analysis

- Beirão's trio (analysis/synthesis/evaluation, from Lawson) is not the City Induction trio; he maps them himself (p. 116).
- Departures from Duarte et al. (2012): autonomous module; evaluation moves inside generation as continuous feedback; the triad recurs at the scale of a single move; pre-formulation participatory stage.
- Supports chapter 4 on: cycles, theories as choices, evaluation needs benchmarks, generation as system of solutions, CAD–GIS integration as the core problem. Does not support: per-alternative schema, regulatory/predictive grammars (those are Beirão & Duarte 2018), any risk/heritage/habitability example.
- Precedent for Grasshopper as platform.
- Page offset conflict: this card's front matter says printed = PDF - 2; the claims record says printed = PDF - 1 ("checked on chapter openings", 06-claims-design-lineage.md:81). Unresolved; check before citing PDF pages.
- Thesis record: 276 pp., A+BE Architecture and the Built Environment 05/2012, TU Delft, Faculty of Architecture, Department of Urbanism. No DOI printed. Model A pp. 192-205 not read in the claims round (pp. 222-223 summary only).
- Class systems: eight systems here (p. 171) vs five in Duarte et al. (2012) and Beirão & Duarte (2018): do not present as one fixed list.
- Review item 17: "Beirão (2012)" and "Beirão et al. (2012)" are two different works by the same first author and year; always write "Beirão, Montenegro e Arrobas (2012)" for the PNUM paper. Item 19: the source lists "eixos, ruas, componentes, quadras, edifícios e lotes" (p. 227): keep "componentes". Item 42: the API decided the platform choice (p. 180-183), not merely "pesou".
- Review item 31: the GIS-vs-CAD software-cultures passage (p. 40) is told in chapter 4 only; keep it there.

## Used in

- `src/content/docs/pt-br/approach/o-processo.mdx`: note "Duarte et al. (2012, p. 101); Beirão (2012, p. 39)" (fix attribution to Lawson apud, synthesis §3.1).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/ch4-ci-theses/out-beirao.md`, `.../synthesis.md`.
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/06-claims-design-lineage.md` (S4, threads T1-T6).
- Draft v2 (`docs/superpowers/plans/2026-12-08-cim-site/records/06-ch4-draft-v2.mdx`): notes cite Beirão (2012, p. 39, 40, 180-183, 222); ABNT entry kept short: BEIRÃO, J. N. CItyMaker: designing grammars for urban design. Tese (Doutorado), Delft University of Technology, Delft, 2012.
- Site: `a-logica.mdx` (Carcará essay), `dois-sentidos.mdx`, `o-processo.mdx`. Review: `docs/superpowers/plans/2026-12-08-cim-site/records/06-fable-review.md` (items 17, 19, 31, 42).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/12-ontology-figure-edges.md`.
- Site: `src/content/docs/pt-br/approach/dois-sentidos.mdx` (Publication list and body citations); `src/content/docs/pt-br/approach/o-processo.mdx` (Publication list and body citations); `src/content/docs/pt-br/approach/os-dados-no-centro.mdx` (Publication list and body citations); `src/content/docs/pt-br/tools/carcara/ensaio/a-logica.mdx` (Publication list and body citations)
- Review: `docs/superpowers/plans/2026-12-08-cim-site/records/ars-review-ch4-framework.md` (2026-12-11): pages checked at source for chapter 4 (excerpts E36-E45).
