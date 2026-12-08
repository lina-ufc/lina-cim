# Plan 01 — Workspace setup (two repos, one session) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Land the pending plugin work in `carcara`. Create `~/Developer/lina-cim` with the
`my-claude-workspace` layout and `carcara` attached to its sessions. Move the CIM/teaching material
(spec, plans, notes) out of `carcara`; exercises and course-DB tooling stay there. Give `carcara` the same working rules.

**Architecture:** Two local git repos side by side under `~/Developer`.
- `lina-cim` is the primary working repo. It owns the spec, this plan set and the CIM notes.
- `carcara` keeps the plugin, the exercises and the course-DB tooling.
- A gitignored `additionalDirectories` setting lets one session edit both.
- Each repo has its own `CLAUDE.md` and SessionStart hook.

**Tech Stack:** git, Claude Code settings/hooks (JSON), Markdown. No site code yet (plan 03).

**Spec:** `docs/superpowers/specs/2026-12-08-cim-site-design.md` (§8.1, §10). It moves to
`lina-cim/docs/superpowers/specs/` in Task 3.

## Global Constraints

- Sessions in both repos: caveman ultra + ponytail ultra (env `CAVEMAN_DEFAULT_MODE=ultra`,
  `PONYTAIL_DEFAULT_MODE=ultra`, plus the SessionStart hook text).
- English chat; normal prose in documents, commits and code comments.
- Nothing pushed, no GitHub repo created (that is plan 09, owner-approved).
- No credentials in any committed file. `.claude/settings.local.json` stays gitignored.
- `carcara` keeps working on Windows and macOS (`carcara/CLAUDE.md` rule 15).
- Verification gate, carcara: `conda run -n carcara python -m pytest tests/ -q` → `434 passed, 1 skipped`
  (or more passed), and `conda run -n carcara python tools/build_userobjects.py` → `32 built, 0 failed`.
- Commit messages follow `carcara`'s convention (`feat(scope): …`, `docs: …`, `build: …`) and end
  with the Co-Authored-By line.
- Branch in carcara: `plan/01-workspace-setup` from `master` (`51658fa`). lina-cim: `main`.

## Review Focus

1. **A moved file leaves a dead link behind.** Every relative link to a moved file, in both repos,
   must resolve after Task 3. Pinned by the link check in Task 3 Step 4.
2. **A rebuilt `.ghuser` gets committed without a real component change.** Every rebuild rewrites all
   32 (`Guid.NewGuid()`). Task 1 commits them once, deliberately, as the macOS-built set verified in
   Rhino. Pinned by Task 1 Step 2.
3. **A machine path leaks into a committed file** (`/Users/eugenio/...`). Pinned by the grep in
   Task 5 Step 2.
4. **Hook text and CLAUDE.md drift apart.** Each fact is stated once in CLAUDE.md, and the hook only
   restates the overrides. Pinned by Task 4 Step 3.
5. **The `lina-cim` session cannot see `carcara`** because the relative path resolves from
   somewhere else. Pinned by Task 5 Step 3, using a fresh session.

---

### Task 1: Land the pending plugin work in `carcara`

Owner go-ahead to commit is required first (progress.md, owner action 1).

**Files (already changed in the working tree, nothing new to write):**
- Plugin/build: `tools/build_userobjects.py`, `tools/deploy.py` (new), `tools/deploy.ps1` (deleted),
  `vendor/componentizer/{componentize_cpy,componentize_cs,componentize_py_sdk}.py`,
  `vendor/componentizer/icon_patch.py` (new), `.gitattributes` (new), `pyproject.toml`,
  `requirements.txt`, `release/userobjects/*.ghuser` (32).
- Docs: `CLAUDE.md`, `README.md`, `implementation-plans/README.md`, `specs/componentizer.md`,
  `specs/sdk-components.md`, `specs/python-execution.md`, `.claude/settings.json`.
