import test from 'node:test';
import assert from 'node:assert/strict';
import { layoutLabels } from './labels.mjs';

// Two squares (big: 100 x 100 dm... any units, small: 10 x 10), one ring each.
const data = {
  squareNames: ['PRAÇA GRANDE / PRAÇA GRANDE (Q1)', 'PRAÇA PEQUENA', 'PRAÇA', ''],
  sqRingOwner: Uint16Array.of(0, 1, 2),
  sqRingStart: Uint32Array.of(0, 4, 8, 12),
  sqXY: Int32Array.of(0, 0, 100, 0, 100, 100, 0, 100, 0, 0, 10, 0, 10, 10, 0, 10, 0, 0, 10, 0, 10, 10, 0, 10),
};

test('layoutLabels: first name segment, skips bare PRAÇA and empty, larger first', () => {
  const out = layoutLabels(data, Float32Array.of(100, 200, 400, 200, 600, 200, 700, 200), 1000, 600);
  assert.deepEqual(out.map((l) => l.text), ['PRAÇA GRANDE', 'PRAÇA PEQUENA']);
  assert.equal(out[0].lx, 128);
  assert.equal(out[0].ly, 172);
});

test('layoutLabels: drops overlaps and off-canvas labels', () => {
  const near = layoutLabels(data, Float32Array.of(100, 200, 110, 200, 0, 0, 0, 0), 1000, 600);
  assert.deepEqual(near.map((l) => l.text), ['PRAÇA GRANDE']);
  const off = layoutLabels(data, Float32Array.of(990, 200, 100, 10, 0, 0, 0, 0), 1000, 600);
  assert.equal(off.length, 0);
});
