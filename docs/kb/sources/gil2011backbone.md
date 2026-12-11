---
citekey: gil2011backbone
zotero: 6JJDWT5F (parent, to check)
pdf: DJR6M2GR (read in 06-claims-design-lineage; printed = PDF + 142)
type: conference
pages: printed footers "City Modelling - eCAADe 29", pp. 143-150, confirmed
---

# Gil, Almeida & Duarte (2011): backbone of a CIM

GIL, Jorge; ALMEIDA, Júlio; DUARTE, José Pinto. The backbone of a City Information Model (CIM): implementing a spatial data model for urban design. In: eCAADe, 29., 2011, Ljubljana. Respecting Fragile Places [title of volume NOT verified]. Proceedings... p. 143-150.

Spatial data model (managed database) for a CIM for urban design.

## Excerpts

- **E1** p. 146 · `database` · reader
  Note: "amount and diversity of information and the need to make it available to different users were sufficient reasons to opt for a managed data solution".
- **E2** p. 147 · `database` · reader
  Note: the database is "far more stable and efficient" (merge/edit ops 40 min to 4 min).
- **E3** p. 143 · `cim-term` · reader
  Note: intro: a CIM would extend GIS.
- **E4** p. 144 · `implementation-gap` · reader
  Note: CityGML noted as the standard model (quoted by Moreira & Andrade 2018 for the CityGML critique).
- **E5** p. 143 · `cim-term` · reader
  Note: CIM framed as the urban counterpart of BIM, "something equivalent" for urban design; it would extend GIS-as-decision-support (planning) by integrating it with CAD so it becomes a design-support tool, not only an analysis tool.
- **E6** p. 143 (abstract) · `cim-term`, `database`, `cycle` · reader
  > "a spatial database that becomes the backbone of a City Information Model (CIM)"
  Note: central claim: one urban design support system integrating formulation, design and evaluation.
- **E7** p. 143 · `participation`, `database` · reader
  Note: five integration challenges of urban design: many stakeholders; analysis and evaluation inside a performance-based process; managing outputs of every design stage; access to information from varied sources and formats; managing very large volumes of information for different users.
- **E8** p. 144 · `database` · reader
  Note: why a spatial database fits: user roles with differentiated access; a platform for many design and analysis tools; geometry and attributes together; import of many data, image, GIS and CAD formats; local or remote network access; efficient selective queries on very large data; one central repository avoiding duplication, one current version.
- **E9** p. 144 · `database`, `ontology` · reader
  Note: a database still needs a data model configured for the kinds of information, methods and user roles of urban design; the infrastructure alone does not suffice.
- **E10** p. 144 · `cim-term`, `implementation-gap` · reader
  > "strongly oriented towards data exchange and 3D city model visualization"
  Note: on CityGML (OGC): most comprehensive urban data model but aimed at exchange and 3D visualisation, levels of detail for visualisation not design process; goes into building components and interiors that urban design barely needs.
- **E11** p. 144 · `ontology`, `cim-term` · reader
  Note: other urban data models (Koshak & Flemming 2002; Hamilton et al. 2005) serve retrieval, analysis and visualisation of existing information but lack design-process content (regulations, development constraints, benchmarks, multiple design proposals).
- **E12** p. 145-146 · `ontology` · reader
  Note: the data model has two knowledge domains: urban environment (descriptive: landscape, built, mobility networks, boundaries, information systems) and design process (prescriptive/analytic: zones, axes, focal points, site and design regulations, site and design analysis, evaluation goals, evaluation outcomes). Groups derive from the City Induction ontology work (Beirão et al. 2009; Montenegro & Duarte 2009).
- **E13** p. 145-146 (Fig. 1, Tables 1-3) · `database`, `ontology`, `alternatives` · reader
  Note: implementation: two schemas (urban environment; design process) and each design proposal gets its own schema mirroring the environment schema; group prefixes name tables (e.g. ue_blt_buildings), so the ontology becomes the naming and structure convention of the relational schema; custom tables allowed per project or locality. This is the per-alternative schema precedent.
- **E14** p. 147 · `database`, `grasshopper` · reader
  Note: platform: PostgreSQL with PostGIS linked to AutoCAD Map 3D as CAD/design platform; pilot data for four Randstad (NL) neighbourhoods.
- **E15** p. 147-148 · `database` · reader
  Note: practical case for the DBMS: merging tiles, deleting records and editing tables in a commercial GIS with shapefiles was too slow or failed; PostgreSQL/PostGIS plus SQL cut some operations from 40 minutes to 4.
