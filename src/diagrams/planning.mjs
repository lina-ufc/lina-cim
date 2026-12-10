// The six stages of planning in two arrangements, side by side. Redraw of Moreira (2018, figs. 02 and 03, p. 63),
// after Moreira and Andrade (2018). Left: classic regulatory planning, a linear chain with no return. Right:
// contemporary planning, a ring in which every stage exchanges information with every other, both ways.
// Owner (2026-12-10): no description/prediction/prescription; ring keeps the original's links between all stages,
// arrangement 1 of the sketches (curved chords, ends spread along each stage's edge).
// Ring links are drawn here, outside conn(): their crossings are the figure.
import { canvas, svg, phase, text, conn, port } from '../lib/diagram/board.mjs';

export const meta = {
	id: 'pl',
	legend: {
		'pt-br': [['phase', 'etapa do planejamento'], ['flow', 'fluxo de informação']],
		en: [['phase', 'planning stage'], ['flow', 'information flow']],
	},
};

const L = {
	'pt-br': {
		aria: 'As mesmas seis etapas do planejamento, descrição do problema, definição de objetivos, geração de alternativas, escolha da melhor alternativa, implementação e monitoramento, em duas disposições. À esquerda, o planejamento regulatório clássico as encadeia numa linha, sem retorno. À direita, o planejamento contemporâneo as dispõe num anel em que cada etapa troca informação nos dois sentidos com todas as outras.',
		st: [['descrição', 'do problema'], ['definição', 'de objetivos'], ['geração de', 'alternativas'], ['escolha da melhor', 'alternativa'], ['implementação'], ['monitoramento']],
		ta: 'Regulatório clássico', sa: 'cadeia linear, sem retorno', tb: 'Contemporâneo', sb: 'incremental, com retroalimentação',
	},
	en: {
		aria: 'The same six planning stages, problem description, goal definition, generation of alternatives, choice of the best alternative, implementation and monitoring, in two arrangements. On the left, classic regulatory planning chains them in a line, with no return. On the right, contemporary planning sets them in a ring where each stage exchanges information both ways with every other.',
		st: [['problem', 'description'], ['goal', 'definition'], ['generation of', 'alternatives'], ['choice of the best', 'alternative'], ['implementation'], ['monitoring']],
		ta: 'Classic regulatory', sa: 'linear chain, no return', tb: 'Contemporary', sb: 'incremental, with feedback',
	},
};

const f = (v) => +v.toFixed(1);
const D = (deg) => (deg * Math.PI) / 180;

export function draw(locale) {
	const t = L[locale], c = canvas('pl'), W = 144, H = 56, GAP = 4;
	const label = (x, y, lines) => {
		const r = phase(c, x, y, '', { w: W, h: H });
		lines.forEach((l, n) => text(c, x, y + 5 - 8 * (lines.length - 1) + 16 * n, l, 'dg-text', { inside: { x0: r.x, y0: r.y, x1: r.x + W, y1: r.y + H } }));
		return r;
	};
	c.parts.push(`<line class="dg-rule" x1="272" y1="24" x2="272" y2="520" />`);
	text(c, 136, 32, t.ta, 'dg-title'); text(c, 136, 52, t.sa, 'dg-sub');
	text(c, 520, 32, t.tb, 'dg-title'); text(c, 520, 52, t.sb, 'dg-sub');

	// Chain: one column, one way.
	const ch = t.st.map((l, i) => label(136, 112 + 80 * i, l));
	ch.slice(1).forEach((r, i) => conn(c, 'flow', port(ch[i], 'S'), port(r, 'N')));

	// Ring: an ellipse, top stage first, clockwise.
	const cx = 520, cy = 312, RX = 168, RY = 200, ang = [-90, -30, 30, 90, 150, 210];
	const at = (a) => [cx + RX * Math.cos(D(a)), cy + RY * Math.sin(D(a))];
	const P = ang.map(at);
	const both = ` marker-start="url(#pl-flow)" marker-end="url(#pl-flow)"`;
	const path = (d) => c.parts.push(`<path class="dg-flow" d="${d}"${both} />`);
	// Edge point of node i on the ray from origin o (inside the node) toward (x, y), pushed out by GAP.
	const clip = (i, [ox, oy], x, y) => {
		const dx = x - ox, dy = y - oy, n = Math.hypot(dx, dy);
		const rx = W / 2 - Math.sign(dx) * (ox - P[i][0]), ry = H / 2 - Math.sign(dy) * (oy - P[i][1]);
		const s = Math.min(Math.abs(rx / dx || Infinity), Math.abs(ry / dy || Infinity));
		return [ox + dx * s + (dx / n) * GAP, oy + dy * s + (dy / n) * GAP];
	};

	// Neighbours: arcs along the ring, from where it leaves one node to where it meets the next.
	const out = (i, a) => { const [x, y] = at(a); return Math.abs(x - P[i][0]) > W / 2 + GAP || Math.abs(y - P[i][1]) > H / 2 + GAP; };
	const exit = (i, s) => { let a = ang[i]; while (!out(i, a)) a += s * 0.25; return a; };
	ang.forEach((a, i) => {
		const j = (i + 1) % 6, [x0, y0] = at(exit(i, 1)), [x1, y1] = at(a + 60 + (exit(j, -1) - ang[j]));
		path(`M${f(x0)},${f(y0)} A${RX},${RY} 0 0 1 ${f(x1)},${f(y1)}`);
	});

	// The rest: stages two apart by chords bowed toward the centre, opposite stages by diameters.
	// Each node's three ends leave from origins spread along its tangent, ordered by where the aim lies.
	const links = [];
	for (let i = 0; i < 6; i++) { const j = (i + 2) % 6, k = 0.35; links.push([i, j, [cx + ((P[i][0] + P[j][0]) / 2 - cx) * k, cy + ((P[i][1] + P[j][1]) / 2 - cy) * k]]); }
	for (let i = 0; i < 3; i++) links.push([i, i + 3, null]);
	const aim = ([i, j, q], me) => q ?? P[me === i ? j : i];
	const org = new Map();
	for (let n = 0; n < 6; n++) {
		const tx = -RX * Math.sin(D(ang[n])), ty = RY * Math.cos(D(ang[n])), tn = Math.hypot(tx, ty);
		const mine = links.filter(([i, j]) => i === n || j === n);
		mine.map((l) => { const [x, y] = aim(l, n); return [((x - P[n][0]) * tx + (y - P[n][1]) * ty) / tn, l]; })
			.sort((a, b) => a[0] - b[0])
			.forEach(([, l], r) => org.set(`${links.indexOf(l)}:${n}`, [P[n][0] + (tx / tn) * (r - 1) * 20, P[n][1] + (ty / tn) * (r - 1) * 20]));
	}
	links.forEach((l, li) => {
		const [i, j, q] = l, [x0, y0] = clip(i, org.get(`${li}:${i}`), ...aim(l, i)), [x1, y1] = clip(j, org.get(`${li}:${j}`), ...aim(l, j));
		path(q ? `M${f(x0)},${f(y0)} Q${f(q[0])},${f(q[1])} ${f(x1)},${f(y1)}` : `M${f(x0)},${f(y0)} L${f(x1)},${f(y1)}`);
	});
	P.forEach(([x, y], i) => label(x, y, t.st[i]));
	return svg(c, { h: 560, aria: t.aria });
}
