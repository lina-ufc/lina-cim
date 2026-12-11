// Ported from figure-system board.js at 3d1f27f; site setup only (SVG with .dg-* classes, no inline styles).
import { readFileSync } from 'node:fs';
import metrics from './metrics.json' with { type: 'json' };
import { hex, link, port, GAP, LEAD } from '../../components/diagrams/shapes.mjs';

export { port, link, GAP, LEAD };

export const M = { u: 8, w: 768, fs: { title: 16, node: 15, text: 14, caps: 13, sub: 13, note: 13 } };

// Per class: [size, font key, letter-spacing em, uppercase]. Unlisted classes behave as node text.
const ROLE = {
	'dg-title': [M.fs.title, 'outfit-800', -0.01, false],
	'dg-caps': [M.fs.caps, 'outfit-800', 0.06, true],
	'dg-text': [M.fs.text, 'outfit-400', 0, false],
	'dg-note': [M.fs.note, 'outfit-400', 0, false],
	'dg-sub': [M.fs.sub, 'mono-400', 0.02, false],
	'dg-onto-name': [12, 'outfit-400', 0, false],
	'dg-onto-code': [11.5, 'outfit-800', 0, false],
};
// A class list measures as its first listed role ('dg-note dg-on-dark' is note text).
const role = (cls) => ROLE[cls.split(' ').find((k) => ROLE[k])] ?? [M.fs.node, 'outfit-500', 0, false];

export function textWidth(str, cls) {
	const [size, font, ls, upper] = role(cls);
	const m = metrics[font];
	const s = upper ? str.toUpperCase() : str;
	// unknown character falls back to the width of 'n'
	return [...s].reduce((w, ch) => w + ((m[ch] ?? m.n) + ls) * size, 0);
}

export const canvas = (id) => ({ id, parts: [], labels: [], segs: [], errors: [], defs: [] });

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// rotate: [deg, px, py] turns the label about (px, py); a turned label is not checked against connectors.
export function text(c, x, y, str, cls, { anchor = 'middle', inside, rotate } = {}) {
	const w = textWidth(str, cls);
	const size = role(cls)[0];
	const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
	const box = { x0, y0: y - 0.8 * size, x1: x0 + w, y1: y + 0.2 * size, str };
	if (!rotate) c.labels.push(box);
	if (inside && (box.x0 < inside.x0 + M.u || box.x1 > inside.x1 - M.u || box.y0 < inside.y0 + M.u || box.y1 > inside.y1 - M.u))
		c.errors.push(`label "${str}" overflows its box`);
	const tf = rotate ? ` transform="rotate(${rotate.map((v) => +v.toFixed(1)).join(' ')})"` : '';
	c.parts.push(`<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" class="${cls}" text-anchor="${anchor}"${tf}>${esc(str)}</text>`);
}

export function defs(id) {
	const head = (k, c) =>
		`<marker id="${id}-${k}" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M3,1.5 L11,6 L3,10.5" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></marker>`;
	return (
		`<defs><pattern id="${id}-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--dg-hatch)" stroke-width="1.25" /></pattern>` +
		head('flow', 'var(--dg-flow)') + head('out', 'var(--dg-out)') + head('rel', 'var(--dg-muted)') + head('loop', 'var(--dg-ink)') +
		'</defs>'
	);
}

export function svg(c, { h, aria, role = 'img', size = 'wide' }) {
	// A line may not cross a label: segments are axis-aligned, boxes grown by 2 units.
	for (const g of c.segs)
		for (const l of c.labels)
			if (Math.max(g.x0, g.x1) > l.x0 - 2 && Math.min(g.x0, g.x1) < l.x1 + 2 && Math.max(g.y0, g.y1) > l.y0 - 2 && Math.min(g.y0, g.y1) < l.y1 + 2)
				c.errors.push(`${g.kind} crosses "${l.str}"`);
	if (c.errors.length) throw new Error(`diagram ${c.id}: ${c.errors.join('; ')}`);
	return `<svg class="dg dg--${size}" viewBox="0 0 ${M.w} ${h}" role="${role}" aria-label="${esc(aria).replace(/"/g, '&quot;')}">${defs(c.id).replace('</defs>', `${c.defs.join('')}</defs>`)}${c.parts.join('')}</svg>`;
}

const f = (v) => +v.toFixed(1);

