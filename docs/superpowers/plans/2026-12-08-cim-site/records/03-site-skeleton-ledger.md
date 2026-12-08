# SDD ledger — plan: docs/superpowers/plans/2026-12-08-cim-site/03-site-skeleton.md

Spec: docs/superpowers/specs/2026-12-08-cim-site-design.md
Branch: plan/03-site-skeleton from main 85b00fb (lina-cim).

## Pre-flight scan
| Rows | Produces / consumes | Finding |
| --- | --- | --- |
| T1 vs T2 | T1 makes package.json (build=astro build), 11 stub pages/locale; T2 prepends check to build, expects "locales in sync: 11 pages" | consistent (11 = 11) |
| T1 vs T3 | T1 makes astro.config.mjs; T3 adds logo, customCss, components | consistent |
| T2 vs T3 | T3 Step 4 runs npm test && build from T2 | consistent |
| T1 self | Step 1 branch; Step 6 needs preview visual check | branch done by controller; visual = controller |
| T2 self | tests match Interfaces signatures; CLI exit codes stated | consistent |
| T3 self | creme rgb(250,245,198) = --creme #FAF5C6; all mapped tokens exist in colors.css/typography.css; Steps 5–6 browser checks; Step 8 owner merge | browser + merge = controller/owner |

- Ruling: T1 Step 1 done by controller — branch exists — cost none.
- Ruling: T1 Step 6 implementer verifies via dist grep + curl of preview HTML (sidebar order, language links); visual browser check folded into controller's T3 Steps 5–6 — implementer has no browser pane — cost: visual issue found late.
- Ruling: T3 Steps 5–6 (browser screenshots, dark emulation) run by controller after T3 review; Step 8 merge waits owner OK — needs browser pane + owner — cost none.
Task 1: BASE 85b00fb; implementer abfc8519bf4bbe3b2 (sonnet) dispatched
Task 1: implementer DONE_WITH_CONCERNS a8f6176 (autogenerate nested in items: Starlight 0.43 API; astro 7.4.14, starlight 0.43.2)
Task 1: reviewer aed72d082a6ffc147 (sonnet) dispatched
Task 1: review 1 — spec ✅, quality Approved (3 Minor, unfixed: cosmetic)
Task 1: complete (commits 85b00fb..a8f6176, review clean)
Task 2: BASE a8f6176
Task 2: implementer af74065ae928570f2 (sonnet) DONE_WITH_CONCERNS 83c9228
Ruling: test script `node --test "scripts/*.test.mjs"` instead of `node --test scripts/` — Node 26 rejects dir arg (MODULE_NOT_FOUND); quoted glob expanded by Node, OS-neutral — cost: Windows unverified.
Ruling: 'locales in sync' printed only with no missing and no lag — brief 'when clean' — cost none.
Task 2: review 1 (a364f67ba4eb20475) — spec ✅, quality Approved (3 Minor, unfixed: stderr stream unspecified, dir-named-.md unrealistic, CLI untested by design)
Task 2: complete (commits a8f6176..83c9228, review clean)
Task 3: BASE 83c9228
Task 3: implementer a86805c20e617b5ab (sonnet) dispatched; props.css at dist/style/props.css in 0.43
Task 3: implementer DONE_WITH_CONCERNS f30d6cf (extra map --sl-color-text-invert -> --text-on-accent; gray roles to check visually)
Task 3: reviewer a6507a79fa4f81e6a (sonnet) dispatched
Controller T1 Step 6 + T3 Steps 5–6: pt-br home + en/data render; bg rgb(250,245,198) creme, text rgb(42,26,18) umbro, sidebar rgb(253,241,207) nata, current item ferro; Outfit loaded; logo /lina-cim/_astro/…svg; no toggle; sidebar 7 groups + 3 links in order; picker /lina-cim/{pt-br,en}/data/. Dark pref emulated: theme=light, bg creme. Emulation reset. Screens: records/03-screens/.
Task 3: review 1 (a6507a79fa4f81e6a) — spec ✅, quality Approved (5 Minor, parked: semantic hues/asides unmapped → plan 06 when content uses Aside/Badge; scrim+shadows; print grays; sync-lina no src guard; logo c2pa metadata upstream)
Task 3: complete (commits 83c9228..f30d6cf, review clean)
Ruling: final whole-branch review on sonnet, not most-capable tier — project CLAUDE.md §7 (opus only after cheaper tier fails) overrides skill default — cost: subtle cross-task issue missed.
Final review (ae260ad788647afa7, sonnet): Ready to merge: Yes; 0 Critical/Important, 5 Minor.
Ruling: controller applied 2 final-review minors inline (fonts.css comment reworded; color-scheme: light in lina-theme.css :root rule), no fix subagent or re-review — two one-line edits, build re-run green — cost: unreviewed 2-line diff.
Ruling: deferred to plan 06: .md vs .mdx counts as missing across locales (note in guidelines before plan 06); relative content links fragile; Expressive Code + Aside/Badge hues unthemed. Deferred: scrim/shadows, print grays, sync-lina src guard, logo c2pa (upstream), Windows run of test glob (plan 09 CI or owner) — cost: rework in later plans.
