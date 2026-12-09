# 07 icon extraction (Task 1, phase A)

Scratch dir (throwaway): `/private/tmp/claude-501/s/188302510027/scratchpad/icons/` (art-NN.svg x44, scores.json, contact sheets, match.mjs, sheet.mjs). Committed in carcara as `0f72db8` (icons, exporter) and `0c128e7` (logos).

## Commands

```bash
# source: Drive CARCARA/ARQUIVOS DE SISTEMA/ícones e identidade visual/ícones_clusters.ai, copied once to clusters.ai
for n in $(seq 1 44); do pdftocairo -svg -f $n -l $n clusters.ai art-$(printf %02d $n).svg; done
node match.mjs        # sharp (lina-cim node_modules): art SVG density 600 -> 24x24, bundle icon.png 24x24, both flattened on white, greyscale; score = mean abs pixel diff (0-255); greedy best-first, one artboard per component
node sheet.mjs 15     # flag threshold 15; contact-sheet.png + unused-sheet.png
```

## Notes

- 44 SVGs exported. Sizes 1.1-30.5 KB (brief expected 2-8 KB); viewBox mostly 0 0 86.25 86.25 (a few 85.9-86.56 tall); art-44 has an inner 15x15 viewBox.
- Flag rule: score > 15 (clear gap in sorted scores: 12.3 then 17.3), or runner-up artboard within 10% of best score. Runner-up = best artboard other than the assigned one (may be assigned elsewhere).
- Contact sheet: `contact-sheet.png` (left = bundle icon at 24 px x4 nearest, right = chosen artboard; flagged = red). `unused-sheet.png` = the 12 unused artboards.
- Visual check: all 4 flagged rows look correct by eye (score high only from 24 px grid/line density differences). Watch: ScatterPlot -> 28 vs art-04 (runner-up 4.77 vs 4.15, near-duplicate scatter glyph); ValuesWithSpatialFilter -> 09 vs unused art-10; GeometriesWithSpatialFilter -> 07 vs unused art-08.

## Match table

| Component | Artboard | Score | Runner-up (art, score) | Flag |
|---|---|---|---|---|
| CRC_BuildingMeshes | art-24 | 6.46 | art-20, 27.96 |  |
| CRC_CircleToSVG | art-33 | 6.50 | art-34, 22.34 |  |
| CRC_ColorCalculator | art-42 | 7.85 | art-28, 33.45 |  |
| CRC_ConnectionString | art-02 | 7.78 | art-22, 49.75 |  |
| CRC_CreateShapefile | art-06 | 11.90 | art-03, 20.81 |  |
| CRC_CreateTable | art-27 | 17.30 | art-18, 55.03 | score |
| CRC_CurveDisplay | art-29 | 6.11 | art-26, 37.26 |  |
| CRC_FindCorrectionParameters | art-05 | 24.81 | art-25, 59.72 | score |
| CRC_GeometriesWithSpatialFilter | art-07 | 10.59 | art-14, 39.70 |  |
| CRC_GeometryEntities | art-03 | 11.93 | art-06, 20.97 |  |
| CRC_GrasshopperGeometryToWKT | art-40 | 9.92 | art-34, 41.37 |  |
| CRC_Heatmap | art-44 | 8.56 | art-20, 42.29 |  |
| CRC_Histogram | art-41 | 4.98 | art-28, 18.18 |  |
| CRC_IdentifyDuplicatePolylines | art-25 | 7.36 | art-26, 11.14 |  |
| CRC_LinePlot | art-43 | 4.47 | art-28, 13.39 |  |
| CRC_NurbsToSVG | art-30 | 7.54 | art-31, 28.54 |  |
| CRC_OffsetPython | art-22 | 5.70 | art-26, 8.91 |  |
| CRC_PointInsidePolygon | art-26 | 5.38 | art-22, 8.98 |  |
| CRC_PolylineToSVG | art-31 | 6.93 | art-35, 29.41 |  |
| CRC_QueryColumnNames | art-13 | 8.78 | art-14, 14.84 |  |
| CRC_QuerySchemaNames | art-11 | 7.66 | art-21, 36.70 |  |
| CRC_QueryTableNames | art-12 | 24.57 | art-44, 60.20 | score |
| CRC_QueryValues | art-14 | 7.08 | art-13, 12.90 |  |
| CRC_RunCommand | art-36 | 12.19 | art-37, 17.63 |  |
| CRC_RunQuery | art-37 | 12.34 | art-36, 18.09 |  |
| CRC_SQLComposer | art-38 | 10.34 | art-42, 53.58 |  |
| CRC_SaveSVG | art-35 | 7.04 | art-26, 29.42 |  |
| CRC_ScatterPlot | art-28 | 4.15 | art-04, 4.77 |  |
| CRC_SortByContainer | art-23 | 12.32 | art-22, 44.21 |  |
| CRC_TextToSVG | art-34 | 6.81 | art-33, 21.93 |  |
| CRC_ValuesWithSpatialFilter | art-09 | 18.85 | art-10, 31.19 | score |
| CRC_WKTtoGrasshopperGeometry | art-39 | 9.93 | art-34, 42.75 |  |

Flagged: 4 (threshold 15).

Unused artboards (12): art-01, art-04, art-08, art-10, art-15, art-16, art-17, art-18, art-19, art-20, art-21, art-32.

## Owner confirmations

2026-12-09: owner approved all 32 matches as tabulated above (including the 4 flagged rows; ScatterPlot = art-28, not art-04). No corrections.

Mono head approval (brand): crown fill-opacity .7, tone-based eye.
