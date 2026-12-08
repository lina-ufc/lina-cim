# Ledger — plan 02 component-docs-export


Spec: /Users/eugenio/Developer/lina-cim/docs/superpowers/specs/2026-12-08-cim-site-design.md
Branch: plan/02-component-docs-export from master 5731aa7 (carcara).

## Pre-flight scan
| Rows | Produces / consumes | Finding |
| --- | --- | --- |
| T1 vs T2 | T1 makes build_docs/main, test file, docs/components.json; T2 adds test_all_pt_present to same test file, regenerates json | consistent; T1 drift test stays green after T2 regen |
| T1 self | tests name signatures matching Interfaces; Step 1 creates branch | Step 1 already done by controller |
| T2 self | Step 3 says dispatch sonnet workers; Steps 7–8 owner review flag + merge | conflict with no-subagents implementer rule; 7–8 are controller/owner actions |

- Ruling: T1 Step 1 done by controller (branch exists) — avoids double switch — cost none.
- Ruling: T2 translation done by one sonnet implementer itself, no sub-dispatch — SDD forbids implementer subagents; 285 short strings fit one context — cost: slower task.
- Ruling: T2 Steps 7–8 handled by controller after final review (progress.md owner action; merge needs owner OK) — cost none.
Ruling: .superpowers/ added to carcara .git/info/exclude (not ignored by .gitignore) — keeps SDD scratch out of commits, local only — cost none.
Task 1: BASE 5731aa7; implementer a8abf26074a011032 (sonnet) dispatched
Task 1: implementer DONE 482300c
Task 1: review 1 — spec ✅, quality Needs fixes (1 Important, 3 Minor).
Task 1: Ruling: plan-mandated print text "32 components → docs/components.json" becomes "32 components -> docs/components.json" — non-ASCII crashes cp1252 stdout on Windows (carcara rule 15 outranks plan text) — cost none.
Task 1: minor (deferred): component dir scan takes every is_dir(); stray folder (e.g. __pycache__) crashes — filter on metadata.json.
Task 1: minor (deferred): main --check untested (exit 0 / exit 1).
Task 1: minor (deferred): IMPORT_RE can match text in docstrings/comments; harmless today.
Task 1: fix round 1/5 (1 addressed, 0 open — ASCII summary line; commits 482300c..6260106)
Task 1: complete (commits 5731aa7..6260106, review clean)
Task 2: BASE 6260106; implementer dispatched (sonnet)
Task 2: implementer DONE 00ea0e1; concern: ConnectionString EN says 'plain-text password' (owner note)
Task 2: review 1 — spec ✅, quality Approved (0 Important, 7 Minor wording nits).
Task 2: minor (deferred): PT wording nits — BuildingMeshes "vazados (pátios)" -> "furos" (pátios not in EN); PointInsidePolygon "fronteira" -> "contorno"; chart svgCode "invólucro <svg>" -> "tag <svg> externa"; LinePlot "mesma forma" -> "mesma estrutura"; RunQuery rows phrasing; TextToSVG "Justificação" -> "Alinhamento".
Task 2: complete (commits 6260106..00ea0e1, review clean)
Final: Ruling: final review on sonnet, not most capable model — carcara/lina-cim CLAUDE.md allow opus only after a cheaper tier failed (owner rule outranks skill) — cost: subtler cross-cutting issue missed; reviewable at merge.
Final: review Ready to merge (0 Critical/Important); deferred minors triaged can-wait; ConnectionString 'plain-text' text must be fixed before plan 07 publishes.
