import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { listPages, compareLocales } from './check-locales.mjs';

const D = 86400;
const cmp = (pt, en, dates, maxLagDays = 30) => compareLocales({ pt, en, dates, maxLagDays });

test('listPages returns posix paths', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'locales-'));
  fs.mkdirSync(path.join(dir, 'sub'));
  fs.writeFileSync(path.join(dir, 'a.md'), '');
  fs.writeFileSync(path.join(dir, 'sub', 'b.mdx'), '');
  fs.writeFileSync(path.join(dir, 'sub', 'c.txt'), '');
  assert.deepEqual(listPages(dir), ['a.md', 'sub/b.mdx']);
});

test('in sync', () => {
  const r = cmp(['a.md'], ['a.md'], new Map([['a.md', { pt: 5, en: 5 }]]));
  assert.deepEqual(r, { missingInEn: [], missingInPt: [], lagging: [] });
});

test('missing pages fail', () => {
  const r = cmp(['a.md', 'b.md'], ['a.md', 'c.md'], new Map());
  assert.deepEqual(r.missingInEn, ['b.md']);
  assert.deepEqual(r.missingInPt, ['c.md']);
});

test('lag beyond limit warns', () => {
  const en = 1000;
  const at = (days) => new Map([['a.md', { pt: en + days * D, en }]]);
  assert.deepEqual(cmp(['a.md'], ['a.md'], at(31)).lagging, [{ page: 'a.md', days: 31 }]);
  assert.deepEqual(cmp(['a.md'], ['a.md'], at(30)).lagging, []);
});

test('missing dates skip lag', () => {
  assert.deepEqual(cmp(['a.md'], ['a.md'], new Map([['a.md', { pt: null, en: 1 }]])).lagging, []);
  assert.deepEqual(cmp(['a.md'], ['a.md'], new Map([['a.md', { pt: 1, en: null }]])).lagging, []);
});

test('en newer is fine', () => {
  const dates = new Map([['a.md', { pt: 1000, en: 1000 + 90 * D }]]);
  assert.deepEqual(cmp(['a.md'], ['a.md'], dates).lagging, []);
});

test('i18n key mismatch fails', async () => {
  const { compareKeys } = await import('./check-locales.mjs');
  assert.deepEqual(compareKeys({ a: '', b: '' }, { a: '' }), { missingInEn: ['b'], missingInPt: [] });
  assert.deepEqual(compareKeys({ a: '' }, { a: '' }), { missingInEn: [], missingInPt: [] });
});
