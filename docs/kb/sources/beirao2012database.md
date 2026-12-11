---
citekey: beirao2012database
zotero: (not checked; read in Montenegro 2015 annex, PDF 314–325)
pdf: Montenegro 2015 annex
type: conference
pages: original pp. 1122–1133 = Montenegro 2015 PDF 314–325 (orig. = PDF + 808)
---

# Beirão, Montenegro & Arrobas (2012)

BEIRÃO, J. N.; MONTENEGRO, N.; ARROBAS, P. (2012), pp. 1122–1133. Paper reproduced in the annex of Montenegro (2015). Title and venue to be confirmed in Zotero.

Working pipeline of a City Induction CIM design environment: Rhino/Grasshopper and QGIS/4CityPlan on one PostgreSQL/PostGIS database split into "existing data" and "created data"; indicators computed in Grasshopper and written back.

## Excerpts

- **E1** p. 1127 (PDF 319) · `database`, `grasshopper`, `cim-term` · reader
  > "The database is the central core of the process as it provides and stores information"
  Note: also the DB as "management centre" of the CIM design environment.
- **E2** p. 1131 (PDF 323) · `evaluation`, `database`, `implementation-gap` · reader
  Note: evaluation "not addressed ... planned as an integration with the work of Gil & Duarte (2008)... using also the database as the common denominator for interoperability".
- **E3** p. 1127–1132 (PDF 319–324) · `database` · reader
  Note: the same DB used by different software, updated by design output; indicators written back.
- **E4** p. 1126 · `cim-term` · reader
  > "link a parametric model of an urban area with the data related with it"
  Note: CIM adopted "by analogy with BIM"; one environment is both design and analysis, where urban spaces are measured, analysed and changed interactively.
- **E5** p. 1131 · `cim-term`, `database` · reader
  Note: restates at the end of the method that the approach "could be called CIM" because it correlates, on one interactive platform, an urban geometric model with data meaningful for supporting design decisions.
- **E6** p. 1127 (Fig. 1) · `database` · reader
  Note: DB acts as the management centre and stores existing data and created (design) data in separate parts.
- **E7** p. 1127 (Fig. 1) · `grasshopper`, `database` · reader
  Note: architecture: PostgreSQL + PostGIS; CAD (Rhinoceros) + visual programming interface (Grasshopper) = parametric design interface; GIS (QGIS, 4CityPlan) = analytical side; CAD and GIS both read from and write to the same DB; a calculation module in Grasshopper computes indicators from geometry.
- **E8** p. 1128 · `grasshopper`, `database` · reader
  Note: connection via the Slingshot components for Grasshopper (run SQL queries); designs and indicators written back as new tables, readable again by GIS.
- **E9** p. 1128, 1130 · `pattern-language`, `generation`, `grasshopper` · reader
  Note: design patterns (after Woodbury): urban induction patterns (street, grid, square...), calculation patterns, generic patterns (filters, visualisers); designers extend or customise them in Grasshopper.
- **E10** p. 1128-1130 · `cycle`, `density`, `grasshopper` · reader
  Note: seven-step method: GIS analysis and programme (4CityPlan); import to Grasshopper by thematic queries; design in Rhino with patterns; density indicators calculated live at district and island level; edits update indicators; export layouts back to DB/GIS; changes cheap after the first parametric model.
- **E11** p. 1123 · `participation`, `alternatives` · reader
  Note: contemporary urban design favours adaptable systems that accommodate change, acting as a negotiation protocol among agents (Ascher 2001); stakeholders' conflicting interests discussed with a parametric model that exposes density and an infrastructure maintenance tax example.
- **E12** p. 1124-1125 · `cycle`, `judgement` · reader
  Note: design is a non-linear negotiation of analysis, synthesis, evaluation (Lawson) and incremental "see-move-see" (Schön); analysis recurs throughout; urban design emphasises this because cities are complex, futures unpredictable, many agents, no objective best solution.
- **E13** p. 1124-1125 · `database`, `grasshopper` · reader
  Note: aim: re-establish the intertwined role of analysis and synthesis, since GIS-based analysis tends to separate from synthesis; GIS and a parametric platform sharing one database make that interoperability possible.
- **E14** p. 1132 · `grasshopper`, `implementation-gap` · reader
  Note: workshop lessons: qualities (analysis and synthesis integrated, one DB across software, easy changes); problems (slow Grasshopper at large scale, heavy with many components, DB tricky to set up); mitigations: query only needed data, do in SQL whatever the database does better.
- **E15** p. 1132 · `database`, `participation` · reader
  Note: the database can sit on a remote server shared by a community for collaborative design or participatory events.
- **E16** p. 1133 · `grasshopper` · reader
  Note: conclusion: GIS-parametric integration is possible and efficient, and fits designers' reflective practice.
- **E17** PDF p. 1 · `cim-term`, `grasshopper`, `database` · reader
  > "linking GIS and CAD in a common design workflow seems crucial"
  Note: survey record: GIS data linked to parametric design (CAD) in one design workflow; indicators for design decisions. PDF page, not printed page.
