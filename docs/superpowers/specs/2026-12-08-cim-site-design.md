# CIM site + Carcará exercises — design

Date: 2026-12-08 · Owner: Eugênio Moreira (LInA, IAUD/UFC) · Status: draft, awaiting owner approval

Background material, in this repo and in `../carcara`:
- `docs/notes/cim-view-synthesis.md`: the owner's view of CIM, synthesised from six of their papers (2017–2025).
- `../carcara/specs/exercises-analysis.md`: analysis of the six legacy exercises and the rebuild plan.
- `../carcara/specs/course-db-setup.md` + `../carcara/tools/setup_course_db.py`: the course database, already built and running.
- `../carcara/specs/python-execution.md`: dev setup on Windows + macOS, including driving Rhino with `rhinocode`.

## 1. Intent

A bilingual (PT/EN) public website that teaches **City Information Modeling (CIM) as an approach**:
a process organised around data, meaning how urban data is structured in a relational database
and how different platforms access it, analyse it and write back to it. This mirrors how BIM
presents itself as a process rather than a product.

Within that approach, Carcará (the Grasshopper ↔ PostGIS plugin) is one of the means of access.
The site explains the approach, the data organisation, each platform's role and the case studies,
then leads into hands-on exercises.

Why: the owner teaches this at UFC and publishes on it (SIGraDi 2022 award). Today the material is
scattered across papers, a legacy Notion wiki, Drive folders and six legacy `.gh` files built on an
outdated plugin. The site gives students one place to learn and set up. It gives international
researchers the argument, the framework and reproducible tooling.

## 2. Audiences

- **UFC students (PT first):** concepts, then a working setup, then exercises.
- **International researchers (EN first):** the argument, the framework, the evidence, then the tools.
- **Lab members:** remote database access through LInA credentials.

## 3. Goals

1. Explain CIM as a data-centred process. The central argument (owner and Andrade, 2018) is that
   a building is not a small city: the difference is the scale of complexity, so CIM needs its own
   open ontology and cannot be BIM extended.
2. Explain relational data (database → schema → table → column → row, primary key) and how it
   maps onto Grasshopper's lists and data trees. Each Carcará query takes one column at a time, and
   the rows stay aligned through the primary key. This is taught with **interactive diagrams**.
3. Show how each platform accesses the shared database: QGIS, Grasshopper + Rhino + Carcará, and the
   proposed nodes (statistics, notebooks, web apps), clearly marked as proposed.
4. Tell the case studies: Fortaleza first model (2017), informal settlements (2020), reachability
   indicator (2022), zoning scenarios (2025, in progress). Examples will be updated as the site
   grows.
5. Provide a complete Carcará reference: what it does, all 32 components with their inputs and
   outputs, and install on Windows + macOS. **Generated** from the plugin's own `metadata.json`, so
   it never disagrees with the plugin.
6. Provide database setup for two paths that end in the identical database: **(A) remote LInA
   credentials** and **(B) local build from files**. Hosted options (Supabase, etc.) are a later
   section, and the loader already accepts any connection.
7. Host the rebuilt exercises. Each exercise page guides the work step by step. Each `.gh` carries
   short panels that link back to its page.
8. Leave room to grow toward interactive examples that are **reproducible on the Grasshopper canvas**.

## 4. Non-goals (now)

- Running real Grasshopper definitions server-side (Rhino.Compute, ShapeDiver). Possible later
  (§8), not planned.
- A public or demo database reachable from the internet.
- New tools beyond what the papers describe. No toolchain additions are invented.
- A translation workflow or CMS. Content lives as files in git.
- Rewriting the owner's papers. The site paraphrases and cites them.

## 5. Anti-goals (failure even if it "works")

- Presenting CIM as a product or software, or presenting Carcará as CIM.
- PT and EN versions drifting apart silently.
- A component reference that disagrees with the shipped plugin.
- Exercises that only work on one OS, or only with the remote database.
- Credentials in the repo, in pages or in distributed `.gh` files.
- A look that breaks the LInA visual identity.

## 6. Constraints

- **Visual identity:** LInA design system (`lina-ufc/lina-design-system`): tokens
  (`tokens/*.css`, `lina.tokens.json`), fonts, colours, its agent skill, and the diagram language of
  `assets/lina-draw.js`. The site consumes these. It does not restyle them.
- **Hosting:** GitHub Pages under `lina-ufc`, which is the lab's existing practice. Static output only.
- **Plugin:** Carcará current (Rhino 8, CPython 3). Must keep working on Windows **and** macOS
  (`CLAUDE.md` rule 15).
