// Checks the connector rule (diagram design system §4.1): ports pulled back by GAP, perpendicular
// leads, orthogonal elbows, and refusal of routes too short to hold an arrowhead.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { port, link } from '../components/diagrams/shapes.mjs';

const r1 = { kind: 'rect', x: 0, y: 0, w: 100, h: 40 };
const r2 = { kind: 'rect', x: 200, y: 100, w: 100, h: 40 };

test('ports sit GAP units off the outline, on the side normal', () => {
	const a = port(r1, 'E');
	assert.deepEqual([a.x, a.y, a.nx, a.ny], [104, 20, 1, 0]);
	const c = port({ kind: 'circle', cx: 0, cy: 0, r: 10 }, 'S');
	assert.deepEqual([c.x, c.y], [0, 14]);
	assert.equal(+port({ kind: 'hex', cx: 0, cy: 0, r: 60 }, 'E').x.toFixed(1), 58.6);
	assert.throws(() => port(r1, 'N', 49));
});

test('elbow routes leave and arrive perpendicular', () => {
	assert.equal(link(port(r1, 'E'), port(r2, 'W')), 'M104,20 L142,20 Q150,20 150,28 L150,112 Q150,120 158,120 L196,120');
	assert.equal(link(port(r1, 'S'), port(r2, 'W')), 'M50,44 L50,112 Q50,120 58,120 L196,120');
});

test('routes too short for an arrowhead are refused', () => {
	assert.throws(() => link(port(r1, 'E'), port({ kind: 'rect', x: 110, y: 100, w: 50, h: 40 }, 'W')));
});

test('S-curves put both control points on the normals', () => {
	const d = link(port(r1, 'E'), port(r2, 'W'), { style: 's' });
	assert.match(d, /^M104,20 C1\d\d(\.\d)?,20 1\d\d(\.\d)?,120 196,120$/);
});
