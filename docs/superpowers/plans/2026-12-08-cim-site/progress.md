# CIM site + Carcará exercises — Implementation Progress

**Last updated:** 2026-12-09 · branch `plan/07-carcara-section` · plan 07 executed (5/5); final review and merge pending.

Index and reading order: [`README.md`](README.md).

## How to update this file

1. Update right after a task's verification gate passes. Never batch at session end.
2. Tick the task's checkbox and append its short SHA and review outcome.
3. Update the plan's row in the Summary (bar floor-rounded, `n/m` tasks, status).
4. Add a dated Changelog line (absolute date).
5. An abandoned or deferred task stays unchecked and gets its reason on the same line.
6. Never mark a plan complete while any of its tasks is unchecked.

## Summary

`[████░░░░░░]` 45% — 5 of 11 plans.

| Plan | Progress | Tasks | Status |
| --- | --- | --- | --- |
| 01 — workspace-setup | `[██████████]` | 5/5 | Done 2026-12-08 |
| 02 — component-docs-export | `[██████████]` | 2/2 | Done 2026-12-08 |
| 03 — site-skeleton | `[██████████]` | 3/3 | Done 2026-12-08 |
| 04 — exercise-generator-spike | `[░░░░░░░░░░]` | — | Not written |
| 05 — interactive-diagrams | `[░░░░░░░░░░]` | — | Not written |
| 06 — content-approach | `[██████░░░░]` | 4/6 | In progress (Abordagem; /data moved to a later plan) |
| 07 — carcara-reference-and-setup | `[██████████]` | 5/5 | Done 2026-12-09; final review pending; merge pending |
| 08 — exercises-ex00-ex05 | `[░░░░░░░░░░]` | — | Not written |
| 09 — release | `[░░░░░░░░░░]` | — | Not written |
| 10 — site-layout | `[██████████]` | 5/5 | Done 2026-12-09; merge pending |
| 11 — carcara-essay | `[█████░░░░░]` | 3/6 | In progress; owner review on the site |
| 12 — diagram-port | `[██████████]` | 7/7 | Done 2026-12-10; merge pending (`plan/12-diagram-port`) |
| 13 — animated-hero | `[░░░░░░░░░░]` | 0/5 | Written 2026-12-11 |

## Plan 01 — workspace-setup

`[██████████]` 100% — 5 of 5 tasks.

carcara: `plan/01-workspace-setup` fast-forwarded into `master` at `5731aa7`. lina-cim: `main` (new repo, local only).

- [x] **Task 1**: Land pending plugin + course-DB work in carcara — carcara `0a7802a`, `4b89bd0`, `0799264`
- [x] **Task 2**: Create `~/Developer/lina-cim` with the workspace layout and carcara attached — lina-cim `8c27820`
- [x] **Task 3**: Move the CIM spec, plan set and notes to lina-cim — lina-cim `a283ba2` (no carcara commit: the moved files were never tracked there)
- [x] **Task 4**: Working rules + plan layout in carcara; archive `implementation-plans/` — carcara `5731aa7`
- [x] **Task 5**: Verify the pair works from a fresh session — carcara `master` = `5731aa7` (ff merge)

Verification run 2026-12-08: carcara pytest 434 passed, 1 skipped; build 32 built, 0 failed; link check clean in lina-cim, carcara unchanged from base (16 pre-existing breaks in `specs/legacy/* copy.md`). Ledger: [`records/01-workspace-setup-ledger.md`](records/01-workspace-setup-ledger.md).

## Plan 02 — component-docs-export

`[██████████]` 100% — 2 of 2 tasks.

carcara: branch `plan/02-component-docs-export` from `master` (`5731aa7`), fast-forwarded into `master`.

- [x] **Task 1**: Exporter, committed `components.json`, drift test — carcara `482300c`, `6260106`; review clean after 1 fix round
- [x] **Task 2**: Portuguese descriptions in all 32 bundles — carcara `00ea0e1`; review clean

