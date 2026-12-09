# Carcará essay — fact sheet, chapters 2 and 3

Source repo: `/Users/eugenio/Developer/carcara` (branch `master`, last commit `766031e`, 2026-12-09). All paths below are relative to that repo unless absolute. Anchors are `path:line`. Facts checked by reading code; where a number or SQL was produced by running the code with a stubbed DB connection, the bullet says "generated". Nothing here was run against a live database.

Plugin version: `pyproject.toml` = `0.5.0-beta.4`; `release/version.txt` = `0.5.0-beta.4`; `docs/components.json` `pluginVersion` = `0.5.0-beta.4`. Tests: 455 passed, 1 skipped (`pytest tests -q`, 0.45 s).

---

# Chapter 2 — As consultas

## 2.0 Shared plumbing (applies to every query component)

- Every DB component takes `CString` + `CToggle`; nothing runs unless `CToggle` is true. Default report text: `"Set 'CToggle' to True to execute"`. `build/components/CRC_QuerySchemaNames/code.py:47-49`.
- `CString` is a libpq-style string `host=… port=… dbname=… user=… password=<base64>`. `release/crc_modules/db/connection.py:19-23`. Password is base64, "obfuscation, not encryption". `db/connection.py:7`; `CLAUDE.md:156`, `CLAUDE.md:467`.
- `connect(cstring)` opens a new psycopg2 connection per call, `connect_timeout=5`. `db/connection.py:44-50`. Each run opens and closes its own connection (`finally: conn.close()`). `db/query.py:26-34`.
- `CRC_ConnectionString` has only `database`, `port`, `CToggle` as wired inputs; host, user, password come from a modal Eto dialog. `build/components/CRC_ConnectionString/code.py:22,62-73`; inputs from its `metadata.json`. Outputs `CString`, `ok`, `report`.
- Every query component has a `queries` output: the SQL actually executed, joined as `-- query 1\n<sql>\n\n-- query 2 …`. `build/components/CRC_QueryValues/code.py:75`. The `sql_log` list is threaded through `detect_*` and `get_*` functions; for those it stores `cur.mogrify(sql)` (the SQL with literals already substituted). `db/spatial_query.py:28-29`, `:167-168`.
- Quoting helpers:
  - `_quote_literal`: wraps in single quotes, doubles embedded `'`. `db/query.py:8-10`.
  - `_quote_identifier`: wraps in double quotes, doubles embedded `"`. `db/query.py:13-15`.
  - Comment: "Identifiers and literals are escaped locally — no connection needed to compose." `db/query.py:89`.
  - The detect_* helpers and writer use `psycopg2.sql.Literal` / `Identifier` instead. `db/spatial_query.py:14-23`; `db/writer.py:24-32`.
  - Exception: `get_geometries` and both spatial-filter getters build identifiers with plain f-strings `"{schema}"."{table}"`, without escaping embedded double quotes. `db/spatial_query.py:158-160`, `:216-218`, `:273-275`. (Observation, not a documented decision.)
- Each GH `code.py` repeats the same four helpers `_unwrap`, `_in_item`, `_in_list`, `_in_tree` (positional input readers). `build/components/CRC_QuerySchemaNames/code.py:20-41`. The repo's own backlog lists this duplication in all 32 bundles. `docs/improvements.md` item 1.

## 2.1 The browsing chain (schema → table → column → values)

All four live in subcategory `02.Queries`, `exposure` 2 (primary row of the toolbar). From each `metadata.json`.

| Component | Nick | Inputs | Outputs | componentVersion / date |
|---|---|---|---|---|
| `CRC_QuerySchemaNames` | QS | `CString`, `CToggle` | `schemas`, `report`, `queries` | 0.5-02 / 2026-12-09 |
| `CRC_QueryTableNames` | QT | `CString`, `CToggle`, `schema` | `tables`, `report`, `queries` | 0.5-02 / 2026-12-09 |
| `CRC_QueryColumnNames` | QC | `CString`, `CToggle`, `schema`, `table` | `columns`, `types`, `report`, `queries` | 0.5-02 / 2026-12-09 |
| `CRC_QueryValues` | QV | `CString`, `CToggle`, `schema`, `table`, `column`, `nullReplacement` (nick `N`) | `rows`, `columns`, `report`, `queries` | 0.5-02 / 2026-06-18 |

### Schemas
- Function `_list_schemas()` returns this SQL (`db/query.py:53-61`):
  ```sql
  SELECT schema_name
  FROM information_schema.schemata
  WHERE schema_name NOT IN ('pg_catalog', 'information_schema', 'pg_toast')
    AND schema_name NOT LIKE 'pg_%'
  ORDER BY schema_name;
  ```
- Excluded: `pg_catalog`, `information_schema`, `pg_toast`, and anything starting `pg_`. `public` is NOT excluded (so PostGIS tables in `public`, and `topology`/`tiger` schemas if installed, appear). `db/query.py:58-59`.
- Component output `schemas` = first column of each row; report `"OK – N schemas"`. `build/components/CRC_QuerySchemaNames/code.py:51-55`.

### Tables
- `_list_tables(schema)` (`db/query.py:64-72`):
  ```sql
  SELECT table_name
  FROM information_schema.tables
  WHERE table_schema = 'fortaleza'
    AND table_type = 'BASE TABLE'
  ORDER BY table_name;
  ```
  (`'fortaleza'` is the `_quote_literal` output for the schema argument.)
- `BASE TABLE` only: views and foreign tables are not listed. `db/query.py:70`. Note: PostGIS `geometry_columns` itself is a view, so it is hidden by this filter.

### Columns
- `_list_columns(schema, table)` (`db/query.py:75-83`):
  ```sql
  SELECT column_name, data_type
  FROM information_schema.columns
  WHERE table_schema = 'fortaleza'
    AND table_name = 'edificacoes'
  ORDER BY ordinal_position;
  ```
- Outputs two parallel lists: `columns` (names) and `types` (`data_type`). For a PostGIS geometry column `data_type` is `USER-DEFINED` in information_schema (PostgreSQL behaviour; UNVERIFIED against the course DB). The geometry detector uses `udt_name` for this reason. `db/spatial_query.py:18`.
  - `build/components/CRC_QueryColumnNames/code.py:53-59`.

### Values
- The component calls `query_values(...)`, not `_query_values_sql`. `build/components/CRC_QueryValues/code.py:18,63`.
- `column` input accepts a comma-separated list: `cols = [c.strip() for c in str(col_int).split(",")]`. `build/components/CRC_QueryValues/code.py:59`. So the "Values" component can fetch several columns in one call, though `metadata.json` description says "a single column" (`build/components/CRC_QueryValues/metadata.json`, `description`). Mismatch between description and code.
- Required inputs: schema, table, column; otherwise `ValueError("schema, table, and column are required")`. `code.py:56-57`.
- SQL assembly in `query_values` (`db/query.py:107-138`):
  1. Plain: `SELECT "altura", "uso" FROM "fortaleza"."edificacoes"` (`:126-128`).
  2. If `null_val != ""`: each column becomes `CASE WHEN "col" IS NULL THEN '<N>' ELSE "col"::text END`. The cast to text makes the literal and the column share one type. `db/query.py:118-124`.
  3. ORDER BY: `detect_primary_key(...)` or, failing that, `detect_first_column(...)`. `db/query.py:130-133`. If neither exists, no ORDER BY.