- **Database:** `carcara_curso` on 10.151.87.202 (primary; streaming replica on .205), reachable over
  VPN or the UFC network. Roles `_gestor_carcara` / `_leitor_carcara`; schemas `fortaleza`
  (read-only base data) and `sandbox` (writable). Built by `../carcara/tools/setup_course_db.py`.
- **Repo conventions:** caveman ultra + ponytail ultra sessions; the `my-claude-workspace` plan
  workflow (§10).
- **Copyright:** papers are summarised and cited, never reproduced. Figures are redrawn.

## 7. Approaches considered

| | Approach | Trade-off | Verdict |
|---|---|---|---|
| A | Python static generator (the `lina-design-system` `sistema.py` pattern) + vanilla JS diagrams | No new ecosystem, LInA look for free. But i18n, navigation and search are hand-built, and complex interactive state gets messy | rejected: limits the interactive ceiling |
| **B** | **Astro + Starlight**, MDX pages with interactive islands, LInA tokens as theme | Built-in i18n, search and navigation. Components embed in prose. Room for `three.js`, `rhino3dm.js` (Rhino geometry in the browser) and Pyodide (run `crc_modules` in the browser). Cost: Node/npm in the site repo; Starlight theme overridden with LInA tokens | **chosen by owner** (best room for later sophistication) |
| C | MkDocs Material | Python, mature i18n and search. But a docs look that fights LInA, and awkward interactive embedding | rejected |

## 8. Decided design

### 8.1 Repos (revised 2026-12-08, owner approved)

Two repos, one working session:

- **`lina-ufc/lina-cim`** (local `~/Developer/lina-cim`): the site about the CIM approach, the CIM
  notes (`docs/notes/cim-view-synthesis.md`), this spec and its plan set. Astro + Starlight,
  deployed to GitHub Pages by GitHub Actions. It is the **primary working repo**.
- **`carcara`**: the plugin **and everything that uses it hands-on**:
  - the exercises (sources, block library, generator, generated `.gh`), in `carcara/exercises/`;
  - the course database tooling (`../carcara/tools/setup_course_db.py`, `../carcara/specs/course-db-setup.md`);
  - the exercise analysis (`../carcara/specs/exercises-analysis.md`);
  - `tools/export_component_docs.py` → `components.json` (all 32 components, PT/EN descriptions,
    inputs/outputs, subcategory, icon) from `build/components/*/metadata.json` + `icon.png`.
- **The site points to carcara:** exercise pages and the Carcará reference link to, or build from,
  carcara's files (generated `.gh` downloads, `components.json`). Transport (release assets, raw
  links, or a build-time checkout) is the builder's call.
- **One session edits both.** `lina-cim/.claude/settings.local.json` (gitignored, machine-specific)
  sets `permissions.additionalDirectories: ["../carcara"]`. Each repo keeps its own `CLAUDE.md`, and
  `lina-cim/CLAUDE.md` points to `carcara/CLAUDE.md` for any plugin or exercise change. Commits
  stay per repo.

### 8.2 Information architecture (both languages, same tree)

```
/                      Start: what CIM is (approach) · two "start here" cards (student / researcher)
/approach/             1 Why cities need information models (planning as feedback loop)
                       2 Building ≠ city (complexity, open ontology)
                       3 CIM as a process organised around data (definition, requirements, lineage)
/data/                 4 Relational data (DB → schema → table → column → row → PK)   [interactive]
                       5 From tables to Grasshopper lists and trees                    [interactive]
                       6 Coordinates: projected CRS, false origin (Cx/Cy)              [interactive]
/platforms/            7 The hub map: DB at the centre, platforms around it            [interactive]
                       8 QGIS · 9 Grasshopper + Rhino + Carcará · 10 proposed nodes (stats, notebooks, web)
/cases/                Fortaleza 2017 · informal settlements 2020 · reachability 2022 · zoning 2025
/carcara/              overview · install (Win/mac) · components (generated, 32 pages) · changelog
/setup/                database: A remote credentials · B local build · (later) C hosted
/exercises/            index + one page per exercise
/glossary/ /references/ /credits/
```

- The hub map (§7 of the site) is the recurring visual identity. Each node links to its page.
- Navigation: a persistent "Approach → Data → Platforms → Cases → Do it" path.

### 8.3 Bilingual

- Starlight i18n: `pt-br` is the default locale, `en` is the second. Every page exists in both, as
  sibling files (`src/content/docs/pt-br/...`, `src/content/docs/en/...`).