Verification 2026-12-08: pytest 445 passed, 1 skipped; build 32 built, 0 failed (rebuild discarded); `export_component_docs.py --check` exit 0; final branch review: ready to merge. Ledger: [`records/02-component-docs-export-ledger.md`](records/02-component-docs-export-ledger.md).

## Plan 03 — site-skeleton

`[██████████]` 100% — 3 of 3 tasks.

lina-cim: branch `plan/03-site-skeleton` from `main` (`85b00fb`), fast-forwarded into `main`. astro 7.4.14, @astrojs/starlight 0.43.2.

- [x] **Task 1**: Astro + Starlight scaffold, i18n, base URL, stub tree — `a8f6176`; review clean
- [x] **Task 2**: Locale drift check — `83c9228`; review clean (test script is `node --test "scripts/*.test.mjs"`: Node 26 rejects a directory argument)
- [x] **Task 3**: LInA theme — `f30d6cf`, final-review minors `a7af5fa`; review clean

Verification 2026-12-08: `npm test` 6/6; `npm run build` exit 0, `locales in sync: 11 pages`; dist base grep empty; browser check pt-br home + en/data: creme bg, umbro text, nata sidebar, ferro accent, Outfit, LInA logo, no theme toggle; OS dark preference still light. Screenshots: [`records/03-screens/`](records/03-screens/). Final branch review: ready to merge. Deferred to plan 06: Aside/Badge/Expressive Code hues unthemed; `.md` vs `.mdx` across locales counts as missing. Ledger: [`records/03-site-skeleton-ledger.md`](records/03-site-skeleton-ledger.md).

## Plan 07 — carcara-reference-and-setup

`[██████████]` 100% — 5 of 5 tasks.

carcara: branch merged (`22121e7`). lina-cim: branch `plan/07-carcara-section`.

- [x] **Task 1**: Component icons — carcara `0f72db8`
- [x] **Task 2**: Carcará logos — carcara `0c128e7`, merge `22121e7`
- [x] **Task 3**: Component index and generated pages — lina-cim `de8dd6c`
- [x] **Task 4**: Brand on home and front page; install page — lina-cim `be1c021`, fixes `4d823c0`, `3b46c41`
- [x] **Task 5**: Database setup A and B, PT + EN — lina-cim `4ccb707`

Verification 2026-12-09: npm test 17 pass; npm run build ok, locales in sync 21 pages; dist grep for server address/admin SQL empty; carcara pytest 450 passed, 1 skipped; browser check by controller at 1440/1120/700/375.

## Plan 10 — site-layout

`[██████████]` 100% — 5 of 5 tasks.

lina-cim: branch `plan/10-site-layout` from `main` (`aa01cfc`). Amended 2026-12-09 (spec §10): applications replace cases; Tasks 3–4 became 3–5.

- [x] **Task 1**: Data layer — helpers, collections, UI strings, vendored icons — `5fbadda`, `6c7361a`, `a247189`; review clean
- [x] **Task 2**: Shell — palette, header, footer, tools level — `5b01045`, fix `72419fd` (narrow header); review clean. Palette tuned for AA: gray `#606062`, cyan-deep `#067780`, magenta `#D40E4D`. Brand shows the CIM tile only below 1100 px
- [x] **Task 3**: Applications — data, pages, navigation — `c87460e`; review clean
- [x] **Task 4**: Home — `84bfedd`, fixes `c3faa47`, `2e400bc`, `fb1f69d` (keyframe collision, hero clear of render); review clean
- [x] **Task 5**: Tools index, Carcará front page, applications index — `ba54c0b`, fix `3bdcf12` (no pagination on front pages)
- [x] **Final review**: fixes `c10a98f` (contrast, targets, dead keys, mobile diagram), `2c6b3a3` (paths named by goal, spec §10.4); re-review clean. Gate: `npm test` 12 pass, build 35 pages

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

## Plan 11 — carcara-essay

`[█████░░░░░]` 50% — 3 of 6 tasks.