- Course DB + exercises (stay in carcara): `tools/setup_course_db.py`, `specs/course-db-setup.md`,
  `specs/exercises-analysis.md`.
- **Not in this task** (they move in Task 3): `specs/cim-view-synthesis.md`, `docs/superpowers/`.

- [ ] **Step 1:** `git switch -c plan/01-workspace-setup`.
- [ ] **Step 2: Run the gate before committing.** pytest → `434 passed, 1 skipped`. Build →
  `32 built, 0 failed`. Run `git status --short release/userobjects | wc -l` → `32`. Then
  `git checkout release/userobjects` and rebuild once more, so the committed set is the one just
  verified to load in Rhino.
- [ ] **Step 3: Commit 1** (build port + deploy):
  ```bash
  git add .gitattributes tools/build_userobjects.py tools/deploy.py tools/deploy.ps1 \
          vendor/componentizer pyproject.toml requirements.txt release/userobjects
  git commit -m "build: build and deploy on macOS as well as Windows"
  ```
  The body names the coreclr runtime, the Rhino GH_IO path and preloads, `icon_patch` (no
  System.Drawing), `"\n"` not `os.linesep`, `deploy.py` replacing `deploy.ps1`, and the
  `psycopg2-binary` dependency change (CLAUDE.md rule 8 requires the reason).
- [ ] **Step 4: Commit 2** (docs): `git add CLAUDE.md README.md implementation-plans/README.md
  specs/componentizer.md specs/sdk-components.md specs/python-execution.md .claude/settings.json`,
  message `docs: cross-platform dev setup, rhinocode, repo session defaults`.
- [ ] **Step 4b: Commit 3** (course DB): `git add tools/setup_course_db.py specs/course-db-setup.md
  specs/exercises-analysis.md`, message `feat(course-db): loader and guide for the carcara_curso
  exercise database`.
- [ ] **Step 5:** `git status --short` shows only the Task 3 files and `.serena/` as untracked or
  modified.

### Task 2: Create `~/Developer/lina-cim` with the workspace layout

**Files (all new, in `~/Developer/lina-cim/`):**
- `CLAUDE.md`: sections numbered like the workspace template.
  - §1–4 Karpathy discipline, copied verbatim from `my-claude-workspace/CLAUDE.md`.
  - §5 Communication, §6 Laziness, §7 Delegation, §8 Heavy vs simple, §9 Token discipline,
    §10 Plans/specs/progress, all copied from the template.
  - §11 **Two-repo rule:** `../carcara` is attached. Any plugin, exercise or course-DB change
    follows `../carcara/CLAUDE.md`. Commits stay per repo. Component data comes from carcara's
    `components.json`.
  - §12 Project specifics:
    - Mission: bilingual site teaching CIM as a data-centred process, plus the Carcará exercises.
    - Stack: Astro + Starlight (plan 03), Python 3.11 conda env `carcara` for tooling, PostGIS
      `carcara_curso`.
    - Entry points: `npm run dev` (plan 03). The exercises live in `../carcara/exercises/` (plan 04).
    - Verification gate: "`npm run build` once plan 03 lands; until then the link check".
    - Environment: VPN for `10.151.87.202`, `~/.pgpass`, Rhino 8 + `rhinocode`.
    - Constraints: CC BY 4.0, no credentials, PT default + EN.
  - No §13 bootstrap: this repo is configured at creation.
- `docs/guidelines/plan-workflow.md`, `plan-progress-format.md`, `delegation.md`: copied from the
  template. Path examples are adapted to this repo. `python-and-notebooks.md` and `bootstrap.md`
  are not copied (not applicable).
- `.claude/settings.json`: `env` with the two ultra modes, plus the SessionStart hook (matcher
  `startup|resume|clear`). Its text is the template's, minus the uv/notebook/bootstrap sentences,
  plus one sentence: "../carcara is attached: plugin changes follow ../carcara/CLAUDE.md".
