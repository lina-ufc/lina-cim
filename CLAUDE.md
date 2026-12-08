# CLAUDE.md

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, name what's confusing; if a sensible default exists, take it and ask in the same response (§ 8).

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

---

# Project rules — lina-cim

These override the generic guidance above when they conflict. Mission: minimum tokens, no loss of quality.

## 5. Communication

- Answer in **caveman ultra**, always, in English, regardless of the language of the prompt.
- Report the result, not the journey. No recap of what was just done, no unrequested "what changed / next steps" sections. During long work, one short line when a new phase starts.
- Normal prose only for: produced documents (specs, plans, docs, papers, commit messages, PR bodies, code comments), security warnings, irreversible-action confirmations.
- Longer explanation only when explicitly requested.

## 6. Laziness (ponytail ultra)

Stop at the first rung that holds: does it need to exist → already in repo → stdlib → native platform feature → installed dependency → one line → minimum code. Deletion beats addition. Never lazy about *understanding* the problem: read the real flow first, then pick the highest rung that works.

## 7. Delegation policy

Details and the dispatch template: [`docs/guidelines/delegation.md`](docs/guidelines/delegation.md). The reflex:

- **The threshold, stated here and restated only by the session hook: delegate when the work needs opening more than three files, or when you do not yet know which files to open.** Below that, or when the work depends on this conversation's context, do it inline — a dispatch re-reads what this session already has.
- **Always pass `model` on the dispatch**, or the subagent silently inherits the session model and bulk work runs on Opus. Bulk work goes to the cheapest tier that can do it: `haiku` for mechanical lookups, `sonnet` as the default for everything else delegated.
- **Escalate only when stuck, one rung at a time.** A cheap subagent that came back wrong or empty earns one `opus` retry, justified in one line. Still stuck after that: stop and offer the owner a `fable` dispatch. **Never dispatch `fable` without the owner's explicit agreement, asked for in that turn.**
- Prefer `cavecrew-investigator` / `cavecrew-builder` / `cavecrew-reviewer`; they still need the `model` argument.
- **Never delegate:** the final verification behind a claim, irreversible operations, or the judgement the owner asked *you* for.
- Every dispatch prompt and every `SendMessage` restates caveman ultra, ponytail ultra, no narration, and the exact return shape — paths and line numbers, never file bodies.
- Independent tasks: spawn in parallel in a single message.

## 8. Heavy vs. simple tasks

A task is **heavy** if any of these hold: it touches 4+ files, introduces a new subsystem or dependency, has ambiguous requirements, or will not finish in one sitting.

- Heavy → run the full procedure defined in [`docs/guidelines/plan-workflow.md`](docs/guidelines/plan-workflow.md): `superpowers:brainstorming` → spec → `superpowers:writing-plans` → `superpowers:executing-plans`, with spec and plan written to files.
- Simple → just do it. No brainstorm, no spec, no plan file, no todo list ceremony.
- When in doubt, ship the simple version and ask in the same response whether the full procedure is wanted.

## 9. Token discipline

- Query the knowledge graph (`/graphify`, `graphify-out/`) before sweeping the file tree.
- Pass paths, never file bodies. Read only the lines needed (`sed -n`, `head`).
- Plan execution logs itself — never restate ledger or `progress.md` content in chat; give a one-line outcome plus the file path.
- Batch messages to long-lived agents.

## 10. Plans, specs, progress

Heavy work is governed by two guideline documents. Read them before writing a spec or a plan:

| Question | Document |
| --- | --- |
| Brainstorm → spec → plan order, file layout, one-plan-at-a-time rule, records, `done/` | [`docs/guidelines/plan-workflow.md`](docs/guidelines/plan-workflow.md) |
| Exact shape of `progress.md` — bar, summary table, per-plan sections, changelog | [`docs/guidelines/plan-progress-format.md`](docs/guidelines/plan-progress-format.md) |

Non-negotiable points:

- Specs in `docs/superpowers/specs/YYYY-MM-DD-<slug>.md`, plans in `docs/superpowers/plans/`.
- A long plan is split into a **plan set**: a dated directory with `README.md`, `progress.md`, and `NN-<slug>.md` members.
- **Only the first plan is written.** Implement it, test it, mark it done in `progress.md`, then write the next one.
- A task is not done until `progress.md` says so. Update it when the verification gate passes, never batched at session end.
- Execution logs go in `<set>/records/`, never in `progress.md` and never restated in chat.

## 11. Two-repo rule

`../carcara` (the Carcará Grasshopper plugin) is attached to sessions here through the gitignored
`.claude/settings.local.json` (`additionalDirectories`).

- This repo owns the site, the CIM notes, the specs and the plan sets.
- `carcara` owns the plugin, the exercises (`../carcara/exercises/`) and the course-DB tooling.
- Any change inside `../carcara` follows [`../carcara/CLAUDE.md`](../carcara/CLAUDE.md) (Windows and macOS both keep working; never `float()` Cx/Cy).
- Commits stay per repo: one change, one repo's history. Never commit carcara files from here.
- Component reference data comes from carcara's generated `components.json` (plan 02), never hand-copied.

## 12. Project specifics

- **Mission:** bilingual site (PT default, EN second) teaching City Information Modeling as a data-centred process, with the Carcará plugin as one platform and its exercises.
- **Stack:** Astro + Starlight (plan 03); Python 3.11 conda env `carcara` for tooling; PostgreSQL 16 + PostGIS database `carcara_curso`.
- **Entry points:** `npm run dev` (plan 03). Exercises live in `../carcara/exercises/` (plan 04).
- **Verification gate:** `npm run build` once plan 03 lands; until then the Markdown link check in plan 01 Task 3.
- **Environment:** VPN for the lab DB host; credentials only in `~/.pgpass` / `~/.pg_service.conf`; Rhino 8 + `rhinocode` for exercise work.
- **Known constraints:** content licensed CC BY 4.0; no credentials or `.gh` files with a live `CString` committed; source-data download stays off the site until the data licence is confirmed.