- Generated example (stub DB, PK `gid`, schema `fortaleza`, table `edificacoes`, columns `altura`, `uso`, N = `N/D`):
  ```sql
  SELECT CASE WHEN "altura" IS NULL THEN 'N/D' ELSE "altura"::text END, CASE WHEN "uso" IS NULL THEN 'N/D' ELSE "uso"::text END FROM "fortaleza"."edificacoes" ORDER BY "gid"
  ```
- What `N` does: `null_val = N_int if N_int else ""`. `build/components/CRC_QueryValues/code.py:60`. Empty or unwired `N` = no replacement; NULLs then reach Grasshopper as the string `"None"` because every value goes through `str(val)`. `code.py:71`. (Inference from `str(None)`; not run in Rhino.)
- Side effect of the CASE form (inference from PostgreSQL naming rules): unaliased `CASE` columns come back named `case`, so the `columns` output would read `case` when `N` is set. UNVERIFIED, no live DB.
- Limit: there is NO limit input on the component. `_query_values_sql(schema, table, column, null_val="", limit=None)` has a `limit` argument that appends `LIMIT n` (`db/query.py:86,101-102`), but this function is not called anywhere (grep over release/, build/, tests/ finds only its definition). Dead code. Generated output of that helper: `SELECT CASE WHEN "altura" IS NULL THEN 'sem dado' ELSE "altura"::text END FROM "fortaleza"."edificacoes" LIMIT 10`.
- Output shape: a DataTree, one branch per row (`GH_Path(i)`), items = column values in order, all as strings. `code.py:65-72`. Report `"OK – N rows, M columns returned"`. `code.py:74`.
- `RunQuery` by contrast transposes: one branch per column. `build/components/CRC_RunQuery/code.py` (comment "Transpose row-major result to column-major DataTree"; branch i = column i). Different tree orientation between the two components.

## 2.2 Geometry read: `CRC_GeometryEntities`

Nick `GeoEnt`, `02.Queries`, exposure 4, v0.5-02 / 2026-06-18. Inputs: `CString`, `CToggle`, `schema`, `table`, `Cx`, `Cy` (text). Outputs: `geometry`, `primaryKeys`, `report`, `queries`. `build/components/CRC_GeometryEntities/metadata.json`; `code.py:47-55`.

- Geometry column detection (`detect_geometry_columns`, `db/spatial_query.py:11-35`): reads `information_schema.columns`, filtering `udt_name IN ('geometry', 'geography')`, `ORDER BY ordinal_position`:
  ```sql
  SELECT column_name
  FROM information_schema.columns
  WHERE table_schema = 'fortaleza' AND table_name = 'edificacoes'
    AND udt_name IN ('geometry', 'geography')
  ORDER BY ordinal_position
  ```
  - `detect_geometry_column` = first of those. `db/spatial_query.py:38-42`. A table with several geometry columns uses only the first; the component's report lists all detected ones (`geom columns detected: …`). `code.py:104-113`.
  - NOTE: `CLAUDE.md:217` and `CLAUDE.md:695` say detection goes through the PostGIS `geometry_columns` view. The code uses `information_schema.columns` instead. Doc and code disagree; code is the truth. A table whose geometry column lives behind a view or a non-geometry type would not be found.
  - On any error the detect_* helpers swallow the exception and return `[]` / `None`. `db/spatial_query.py:34-35`, `:73-74`, `:101-102`. This departs from the CLAUDE.md rule "raise on failure" (`CLAUDE.md:~151`); the caller then raises `ValueError("No geometry column found for …")`. `db/spatial_query.py:141-142`.
- Primary key detection (`detect_primary_key`, `db/spatial_query.py:45-74`):
  ```sql
  SELECT kcu.column_name
  FROM information_schema.table_constraints tc
  JOIN information_schema.key_column_usage kcu
    ON tc.constraint_name = kcu.constraint_name
   AND tc.table_schema = kcu.table_schema
  WHERE tc.constraint_type = 'PRIMARY KEY'
    AND tc.table_schema = 'fortaleza'
    AND tc.table_name = 'edificacoes'
  LIMIT 1
  ```
  `LIMIT 1`: for a composite key only one column is used.
- First-column fallback (`detect_first_column`, `db/spatial_query.py:77-102`): `… ORDER BY ordinal_position LIMIT 1`.
- ORDER BY rule: `order_col = pk_col or first column`; `ORDER BY "<order_col>"`. `db/spatial_query.py:148-149`. If there is no PK, the select list returns `NULL` in the PK slot but still orders by the first column. `:150-153`. Purpose: keep geometries and keys parallel across runs and across components (the values component uses the same rule, so branch i matches branch i).
- `where` parameter: `get_geometries(..., where=None, ...)` accepts raw SQL that is pasted after `WHERE`. `db/spatial_query.py:130,155`. `CRC_GeometryEntities` does not expose it (call at `code.py:70` passes only cx, cy, sql_log). So `where` is library-only.
- `srid` parameter: accepted by `get_geometries` but only forwarded to `_build_geometry_expr`, which ignores it. `db/spatial_query.py:105-107,131,146`. No SRID is used on the read path (the DB geometry keeps its stored SRID). SRID matters only for the filter polygon (`ST_GeomFromText(wkt, srid)`) and for writes.
- Generated example SQL (illustrative; stub DB with geometry column `geom`, PK `gid`; schema `fortaleza`, table `edificacoes`, Cx `550000`, Cy `9580000`):
  ```sql
  SELECT ST_AsText(ST_Translate("geom", -550000, -9580000)), "gid"
          FROM "fortaleza"."edificacoes"

          ORDER BY "gid"
  ```
  The empty line is the unused `WHERE` slot (`where_clause` empty). Template at `db/spatial_query.py:157-162`.
- Multipart handling happens in the component, not in SQL: each row's WKT is converted by `wkt_to_rhino(wkt)`; if it returns a list (MULTIPOLYGON, MULTILINESTRING, MULTIPOINT, GEOMETRYCOLLECTION), every member is added to the SAME branch `GH_Path(i)` and the row's PK is added once per member on the same branch path. `build/components/CRC_GeometryEntities/code.py:81-88`. So `geometry` and `primaryKeys` trees stay parallel branch by branch, with PK repeated per member.
  - `wkt_to_rhino`: Point → `Point3d`; LineString → `PolylineCurve`; Polygon → list of curves, exterior ring first, then each interior ring (holes) as separate closed `PolylineCurve`s; MultiPolygon → all rings of all members flattened into one list. `release/crc_modules/rhino/wkt_conversion.py:78-105`. Z defaults to 0. `:10`. Rings are closed if first ≠ last. `:61-65`.
  - A single Polygon with holes therefore also yields a list, so a building with a courtyard puts 2 curves on its branch.
  - `split_multipart_wkt` exists in `release/crc_modules/geometry/wkt.py:27-34` (shapely `.geoms` split) but the query components do not call it; they use `wkt_to_rhino`. UNVERIFIED who else calls it (not searched).