- `.claude/settings.local.json`: `{"permissions": {"additionalDirectories": ["../carcara"]}}`.
- `.gitignore`: `.claude/settings.local.json`, `.claude/.headroom*`, `node_modules/`, `dist/`,
  `.astro/`, `graphify-out/`, `.DS_Store`, `__pycache__/`, `.env`, `*.gh`.
- `README.md`: one paragraph on what the repo is, a layout table, and a pointer to `CLAUDE.md`.
- `LICENSE`: CC BY 4.0 legal code (content). Code licence decided in plan 03 (Astro scaffold).

- [ ] **Step 1:** `mkdir ~/Developer/lina-cim && cd ~/Developer/lina-cim && git init -b main`.
- [ ] **Step 2:** Write the files above. Copy verbatim where stated; adapt only the noted sentences.
- [ ] **Step 3: Verify JSON.** `python3 -m json.tool .claude/settings.json >/dev/null && python3 -m json.tool .claude/settings.local.json >/dev/null && echo ok` → `ok`.
- [ ] **Step 4: Verify the hook runs.** Extract the hook command and run it in a shell:
  `python3 -c "import json;print(json.load(open('.claude/settings.json'))['hooks']['SessionStart'][0]['hooks'][0]['command'])" | sh`
  → prints the override text with no shell error.
- [ ] **Step 5:** `git status --short` lists exactly the new files; `git check-ignore .claude/settings.local.json` → the path (ignored).
- [ ] **Step 6: Commit:** `chore: workspace skeleton (CLAUDE.md, guidelines, session hook)`.

### Task 3: Move the CIM spec, plan set and notes from `carcara` to `lina-cim`

**Moves (carcara → lina-cim):**

| From `carcara/` | To `lina-cim/` |
| --- | --- |
| `docs/superpowers/specs/2026-12-08-cim-site-design.md` | `docs/superpowers/specs/2026-12-08-cim-site-design.md` |
| `docs/superpowers/plans/2026-12-08-cim-site/` (whole set) | `docs/superpowers/plans/2026-12-08-cim-site/` |
| `specs/cim-view-synthesis.md` | `docs/notes/cim-view-synthesis.md` |

- [ ] **Step 1:** Copy each file to its target (`mkdir -p` the parents), then delete it from
  `carcara`. `carcara/docs/superpowers/` is removed if it ends up empty.
- [ ] **Step 2: Fix links in moved files.** Spec background list: `specs/cim-view-synthesis.md` →
  `docs/notes/cim-view-synthesis.md`. The carcara-side files (`exercises-analysis.md`,
  `course-db-setup.md`, `setup_course_db.py`, `python-execution.md`) are referenced as
  `../carcara/...` from lina-cim (relative to the repo root, with `../` adjusted per file depth). Plan README: the "lives in carcara until
  Task 3" sentence is deleted.
- [ ] **Step 3: Fix links into moved files from `carcara`.**
  - `specs/course-db-setup.md`, `specs/exercises-analysis.md` and `CLAUDE.md` must not link to the
    moved files by local path. Point them to `../lina-cim/...` instead, or drop the link.
  - `grep -rn "cim-view-synthesis\|cim-site" --include='*.md' --include='*.py' .` in `carcara`
    (excluding `.git`) → only `../lina-cim/` links.
- [ ] **Step 4: Link check (both repos; links into the sibling repo resolve because both sit in `~/Developer`).** Run this one-off check (not committed) from each repo root:
  ```bash
  python3 - <<'EOF'
  import re, pathlib, sys
  bad = 0
  for md in pathlib.Path('.').rglob('*.md'):
      if any(p in md.parts for p in ('.git', 'node_modules', 'legacy-0.4.0-beta.2')): continue
      for target in re.findall(r'\]\(([^)#\s]+)', md.read_text(encoding='utf-8')):
          if target.startswith(('http', 'mailto:')): continue
          if not (md.parent / target).exists(): bad += 1; print(f'{md}: {target}')
  sys.exit(1 if bad else 0)
  EOF
  ```
  Expected: exit 0 in `lina-cim`. In `carcara`, the only allowed failures are links that were
  already broken at base `51658fa`. Record them in the ledger; do not fix them here.
