# Chapter 4 (O processo) — reframing handoff, 2026-12-10

## State

- Chapters 2–4 and the ontology/datamodel figures: uncommitted on `plan/12-diagram-port`. Tests 64/64, build clean at last check.
- Chapter 3 panel uses `<Diagram slug="datamodel" … />`; `DataModelDiagram.astro` deleted.
- Chapter 4 (`src/content/docs/pt-br/approach/o-processo.mdx`): last revision applied; owner now wants a reframing (below). No file changed for it yet.
- A Fable advisor was launched for the reframing and stopped before writing anything. Relaunch it with the brief below.

## Owner's request (translated)

Keep the cycles of formulation, generation and evaluation, but generalise City Induction into a process aligned with the site's idea, without closing the scheme:

- **Formulation** formalises the problem from a reading of context. The pattern language is one option among other theories. Each problem type needs its own formulation: precarious settlements (habitability: who has minimum conditions, who can reach them with some interventions, who must be relocated), risk, heritage preservation, etc.
- **Evaluation** follows from the formulation: space syntax, reachability (alcançabilidade, a measure of accessibility), Spacematrix density indicators, comfort indicators, etc.
- **Generation** depends on the approach to the proposals: regulation of form, physical changes, etc.
- Owner asked for a Fable advisor, new references from Zotero or online, and a reproposed text.

## Advisor brief (reuse as is)

Output: one file with (1) diagnosis ≤10 lines; (2) generalised cycle plus table problem type × formulation × evaluation × generation × sources, sourced cells marked vs our proposal; (3) chapter restructure; (4) full PT MDX text with `<Note>` citations, unchanged sections marked [MANTIDO]; (5) new ABNT references; (6) claim | source | page | verified table; (7) figure note ≤5 lines (text first, nothing drawn); (8) ≤5 open questions.

Rules: ABNT author-date with year on every author mention, pages for claims, apud for second-hand; "nós" voice, never "o site"/"este ensaio"; no product/project names where the point is general (keep the two existing Carcará links); no "recent" labels; verify every claim in the PDF, else [VERIFICAR]; online refs not in Zotero marked [FORA DO ZOTERO]; our generalisation marked as our proposal; keep the chapter's honest-limits stance. Read sibling chapters a-cidade-complexa, dois-sentidos, os-dados-no-centro for context.

## Candidate references (Zotero storage folder: file)

Root: `~/Library/CloudStorage/GoogleDrive-eugeniomoreira@gmail.com/My Drive/02-Biblioteca/14-ZOTERO/storage/`. Zotero DB is in the parent folder (copy it before querying; it is locked while Zotero runs).

- Precarious settlements / regulation: `CZZNAVYP` Lima 2017 *Ver a cidade*; `SR3ITDFD` Lima et al. 2019; `FBG4JT34` Lima et al. 2020; `J885WUZK` Lima et al. 2021 data-driven; `RAYTCBS6` Lima et al. 2022 *Invisible informality*.
- Reachability: `4W8TM47I` Cavalcante 2022.
- Heritage ambience / form regulation: `BGND5S5U` Moreira 2018 (file named "Sousa"; cite as Moreira); `Y3INQ24I` Moreira et al. 2019.
- Density: `UGIKYNWX` Berghauser Pont & Haupt, Spacematrix rev. ed. 2023; `SHRC79ET` same, 2009.
- Combined metrics: `9JE6YFN6` Ye & Nes 2014 (space syntax + Spacematrix + MXI).
- Risk / flood: `NSSCF4F7` Moura et al. 2018.
- Pattern language as network: `Q7U4DGMX` Sousa et al. 2020.
- Form-based code: `8CAK7NQR` Zhang & Schnabel; `FAWEMHU9` Turkienicz et al. 2008 CityZoom.
- Inverse design: `XG5YCAA6` Koltsova 2017.
- Shape grammar, informal settlements: `ZJVGCFTF` (2014); `HDDQP8HE` Dias et al. 2013; ontologies `ZESF7F2H` de Klerk & Beirão.
- Online candidates: Sevtsuk & Mekonnen (Urban Network Analysis, reach); Rittel & Webber 1973 already in ch1.

## Next steps

1. Relaunch the advisor (model fable; owner approved it for this task) with the brief above, writing to the session scratchpad.
2. Verify its citation table against the PDFs.
3. Show the owner the framing and the draft; apply only after approval.
4. Still open elsewhere: ch3 text items (seven groups named, drop "o que permite comparar propostas", "merging tiles", singular "sistema de informação", group-prefix sentence decision); ch2 `TwoMeaningsDiagram` text-first redraw; ARS for ch1; EN for ch2–4; commit when asked.

## Update, 2026-12-10 (later session)

- Advisor relaunched (Fable) and finished. Output: session scratchpad `ch4-advisor.md` (copy kept at `records/06-ch4-advisor.md`).
- Citation check by the main session, against the PDFs: Duarte et al. 2012 p. 88, 89, 96; Lima et al. 2020 p. 516, 518–520; Beirão and Duarte 2018 p. 225, 234; Ye and van Nes 2014 p. 98; Zhang and Schnabel 2016 p. 33–34; Berghauser Pont and Haupt 2023 p. 207; IPCC 2014 SPM p. 5 (SPM p. 1–32); Lima 2017 p. 190–192, 201, 210; Moreira 2018 p. 121, 125; Cavalcante et al. 2022 p. 298–301 (PDF page n = 296 + n, range 297–308 from Zotero). All hold.
- Resolved flags: CAADRIA 2016 in Hong Kong; Sousa et al. 2020 p. 128–135; IPCC SPM range.
- Still open: owner's questions in section 8 of the advisor file; Sousa et al. 2020 volume year; Sevtsuk and Mekonnen 2012 primary source; claim 53 (search-only check).
- Next: owner reviews framing and draft; apply to `o-processo.mdx` only after approval.

## Update, 2026-12-11

- Owner: no case citations; a general theoretical scheme that opens formulation, generation and evaluation, without stating what is developed. Cavalcante et al. 2022 reference lists the owner as MOREIRA, E.
- Draft v2 (full MDX, ready to replace `o-processo.mdx`): `records/06-ch4-draft-v2.mdx`. Case material (Lima, Gandini, Moura, Carvalho, Koltsova, Turkienicz, Passos Filho) dropped; the limits paragraph of section 1 dropped; sections from "Banco, SIG" on unchanged.
- Applied to `o-processo.mdx` 2026-12-11; tests and build pass.
- Cut 2026-12-11 at owner's request: everything after "Um esquema aberto" (Banco/SIG, Ferramentas, O que as fontes sustentam); uncited refs removed; Carcará links in ch4 gone with them.
- 2026-12-11: open-cycle figure `opencycle` placed at the end of ch4 (owner chose triangle, dashed branches, pills; notes in src/diagrams/opencycle.notes.md).