export function icon(c, name, x, y, size, cls = '') {
	const src = readFileSync(new URL(`../../diagrams/icons/${name}.svg`, import.meta.url), 'utf8');
	const inner = src.match(/<svg[^>]*>([\s\S]*)<\/svg>/)[1];
	c.parts.push(`<g class="${`dg-icon ${cls}`.trim()}" transform="translate(${f(x)} ${f(y)}) scale(${+(size / 256).toFixed(4)})">${inner}</g>`);
}

export function phase(c, cx, cy, label, { w = 144, h = 48, icon: ic } = {}) {
	if (ic) w += 40;
	const r = { kind: 'rect', x: cx - w / 2, y: cy - h / 2, w, h };
	c.parts.push(`<rect class="dg-phase" x="${f(r.x)}" y="${f(r.y)}" width="${w}" height="${h}" />`);
	let lx = cx, x0 = r.x;
	if (ic) {
		c.parts.push(`<rect class="dg-tile" x="${f(r.x + 8)}" y="${f(cy - 16)}" width="32" height="32" />`);
		icon(c, ic, r.x + 12, cy - 12, 24);
		x0 = r.x + 40; // the label sits in the space right of the tile
		lx = (x0 + r.x + w) / 2;
	}
	text(c, lx, cy + 5, label, 'dg-caps', { inside: { x0, y0: r.y, x1: r.x + w, y1: r.y + h } });
	return r;
}

export function theory(c, cx, cy, lines, { r = 36 } = {}) {
	c.parts.push(`<circle class="dg-theory" cx="${cx}" cy="${cy}" r="${r}" />`);
	const s = M.fs.note, n = lines.length;
	lines.forEach((str, i) => {
		const y = cy + 5 - 9 * (n - 1) + 16 * i;
		// The text must lie inside the disc: use the chord at the line's farthest edge, then add back
		// the 8-unit margin text() subtracts (a 72-unit disc cannot hold 13-unit words with margins).
		const dy = Math.max(Math.abs(y - 0.8 * s - cy), Math.abs(y + 0.2 * s - cy));
		const hc = Math.sqrt(Math.max(r * r - dy * dy, 0)) + M.u;
		text(c, cx, y, str, 'dg-note dg-on-dark', { inside: { x0: cx - hc, x1: cx + hc, y0: y - 0.8 * s - M.u, y1: y + 0.2 * s + M.u } });
	});
	return { kind: 'circle', cx, cy, r };
}

export function server(c, cx, cy, { r = 33 } = {}) {
	c.parts.push(`<polygon class="dg-server" points="${hex(cx, cy, r)}" />`);
	return { kind: 'hex', cx, cy, r };
}

export function splitServer(c, cx, cy, { r = 33, left, right, icons } = {}) {
	const p = hex(cx, cy, r).split(' ');
	const half = (cls, ids) => `<polygon class="dg-server ${cls}" points="${ids.map((i) => p[i]).join(' ')}" />`;
	c.parts.push(half('dg-server--split-a', [3, 4, 5, 0]), half('dg-server--split-b', [0, 1, 2, 3]));
	c.parts.push(`<line class="dg-seam" x1="${cx}" y1="${cy - r - 3}" x2="${cx}" y2="${cy + r + 3}" />`);
	const side = (r + 3) * Math.cos(Math.PI / 6) + M.u, y = cy - r / 2 + 4; // beside the top vertices
	if (left) text(c, cx - side, y, left, 'dg-sub', { anchor: 'end' });
	if (right) text(c, cx + side, y, right, 'dg-sub', { anchor: 'start' });
	if (icons) icons.forEach((name, i) => icon(c, name, cx + (i ? 1 : -1) * r * 0.433 - 12, cy - 12, 24, 'dg-icon--on-dark'));
	return { kind: 'hex', cx, cy, r };
}

// tabAt 'top' centres the name on the top edge; 'bottom-left' sets it 16 units in on the bottom edge.
export function box(c, x, y, w, h, tab, { hatch = true, tabAt = 'top' } = {}) {
	if (hatch) c.parts.push(`<rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" fill="url(#${c.id}-hatch)" />`);
	c.parts.push(`<rect class="dg-box" x="${x}" y="${y}" width="${w}" height="${h}" />`);
	if (tab) {
		const tw = textWidth(tab, 'dg-sub') + 16; // 8 of padding each side; the tab fits its text by construction
		const [tx, ty] = tabAt === 'bottom-left' ? [x + 16, y + h] : [x + (w - tw) / 2, y];
		c.parts.push(`<rect class="dg-tab" x="${f(tx)}" y="${ty - 8}" width="${f(tw)}" height="16" />`);
		text(c, tx + tw / 2, ty + 4.5, tab, 'dg-sub');
	}
	return { kind: 'rect', x, y, w, h };
}