- Report counts: rows, geometries built, null WKT, unconvertible (+ sample of the first failing WKT, 60 chars), geometry columns detected. `code.py:104-115`. Null geometry rows add the PK (if any) but no geometry. `code.py:76-80`.
- Dependencies: `# r: psycopg2-binary, shapely` directive. `code.py:2`.

## 2.3 Spatial filters

### `CRC_GeometriesWithSpatialFilter` (nick `Geo_SptFlt`, exposure 4, v0.5-02 / 2026-06-18)
- Inputs, in order (`metadata.json`): `CString`, `CToggle`, `schema`, `table`, `spatialFilter` (list of GH geometry, "all polygons dissolved into a single mask"), `srid` (int, default 4326), `function` (int: 0 = ST_Intersects, 1 = ST_Contains), `Cx`, `Cy`. Outputs `geometry`, `primaryKeys`, `report`, `queries`.
- Defaults: `srid` 4326; `function` 0 (also any falsy). `func = int(fn_int) if fn_int else 0`. `build/components/CRC_GeometriesWithSpatialFilter/code.py` (mapping at lines 47-58 of the file; `srid_val`/`func` set right after the empty-input checks).
- Each filter geometry → WKT via `rh_geometry_to_wkt` (Point, Line, Polyline/PolylineCurve, generic Curve, Brep first-face outer loop, Mesh outline). Closed polylines become `POLYGON`, open ones `LINESTRING`; Z written only when nonzero. `release/crc_modules/rhino/wkt_conversion.py:129-214`. A `System.Guid` input (ghdoc hint) is resolved through `sc.doc.Objects.Find`. `:140-142`.
- Predicate builder `_build_spatial_filter_expr` (`db/spatial_query.py:110-121`):
  - All filter WKTs are unioned into one mask: `ST_Union(ARRAY[ST_GeomFromText('<wkt1>', srid), ST_GeomFromText('<wkt2>', srid), …])`.
  - The mask is pushed to projected coordinates with `+Cx, +Cy` via `translate_expr(..., "to_projected")`.
  - `func == 0` → `ST_Intersects(<geom_col>, <mask>)`. Else → `ST_Contains(<mask>, <geom_col>)` (mask first: features fully inside the mask).
  - Only 0 and "anything else" are distinguished; `1` is the documented value, `2`, `-1`, etc. also mean Contains. `db/spatial_query.py:119-121`.
- Generated example (two filter polygons, SRID 31984, func 1, same Cx/Cy; illustrative; geometry column `geom`, PK `gid`):
  ```sql
  SELECT ST_AsText(ST_Translate("geom", -550000, -9580000)), "gid"
          FROM "fortaleza"."edificacoes"
          WHERE ST_Contains(ST_Translate(ST_Union(ARRAY[ST_GeomFromText('POLYGON ((0 0, 100 0, 100 100, 0 0))', 31984), ST_GeomFromText('POLYGON ((200 0, 300 0, 300 100, 200 0))', 31984)]), 550000, 9580000), "geom")
          ORDER BY "gid"
  ```
  31984 here is only a placeholder SRID for the illustration (SIRGAS 2000 / UTM 24S); the filter polygons in the example are made up.
- Read path and filter path use opposite signs: results `-Cx,-Cy` (to local), mask `+Cx,+Cy` (to projected). `db/spatial_query.py:107`, `:118`. Docstring at `:190-195`.
- Tests: `test_func_parameter_chooses_predicate` (`tests/test_spatial_query.py:377`), `test_func_default_is_intersects` (`:400`), `test_multi_polygon_filter_uses_st_union` (`:423`).
- Doc/code mismatch: `CLAUDE.md:225-234` documents `filter_wkt: str` and `sql_filter: str = None` appended as `AND (sql_filter)`. Code takes `filter_wkts: List[str]` and `func: int`; there is NO `sql_filter` in any function or component. In `CRC_ValuesWithSpatialFilter/code.py` an input-mapping comment even calls input 8 "sqlFilter" while `metadata.json` names it `function`. Stale comment.

### `CRC_ValuesWithSpatialFilter` (nick `ValSptFlt`, exposure 4, v0.5-02 / 2026-06-18)
- Inputs: `CString`, `CToggle`, `schema`, `table`, `column`, `nullReplacement`, `spatialFilter` (list), `srid`, `function`, `Cx`, `Cy`. Outputs `values`, `primaryKeys`, `report`, `queries`.
- One column only (`str(col_int)`). SQL (generated, same stub, column `altura`, func 0, one polygon):
  ```sql
  SELECT "altura", "gid"
          FROM "fortaleza"."edificacoes"
          WHERE ST_Intersects("geom", ST_Translate(ST_Union(ARRAY[ST_GeomFromText('POLYGON ((0 0, 100 0, 100 100, 0 0))', 31984)]), 550000, 9580000))
          ORDER BY "gid"
  ```
  Template `db/spatial_query.py:272-277`.
- NULL replacement here happens in Python, not SQL: `if null_val != "" and val is None: val = null_val`; values stringified, `None` → `""`. `build/components/CRC_ValuesWithSpatialFilter/code.py` (loop "Output as DataTree: one branch per row"). Different mechanism from `QueryValues` (CASE in SQL).
- Output: one branch per row, parallel to `GeometriesWithSpatialFilter` because both order by the same PK/first column. Comment in code: "parallel to GeometriesWithSpatialFilter".
- Geometry is NOT returned; the geometry column is used only in the WHERE.

### Buffer / radius queries
- NO component or library function does buffer, radius or distance queries. `grep -rniE "buffer|ST_DWithin|radius"` over `release/crc_modules`, `build/components/*/code.py`, `*/metadata.json` finds only: SVG circle radius (`release/crc_modules/svg/export.py:109`), scatter dot radius (`release/crc_modules/viz/scatter.py:57`, `build/components/CRC_ScatterPlot/metadata.json`), and one shapely `pt.buffer(0)` inside containment (`release/crc_modules/geometry/containment.py:123`, a boundary-inclusion trick, not a query). `README.md` and `COMPONENTS.md` contain no "buffer". Answer: no.
- Way to get a buffer-like query today: draw the buffer in Rhino/Grasshopper (e.g. offset curve), feed it as `spatialFilter`. Also `RunQuery` with hand-written `ST_DWithin`. (Observation, not a documented recipe.)

## 2.4 Writing: `CRC_CreateTable` and `CRC_CreateShapefile`

Both `02.Queries`, exposure 8, v0.5-01 / 2026-06-17. Both destructive when `replaceTable` is true: default report text says "This operation is destructive if replace_table=True." `build/components/CRC_CreateTable/code.py:56`.

### CreateTable (`db/writer.py:231-320`, `create_table_with_data`)
- Inputs: `CString`, `CToggle`, `schema`, `table`, `columnNames` (list), `columnTypes` (list), `values` (tree, one branch per row), `idValues` (tree, one id per branch), `replaceTable` (bool). Outputs `affected`, `report`.
- `columnNames` and `columnTypes` must be the same length, else error. `build/components/CRC_CreateTable/code.py:66-72`. Each row branch must have as many values as declared columns. `:78-86`.
- A primary key is ALWAYS created (docstring "Always adds a primary key", `db/writer.py:240`). Strategy in `_resolve_pk` (`db/writer.py:138-193`):
  - `idValues` given, no `id` column declared → extra column `id integer PRIMARY KEY` (or `id text PRIMARY KEY` if any id fails `int()`), values inserted. `:151-175`.
  - `idValues` given and an `id` column already declared → that column is rewritten as `PRIMARY KEY`. `:159-167`; applied at `:263-269`.
  - no `idValues`, no `id` column → `id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY`; INSERT omits id. `:187-193`.
  - no `idValues` but an `id` column declared → `ValueError` telling the user to supply id_values or omit the column. `:179-186`.
  - The PK column is named literally `id`; the check is case-insensitive. `:148-149`.
