import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { parseHeroData } from './data.mjs';

test('hero data invariants', () => {
  const file = gunzipSync(readFileSync(new URL('../../assets/hero/fortaleza.bin.gz', import.meta.url)));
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
  assert.ok(readFileSync(new URL('../../assets/hero/fortaleza.bin.gz', import.meta.url)).length < 1_000_000);
});

test('hero data: xy is decoded to absolute coordinates, rings CCW', () => {
  const file = gunzipSync(readFileSync(new URL('../../assets/hero/fortaleza.bin.gz', import.meta.url)));
  const d = parseHeroData(file.buffer.slice(file.byteOffset, file.byteOffset + file.length));
  for (const v of d.xy) assert.ok(Math.abs(v) <= 40000);   // dm; the extent is ~5.7 x 4.9 km around the origin
  for (let r = 0; r < d.height.length; r++) {
    const s = d.ringStart[r], e = d.ringStart[r + 1];
    let a = 0;
    for (let i = s; i < e; i++) {
      const j = i + 1 < e ? i + 1 : s;
      a += d.xy[2 * i] * d.xy[2 * j + 1] - d.xy[2 * j] * d.xy[2 * i + 1];
    }
    assert.ok(a > 0, `ring ${r} not CCW`);
  }
});
