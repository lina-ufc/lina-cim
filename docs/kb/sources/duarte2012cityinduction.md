---
citekey: duarte2012cityinduction
zotero: D7M2683D
pdf: MXUMWTBW (also reproduced in Montenegro 2015 annex, PDF 286–313, partly image-only)
type: chapter
pages: printed pages of the Springer chapter (79–104). Montenegro annex PDF page given when read there.
---

# Duarte et al. (2012): City Induction

DUARTE, J. P.; BEIRÃO, J. N.; MONTENEGRO, N.; GIL, J. City Induction: a model for formulating, generating, and evaluating urban designs. In: ARISONA, S. M. et al. (ed.). *Digital urban modeling and simulation*. Berlin: Springer, 2012. p. 79–104. (Communications in Computer and Information Science, 242).

The founding description of City Induction: three submodels (formulation, generation, evaluation), each on a theory (pattern language; shape and description grammars; space syntax and sustainable urban form), joined by a common ontology and database, repeated in cycles over time and scale.

## Excerpts

- **E1** p. 83 (Montenegro annex PDF 292) · `formulation`, `pattern-language` · reader
  Note: formulation "lays its foundations on Alexander's pattern language"; a "formulation grammar that generates the program from an interpretation of the context".
- **E2** p. 83 (PDF 292) · `ontology` · reader
  Note: a common ontology "guarantees the syntactic and semantic interoperability" of the modules.
- **E3** p. 94 (PDF 303) · `cycle`, `generation`, `database` · reader
  Note: pattern-sequence DB lets generation "respond to feedback from both the evaluation module and the formulation module"; control data "might be set by the formulation module and reset by the designer"; quality standards and regulations as separate DBs; generated data matched against input requirement tables.
- **E4** p. 96 · `evaluation`, `reference-values` · not verified
  Note: evaluation structure cited in chapter 4. Image-only in the Montenegro annex copy; check in MXUMWTBW. The five-level structure is verified in Gil & Duarte (2013) via Gil (2016, p. 78).
