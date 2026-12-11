# Abordagem (CIM approach) — design

**Status:** draft for owner approval, 2026-12-09. Covers the /approach part of plan 06 and the
changes it forces on the Carcará essay (plan 11).

## 1. Intent

The Abordagem section builds the site's position on City Information Modeling. It does not survey
the field neutrally. It argues for one reading of CIM: a **design-support process organised around
data**, in which urban data are shared, organised and managed in a relational database management
system (RDBMS) that acts as the **interoperability node** between the platforms that read, analyse and
write that data. It sets this reading against the mainstream use of the term, which treats CIM as BIM
extended to the city, infrastructure or the smart-city stack.

Carcará is **not** a CIM implementation. It is one tool that works inside this approach: the bridge
that lets Grasshopper read and write the shared database. The Abordagem section never presents the
lab's work as a lineage of named systems (no SIMIC, no earlier names); the plugin is always Carcará.

Readers: UFC students (PT first) and international researchers (EN). Tone: academic, cited, in the
author-date style already used by the Carcará essay (`<Note>` side notes with page numbers).

## 2. Evidence base

| Record | What it gives |
| --- | --- |
| [`records/06-cim-discourse-survey.md`](../plans/2026-12-08-cim-site/records/06-cim-discourse-survey.md) | 55 unique CIM works in the owner's Zotero: 18 BIM-to-city/infrastructure (A), 17 design-support/data-centred (B), 13 review/mixed (C), 7 off-topic. Representative citations for A and B. |
| [`records/06-claims-design-lineage.md`](../plans/2026-12-08-cim-site/records/06-claims-design-lineage.md) | Page-cited claims from Gil et al. 2011, Duarte et al. 2012, Beirão et al. 2012, Beirão 2012, Montenegro 2015, Beirão et al. 2009, Beirão & Duarte 2018, Beirão et al. 2011, Gil & Duarte 2008, Beirão et al. 2015. Cross-source threads T1–T6. |
| [`records/06-claims-batty.md`](../plans/2026-12-08-cim-site/records/06-claims-batty.md) | Page-cited claims from Batty 2007, 2009, 2012, 2013, 2018, 2024; Harris & Batty 1993; Cheshmehzangi et al. 2024. Threads K1–K5. |
| [`docs/notes/cim-view-synthesis.md`](../../notes/cim-view-synthesis.md) | The owner's own papers (Moreira & Andrade 2018 on building ≠ city; Moreira et al. 2020 on the RDBMS as hub). |
| [`records/11-patterns-gamma-alexander.md`](../plans/2026-12-08-cim-site/records/11-patterns-gamma-alexander.md) | Alexander and Gamma et al., mapped to Carcará's code (for the essay, §5). |

## 3. Argument and structure

Four chapters, essay layout (layout spec §10.5), PT first. Section front `approach/index` gives the
thesis in one paragraph and lists the chapters.

| # | Slug | PT / EN title | Claim | Main sources |
| --- | --- | --- | --- | --- |
| 1 | `a-cidade-complexa` | A cidade complexa / The complex city | The city is far from equilibrium, built bottom-up and unpredictable in detail, so planning is continuous, iterative and collaborative, and models inform rather than predict. | Batty 2007 (pp. 2–4, 8–13, 24–31), 2009 (pp. 56–57), 2012 (S9–S10), 2024 (pp. x–xi, 223–227); Harris & Batty 1993 (pp. 184–185, 194–195); Moreira & Andrade 2018 (Ascher, planning as feedback) |
| 2 | `dois-sentidos` | Dois sentidos de CIM / Two meanings of CIM | Most uses of "CIM" mean BIM scaled to the city (BIM+GIS, IFC+CityGML, IoT, twins), with no agreed definition. A smaller, coherent line, born in urban design, treats CIM as support to the design process with its own ontology. A building is not a small city. | A: Xu 2014, Khemlani 2016, Corrêa & Santos 2015, Wang & Tian 2021, Cheshmehzangi et al. 2024 (Ch. 4 p. 64; Ch. 8 p. 144). B: Gil et al. 2011, Duarte et al. 2012, Beirão et al. 2012, Beirão & Duarte 2018. Critique: Gil et al. 2011 p. 144 and Beirão 2012 p. 78 (CityGML); Batty 2018 pp. 817–819 (asset models omit social and economic processes); Moreira & Andrade 2018 |
| 3 | `os-dados-no-centro` | Os dados no centro / Data at the centre | The shared RDBMS is the interoperability node: single repository, user profiles, incremental growth, a connector between design and analysis platforms. What the database holds is structured by a city ontology and includes design-support data (rules, goals, indicators), not only the existing city. Data become information only through theory and models. | Gil et al. 2011 (pp. 143–150); Beirão et al. 2012 (pp. 1127–1128, 1131–1132); Montenegro 2015 (pp. 25–26, 139); Beirão 2012 (pp. 125, 171, 227–228); Batty 2013 (pp. 276–277, common keys); Harris & Batty 1993 (pp. 185–187); Moreira et al. 2020 |
| 4 | `o-processo` | O processo / The process | Design proceeds in cycles of formulation, generation and evaluation. The working architecture is a database read and written by a GIS and by a CAD with a visual programming interface, where alternatives are explored quickly. Tools, Carcará among them, are interchangeable means of access to the node. | Duarte et al. 2012 (pp. 79–83, 95–101); Gil & Duarte 2008 (pp. 257–261); Beirão 2012 (pp. 29, 39–40, 181–183, 222); Beirão et al. 2011 (pp. 279–286); Beirão et al. 2015 (pp. 105–110); Beirão & Duarte 2018 (pp. 233, 237) |

