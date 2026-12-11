"""Export the animated-hero data (buildings, squares, nearest-square links) from the course DB.

Read-only. Lab server needs the VPN (password from ~/.pgpass through libpq); a local copy works with host=/tmp.
Format: see src/lib/hero/data.mjs. Usage:
  conda run -n carcara python scripts/export-hero-data.py --target "host=... dbname=... user=..."
"""
import argparse, array, gzip, json, sys
import psycopg2

assert sys.byteorder == "little"

# Camera rectangle: fixed origin (metres, SRID 31984) and size; W/H keep the canvas aspect (1.93).
OX, OY, W, H = 556951, 9588462, 5800, 3004

# One URBIFOR square per name and neighbourhood (quadrant pieces of one square share both); its point is ST_PointOnSurface (x, y in dm from the origin) and its name
# the popular name (nome_pop), else the official one; placeholders ("sem informação", "Sem Denominação") are no name.
AREA = f"""
WITH area AS (SELECT ST_MakeEnvelope({OX - W // 2}, {OY - H // 2}, {OX + W // 2}, {OY + H // 2}, 31984) g),
n AS (SELECT gid, geom, bairro, regexp_replace(coalesce(
              CASE WHEN nome_pop !~* '^(sem informa|$)' THEN trim(nome_pop) END,
              CASE WHEN nome !~* '(sem denomina|^$)' THEN trim(nome) END), ' \(Quadrante \d\)$', '') nm
      FROM fortaleza.pracas),
sq AS MATERIALIZED (
  SELECT m.geom, ST_PointOnSurface(m.geom) pt,
         round((ST_X(ST_PointOnSurface(m.geom))-{OX})*10)::int x, round((ST_Y(ST_PointOnSurface(m.geom))-{OY})*10)::int y,
         m.nm names
  FROM (SELECT nm, ST_CollectionExtract(ST_Union(ST_MakeValid(geom)), 3) geom FROM n
        GROUP BY coalesce(nm, gid::text), bairro, nm) m)
"""

# Rings with fewer than 4 points after snapping are dropped before ST_MakePolygon (it errors on them).
BUILDINGS = AREA + f""",
b AS (SELECT DISTINCT ON (e.gid) e.gid, e.geom, e.altura,
             ST_RemoveRepeatedPoints(ST_SnapToGrid(ST_ExteriorRing(d.geom), 0.1)) r
      FROM fortaleza.edificacoes e, area, LATERAL ST_Dump(e.geom) d
      WHERE ST_Intersects(area.g, ST_PointOnSurface(e.geom))
      ORDER BY e.gid, ST_Area(d.geom) DESC),
c AS (SELECT gid, geom, altura, ST_ExteriorRing(ST_ForcePolygonCCW(ST_MakePolygon(r))) ring
      FROM b WHERE ST_NPoints(r) >= 4 AND ST_IsClosed(r)),
res AS (SELECT c.gid, round(c.altura*10)::int h, n.x, n.y, n.d,
               (SELECT array_agg(round((CASE k WHEN 1 THEN ST_X(p.geom)-{OX} ELSE ST_Y(p.geom)-{OY} END)*10)::int
                                 ORDER BY p.path[1], k)
                FROM ST_DumpPoints(c.ring) p, generate_series(1, 2) k
                WHERE p.path[1] < ST_NPoints(c.ring)) xy
        FROM c CROSS JOIN LATERAL (SELECT sq.x, sq.y, ST_Distance(c.geom, sq.geom) d
                                   FROM sq ORDER BY ST_Distance(c.geom, sq.geom) LIMIT 1) n)
SELECT gid, h, x, y, round(d)::int, xy, (SELECT percentile_cont(0.95) WITHIN GROUP (ORDER BY d) FROM res)
FROM res ORDER BY gid
"""

