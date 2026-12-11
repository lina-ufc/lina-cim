import test from 'node:test';
import assert from 'node:assert/strict';
import { buildingGeometry, createHero, RAMP } from './scene.mjs';

const unitSquare = { distP95: 100, ringStart: Uint32Array.of(0, 4), xy: Int32Array.of(0,0, 100,0, 100,100, 0,100),
  height: Uint16Array.of(50), nearest: Uint16Array.of(0), dist: Uint16Array.of(50), squareXY: Int32Array.of(0, 0) };

test('RAMP: eight stops, magenta first', () => {
  assert.equal(RAMP.length, 8);
  assert.equal(RAMP[0], '#d40e4d');
});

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