- **E16** p. 148 · `database`, `implementation-gap` · reader
  Note: data preparation: mapping each source dataset's attributes and geometry onto the data model and reclassifying values (languages, classifications); missing attributes had to be derived, surveyed or dropped, which limits the analyses possible.
- **E17** p. 148-149 · `formulation`, `generation`, `evaluation` · reader
  Note: proof-of-concept tool follows the three City Induction stages: formulation (project set-up, data load, walking distance, indicator weights), generation (new schema per proposal, design toolbars), evaluation (thematic maps, radar comparison of proposals, reference-case comparison, weighted scores).
- **E18** p. 149-150 · `database`, `evaluation` · reader
  Note: indicator calculations written as PL/SQL functions inside PostGIS for performance and independence of any user interface; the AutoLISP front end only sends SQL; charts built in Python with Matplotlib over psycopg.
- **E19** p. 150 · `database`, `implementation-gap`, `participation` · reader
  Note: limits: using a spatial database in design still demands GIS/database expertise, so friendly interfaces are essential; data collection and preparation are hard; the model gives clearer requirements and ontology-based tools would help classification; automated translation to/from CityGML is feasible given the structure; local authorities are a good test case (data collection, planning, evaluation, participation). Formulation and generation modules were not yet integrated.
- **E20** p. 143-144 (section "A spatial database for urban design") · `database` · checked
  Note: correction after review (checked on the PDF 2026-12-09): the section does list what a spatial database offers an integrated urban design approach: (1) different user roles with differentiated access; (2) a platform to which different design and analysis tools connect, with its own analytic methods; (3) simultaneous storage of geometry and attributes; (4) import from many data, image, GIS and CAD formats; (5) local or remote access to one repository, avoiding duplication and keeping the latest version accessible to all. Cite the list to Gil et al. (2011, p. 144); the site's "p. 143-144".
- **E21** p. 145 (fig. 1) · `ontology`, `database` · reader
  Note: fig. 1: two halves split by a dashed vertical rule, "Urban Environment" and "Design Process", nothing crossing the rule; caption: "two main schemas", with groups and feature classes belonging to each domain. Twelve group boxes with feature-class rows: Landscape system (Orthophoto raster, Topography, Land cover, Natural elements), Boundaries (Administrative, Urban blocks, Lots or parcels), Built (Buildings, Frontages, Entrances, Urban furniture), Mobility networks (Public transport, Streets, Waterways, Crossings), Information system (Land use, Population, Housing, Business, Climate, Mobility, Site photos, "..."), Site and design regulations (Development constraints, Density indices, "..."), Site and design analysis (Accessibility metrics, Indicator results, "..."), Evaluation goals (Indicator benchmarks, Indicator weights, "..."), Evaluation outcomes (Proposal comparison, Indicator scores, "..."), Zones, Axes, Focal points. 22 feature classes in the urban environment and 14 in the design process (36 in all). Icons uncertain in the 945-pixel image used (table, document, raster). Not drawn: the database, proposal schemas, any tool, data source, indicator function, user role or flow. No key; icons never explained (nearest text: "points, lines and polygons", p. 147).
- **E22** p. 145 (fig. 1) · `ontology` · reader
  Note: links in fig. 1 are plain lines, without heads or labels, from group to group: urban environment six (Landscape-Boundaries, Boundaries-Built, Landscape-Mobility networks, Mobility networks-Information system, Boundaries-Information system, Built-Information system); design process three, a chain Regulations-Analysis-Evaluation goals-Evaluation outcomes; Zones, Axes and Focal points stand in a second column with no links. Relations are not typed anywhere (p. 146).
- **E23** p. 144-145 · `ontology`, `database` · reader
  Note: two knowledge domains: the urban environment "objectively describes the existing or planned urban environment"; the design process holds data "prescriptive, analytic or interpretative", "specific to an urban design project". Codes `ue` and `dp`; group codes `lnd`, `blt`, `mbn`, `bnd`, `inf`; `zn`, `ax`, `fp`, `sdr`, `sda`, `evg`, `evo`. Groups 1-4 represent the environment; group 5 holds "spatial and pseudo-spatial data"; groups 6-8 hold "graphical elements of the spatial framework or master plan"; groups 9-12 hold "design support information" (constraints, regulations, performance goals, assessment outcomes).
- **E24** p. 145 · `database`, `alternatives` · reader
  > two
- **E25** p. 145 (PDF 3) · `database`, `ontology` · checked (ARS ch4 review, 2026-12-11)
  > "each design proposal is stored in its own schema with a structure identical to that of the urban environment schema"
