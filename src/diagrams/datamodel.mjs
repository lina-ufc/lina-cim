// The shared spatial database as an updated reading of Gil, Almeida and Duarte's urban design data model:
// the urban-environment schema (five groups), the design-process schema (seven groups, plan elements and
// design support), one schema per proposal with the structure of the urban environment, and the platforms
// that read and write it.
// Sources: Gil, Almeida and Duarte (2011), fig. 1, p. 145; text pp. 144-146. Advisory read:
// docs/superpowers/plans/2026-12-08-cim-site/records/12-datamodel-figure-sources.md
// From the source: the two schemas and their groups (p. 145); the proposal schemas, identical in structure to
// the urban environment (p. 145) and written by design generation (p. 146); design support holding rules,
// goals and assessment outcomes for each proposal (p. 145). Our update (owner, 2026-12-10): the platforms
// (GIS on the urban environment, CAD with visual programming on the proposals) replace AutoCAD Map 3D;
// group codes, table names and product names dropped; external data sources loaded into the urban
// environment (pp. 144, 147); the generation module was not integrated in the
// source (p. 150), so the CAD-to-proposals flow is our reading; the indicator flows (owner, 2026-12-10)
// follow p. 149 (indicator functions in the database) and p. 145 (indicator results and scores).
// Canvas 768 x 720, grid 8. Over the urban environment, data sources (y 16-48) feed the GIS (y 80-144); CAD and
// VPI (y 80-144) sits over the proposals; database box y 160-704; schemas from y 176 (urban environment x 24-248,
// design process x 496-752); proposals x 320-448 from y 440; indicators disc at (400, 656), its flow up x 472.
import { canvas, svg, phase, box, band, item, conn, port, text } from '../lib/diagram/board.mjs';

export const meta = {
	id: 'dm',
	legend: {
		'pt-br': [['env', 'banco de dados espacial'], ['band', 'esquema'], ['item', 'grupo de dados'], ['phase', 'plataforma'], ['bg', 'cálculo no banco'], ['flow', 'fluxo de dados'], ['rel', 'relação entre esquemas']],
		en: [['env', 'spatial database'], ['band', 'schema'], ['item', 'data group'], ['phase', 'platform'], ['bg', 'calculation in the database'], ['flow', 'data flow'], ['rel', 'relation between schemas']],
	},
};

const L = {
	'pt-br': {
		aria: 'Um banco de dados espacial com três partes. À esquerda, o esquema do ambiente urbano, com cinco grupos: paisagem, construído, redes de mobilidade, limites e sistema de informação. À direita, o esquema do processo de projeto, com os elementos do plano (zonas, eixos, pontos focais) e o apoio ao projeto (regulação, análise, metas e resultados da avaliação). Embaixo, ao centro, as propostas, um esquema por proposta, com a mesma estrutura do ambiente urbano. Funções dentro do banco calculam indicadores de cada proposta e os gravam no apoio ao projeto. Fora do banco, fontes de dados externas entram pelo SIG, que lê e grava o ambiente urbano, e o CAD com interface visual de programação (IVP) lê e grava as propostas.',
		db: 'BANCO DE DADOS ESPACIAL', ue: 'AMBIENTE URBANO', dp: 'PROCESSO DE PROJETO', pr: 'PROPOSTAS', prN: 'proposta 1…n',
		ueI: ['Paisagem', 'Construído', 'Redes de mobilidade', 'Limites', 'Sistema de informação'],
		set1: 'elementos do plano', dp1: ['Zonas', 'Eixos', 'Pontos focais'],
		set2: 'apoio ao projeto', dp2: ['Regulação do sítio e do projeto', 'Análise do sítio e do projeto', 'Metas de avaliação', 'Resultados da avaliação'],
		same: 'mesma estrutura', ind: ['Indicadores', 'funções no banco'],
		src: 'Fontes de dados', gis: ['SIG'], cad: ['CAD e IVP'],
	},
	en: {
		aria: 'A spatial database in three parts. Left, the urban environment schema, with five groups: landscape, built, mobility networks, boundaries and information system. Right, the design process schema, with the plan elements (zones, axes, focal points) and design support (regulations, analysis, evaluation goals and outcomes). Bottom centre, the proposals, one schema per proposal, with the same structure as the urban environment. Functions inside the database compute indicators from each proposal and write them to design support. Outside the database, external data sources come in through the GIS, which reads and writes the urban environment, and the CAD with a visual programming interface (VPI) reads and writes the proposals.',
		db: 'SPATIAL DATABASE', ue: 'URBAN ENVIRONMENT', dp: 'DESIGN PROCESS', pr: 'PROPOSALS', prN: 'proposal 1…n',
		ueI: ['Landscape', 'Built', 'Mobility networks', 'Boundaries', 'Information system'],
		set1: 'plan elements', dp1: ['Zones', 'Axes', 'Focal points'],
		set2: 'design support', dp2: ['Site and design regulations', 'Site and design analysis', 'Evaluation goals', 'Evaluation outcomes'],
		same: 'same structure', ind: ['Indicators', 'database functions'],
		src: 'Data sources', gis: ['GIS'], cad: ['CAD and VPI'],
	},
};