- **E5** p. 79 (abstract), 82-83 · `formulation`, `generation`, `evaluation`, `theory-choice` · reader
  Note: three sub-models: formulation (programme from context, based on Alexander's pattern language), generation (urban plans matching the programme, Stiny's shape and description grammars), evaluation (analysing, comparing and ranking alternatives, from Hillier's space syntax plus sustainable-urban-form theory).
- **E6** p. 79 (abstract), 81-83 · `ontology`, `database`, `grasshopper` · reader
  > "guarantees the syntactic and semantic interoperability among the three sub-models"
  Note: the common urban space ontology is used to structure and codify information in a GIS that is the kernel of the implementation, with CAD building 3D models from the GIS content.
- **E7** p. 81-83 · `grasshopper`, `database` · reader
  Note: platform statement: GIS as core, CAD as 3D constructor from GIS data; tools such as AutoCAD Civil 3D already combine GIS and 3D CAD capabilities.
- **E8** p. 84 · `ontology` · reader
  Note: two ontologies: environment ontology (context, then context plus solution) and process ontology (the development methodology); together the protocol through which the three modules communicate.
- **E9** p. 84-85 · `ontology`, `typology` · reader
  Note: environment ontology has five main classes/sub-ontologies: Networks, Blocks, Zones, Landscapes, Focal Points (the last partly inspired by Lynch); "systems" are autonomous semantic units (e.g. street network inside Networks) divided into object classes, object types, dimensional parameters and qualitative attributes; each system encodes a way of understanding cities, e.g. "city as a street system".
- **E10** p. 85-86 (Fig. 3) · `ontology` · reader
  Note: street system example: Axial Network, Transportation Network, Street Nomenclature (cultural names such as boulevard), Street Descriptions, Street Components; the ontology records cultural and functional readings of the same street.
- **E11** p. 86 · `ontology`, `formulation` · reader
  Note: process ontology covers pre-design, design and post-design stages, data types and participants; its formulation part uses taxonomy/partonomy/mereology relations.
- **E12** p. 90 · `ontology` · reader
  Note: reasons to build the ontology: shared understanding of information structure across people and software, reuse of domain knowledge, explicit assumptions, separation of concept knowledge from operations knowledge; building an ontology is formally equivalent to building a description grammar. Protégé-OWL used for formulation rules (per thread T3 of the claims record).
- **E13** p. 93 · `database`, `generation` · reader
  Note: generation module: the input database is interactive and dynamic, updated by the designer and by generated outputs, because not all data is known at the start and design proceeds in phases (guidelines, grids and networks, urban units, public-space details).
- **E14** p. 95 · `generation`, `grasshopper`, `evaluation` · reader
  Note: generation module summarised as a rule-based CAD environment linked to a GIS environment; benefits: fast generation and design exploration, export of plans to a geo-referenced GIS context for assessment feedback, output data that supports reflective exploration.
- **E15** p. 95 · `evaluation`, `scale` · reader
  Note: evaluation applies in site/context analysis, vision evaluation and post-implementation monitoring; the module targets early design, assessing performance potential of alternatives against sustainable urban development principles.
- **E16** p. 97-98 · `database`, `ontology`, `evaluation`, `generation` · reader
  Note: designs to be evaluated are stored in a spatial database (geometry plus attributes) whose structure is defined by the shared ontology (p. 97); evaluation outputs (large volumes of indicator values) are stored in the project spatial database and can drive the generation module, e.g. optimisation (p. 98).
- **E17** p. 99 · `evaluation`, `feedforward` · reader
  Note: evaluation is not a rating applied at the end; it feeds back during early design with limited information and supports multi-stakeholder decisions.
- **E18** p. 101 · `cycle`, `scale` · reader
  Note: the urban development process is not one formulation-generation-evaluation cycle but a composition of such cycles distributed over time and scale.
- **E19** p. 83 (also 82, 100-101) · `participation` · reader
  Note: aims at a system for exploring design alternatives that supports dialogue among community members, town halls, financiers, designers, promoters and developers.
- **E20** p. 82 · `theory-choice` · reader
  Note: positioning against pure simulation: weak-AI approaches (cellular automata, agents, genetic algorithms) mostly simulate growth rather than serve as design tools; the project sits between strong and weak AI, aimed at exploration of alternatives.
- **E21** p. 88 · `formulation`, `theory-choice` · checked
  Note: the formulation model depends on the paradigms it is built on; if the paradigm fails, the programme fails with it.
- **E22** p. 89 · `formulation`, `pattern-language`, `theory-choice` · checked
  > "extensible and customizable"
  Note: the proposed language adds patterns to Alexander's; adding or removing patterns adjusts it to a wider context (a region, a country) or to the theoretical model of the city the designer prefers; the formulation model is, in the text's words, extensible and customizable.
- **E23** p. 96 · `evaluation`, `reference-values` · checked
  Note: evaluation structure in five levels: sustainability dimensions, urban issues, evaluation criteria, performance indicators (with calculation method and unit), benchmark values. (See E4, not verified when the Montenegro annex was read; here read in the MXUMWTBW PDF.)
- **E24** p. 96 · `evaluation`, `theory-choice` · checked
  Note: the tool offers customisation of assessment criteria and weights, so that performance profiles make sense in the project at hand.
- **E25** p. 80-83 · `pattern-language`, `shape-grammar`, `space-syntax` · reader
  Note: theories of each submodel: Alexander et al. 1977 (pattern language), Stiny and Gips 1972 (shape grammars), Stiny 1981 (description grammars), Hillier 1984 (space syntax, p. 81). Kept from the current chapter text, not re-read in the advisor round; the new note "p. 80-83" merges the current p. 80, 81 and 79-83 [VERIFICAR if a tighter range is wanted].
- **E26** p. 95, 99 · `evaluation`, `analysis-vs-evaluation` · reader
  Note: with Gil & Duarte (2008, p. 257, 261): analysis vs. evaluation; quantitative and qualitative outputs; early evaluation. Kept from the chapter, not re-read.
- **E27** p. 84 (fig. 1 caption) · `cycle`, `database` · reader
  Note: the three boxes are systems of a computer platform, not purely human phases; fig. 1 links: GIS/CAD "read context" sends data to formulation and evaluation; formulation sends the program to generation; the program and the plan go up to evaluation; evaluation sends data down to formulation and generation; generation sends the plan to GIS/CAD, "update context". Evaluation checks that "the program fits the context and the design matches the program". Pre-design is formulation (p. 86).
- **E28** p. 83, 88, 91 · `formulation`, `generation`, `evaluation` · reader
  Note: formulation turns the context and the community into a programme with a pattern language (pp. 83, 88); generation produces alternative designs matching the programme with shape and description grammars (pp. 83, 91); evaluation analyses, compares and ranks alternatives with space syntax inside a theory of sustainable urban form (p. 83).
- **E29** p. 94, 101 · `cycle`, `feedforward` · reader
  Note: the process is not a ring: generation takes feedback from evaluation and from formulation (p. 94); not a single cycle: it builds over time and across scales (p. 101).
- **E30** p. 91, 93-94, 97 · `participation` · reader
  Note: the designer and stakeholders act throughout, but fig. 1 does not draw them.
- **E31** p. 95 · `grasshopper` · reader
  Note: generation in rule-based CAD, assessment feedback from GIS tools (the source leans soft; no source ties a phase to a tool). "The plan updates the next round's context" has no source sentence: interpretation, grounded in p. 84 (read and update on one line), p. 93 (the input database is updated) and p. 101 (the process repeats).
- **E32** p. 97 (PDF 19) · `formulation`, `reference-values` · checked (ARS ch4 review, 2026-12-11)
  > "The performance benchmarks are a direct result of the formulation phase of the project"
  Note: Benchmarks are set in formulation, with experts and public participation; no default values (context-sensitive). Contradicts a claim that the comparison value is moved into formulation by chapter 4 (review F01).
- **E33** p. 97 (PDF 19) · `reference-values` · checked (ARS ch4 review, 2026-12-11)
  > "The benchmarks can be a single value representing the minimum acceptable condition"
  Note: Precedent for the "minimum" as a single benchmark value (alternative: three ranges, acceptable, good, excellent).
- **E34** p. 94 (PDF 16) · `formulation`, `generation` · checked (ARS ch4 review, 2026-12-11)
  > "The criteria might be set by the formulation module and reset by the designer."
  Note: Supports the parameters that formulation fixes and the designer may redo (chapter 4, L92).
- **E35** p. 99 (PDF 21) · `evaluation`, `feedforward` · checked (ARS ch4 review, 2026-12-11)
  > "It is not a rating system applied at the end of the design process"
- **E36** p. 101 (PDF 23) · `cycle`, `scale` · checked (ARS ch4 review, 2026-12-11)
  > "this process is not formed by a single formulation-generation-evaluation cycle, but rather by a composition of such cycles"
  Note: Line break after "generation-" in the PDF.
- **E37** p. 82 (PDF 4) · `generation`, `theory-choice` · checked (ARS ch4 review, 2026-12-11)
  > "search can be used to evolve urban design solutions towards desired goals"
  Note: Supports "busca" and agent-based simulation as weak-AI means (chapter 4, L136, L140).
- **E38** p. 98 (PDF 20) · `generation`, `evaluation` · checked (ARS ch4 review, 2026-12-11)
  > "The generation model can use this quantitative data to drive design evolution or optimization algorithms"
- **E39** p. 95 (PDF 17) · `evaluation`, `scale` · checked (ARS ch4 review, 2026-12-11)
  > "monitoring the plan’s performance after implementation"
  Note: Evaluation also covers site analysis and monitoring (chapter 4, L210). Typographic apostrophe in the original.
- **E40** p. 80 (PDF 2) · `pattern-language`, `theory-choice` · checked (ARS ch4 review, 2026-12-11)
  > "The work of Alexander stirred the field but had little practical impact."
  Note: Tension with chapter 4 L98 "funciona bem" for the pattern language (review F03).
- **E41** p. 98 (PDF 20) · `space-syntax`, `evaluation` · checked (ARS ch4 review, 2026-12-11)
  > "a specific space syntax integration value"
  Note: The "integração" of streets is on p. 98, not p. 81 (review F11).

## Analysis

- Intent vs. implementation: none of the three theses built the cross-module cycle or completed the shared database (see synthesis §1). Pattern language was replaced by ontologies in the formulation as built (Montenegro 2015).
- Chapter 4 already cites p. 79–83, 80–81, 88–89, 95, 96, 99, 101; prior page-cited claims in `docs/superpowers/plans/2026-12-08-cim-site/records/06-claims-design-lineage.md`.
- Page offset for the MXUMWTBW copy: printed = PDF + 78 (claims record). No DOI printed. Gil (2011) cites it as forthcoming 2011. An alternative copy AXJUJGPQ exists.
- Ontology class lists differ by source and must not be presented as one fixed list: here five (Networks, Blocks, Zones, Landscapes, Focal Points); Beirão & Duarte (2018) street, built, property, physical, focal points; Beirão (2012) eight systems; Gil et al. (2011) environment groups plus a separate design-process domain (claims record, thread T3).
- Evaluation here (p. 95-99) is early-design feedback, not an end rating; contrast with Gil & Duarte (2008) analysis vs. evaluation (`gil2008towards.md`).
- Advisor diagnosis: the chapter presented City Induction's three theories as if they were the cycle. The source itself authorises treating them as one combination among others: p. 88-89 (formulation depends on its paradigm, "extensible and customizable") and p. 96 (criteria and weights customisable). Proposal (marked as ours in the text): the cycle fixes three questions and leaves the theories open.
- Row "New urban plan (City Induction)" of the advisor's generalised table, all [F]: programme from context by pattern language (formulation); space syntax and sustainable urban form, issues, criteria, indicators, benchmarks (evaluation); plans by shape and description grammars (generation). Pages 79-83, 88-89, 96. This is the only row in which the three-column arrangement is the source's own.
- Status check of the current chapter text: claim "estrutura de avaliação do City Induction" (p. 96) was verified in the advisor round (read in MXUMWTBW), unlike the earlier Montenegro-annex read.
- Handoff record: the main session re-checked p. 88, 89, 96 against the PDF; all hold (`docs/superpowers/plans/2026-12-08-cim-site/records/06-ch4-process-handoff.md`, update 2026-12-10).
- In Duarte et al. (2012, p. 79, 81-83) the stated kernel of the implementation is the GIS, not the database: do not write that "all" implementations keep the database as integration point (review item 20). The environment ontology has five main classes with "systems" inside (p. 84): say "cinco classes principais" (item 33).
- Review item 32: in the model of Duarte et al. (2012), evaluation results are stored in the project database and may feed generation (p. 98); the claim that reference values must sit in the same database is the essay's own inference (Gil and Duarte 2008, p. 261 says nothing about a database).
- Cycle figure record (12-cycle-figure-sources.md): read pp. 80-86 and 91-101 with fig. 1 (p. 84). Produced data is re-read beside existing data, never merged into it. The conflict with Moreira (2018, p. 65): the thesis maps formulation, generation, evaluation to pre-design, design, post-design, which conflicts with this chapter pp. 95 and 99 (evaluation early). Moreira's fig. 05 (p. 69) keeps fig. 1's topology but merges evaluation's links into two-headed arrows, drops edge labels, and turns the GIS/CAD baseline into a hatched container with `dados` as input and `plano` as output.

## Used in

- `src/content/docs/pt-br/approach/o-processo.mdx` (cycle, theories per module, evaluation structure, open-cycle figure source).
- `src/content/docs/pt-br/approach/dois-sentidos.mdx` (figure "Formular, gerar, avaliar").
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/ch4-ci-theses/synthesis.md`.
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/06-claims-design-lineage.md` (S2, threads T1-T6).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/06-ch4-advisor.md` (claims 1-5, 22, §1-§4).
- Draft v2 (`docs/superpowers/plans/2026-12-08-cim-site/records/06-ch4-draft-v2.mdx`, applied to `src/content/docs/pt-br/approach/o-processo.mdx` 2026-12-11): notes cite p. 79-83, 101, 80-81, 88-89, 96, 95, 99, 83, 98.
- Review: `docs/superpowers/plans/2026-12-08-cim-site/records/06-fable-review.md` (items 20, 32, 33, 38, 39).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/12-cycle-figure-sources.md` (figure "Formular, gerar, avaliar" and the open-cycle figure).
- Site: `src/content/docs/pt-br/approach/dois-sentidos.mdx` (Publication list and body citations); `src/content/docs/pt-br/approach/o-processo.mdx` (Publication list and body citations); `src/content/docs/pt-br/approach/os-dados-no-centro.mdx` (Publication list and body citations)
- Review: `docs/superpowers/plans/2026-12-08-cim-site/records/ars-review-ch4-framework.md` (2026-12-11): pages checked at source for chapter 4 (excerpts E32-E41).
