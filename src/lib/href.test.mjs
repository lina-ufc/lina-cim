import { test } from 'node:test';
import assert from 'node:assert/strict';
import { localeHref, switchLocale } from './href.mjs';

test('localeHref', () => {
  assert.equal(localeHref('/lina-cim', 'en', 'tools/carcara/'), '/lina-cim/en/tools/carcara/');
  assert.equal(localeHref('/lina-cim/', 'en', 'tools/carcara/'), '/lina-cim/en/tools/carcara/');
  assert.equal(localeHref('/lina-cim', 'pt-br'), '/lina-cim/pt-br/');
  assert.equal(localeHref('/', 'en', 'data/'), '/en/data/');
});

test('switchLocale', () => {
  assert.equal(switchLocale('/lina-cim/pt-br/data/', '/lina-cim', 'en'), '/lina-cim/en/data/');
  assert.equal(switchLocale('/lina-cim/en/', '/lina-cim/', 'pt-br'), '/lina-cim/pt-br/');
});