export function draw(locale) {
	const t = L[locale], c = canvas('dm'), top = 160, H = 544, y0 = top + 32;
	const db = box(c, 8, top, 752, H, t.db, { tabAt: 'bottom-left' });

	// Urban environment, existing or planned (p. 144).
	const ue = band(c, 24, y0, 224, 248);
	text(c, 40, y0 + 25, t.ue, 'dg-caps', { anchor: 'start' });
	t.ueI.forEach((l, i) => item(c, 32, y0 + 40 + 40 * i, 208, l));

	// Design process: plan elements (groups 6-8) and design support (groups 9-12), p. 145.
	const dp = band(c, 496, y0, 256, 376);
	text(c, 512, y0 + 25, t.dp, 'dg-caps', { anchor: 'start' });
	text(c, 512, y0 + 52, t.set1, 'dg-note', { anchor: 'start' });
	t.dp1.forEach((l, i) => item(c, 504, y0 + 64 + 40 * i, 240, l));
	text(c, 512, y0 + 200, t.set2, 'dg-note', { anchor: 'start' });
	t.dp2.forEach((l, i) => item(c, 504, y0 + 212 + 40 * i, 240, l));

	// Proposals: a stack of schemas, the front one at x 320.
	const px = 320, py = y0 + 264, w = 128, h = 112;
	[16, 8, 0].forEach((d) => band(c, px + d, py + d, w, h));
	const front = { kind: 'rect', x: px, y: py, w, h }, back = { kind: 'rect', x: px + 16, y: py + 16, w, h };
	text(c, px + 12, py + 41, t.pr, 'dg-caps', { anchor: 'start' });
	text(c, px + 12, py + 61, t.prN, 'dg-sub', { anchor: 'start' });
	conn(c, 'rel', port(ue, 'S', -16), port(front, 'W'), { heads: 'none', label: t.same, labelAt: 'above' });
	// Indicators computed from each proposal by functions inside the database (p. 149), written to the
	// design-support groups: site and design analysis, evaluation outcomes (p. 145).
	const ind = { kind: 'circle', cx: 400, cy: y0 + 464, r: 24 };
	c.parts.push(`<circle class="dg-bg" cx="${ind.cx}" cy="${ind.cy}" r="${ind.r}" />`);
	text(c, ind.cx - 36, ind.cy - 3, t.ind[0], 'dg-text', { anchor: 'end' });
	text(c, ind.cx - 36, ind.cy + 15, t.ind[1], 'dg-sub', { anchor: 'end' });
	conn(c, 'flow', port(back, 'S'), port(ind, 'N'));
	conn(c, 'flow', port(ind, 'E'), port(dp, 'W', 288 - 188), { via: 472 });

	// Platforms (our update), each over the schema it reads and writes.
	const node = (x, W, lines, ic) => {
		const r = phase(c, x, 112, '', { w: W, h: 64, icon: ic });
		lines.forEach((l, i) => text(c, r.x + 40 + W / 2, 117 - 8 * (lines.length - 1) + 16 * i, l, 'dg-caps', { inside: { x0: r.x + 40, y0: r.y, x1: r.x + r.w, y1: r.y + 64 } }));
		return r;
	};
	// Data sources enter the urban environment through the GIS (owner, 2026-12-10).
	const src = item(c, 68, 16, 136, t.src), gis = node(136, 72, t.gis, 'globe-hemisphere-west');
	conn(c, 'flow', port(src, 'S'), port(gis, 'N'));
	conn(c, 'flow', port(gis, 'S'), port(ue, 'N'), { heads: 'both' });
	conn(c, 'flow', port(node(384, 112, t.cad, 'graph'), 'S'), port(front, 'N'), { heads: 'both' });
	return svg(c, { h: top + H + 16, aria: t.aria });
}