- **E26** p. 148 (PDF 6) · `formulation`, `reference-values` · checked (ARS ch4 review, 2026-12-11)
  > "the weight and performance levels of each indicator"
  Note: In the 'Formulation' section: "to set-up the design requirements in terms of the weight and performance levels of each indicator". Weights are set in formulation.

## Analysis

- Incremental growth / adaptability: NOT found. No advantages list in that form. Lima et al. (2020, p. 517) wording of the RDBMS list is Lima's own, attributed to Gil 2011.
- UNRESOLVED: editors/publisher not in the PDF text read; check Zotero parent 6JJDWT5F if needed.
- Cite: Gil, Almeida e Duarte (2011). Listed in Gil (2016) references; per-alternative schema not discussed there (see `gil2016urbanmodality.md`).
- Printed page = PDF page + 142. The record gives pp. 143-151 for the paper; the citation-facts record confirms footers 143-150 (see Used in; conflict noted in the back-fill report).
- Per-alternative schema: this paper (p. 145-146) is the source for "each design proposal gets its own schema"; Gil (2016) only lists it in references (see `gil2016urbanmodality.md`).
- CIM-vs-CityGML critique appears here (p. 144) and in Beirão (2012, p. 78); neither source criticises "extending BIM to the city" (see synthesis thread T1 in the claims record).
- Discourse survey: group B (design-support, data-centred planning process); "origin of 'spatial database as backbone of the CIM'". Quote at PDF p. 1: "spatial database that becomes the backbone of a City Information Model (CIM)". Zotero 6JJDWT5F = 89MHX3IS (attachments DJR6M2GR).
- ABNT as used on the site: GIL, J.; ALMEIDA, J.; DUARTE, J. P. The backbone of a City Information Model (CIM): implementing a spatial data model for urban design. In: eCAADe CONFERENCE, 29., 2011, Ljubljana. Respecting fragile places. Ljubljana: University of Ljubljana, Faculty of Architecture, 2011. p. 143-150.
- CORRECTION (06-fable-review.md, "Correction after review"): the earlier bullet "No advantages list in that form" (from the citation-facts record, §3, line 41) is wrong on the list; 06-claims-design-lineage.md S1 (line 20) is right. "Incremental growth" is NOT in Gil's list: drop it or cite it to Lima et al. (2020, p. 517) as their reading. The closest passages on managed data remain p. 146 and p. 147. Conflict resolved by the review; keep both records for traceability.
- The review also asks that the shared schema is not said to create the missing common keys (Batty 2013, p. 276); the data preparation described at Gil et al. (2011, p. 148) is that very work.
- Volume title "Respecting fragile places" and pages 143-150 confirmed in Zotero (6JJDWT5F, with publisher) at response 49.
- Moreira (2018, p. 66) lists database advantages "from Gil, Almeida & Duarte (2011)": access profiles per user, a connector between platforms with incremental adoption, wide range of data, single remote repository avoiding duplication. Also cited at Moreira (2018, p. 66) as the PostgreSQL + AutoCAD Map 3D proof of concept.

## Used in

- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/06-citation-facts.md` (§3).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/06-claims-design-lineage.md` (S1, threads T1, T2, T3, T5, T6).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/06-cim-discourse-survey.md` (group B, duplicates).
- Draft v2 (`docs/superpowers/plans/2026-12-08-cim-site/records/06-ch4-draft-v2.mdx`): notes cite Gil, Almeida e Duarte (2011, p. 144, 145-146, 147, 149, 150).
- Site: `src/content/docs/pt-br/approach/os-dados-no-centro.mdx` ("O banco como nó de interoperabilidade", note p. 143-144 / list of five items), `.../o-processo.mdx` (notes p. 144, 145-146, 147, 149, 150). Review: `docs/superpowers/plans/2026-12-08-cim-site/records/06-fable-review.md` (items 26, 38, 39, correction).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/carcara-essay-sources.md` (§2).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/diagram-review.md` (DataModelDiagram redraw; arrow direction between process and proposals not checked against the paper at that pass).
- Site: `src/content/docs/pt-br/approach/dois-sentidos.mdx` (Publication list and body citations); `src/content/docs/pt-br/approach/o-processo.mdx` (Publication list and body citations); `src/content/docs/pt-br/approach/os-dados-no-centro.mdx` (Publication list and body citations); `src/content/docs/pt-br/tools/carcara/ensaio/a-logica.mdx` (Publication list and body citations)
- Review: `docs/superpowers/plans/2026-12-08-cim-site/records/ars-review-ch4-framework.md` (2026-12-11): pages checked at source for chapter 4 (excerpts E25-E26).
