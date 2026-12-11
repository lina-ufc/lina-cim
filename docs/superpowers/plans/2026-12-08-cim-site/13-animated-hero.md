# Animated 3D hero — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the static Fortaleza render on the home hero with a Three.js scene that plays footprints, rising volumes, squares, links and colour, built from course-database data.

**Architecture:** The squares become a course table (carcara). A Python script exports the five-neighbourhood extent from PostGIS into one binary asset in lina-cim. A pure JS reader and timeline feed a Three.js scene module; `Hero.astro` loads it after page load and fades the canvas in over the render, which stays as first paint and fallback.

**Tech Stack:** PostGIS 16 (lab server), Python 3.11 (`carcara` conda env, psycopg2, stdlib `array`), Astro 7 + Starlight, `three`, `n8ao`, `node:test`.

**Spec:** [`../../specs/2026-12-11-animated-hero-design.md`](../../specs/2026-12-11-animated-hero-design.md)

## Global Constraints

- Extent: buildings whose `ST_PointOnSurface` is in `bairros.bairro IN ('meireles','mucuripe','varjota','papicu','cais do porto')`; budget 30,000 buildings (measured 26,710).
- Squares: `fortaleza.pracas` from SEFIN WFS `AEROLEVANTAMENTO:PRACAS_2023` (3,362 features, EPSG:31984); kept squares = inside the extent ∪ nearest square of some kept building.
- Coordinates leave PostGIS already shifted to a local origin and rounded to decimetres; the site never sees projected coordinates.
- Data file compressed (gzip) under 1 MB.
- Every DB session sets `jit=off` (lab server crashes on spatial queries with JIT on).
- Credentials only from `~/.pgpass`; the user is `eugenio_moreira`. Never on the command line or in the repo.
- Sequence about 8–10 s, played once, held on the last frame; no render loop after it ends.
- `prefers-reduced-motion: reduce`, no WebGL2, or any load error: the static render stays, no visible error.
- Pixel ratio capped at 1.5.
- Ramp stops (same as `.ramp` in `Hero.astro`): `#d40e4d #d64a34 #dd6c25 #e39c0d #c0a519 #7e9d40 #3a9572 #067780`.
- Two repos: Task 1 commits in carcara only; Tasks 2–5 in lina-cim only. Both run in worktrees (this folder is shared with other sessions): carcara `plan/13-hero-pracas` from `master`; lina-cim `plan/13-animated-hero` from the tip of `plan/12-diagram-port`.
- Gate: `npm test && npm run build`.

## Review Focus

1. Shadows during the rise: the shadow pass must apply the same height scaling as the colour pass, or shadows show full-height buildings while volumes are flat. Owner: Task 4 (custom depth material); checked in Task 5's mid-rise screenshot.
2. No WebGL2 or a failed import or fetch: the render must stay and nothing throws to the console uncaught. Owner: Task 4 (`createHero` throws a named error) and Task 5 (caught, canvas removed).
3. Phone width: the canvas inherits `.render`'s 180% width under 860 px; DPR cap keeps it bounded. Owner: Task 5, 375 px screenshot.
4. Degenerate footprints (rings under 3 vertices after decimetre snapping, multipolygons): dropped or reduced to the largest part at export. Owner: Task 2 invariant test.
5. Both locales: the asset URL must resolve under the site base path on `/pt-br/` and `/en/`. Owner: Task 5 browser check.

---

### Task 1: Squares table in the course database (carcara)

**Files:**
- Modify: `../carcara/tools/setup_course_db.py` (`LAYERS`)
- Modify: `../carcara/specs/course-db-setup.md` (wherever it lists the `fortaleza` tables)
- Data (Drive, not in git): `LInA_PESQUISA/CARCARA/CARCARA_/EXAMPLES/arquivos_base/pracas/pracas_2023.{shp,shx,dbf,prj,cpg}`

**Interfaces:**
- Produces: table `fortaleza.pracas` (`gid` PK, `nome`, `classe`, `geom` MultiPolygon 31984, GiST index), SELECT for `_leitor_carcara`.

