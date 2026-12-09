# Plan 11 — Carcará essay

**Goal.** Replace the near-empty Carcará front text with a long essay that explains the plugin as it
is today: its logic, the patterns it follows, how the queries are organised and how the library is
organised. Readers: students who will use the plugin and researchers who want to judge or extend it.

**Approved by the owner (2026-12-09).**
- Shape: three chapters with 2–3 full-width concept panels each, and a "Leia o ensaio" link on the
  Carcará front page. Essay layout as in the layout spec §10.5.
- Describe Carcará as it is now. The 2018 thesis is a source for ideas that still hold (fixed SQL
  skeleton with visible inputs, false origin), not a history to retell. No Slingshot!, no ODBC.
- Named patterns, after the code review of 2026-12-09: **Facade** (`crc_modules.db`), **Adapter**
  (WKT converters), **Decorator** (`utils/correction.translate_expr`), **Builder** (SVG exporters +
  `save_svg`, flagged as a loose fit), **Humble Object** (Meszaros; thin `code.py`). The SQL skeletons
  are described as "parameterised SQL skeletons" with no Gamma label. Template Method and Command are
  dropped. The essay presents the mapping as its own reading of the code; the plugin spec never names
  patterns.
- Text process: draft, then a `humanizer` pass, then an ARS review (`academic-paper-reviewer`), then
  the owner reviews. Every page stays flagged `rascunho — revisar` until the owner signs it off.

**Depends on.** carcara `refactor/library-dedupe` merged (the Decorator and Facade claims cite it).
The essay layout component is shared with plan 06; whichever runs first builds it.

**Sources.** `records/carcara-essay-sources.md` (thesis mining, then-vs-now table, gaps);
carcara `CLAUDE.md`, `COMPONENTS.md`, `specs/sdk-components.md`, `docs/improvements.md`;
`records/diagram-language-thesis.md` for the panels.

## Chapters

| # | PT / EN | Covers | Panels |
| --- | --- | --- | --- |
| 1 | A lógica / The logic | Why a bridge between a spatial database and a visual modeller; the database as the one repository; a component as the thin face of a library; the connection on the wire (`CString` + `CToggle`, `report`); the patterns, named | Do banco ao canvas (flow); Anatomia de um componente |
| 2 | As consultas / The queries | The browsing chain schema → table → column → value; fixed skeleton, visible inputs; geometry as WKT; geometry column and key detection, rows kept parallel by key; spatial filters; writing back; the false origin | Esqueleto fixo, entradas variáveis; Origem falsa (read/write) |
| 3 | Por dentro / Inside | Package layout and why the core has no Rhino imports; module vs toolbar group; API contracts; the bundle (`metadata.json`, `code.py`, icons) and the build to `.ghuser`; tests without a database; Windows and macOS; install as a folder copy; the `CString` security trade-off; what is still to improve | O pacote crc_modules; Do bundle ao .ghuser |

## Tasks

Order changed by the owner (2026-12-09): the owner reviews only the complete explanation, read on
the site. So all three PT chapters go onto the local site before any review; EN and diagrams follow.

- [x] **Task 1 — Draft chapter 1 (PT).** Humanizer pass, ARS quick review, fixes applied.
- [ ] **Task 2 — Draft chapters 2 and 3 (PT).** Same process and gate as Task 1.
- [ ] **Task 3 — Pages (PT).** Essay layout (§10.5) under `/tools/carcara/ensaio/`, three chapter
  pages in `pt-br`, "Leia o ensaio" link on the front page, panels show text with a diagram slot.
  The `en` tree gets the same pages as stubs marked "tradução pendente" so the locale check passes.
  Gate: `npm test && npm run build`, browser check at 375 / 860 / 1280 px.
- [ ] **Task 4 — Owner review on the site.** Apply the owner's changes.
- [ ] **Task 5 — EN version.** Translate after sign-off; humanizer pass on EN.
- [ ] **Task 6 — Diagrams.** After the diagram rulebook (thesis grammar + Fable advice): one inline SVG
  per panel, PT/EN labels.

Drafts live in `drafts/carcara-essay/` inside this plan set until Task 3 moves them into
`src/content/`.
