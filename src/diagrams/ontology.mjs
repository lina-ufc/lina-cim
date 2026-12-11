// The City Induction city ontology: 32 object classes in eight systems, with every primary and secondary
// relation between them. Sources: Beirão (2012), fig. 9, p. 93; Moreira (2018), fig. 04, p. 67.
// Edge list traced from the thesis raster: docs/superpowers/plans/2026-12-08-cim-site/records/12-ontology-figure-edges.md
// Owner layout E5 (2026-12-10): systems as ring panels in thesis order 01–08, no CIDADE node (the ring is the
// city), the bus of the source expanded to node-to-node links, one port per class (the side facing the centre,
// heads overlap there), cross-system links as clamped cubic B-splines through system hubs (bundling 0.85),
// links that end on a whole system routed outside the ring, line colour = source system.
// Exceptions to the 2026-12-09 spec (§4.2), approved by the owner 2026-12-10: eight colours, one per system;
// curved, diagonal lines; 9-unit heads; secondary dashed in the system colour; names 12, codes 11.5 / 10.5 with a 46rem minimum width.
// Canvas 768 wide, ring centre (384, 384), ring radius 200; system key below the ring.
import { canvas, svg, text, polar, ringHead, sector, bspline, curve, ringRoute } from '../lib/diagram/board.mjs';

export const meta = {
	id: 'on',
	legend: {
		'pt-br': [['onto', 'classe de objetos'], ['prim', 'relação primária'], ['sec', 'relação secundária']],
		en: [['onto', 'object class'], ['prim', 'primary relation'], ['sec', 'secondary relation']],
	},
};

const SYS = {
	'01': ['AN', 'SN', 'TN', 'NO', 'SD', 'CR', 'SC'], '02': ['UU', 'BL', 'BD'], '03': ['RP', 'ZO', 'UP', 'BLP', 'BP'],
	'04': ['TO', 'NF', 'TM', 'SM'], '05': ['FP', 'LM'], '06': ['ST', 'SQ', 'PA', 'SQm', 'SQs'], '07': ['PSU', 'BU', 'LU'], '08': ['UF', 'FC', 'MA'],
};
// Primary relations; the bus of the source (BL, UP, BLP, ZO, BD joined, heads at LU and UU) is expanded.
const BUS = [['BL', 'UP', 'BLP', 'ZO', 'BD'], ['LU', 'UU']];
const PRIM = [
	['AN', 'SN'], ['AN', 'TN'], ['AN', 'NO'], ['SN', 'SD'], ['TN', 'SD'], ['NO', 'CR'], ['SD', 'SC'], ['UU', 'BL'], ['BL', 'BD'],
	['SD', 'BLP'], ['ZO', 'RP'], ['RP', 'UP'], ['ZO', 'UP'], ['UP', 'BLP'], ['BLP', 'BP'],
	['TO', 'TM'], ['NF', 'TM'], ['TM', 'SM'], ['FP', 'LM'], ['SC', 'ST'], ['SC', 'UF'], ['SC', 'MA'], ['CR', 'MA'],
	['BD', 'FC'], ['BD', 'BU'], ['BP', 'BU'], ['LU', 'BU'], ['SQ', 'SQm'], ['SQ', 'SQs'], ['SQm', 'PSU'], ['SQs', 'PSU'], ['UF', 'MA'], ['FC', 'MA'],
	...BUS[0].flatMap((a) => BUS[1].map((b) => [a, b])),
];
const BOTH = [['BL', 'BLP']];
const SEC = [
	['FP', 'AN'], ['AN', 'UU'], ['AN', 'UP'], ['ZO', 'UU'], ['RP', 'UU'], ['UP', 'UU'], ['NF', 'UU'], ['TO', 'ZO'], ['TO', 'FP'], ['SM', 'ZO'],
	['BL', 'SQ'], ['BLP', 'SQ'], ['LM', 'SQ'], ['UP', 'PA'], ['SM', 'PA'], ['SM', 'LU'], ['LM', 'UF'], ['ST', 'SQ'], ['SQ', 'PA'],
	['ST', 'PSU'], ['SQ', 'PSU'], ['PA', 'PSU'], ['ST', 'FC'], ['SQ', 'FC'], ['PSU', 'MA'], ['PSU', 'UF'], ['BU', 'FC'],
];