// band: a grey grouping band (a schema, a set). item: a data-group row with its label, left-aligned.
export function band(c, x, y, w, h) {
	c.parts.push(`<rect class="dg-band" x="${x}" y="${y}" width="${w}" height="${h}" />`);
	return { kind: 'rect', x, y, w, h };
}
export function item(c, x, y, w, label, { h = 32 } = {}) {
	c.parts.push(`<rect class="dg-item" x="${x}" y="${y}" width="${w}" height="${h}" />`);
	text(c, x + 12, y + h / 2 + 5, label, 'dg-text', { anchor: 'start', inside: { x0: x, y0: y, x1: x + w, y1: y + h } });
	return { kind: 'rect', x, y, w, h };
}

// option: one of an open set of alternatives, drawn as a pill (spec §3, owner 2026-12-11).
export function option(c, x, y, w, label, { h = 32 } = {}) {
	c.parts.push(`<rect class="dg-opt" x="${x}" y="${y}" width="${w}" height="${h}" />`);
	text(c, x + 12, y + h / 2 + 5, label, 'dg-text', { anchor: 'start', inside: { x0: x, y0: y, x1: x + w, y1: y + h } });
	return { kind: 'rect', x, y, w, h };
}

// Corner points of a link() elbow route: the same rule as shapes.mjs, so segs match the drawn path.
function route(a, b, via) {
	const A = [a.x, a.y], B = [b.x, b.y];
	const horizA = a.nx !== 0, horizB = b.nx !== 0;
	if (horizA && horizB) {
		if (Math.abs(a.y - b.y) < 0.5) return [A, B];
		const m = via ?? (a.x + b.x) / 2;
		return [A, [m, a.y], [m, b.y], B];
	}
	if (!horizA && !horizB) {
		if (Math.abs(a.x - b.x) < 0.5) return [A, B];
		const m = via ?? (a.y + b.y) / 2;
		return [A, [a.x, m], [b.x, m], B];
	}
	return horizA ? [A, [b.x, a.y], B] : [A, [a.x, b.y], B];
}

// conn: kind is flow | out | rel | loop; heads 'end' | 'both' | 'none'. A label sits 6 units off the
// middle of the longest run that suits labelAt (default: right of a vertical run, above a horizontal one).
export function conn(c, kind, a, b, { via, heads = 'end', label, labelAt, icon: ic } = {}) {
	const d = link(a, b, { via }); // throws when a lead is shorter than LEAD
	const pts = route(a, b, via);
	const runs = pts.slice(1).map(([x1, y1], i) => ({ kind, x0: pts[i][0], y0: pts[i][1], x1, y1 })).filter((g) => g.x0 !== g.x1 || g.y0 !== g.y1);
	c.segs.push(...runs);
	const m = (k) => ` marker-${k}="url(#${c.id}-${kind})"`;
	c.parts.push(`<path class="dg-${kind}" d="${d}"${heads === 'both' ? m('start') : ''}${heads === 'none' ? '' : m('end')} />`);
	if (!label) return;
	// labelAt above/below takes the longest horizontal run, left/right the longest vertical one.
	const len = (q) => Math.hypot(q.x1 - q.x0, q.y1 - q.y0), longest = (rs) => rs.reduce((p, q) => (len(q) > len(p) ? q : p));
	const want = labelAt === 'above' || labelAt === 'below' ? (q) => q.y0 === q.y1 : labelAt ? (q) => q.x0 === q.x1 : () => true;
	const g = longest(runs.filter(want).length ? runs.filter(want) : runs);
	const mx = (g.x0 + g.x1) / 2, my = (g.y0 + g.y1) / 2, size = role('dg-note')[0];
	const at = labelAt ?? (g.x0 === g.x1 ? 'right' : 'above');
	const [x, y, anchor] = at === 'left' ? [mx - 6, my + 0.3 * size, 'end'] : at === 'right' ? [mx + 6, my + 0.3 * size, 'start']
		: [mx, at === 'above' ? my - 6 - 0.2 * size : my + 6 + 0.8 * size, 'middle'];
	text(c, x, y, label, 'dg-note', { anchor });
	if (!ic) return;
	// A 16-unit mark in the line colour, 4 units before the label's first letter, centred on its x-height.
	const w = textWidth(label, 'dg-note'), x0 = anchor === 'start' ? x : anchor === 'end' ? x - w : x - w / 2;
	icon(c, ic, x0 - 20, y - 0.3 * size - 8, 16, 'dg-icon--flow');
}