- [ ] **Step 1: Owner OK.** Ask the owner to approve (a) the download below, (b) writing it into the shared Drive `arquivos_base/`, (c) running the loader against the lab server. Stop until all three are approved.

- [ ] **Step 2: Download and place the shapefile**

```bash
curl -fo pracas.zip "https://geoserver.sefin.fortaleza.ce.gov.br/geoserver/wfs?service=WFS&version=2.0.0&request=GetFeature&typeNames=AEROLEVANTAMENTO:PRACAS_2023&outputFormat=SHAPE-ZIP&format_options=CHARSET:UTF-8"
```

Unzip in a fresh scratch folder, rename the members to `pracas_2023.*`, copy into `arquivos_base/pracas/`. Check the `.cpg` says UTF-8.

- [ ] **Step 3: Add the layer**

`LAYERS` gains `("pracas/pracas_2023.shp", "pracas", ["-W", "UTF-8"])` (no `-S`: features are MultiPolygon). Add `pracas` to the table list in `specs/course-db-setup.md`.

- [ ] **Step 4: Load only the new table**

```bash
python tools/setup_course_db.py --data "<Drive>/arquivos_base" --target "host=10.151.87.202 dbname=carcara_curso user=eugenio_moreira" --skip bairros edificacoes pontos_onibus covid_julho
```

If the user lacks rights on `fortaleza`, stop and hand the command to the owner.

- [ ] **Step 5: Verify**

```bash
psql "host=10.151.87.202 dbname=carcara_curso user=eugenio_moreira options='-c jit=off'" -w -At -c "select count(*), min(st_srid(geom)), max(st_srid(geom)) from fortaleza.pracas" -c "select has_table_privilege('_leitor_carcara','fortaleza.pracas','select')"
```

Expected: `3362|31984|31984` and `t`. Also `conda run -n carcara pytest tests/ -q` stays green.

- [ ] **Step 6: Commit (carcara)**

```bash
git add tools/setup_course_db.py specs/course-db-setup.md
git commit -m "feat(course-db): add fortaleza.pracas from SEFIN PRACAS_2023"
```

### Task 2: Export script and binary reader (lina-cim)

**Files:**
- Create: `scripts/export-hero-data.py`
- Create: `src/assets/hero/fortaleza.bin` (generated, committed)
- Create: `src/lib/hero/data.mjs`
- Test: `src/lib/hero/data.test.mjs`
- Modify: `package.json` (`test` script gains `"src/lib/hero/*.test.mjs"`)

**Interfaces:**
- Consumes: `fortaleza.pracas` (Task 1), `fortaleza.edificacoes` (`altura`), `fortaleza.bairros` (`bairro`).
- Produces: `parseHeroData(buf: ArrayBuffer) -> { origin: [number, number], distP95: number, ringStart: Uint32Array, xy: Int32Array, height: Uint16Array, nearest: Uint16Array, dist: Uint16Array, squareXY: Int32Array }`.

**File format** (little-endian):

| Bytes | Content |
| --- | --- |
| 0–3 | `uint32` header length `H` |
| 4 … 4+H | UTF-8 JSON header, space-padded so `4+H` is a multiple of 4 |
| then | arrays in header order, each padded to a 4-byte boundary |

Header: `{"version":1,"srid":31984,"origin":[ox,oy],"unit":"dm","distP95":<m>,"arrays":[{"name","type","length"}…]}`. Arrays, in order: `ringStart` Uint32 (nB+1, vertex offsets), `xy` Int32 (2·nV, dm, closing vertex dropped, CCW), `height` Uint16 (nB, dm), `nearest` Uint16 (nB, index into squares), `dist` Uint16 (nB, whole metres), `squareXY` Int32 (2·nS, dm, `ST_PointOnSurface`).

- [ ] **Step 1: Write the failing test** `src/lib/hero/data.test.mjs`, reading the real file:

