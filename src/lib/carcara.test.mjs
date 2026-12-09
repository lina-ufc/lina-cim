import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { groupCounts } from './carcara.mjs';

test('groupCounts groups and sorts', () => {
  assert.deepEqual(
    groupCounts([{ subcategory: '02.Q' }, { subcategory: '01.M' }, { subcategory: '02.Q' }]),
    [{ subcategory: '01.M', count: 1 }, { subcategory: '02.Q', count: 2 }],
  );
});

test('vendored components: counts sum, 4 groups', () => {
  const { components } = JSON.parse(readFileSync(new URL('../data/carcara-components.json', import.meta.url)));
  const g = groupCounts(components);
  assert.equal(g.length, 4);
  assert.equal(g.reduce((n, x) => n + x.count, 0), components.length);
});