- [ ] **Step 6: Commit in each repo.**
  - lina-cim: `docs: import CIM site spec, plan set and notes from carcara`.
  - carcara: `docs: move CIM site spec and notes to lina-cim`.

### Task 4: Working rules in `carcara`

**Files:**
- Modify: `carcara/CLAUDE.md` top block. Replace the "Session defaults" blockquote with a
  `## Working rules` section. Each point is one line plus a link, with no fact duplicated from the
  spec below it:
  - caveman/ponytail ultra;
  - delegation (link `docs/guidelines/delegation.md`);
  - heavy vs simple;
  - plans and specs live in `docs/superpowers/{specs,plans}/` (link `docs/guidelines/plan-workflow.md`);
  - **the site and CIM notes live in `../lina-cim`; exercises and course DB stay here**.
- Create: `carcara/docs/guidelines/{plan-workflow,plan-progress-format,delegation}.md`, the same
  copies as in lina-cim.
- Modify: `carcara/.claude/settings.json`. Keep `env` and add the same SessionStart hook as
  lina-cim, with the carcara-specific sentence "Site + CIM notes: ../lina-cim; exercises stay here".
- Move: `carcara/implementation-plans/` → `carcara/docs/superpowers/plans/done/2026-rebuild/`
  (`git mv`), with `.gitkeep` in `docs/superpowers/specs/`.
- Modify: every inbound link to `implementation-plans/` (`CLAUDE.md` repo tree and text, `README.md`
  if any, `specs/*.md`).

- [ ] **Step 1:** `git mv implementation-plans docs/superpowers/plans/done/2026-rebuild`.
- [ ] **Step 2:** Edit `CLAUDE.md` (Working rules + repo tree: `docs/superpowers/` and
  `docs/guidelines/` replace `implementation-plans/`), the guidelines copies, and `settings.json`.
- [ ] **Step 3: No drift.** `grep -c "ultra" .claude/settings.json` ≥ 2. Every rule the hook text
  states appears in `CLAUDE.md` Working rules. Check by reading both side by side, and note it in
  the ledger.
- [ ] **Step 4:** `grep -rn "implementation-plans/" --include='*.md' . | grep -v "plans/done/"` → no
  hits. The Task 3 link check passes again (same allowed list).
- [ ] **Step 5: Gate:** pytest and build, as in Global Constraints. Then
  `git checkout release/userobjects`, so the rebuild is not committed.
- [ ] **Step 6: Commit:** `docs: adopt plan workflow and session hook; archive implementation-plans`.

### Task 5: Verify the pair works from a fresh session

- [ ] **Step 1:** Update `lina-cim/docs/superpowers/plans/2026-12-08-cim-site/progress.md`: tick
  Tasks 1–4 with SHAs and update the row and changelog. The branch line now names both repos.
- [ ] **Step 2: No machine paths committed.** In both repos,
  `git grep -n "/Users/" -- ':!*.ghuser' | grep -v settings.local` → no hits. Exception: the
  `carcara/specs/python-execution.md` example paths under `/Applications/Rhino 8.app` are allowed,
  because they are install paths, not user paths.
- [ ] **Step 3: Fresh-session check (owner-visible).** Open a new Claude Code session in
  `~/Developer/lina-cim`.
  - The SessionStart override text appears.
  - Reading `../carcara/CLAUDE.md` works without a permission prompt for the directory.
  - `cd ../carcara && conda run -n carcara python -m pytest tests/ -q` runs from there.

  Record the result in `records/01-workspace-setup-ledger.md`.
- [ ] **Step 4:** Merge `plan/01-workspace-setup` into `master` in carcara only with the owner's OK.
  The plan is done when progress.md says so.
