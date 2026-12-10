import test from 'node:test';
import assert from 'node:assert/strict';
import { canvas, svg, text, textWidth, phase, theory, splitServer, icon, conn, branch, port } from './board.mjs';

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

test('phase is 144x48, 40 wider with an icon', () => {
	assert.deepEqual(phase(canvas('p'), 100, 100, 'GERAÇÃO'), { kind: 'rect', x: 28, y: 76, w: 144, h: 48 });
	assert.equal(phase(canvas('p'), 100, 100, 'GERAÇÃO', { icon: 'git-fork' }).w, 184);
});

test('split server draws both halves and records side labels', () => {
	const c = canvas('s');
	splitServer(c, 200, 100, { left: 'existing', right: 'produced' });
	const s = svg(c, { h: 200, aria: 'x' });
	assert.ok(s.includes('dg-server--split-a') && s.includes('dg-server--split-b') && s.includes('dg-seam'));
	assert.deepEqual(c.labels.map((l) => l.str), ['existing', 'produced']);
});

test('missing icon throws, naming it', () => {
	assert.throws(() => icon(canvas('i'), 'nope', 0, 0, 24, ''), /nope/);
});

test('theory: two short lines fit r=36, one long line does not', () => {
	const ok = canvas('t');
	theory(ok, 100, 100, ['linguagem', 'de padrões']);
	assert.doesNotThrow(() => svg(ok, { h: 200, aria: 'x' }));
	const bad = canvas('t');
	theory(bad, 100, 100, ['linguagem de padrões']);
	assert.throws(() => svg(bad, { h: 200, aria: 'x' }), /linguagem de padrões/);
});

test('conn through a label throws; the label moved clear passes', () => {
	const mk = (lx) => {
		const c = canvas('k');
		text(c, lx, 150, 'lê o contexto', 'dg-note', { anchor: 'start' });
		conn(c, 'flow', { x: 100, y: 100, nx: 0, ny: 1 }, { x: 100, y: 200, nx: 0, ny: -1 });
		return c;
	};
	assert.throws(() => svg(mk(95), { h: 300, aria: 'x' }), /flow crosses "lê o contexto"/);
	assert.doesNotThrow(() => svg(mk(100 + 2 + 8), { h: 300, aria: 'x' }));
});

test('conn label sits clear of its own run; heads pick the markers', () => {
	const c = canvas('k');
	conn(c, 'out', { x: 100, y: 100, nx: 0, ny: 1 }, { x: 100, y: 200, nx: 0, ny: -1 }, { label: 'dados', heads: 'both' });
	const s = svg(c, { h: 300, aria: 'x' });
	assert.ok(s.includes('marker-start="url(#k-out)"') && s.includes('marker-end="url(#k-out)"'));
	const n = canvas('k');
	conn(n, 'rel', { x: 0, y: 0, nx: 0, ny: 1 }, { x: 0, y: 50, nx: 0, ny: -1 }, { heads: 'none' });
	assert.ok(!n.parts[0].includes('marker'));
});

test('branch off a run turns with a rounded corner', () => {
	const c = canvas('b');
	const w = phase(c, 300, 262, 'ALVO');
	branch(c, 'flow', { x: 100, y: 262 - 60, nx: 0, ny: 1 }, port(w, 'W'));
	assert.match(c.parts.at(-1), /Q/);
});

test('conn with a short lead throws', () => {
	assert.throws(() => conn(canvas('l'), 'flow', { x: 0, y: 0, nx: 0, ny: 1 }, { x: 40, y: 10, nx: 0, ny: -1 }), /lead/);
});