- Column types are pasted as SQL fragments via `sql.SQL(typ)` — NOT quoted or validated, so `columnTypes` is trusted input (`"text"`, `"integer"`, `"double precision"`, `"varchar(50)"` …). `db/writer.py:262-273`. Names are quoted with `sql.Identifier`.
- Value coercion (`coerce_value`, `db/writer.py:99-131`): all GH values arrive as strings (`str(x)`; `None` → `""`, code.py:79). Blank/None → SQL NULL for every type. `integer/int/int4/int8/bigint/smallint/serial` → `int()`. `double precision/real/numeric/decimal/float/float4/float8` → `float()`. `boolean/bool` → true/t/1/yes, false/f/0/no, else `ValueError`. Everything else → `str`. Parenthesised arguments are stripped before matching (`varchar(255)` → `varchar`). Table of types at `:93-96`. Note: `float(raw)` here is for attribute values, not for Cx/Cy.
- Replace option: `replace_table` → `DROP TABLE IF EXISTS "schema"."table"` then `CREATE TABLE`, inside one connection and one `commit()`, so DROP+CREATE+INSERT is one transaction (psycopg2 default; inference: failure before commit rolls back the DROP). `db/writer.py:307-318`.
- Report: `"success: true\nRows Inserted: N"`; errors `"ERROR: …"`. `CRC_CreateTable/code.py:109,112`.
- Without `replaceTable`, an existing table makes `CREATE TABLE` fail and the error text is shown in `report`. (Inference from SQL semantics.)

### CreateShapefile (`db/writer.py:327-440`, `create_table_with_geometry`)
- Name is historical: it creates a PostGIS table, not a `.shp` file. Docstring: "CREATE PostGIS table with attribute columns + auto-detected geometry column". `build/components/CRC_CreateShapefile/code.py:1`.
- Extra inputs vs CreateTable: `geometry` (tree, `ghdoc` hint, one branch per row), `srid` (int, default 4326), `Cx`, `Cy`. `CRC_CreateShapefile/metadata.json`; `code.py:45-60`.
- Geometry column is ALWAYS named `geom`. `db/writer.py:353,383`. DDL: `geom geometry(<TYPE>, <srid>)`. `:383-386`.
- Checks: `geometry` tree must be non-empty (`code.py:72-73`); `values` and `idValues` branch counts must equal geometry branch count (`:89-95`, `:116-121`); an empty geometry branch raises (`:127-128`).
- Geometry type detection (`release/crc_modules/geometry/wkt.py`):
  - Per row, all geometries on a branch are merged by `combine_wkts`: 1 item as is; several of one base type → one MULTI* (flattening MULTIs); mixed base types → `ValueError`. `wkt.py:61-96`; call at `code.py:129-130`.
  - `detect_wkt_type(row_wkts)`: all rows must share one base type (POINT/LINESTRING/POLYGON); result is `MULTI<base>` if ANY row is multipart, else the single token. `wkt.py:99-116`.
  - `promote_to_multi`: if the column type is MULTI*, every single-part row is wrapped as a one-member MULTI*. `wkt.py:119-143`; `code.py:136-137`. GeometryCollection is unsupported (raises). `wkt.py:141-142`.
  - So the branch-per-row convention that `GeometryEntities` outputs (all members of a multipart on one branch) round-trips: several curves on one branch become one MULTIPOLYGON row.
- Translate to projected on insert: the INSERT value slot is `ST_Translate(ST_GeomFromText(%s, %s), <cx>, <cy>)`. `cx`, `cy` validated numeric text and embedded verbatim in SQL; WKT and SRID are bound parameters. `db/writer.py:401-402`; `:356-357`. Rows executed with `executemany`. `:435`.
- Also `insert_geometries` (`db/writer.py:46-86`) does the same add-back for an existing table, and `create_table` (`:14-43`) builds a table with a `geometry(type, srid)` column, but the current components use `create_table_with_geometry` / `create_table_with_data` only. UNVERIFIED whether `create_table`, `insert_geometries`, `insert_rows` are used by any component (not searched; treat as library-only).
- Report: `"success: true\nRows Inserted: N"`. `CRC_CreateShapefile/code.py:152`.
- Test file: `tests/test_writer.py` (19.1K).

## 2.5 False origin (coordinate correction)

- The problem, in the repo's words: projected coordinates (UTM, SIRGAS 2000, national grids) have eastings ~500 000 and northings ~9 500 000; Rhino/Grasshopper store floats and "lose precision at that magnitude — geometry jitters, snapping fails, booleans break." `CLAUDE.md:266-273`.
- The fix: a false origin `(Cx, Cy)` near the study area; read = `projected − (Cx, Cy)`, write = `local + (Cx, Cy)`. `CLAUDE.md:274-280`.
- Why text and never float: the shift is done inside PostGIS "at full numeric precision, and only the already-small *local* result is ever materialized in Rhino." `CLAUDE.md:283-285`. Hard rule: "never `float(Cx)` / `float(Cy)`". `CLAUDE.md:287`, repeated as agent rule 14 at `CLAUDE.md:729`.
- `validate_offset(value)`: `re.match(r'^-?\d+(\.\d+)?$', value)`; returns the same string, else `ValueError("Invalid offset: …")`. `release/crc_modules/utils/correction.py:6-10`.
  - Accepts: `0`, `-12`, `550000`, `550000.25`. Rejects: `+5`, `1e5`, `.5`, `5.`, empty, anything with spaces or SQL. Tests: `tests/test_correction.py:22-54` (including `test_validate_offset_scientific_notation_raises` at `:48` and `test_validate_offset_returns_str_not_float` at `:54`).
  - Python `re.match` with `$` also accepts a trailing newline (`"5\n"`), a known regex corner; UNVERIFIED whether any test covers it.
- `translate_expr(geom_sql, cx, cy, direction)` (`correction.py:13-24`):
  - `to_local` → `ST_Translate(<geom_sql>, -<cx>, -<cy>)`.
  - `to_projected` → `ST_Translate(<geom_sql>, <cx>, <cy>)`.
  - Any other direction → `ValueError`.
  - Quirk: a negative offset in `to_local` yields `--550000`, which PostgreSQL parses as a SQL comment start. Example Cx `-550000` → `ST_Translate(geom, --550000, …)`. UNVERIFIED against a live DB, and not covered by a test I found; flag as possible bug if the essay claims negative false origins are supported. Evidence: the f-string at `correction.py:21`.
