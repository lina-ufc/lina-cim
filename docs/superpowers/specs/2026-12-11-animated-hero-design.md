# Animated 3D hero — design

Date: 2026-12-11. Status: approved by the owner, 2026-12-11. Amends
[`2026-12-08-site-layout-design.md`](2026-12-08-site-layout-design.md) on the home hero only.

## 1. Intent and why

The home hero shows a static render of Fortaleza (`src/assets/render-fortaleza.png`): buildings
coloured by distance to the nearest public square. The render shows the end of an analysis but not
how it was made. The site teaches City Information Modeling as a data-centred process, so the hero
should show that process: data on the ground, a model built from it, a question asked of it, and an
answer drawn on it. The theme is **how CIM data becomes analysis**.

## 2. The sequence

One scene, played once on load, then held on its last frame.

| # | Stage | What the visitor sees |
| --- | --- | --- |
| 1 | Footprints | Building outlines drawn flat on the ground. |
| 2 | Volumes | Buildings rise to their heights as white volumes, with a soft sun shadow and ambient occlusion. |
| 3 | Squares | Public squares appear as points. |
| 4 | Links | A line grows from each square to every building whose nearest square it is. |
| 5 | Colour | Buildings fade from white to the distance ramp (the render's colour logic and palette). |

Target length about 8 to 10 seconds in all. Stages overlap slightly so the sequence reads as one
motion. Timings are tuned during implementation and live in one constant table.

## 3. Framing

The camera is fixed and oblique, close to the render's view. The model sits so the title keeps its
space: model to the lower left and centre on desktop, the title in the upper right as today. On
narrow screens the copy comes first and the model sits below it, as the current layout already does.
The caption and colour ramp in `p.credit` stay.

## 4. Technology

**Three.js**, loaded as an ES module only when the hero is on screen.

- Buildings: one merged extruded mesh, with a per-vertex height factor driven by one animated uniform
  (stage 2) and a per-vertex colour blend driven by a second uniform (stage 5).
- Shadows: one directional light with soft shadows (PCF soft).
- Ambient occlusion: the N8AO post-processing pass.
- Footprints: line segments on the ground plane. Squares: points. Links: line segments whose drawn
  length grows with a uniform.
- Pixel ratio capped at 1.5 to keep phones cool.

Rejected: d3.js (no 3D renderer), deck.gl (no ambient occlusion, rougher shadows, heavier, built
around map tiles), Babylon.js (heavier, nothing gained here).

Expected cost: about 170 KB of compressed script plus the data file (§5).

## 5. Data

### 5.1 Source

Data comes from the course database `carcara_curso` (schema `fortaleza`, SRID 31984), not from a
hand-made file. The owner cleared the geometry for the browser on 2026-12-11.

- Buildings: `fortaleza.edificacoes` (footprint; height in `altura`, metres, present on every row).
- Neighbourhoods: `fortaleza.bairros`, used only to clip the extent.
- Public squares: not in the course today. They are added as a new course table
  `fortaleza.pracas` from the URBIFOR 2019 layer "Praças e Áreas Verdes - Praças de Fortaleza"
  (Fortaleza em Mapas; 484 polygons, reprojected to EPSG:31984, attributes `nome`, `nome_pop`,
  `bairro`, `area`), through
  `tools/setup_course_db.py` in the carcara repo (committed there, per the two-repo rule). The table
  is useful to the course on its own. Pieces sharing a name and neighbourhood (the four quadrants of
  Praça Portugal) are one square; its name is `nome_pop`, else `nome`, with the placeholders
  "sem informação" and "Sem Denominação" read as no name. A square's point is `ST_PointOnSurface`.

### 5.2 Extent

Only the part of the city the render shows. Buildings whose point-on-surface falls inside these
five neighbourhoods (owner's choice, 2026-12-11): Meireles, Mucuripe, Varjota, Papicu, Cais do
Porto.
Squares inside the same neighbourhoods, plus any square outside them that is the nearest square of
some building inside, so no link points off the model.

Measured on 2026-12-11: Cais do Porto 8,646, Meireles 7,284, Papicu 5,917, Mucuripe 3,054,
Varjota 1,809; total 26,710 buildings. Vicente Pinzón (17,955) and Praia do Futuro (7,773, mostly
low-rise, about 5 m on average) were dropped to keep the file small. The budget is 30,000
buildings.

### 5.3 Export

A Python script in the lina-cim repo, run in the `carcara` conda env, reads PostGIS and writes one
data file into the site's assets. The site never queries the database; the file is rebuilt only when
the script is run again.

The script computes in PostGIS:

- each building's footprint (exterior ring) and height;
- each building's nearest square and the distance to it (`<->` KNN, then `ST_Distance`);
- coordinates relative to a local origin at the extent's centre, rounded to decimetres, so the file
  carries small integers and Three.js never sees projected coordinates.

The file is binary: a small JSON header (counts, origin, distance range) followed by typed arrays
(Int16 or Int32 vertex coordinates in decimetres, ring offsets, heights, nearest-square index,
distance). Target under 1 MB compressed; the export script prints the raw and gzip sizes.

The script reads its connection from `~/.pgpass` / `~/.pg_service.conf`, never from the repo. It
sets `jit=off` on the session: spatial queries on the lab server crash with JIT on (`failed to load
summary ".../postgis-3.index.bc"`).

## 6. Loading and fallbacks

- The static render stays in the page as the first paint (it is the LCP image today) and as the
  fallback.
- After the page's `load` event (the hero is always the first screen) and when WebGL2 is available,
  the script and data load; the canvas fades in over the render and the sequence starts at stage 1.
- `prefers-reduced-motion: reduce`: the script is not loaded; the render stays.
- No WebGL, or a load error: the render stays; nothing is shown to the visitor about the failure.
- The existing parallax stays: it moves the `.render` box, which holds both the render and the
  canvas (amended 2026-12-11 while writing plan 13).

## 7. Verification

- The project gate `npm test && npm run build` passes.
- One test checks the data file: arrays parallel in length, every link ends at a square in the
  file, building count inside the §5.2 budget, compressed size under 1 MB.
- Browser check on the built site: the sequence plays, the title is never covered at desktop and
  phone widths, the reduced-motion path shows the render, and the page has no console errors.

## 8. Decisions

None open. Resolved on 2026-12-11: extent (five neighbourhoods, §5.2); database access (existing `~/.pgpass` entry, user `eugenio_moreira`);
heights (`altura`); squares source (URBIFOR 2019, chosen by the owner on 2026-12-11 over SEFIN `PRACAS_2023`, whose
polygons split each square into fragments).

## 9. Out of scope

Camera interaction (orbit, zoom), replay controls, other cities, other analyses, and any change to
Carcará.
