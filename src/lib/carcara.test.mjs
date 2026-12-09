import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { groupCounts, groupBySubcategory, componentSlug, iconDataUri, componentView } from './carcara.mjs';

const data = JSON.parse(readFileSync(new URL('../data/carcara-components.json', import.meta.url)));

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

test('groupBySubcategory orders like the Grasshopper tab', () => {
  const g = groupBySubcategory([
    { subcategory: '04.Dataviz', exposure: 2, name: 'B' },
    { subcategory: '01.Modeling', exposure: 4, name: 'Z' },
    { subcategory: '01.Modeling', exposure: 2, name: 'Y' },
  ]);
  assert.deepEqual(g.map((x) => x.subcategory), ['01.Modeling', '04.Dataviz']);
  assert.deepEqual(g[0].items.map((x) => x.name), ['Y', 'Z']);
});
test('componentSlug', () => {
  assert.equal(componentSlug('CRC_GeometryEntities'), 'geometry-entities');
  assert.equal(componentSlug('CRC_WKTtoGrasshopperGeometry'), 'wkt-to-grasshopper-geometry');
  assert.equal(componentSlug('CRC_SQLComposer'), 'sql-composer');
});
test('iconDataUri round-trips', () => {
  const svg = '<svg><clipPath id="clip-0"/></svg>';
  assert.equal(decodeURIComponent(iconDataUri(svg).split(',')[1]), svg);
});
test('componentView handles no inputs', () => {
  const v = componentView({ name: 'A', nickname: 'a', subcategory: '03.Utilities',
    description: { en: 'x', pt: '' }, inputs: [], outputs: [], modules: [] }, 'pt-br');
  assert.equal(v.description, 'x');
  assert.deepEqual(v.inputs, []);
});
test('real data: 32 unique slugs', () => {
  const ids = data.components.map((c) => componentSlug(c.id));
  assert.equal(new Set(ids).size, 32);
});
