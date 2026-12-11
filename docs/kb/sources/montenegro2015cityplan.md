---
citekey: montenegro2015cityplan
zotero: XIA5DFTU
pdf: PNFCK9NH
type: thesis
pages: printed = PDF in the body (checked PDF 21, 22, 75, 122). Annex papers (PDF 214+) keep their own page numbers; both given.
---

# Montenegro (2015): CityPlan

MONTENEGRO, N. *CityPlan: contributo para o desenvolvimento de uma metodologia e ferramenta computacional para apoio ao desenho urbano*. Tese (Doutorado), Universidade de Lisboa, 2015. (Check institution and full reference in Zotero before citing.)

Formulation module of City Induction. Builds CityPlan, an ontology-driven GIS (OWL 2): process and context ontologies, LBCS land-use ontology on a swappable "Skeleton", population and landmarks ontologies, a user-editable Workflow ontology, and a NetLogo facility locator driven by Portuguese DGOTDU norms. Validated at the "Measuring Urbanity" workshop, Lisbon, May 2012 (Sintra site). Annex reproduces Duarte et al. (2012), Montenegro & Duarte (2008) and Beirão, Montenegro & Arrobas (2012); several annex pages are image-only in the text dump (PDF 291, 293, 295–300, 302, 304–313), including Duarte et al. (2012, p. 96).

## Excerpts

- **E1** p. 17 (also 139, 192) · `database` · reader
  > "A base de dados atua, assim, como a ponte da integração dos três submodelos do projeto."
  Note: the intent. Actual integration is a one-table proof of concept (E5).
- **E2** p. 122 · `formulation`, `generation`, `theory-choice` · reader
  > "decidiu-se não considerar o problema da geometria e dos critérios da acessibilidade no submodelo para a formulação de programas urbanos"
  Note: stage borders are design choices; geometry left to generation.
- **E3** p. 75 · `formulation` · reader
  > "Saída: corresponde ao conjunto de especificações que descrevem soluções espaciais adequadas para o contexto"
  Note: formulation output = specifications, not a definitive solution (also p. 73 fn 90).
- **E4** p. 120 · `formulation`, `judgement` · reader
  > "o que se pretende não é uma solução ótima rígida e final, mas sim uma boa solução que possa ser interactivamente ajustada pelo utilizador"
- **E5** p. 159 · `database`, `implementation-gap` · reader
  > "esta integração requer ainda um nível de adaptação relativamente extenso dos dados existentes às ontologias"
- **E6** p. 163–164 · `pattern-language`, `theory-choice`, `implementation-gap` · checked
  Note: section "Futura implementação de A Pattern Language em CityPlan": the pattern language is future work. Alexander is "inspiração" (p. 22); the working engine is ontologies (p. 25–26).
- **E7** p. 72 · `ontology` · reader
  Note: process and context ontologies are the "base consensual para facilitar a interoperabilidade dos modelos de formulação, geração, a avaliação".
- **E8** p. 83 · `theory-choice`, `ontology` · reader
  Note: CityPlan "totalmente independente de qualquer tipo de sistema de classificação"; land-use standard selectable per site (LBCS, CORINE, NLUD, Dutch taxonomy; p. 26, 113, 198–199, 211).
- **E9** p. 193 · `database` · reader
  Note: Ypenburg DB (PostgreSQL 9.1 + PostGIS 1.5.3) has four schemas: designprocess, evmodule, public, urbanenvironment. Not explained further.
- **E10** p. 94, 202 · `ontology`, `database` · reader
  Note: classifications kept in an OWL project file; geometry stays in shapefile/DB. "As ontologias não se destinam a substituir o ShapeFile."
- **E11** p. 73–74 (Diagrama 9) · `formulation`, `participation` · reader
  Note: formulation in two phases, I "repositório" (strategies, regulations, context data) and II "propostas" (hypotheses, recommendations), with feedback to community and experts.
- **E12** p. 119–121, 133 · `formulation`, `evaluation` · reader
  Note: locator norms (base population, capacity, irradiation distance, proximity/incompatibility); in-loop metrics computed "sem ... influência na dinâmica do sistema" for the user to judge. Never integrated in CityPlan (p. 151, 162).
- **E13** p. 44 · `formulation` · reader
  > "nenhuma [ferramenta] verdadeiramente vocacionada para a formulação de programas urbanos"
