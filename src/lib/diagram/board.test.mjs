import test from 'node:test';
import assert from 'node:assert/strict';
import { canvas, svg, text, textWidth } from './board.mjs';

test('caps uppercases before measuring', () => {
	assert.equal(textWidth('avaliação', 'dg-caps'), textWidth('AVALIAÇÃO', 'dg-caps'));
});

test('mono advance is constant', () => {
	assert.ok(Math.abs(textWidth('ab', 'dg-sub') - 2 * textWidth('a', 'dg-sub')) < 1e-9);
});

test('label outside its box throws, naming the label', () => {
	const c = canvas('cy');
	text(c, 40, 40, 'FORMULATION', 'dg-caps', { inside: { x0: 0, y0: 20, x1: 60, y1: 60 } });
	assert.throws(() => svg(c, { h: 100, aria: 'x' }), /FORMULATION/);
});

test('label that fits renders svg with prefixed defs', () => {
	const c = canvas('cy');
	text(c, 100, 40, 'ok', 'dg-text', { inside: { x0: 0, y0: 0, x1: 200, y1: 80 } });
	const s = svg(c, { h: 100, aria: 'x' });
	assert.ok(s.startsWith('<svg class="dg dg--wide"'));
	assert.ok(s.includes('id="cy-hatch"') && s.includes('id="cy-loop"'));
});
