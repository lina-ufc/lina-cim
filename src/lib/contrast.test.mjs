import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../styles/lina-theme.css', import.meta.url), 'utf8');
const tok = Object.fromEntries([...css.matchAll(/--cim-([a-z-]+):\s*(#[0-9a-fA-F]{6})/g)].map((m) => [m[1], m[2]]));

const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = c.map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(tok[a]), lum(tok[b])].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

test('text tokens meet AA', () => {
  const pairs = [
    ['ink', 'page'], ['ink', 'panel'], ['gray', 'page'], ['gray', 'panel'], ['cyan-deep', 'page'],
    ['magenta', 'page'], ['page', 'magenta'], ['gray-light', 'ink'], ['page', 'ink'],
    ['magenta-deep', 'panel'], ['yellow', 'ink'],
  ];
  for (const [fg, bg] of pairs) {
    assert.ok(tok[fg] && tok[bg], `missing token ${fg} or ${bg}`);
    assert.ok(ratio(fg, bg) >= 4.5, `${fg} on ${bg}: ${ratio(fg, bg).toFixed(2)}`);
  }
});
