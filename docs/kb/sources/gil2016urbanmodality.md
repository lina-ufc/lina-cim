---
citekey: gilUrbanModality2016
zotero: XJMGCE7D
pdf: JX5ABT8B
type: thesis
pages: printed = PDF - 2
---

# Gil (2016): Urban Modality

GIL, J. *Urban modality: modelling and evaluating the sustainable mobility of urban areas in the city-region*. Tese (Doutorado), Delft University of Technology, 2016. (Article-based; confirm reference in Zotero.)

Framework for evaluating mobility potential and performance of urban areas in a city-region: multimodal network model in PostGIS/OSM/pgRouting/QGIS; k-medoids typology of 15 "urban modality" types; contextual evaluation (Randstad, VINEX). Not the City Induction evaluation module: City Induction mentioned four times. Ch. 2 reproduces Gil & Duarte (2013) (SUD tool review, five-level structure); ch. 3 is Gil, Beirão, Montenegro & Duarte (2012) (k-means typologies, Lisbon).

## Excerpts

- **E1** p. 78 (PDF 80) · `reference-values`, `evaluation` · checked · = Gil & Duarte (2013)
  > "In the case of reference values they come from baseline assessment of similar cases, while target values are objective goals from a more universal sustainability vision."
  Note: five levels: sustainability dimensions > issues > criteria > design indicators > benchmark values; indicators "with specific measurement units and methods". Top-down definition, bottom-up interpretation (Fig. 2.1, PDF 81).
- **E2** p. 48 (PDF 50) · `reference-values`, `typology` · reader
  > "An urban area with good potential for walking might seem to be doing well if compared to others with low potential, but actually underperform"
  Note: sentence continues "...when compared with those of a similar potential."
- **E3** p. 48 (PDF 50) · `reference-values` · reader
  > "evaluation is not based on criteria and target values imported from other geographic and planning contexts"
- **E4** p. 56 (PDF 58) · `typology`, `formulation`, `reference-values` · reader
  > "This typology can be used to create new normative models for setting planning goals and for developing evaluation benchmarks"
- **E5** p. 222–223 (PDF 224–225) · `database`, `theory-choice` · reader
  > "enables the analysis of the model adopting different approaches and theories of urban form and accessibility, and as a result compare but also combine them."
- **E6** p. 46 (PDF 48) · `implementation-gap` · reader
  > "gave a direct contribution to the urban evaluation module of the 'City Induction' research project"
  Note: subject is "the work on the evaluation framework, review of SUD tools, and implementation of sustainable urban form indicators in GIS".
- **E7** p. 193, 223 (PDF 195, 225) · `evaluation`, `feedforward` · reader
  Note: framework "integrates ex-ante (potential) and ex-post (performance) evaluation stages". Ex-ante: read a proposal's type, take the type's potential. Ex-post: compare observed outcome with the type's range (Q1/Q3 ± 1.5 IQR; performance normalised 0–1).
- **E8** p. 225 (PDF 227) · `reference-values` · reader
  Note: criticises rating tools whose benchmarks are "ideal-normative" expert consensus lacking "explicit references to the evidence base".
- **E9** p. 221 (PDF 223) · `reference-values` · reader
  Note: do not take individual urban-form indicator values as references out of the context of the type. Urban-form indicators are affordances; they "do not determine outcome" (p. 220).
- **E10** p. 74–96 (PDF 76–98) · `theory-choice`, `evaluation` · reader
  Note: no single SUD tool stands out; "Combination of tools and methods is advisable"; goals Collaboration, Compatibility, Customisation, Combination. Requirements for design-stage tools: early deployment, interaction, (re)iteration, visual feedback "because formal measurement and informal interpretation go hand in hand"; total scores unhelpful during design (p. 76, 80–81).
- **E11** p. 111 (PDF 113) · `typology`, `generation`, `shape-grammar` · reader
  Note: types become "small parametric shape grammars ... stored in a design pattern library". Only link to generation in the thesis.
- **E12** p. 118–119, 124, 221–222 · `database` · reader
  Note: multimodal data model: street network as backbone; public transport as separate levels joined by interface elements; per-mode attributes on one shared link table, no duplication.
- **E13** p. 80, 91 · `evaluation` · reader
  Note: outcome indicators (surveys, monitoring) vs. service-quality/urban-form indicators (computable on a proposal).
- **E14** p. 80 (PDF 82) · `evaluation`, `judgement` · checked (ARS ch4 review, 2026-12-11)
  > "While a final score might be interesting for certification of a final proposal, it is not useful during the design stage"
- **E15** p. 91 (PDF 93) · `evaluation` · checked (ARS ch4 review, 2026-12-11)
  > "ones that would only be applicable for assessing the existing conditions or ex-post for monitoring the development progress"
  Note: Outcome indicators are not computable on a proposal.
- **E16** p. 95 (PDF 97) · `theory-choice`, `evaluation` · checked (ARS ch4 review, 2026-12-11)
  > "Therefore, the Combination of tools and methods is advisable."
  Note: Conclusion of the tool review (pp. 94-96): no single tool is "the right one".
- **E17** p. 111 (PDF 113) · `typology`, `generation` · checked (ARS ch4 review, 2026-12-11)
  > "reuse of types in design seems a way of guaranteeing context-sensitive solutions"
  Note: The "reuse" is preceded by "the" in the original; line break after "context-".
- **E18** p. 193 (PDF 195) · `evaluation` · checked (ARS ch4 review, 2026-12-11)
  > "integrates ex-ante (potential) and ex-post (performance) evaluation stages"
- **E19** p. 222 (PDF 224) · `database` · checked (ARS ch4 review, 2026-12-11)
  > "geographic representation that needs to be translated into a graph for network analysis"
  Note: Supports one object needing more than one representation (chapter 4, L242, with Nourian p. 65, 93, 95).

## Analysis

- Do not present as "the evaluation module". Cite ch. 2 (= Gil & Duarte 2013) or ch. 7.
- Adds to chapter 4: reference vs. target values; contextual (typological) benchmarks; ex-ante/ex-post; evidence source per value; backbone data model.
- Not support for: cycles across time and scale; per-alternative schema (only Gil, Almeida & Duarte 2011, listed in references, not discussed).
- Never defines analysis vs. evaluation explicitly (that is Gil & Duarte 2008).

## Used in

- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/ch4-ci-theses/out-gil.md`, `.../synthesis.md` (§4.1, §4.2).
- Review: `docs/superpowers/plans/2026-12-08-cim-site/records/ars-review-ch4-framework.md` (2026-12-11): pages checked at source for chapter 4 (excerpts E14-E19).
