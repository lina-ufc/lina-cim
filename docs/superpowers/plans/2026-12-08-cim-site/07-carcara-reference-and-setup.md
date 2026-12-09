# Plan 07 — Carcará reference, brand and setup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fill the Carcará part of the site before the exercises: the plugin's own brand (carcará
head, colour + monochrome) and vector component icons, a front page, install page, a component
index laid out like the Grasshopper tab, 32 generated component pages, and database setup A + B.

**Architecture:** carcara owns brand and plugin facts. Each component bundle gains `icon.svg`
(extracted from the owner's `.ai`), the exporter writes it into `components.json` as `iconSvg`, and
the logos live in `carcara/docs/assets/`. lina-cim copies those files in with the existing
`scripts/sync-carcara.mjs` and commits the copies (the Pages build has no carcara checkout).
Component pages are an Astro route rendered with Starlight's `StarlightPage`, one per component per
locale, generated from the copied `components.json`. Icons render as `<img>` with an SVG data URI,
so SVG ids from different icons never collide; the monochrome head is an inline SVG component so it
takes `currentColor`.

**Tech Stack:** carcara: Python 3.11 (conda env `carcara`), pytest, `pdftocairo` (poppler) for the
one-off export. lina-cim: Astro 7.4 + Starlight 0.43.2, Astro SVG component imports, `node:test`,
`sharp` (already installed) for the one-off icon match. No new dependency in either repo.

**Spec:** `docs/superpowers/specs/2026-12-09-carcara-section-design.md` (all; §6 design, §7
decisions). Parents: `2026-12-08-cim-site-design.md` §3 goals 5–6, §8.2;
`2026-12-08-site-layout-design.md` (icon rule, `/tools/` level). Sources: `../carcara/README.md`
§ Install, `../carcara/specs/course-db-setup.md` §A–§B.

## Global Constraints

- Two repos, commits per repo, ending with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
  Nothing pushed (pushing is the owner's step).
  - carcara: branch `plan/07-carcara-brand` from `master`; Tasks 1–2; follow `../carcara/CLAUDE.md`
    (Windows + macOS keep working; commit types `feat(components)`, `feat(tools)`, `docs`, …).
    Merged into `master` locally after Task 2's review, before Task 3 syncs.
  - lina-cim: branch `plan/07-carcara-section` from `main`; Tasks 3–5.
- The site never edits carcara files; it copies them with `scripts/sync-carcara.mjs`.
- No `componentVersion`/`date` bump: `icon.svg` does not change the built `.ghuser` (the
  componentizer reads only `metadata.json`, `code.py`, `icon.png`).
- Brand file names are ASCII: `logo_carcara.svg`, `logo_carcara_mono.svg`.
- Icons on the site: Phosphor only, **except Carcará's own logo and component icons** (Task 4 writes
  this exception into the layout spec).
- No server address (`10.151.87.x`), no `CREATE ROLE` SQL, no credentials, no live `CString` on any
  page. Placeholders only (`<host>`, `<sua-senha>`).
- No data download link: source data stays off the site until the data licence is confirmed
  (`CLAUDE.md` §12). Page B says the base files come from LInA.
- Installer link: `https://github.com/lina-ufc/carcara/raw/master/build/installer/carcara_setup_rev00.gh`.
- Drafted prose carries the `rascunho — revisar` flag used in plan 10 (PT) / `draft — to review` (EN).
- Every page exists in `pt-br` and `en`; `npm run build` runs the locale check.
- Palette and components from plan 10; no new colours. `--cim-*` tokens only.
- Gates: carcara `conda run -n carcara pytest tests/ -v`; lina-cim `npm test && npm run build`.
- Ledger: `.superpowers/sdd/07-carcara/progress.md`; records in the plan set's `records/`.

## Review Focus

1. A component whose description, input or output lacks a PT text, or has an empty list of inputs:
   its page still builds and shows an empty-state line, not a blank table (Task 3 test
   `componentView handles no inputs`).
2. A component added to carcara after this plan without `icon.svg`: the exporter fails loudly, not
   silently ships a page without an icon (Task 1 test `test_missing_icon_svg_raises`).
3. Two icons on one page with clashing SVG ids (`clip-0`): both render correctly (Task 3 test
   `iconDataUri round-trips`, plus the index page browser check).
4. Locale switch on a generated component page lands on the same component in the other locale,
   not the 404 or the home (Task 3 browser check).
5. The mono head on the home tile is legible on the tile's background in both hover and rest states
   and under `prefers-reduced-motion` (Task 4 browser check).

---

### Task 1: Component icon vectors (carcara)

**Files:**
- Create: `../carcara/build/components/CRC_<Name>/icon.svg` × 32
- Modify: `../carcara/tools/export_component_docs.py` (`_component`)
- Modify: `../carcara/tests/test_export_component_docs.py`
- Modify: `../carcara/docs/components.json` (regenerated)
- Create: `docs/superpowers/plans/2026-12-08-cim-site/records/07-icon-extraction.md` (lina-cim; commands,
  match table, owner confirmations)

**Interfaces:**
- Produces: every component in `components.json` has `iconSvg: string` (the raw SVG text, no XML
  prolog), next to the existing `icon` (PNG data URI).

- [ ] **Step 1: Export the 44 artboards**

Copy `…/CARCARA/ARQUIVOS DE SISTEMA/ícones e identidade visual/ícones_clusters.ai` (Drive path in
`~/.claude/…/memory/owner-assets-locations.md`; read only that file, never `find` the Drive) to the
scratchpad. Run `pdftocairo -svg -f N -l N clusters.ai art-NN.svg` for N = 1…44.
Expected: 44 SVGs, each 2–8 KB, `viewBox` ≈ `0 0 86.25 86.5`.

- [ ] **Step 2: Match artboards to components**

A throwaway Node script in the scratchpad (not committed in either repo), using `sharp` from
lina-cim's `node_modules`: rasterise each `art-NN.svg` and each bundle `icon.png` to 24×24
greyscale on white, and score every pair by mean absolute pixel difference. Assign greedily by best
score. Write the table (component, artboard, score, runner-up score) to the record file, plus a
contact sheet PNG of each pair side by side.
Expected: 32 assignments; flag any with score above the threshold you pick, or runner-up within 10%
of the best.

- [ ] **Step 3: Owner checkpoint (blocking for this task)**

Show the owner the contact sheet and the flagged rows. Record their confirmations or corrections in
the record file. Do not continue until every component has a confirmed artboard.

- [ ] **Step 4: Write the 32 `icon.svg` files**

Each is the matched `pdftocairo` output with the `<?xml …?>` line removed; shapes untouched; LF line
endings.

- [ ] **Step 5: Write the failing tests**

In `test_export_component_docs.py`: `make_bundle` gains `svg=True`, writing
`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"/>` to `icon.svg`.

```python
def test_icon_svg_exported(tmp_path, pyproject):
    make_bundle(tmp_path / "components", "CRC_A")
    c = build(tmp_path, pyproject)["components"][0]
    assert c["iconSvg"].startswith("<svg")

def test_missing_icon_svg_raises(tmp_path, pyproject):
    make_bundle(tmp_path / "components", "CRC_A", svg=False)
    with pytest.raises(FileNotFoundError, match="CRC_A: missing icon.svg"):
        build(tmp_path, pyproject)

def test_real_bundles_have_svg_icons():
    data = ecd.build_docs(ROOT / "build" / "components", ROOT / "pyproject.toml")
    assert all(c["iconSvg"].lstrip().startswith("<svg") for c in data["components"])
```

- [ ] **Step 6: Run to verify they fail**

Run: `conda run -n carcara pytest tests/test_export_component_docs.py -v`
Expected: the three new tests FAIL (`KeyError: 'iconSvg'` / no raise).

- [ ] **Step 7: Implement in `_component(d)`**

Read `d / "icon.svg"` (UTF-8), raise `FileNotFoundError(f"{d.name}: missing icon.svg")` if absent,
emit `"iconSvg": text.strip()` right after `"icon"`.

- [ ] **Step 8: Regenerate and run the suite**

Run: `conda run -n carcara python tools/export_component_docs.py` then
`conda run -n carcara pytest tests/ -v`
Expected: all pass, including `test_components_json_in_sync`.

- [ ] **Step 9: Commit (carcara)**

```bash
git add build/components/*/icon.svg tools/export_component_docs.py tests/test_export_component_docs.py docs/components.json
git commit -m "feat(components): vector icon.svg per bundle, exported as iconSvg"
```

### Task 2: Carcará logo assets + README link (carcara)

**Files:**
- Create: `../carcara/docs/assets/logo_carcara.svg`
- Create: `../carcara/docs/assets/logo_carcara_mono.svg`
- Create: `../carcara/tests/test_brand_assets.py`
- Modify: `../carcara/README.md` (installer URL)

**Interfaces:**
- Produces: two SVG files at the paths above. `logo_carcara_mono.svg` has a `viewBox`, no
  `width`/`height`, and every `fill`/`stroke` is `currentColor` or `none`.

- [ ] **Step 1: Write the failing test** `tests/test_brand_assets.py`

```python
ASSETS = ROOT / "docs" / "assets"
COLOUR = re.compile(r'(?:fill|stroke)\s*[:=]\s*"?\s*(#[0-9a-fA-F]{3,8}|rgb\()')

def test_logos_exist():
    for n in ("logo_carcara.svg", "logo_carcara_mono.svg"):
        assert (ASSETS / n).read_text(encoding="utf-8").lstrip().startswith(("<svg", "<?xml"))

def test_mono_logo_has_no_fixed_colour():
    t = (ASSETS / "logo_carcara_mono.svg").read_text(encoding="utf-8")
    assert "viewBox" in t and not COLOUR.search(t)
    assert "currentColor" in t
```

- [ ] **Step 2: Run to verify it fails**

Run: `conda run -n carcara pytest tests/test_brand_assets.py -v` — Expected: FAIL (files missing).

- [ ] **Step 3: Colour logo**

Copy Drive `logo_carcará.svg` to `docs/assets/logo_carcara.svg`. Strip Illustrator metadata and
unused `<defs>` only if shapes stay identical (compare renders); otherwise ship as is.

- [ ] **Step 4: Mono logo**

The carcará head as a single-colour line drawing: no hatched circle, no gradient, no grey fill;
outlines plus the dark crown and the eye as solid `currentColor`, the rest `none`. Build it from the
colour SVG's paths; if they can't be separated cleanly, trace `_logo_carcará.png` (2000 px) instead.
Square `viewBox`, no `width`/`height`.

- [ ] **Step 5: Owner checkpoint (blocking for Task 4's home tile only)**

Render the mono head at 48 px and 160 px, ink on page colour and page colour on ink; show the owner.
Record the verdict in the Task 1 record file. Corrections loop here.

- [ ] **Step 6: README link**

Replace `github.com/eugeniomoreira-iaud/carcara/raw/master/…` with the installer URL in Global
Constraints.

- [ ] **Step 7: Run the suite** — `conda run -n carcara pytest tests/ -v` — Expected: all pass.

- [ ] **Step 8: Commit (carcara), then merge locally**

```bash
git add docs/assets/logo_carcara.svg docs/assets/logo_carcara_mono.svg tests/test_brand_assets.py README.md
git commit -m "docs(brand): Carcará logo, colour and monochrome; installer link to lina-ufc"
```
After review: `git checkout master && git merge --no-ff plan/07-carcara-brand`.

### Task 3: Sync, component index and 32 generated pages (lina-cim)

**Files:**
- Modify: `scripts/sync-carcara.mjs` (also copy the two logos to `src/assets/carcara/`)
- Modify: `src/data/carcara-components.json`, create `src/assets/carcara/*.svg` (by running sync)
- Modify: `src/lib/carcara.mjs`, `src/lib/carcara.test.mjs`
- Create: `src/components/carcara/ComponentIcon.astro`, `src/components/carcara/ComponentIndex.astro`
- Create: `src/pages/[locale]/tools/carcara/components/[id].astro`
- Create: `src/content/docs/{pt-br,en}/tools/carcara/components.mdx` (flat file, so the sidebar
  shows one entry, not an autogenerated `components` subgroup)
- Modify: `src/content/i18n/{pt-BR,en}.json` (keys below)

**Interfaces:**
- Consumes: `components.json` fields `id, name, nickname, subcategory, exposure, componentVersion,
  description{en,pt}, icon, iconSvg, modules, inputs[{name, description, typeHint, access, …}],
  outputs[{name, description}]` (check the input keys in the file; use what is there).
- Produces in `src/lib/carcara.mjs`:
  - `groupBySubcategory(components) -> [{ subcategory, items }]` — subcategories sorted
    `01…04`, items sorted by `exposure` then `name`.
  - `iconDataUri(svg: string) -> string` — `data:image/svg+xml,` + `encodeURIComponent(svg)`.
  - `componentSlug(id: string) -> string` — `CRC_GeometryEntities` → `geometry-entities`.
  - `componentView(c, locale) -> { name, nickname, subcategory, description, inputs, outputs, modules, version }`
    — picks `pt` for `pt-br`, `en` for `en`; falls back to the other language when one is empty.
- Produces: URL `/{locale}/tools/carcara/components/{componentSlug(id)}/`.
- i18n keys: `cim.carcara.components`, `cim.carcara.inputs`, `cim.carcara.outputs`,
  `cim.carcara.noInputs`, `cim.carcara.noOutputs`, `cim.carcara.nickname`, `cim.carcara.module`,
  `cim.carcara.version`, `cim.carcara.param`, `cim.carcara.type`, `cim.carcara.access`.

- [ ] **Step 1: Write the failing tests** in `src/lib/carcara.test.mjs`

```js
test('groupBySubcategory orders like the Grasshopper tab', () => {
  const g = groupBySubcategory([
    { subcategory: '04.Dataviz', exposure: 2, name: 'B' },
    { subcategory: '01.Modeling', exposure: 4, name: 'Z' },
    { subcategory: '01.Modeling', exposure: 2, name: 'Y' },
  ]);
  assert.deepEqual(g.map((x) => x.subcategory), ['01.Modeling', '04.Dataviz']);
  assert.deepEqual(g[0].items.map((x) => x.name), ['Y', 'Z']);
});
test('componentSlug', () => {
  assert.equal(componentSlug('CRC_GeometryEntities'), 'geometry-entities');
  assert.equal(componentSlug('CRC_WKTtoGrasshopperGeometry'), 'wkt-to-grasshopper-geometry');
  assert.equal(componentSlug('CRC_SQLComposer'), 'sql-composer');
});
test('iconDataUri round-trips', () => {
  const svg = '<svg><clipPath id="clip-0"/></svg>';
  assert.equal(decodeURIComponent(iconDataUri(svg).split(',')[1]), svg);
});
test('componentView handles no inputs', () => {
  const v = componentView({ name: 'A', nickname: 'a', subcategory: '03.Utilities',
    description: { en: 'x', pt: '' }, inputs: [], outputs: [], modules: [] }, 'pt-br');
  assert.equal(v.description, 'x');
  assert.deepEqual(v.inputs, []);
});
test('real data: 32 unique slugs', () => {
  const ids = data.components.map((c) => componentSlug(c.id));
  assert.equal(new Set(ids).size, 32);
});
```

- [ ] **Step 2: Run to verify they fail** — `npm test` — Expected: FAIL, functions not exported.

- [ ] **Step 3: Implement the four helpers** in `src/lib/carcara.mjs`. `componentSlug` drops `CRC_`
  and kebab-cases on lower→upper and acronym→word boundaries (`WKTto` → `wkt-to`, `SQLComposer` →
  `sql-composer`).

- [ ] **Step 4: Run** — `npm test` — Expected: PASS.

- [ ] **Step 5: Sync** — extend `sync-carcara.mjs`, run `node scripts/sync-carcara.mjs`.
  Expected: `src/data/carcara-components.json` has `iconSvg` on all 32; two logos in
  `src/assets/carcara/`.

- [ ] **Step 6: Build the pages**
  - `ComponentIcon.astro` (`{ svg, name, size }`): `<img src={iconDataUri(svg)} alt={name} width height>`.
  - `ComponentIndex.astro`: four groups in tab order, each a heading with the group name (use the
    existing `cim.tools.sub.*` keys) and a grid of entries: icon at 48 px, name, nickname in mono,
    linked to the component page.
  - `[id].astro`: `getStaticPaths` over locales `pt-br`, `en` × components; renders
    `<StarlightPage frontmatter={{ title: name }}>` with icon at 96 px, nickname, group, version,
    description, inputs table (name, type, access, description) or the `noInputs` line, outputs
    table or `noOutputs`, core module list.
  - `components.mdx` (both locales, `sidebar: { order: 2 }`): title Componentes / Components, one line of intro
    pointing at the Grasshopper tab, then `<ComponentIndex />`.

- [ ] **Step 7: Verify**

Run: `npm test && npm run build`
Expected: pass; `locales in sync: 18 pages`; `dist/pt-br/tools/carcara/components/geometry-entities/index.html`
and the `en` twin exist; 64 generated component pages.
Browser (controller): index at 1440 and 390 px shows 32 icons in four groups; one component page in
each locale; the language switch keeps the component; no console errors.

- [ ] **Step 8: Commit**

```bash
git add scripts/sync-carcara.mjs src/data/carcara-components.json src/assets/carcara src/lib/carcara.mjs src/lib/carcara.test.mjs src/components/carcara src/pages src/content/docs/*/tools/carcara/components.mdx src/content/i18n
git commit -m "feat(site): Carcará component index and generated component pages"
```

### Task 4: Brand on the front page and home tile, install page (lina-cim)

**Files:**
- Modify: `src/components/home/ToolsBento.astro` (Carcará tile icon)
- Modify: `src/components/ToolFront.astro` (colour head + links when `id === 'carcara'`)
- Create: `src/content/docs/{pt-br,en}/tools/carcara/install.md`
- Modify: `src/content/i18n/{pt-BR,en}.json` (`cim.carcara.install`, `cim.carcara.setup`)
- Modify: `docs/superpowers/specs/2026-12-08-site-layout-design.md` (icon rule exception)
- Modify: `scripts/sync-lina.mjs` and delete `src/icons/thin/cube.svg` only if nothing else uses it

**Interfaces:**
- Consumes: `src/assets/carcara/logo_carcara.svg`, `logo_carcara_mono.svg` (Task 3 sync);
  `componentSlug` not needed.

- [ ] **Step 1: Home tile.** Replace `<Icon name="thin/cube" class="big-ico" />` with the mono head
  imported as an Astro SVG component, sized like `.big-ico`, coloured by `currentColor`. Precondition:
  Task 2 Step 5 approved.
- [ ] **Step 2: Front page.** For Carcará, `ToolFront` shows the colour head (`<img>`, ~160 px,
  `alt="Carcará"`) beside the summary, and three links under it: Instalar / Install →
  `tools/carcara/install/`, Componentes / Components → `tools/carcara/components/`, Banco de dados /
  Database → `setup/`. Other tools unchanged.
- [ ] **Step 3: Install page** (`sidebar: { order: 1 }`; front page `index.mdx` gets `order: 0`), PT + EN, drafted from `../carcara/README.md` § Install, flagged draft:
  prerequisites (Rhino 8, Windows 10/11 or macOS, internet during install); download the installer
  (link in Global Constraints); drag onto the canvas, set `install` to True; where it installs
  (`%APPDATA%\Grasshopper\UserObjects\carcara\`, macOS `…/Grasshopper (b45a29b1-…)/UserObjects/carcara/`);
  `psycopg2`/`shapely` install on first use; check: restart Grasshopper, the `Carcara` tab shows
  four groups — 01.Modeling, 02.Queries, 03.Utilities, 04.Dataviz; next: Banco de dados.
- [ ] **Step 4: Spec amendment.** In the layout spec's icon line add: "Exception (2026-12-09):
  Carcará's own logo and component icons, from carcara." Leave the rest.
- [ ] **Step 5: Verify.** `npm test && npm run build` — pass, `locales in sync: 19 pages`.
  Browser (controller): home tile at 1440 and 390 px, rest + hover, reduced motion; front page both
  locales; install page both locales; no console errors.
- [ ] **Step 6: Commit** — `feat(site): Carcará brand on home and front page; install page`.

### Task 5: Database setup A and B (lina-cim)

**Files:**
- Modify: `src/content/docs/{pt-br,en}/setup/index.md` (overview: what the course DB is, choose A or B)
- Create: `src/content/docs/{pt-br,en}/setup/remote.md`, `local.md`
- Modify: `docs/superpowers/plans/2026-12-08-cim-site/progress.md`, `README.md` (plan 07 rows)

- [ ] **Step 1: Overview page**, drafted from `course-db-setup.md` § What the database contains:
  database `carcara_curso`, read-only base schema(s) and the writable `sandbox`, the login-prefix
  convention for sandbox tables (base spec §8, "Shared sandbox writes"); A or B end in the identical
  database.
- Sidebar order via frontmatter: `index` 0, `remote` 1, `local` 2 (autogenerate sorts by name otherwise).
- [ ] **Step 2: A — remote**, from §A: needs VPN or the UFC network; ask LInA for a login (how: the
  contact the spec gives, else "a coordenação do curso"); you receive host, port, user, password;
  fill `CRC_ConnectionString` with placeholders `<host>`, `5432`, `carcara_curso`, `<usuario>`,
  `<sua-senha>`; set `CToggle`, read `report`. Warning box: never save a `.gh` with a live
  `CString` in a shared folder or repo. No real host, no admin SQL.
- [ ] **Step 3: B — local**, from §B: install PostgreSQL 16 + PostGIS (Postgres.app on macOS; EDB
  installer + PostGIS bundle on Windows); `createdb carcara_curso`; get the base files from LInA;
  run `conda run -n carcara python tools/setup_course_db.py …` with the flags §B gives; connect with
  host `localhost`. Re-running: point to §"Re-running and maintenance".
- [ ] **Step 4: Verify.** `npm test && npm run build` — pass, `locales in sync: 21 pages`;
  `grep -r "10\.151\|CREATE ROLE" dist/` finds nothing. Browser (controller): the three setup pages
  in both locales, sidebar order Overview → A → B.
- [ ] **Step 5: Progress + commit.** Mark plan 07 tasks in `progress.md` per
  `docs/guidelines/plan-progress-format.md`; commit `feat(site): database setup A and B`.
