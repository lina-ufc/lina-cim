---
citekey: lima2020data
zotero: J885WUZK (storage key per advisor claims table; item key to confirm)
pdf: unknown
type: conference
pages: printed 516-521 confirmed on PDF
---

# Lima et al. (2020): data-driven approach

LIMA, Mariana Quezado Costa; MOREIRA, Eugênio; FARIAS, Sarah; FREITAS, Clarissa Figueiredo Sampaio. A data-driven approach to inform planning process in informal settlements. In: CONGRESO DE LA SOCIEDAD IBEROAMERICANA DE GRÁFICA DIGITAL (SIGRADI), 24., 2020, Medellín. Blucher Design Proceedings, v. 8, n. 4. São Paulo: Blucher, 2021. p. 516-521. DOI 10.5151/sigradi2020-71.

SIGraDi paper using a CIM structured on an RDBMS (PostgreSQL + PostGIS) for planning in informal settlements.

## Excerpts

- **E1** p. 517 · `database`, `cim-term` · reader
  Note: RDBMS (PostgreSQL + PostGIS) "as the backbone of the model", with a list of benefits citing Gil et al. 2011 (connect analysis tools, access levels, geometry + attributes together, many formats, very large data, single central repository local/remote). No incremental/adaptability item.
- **E2** p. 518 (Fig. 1 caption, first line) · `database` · reader
  Note: "the RDBMS act as a hub for the interoperability" (original wording, grammar as printed: "Structure adopted for the City Information Model. It´s possible to see that the RDBMS act as a hub for the interoperability ...").
- **E3** p. 517 · `cim-term` · reader
  Note: CIM based on Beirão et al. (2012), proof of concept in Moreira & Cardoso (2017) and Sousa (2018).
- **E4** p. 518 · `formulation`, `evaluation` · checked
  Note: Lima (2017) codified evaluation procedures from slum-upgrading recommendations, such as Bueno's.
- **E5** p. 520 · `formulation`, `participation`, `judgement` · checked
  Note: thresholds for "minimum housing conditions" defined with residents in charrettes, informed by the number of dwellings meeting each value; each settlement adopted different values and indicator sets. In three settlements.
- **E6** p. 519-520 · `evaluation`, `accessibility`, `density` · checked
  Note: measures: street width, blind alleys (dead ends), distance from each narrow street to the nearest wide street, front lot line, lot coverage, FSI/GSI, network distance to amenities.
- **E7** p. 519 · `implementation-gap`, `evaluation` · checked
  Note: street measures had to be projected onto lots because the brief was to evaluate each dwelling; the centroid technique works in most formal tissue and often fails in irregular fabric.
- **E8** p. 517 · `space-syntax`, `theory-choice` · checked · apud Cardoso (2007)
  Note: Cardoso (2007) adapted space syntax to informal settlements because analysis tools do not transfer directly from one context to another.
- **E9** p. 516 · `accessibility` · checked · apud Sevtsuk & Mekonnen (2012)
  Note: accessibility measures of the same family exist in network-analysis toolboxes.
- **E10** p. 520 · `density` · checked
  Note: FSI and GSI are consistent with the indices used by Brazilian land-use regulation.
- **E11** p. 518 (Fig. 1 caption) · `database`, `cim-term` · checked
  Note: the site's "os autores (Lima et al.) descrevem o SGBDR como o centro (hub) da interoperabilidade"; wording from the caption. "Eixo" mistranslates "hub".

## Analysis

- Author order (Zotero + PDF agree): Lima, Moreira, Farias, Freitas. Cite Lima et al. (2020).
- Dating: conference Nov/Dec 2020 (Zotero date 12/2020); proceedings volume published 2021 (two Zotero items say 2021). Use 2020 in text per owner (conference year); print 2021 only when citing the volume.
- The RDBMS benefit list (p. 517) is Lima's own wording attributed to Gil et al. 2011, not a list in Gil, Almeida & Duarte (2011). See `gil2011backbone.md`.
- Cites Moreira (2018) as "Sousa (2018)": surname mismatch, see `moreira2018modelando.md`.
- Advisor round: row "Precarious settlements" of the generalised table (Lima 2017; Lima, Freitas & Cardoso 2019 p. 16-17; Lima et al. 2020 p. 517-520). The three-way habitability question is the advisor's synthesis of Lima 2017 (streets), Samora 2009 apud Lima 2017 (dwellings) and Lima et al. 2020 (thresholds).
- Lima et al. (2020) is the Zotero item J885WUZK (storage key); the advisor round verified p. 516-520 in the PDF.
- Handoff record: p. 516, 518-520 re-checked against the PDF. Case material (Lima et al.) dropped from draft v2 (2026-12-11).
- Never cite as "Moreira et al. (2020)" (error found in chapter 3's first note; first author is Lima, Mariana Quezado Costa). Review: `docs/superpowers/plans/2026-12-08-cim-site/records/06-fable-review.md` (item 25).
- The list of RDBMS advantages (p. 517) is Lima's own reading attributed to Gil et al. 2011; "growing by stages" is in neither source (it came from the synthesis note §2.1). Access levels per user profile: the review first cited Lima et al. p. 517, then (response 39) switched to Gil, Almeida e Duarte (2011, p. 144).
- Synthesis note (P2020): figs 1, 2 viewed; fig 3 (front-lot-line process) read from caption only. P2020 says web apps and statistical modelers were not explored. Memory and speed limits of Grasshopper at 9,000+ lots, solved with Anemone loops; may not still apply. Berghauser Pont and Haupt appear as 2010 here. Participatory outcomes involve real communities: confirm what imagery and data may appear on the site (§7 item 21).

## Used in

- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/06-citation-facts.md` (§2).
- `src/content/docs/pt-br/approach/o-processo.mdx` (proposed text, Formular, Avaliar).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/06-ch4-advisor.md` (claims 11, 12, 26-28, 31, §2).
- Site: `src/content/docs/pt-br/approach/os-dados-no-centro.mdx` ("O banco como nó de interoperabilidade"). Review: `docs/superpowers/plans/2026-12-08-cim-site/records/06-fable-review.md` (items 25, 26, 39).
- Analysis: `docs/notes/cim-view-synthesis.md` (§0, §7).
