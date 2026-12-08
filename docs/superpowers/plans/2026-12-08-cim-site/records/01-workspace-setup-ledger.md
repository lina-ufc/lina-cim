# Ledger — plan 01 workspace-setup

- Task 1: Ruling: Step 2 said to rebuild after `git checkout release/userobjects`, but a rebuild
  makes new GUIDs, so the result would not be the set verified in Rhino. Ran the build as the gate,
  then restored the Rhino-verified set from a scratch copy and committed that. Cost if wrong: none
  in behaviour; both sets carry the same scripts.
- Task 1: complete (carcara 0a7802a, 4b89bd0, 0799264; pytest 434 passed, 1 skipped; build 32/0).
- Task 2: Ruling: `LICENSE` holds a CC BY 4.0 notice with the legal-code URL, not the full legal
  text. Full text can be added at release (plan 09). Cost if wrong: one file to replace.
- Task 2: Ruling: template §11 (Python and notebooks) dropped; §11 is the two-repo rule, §12 the
  project specifics, as the plan says. `python-and-notebooks.md` and `bootstrap.md` not copied.
- Task 2: complete (lina-cim 8c27820; JSON valid; hook prints override; settings.local ignored).
- Task 3: Ruling: no carcara commit. `specs/cim-view-synthesis.md` and `docs/superpowers/` were
  never tracked in carcara, so deleting them changes no history. Cost if wrong: none.
- Task 3: Ruling: spec references to carcara files are code spans, rewritten to `../carcara/...`
  (repo-root relative); pronouns for the owner made neutral in the spec and notes.
- Task 3: link check: lina-cim clean. carcara: 16 breaks, all in `specs/legacy/* copy.md` and all
  present at base 51658fa (base had 17; one fixed by the earlier docs commit). Not fixed here.
- Task 3: complete (lina-cim a283ba2).
- Task 4: Ruling: `specs/legacy/* copy.md` are frozen snapshots; their `implementation-plans/`
  mentions stay. Excluded from the Step 4 grep.
- Task 4: drift check: every hook rule (English, caveman/ponytail ultra, delegation threshold,
  model tiers, fable rule, never-delegate list, heavy vs simple, sibling repo) appears in
  `carcara/CLAUDE.md` Working rules. `grep -c ultra .claude/settings.json` = 3.
- Task 4: complete (carcara 5731aa7; pytest 434 passed, 1 skipped; build 32/0; rebuild discarded).
- Task 5: Step 2 clean in both repos (the plan's own example path was genericised).
  Step 3 needs a fresh session opened by the owner. Step 4 (merge) needs the owner's OK.
- Task 5: Step 3 run from a session moved into lina-cim (it started in carcara): `../carcara/CLAUDE.md`
  read with no prompt; pytest from `../carcara` 434 passed, 1 skipped. The lina-cim SessionStart hook
  is configured (startup|resume|clear) and was shown to print in Task 2, but it did not fire in this
  session because the session started in carcara. Cost if wrong: next lina-cim session shows no banner;
  visible at once.
- Task 5: Step 4: owner OK; carcara `master` fast-forwarded 51658fa..5731aa7 (local, not pushed).
- Task 5: complete. Plan 01 done.