- Where it is applied: read (`ST_AsText(ST_Translate(geom, -Cx, -Cy))`, `db/spatial_query.py:105-107`), filter mask (`+Cx, +Cy`, `:118`), write (`db/writer.py:402`). `CLAUDE.md:~290-312`.
- WKT converters are correction-free: `CRC_WKTtoGrasshopperGeometry` and `CRC_GrasshopperGeometryToWKT` do no shift, "Correction lives in exactly one layer — the SQL". `CLAUDE.md:~316-324`. Code: `wkt_to_rhino` and `rh_geometry_to_wkt` contain no Cx/Cy (`release/crc_modules/rhino/wkt_conversion.py`).
- Modeling (01) and Dataviz (04) components do not correct. `CLAUDE.md:~340`.
- `CRC_FindCorrectionParameters` (nick `FindCorr`, `03.Utilities`, exposure 2, v0.5-01 / 2026-06-17):
  - Inputs: `CString`, `CToggle`, `schema`, `table`, `column`, `value` (the last two optional). Outputs `Cx`, `Cy`, `report`.
  - `find_correction_parameters(...)` `correction.py:27-102`: detects the geometry column (`:48`), then runs
    ```sql
    SELECT ST_X(ST_Centroid("geom"))::text, ST_Y(ST_Centroid("geom"))::text
    FROM "schema"."table" WHERE "column" = %s LIMIT 1
    ```
    (identifiers via `psycopg2.sql.Identifier`, value bound with `%s`, `:58-72`), or the same without `WHERE` for "first row" (`:74-84`). No ORDER BY, so "first row" is whatever PostgreSQL returns first (not guaranteed stable). `correction.py:74-83`.
  - The `::text` cast makes the DB return the number as a string; the function returns `(str(row[0]), str(row[1]))` unchanged. `correction.py:99-100`. Never parsed.
  - The centroid is of the chosen row's geometry (a polygon centroid, not a table-wide extent centre).
  - No row / NULL → `ValueError("No row found in …")`. `:94-98`. Report `"OK — Cx=…, Cy=…"`. `build/components/CRC_FindCorrectionParameters/code.py` (mapping starts line 56).
  - Value given but column empty (or the reverse) falls back to first row silently: condition is `if column and value is not None`. `correction.py:58`. In the component, `val_arg = str(val_int) if val_int else None`. A value of `0` as a number would be falsy upstream; UNVERIFIED.
- Tests with mocked connection: `tests/test_correction.py:134-278` (verbatim text, parameters, fallback, empty result, geometry detected first).

## 2.6 RunQuery, RunCommand, SQLComposer

All `03.Utilities`, exposure 4, v0.5-01 / 2026-06-17.

- `CRC_RunQuery` (nick `RQ`): inputs `CString`, `CToggle`, `sql`; outputs `rows`, `columns`, `report`. Calls `run_query(cs, sql)` (`db/query.py:18-34`: `cur.execute`, `columns = [desc[0] …]`, `fetchall`, close). Result is transposed: one branch per column, each value `str()`-ed, `None` → `""`; `columns` tree has one name per branch. `build/components/CRC_RunQuery/code.py` ("Transpose row-major result to column-major DataTree"). Report `"OK – N rows, M columns"`. Requires `CString` and `sql`.
  - `run_query` on a non-SELECT with no result set would fail at `cur.description` being `None`. Inference from `[desc[0] for desc in cur.description]`, `db/query.py:30`.
- `CRC_RunCommand` (nick `RC`): inputs `CString`, `CToggle`, `sql`; output `report`. `run_command` executes, `conn.commit()`, returns `cur.rowcount` (`db/query.py:37-50`). Report `"success: true\nRows Affected: N"` or `"success: false\n<error>"`. `build/components/CRC_RunCommand/code.py` (lines ~57-60).
  - One statement, one commit; no separate dry-run.
- `CRC_SQLComposer` (nick `SQLComp`): inputs `sql` (template, item), `variables` (list), `values` (list); outputs `out`, `statement`, `report`. `variables` and `values` must have equal length. `build/components/CRC_SQLComposer/code.py` (lines ~48-60).
  - `compose(template, replacements)`: for each pair, `statement = statement.replace(str(placeholder), str(replacement))`; plain `str.replace`, applied in dict order. No quoting, no escaping; "the caller chooses placeholder tokens and is responsible for safe values". `release/crc_modules/utils/sql_composer.py:2-16`. Empty/blank template raises `ValueError`.
  - Because replacement is sequential, an earlier value that contains a later placeholder gets re-replaced. Observation from the loop at `sql_composer.py:13-14`.
  - Test: `tests/test_sql_composer.py`.
- Use pattern: `SQLComposer.statement` → `RunQuery.sql` (or `RunCommand.sql`). The `CLAUDE.md` text calls these the "engine / reuse pattern" (`CLAUDE.md:~700`).

---

# Chapter 3 — Por dentro

## 3.1 Package tree: `release/crc_modules` (line counts via `wc -l`)

Total 4 622 lines of Python across 30 files (`__init__.py` files are empty except `rhino/__init__.py`).

| Path | Lines | Role |
|---|---:|---|
| `db/connection.py` | 67 | build/parse CString, base64 password, `connect()`, `test_connection()` |
| `db/query.py` | 137 | `run_query`/`run_command`, SQL templates for browsing, quoting, `query_values` |
| `db/spatial_query.py` | 289 | geometry/PK detection, geometry read, spatial-filter reads |
| `db/writer.py` | 440 | CREATE TABLE, INSERT, type coercion, PK resolution, geometry write with false-origin add-back |
| `geometry/containment.py` | 133 | group points by containing polygon (SortByContainer) |
| `geometry/dash.py` | 49 | dash-pattern parser for CurveDisplay |
| `geometry/duplicates.py` | 169 | duplicate polyline detection by normalised signature |
| `geometry/polylabel.py` | 229 | interior point of a polygon (centroid, polylabel fallback) |
| `geometry/wkt.py` | 168 | WKT ↔ shapely, split/combine/promote multipart, type detection |
| `rhino/__init__.py` | 9 | warning: everything below needs Rhino 8, never imported by tests |
| `rhino/building_mesh.py` | 272 | footprint extrusion to meshes (BuildingMeshes) |
| `rhino/curve_display.py` | 78 | CurveDisplay helpers |
| `rhino/offset.py` | 65 | curve offset (OffsetPython) |
| `rhino/preview.py` | 354 | `PreviewPayload`: collects curves/meshes/3D text for SDK viewport drawing |
| `rhino/wkt_conversion.py` | 216 | `wkt_to_rhino` and `rh_geometry_to_wkt` |
| `svg/export.py` | 214 | SVG element string generators |
| `svg/save.py` | 73 | assemble SVG document and write file |
| `utils/color.py` | 603 | colour-space conversion and gradients (ColorCalculator) |
| `utils/correction.py` | 101 | false-origin validation, `translate_expr`, `find_correction_parameters` |
| `utils/sql_composer.py` | 15 | `compose()` placeholder replacement |
| `viz/_axes.py` | 66 | shared axis helpers |
| `viz/heatmap.py` | 207 | heatmap maths |
| `viz/histogram.py` | 194 | histogram maths |
| `viz/lineplot.py` | 225 | line chart maths |
| `viz/scatter.py` | 249 | scatter maths |

Sources: `wc -l release/crc_modules/*.py release/crc_modules/*/*.py`; roles from module docstrings (e.g. `release/crc_modules/rhino/__init__.py:1-5`, `release/crc_modules/viz/histogram.py:1-4`: "Pure-Python … no Rhino, no matplotlib").