// branch: a conn that starts at a pseudo-port {x, y, nx, ny} on an existing run, so the turn is rounded.
export const branch = conn;

// ---- Ring figures (ontology): curves the elbow router cannot draw. Angles in radians, y down.
// cls is the full class list of the line; heads use a marker made by ringHead(), named by key.
export const polar = (cx, cy) => (r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const pt = (p) => `${f(p[0])},${f(p[1])}`;
const marks = (c, key, heads) => {
	if (heads === 'none') return '';
	const m = (k) => ` marker-${k}="url(#${c.id}-${key})"`;
	return (heads === 'both' ? m('start') : '') + m('end');
};

// A 9-unit open chevron in a given colour token, for ring lines coloured by group.
export function ringHead(c, key, colour) {
	c.defs.push(`<marker id="${c.id}-${key}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M1,1 L9,5 L1,9" fill="none" stroke="var(${colour})" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></marker>`);
}

// Ring sector between angles a0 < a1 and radii r0 < r1; with r0 null, only the arc at r1.
export function sector(c, cls, cx, cy, a0, a1, r0, r1) {
	const P = polar(cx, cy), big = a1 - a0 > Math.PI ? 1 : 0;
	let d = `M${pt(P(r1, a0))} A${r1},${r1} 0 ${big} 1 ${pt(P(r1, a1))}`;
	if (r0 != null) d += ` L${pt(P(r0, a1))} A${r0},${r0} 0 ${big} 0 ${pt(P(r0, a0))} Z`;
	c.parts.push(`<path class="${cls}" d="${d}" />`);
}

// Clamped uniform cubic B-spline through control points: starts and ends on the end points, tangent to
// the first and last legs. Returns [start, c1, c2, end, c1, c2, end, …] for curve().
export function bspline(ctrl) {
	const q = [ctrl[0], ctrl[0], ...ctrl, ctrl.at(-1), ctrl.at(-1)], out = [ctrl[0]];
	const mix = (w, ...p) => [0, 1].map((k) => p.reduce((s, v, i) => s + w[i] * v[k], 0) / w.reduce((a, b) => a + b));
	for (let i = 0; i < q.length - 3; i++) {
		const [, p1, p2, p3] = q.slice(i, i + 4);
		out.push(mix([2, 1], p1, p2), mix([1, 2], p1, p2), mix([1, 4, 1], p1, p2, p3));
	}
	return out;
}

// A cubic Bézier line: p is the start point, then triples [c1, c2, end].
export function curve(c, cls, p, { heads = 'end', head } = {}) {
	let d = `M${pt(p[0])}`;
	for (let i = 1; i < p.length; i += 3) d += ` C${pt(p[i])} ${pt(p[i + 1])} ${pt(p[i + 2])}`;
	c.parts.push(`<path class="${cls}" d="${d}"${marks(c, head, heads)} />`);
}

// A route around a ring centre: way is [[r, a], …]; consecutive points share r (an arc) or a (a radial
// run). Corners are rounded by 8 units.
export function ringRoute(c, cls, cx, cy, way, { heads = 'end', head } = {}) {
	const P = polar(cx, cy), lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
	const segs = way.slice(1).map(([r1, a1], i) => {
		const [r0, a0] = way[i];
		if (Math.abs(a0 - a1) < 1e-9) return [P(r0, a0), P(r1, a1)];
		const n = Math.max(2, Math.trunc((Math.abs(a1 - a0) * r0) / 4));
		return Array.from({ length: n + 1 }, (_, k) => P(r0, a0 + ((a1 - a0) * k) / n));
	});
	const trim = (pts, d, fromHead) => { // drop length d from the start (fromHead) or the end of a polyline
		pts = fromHead ? [...pts] : [...pts].reverse();
		while (pts.length > 1) {
			const L = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]);
			if (L > d) { pts[0] = lerp(pts[0], pts[1], d / L); break; }
			d -= L; pts.shift();
		}
		return fromHead ? pts : pts.reverse();
	};
	let d = `M${pt(segs[0][0])}`;
	segs.forEach((sg, i) => {
		if (i > 0) sg = trim(sg, M.u, true);
		if (i < segs.length - 1) sg = trim(sg, M.u, false);
		if (i > 0) d += ` Q${pt(segs[i][0])} ${pt(sg[0])}`;
		d += sg.slice(1).map((p) => ` L${pt(p)}`).join('');
	});
	c.parts.push(`<path class="${cls}" d="${d}"${marks(c, head, heads)} />`);
}
