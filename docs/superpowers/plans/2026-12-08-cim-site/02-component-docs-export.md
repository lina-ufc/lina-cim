# Plan 02 — Component docs export Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `carcara/tools/export_component_docs.py` writes `carcara/docs/components.json`: all 32
components with PT and EN descriptions, inputs, outputs, subcategory, icon and core modules, read
from `build/components/*/{metadata.json, code.py, icon.png}`.

**Architecture:** One stdlib-only script with a pure `build_docs()` (bundles in, dict out) and a thin
`main()` that writes the JSON. The JSON is committed in carcara, and a pytest drift test fails when it
no longer matches the bundles, so the site (plan 03/07) can read it by raw link or build-time
checkout. PT text lives in the bundles as new optional fields the componentizer ignores.

**Tech Stack:** CPython 3.11 stdlib (`json`, `base64`, `re`, `tomllib`, `pathlib`), pytest, conda
env `carcara`. All work is in `../carcara`; lina-cim only gets the progress update.

**Spec:** `docs/superpowers/specs/2026-12-08-cim-site-design.md` §8.1 (export lives in carcara),
§8.5 (reference page fields, `description_pt`), §9 (transport is the builder's call).

## Global Constraints

- Every change follows `../carcara/CLAUDE.md`: Windows and macOS both keep working, no hardcoded OS
  paths, text written with `"\n"` (rule 15).
- Stdlib only. No new dependency, no `pyproject.toml` change (carcara rule 8).
- Gate, run from `../carcara`: `conda run -n carcara python -m pytest tests/ -q` → `434 passed,
  1 skipped` plus this plan's new tests; `conda run -n carcara python tools/build_userobjects.py` →
  `32 built, 0 failed`. A rebuild rewrites every `.ghuser` GUID, so discard it after the gate:
  `git checkout release/userobjects`.
- New field name: `description_pt`, on the component and on each input/output parameter.
- `description_pt` is Brazilian Portuguese. Parameter names, nicknames, `CString`, `CToggle`, `Cx`,
  `Cy`, `SRID`, `WKT`, `DataTree` and SQL keywords stay untranslated. "false origin" =
  "falsa origem"; "coordinate correction" = "correção de coordenadas".
- Adding `description_pt` does not bump `componentVersion`: the built `.ghuser` is unchanged.
- Branch in carcara: `plan/02-component-docs-export` from `master` (`5731aa7`). Commits follow
  carcara's convention and end with the Co-Authored-By line. Nothing pushed.

### `components.json` shape (fixed by this plan)

```json
{
  "pluginVersion": "0.5.0-beta.4",
  "components": [
    {
      "id": "CRC_GeometryEntities",
      "name": "GeometryEntities",
      "nickname": "GeoEnt",
      "subcategory": "02.Queries",
      "exposure": 4,
      "componentVersion": "0.5-02",
      "date": "2026-06-18",
      "sdk": false,
      "description": {"en": "…", "pt": "…"},
      "icon": "data:image/png;base64,…",
      "modules": ["db.spatial_query"],
      "inputs": [
        {"name": "CString", "nickname": "cs", "typeHint": "str", "access": "item",
         "optional": true, "description": {"en": "…", "pt": "…"}}
      ],
      "outputs": [{"name": "geometry", "description": {"en": "…", "pt": "…"}}]
    }
  ]
}
```

- `components` sorted by `id`; parameters in bundle order. No timestamp, so output is reproducible.
- Missing `description_pt` exports as `"pt": null`.
- Defaults filled in, as the componentizer applies them: `typeHint` `"ghdoc"`, `access` `"item"`,
  `optional` `true` (inputs only); a missing input `nickname` exports as the param `name`.
- `sdk` = `ghpython.isAdvancedMode`. `modules` = sorted unique `X` from every
  `from crc_modules.X import` in `code.py`.
- "Which exercises use it" (§8.5) is not here: exercises arrive in plan 08, which adds that join.

## Review Focus

1. **A `metadata.json` with a UTF-8 BOM** (`CRC_ColorCalculator` has one today) must export like the
   others, not crash. Pinned by `test_bom_metadata_is_read` (Task 1).
2. **A param without `typeHintID` / `scriptParamAccess` / `optional` / `nickname`** (86 of 285 lack
   some) must export the componentizer default, not a missing key. Pinned by
   `test_param_defaults_filled` (Task 1).
3. **Someone edits a bundle and forgets to re-export.** The site would show stale docs. Pinned by
   `test_components_json_in_sync` (Task 1).
4. **Portuguese text written on Windows** must stay UTF-8, unescaped, with `\n` line endings. Pinned by
   `test_main_writes_utf8_lf` (Task 1).
5. **A bundle with no `icon.png`** must fail loudly with the bundle name, since the build needs it
   too. Pinned by `test_missing_icon_raises` (Task 1).

---

### Task 1: Exporter, committed `components.json`, drift test

**Files:**
- Create: `../carcara/tools/export_component_docs.py`
- Create: `../carcara/tests/test_export_component_docs.py`
- Create (generated): `../carcara/docs/components.json`
- Modify: `../carcara/CLAUDE.md` — Build Pipeline: one paragraph naming the exporter, its output,
  and "re-run after any `metadata.json` change; `test_components_json_in_sync` enforces it". Add
  `export_component_docs.py` to the `tools/` lines of the Repository Structure tree.

**Interfaces:**
- Produces: `build_docs(components_dir: Path, pyproject: Path) -> dict` (shape above);
  `main(argv: list[str] | None = None) -> int` writing `docs/components.json` relative to the repo
  root (`Path(__file__).resolve().parents[1]`); `--check` exits `1` when the file on disk differs.
- Serialisation (shared by `main` and the drift test): `json.dumps(data, ensure_ascii=False,
  indent=2) + "\n"`, written with `open(..., "w", encoding="utf-8", newline="\n")`.

- [ ] **Step 1:** `cd ../carcara && git switch -c plan/02-component-docs-export`.
- [ ] **Step 2: Write the failing tests** in `tests/test_export_component_docs.py`. Import the
  script with `sys.path.insert(0, str(ROOT / "tools"))` (pytest's `pythonpath` covers only
  `release`). Fixture tests build bundles in `tmp_path` (a 1×1 PNG's bytes are enough for `icon.png`)
  and a minimal `pyproject.toml` with `[project] version = "9.9.9"`.
  - `test_shape_and_values`: one bundle → `pluginVersion == "9.9.9"`, `id` = folder name,
    `description == {"en": <metadata description>, "pt": None}`, `icon.startswith("data:image/png;base64,")`,
    `sdk is False`.
  - `test_description_pt_exported`: component and param `description_pt` land in `["pt"]`.
  - `test_param_defaults_filled`: input `{"name": "x", "description": "d"}` →
    `{"name": "x", "nickname": "x", "typeHint": "ghdoc", "access": "item", "optional": True,
    "description": {"en": "d", "pt": None}}`; outputs carry only `name` and `description`.
  - `test_modules_from_imports`: `code.py` with `from crc_modules.db.query import run_query` and a
    second `from crc_modules.db.query import run_command` plus an indented
    `    from crc_modules.rhino.preview import PreviewPayload` → `["db.query", "rhino.preview"]`.
  - `test_bom_metadata_is_read`: metadata written with `encoding="utf-8-sig"` exports normally.
  - `test_sorted_by_id`: bundles `CRC_B`, `CRC_A` → ids `["CRC_A", "CRC_B"]`.
  - `test_missing_icon_raises`: no `icon.png` → `FileNotFoundError` whose message names the bundle.
  - `test_main_writes_utf8_lf`: `main()` into `tmp_path` with a PT text containing `ã` → file bytes
    contain `"ã".encode()`, contain no `b"\r\n"`, and no `\\u00e3` escape. Make `main` accept
    `--components`, `--pyproject`, `--out` overrides so this test can point it at `tmp_path`.
  - `test_real_bundles`: `build_docs` on the real `build/components` → 32 components; every
    subcategory in `{"01.Modeling", "02.Queries", "03.Utilities", "04.Dataviz"}`; `sdk` true for
    exactly 10 (9 Dataviz + `CRC_ColorCalculator`); every component has ≥1 module.
  - `test_components_json_in_sync`: serialised `build_docs(real)` == `docs/components.json` text.
- [ ] **Step 3:** Run `conda run -n carcara python -m pytest tests/test_export_component_docs.py -q`
  → fails (`ModuleNotFoundError: export_component_docs`).
- [ ] **Step 4:** Implement `tools/export_component_docs.py` per the Interfaces block and the shape
  above. Read metadata with `encoding="utf-8-sig"`; version with `tomllib`; modules with
  `re.findall(r"^\s*from crc_modules\.([\w.]+) import", code, re.M)`.
- [ ] **Step 5:** `conda run -n carcara python tools/export_component_docs.py` → writes
  `docs/components.json`; prints `32 components → docs/components.json`.
- [ ] **Step 6:** Full gate (Global Constraints), then `git checkout release/userobjects`. Also
  `python tools/export_component_docs.py --check` → exit 0.
- [ ] **Step 7:** Edit `CLAUDE.md` as listed under Files.
- [ ] **Step 8: Commit**
  ```bash
  git add tools/export_component_docs.py tests/test_export_component_docs.py docs/components.json CLAUDE.md
  git commit -m "feat(tools): export component docs to components.json"
  ```

### Task 2: Portuguese descriptions in all 32 bundles

**Files:**
- Modify: `../carcara/build/components/CRC_*/metadata.json` (32): add `description_pt` after each
  `description` (component, every input, every output). No other key changes; keep each file's
  indentation and its BOM state.
- Modify: `../carcara/tests/test_export_component_docs.py` — add `test_all_pt_present`.
- Regenerate: `../carcara/docs/components.json`.

**Interfaces:**
- Consumes: `build_docs`, `main` from Task 1.

- [ ] **Step 1: Write the failing test** `test_all_pt_present`: on the real bundles, every
  `description["pt"]` (component, inputs, outputs) is a non-empty `str`.
- [ ] **Step 2:** Run it → FAIL (32 components with `pt` `None`).
- [ ] **Step 3:** Write the PT text. Bulk edit: dispatch with `model: "sonnet"`, 8 bundles per
  worker in parallel, each given the Global Constraints glossary and told to touch only
  `description_pt` lines. Read `COMPONENTS.md` and the bundle's `code.py` when an EN description is
  too terse to translate faithfully; translate meaning, do not invent behaviour.
- [ ] **Step 4:** `git diff --stat build/components` → 32 files, insertions only. Spot-check three
  bundles (one per worker batch) for glossary terms.
- [ ] **Step 5:** `conda run -n carcara python tools/export_component_docs.py`, then the full gate;
  `git checkout release/userobjects` after the build. The build succeeding proves the componentizer
  ignores the new field.
- [ ] **Step 6: Commit**
  ```bash
  git add build/components docs/components.json tests/test_export_component_docs.py
  git commit -m "docs(components): add Portuguese descriptions to all 32 bundles"
  ```
- [ ] **Step 7:** Owner review of the PT text is plan 07's page review; flag it in progress.md's open
  owner actions, not here.
- [ ] **Step 8:** Merge `plan/02-component-docs-export` into carcara `master` only with the owner's OK.