- Largest files: `utils/color.py` (603), `db/writer.py` (440), `rhino/preview.py` (354).
- Database layer total: 67+137+289+440 = 933 lines. Rhino-dependent total (`rhino/`): 9+272+78+65+354+216 = 994 lines.
- Charts: viz/svg emit SVG strings with the stdlib, no matplotlib or svgwrite. `CLAUDE.md:~548`.
- The repo layout block in `CLAUDE.md:47-125` is partly stale (lists `geometry/` as wkt/polylabel/duplicates/containment; actual files also include `dash.py`; `rhino/` also includes `preview.py`, `wkt_conversion.py`). Use `ls` truth above.

## 3.2 Module vs toolbar group mismatches

Statement: "Module vs subcategory are independent." `CLAUDE.md:698-703`. Toolbar subcategory comes from `metadata.json`; code home comes from where the imports point.

- `CRC_ConnectionString`, `CRC_RunQuery`, `CRC_RunCommand`: code in `db/`, toolbar `03.Utilities`.
- `CRC_SQLComposer`: code in `utils/`, toolbar `03.Utilities`.
- `CRC_ColorCalculator`: code in `utils/color.py`, toolbar `01.Modeling`, SDK mode.
- `CRC_CurveDisplay`: toolbar `04.Dataviz`; core module `rhino/curve_display.py`; it was C# in the legacy plugin and is now Python SDK mode. `CLAUDE.md:701-702`. The build script still has a C# path (`code.cs` → `componentize_cs`) but no bundle currently has a `code.cs` (`ls build/components/*/code.cs` finds none). `tools/build_userobjects.py:185-193`.
- `CRC_FindCorrectionParameters`: code in `utils/correction.py` and calls into `db/spatial_query.py`, toolbar `03.Utilities`.
- Geometry-write `CRC_CreateShapefile` (and `CreateTable`): code in `db/writer.py`, toolbar `02.Queries` (not Utilities).
- Real counts per toolbar group from the 32 `metadata.json` files: 01.Modeling 6, 02.Queries 9, 03.Utilities 7, 04.Dataviz 10 (total 32). (`BuildingMeshes`, `ColorCalculator`, `IdentifyDuplicatePolylines`, `OffsetPython`, `PointInsidePolygon`, `SortByContainer`; `QuerySchemaNames`, `QueryTableNames`, `QueryColumnNames`, `QueryValues`, `GeometryEntities`, `GeometriesWithSpatialFilter`, `ValuesWithSpatialFilter`, `CreateTable`, `CreateShapefile`; `ConnectionString`, `FindCorrectionParameters`, `SQLComposer`, `RunQuery`, `RunCommand`, `GrasshopperGeometryToWKT`, `WKTtoGrasshopperGeometry`; `CurveDisplay`, `PolylineToSVG`, `CircleToSVG`, `NurbsToSVG`, `TextToSVG`, `Histogram`, `ScatterPlot`, `LinePlot`, `Heatmap`, `SaveSVG`.)
- `CRC_SRID` is a native Grasshopper value list, hand-built, shipped as a `.ghuser`, outside the componentizer. `CLAUDE.md:~680`. Not in `build/components/`. `release/userobjects/` holds 32 `.ghuser` files (the 32 built bundles). UNVERIFIED: whether `CRC_SRID.ghuser` is in that folder; `ls release/userobjects | wc -l` = 32 and the 32 bundles account for them, so it appears absent. Contradicts `CLAUDE.md` "ships in release/userobjects/". Check before claiming.

## 3.3 API contracts vs real code

Contract text: `CLAUDE.md:139-148`: no import side effects; explicit parameters; "Return tuples for multi-value results"; "Raise exceptions on failure: do not return None silently".

- Follows it: `run_query` returns `(rows, columns)` and lets psycopg2 errors propagate. `db/query.py:18-34`. `run_command` returns an int and raises. `:37-50`. `find_correction_parameters` returns `(Cx, Cy)` and raises `ValueError` on no row. `utils/correction.py:94-100`. `get_geometries` returns `(wkt_list, pk_list)`, raises `ValueError` without a geometry column. `db/spatial_query.py:140-142`.
- `validate_offset`, `translate_expr` are pure and raise `ValueError`. `correction.py:6-24`.
- Deviations:
  - `detect_geometry_columns`, `detect_primary_key`, `detect_first_column` catch every exception and return `[]`/`None`. `db/spatial_query.py:34-35,73-74,101-102`. A dead connection looks like "no geometry column".
  - `test_connection` returns `(ok, message)` and never raises (this is the documented signature). `db/connection.py:53-68`.
  - Spec docs list `get_geometries_with_spatial_filter(…, filter_wkt: str, …, sql_filter)` and `get_values_with_spatial_filter(…, columns: list[str], …)`; code has `filter_wkts: List[str]`, `func`, single `column`. `CLAUDE.md:222-246` vs `db/spatial_query.py:178-190,236-247`.
  - Contract says "all connection parameters passed explicitly". True: every function takes `cstring`; no globals. Import side effects: none (psycopg2 imports only).
  - Component rule "Never import Rhino or Grasshopper in code.py" (`CLAUDE.md:446`) is contradicted by every bundle: the template's `import Grasshopper` is how it finds `DefaultUserObjectFolder`. `build/components/CRC_QuerySchemaNames/code.py:5-8`. The rule in practice applies to `crc_modules`, not `code.py`. The template example in the same `CLAUDE.md` section does the same (`CLAUDE.md:416-424`).

## 3.4 The bundle (one component = one folder)

Layout: `build/components/CRC_<Name>/{metadata.json, code.py, icon.png, icon.svg}`; 32 folders. Example `build/components/CRC_QueryValues/` holds `code.py` 2.6K, `icon.png` 422B, `icon.svg` 3.9K, `metadata.json` 2.8K. `CLAUDE.md` lists only the first three files; `icon.svg` is required by the docs exporter (raises `FileNotFoundError` if missing). `tools/export_component_docs.py:35-40`.

`metadata.json` fields seen in `CRC_QueryValues/metadata.json`:
- `name` `QueryValues`, `nickname` `QV`, `category` `Carcara`, `subcategory` `02.Queries`, `description` (EN), `description_pt` (PT), `exposure` `2`, `componentVersion` `0.5-02`, `date` `2026-06-18`, `instanceGuid`, then `ghpython{ isAdvancedMode, marshalGuids, iconDisplay, inputParameters[], outputParameters[] }`.
- Each parameter: `name`, `nickname`, `description`, `description_pt`, `typeHintID`, `scriptParamAccess` (`item`/`list`/`tree`), `optional`.
- `exposure` is a GH_IO toolbar order value: 2 (primary) … 16 (obscure). Values in use: 2, 4, 8, 16. `CLAUDE.md:~635`. Examples: browse chain 2, `GeometryEntities` 4, `CreateTable` 8, `SaveSVG` 16.