- **E14** p. 28–29, 157 · `cycle`, `implementation-gap` · reader
  Note: bidirectional flow formulation–solutions is an aim "ainda que ... fase experimental". No cross-module feedback implemented.
- **E15** p. 421 (annex, Montenegro & Duarte 2008) · `scale` · reader
  Note: site planning scale, 4–12 ha.
- **E16** p. 40, fn. 46 · `cim-term` · reader
  Note: argues no urban model exists with BIM-like features for managing urban knowledge: BIM gained traction in CAAD by combining databases with information on construction and design in an articulated set of standards; no model of that kind exists for managing urban knowledge (fn. 46 defines BIM).
- **E17** p. 40 · `database`, `cycle`, `implementation-gap` · reader
  Note: a tool for urban planning/design must interoperate across stages: read local context from a GIS platform to formulate programmes, generate alternative designs matching the programme, evaluate them. GIS were created for information-model-based design but are little used in the creative process (after Gil et al. 2010).
- **E18** p. 24, fn. 19 · `theory-choice`, `grasshopper` · reader
  Note: sets CAD aside: CAD systems are drawing tools, not data tools, so the work centres on GIS and databases.
- **E19** p. 25-26 · `ontology`, `database`, `theory-choice` · reader
  Note: disagreement with relational DB/GIS taxonomy handling: GIS databases store categories as attributes with no semantics on relations and cannot be manipulated as data; changing taxonomy (e.g. LBCS vs CORINE land use) requires remodelling the database; proposes OWL computational ontologies so one application can load different vocabularies without reprogramming.
- **E20** p. 71-74 · `ontology`, `formulation` · reader
  Note: two light-weight ontologies: process ontology (planning tasks: repository phase with strategies, regulations and context data; proposals phase with recommendations) and context ontology (physical and conceptual components); both a consensual base to ease interoperability of formulation, generation and evaluation modules.
- **E21** p. 90-91 · `ontology`, `theory-choice` · reader
  Note: architecture: knowledge separated from the application via OWL ontologies in three blocks (land use, workflow, population); fixed "Skeleton" ontologies plus user-defined ontologies that extend them, forming the TBox.
- **E22** p. 139 (same text p. 192) · `database` · reader
  > "A base de dados atuará como a ponte da integração dos três submodelos do projeto"
  Note: integration proof of concept uses the PostgreSQL/PostGIS database already used by the other City Induction sub-models. Wording differs from E1 ("atua, assim, como a ponte..." p. 17): see Analysis.
- **E23** p. 193 · `database` · reader
  Note: shared database has four schemas (designprocess, evmodule, public, urbanenvironment); PostgreSQL 9.1 with PostGIS 1.5.3 described as an open-source relational database (schemas as in Gil et al. 2011).
- **E24** p. 159 · `database`, `implementation-gap` · reader
  Note: conclusion: CityPlan loads geographic data from PostgreSQL and uses it in ontology-based classification; integration needs substantial adaptation of existing data to ontologies but increases interoperability and flexibility.
- **E25** p. 38-39 · `participation`, `scale` · reader
  Note: planning is dynamic and must adapt to changing realities; efficient management of all available and projected information is needed; models are not universal, so tools must be flexible across realities.
- **E26** p. 75 · `formulation`, `cycle` · reader
  Note: formulation model as Input (context, regulations, higher-level plans), Interpreter (the tool), Output (programmatic specifications) inside the wider discursive-grammar-inspired City Induction model.
- **E27** p. 73-74 · `participation`, `formulation` · reader
  Note: the process ontology's phases involve experts, politicians and community in discussion and interpretation, with provisional solutions returning for discussion.
- **E28** p. 17 (PDF 17) · `database` · checked (ARS ch4 review, 2026-12-11)
  > "A base de dados atua, assim, como a ponte da integração dos três submodelos do projeto."
- **E29** p. 73 (PDF 73) · `formulation` · checked (ARS ch4 review, 2026-12-11)
  > "o submodelo 1 é composto por duas etapas principais"
  Note: Repositório (Fase I) and propostas (Fase II); return to community and experts on p. 74.
- **E30** p. 119 (PDF 119) · `formulation`, `generation` · checked (ARS ch4 review, 2026-12-11)
  > "uma boa solução que possa ser interactivamente ajustada"
  Note: Original continues "pelo utilizador". Context: the facility-placement function, pp. 119-120. Multi-agent model starts on p. 122, section 5.4.2 (review F04).
