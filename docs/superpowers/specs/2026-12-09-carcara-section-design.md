# Carcará section + brand — design

Date: 2026-12-09. Status: draft for owner approval. Implements plan 07 of the `cim-site` plan set
(`docs/superpowers/plans/2026-12-08-cim-site/`), which the owner moved ahead of the exercise plans
(04, 08). Parent specs: `2026-12-08-cim-site-design.md` (§3 goals 5–6, §8) and
`2026-12-08-site-layout-design.md` (Phosphor-only icon rule, `/tools/` level).

## 1. Intent

Fill the Carcará part of the site before any exercise exists, so that students who reach the
exercises have a working plugin, a working database, and a reference to look things up in.

The owner wants the Carcará brand on the site so that people **recognise the plugin**: someone who
saw Carcará in Grasshopper recognises it on the site, and someone who met it on the site first
recognises it in Grasshopper. Recognition comes from things that are the same in both places:
the carcará head, the component icons, and the names (the `Carcara` tab, the four groups
`01.Modeling` … `04.Dataviz`, component names and nicknames).

## 2. Goals, non-goals, anti-goals

Goals:
1. Carcará front page at `/tools/carcara/` with the carcará head, what the plugin does, and links to
   install, components and setup.
2. Install page (Windows + macOS), from the plugin's own installer flow.
3. Component reference: an index grouped like the Grasshopper tab, and one page per component
   (32 now), **generated** from `components.json`, each showing its icon, name, nickname, group,
   description, inputs and outputs.
4. Database setup at `/setup/`: A (remote LInA credentials) and B (local build), in PT and EN.
5. Brand assets: the carcará head (colour) and a **monochrome** variant made for the home tile, plus
   vector icons for all 32 components.

Non-goals:
- A changelog page. No changelog source exists in carcara yet; it belongs with the release work
  (plan 09). *(Builder's call recorded here; the base spec's IA listed it.)*
- The ~12 artboards in the icon file that are not current components (the magenta set, SRID and
  others). They stay in Drive.
- Hosted database option C (base spec §8.2, "later").
- Regenerating the 24 px toolbar `icon.png` from the new SVGs. Possible later; not now.
- Carcará branding in the site header. The header stays CIM: Carcará is a platform inside CIM, not
  the site's brand (layout spec non-goal: no tool-family brand).

Anti-goals (failure even if it works):
- An icon or name on the site that differs from what the plugin shows in Grasshopper.
- A component page that disagrees with the shipped plugin (base spec anti-goal).
- Brand assets or plugin facts hand-copied into lina-cim instead of coming from carcara.
- A live `CString` or real credentials on any page.

## 3. Constraints

- **Two-repo split** (base spec §8.1, `CLAUDE.md` §11). Commits stay per repo.
  - **carcara owns** the plugin brand and plugin facts: logo files (colour + monochrome) in
    `carcara/docs/assets/`, one `icon.svg` per component bundle, the exporter
    (`tools/export_component_docs.py`) and `docs/components.json`, the installer, the course-DB
    tooling and `specs/course-db-setup.md`. Carcara rules apply there (`../carcara/CLAUDE.md`:
    Windows + macOS both work; bump `componentVersion`/`date` only when a bundle's behaviour
    changes — adding an `icon.svg` does not change the built `.ghuser`, so no bump).
  - **lina-cim owns** the pages, their layout and prose, and the copy step that brings carcara's
    files in. The site never edits carcara files; it copies them.
- **Transport:** extend the existing `scripts/sync-carcara.mjs` (it already copies
  `components.json` to `src/data/carcara-components.json`) to also copy the two logo files. The
  copies are committed in lina-cim, because the Pages build has no carcara checkout.
- **Icon rule:** the layout spec says "Phosphor only". Amend it: *Phosphor only, except Carcará's
  own logo and component icons.*
- **Verification gates:** lina-cim `npm test && npm run build`; carcara
  `conda run -n carcara pytest tests/ -v` (includes `test_components_json_in_sync`).
- Content CC BY 4.0. Drafted prose is flagged `rascunho — revisar` until the owner reviews it.

## 4. Sources

- Component icon vectors: Drive `…/CARCARA/ARQUIVOS DE SISTEMA/ícones e identidade visual/ícones_clusters.ai`
  — a PDF-compatible `.ai`, 44 artboards of 86.25 pt, one icon each, no artboard names. Colour
  encodes the group (black: queries/utilities, cyan: modeling, grey: dataviz). `pdftocairo -svg -f N -l N`
  exports a clean 3–5 KB SVG per artboard.
- Logo: same folder, `logo_carcará.svg` (225 KB, the head on a hatched circle) and `logo_carcará.ai`;
  PNG renders `_logo_carcará.png` (2000 px) and `_logo_carcará_banner.png`.
- Shipped toolbar icons: `carcara/build/components/CRC_*/icon.png` (24 px), already base64 in
  `components.json` (`icon` field). The Drive art is their source drawing (checked visually for
  Histogram, ConnectionString, GeometriesWithSpatialFilter).
- Install: `carcara/README.md` § Install (installer `.gh`, `install` toggle, `UserObjects/carcara/`,
  `# r:` deps).
- Setup: `carcara/specs/course-db-setup.md` §A and §B.
- Components: `carcara/docs/components.json` (plugin 0.5.0-beta.4, 32 components; fields `id`,
  `name`, `nickname`, `subcategory`, `exposure`, `componentVersion`, `date`, `sdk`, `description`
  (PT/EN), `icon`, `modules`, `inputs`, `outputs`).

## 5. Approaches (icons)

- **A. Vectors live in carcara — chosen by the owner.** Each bundle gets `icon.svg`; the exporter
  adds it to `components.json`; the site renders from there. One source; the site can never show an
  icon the plugin lacks. Costs a small exporter change and a carcara commit.