`code.py` template (every procedural bundle, e.g. `build/components/CRC_QuerySchemaNames/code.py:1-18`):
- `# r: psycopg2-binary` (or `# r: psycopg2-binary, shapely`) first: Rhino 8 installs the package on first run. Line 2.
- Locates the library: `_carcara_path = os.path.join(Grasshopper.Folders.DefaultUserObjectFolder, "carcara")`, inserted at `sys.path[0]` if the folder exists. Lines 8-11. Comment: "Dynamically route to the user objects folder via the Grasshopper API". `__file__` is undefined because GHPython runs from an in-memory string. `CLAUDE.md:416-420`.
- Version stamp: `ghenv.Component.Message = "v{{component_version}}-{{date}}"` in try/except. Lines 13-16. Template tokens are substituted at build time. `CLAUDE.md:396-399`. The `{{date}}` token reads the metadata `date`, not the build clock.
- Then `from crc_modules.… import …`, the four positional-input helpers, an `INPUT MAPPING` comment, `if CToggle:` body in try/except that writes `report`. Error format `"ERROR: …"`.
- Inputs are read by position (`ghenv.Component.Params.Input[i].VolatileData`), "independent of name/nickname display" (comment, line 20), so users can rename nicknames freely.

Version scheme:
- Plugin release: `pyproject.toml` `[project] version` = `0.5.0-beta.4` (`pyproject.toml:3`).
- Component: `componentVersion` = `<release line>-<component counter>`, e.g. `0.5-02`; counter bumps once per change to that component; `date` set alongside. `CLAUDE.md:396-403`. Current spread across the 32 bundles: `0.5-01` (most) and `0.5-02` (BuildingMeshes, ColorCalculator, ConnectionString, the 4 browsing components, 3 geometry-query components).
- Before each deploy the agent must ask whether to bump either number. `CLAUDE.md:402-404`.

## 3.5 SDK / advanced-mode components (10)

From `metadata.json` `ghpython.isAdvancedMode == true` across all bundles:
`CRC_CircleToSVG`, `CRC_ColorCalculator`, `CRC_CurveDisplay`, `CRC_Heatmap`, `CRC_Histogram`, `CRC_LinePlot`, `CRC_NurbsToSVG`, `CRC_PolylineToSVG`, `CRC_ScatterPlot`, `CRC_TextToSVG`. Count: 10. (`CRC_SaveSVG` is procedural.) `CLAUDE.md:704-706`.

- Why: procedural scripts cannot override `DrawViewportWires` / `DrawViewportMeshes` / `get_ClippingBox`. SDK mode = a subclass of `ghpythonlib.componentbase.executingcomponent`, outputs returned from `RunScript`. `specs/sdk-components.md:1-20`.
- Why a separate builder: the upstream `componentize_cpy.py` writes the old GHPython schema that "silently ignores the SDK preview overrides"; SDK needs the new Rhino 8 Script-component schema (LanguageSpec Taxon `mcneel.pythonnet.python`, Version `3.9.10`, `ScriptComponentVersion=3`). `specs/sdk-components.md:35-48`.
- Build routing: `code.cs` → C# builder; `code.py` + `isAdvancedMode` → `componentize_py_sdk.create_python_sdk_ghuser`; else `componentize_cpy.create_ghuser_component`. `tools/build_userobjects.py:185-209`; `specs/sdk-components.md:52-60`.
- `PreviewPayload` (`release/crc_modules/rhino/preview.py:41`) accumulates curves with colour/weight/dash, vertex-coloured meshes, 3D text, and a lazily built bounding box; Rhino imports are deferred inside methods so the module can be read from plain Python (`preview.py:1-8`, `:53-61`). A non-empty clipping box is a documented gotcha (`CLAUDE.md:~358`; details in `specs/sdk-components.md`).
- Four SVG exporters and four chart renderers emit `svgCode` strings (stdlib string building) and also draw the preview; `CRC_SaveSVG` assembles strings and writes the file. `CLAUDE.md:~690`.

## 3.6 Build pipeline

- Run: `conda run -n carcara python tools/build_userobjects.py` (from repo root); output `release/userobjects/*.ghuser`, committed (`.gitignore:109` ignores `*.ghuser`, `.gitignore:113` un-ignores `release/userobjects/*.ghuser`). `CLAUDE.md:~495`.
- A `.ghuser` is a binary `GH_Archive`, not a zip; never handwritten. `CLAUDE.md:476-477`; `specs/ghuser-decoding.md`.
- Toolchain (`tools/build_userobjects.py`):
  - `pythonnet` (`import clr`) to call `GH_IO.dll`. `:123-128`.
  - `GH_IO.dll` found via explicit `--ghio`, `vendor/ghio/`, or the Rhino 8 install: Windows `C:\Program Files\Rhino 8\Plug-ins\Grasshopper`; macOS `/Applications/Rhino 8.app/Contents/Frameworks/RhCore.framework/Versions/A/Resources/ManagedPlugIns/GrasshopperPlugin.rhp`. `:18-25`, `:81-91`. `vendor/` currently holds only `componentizer/` (no `ghio/` folder), so the DLL is taken from the local Rhino install.
  - macOS: pythonnet is forced onto .NET `coreclr` (default would be mono); needs `brew install dotnet`, `DOTNET_ROOT` override. `:40-61`. GH_IO targets .NET Framework 4.8 and needs Rhino's own `System.Drawing.Common.dll`, `Eto.dll`, `System.Windows.Forms.Primitives.dll`, `System.Windows.Forms.dll` loaded first. `:27-35`, `:64-78`. Windows keeps the .NET Framework path unchanged. `:47-48`.
  - Componentizer vendored from `compas-dev/compas-actions.ghpython_components`, fetched 2026-06-09. `vendor/componentizer/VERSION.txt`. Files: `componentize_cpy.py`, `componentize_cs.py`, `componentize_py_sdk.py`, `icon_patch.py`, `VERSION.txt`.
  - `icon_patch.py` (Carcará local addition): writes the icon without `System.Drawing`, which on macOS "crashes outside a running Rhino". The PNG is stored as a byte array and the GH_IO item type code is flipped from 20 (ByteArray) to 37 (DrawingBitmap) after inflating the raw deflate stream. `vendor/componentizer/icon_patch.py:1-25`.
- Per-component failures are reported but the loop continues; exit code 1 if any failed. `tools/build_userobjects.py:181-223`.
- `tools/make_release.py` = build with `--clean --version <pyproject>` then writes `release/version.txt`. `tools/make_release.py:31-51`.

## 3.7 Tests

- 19 files in `tests/` (`ls tests | wc -l` = 19), 443 `def test_` functions by grep, 455 passed + 1 skipped by pytest (parametrisation accounts for the difference). Runtime 0.45 s.
- Config: `pyproject.toml:32-38`: `testpaths = ["tests"]`, `pythonpath = ["release"]` (so `import crc_modules.*` works without install), `norecursedirs` includes `release*`, `legacy-0.4.0-beta.2*`, `vendor*`, `build*`.
- Rhino-dependent package `crc_modules/rhino/` is excluded by convention: no test imports it (the only mention is a string inside a fixture, `tests/test_export_component_docs.py:96`), and its modules say "excluded from pytest" (e.g. `release/crc_modules/rhino/offset.py` docstring). There is no pytest ignore rule for it. Pure logic needed by tests was moved out (`geometry/dash.py` is the pytest-importable part of CurveDisplay: `release/crc_modules/rhino/curve_display.py` docstring).
- DB is mocked, never contacted. Pattern: `unittest.mock.patch` of `connect`, a `MagicMock` cursor with context-manager methods, `description` and `fetchall.return_value` set.
  - `tests/test_query.py:1` imports `patch, MagicMock, call`; helper `_mock_conn(rows, col_names)` at `tests/test_query.py:7-16`.
  - `tests/test_spatial_query.py:1,21-33` same pattern; SQL assertions like `test_sql_contains_st_as_text_and_translate` (`:267`), `test_read_path_uses_negative_offset_signs` (`:281`), `test_offset_values_appear_verbatim` (`:298`), `test_no_pk_path_returns_none_and_no_order_by` (`:313`), `test_with_pk_has_order_by` (`:329`).
  - `tests/test_correction.py:134-278` patches `connect` as `mock_connect`.
