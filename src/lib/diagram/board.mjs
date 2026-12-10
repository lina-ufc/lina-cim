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

export const canvas = (id) => ({ id, parts: [], labels: [], segs: [], errors: [] });

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function text(c, x, y, str, cls, { anchor = 'middle', inside } = {}) {
	const w = textWidth(str, cls);
	const size = role(cls)[0];
	const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
	const box = { x0, y0: y - 0.8 * size, x1: x0 + w, y1: y + 0.2 * size, str };
	c.labels.push(box);
	if (inside && (box.x0 < inside.x0 + M.u || box.x1 > inside.x1 - M.u || box.y0 < inside.y0 + M.u || box.y1 > inside.y1 - M.u))
		c.errors.push(`label "${str}" overflows its box`);
	c.parts.push(`<text x="${+x.toFixed(1)}" y="${+y.toFixed(1)}" class="${cls}" text-anchor="${anchor}">${esc(str)}</text>`);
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

export function svg(c, { h, aria, role = 'img' }) {
	// A line may not cross a label: segments are axis-aligned, boxes grown by 2 units.
	for (const g of c.segs)
		for (const l of c.labels)
			if (Math.max(g.x0, g.x1) > l.x0 - 2 && Math.min(g.x0, g.x1) < l.x1 + 2 && Math.max(g.y0, g.y1) > l.y0 - 2 && Math.min(g.y0, g.y1) < l.y1 + 2)
				c.errors.push(`${g.kind} crosses "${l.str}"`);
	if (c.errors.length) throw new Error(`diagram ${c.id}: ${c.errors.join('; ')}`);
	return `<svg class="dg dg--wide" viewBox="0 0 ${M.w} ${h}" role="${role}" aria-label="${esc(aria).replace(/"/g, '&quot;')}">${defs(c.id)}${c.parts.join('')}</svg>`;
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

export function box(c, x, y, w, h, tab, { hatch = true } = {}) {
	if (hatch) c.parts.push(`<rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" fill="url(#${c.id}-hatch)" />`);
	c.parts.push(`<rect class="dg-box" x="${x}" y="${y}" width="${w}" height="${h}" />`);
	if (tab) {
		const tw = textWidth(tab, 'dg-sub') + 16; // 8 of padding each side; the tab fits its text by construction
		c.parts.push(`<rect class="dg-tab" x="${f(x + (w - tw) / 2)}" y="${y - 8}" width="${f(tw)}" height="16" />`);
		text(c, x + w / 2, y + 4.5, tab, 'dg-sub');
	}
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