```js
test('hero data invariants', () => {
  const file = readFileSync(new URL('../../assets/hero/fortaleza.bin', import.meta.url));
  const d = parseHeroData(file.buffer.slice(file.byteOffset, file.byteOffset + file.length));
  const nB = d.height.length, nS = d.squareXY.length / 2;
  assert.ok(nB >= 20000 && nB <= 30000);
  assert.equal(d.ringStart.length, nB + 1);
  assert.equal(d.ringStart[0], 0);
  assert.equal(d.ringStart[nB], d.xy.length / 2);
  for (let i = 0; i < nB; i++) {
    assert.ok(d.ringStart[i + 1] - d.ringStart[i] >= 3);
    assert.ok(d.height[i] > 0);
    assert.ok(d.nearest[i] < nS);
  }
  assert.equal(d.nearest.length, nB);
  assert.equal(d.dist.length, nB);
  assert.ok(d.distP95 > 0);
  assert.ok(gzipSync(file).length < 1_000_000);
});
```

- [ ] **Step 2: Run** `node --test src/lib/hero/data.test.mjs`. Expected: FAIL (module or file missing).

- [ ] **Step 3: Implement `parseHeroData` in `src/lib/hero/data.mjs`** — typed-array views over the buffer, no copies.

- [ ] **Step 4: Implement `scripts/export-hero-data.py`**

CLI: `--target <conninfo>` (required), `--out` (default `src/assets/hero/fortaleza.bin`). Connects with `options='-c jit=off'` appended. All shifting and rounding happens in SQL; Python only maps square gids to indices, packs with `array` (assert `sys.byteorder == 'little'`), writes the file, and prints `buildings`, `squares`, `vertices`, raw bytes, gzip bytes. `distP95` = `percentile_cont(0.95)` of building distances.

```sql
WITH area AS (SELECT ST_Union(geom) g FROM fortaleza.bairros
              WHERE bairro IN ('meireles','mucuripe','varjota','papicu','cais do porto')),
o AS (SELECT round((ST_XMin(g)+ST_XMax(g))/2) ox, round((ST_YMin(g)+ST_YMax(g))/2) oy FROM area),
b AS (SELECT DISTINCT ON (e.gid) e.gid, e.geom, e.altura,
             ST_ForcePolygonCCW(ST_RemoveRepeatedPoints(ST_SnapToGrid(ST_ExteriorRing(d.geom), 0.1))) ring
      FROM fortaleza.edificacoes e, area, LATERAL ST_Dump(e.geom) d
      WHERE ST_Intersects(area.g, ST_PointOnSurface(e.geom))
      ORDER BY e.gid, ST_Area(d.geom) DESC)
SELECT b.gid, round(b.altura*10)::int, n.gid, round(n.d)::int, <ring vertices as dm ints relative to (ox, oy), closing vertex dropped>
FROM b, o CROSS JOIN LATERAL (SELECT p.gid, ST_Distance(b.geom, p.geom) d
                              FROM fortaleza.pracas p ORDER BY b.geom <-> p.geom LIMIT 1) n
WHERE ST_NPoints(b.ring) >= 4;
```

(`ST_ForcePolygonCCW` takes a polygon: wrap the ring with `ST_MakePolygon` and take `ST_ExteriorRing` again.) Squares: a second query returns gid and dm point for every square inside `area` or in the set of `n.gid`.

- [ ] **Step 5: Run the export**

```bash
conda run -n carcara python scripts/export-hero-data.py --target "host=10.151.87.202 dbname=carcara_curso user=eugenio_moreira"
```

Expected: buildings ≈ 26,700 (a few dropped as degenerate), gzip under 1 MB.

- [ ] **Step 6: Run** `npm test`. Expected: PASS, including the new test.

- [ ] **Step 7: Commit** `scripts/export-hero-data.py src/assets/hero/fortaleza.bin src/lib/hero/data.mjs src/lib/hero/data.test.mjs package.json` — `feat(hero): export the five-neighbourhood extent from the course DB`.

### Task 3: Timeline

**Files:**
- Create: `src/lib/hero/timeline.mjs`
- Test: `src/lib/hero/timeline.test.mjs`

