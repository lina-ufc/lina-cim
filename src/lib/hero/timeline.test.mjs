import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PHASES, STAGES, TOTAL, phaseAt, stageValues } from './timeline.mjs';

const KEYS = ['outlines', 'labels', 'dots', 'footprints', 'links', 'colour', 'fade', 'rise'];

test('stageValues', () => {
  assert.deepEqual(stageValues(0), Object.fromEntries(KEYS.map((k) => [k, 0])));
  assert.deepEqual(stageValues(TOTAL), Object.fromEntries(KEYS.map((k) => [k, 1])));
  assert.equal(stageValues(0.5).outlines, 0.5);
  assert.equal(stageValues(0.5).labels, 0);
  assert.equal(stageValues(99).rise, 1);
});

test('STAGES table and TOTAL', () => {
  assert.equal(TOTAL, 9.6);
  assert.deepEqual(STAGES.outlines, { start: 0, end: 1.0 });
  assert.deepEqual(STAGES.rise, { start: 7.0, end: 9.6 });
  assert.equal(Math.max(...Object.values(STAGES).map((s) => s.end)), TOTAL);
});

test('phaseAt', () => {
  assert.equal(phaseAt(0), 0);
  assert.equal(phaseAt(0.9), 1);
  assert.equal(phaseAt(3.5), 4);
  assert.equal(phaseAt(TOTAL), PHASES.length - 1);
});
