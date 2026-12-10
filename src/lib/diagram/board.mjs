// Ported from figure-system board.js at 3d1f27f; site setup only (SVG with .dg-* classes, no inline styles).
import metrics from './metrics.json' with { type: 'json' };

export const M = { u: 8, w: 768, fs: { title: 16, node: 15, text: 14, caps: 13, sub: 13, note: 13 } };

// Per class: [size, font key, letter-spacing em, uppercase]. Unlisted classes behave as node text.
const ROLE = {
	'dg-title': [M.fs.title, 'outfit-800', -0.01, false],
	'dg-caps': [M.fs.caps, 'outfit-800', 0.06, true],
	'dg-text': [M.fs.text, 'outfit-400', 0, false],
	'dg-note': [M.fs.note, 'outfit-400', 0, false],
	'dg-sub': [M.fs.sub, 'mono-400', 0.02, false],
};
const role = (cls) => ROLE[cls] ?? [M.fs.node, 'outfit-500', 0, false];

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
	if (c.errors.length) throw new Error(`diagram ${c.id}: ${c.errors.join('; ')}`);
	return `<svg class="dg dg--wide" viewBox="0 0 ${M.w} ${h}" role="${role}" aria-label="${esc(aria).replace(/"/g, '&quot;')}">${defs(c.id)}${c.parts.join('')}</svg>`;
}
