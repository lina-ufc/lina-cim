"""Export the animated-hero data (buildings, squares, nearest-square links) from the course DB.

Read-only. Needs the lab VPN; the password comes from ~/.pgpass through libpq.
Format: see src/lib/hero/data.mjs. Usage:
  conda run -n carcara python scripts/export-hero-data.py --target "host=... dbname=... user=..."
"""
import argparse, array, gzip, json, sys
import psycopg2

assert sys.byteorder == "little"

AREA = """
WITH area AS (SELECT ST_Union(geom) g FROM fortaleza.bairros
              WHERE bairro IN ('meireles','mucuripe','varjota','papicu','cais do porto')),
o AS (SELECT round((ST_XMin(g)+ST_XMax(g))/2) ox, round((ST_YMin(g)+ST_YMax(g))/2) oy FROM area)
"""

# Rings with fewer than 4 points after snapping are dropped before ST_MakePolygon (it errors on them).
BUILDINGS = AREA + """,
b AS (SELECT DISTINCT ON (e.gid) e.gid, e.geom, e.altura,
             ST_RemoveRepeatedPoints(ST_SnapToGrid(ST_ExteriorRing(d.geom), 0.1)) r
      FROM fortaleza.edificacoes e, area, LATERAL ST_Dump(e.geom) d
      WHERE ST_Intersects(area.g, ST_PointOnSurface(e.geom))
      ORDER BY e.gid, ST_Area(d.geom) DESC),
c AS (SELECT gid, geom, altura, ST_ExteriorRing(ST_ForcePolygonCCW(ST_MakePolygon(r))) ring
      FROM b WHERE ST_NPoints(r) >= 4 AND ST_IsClosed(r)),
res AS (SELECT c.gid, round(c.altura*10)::int h, n.gid sq, n.d,
               (SELECT array_agg(round((CASE k WHEN 1 THEN ST_X(p.geom)-o.ox ELSE ST_Y(p.geom)-o.oy END)*10)::int
                                 ORDER BY p.path[1], k)
                FROM ST_DumpPoints(c.ring) p, generate_series(1, 2) k
                WHERE p.path[1] < ST_NPoints(c.ring)) xy
        FROM c, o CROSS JOIN LATERAL (SELECT p.gid, ST_Distance(c.geom, p.geom) d
                                      FROM fortaleza.pracas p ORDER BY c.geom <-> p.geom LIMIT 1) n)
SELECT gid, h, sq, round(d)::int, xy, (SELECT percentile_cont(0.95) WITHIN GROUP (ORDER BY d) FROM res)
FROM res ORDER BY gid
"""

SQUARES = AREA + """
SELECT p.gid, round((ST_X(ST_PointOnSurface(p.geom))-o.ox)*10)::int, round((ST_Y(ST_PointOnSurface(p.geom))-o.oy)*10)::int,
       (SELECT ox FROM o), (SELECT oy FROM o)
FROM fortaleza.pracas p, area, o
WHERE p.gid = ANY(%s) OR ST_Intersects(area.g, ST_PointOnSurface(p.geom))
ORDER BY p.gid
"""

ap = argparse.ArgumentParser()
ap.add_argument("--target", required=True, help="libpq conninfo, no password")
ap.add_argument("--out", default="src/assets/hero/fortaleza.bin.gz")
a = ap.parse_args()

with psycopg2.connect(a.target + " options='-c jit=off'") as con, con.cursor() as cur:
    con.set_session(readonly=True)
    cur.execute(BUILDINGS)
    rows = cur.fetchall()
    cur.execute(SQUARES, ([r[2] for r in rows],))
    squares = cur.fetchall()

index = {s[0]: i for i, s in enumerate(squares)}
ringStart, xy = array.array("I", [0]), array.array("i")
height, nearest, dist = array.array("H"), array.array("H"), array.array("H")
for _, h, sq, d, ring, _p95 in rows:
    assert h > 0, "building with zero height"
    # delta-encode: first vertex absolute, the rest relative to the previous vertex of the ring
    xy.extend(ring[:2] + [ring[i] - ring[i - 2] for i in range(2, len(ring))])
    ringStart.append(len(xy) // 2)
    height.append(h)
    nearest.append(index[sq])
    dist.append(d)
squareXY = array.array("i", [v for s in squares for v in (s[1], s[2])])
origin = [int(squares[0][3]), int(squares[0][4])]

arrays = [("ringStart", "Uint32", ringStart), ("xy", "Int32", xy), ("height", "Uint16", height),
          ("nearest", "Uint16", nearest), ("dist", "Uint16", dist), ("squareXY", "Int32", squareXY)]
head = json.dumps({"version": 2, "srid": 31984, "origin": origin, "unit": "dm", "distP95": float(rows[0][5]),
                   "arrays": [{"name": n, "type": t, "length": len(v)} for n, t, v in arrays]}).encode()
head += b" " * (-(4 + len(head)) % 4)
out = bytearray(len(head).to_bytes(4, "little") + head)
for _, _, v in arrays:
    out += v.tobytes()
    out += b"\0" * (-len(out) % 4)
packed = gzip.compress(bytes(out), mtime=0)  # shipped pre-gzipped: Pages does not compress octet-stream
with open(a.out, "wb") as f:
    f.write(packed)
print(f"buildings {len(rows)}\nsquares {len(squares)}\nvertices {len(xy) // 2}\n"
      f"raw {len(out)} bytes\ngzip {len(packed)} bytes")