- Files: `test_brand_assets, test_color, test_connection, test_correction, test_dash, test_export_component_docs, test_identify_duplicates, test_point_inside_polygon, test_query, test_runquery_runcommand, test_sort_by_container, test_spatial_query, test_sql_composer, test_svg, test_viz_axes, test_viz_hist_line, test_viz_scatter_heat, test_wkt, test_writer`. Largest: `test_spatial_query.py` 35.1K, `test_writer.py` 19.1K, `test_color.py` 16.5K.
- No test touches Grasshopper component `code.py` files: the GH layer is untested by design. UNVERIFIED beyond the file list; `test_export_component_docs.py` parses bundles only as text.
- Test gate: `conda run -n carcara pytest tests/ -v`. `CLAUDE.md:~571`.

## 3.8 Install and deploy

- Deployable unit = whole `release/` folder: `crc_modules/` package + `userobjects/*.ghuser` + `version.txt`. `CLAUDE.md:512-516`. Copy only the `.ghuser` and you get `No module named 'crc_modules'`. `CLAUDE.md:~522`.
- Destination: `<UserObjects>/carcara/`. Windows `%APPDATA%\Grasshopper\UserObjects\carcara\`. macOS `~/Library/Application Support/McNeel/Rhinoceros/8.0/Plug-ins/Grasshopper (b45a29b1-4343-4035-989e-044e8580d9cf)/UserObjects/carcara/`. `tools/deploy.py:11-14,28-35`; `GH_PLUGIN_GUID` at `deploy.py:25`.
- `tools/deploy.py` (dev): wipes the destination then `shutil.copytree` of `release/` (ignores `__pycache__`, `*.pyc`, `.DS_Store`), removes a stale `carcara-modules/`, supports `--dest`. `deploy.py:38-59`. Restart Grasshopper after deploying.
- End users: `build/installer/carcara_setup_rev00.gh` (66.8K Grasshopper definition) with Python script `build/installer/install_carcara.py` (docstring "Version: 1.2.3", date 2026/06/16). `install_carcara.py:1-25`; README steps `README.md:48-52`.
  - Installer config: `GITHUB_REPO = "eugeniomoreira-iaud/carcara"`, `GITHUB_BRANCH = "master"`, zip URL `…/archive/refs/heads/master.zip`, version URL raw `release/version.txt`. `install_carcara.py:42-46`. NOTE: README download link points to `lina-ufc/carcara` (`README.md:49`) while the installer script points to `eugeniomoreira-iaud/carcara`; two different owners in the repo. Confirm which is canonical before citing a URL.
  - Flow (`install_carcara`, `:293-340`): download zip to `~/Downloads`, extract to a temp folder, take `<repo>-master/release`, zip-backup the current `carcara` folder with a timestamp (`backup_folder_as_zip`, `:223-239`), delete target and move the new `release` in (`replace_folder`, `:259-277`), roll back from the backup on error (`rollback_from_backup`, `:242-256`), clean temp files.
  - Version check: compares installed `version.txt` with the remote one; asks the user to confirm for update, reinstall, downgrade, or when the remote check fails (`check_if_should_proceed`, `:137-197`). Edge-triggered on `install` False→True (`:15`).
  - Cross-platform: uses `Grasshopper.Folders.DefaultUserObjectFolder` for the target. `:49-50`.
- Third-party deps are not installed by the installer: each bundle's first-line `# r: psycopg2-binary` / `# r: psycopg2-binary, shapely` makes Rhino 8's script engine install them on first run. `CLAUDE.md:~527`; `README.md:52`. Runtime requirements: `psycopg2-binary>=2.9`, `shapely>=2.0` (`pyproject.toml:11-13`). Required: PostgreSQL 14+ with PostGIS 3+, Rhino 8, CPython 3.11+. `CLAUDE.md:33-45`.
- `release/version.txt` = `0.5.0-beta.4`. Stamped by `make_release.py` from `pyproject.toml`. The installer reads the remote copy.

## 3.9 Docs export feeding the site

- `tools/export_component_docs.py` reads every `build/components/*/` bundle and writes `docs/components.json`. Command: `python tools/export_component_docs.py` (`--check` compares without writing, exits 1 if stale). `tools/export_component_docs.py:1-5,72-95`.
- JSON shape: `{"pluginVersion": "<pyproject version>", "components": [ … ]}`. `:62-65`. Each component: `id`, `name`, `nickname`, `subcategory`, `exposure`, `componentVersion`, `date`, `sdk` (bool from `isAdvancedMode`), `description{en,pt}`, `icon` (PNG as base64 data URI), `iconSvg` (inline SVG), `modules` (sorted list of `crc_modules.<x>` imports found by regex in `code.py`, e.g. QueryValues → `["db.query"]`), `inputs[]` (name, nickname, typeHint, access, optional, description{en,pt}), `outputs[]`. `:33-59`.
- Current file: 3 556 lines, 32 components, `pluginVersion` `0.5.0-beta.4`. `docs/components.json`.
- The `modules` field is regex-derived from imports, so it lists what `code.py` imports and misses indirect modules (e.g. GeometryEntities imports `db.spatial_query` and `rhino.wkt_conversion`, but `db.connection` and `utils.correction` are indirect). Observation from `IMPORT_RE` at `export_component_docs.py:15`.
- Enforced by `tests/test_export_component_docs.py:141` `test_components_json_in_sync` (also `CLAUDE.md:~531`). Re-run after any `metadata.json` change.
- `description_pt` / `description` fields exist per component and per parameter, so the bilingual site can render PT directly. Files `icon.png` and `icon.svg` are both mandatory for the export (`:35-40`).
- Brand/doc assets live in `docs/assets/`; `docs/improvements.md` is a deferred-work backlog (shared GH input helpers, humble-object refactor for chart components).

## 3.10 Open points to double-check before the essay states them

1. Negative false origin → `--550000` SQL comment risk (`utils/correction.py:21`). Not tested live.
2. CLAUDE.md says detection via `geometry_columns`; code uses `information_schema.columns` + `udt_name`.
3. CLAUDE.md documents `sql_filter` for spatial filters; code has none. Stale spec text.
4. `_query_values_sql` is dead code; the "limit" does not exist in the QueryValues component.
5. `QueryValues` description says one column; code accepts a comma list.
6. `CRC_SRID.ghuser` listed as shipped but not found among the 32 built files.
7. Installer repo owner (`eugeniomoreira-iaud`) differs from README download link owner (`lina-ufc`).
8. NULL output when `N` is empty is the string `"None"` (inferred from `str(val)`; not run in Rhino).
