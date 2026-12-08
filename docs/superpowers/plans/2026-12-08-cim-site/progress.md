# CIM site + Carcará exercises — Implementation Progress

**Last updated:** 2026-12-08 · branch `master` · plan set written, nothing executed · pending
mac-port and course-DB work still uncommitted in the working tree (plan 01 Task 1 lands it). Set moves to lina-cim in plan 01 Task 3.

Index and reading order: [`README.md`](README.md).

## How to update this file

1. Update right after a task's verification gate passes. Never batch at session end.
2. Tick the task's checkbox and append its short SHA and review outcome.
3. Update the plan's row in the Summary (bar floor-rounded, `n/m` tasks, status).
4. Add a dated Changelog line (absolute date).
5. An abandoned or deferred task stays unchecked and gets its reason on the same line.
6. Never mark a plan complete while any of its tasks is unchecked.

## Summary

`[░░░░░░░░░░]` 0% — 0 of 9 plans.

| Plan | Progress | Tasks | Status |
| --- | --- | --- | --- |
| 01 — workspace-setup | `[░░░░░░░░░░]` | 0/5 | Written 2026-12-08, not started |
| 02 — component-docs-export | `[░░░░░░░░░░]` | — | Not written. Written when 01 completes |
| 03 — site-skeleton | `[░░░░░░░░░░]` | — | Not written |
| 04 — exercise-generator-spike | `[░░░░░░░░░░]` | — | Not written |
| 05 — interactive-diagrams | `[░░░░░░░░░░]` | — | Not written |
| 06 — content-approach-data | `[░░░░░░░░░░]` | — | Not written |
| 07 — carcara-reference-and-setup | `[░░░░░░░░░░]` | — | Not written |
| 08 — exercises-ex00-ex05 | `[░░░░░░░░░░]` | — | Not written |
| 09 — release | `[░░░░░░░░░░]` | — | Not written |

## Plan 01 — workspace-setup

`[░░░░░░░░░░]` 0% — 0 of 5 tasks.

Branch `plan/01-workspace-setup` in carcara, base `51658fa`; lina-cim `main` (new repo).

- [ ] **Task 1**: Land pending plugin + course-DB work in carcara
- [ ] **Task 2**: Create `~/Developer/lina-cim` with the workspace layout and carcara attached
- [ ] **Task 3**: Move the CIM spec, plan set and notes to lina-cim
- [ ] **Task 4**: Working rules + plan layout in carcara; archive `implementation-plans/`
- [ ] **Task 5**: Verify the pair works from a fresh session

Verification run: none yet.

## Inherited state

- Base `51658fa` (master). Plugin at 0.5.0-beta.4. 32 components build on macOS (coreclr) and
  Windows (netfx). `pytest`: 434 passed, 1 skipped.
- Uncommitted in the working tree:
  - macOS build port (`tools/build_userobjects.py`, `vendor/componentizer/*`, `icon_patch.py`);
  - `tools/deploy.py` (replaces `deploy.ps1`), `.gitattributes`, `psycopg2-binary`;
  - 32 rebuilt `.ghuser`, verified to load in Rhino 8 mac with icons;
  - `tools/setup_course_db.py`, `.claude/settings.json`;
  - docs: `specs/python-execution.md`, `specs/course-db-setup.md`, `specs/exercises-analysis.md`,
    `specs/cim-view-synthesis.md`, the design spec, and this plan set.
- Course DB `carcara_curso` is live on 10.151.87.202 (replica .205): `fortaleza.{bairros,
  edificacoes, pontos_onibus, covid_julho}`, `sandbox`, roles `_gestor_carcara` / `_leitor_carcara`.
- Known gaps: `CRC_SRID.ghuser` is absent from `release/userobjects/` although `CLAUDE.md` says it
  ships. Windows rebuild not re-verified since the icon change.

## Open owner actions

1. Go-ahead to commit the pending work (plan 01 Task 1). Blocks plan 01.
2. Confirm the Prefeitura/ETUFOR source terms allow CC BY redistribution. Blocks only the public
   data download (plan 09); nothing else.
3. Smoke-test one rebuilt component on Windows. Does not block; needed before the next plugin
   release.
4. Review drafted pages as they land (plan 06 onward). Drafts are flagged `rascunho — revisar`.

## Changelog

- 2026-12-08: owner ruling: two repos, one session; exercises + course DB stay in carcara, lina-cim points to them. Spec §8.1 and plan 01 revised.
- 2026-12-08: plan set created; plan 01 written. Spec approved by owner.