- A CI check fails the build when a page exists in only one locale, or when the EN page is older than
  the PT one by more than N days (warning). This keeps drift from happening silently.
- The glossary (PT↔EN term pairs from `docs/notes/cim-view-synthesis.md` §5) is the single source for
  terminology.
- Generated content (component reference, exercise metadata) carries both languages in its data
  file.

### 8.4 Interactive diagrams

Built as Astro islands (framework: builder's call; Svelte or vanilla web components preferred for
weight), styled only through LInA tokens. Each diagram has **sample data embedded** (a small
excerpt of the real `bairros`/`edificacoes` tables), so it works offline with no database.
First set:

1. **Table explorer:** a real table (gid, bairro, regional, geom). Click a column and it lifts out
   as a Grasshopper list. Click the PK and see why separate column queries stay aligned.
2. **Schema → table → column picker:** mirrors the ex01 picker and the Carcará query components.
3. **Rows to data tree:** how the current plugin returns one branch per row `{0;n}`, and flattening.
4. **False-origin slider:** the 9 500 000 m problem; drag Cx/Cy and watch precision and placement.
5. **Hub map:** platforms around the DB. Hover a node to see read/write flows. Proposed nodes are
   drawn differently.

**Growth path (not in first release, but the structure must not block it):**
- **Pyodide** runs `crc_modules` pure-Python functions (WKT conversion, SQL composer, correction,
  chart SVG) in the browser, so a diagram computes exactly what the component computes.
- **`rhino3dm.js` + `three.js`** show Rhino geometry in the page, and download the matching `.3dm`
  / `.gh`.
- Rhino.Compute / ShapeDiver for live Grasshopper definitions.

### 8.5 Carcará reference

- One page per component, generated from `components.json`: name, nickname, subcategory, icon,
  description, inputs (name, type hint, access, description), outputs, which exercises use it, and
  the core module.
- Install pages: Windows + macOS, using the GitHub installer and `deploy.py` for devs.
- Component descriptions in `metadata.json` are EN today. PT descriptions are added to the bundles
  as a new optional field (e.g. `description_pt`, param `description_pt`). The componentizer
  ignores unknown fields, so builds are unaffected. Field name: builder's call.

### 8.6 Exercises

- Source of truth is **code, not hand-edited canvases**. Each exercise is defined as an ordered list
  of reusable **blocks** (header + legend, connection, correction, structure picker, table read,
  GH filters, spatial read, volumes, gradient, distance, create table, write-back, charts, SVG
  export). A generator in `carcara/exercises/`, run through `rhinocode` inside Rhino, builds the `.gh` files. This removes the
  copy-paste drift found in ex02–ex04.
- Outputs per exercise: `exNN-<slug>-inicio.gh` (starter: red unwired sockets + DESAFIO panel) and
  `exNN-<slug>-solucao.gh` (solved), in **PT and EN**, so 4 files per exercise.
- Colour legend: the owner's existing palette, formalised (`../carcara/specs/exercises-analysis.md` §4a), with
  one added red for "student task". The same legend appears on the site.
- Each step on the canvas follows the annotation template: a title scribble `NN · verbo + objeto`,
  a short note panel, a `report` panel on each Carcará component, and a link back to the exact site
  section.
- Native wiring replaces Telepathy, so Carcará is the only plugin dependency.
- The DB-structure picker is taught once (ex01). Later exercises use schema/table/column panels.
- Curriculum: ex00–ex05 rebuilt (attractors = bus stops), then ex06–ex11 to cover all 32 components
  (`../carcara/specs/exercises-analysis.md` §4d). The cases (§8.2) suggest later exercises (Spacematrix,
  reachability).
- Each exercise page: goal, prerequisites, data used, step-by-step with diagrams, expected result,
  downloads (4 `.gh`), common errors.
- Exercises run against `carcara_curso`, remote or local, with no change except the connection.

### 8.7 Database setup on the site

- A: remote (`../carcara/specs/course-db-setup.md` §A): VPN/UFC network, request a login, connect.
- B: local (`../carcara/specs/course-db-setup.md` §B): install PostgreSQL + PostGIS (Postgres.app /
  EDB + PostGIS bundle), `createdb`, run `setup_course_db.py` with the base files.
- Base data download: `arquivos_base/` published as a release asset (~640 MB, with a "light" variant
  without `edificacoes`). Data license and attribution to confirm (§11).
- C: hosted (Supabase etc.): later.

## 8.8 Calls made after the builder check (owner may override)