- **E31** p. 119 (PDF 119) · `formulation` · checked (ARS ch4 review, 2026-12-11)
  > "Normas para a Programação e Caracterização de Redes de Equipamentos Coletivos"
  Note: DGOTDU norms used by the placement function.
- **E32** p. 122 (PDF 122) · `formulation`, `generation`, `theory-choice` · checked (ARS ch4 review, 2026-12-11)
  > "decidiu-se não considerar o problema da geometria e dos critérios da acessibilidade no submodelo para a formulação"
- **E33** p. 122 (PDF 122) · `generation`, `complexity` · checked (ARS ch4 review, 2026-12-11)
  > "um novo modelo baseado em agentes para a localização de equipamentos públicos"
  Note: Agent-based model, with sections 5.4.2 onward (pp. 122-123).
- **E34** p. 163 (PDF 163) · `pattern-language`, `implementation-gap` · checked (ARS ch4 review, 2026-12-11)
  > "o principal objetivo da investigação futura é o desenvolvimento de ontologias adicionais"

## Analysis

- Formulation as built ≠ Duarte et al. (2012) formulation: no pattern language, no formulation grammar (description grammar is future work, PDF 425). It is context classification plus facility-location recommendations. Live example of "the question stays, the theory is swapped".
- Delivers no criteria / indicators / reference-value structure; that sat in evaluation (Montenegro & Duarte 2008 quality tree, see that card). Chapter 4 moving these into formulation is a change, not a description.
- Shared-database claim needs a caveat: intent + schema layout here; working pipeline in Beirão, Montenegro & Arrobas (2012).
- Ontology vs. database: the thesis argues relational categories are not manipulable knowledge (p. 25–26). Historical alternative to the "everything in the DB" choice.
- Nothing on risk, heritage, habitability, analysis vs. evaluation, benchmarks.
- Claims record S5: thesis in Portuguese, 2 vols., July 2015, advisor J. P. Duarte, co-advisor P. Urbano, Universidade de Lisboa, Faculdade de Arquitetura. No DOI. Printed page = PDF page (claims record). Paraphrases in the record are in English.
- Quote wording: E1 gives "A base de dados atua, assim, como a ponte..." (p. 17, also 139, 192); the claims record gives "A base de dados atuará como a ponte..." (p. 139, same text p. 192; 06-claims-design-lineage.md:111). Check the original wording before quoting.
- Thread T2 of the claims record: S1/S3 treat the relational DBMS as the node; this thesis (pp. 25-26) criticises relational/GIS databases for categories without semantics and proposes OWL ontologies outside the DB, yet still uses PostGIS as the integration bridge (p. 139); the hub was still a proof of concept here.
- ABNT as used on the site: MONTENEGRO, N. F. S. C. CityPlan: contributo para o desenvolvimento de uma metodologia e ferramenta computacional para apoio ao desenho urbano. Tese (Doutorado em Urbanismo), Faculdade de Arquitetura, Universidade de Lisboa, Lisboa, 2015.
- Review item 30: the OWL proposal is Nuno Montenegro's (the review fixed a site sentence where "Ela" read as Montenegro the thesis vs. author). Metaphor "ponte" (bridge) is this source's, to keep attributed.

## Used in

- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/ch4-ci-theses/out-montenegro.md` (full reading), `.../ch4-ci-theses/synthesis.md`.
- Proposed for `src/content/docs/pt-br/approach/o-processo.mdx`, theories paragraph (synthesis §3.2).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/06-claims-design-lineage.md` (S5, threads T1-T6).
- Draft v2 (`docs/superpowers/plans/2026-12-08-cim-site/records/06-ch4-draft-v2.mdx`): Montenegro (2015, p. 24, nota 19) for CAD set aside as a drawing tool; claims record p. 139 for the DB as the integration bridge.
- Review: `docs/superpowers/plans/2026-12-08-cim-site/records/06-fable-review.md` (item 30).
- Site: `src/content/docs/pt-br/approach/os-dados-no-centro.mdx` (Publication list and body citations)
- Review: `docs/superpowers/plans/2026-12-08-cim-site/records/ars-review-ch4-framework.md` (2026-12-11): pages checked at source for chapter 4 (excerpts E28-E34).