**Interfaces:**
- Produces: `STAGES` (table below), `TOTAL = 8.6`, `stageValues(t: number) -> { footprints, rise, squares, links, colour }`, each `easeInOutCubic(clamp((t - start) / (end - start), 0, 1))`.

| Stage | start s | end s |
| --- | --- | --- |
| footprints | 0 | 1.5 |
| rise | 1.2 | 4.0 |
| squares | 3.8 | 4.8 |
| links | 4.6 | 6.8 |
| colour | 6.4 | 8.6 |

- [ ] **Step 1: Write the failing test**

```js
test('stageValues', () => {
  assert.deepEqual(stageValues(0), { footprints: 0, rise: 0, squares: 0, links: 0, colour: 0 });
  assert.deepEqual(stageValues(TOTAL), { footprints: 1, rise: 1, squares: 1, links: 1, colour: 1 });
  assert.equal(stageValues(0.75).footprints, 0.5);
  assert.equal(stageValues(0.75).rise, 0);
  assert.equal(stageValues(99).colour, 1);
});
```

- [ ] **Step 2: Run** `node --test src/lib/hero/timeline.test.mjs`. Expected: FAIL.
- [ ] **Step 3: Implement** `timeline.mjs`.
- [ ] **Step 4: Run** `npm test`. Expected: PASS.
- [ ] **Step 5: Commit** — `feat(hero): animation timeline`.

### Task 4: Three.js scene module

**Files:**
- Modify: `package.json`, `package-lock.json` (`npm i three n8ao`)
- Create: `src/lib/hero/scene.mjs`
- Test: `src/lib/hero/scene.test.mjs`

**Interfaces:**
- Consumes: `parseHeroData` result (Task 2), `stageValues` result shape (Task 3).
- Produces:
  - `RAMP` — the eight ramp stops (Global Constraints); stop 0 (magenta) = nearest. Check against the render in Task 5; flip if the render runs the other way.
  - `buildingGeometry(data) -> THREE.BufferGeometry`, non-indexed: roof (triangulated with `THREE.ShapeUtils.triangulateShape`) and walls; metres, y up, data `y` → `-z`; roof vertices at `y = 1`, base at `y = 0`; attributes `position`, `normal`, `aHeight` (metres), `aDist` (`min(dist / distP95, 1)`).
  - `createHero(canvas: HTMLCanvasElement, data, background: string) -> { update(v: StageValues): void, resize(): void, dispose(): void }`. Throws `Error('WebGL2 unavailable')` when `canvas.getContext('webgl2')` is null, before creating anything.

Scene contents: ground plane (receives shadow, colour = `background`); footprints as `LineSegments` at `y = 0.05`, opacity = `footprints`; buildings as one mesh, `MeshStandardMaterial` patched by `onBeforeCompile` with `uRise` (`transformed.y *= aHeight * uRise`) and `uColour` (diffuse = `mix(white, ramp(aDist), uColour)`), plus a `customDepthMaterial` (`MeshDepthMaterial`) carrying the same `uRise` patch; squares as `Points`, opacity and size from `squares`; links as `LineSegments` from each square point to its building's vertex mean, drawn length = `links`. One `DirectionalLight` with `castShadow`, `PCFSoftShadowMap`, shadow map 2048, shadow camera fitted to the data extent; hemisphere fill light. Post: `EffectComposer` with `N8AOPass` (follow the n8ao README for pass order), then `OutputPass`. Fixed oblique `PerspectiveCamera` close to the render's view; `renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))`; `resize()` reads the canvas's client size and re-renders.

- [ ] **Step 1: Write the failing tests** (node, no WebGL):