## 4. Rules the text must keep

- The contrast with mainstream CIM is the essay's own argument. The design-lineage sources never
  criticise BIM-to-city directly; cite them only for what they say (CityGML critique, BIM/CAD not
  urban-design tools).
- The ontology class lists differ between sources (Gil, Duarte, Beirão, Montenegro). Present them as
  variants, never as one fixed list. Say that implementations differ (relational schema, GIS class
  structure, OWL outside the database) while all keep the database as the integration point.
- Evaluation was a plan or proof of concept in these sources. Do not claim a closed
  formulation–generation–evaluation cycle.
- Batty never uses "City Information Modelling". Cite the 2024 volume as Cheshmehzangi et al.
  (Batty is co-editor), never as Batty's position.
- Data-centred CIM is presented as design support that informs, not as prediction (Batty 2024).
- The owner is always cited as Moreira, including the 2018 thesis.
- Page numbers: printed pages; records flag where only PDF pages were known. Resolve those before
  publication, and take the venue of Beirão, Montenegro & Arrobas 2012 from Zotero.
- Paraphrase; at most one short quote per source, under 15 words.

## 5. Changes to the Carcará essay

- **New opening of chapter 1** ("A lógica"), before "O banco e o canvas":
  1. One paragraph placing Carcará in the approach (data in a shared RDBMS as the interoperability
     node), linking to Abordagem.
  2. What Carcará is: the plugin that gives Grasshopper access to the database, to read, filter,
     manipulate and write back its data.
  3. Why Grasshopper: algorithms are composed visually, read as a diagram without a textual language,
     and recompute when inputs change; a fast place to prototype ideas (Beirão 2012; Beirão et al.
     2011; Moreira 2018 pp. 68, 74).
- **Patterns section** rewritten from `records/11-patterns-gamma-alexander.md`: Alexander's pattern
  (context, problem, solution; a language across scales), Gamma et al.'s debt to Alexander and their
  four elements, then the mapping to Carcará with verdicts (present, partial, analogy). Origins stated
  for each pattern (Humble Object is Feathers/Meszaros, not Gamma).

## 6. Site structure

- `src/content/docs/{pt-br,en}/approach/index.mdx` plus four chapter pages per locale.
- The essay component becomes multi-essay: `chapters.mjs` holds `essays.carcara` and
  `essays.abordagem`; `Essay` and `ChapterNav` take an `essay` prop (default `carcara`).
- Sidebar: the existing `approach` autogenerated section keeps working.
- EN pages are stubs pointing to PT until the PT text is signed off (as with the Carcará essay).

## 7. Text process

Draft (PT) → `humanizer` pass → **final review round by a `fable` agent** (reviewer; owner asked for it
on 2026-12-09) → **an `opus` agent applies the review** → build → owner reads on the local site. Every
page stays flagged `rascunho — revisar` until the owner signs it off.

## 8. Open points for the owner

1. Four chapters as in §3, or fold chapter 1 into chapter 2?
2. Name the Brazilian design-support work (Moreira, Cardoso, UFC) in chapter 2 as part of line B, or
   keep the lab out of the Abordagem text entirely?