- **E18** p. 1127 (PDF 319 of Montenegro 2015) · `database`, `cim-term` · checked (ARS ch4 review, 2026-12-11)
  > "The database is the central core of the process as it provides and stores information"
  Note: Followed by "it works like the management centre".

## Analysis

- Strongest working evidence for chapter 4's closing claim (shared DB lets stages with different tools talk about the same objects). Closest precedent to the Carcará pattern (Grasshopper reads and writes PostGIS).
- Page mapping per the claims record: pp. 1122-1134 continuous pagination, PDF page n = printed 1121 + n. The existing front matter (original pp. 1122-1133 = Montenegro PDF 314-325) says 1133 as last page; the citation-facts record says 1122-1134. Venue not printed on the PDF; cites Duarte et al. 2012 as forthcoming. Verify venue in Zotero before citing in full (PNUM 2012 per citation-facts record).
- CIM definition and the DB as hub are strongest here, S1 and Beirão & Duarte (2018) (claims record thread T2); the "central core" quote (E1) is at p. 1127.
- Discourse survey: group B; Zotero 2GS489BB = 2SS2BHLZ = T7CF44SW = 33SML9MN = WYGN2WGA (ResearchGate snapshot); attachment JMEKMECB.
- ABNT as used on the site: BEIRÃO, J.; MONTENEGRO, N.; ARROBAS, P. City information modelling: parametric urban models including design support data. In: PNUM 2012, PORTUGUESE NETWORK OF URBAN MORPHOLOGY, 2012, Lisboa. Actas [...]. Lisboa: ISCTE-IUL, 2012. p. 1122-1134.
- Review item 17: never write "Beirão et al. (2012)" (clashes with Beirão 2012, the thesis). Item 46: in the Carcará essay write the three Beirão works in full: Beirão, Montenegro e Arrobas (2012), Beirão, Nourian e Mashhoodi (2011), Gil, Almeida e Duarte (2011). Item 36: p. 1128 added to the Note on the connection by SQL components. Glossary on the site: "núcleo" and "denominador comum" are this source's metaphors, to keep attributed.
- Moreira (2018, fig. 06, p. 69) redraws the p. 1127 architecture as one database split into existing and produced information (record 12-cycle-figure-sources.md).

## Used in

- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/ch4-ci-theses/out-montenegro.md` (§3, §5.6), `.../synthesis.md` (§2.2).

## Reference data (from the citation-facts record)

- Zotero 2GS489BB: Beirão, José Nuno; Montenegro, Nuno; Arrobas, Pedro. Duplicates 2SS2BHLZ / T7CF44SW (author listed only Montenegro; place Lisboa; pp. 1122-1134), 33SML9MN (date 2012-07 only), WYGN2WGA (ResearchGate stub).
- Reference: BEIRÃO, José Nuno; MONTENEGRO, Nuno; ARROBAS, Pedro. City Information Modelling: parametric urban models including design support data. In: PNUM 2012, Portuguese Network of Urban Morphology (Actas da Conferência Internacional PNUM 2012), 2012, Lisboa. Lisboa: ISCTE-IUL, 2012. p. 1122-1134.
- Cite: Beirão, Montenegro e Arrobas (2012); inside the project text "Beirão et al. (2012)" matches the Lima et al. paper. Editors: none in Zotero, UNRESOLVED. Zotero place field "Brussels; Ljubljana" on 2GS489BB is noise; the duplicate says Lisboa.
- Also cited by `lima2020data.md` (CIM based on Beirão et al. 2012).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/06-citation-facts.md` (§4).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/06-claims-design-lineage.md` (S3, threads T1, T2, T4, T5, T6); `docs/superpowers/plans/2026-12-08-cim-site/records/06-citation-facts.md` (§4).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/06-cim-discourse-survey.md` (group B, duplicates).
- Draft v2 (`docs/superpowers/plans/2026-12-08-cim-site/records/06-ch4-draft-v2.mdx`): notes cite Beirão, Montenegro e Arrobas (2012, p. 1124-1125, 1127-1128, 1131-1132).
- Review: `docs/superpowers/plans/2026-12-08-cim-site/records/06-fable-review.md` (items 17, 36, 46).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/12-cycle-figure-sources.md`; `docs/superpowers/plans/2026-12-08-cim-site/records/12-datamodel-figure-sources.md` (p. 1127-1128 and Beirão and Duarte 2018, pp. 233, 237 for the platform update).
- Site: `src/content/docs/pt-br/approach/dois-sentidos.mdx` (Publication list and body citations); `src/content/docs/pt-br/approach/o-processo.mdx` (Publication list and body citations); `src/content/docs/pt-br/approach/os-dados-no-centro.mdx` (Publication list and body citations); `src/content/docs/pt-br/tools/carcara/ensaio/a-logica.mdx` (Publication list and body citations)
- Review: `docs/superpowers/plans/2026-12-08-cim-site/records/ars-review-ch4-framework.md` (2026-12-11): pages checked at source for chapter 4 (excerpts E18-E18).
