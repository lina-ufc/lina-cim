// Writes src/lib/diagram/metrics.json: advance width per em for the site fonts.
// Run once (node scripts/font-metrics.mjs); the JSON is committed.
import { readFileSync, writeFileSync } from 'node:fs';

const dir = new URL('../src/styles/lina/fonts/', import.meta.url);
const fonts = {
	'outfit-400': 'Outfit-Regular.ttf',
	'outfit-500': 'Outfit-Medium.ttf',
	'outfit-800': 'Outfit-ExtraBold.ttf',
	'mono-400': 'JetBrainsMono-Regular.ttf',
};
const chars = [...Array(0x7f - 0x20)].map((_, i) => String.fromCharCode(0x20 + i)).concat([...'áàâãéêíóôõúçÁÀÂÃÉÊÍÓÔÕÚÇ']);

function load(file) {
	const b = readFileSync(new URL(file, dir));
	const t = {};
	for (let i = 0, n = b.readUInt16BE(4); i < n; i++) {
		const o = 12 + i * 16;
		t[b.toString('latin1', o, o + 4)] = b.readUInt32BE(o + 8);
	}
	const upm = b.readUInt16BE(t.head + 18);
	const nHm = b.readUInt16BE(t.hhea + 34);
	// cmap: take a format 4 subtable
	let sub;
	for (let i = 0, n = b.readUInt16BE(t.cmap + 2); i < n; i++) {
		const off = t.cmap + b.readUInt32BE(t.cmap + 4 + i * 8 + 4);
		if (b.readUInt16BE(off) === 4) sub = off;
	}
	const segs = b.readUInt16BE(sub + 6) / 2;
	const end = sub + 14, start = end + segs * 2 + 2, delta = start + segs * 2, range = delta + segs * 2;
	const glyph = (cp) => {
		for (let s = 0; s < segs; s++) {
			if (cp > b.readUInt16BE(end + s * 2) || cp < b.readUInt16BE(start + s * 2)) continue;
			const ro = b.readUInt16BE(range + s * 2);
			if (!ro) return (cp + b.readUInt16BE(delta + s * 2)) & 0xffff;
			const g = b.readUInt16BE(range + s * 2 + ro + (cp - b.readUInt16BE(start + s * 2)) * 2);
			return g ? (g + b.readUInt16BE(delta + s * 2)) & 0xffff : 0;
		}
		return 0;
	};
	const adv = (g) => b.readUInt16BE(t.hmtx + Math.min(g, nHm - 1) * 4);
	return Object.fromEntries(chars.map((c) => [c, +(adv(glyph(c.codePointAt(0))) / upm).toFixed(4)]));
}

const out = Object.fromEntries(Object.entries(fonts).map(([k, f]) => [k, load(f)]));
writeFileSync(new URL('../src/lib/diagram/metrics.json', import.meta.url), JSON.stringify(out) + '\n');