Prerequisite done: carcara `766031e` (merge of `77c4eeb`): one `translate_expr`, one `connect`, one quoting helper, shared `viz/_axes.py`; 455 passed, 1 skipped. Deferred items: carcara `docs/improvements.md`.

- [x] **Task 1**: Draft chapter 1 (PT) — humanizer pass; ARS quick review (`records/ars-review-ch1.md`) applied
- [x] **Task 2**: Draft chapters 2 and 3 (PT) — fact sheet `records/carcara-essay-facts-ch2-3.md`; humanizer pass; ARS quick reviews (`records/ars-review-ch2.md`, `ars-review-ch3.md`) applied
- [x] **Task 3**: Pages (PT) — `/tools/carcara/ensaio/` three chapters, EN stubs, front-page link; drafts converted by `scripts/essay-draft-to-mdx.mjs`; `npm test` 17/17, build green, browser 375 / 860 / 1280 px
- [ ] **Task 4**: Owner review on the site
- [ ] **Task 5**: EN version
- [ ] **Task 6**: Diagrams (after the diagram rulebook)

## Plan 06 — content-approach

`[██████░░░░]` 66% — 4 of 6 tasks.

Spec `specs/2026-12-09-approach-cim-design.md` approved 2026-12-09 (four chapters). Research records: `records/06-*.md`, `records/11-patterns-gamma-alexander.md`.

- [x] **Task 1**: Pages and essay component — multi-essay `chapters.mjs`; `approach/` index + 4 chapters per locale; `npm test` pass, build green, browser check of `/pt-br/approach/dois-sentidos/`
- [x] **Task 2**: Draft PT text (4 chapters + Carcará essay opening and patterns) — sonnet drafters, humanizer applied; build green
- [x] **Task 3**: Fable review round — `records/06-fable-review.md` (61 items: 6 blocker, 23 major, 32 minor); Gil p. 144 dispute settled on the PDF
- [x] **Task 4**: Opus revision — all items answered in the review's Responses section; deferred items listed there; `npm test` 17/17, build green, browser check
- [ ] **Task 5**: Owner review on the site (with plan 11 Task 4)
- [ ] **Task 6**: EN version

## Plan 12 — diagram-port

`[██████████]` 100% — 7 of 7 tasks. Done 2026-12-10.

Branch `plan/12-diagram-port`, base `a56288d`. Spec approved 2026-12-10.

- [x] **Task 1** — renderer core, label boxes, overflow check — `af45445`, review approved
- [x] **Task 2** — node primitives, split server, Phosphor icons — `c3daf5a` (+ `d728be5` tracks shared helpers), review approved
- [x] **Task 3** — connectors, rounded branches, crossing check — `ed2d315`, review approved
- [x] **Task 4** — render command, stale test, Diagram.astro — `7055980`, `1a90e2b`, review approved after 1 fix round
- [x] **Task 5** — cycle figure — `e00d6ed`, `11b71ae` (icons, aligned labels); owner approved 2026-12-10
- [x] **Task 6** — cycle-b icon variant — folded into `cycle` (owner approved the icons); no `-b` file
- [x] **Task 7** — site /diagram skill and examples index — `c591af4`, review approved

## Open owner actions

1. ~~Go-ahead to commit the pending work; fresh-session check; merge OK~~ — done 2026-12-08.
2. ~~OK the plan 02 merge~~ — done 2026-12-08.
3. Before plan 07 publishes: fix `CRC_ConnectionString` EN/PT text "plain-text password" (code encodes it), and review the PT wording nits in the plan 02 ledger.
4. Confirm the Prefeitura/ETUFOR source terms allow CC BY redistribution. Blocks only the public
   data download (plan 09); nothing else.
5. Smoke-test one rebuilt component on Windows. Does not block; needed before the next plugin
   release.
6. ~~OK the plan 03 merge~~ — done 2026-12-08. Windows run of `npm test` unverified (plan 09 CI).
7. Review drafted pages as they land (plan 06 onward). Drafts are flagged `rascunho — revisar`.

## Plan 13 — animated-hero

