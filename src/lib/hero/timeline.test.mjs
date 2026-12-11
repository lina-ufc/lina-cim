import { test } from 'node:test';
import assert from 'node:assert/strict';
import { STAGES, TOTAL, stageValues } from './timeline.mjs';

test('stageValues', () => {
  assert.deepEqual(stageValues(0), { footprints: 0, rise: 0, squares: 0, links: 0, colour: 0, fade: 0 });
  assert.deepEqual(stageValues(TOTAL), { footprints: 1, rise: 1, squares: 1, links: 1, colour: 1, fade: 1 });
  assert.equal(stageValues(0.75).footprints, 0.5);
  assert.equal(stageValues(0.75).rise, 0);
  assert.equal(stageValues(99).colour, 1);
});

test('STAGES table and TOTAL', () => {
  assert.equal(TOTAL, 9.6);
  assert.deepEqual(STAGES.footprints, { start: 0, end: 1.5 });
  assert.deepEqual(STAGES.colour, { start: 6.4, end: 8.6 });
  assert.deepEqual(STAGES.fade, { start: 8.6, end: 9.6 });
});