- **Generator feasibility first.** The first exercise plan is a one-exercise spike (ex01): build its
  `.gh` through `rhinocode` (Carcará user objects, wires, panels, scribbles, coloured groups,
  unwired red sockets). Fallback if a piece can't be generated: hand-built template canvas plus
  generated content, with the gap recorded in the plan.
  Verification gate per exercise: generated files open via `rhinocode`, recompute with no error
  `report` against `carcara_curso`, on macOS; Windows checked before each release.
- **First release (MVP):** site skeleton + i18n + LInA theme; /approach and /data with diagrams 1–5;
  /carcara reference (generated) + install; /setup A and B; ex00–ex05 rebuilt.
  Later: /cases pages, /platforms detail pages, ex06–ex11, Pyodide/rhino3dm growth.
- **Shared `sandbox` writes:** every write block prefixes table names with the login
  (`current_user`) automatically, e.g. `sandbox.joao_silva_volumes`. Students don't collide, and
  no per-student schema admin is needed.
- **Sample data in diagrams:** synthetic data shaped like the real tables until the data licence is
  confirmed (§11). Swapping it for real excerpts later is a data-file change.
- **Workspace setup (§8.1 + §10)** is plan 01, executed first.
- **Site base URL** is one config value. The exercise generator reads it, so a domain change means
  regenerating the `.gh` files, which is a single command.
- **Install pages** must verify the GitHub installer on macOS (only Windows is tested so far). The
  carcara repo is public.

## 9. Left to the builder

Island framework; Starlight theme override details; how `components.json` reaches the site; the
exact CI drift check; the exercise generator's internal API; the block library's file layout; image
and diagram tooling; the search configuration.

## 10. Workflow adopted in both repos (from `my-claude-workspace`)

`lina-cim` gets the full workspace layout and owns this spec and plan set (moved there from
`carcara`). `carcara` gets the same session hook, working rules and plan layout for plugin and
exercise work.

Replicate, adapted:
- Specs at `docs/superpowers/specs/YYYY-MM-DD-<slug>.md`. Plan set at
  `docs/superpowers/plans/YYYY-MM-DD-<slug>/` with `README.md`, `progress.md`, `NN-<slug>.md`,
  `records/`; finished sets move to `done/`.
- One plan at a time: plan N+1 is written only after N is executed.
- `progress.md` format: 10-cell floor-rounded bars, a summary table, `[x]` + SHA + review per task,
  and a changelog with absolute dates.
- Heavy-vs-simple triage. Delegation policy: always set `model`; never delegate final verification.
- A `SessionStart` hook restates the overrides. `CLAUDE.md` gets numbered sections with a
  §"Project specifics" block (mission, stack, entry points, **verification gate**: `pytest` +
  `build_userobjects.py`). Each fact is stated once.
- The legacy `implementation-plans/` moves to `docs/superpowers/plans/done/`, with inbound links
  fixed.
- `.claude/settings.json` already sets caveman/ponytail ultra via env.

- **Content authorship (owner decided 2026-12-08):** Claude drafts every page in PT and EN from
  the papers and `docs/notes/cim-view-synthesis.md`; the owner reviews. Drafts that rest on unapproved
  wording (CIM definition) are marked `rascunho — revisar` in the page and do not block
  writing.
- **Repo default until the owner says otherwise:** the site starts in a local sibling folder
  `~/Developer/lina-cim` (git, no remote). Creating `lina-ufc/lina-cim` on GitHub and turning on Pages is an
  owner-approved step at release time. The base URL defaults to the GitHub Pages address.
- **Licence (owner decided 2026-12-08): free use with attribution, i.e. CC BY 4.0** for site text, diagrams,
  exercises and the packaged course data. Third-party base data keeps its source credit (Prefeitura
  de Fortaleza; ETUFOR 2015 bus stops). If a source's own terms are stricter, the source's terms
  apply to that layer, so check them before publishing the download. Real excerpts may replace the
  synthetic diagram data once the source terms are checked.
- **"Sousa 2018" = the owner's master's thesis** (C. E. M. de Sousa). Cite it under that name, noted as
  the author's own work.

## 11. Open with the owner (answers pending; builder must not guess)

- Custom domain or GitHub Pages default (default assumed).
- Source terms of the Prefeitura/ETUFOR layers (owner to confirm they allow CC BY redistribution).
- Approval of the synthesised CIM wording (`docs/notes/cim-view-synthesis.md` §1.1, reframed as a process). Non-blocking: drafted, flagged for review.