- B. Vectors live in lina-cim with a name map. Faster, but a second copy that silently drifts on any
  rename; breaks "generated, never disagrees".
- C. Use the 256 px PNGs from Drive. Raster when vectors exist; names don't match either.

## 6. Design

### 6.1 carcara side

1. **Icon extraction (one-off tool, not shipped):** export the 44 artboards to SVG, then match each
   to a component by rendering it at 24 px and comparing with the bundle's `icon.png` (pixel
   distance). Matches above a threshold are written as `build/components/CRC_<Name>/icon.svg`.
   Unmatched components or ambiguous matches are listed for the owner to confirm by eye. Keep the
   SVG as `pdftocairo` writes it, minus the XML prolog; no hand editing of shapes.
2. **Exporter:** `export_component_docs.py` adds an `iconSvg` field (the SVG text) next to `icon`.
   `test_components_json_in_sync` keeps passing after re-export. A test asserts every component has
   a non-empty `iconSvg`.
3. **Logo variants** in `carcara/docs/assets/`:
   - `logo_carcara.svg` — the colour head (from Drive; may be cleaned of unused Illustrator data to
     cut size, shapes unchanged).
   - `logo_carcara_mono.svg` — new: the head as a single-colour line drawing with
     `fill`/`stroke` set to `currentColor`, no hatched circle, so the site tints it. Drawn from the
     colour SVG's paths. Owner approves it by eye before it ships.
   Paths use ASCII names (`carcara`, not `carcará`) for cross-platform safety.

### 6.2 lina-cim side

1. **Sync:** `scripts/sync-carcara.mjs` also copies `docs/assets/logo_carcara.svg` and
   `logo_carcara_mono.svg` to `src/assets/carcara/`.
2. **Home tile:** the Carcará bento tile replaces the `thin/cube` Phosphor stand-in with the mono
   head, tinted by the tile's colour.
3. **Front page** `/tools/carcara/`: the colour head beside the existing summary, version, group
   counts and applications; plus links to Install, Components, Setup.
4. **Install** `/tools/carcara/install/`: download the installer `.gh`, drop it on the canvas, set
   `install` True; where files land on Windows and macOS; first-run dependency install; how to check
   it worked (the `Carcara` tab with its four groups). Prose drafted from carcara's README.
5. **Components index** `/tools/carcara/components/`: four groups in the tab's order, components in
   `exposure` order within each, every entry with its icon (as it looks in the tab), name and
   nickname. The page reads like the toolbar, so the visitor matches it to the screen.
6. **Component pages** `/tools/carcara/components/<id>/` × 32, both locales, generated from
   `components.json` at build time: icon (large), name, nickname, group, description, inputs and
   outputs tables, core module, version. No hand-written per-component prose in this plan. Icons are
   rendered so that SVG ids (`clip-0` …) from different icons can't collide on one page — e.g. as
   `<img>` data URIs, or with ids prefixed at sync time. *(Builder's call.)*
7. **Setup** `/setup/`: A remote and B local, PT + EN, drafted from `course-db-setup.md`. Names the
   course DB, the VPN/UFC network need, the read/write schemas, and where to ask for a login; no
   hostnames beyond what that spec already publishes, no credentials.
8. **Spec amendment:** layout spec icon rule gets the Carcará exception (§3).
9. **Sidebar:** the Carcará pages and setup sit in the docs sidebar; front pages stay splash
   (plan 10: no pagination without a sidebar).

## 7. Decisions from the builder check

Answered by the project:
- **Setup B data.** `CLAUDE.md` §12: source-data download stays off the site until the data licence
  is confirmed. Page B explains the build (PostgreSQL + PostGIS, `createdb`, `setup_course_db.py`)
  and says the base files are obtained from LInA; no download link.

Calls made in this design (owner to check):
- **No server addresses or admin SQL on the site.** Page A says the host, port and login come with
  the account LInA gives you; it does not print `10.151.87.x` or the `CREATE ROLE` recipe. The
  `CRC_ConnectionString` walkthrough uses placeholders.
- **Installer link, not a copy.** The site links the installer `.gh` on GitHub at the canonical repo
  `lina-ufc/carcara` (`master`), not hosting a binary. carcara's README still points at
  `eugeniomoreira-iaud/carcara` (old owner, redirects); fix that link in carcara in this plan.
- **Every component ships with its own icon.** No placeholder. The match run lists ambiguous or
  missing icons; the owner confirms them by eye before the exporter change is committed. That is a
  blocking checkpoint for the icon task only; site page tasks proceed with the 24 px `icon` field
  until `iconSvg` lands.
- **Mono logo checkpoint** blocks only the home-tile task. If the colour SVG's paths cannot be
  separated cleanly, the mono head is traced from the 2000 px PNG into a single-colour SVG; the owner
  approves it by eye either way. No PNG fallback ships.
- **carcara commits** go on a branch in carcara and are merged locally; the site's sync reads the
  local `../carcara` checkout and lina-cim commits the copies. Pushing either repo is the owner's
  step.
- **Sidebar.** Carcará section in the sidebar: Overview, Install, Components (the index). The 32
  component pages are reached from the index and are not listed one by one in the sidebar.

## 8. Left to the builder

- Exact route mechanics for the 32 generated pages (Astro page route with `StarlightPage`, or
  generated content files), as long as both locales build and the locale check passes.
- The pixel-match threshold and the extraction script's location (a throwaway under `carcara/tools/`
  is fine; it is not shipped).
- SVG id-collision handling (§6.2.6).
- Layout details of the front page, index and component pages within the existing palette and
  components.