const L = {
	'pt-br': {
		aria: 'A ontologia da cidade do City Induction em um anel de oito sistemas: redes, blocos, zonas, paisagem, pontos focais, espaços públicos, atividades e detalhes. Cada sistema reúne suas classes de objetos, 32 ao todo, ligadas por relações primárias (linhas cheias) e secundárias (tracejadas), coloridas pelo sistema de onde partem.',
		note: 'cor da linha: sistema de origem',
		sys: { '01': 'redes', '02': 'blocos', '03': 'zonas', '04': 'paisagem', '05': 'pontos focais', '06': 'espaços públicos', '07': 'atividades', '08': 'detalhes' },
		name: {
			AN: ['redes axiais'], SN: ['nomenclatura', 'das vias'], TN: ['rede de', 'transporte'], NO: ['nós de via', '(cruzamentos)'], SD: ['descrições', 'das vias'],
			CR: ['tipos de', 'cruzamentos'], SC: ['componentes', 'da via'], UU: ['unidades', 'urbanas', '(vizinhanças)'], BL: ['blocos'], BD: ['definições de', 'edificações'],
			RP: ['parcelamento', 'rural'], ZO: ['zoneamento /', 'estratégias de', 'planejamento'], UP: ['lotes urbanos'], BLP: ['quadras'], BP: ['projeção das', 'edificações'],
			TO: ['topografia'], NF: ['características', 'naturais'], TM: ['modelagem', 'do terreno'], SM: ['morfologia', 'do sítio'], FP: ['pontos focais'], LM: ['marcos'],
			ST: ['vias'], SQ: ['praças'], PA: ['parques'], SQm: ['principais', 'praças'], SQs: ['pequenas', 'praças'], PSU: ['uso do espaço', 'público'],
			BU: ['uso das', 'edificações'], LU: ['uso do solo'], UF: ['mobiliário', 'urbano'], FC: ['restrições', 'de fachada'], MA: ['materiais'],
		},
	},
	en: {
		aria: 'The City Induction city ontology as a ring of eight systems: networks, blocks, zones, landscape, focal points, public spaces, activities and details. Each system holds its object classes, 32 in all, joined by primary (solid) and secondary (dashed) relations, coloured by the system they leave from.',
		note: 'line colour: source system',
		sys: { '01': 'networks', '02': 'blocks', '03': 'zones', '04': 'landscape', '05': 'focal points', '06': 'public spaces', '07': 'activities', '08': 'details' },
		name: {
			AN: ['axial network'], SN: ['street', 'nomenclature'], TN: ['transportation', 'network'], NO: ['street nodes', '(crossroads)'], SD: ['street', 'descriptions'],
			CR: ['crossroad', 'types'], SC: ['street', 'components'], UU: ['urban units', '(neigh-', 'bourhoods)'], BL: ['blocks'], BD: ['building', 'definitions'],
			RP: ['rural parcels'], ZO: ['zoning /', 'planning', 'strategies'], UP: ['urban plots'], BLP: ['block parcels'], BP: ['building plots'],
			TO: ['topography'], NF: ['natural', 'features'], TM: ['terrain', 'modelling'], SM: ['site', 'morphology'], FP: ['focal points'], LM: ['landmarks'],
			ST: ['streets'], SQ: ['squares'], PA: ['parks'], SQm: ['main', 'squares'], SQs: ['small', 'squares'], PSU: ['public space', 'use'],
			BU: ['building use'], LU: ['land use'], UF: ['urban', 'furniture'], FC: ['façade', 'constraints'], MA: ['materials'],
		},
	},
};