# Kept squares: point inside the rectangle, or nearest of some building (%s = their points). One row per
# exterior ring (CCW, snapped 0.1 m, 3+ distinct vertices, closing vertex dropped); xy is NULL if none is left.
SQUARES = AREA + f""",
p AS (SELECT k.x, k.y, k.names, t.ring
      FROM (SELECT sq.x, sq.y, sq.names, sq.geom FROM sq, area
            WHERE ST_Intersects(area.g, sq.pt) OR (sq.x, sq.y) IN %s) k
      LEFT JOIN LATERAL (
        SELECT ST_ExteriorRing(ST_ForcePolygonCCW(ST_MakePolygon(r))) ring
        FROM (SELECT ST_RemoveRepeatedPoints(ST_SnapToGrid(ST_ExteriorRing(d.geom), 0.1)) r
              FROM ST_Dump(k.geom) d) s
        WHERE ST_NPoints(r) >= 4 AND ST_IsClosed(r)) t ON true)
SELECT x, y, names,
       (SELECT array_agg(round((CASE k WHEN 1 THEN ST_X(q.geom)-{OX} ELSE ST_Y(q.geom)-{OY} END)*10)::int
                         ORDER BY q.path[1], k)
        FROM ST_DumpPoints(p.ring) q, generate_series(1, 2) k
        WHERE q.path[1] < ST_NPoints(p.ring))
FROM p ORDER BY x, y
"""

ap = argparse.ArgumentParser()
ap.add_argument("--target", required=True, help="libpq conninfo, no password")
ap.add_argument("--out", default="src/assets/hero/fortaleza.bin.gz")
a = ap.parse_args()

with psycopg2.connect(a.target + " options='-c jit=off'") as con, con.cursor() as cur:
    con.set_session(readonly=True)
    cur.execute(BUILDINGS)
    rows = cur.fetchall()
    cur.execute(SQUARES, (tuple({(r[2], r[3]) for r in rows}),))
    srows = cur.fetchall()

def delta(ring):  # first vertex absolute, the rest relative to the previous vertex of the ring
    return ring[:2] + [ring[i] - ring[i - 2] for i in range(2, len(ring))]

squares, names = [], []
sqRingStart, sqRingOwner, sqXY = array.array("I", [0]), array.array("H"), array.array("i")
for x, y, nm, ring in srows:
    if not squares or squares[-1] != (x, y):
        squares.append((x, y)); names.append(nm or "")
    if ring:
        sqXY.extend(delta(ring))
        sqRingStart.append(len(sqXY) // 2)
        sqRingOwner.append(len(squares) - 1)

index = {s: i for i, s in enumerate(squares)}
ringStart, xy = array.array("I", [0]), array.array("i")
height, nearest, dist = array.array("H"), array.array("H"), array.array("H")
for _, h, sx, sy, d, ring, _p95 in rows:
    assert h > 0, "building with zero height"
    xy.extend(delta(ring))
    ringStart.append(len(xy) // 2)
    height.append(h)
    nearest.append(index[sx, sy])
    dist.append(d)
squareXY = array.array("i", [v for s in squares for v in s])
origin = [OX, OY]

arrays = [("ringStart", "Uint32", ringStart), ("xy", "Int32", xy), ("height", "Uint16", height),
          ("nearest", "Uint16", nearest), ("dist", "Uint16", dist), ("squareXY", "Int32", squareXY),
          ("sqRingStart", "Uint32", sqRingStart), ("sqRingOwner", "Uint16", sqRingOwner), ("sqXY", "Int32", sqXY)]
head = json.dumps({"version": 3, "srid": 31984, "origin": origin, "unit": "dm", "distP95": float(rows[0][6]), "squareNames": names,
                   "arrays": [{"name": n, "type": t, "length": len(v)} for n, t, v in arrays]}).encode()
head += b" " * (-(4 + len(head)) % 4)
out = bytearray(len(head).to_bytes(4, "little") + head)
for _, _, v in arrays:
    out += v.tobytes()
    out += b"\0" * (-len(out) % 4)
packed = gzip.compress(bytes(out), mtime=0)  # shipped pre-gzipped: Pages does not compress octet-stream
with open(a.out, "wb") as f:
    f.write(packed)
print(f"buildings {len(rows)}\nsquares {len(squares)}\nsquare rings {len(sqRingOwner)}\nvertices {len(xy) // 2}\n"
      f"raw {len(out)} bytes\ngzip {len(packed)} bytes")