`[░░░░░░░░░░]` 0% — 0 of 5 tasks.

Spec approved 2026-12-11. Branches (worktrees): lina-cim `plan/13-animated-hero` from `plan/12-diagram-port`; carcara `plan/13-hero-pracas` from `master`.

- [ ] **Task 1**: `fortaleza.pracas` in the course DB (carcara)
- [ ] **Task 2**: Export script and binary reader
- [ ] **Task 3**: Timeline
- [ ] **Task 4**: Three.js scene module
- [ ] **Task 5**: Hero integration and browser check

## Changelog

- 2026-12-11 — Plan 13 animated-hero written (5 tasks) from the approved spec `2026-12-11-animated-hero-design.md`.
- 2026-12-10 — Plan 12 done: `cycle` figure with icons approved and on `o-processo` (PT). Old `CycleDiagram.astro` kept, unused. Next: one plan per remaining figure, starting with the hub.
- 2026-12-10 — Plan 12 diagram-port written (7 tasks) from the approved spec `2026-12-10-diagram-skill-port-design.md`; design-system updates applied the same day (phases rounded, split hexagon, rounded branches, labels inside nodes, icons §3.1).

- 2026-12-09: diagram design system (`specs/2026-12-09-diagram-design-system.md`, `src/styles/lina/diagram.css`) derived from the 2018 thesis figures; five site diagrams reviewed and fixed (`records/diagram-review.md`); build green, browser 1280 / 375 px. Three visual changes await owner veto.

- 2026-12-09: plan 06 — Abordagem front page in essay layout (`EssayFront`); four diagrams in the site language (hub; two meanings; Gil 2011 data model redraw; City Induction cycle after Moreira 2018 fig. 05) in wide panels; build green, browser 1280 / 375 px.

- 2026-12-09: plan 06 Tasks 2–4 done — Abordagem PT text and Carcará essay ch. 1 revisions on the local site for owner review.

- 2026-12-09: plan 06 written as content-approach (owner moved Abordagem ahead); Task 1 done. Plan 11 Task 4 waits for plan 06.

- 2026-12-09: plan 11 Tasks 2–3 done — all three PT chapters on the local site for owner review.
- 2026-12-09: plan 11 carcara-essay written and started (owner: content before exercises); carcara library refactor merged as prerequisite.
- 2026-12-09: plan 07 done — Tasks 1–5; final review and merge pending.
- 2026-12-09: owner chose an essay layout (long-form + concept panels) for /approach (layout spec §10.5); plan 06 builds it, 05 sizes diagrams for it.
- 2026-12-09: plan 07 written from the Carcará section design (5 tasks: 1–2 carcara, 3–5 lina-cim).
- 2026-12-09: owner reordered the set: 07 (Carcará content and brand) runs next, before 04. Brand source: Drive `ícones e identidade visual/` (`logo_carcará.svg`, 256 px component icons).
- 2026-12-09: plan 10 done — Tasks 3–5 and final review; home paths renamed by goal (spec §10.4).
- 2026-12-09: plan 10 Tasks 1–2 done; owner replaced cases with applications on Carcará (spec §10), plan amended to 5 tasks.
- 2026-12-09: plan 10 site-layout written (from the layout spec); runs before plan 04.
- 2026-12-08: plan 03 executed (subagent-driven); merged into main.
- 2026-12-08: plan 03 written; owner executes it in a new session.
- 2026-12-08: plan 02 executed (subagent-driven); carcara branch awaits merge OK.
- 2026-12-08: plan 02 written.
- 2026-12-08: plan 01 complete; carcara `plan/01-workspace-setup` fast-forwarded into `master`.
- 2026-12-08: plan 01 Tasks 1–4 executed; Task 5 waits on the owner's fresh-session check and merge OK.

- 2026-12-08: owner ruling: two repos, one session; exercises + course DB stay in carcara, lina-cim points to them. Spec §8.1 and plan 01 revised.
- 2026-12-08: plan set created; plan 01 written. Spec approved by owner.