```js
const unitSquare = { distP95: 100, ringStart: Uint32Array.of(0, 4), xy: Int32Array.of(0,0, 100,0, 100,100, 0,100),
  height: Uint16Array.of(50), nearest: Uint16Array.of(0), dist: Uint16Array.of(50), squareXY: Int32Array.of(0, 0) };

test('buildingGeometry: one square building', () => {
  const g = buildingGeometry(unitSquare);
  assert.equal(g.getAttribute('position').count, 30);       // roof 2 tris + 4 walls x 2 tris
  assert.equal(g.getAttribute('aHeight').array[0], 5);       // 50 dm
  assert.equal(g.getAttribute('aDist').array[0], 0.5);
});

test('buildingGeometry: roof up, walls outward', () => {
  const g = buildingGeometry(unitSquare), p = g.getAttribute('position'), n = g.getAttribute('normal');
  for (let i = 0; i < p.count; i += 3) {
    if (Math.abs(n.getY(i)) > 0.5) { assert.ok(n.getY(i) > 0.99); continue; }   // roof
    const cx = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3 - 5;              // centre x = 5 m
    const cz = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3 + 5;              // centre z = -5 m
    assert.ok(n.getX(i) * cx + n.getZ(i) * cz > 0);
  }
});

test('createHero without WebGL2', () => {
  assert.throws(() => createHero({ getContext: () => null }, unitSquare, '#e5d9cc'), /WebGL2 unavailable/);
});
```

- [ ] **Step 2: Run** `node --test src/lib/hero/scene.test.mjs`. Expected: FAIL.
- [ ] **Step 3: Implement** `scene.mjs`.
- [ ] **Step 4: Run** `npm test`. Expected: PASS.
- [ ] **Step 5: Commit** `package.json package-lock.json src/lib/hero/scene.mjs src/lib/hero/scene.test.mjs` — `feat(hero): Three.js scene with rise, AO, squares, links and colour`.

### Task 5: Hero integration and browser check

**Files:**
- Modify: `src/components/home/Hero.astro`
- Modify: `docs/superpowers/plans/2026-12-08-cim-site/progress.md`

**Interfaces:**
- Consumes: `createHero`, `parseHeroData`, `stageValues`, `TOTAL`; data URL via `import dataUrl from '../../assets/hero/fortaleza.bin?url'`.

- [ ] **Step 1: Markup and style.** Inside `.render`, after the `Picture`: `<canvas class="hero3d" aria-hidden="true"></canvas>`, absolutely filling `.render` (same box as the image, so the framing rule follows the current layout on desktop and narrow screens), `opacity: 0`, `transition: opacity 0.6s`; `.hero3d.on { opacity: 1 }`. Parallax stays as is (it moves `.render`, canvas included).

- [ ] **Step 2: Script.** Unless reduced motion matches: on `load`, dynamic-import `scene.mjs`, `data.mjs`, `timeline.mjs`, fetch the data, `createHero(canvas, data, <--cim-panel computed>)`, add `.on`, run `requestAnimationFrame` calling `update(stageValues(elapsed))` until `elapsed > TOTAL`, then stop. A `ResizeObserver` on `.render` calls `resize()`. Any error: `canvas.remove()`, nothing else.

- [ ] **Step 3: Gate** `npm test && npm run build`. Expected: both pass. The three/n8ao chunk lives in its own file under `dist/_astro/`; record its gzip size.

- [ ] **Step 4: Browser check** on the built site (memory: preview serves the build), at 1440×900, 1280×720 and 375×812, on `/pt-br/` and `/en/`:
  - screenshots at about 1 s, 3 s (mid-rise: shadows short, not full-height), 6 s, and after 9 s;
  - the title and CTA are never covered by tall buildings or links;
  - final colours run the same way as the static render (fix `RAMP` order if not);
  - `read_console_messages` shows no errors;
  - reduced motion: Playwright `browser_emulate_media` with `reducedMotion: 'reduce'`, reload; the canvas never gets `.on` and no three chunk is requested.

- [ ] **Step 5: Owner review on the local site.** Show the screenshots; tune timings in `STAGES` or the camera only on the owner's notes.

- [ ] **Step 6: Commit** `src/components/home/Hero.astro` — `feat(home): animated 3D hero over the static render`; then tick Tasks 1–5 in `progress.md` with SHAs and commit it.