const W = 768, cx = 384, cy = 384, R = 200, GAP = 0.1, HUB = 0.5, BETA = 0.85;
const NR = 15, PORT = R - NR - 3, LEAD = 34, RI = R - 22, RO = R + 22, RIN = R - 40, ROUT = [R + 140, R + 154];
const P = polar(cx, cy);
const TAU = 2 * Math.PI;

// Class order: thesis order inside each system, a system reversed when that shortens the links.
function layout() {
	const members = Object.fromEntries(Object.entries(SYS).map(([k, v]) => [k, [...v]]));
	const n = Object.values(members).flat().length, step = (TAU - Object.keys(members).length * GAP) / n;
	const angles = () => {
		const a = {};
		let t = -Math.PI / 2 + GAP / 2;
		for (const k in members) {
			for (const c of members[k]) { a[c] = t; t += step; }
			t += GAP;
		}
		return a;
	};
	const all = [...PRIM, ...BOTH, ...SEC];
	const cost = () => { const a = angles(); return all.reduce((s, [x, y]) => s + Math.hypot(Math.cos(a[x]) - Math.cos(a[y]), Math.sin(a[x]) - Math.sin(a[y])), 0); };
	for (let i = 0; i < 3; i++)
		for (const k in members) {
			const c0 = cost();
			members[k].reverse();
			if (cost() >= c0) members[k].reverse();
		}
	return { members, ang: angles(), step };
}
const { members, ang, step } = layout();
const sysof = Object.fromEntries(Object.entries(SYS).flatMap(([k, v]) => v.map((c) => [c, k])));
const keys = Object.keys(SYS);
const edge = Object.fromEntries(keys.map((k) => [k, [ang[members[k][0]] - step / 2 - 0.02, ang[members[k].at(-1)] + step / 2 + 0.02]]));
const hub = Object.fromEntries(keys.map((k) => [k, P(HUB * R, (edge[k][0] + edge[k][1]) / 2)]));
const gap = (k, side) => { // angle of the gap before (0) or after (1) system k
	const i = keys.indexOf(k), o = keys[(i + (side ? 1 : -1) + keys.length) % keys.length];
	let [a, b] = side ? [edge[k][1], edge[o][0]] : [edge[o][1], edge[k][0]];
	if (b < a) b += TAU;
	return (a + b) / 2;
};
const sysPort = (k, side, inset) => edge[k][side] + (side ? -inset : inset); // on a panel's outer edge
const unwrap = (a, ref) => a + TAU * Math.round((ref - a) / TAU);
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

