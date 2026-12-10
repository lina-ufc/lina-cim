// The shared database at the centre, the applications around it, each reading and writing it.
// Owner's text (2026-12-10); sources: Moreira's papers P2017, P2020, P2022, P2022R (docs/notes/cim-view-synthesis.md).
// Owner choices for this figure only: one undivided database (not the split hexagon of `cycle`), two-headed
// arrows carry read and write, every application node the same size, text axes on the database axis.
// Canvas 768, axis x = 384. Nodes shift 20 left so the text right of the icon tile sits on the axis.
import { canvas, svg, phase, server, box, conn, port, icon, text, textWidth } from '../lib/diagram/board.mjs';

export const meta = {
	id: 'hb',
	legend: {
		'pt-br': [['server', 'banco de dados (SGBDR)'], ['phase', 'aplicação'], ['env', 'modelador algorítmico'], ['flow', 'leitura e gravação']],
		en: [['server', 'database (RDBMS)'], ['phase', 'application'], ['env', 'algorithmic modeller'], ['flow', 'read and write']],
	},
};

const L = {
	'pt-br': {
		aria: 'Um único banco de dados espacial, gerido por um SGBDR, no centro. Em volta, ligados a ele por setas nos dois sentidos: aplicações web, o SIG, as análises estatísticas e preditivas e o modelador algorítmico, que reúne uma interface visual de programação ligada a um CAD.',
		db: 'SGBDR', web: ['Aplicações web'], gis: ['SIG'], st: ['Estatística', 'e predição'], ivp: ['Interface visual', 'de programação'], cad: ['CAD'], ma: 'modelador algorítmico',
	},
	en: {
		aria: 'One spatial database, managed by an RDBMS, at the centre. Around it, linked by two-way arrows: web applications, the GIS, statistical and predictive analysis, and the algorithmic modeller, which joins a visual programming interface to a CAD.',
		db: 'RDBMS', web: ['Web applications'], gis: ['GIS'], st: ['Statistics', 'and prediction'], ivp: ['Visual programming', 'interface'], cad: ['CAD'], ma: 'algorithmic modeller',
	},
};

const f = (v) => +v.toFixed(1);

export function draw(locale) {
	const t = L[locale], c = canvas('hb'), cx = 384, cy = 224, R = 232, H = 64, S = 20;
	const all = [t.web, t.gis, t.st, t.ivp, t.cad].flat();
	const W = Math.max(144, Math.ceil((Math.max(...all.map((l) => textWidth(l, 'dg-caps'))) + 16) / 8) * 8);
	// Application node: one size for all; lines centred in the space right of the icon tile.
	const node = (x, y, lines, ic) => {
		const r = phase(c, x, y, '', { w: W, h: H, icon: ic });
		lines.forEach((l, i) => text(c, r.x + 40 + W / 2, y + 5 - 8 * (lines.length - 1) + 16 * i, l, 'dg-caps', { inside: { x0: r.x + 40, y0: r.y, x1: r.x + r.w, y1: r.y + H } }));
		return r;
	};

	const d = server(c, cx, cy, { r: 44 });
	icon(c, 'database', cx - 12, cy - 22, 24, 'dg-icon--on-dark');
	text(c, cx, cy + 20, t.db, 'dg-sub dg-on-dark');

	const web = node(cx - S, cy - 112 - H / 2, t.web, 'browser'); // same gap above the database as the modeller below
	const gis = node(cx - R - 24, cy, t.gis, 'globe-hemisphere-west');
	const st = node(cx + R + 24, cy, t.st, 'chart-line-up');

	// Algorithmic modeller: hatch and an outline that breaks for its name on the bottom edge.
	const pad = 24, by = cy + 112, bw = W + 40 + 2 * pad, bh = pad + H + 40 + H + pad, bx = cx - S - bw / 2, br = 8;
	const tw = textWidth(t.ma, 'dg-sub') + 16, x1 = bx + bw, y1 = by + bh;
	box(c, bx, by, bw, bh, null); // hatch only; the outline below replaces its rectangle
	c.parts.pop();
	c.parts.push(`<path class="dg-box" d="M${f(cx + tw / 2)},${y1} H${x1 - br} Q${x1},${y1} ${x1},${y1 - br} V${by + br} Q${x1},${by} ${x1 - br},${by} H${bx + br} Q${bx},${by} ${bx},${by + br} V${y1 - br} Q${bx},${y1} ${bx + br},${y1} H${f(cx - tw / 2)}" />`);
	text(c, cx, y1 + 4.5, t.ma, 'dg-sub');
	const ivp = node(cx - S, by + pad + H / 2, t.ivp, 'graph');
	const cad = node(cx - S, by + pad + H + 40 + H / 2, t.cad, 'pencil-ruler');

	conn(c, 'flow', port(d, 'N'), port(web, 'S', S), { heads: 'both' });
	conn(c, 'flow', port(d, 'W'), port(gis, 'E'), { heads: 'both' });
	conn(c, 'flow', port(d, 'E'), port(st, 'W'), { heads: 'both' });
	conn(c, 'flow', port(d, 'S'), port(ivp, 'N', S), { heads: 'both' });
	conn(c, 'flow', port(ivp, 'S', S), port(cad, 'N', S), { heads: 'both' });
	return svg(c, { h: y1 + 24, aria: t.aria });
}
