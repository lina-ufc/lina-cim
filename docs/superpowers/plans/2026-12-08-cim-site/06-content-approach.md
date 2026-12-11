# Plan 06 — content-approach (Abordagem)

**Goal.** Write the Abordagem essay: four PT chapters that argue for CIM as a design-support process
organised around data, with a shared RDBMS as the interoperability node, set against the BIM-to-city
mainstream. Revise the Carcará essay opening and patterns section to sit inside that approach.

**Spec:** [`2026-12-09-approach-cim-design.md`](../../specs/2026-12-09-approach-cim-design.md),
approved by the owner on 2026-12-09 (four chapters).

**Scope change.** The original plan 06 also covered /data and depended on plan 05 (diagrams). The
owner moved the Abordagem text ahead (2026-12-09); /data and diagrams stay for later plans. Plan 11
Task 4 (owner review) now waits for this plan, because the essay opening and patterns section change.

**Decisions taken by default (owner may override).** The lab's own systems are not named as a
lineage; Moreira & Andrade (2018) is cited for its argument (building ≠ city), like any other source.

**Sources.** `records/06-cim-discourse-survey.md`, `records/06-claims-design-lineage.md`,
`records/06-claims-batty.md`, `records/11-patterns-gamma-alexander.md`, `docs/notes/cim-view-synthesis.md`.

## Tasks

- [x] **Task 1 — Pages and essay component.** Multi-essay `chapters.mjs`; `approach/` index plus four
  chapter pages per locale, PT with section headings, EN stubs. Gate: `npm test && npm run build`,
  browser check.
- [x] **Task 2 — Draft PT text.** Four chapters (one drafter per chapter), Carcará essay opening and
  patterns section. Each drafter applies the humanizer rules. Gate: build green; every claim carries
  an author-date note with page.
- [x] **Task 3 — Final review round.** One `fable` reviewer over the whole unit (owner request,
  2026-12-09); review saved to `records/06-fable-review.md`.
- [x] **Task 4 — Revision.** One `opus` author applies the review. Gate: build green; review items
  answered in `records/06-fable-review.md`.
- [ ] **Task 5 — Owner review on the site.** Together with plan 11 Task 4.
- [ ] **Task 6 — EN version.** After sign-off.