export function draw(locale) {
	const t = L[locale], c = canvas('on');
	for (const k of keys) ringHead(c, k, `--dg-sys-${k}`);
	const cls = (kind, k) => `dg-orel${kind === 's' ? ' dg-orel--sec' : ''} dg-sys-${k}`;

	for (const k of keys) {
		sector(c, 'dg-onto-panel', cx, cy, ...edge[k], RI, RO);
		sector(c, `dg-onto-arc dg-sys-${k}`, cx, cy, ...edge[k], null, RO);
	}

	// Class to class, port to port, leaving and arriving along the radius.
	const link = (a, b, kind, heads = 'end') => {
		const A = P(PORT, ang[a]), B = P(PORT, ang[b]), o = { heads, head: sysof[a] };
		if (sysof[a] === sysof[b]) return curve(c, cls(kind, sysof[a]), [A, P(PORT - LEAD, ang[a]), P(PORT - LEAD, ang[b]), B], o);
		const ctrl = [A, P(PORT - LEAD, ang[a]), hub[sysof[a]], hub[sysof[b]], P(PORT - LEAD, ang[b]), B];
		[2, 3].forEach((i) => (ctrl[i] = lerp(lerp(A, B, i / 5), ctrl[i], BETA)));
		curve(c, cls(kind, sysof[a]), bspline(ctrl), o);
	};
	SEC.forEach(([a, b]) => link(a, b, 's')); // secondary first, primary on top
	PRIM.forEach(([a, b]) => link(a, b, 'p'));
	BOTH.forEach(([a, b]) => link(a, b, 'p', 'both'));

	// Links that end on a whole system, outside the ring through the gaps between systems.
	const route = (way, kind, heads, k) => ringRoute(c, cls(kind, k), cx, cy, way, { heads, head: k });
	let g = gap('02', 0), s = sysPort('01', 1, 0.03); // BL <-> redes: a short hop just outside the panels
	route([[PORT, ang.BL], [RIN, ang.BL], [RIN, g], [RO + 24, g], [RO + 24, s], [RO + 2, s]], 'p', 'both', '02');
	s = sysPort('01', 1, 0.06); g = gap('04', 0); // redes -> TM, clockwise over blocos and zonas
	route([[RO + 2, s], [ROUT[0], s], [ROUT[0], unwrap(g, s)], [RIN, g], [RIN, ang.TM], [PORT, ang.TM]], 's', 'end', '01');
	s = sysPort('01', 0, 0.03); g = unwrap(gap('06', 1), s); // redes -> ST, counter-clockwise over detalhes and atividades
	route([[RO + 2, s], [ROUT[1], s], [ROUT[1], g], [RIN, g], [RIN, unwrap(ang.ST, g)], [PORT, unwrap(ang.ST, g)]], 's', 'end', '01');
	s = sysPort('06', 1, 0.03); let e = unwrap(sysPort('07', 0, 0.03), s); // 06 -> 07
	route([[RO + 2, s], [RO + 24, s], [RO + 24, e], [RO + 2, e]], 's', 'end', '06');
	s = sysPort('06', 1, 0.06); e = unwrap(sysPort('08', 0, 0.03), s); // 06 -> 08
	route([[RO + 2, s], [ROUT[0], s], [ROUT[0], e], [RO + 2, e]], 's', 'end', '06');

	// Class nodes, codes inside, names along the radius outside the ring.
	for (const [k, a] of Object.entries(ang)) {
		const [x, y] = P(R, a);
		c.parts.push(`<circle class="dg-onto-class" cx="${+x.toFixed(1)}" cy="${+y.toFixed(1)}" r="${NR}" />`);
		text(c, x, y + 4, k, `dg-onto-code${k.length === 3 ? ' dg-onto-code--3' : ''}`);
		const deg = ((a * 180) / Math.PI + 360) % 360, flip = deg > 90 && deg < 270, [lx, ly] = P(RO + 8, a), ls = t.name[k];
		ls.forEach((l, i) => text(c, lx, ly + 4 + (i - (ls.length - 1) / 2) * 13, l, 'dg-onto-name', { anchor: flip ? 'end' : 'start', rotate: [flip ? deg + 180 : deg, lx, ly] }));
	}

	// System key: colour bar on a panel swatch, code and name.
	let ky = W + 8;
	text(c, 8, ky, t.note, 'dg-onto-name dg-onto-muted', { anchor: 'start' });
	ky += 26;
	keys.forEach((k, i) => {
		const x = 8 + (i % 4) * 190, y = ky + Math.floor(i / 4) * 26;
		c.parts.push(`<rect class="dg-onto-panel" x="${x}" y="${y - 9}" width="24" height="12" /><rect class="dg-onto-bar dg-sys-${k}" x="${x}" y="${y - 9}" width="24" height="4" />`);
		c.parts.push(`<text x="${x + 32}" y="${y + 2}" class="dg-onto-name"><tspan class="dg-onto-sys">${k}</tspan> ${t.sys[k]}</text>`);
	});
	return svg(c, { h: ky + 26 + 16, aria: t.aria, size: 'ring' });
}
