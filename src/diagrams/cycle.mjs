// The City Induction cycle: formulation, generation and evaluation inside a GIS/CAD container, each with its
// supporting theory, over one database split into existing and produced data.
// Sources: Duarte et al. (2012), fig. 1, p. 84; Moreira (2018), figs. 05 and 06, p. 69.
// Record: docs/superpowers/plans/2026-12-08-cim-site/records/12-cycle-figure-sources.md
// Canvas 768 x 624, grid 8. Axis x = 384; phases at y 192 (x 384) and y 304 (x 264, 504); theories at y 96 and 396;
// split server at (384, 536); read run at x 112, update run at x 656; read and update labels both below y 536; loop at y 592.
// Icons (owner, 2026-12-10; spec 2026-12-10 §5.7): Phosphor tiles on the phases, icons in the database halves, marks on read/update.
import { canvas, svg, phase, theory, splitServer, box, conn, branch, port } from '../lib/diagram/board.mjs';

export const meta = {
	id: 'cy',
	legend: {
		'pt-br': [['phase', 'fases do processo'], ['theory', 'teoria de apoio'], ['split', 'banco: dados existentes e produzidos'], ['env', 'ambiente SIG / CAD'], ['flow', 'fluxo de informação'], ['rel', 'apoio da teoria à fase'], ['loop', 'volta seguinte']],
		en: [['phase', 'process phases'], ['theory', 'supporting theory'], ['split', 'database: existing and produced data'], ['env', 'GIS / CAD environment'], ['flow', 'information flow'], ['rel', 'theory supporting the phase'], ['loop', 'next round']],
	},
};

const L = {
	'pt-br': {
		aria: 'O processo City Induction dentro de um contêiner SIG/CAD: a avaliação no alto, a formulação embaixo à esquerda e a geração embaixo à direita, cada fase com sua teoria de apoio (sintaxe espacial, linguagem de padrões, gramática da forma). A formulação leva à geração, e a avaliação troca informação com as duas. Embaixo, um banco de dados em duas metades: os dados existentes, lidos pela formulação e pela avaliação, e os dados produzidos, que a geração grava. O contexto produzido vira o contexto da volta seguinte.',
		env: 'SIG / CAD', e: 'AVALIAÇÃO', f: 'FORMULAÇÃO', g: 'GERAÇÃO',
		te: ['sintaxe', 'espacial'], tf: ['linguagem', 'de padrões'], tg: ['gramática', 'da forma'],
		left: 'existente', right: 'produzido', read: 'lê o contexto', update: 'atualiza o contexto', next: 'contexto da volta seguinte',
	},
	en: {
		aria: 'The City Induction process inside a GIS/CAD container: evaluation on top, formulation below left and generation below right, each phase with its supporting theory (space syntax, pattern language, shape grammar). Formulation leads to generation, and evaluation exchanges information with both. Below, a database in two halves: the existing data, read by formulation and evaluation, and the produced data, which generation writes. The produced context becomes the context of the next round.',
		env: 'GIS / CAD', e: 'EVALUATION', f: 'FORMULATION', g: 'GENERATION',
		te: ['space', 'syntax'], tf: ['pattern', 'language'], tg: ['shape', 'grammar'],
		left: 'existing', right: 'produced', read: 'reads the context', update: 'updates the context', next: 'context of the next round',
	},
};

export function draw(locale) {
	const t = L[locale], c = canvas('cy');
	box(c, 160, 24, 448, 440, t.env);
	const th = (cx, cy, lines) => theory(c, cx, cy, lines);
	const sE = th(384, 96, t.te), sF = th(264, 396, t.tf), sG = th(504, 396, t.tg);
	const ev = phase(c, 384, 192, t.e, { icon: 'ranking' }), fo = phase(c, 264, 304, t.f, { icon: 'clipboard-text' }), ge = phase(c, 504, 304, t.g, { icon: 'git-fork' });
	const db = splitServer(c, 384, 536, { left: t.left, right: t.right, icons: ['map-trifold', 'compass-tool'] });

	conn(c, 'rel', port(sE, 'S'), port(ev, 'N'), { heads: 'none' });
	conn(c, 'rel', port(sF, 'N'), port(fo, 'S'), { heads: 'none' });
	conn(c, 'rel', port(sG, 'N'), port(ge, 'S'), { heads: 'none' });
	conn(c, 'flow', port(fo, 'E'), port(ge, 'W'));
	conn(c, 'flow', port(ev, 'S', -16), port(fo, 'N'), { heads: 'both', via: 248 });
	conn(c, 'flow', port(ev, 'S', 16), port(ge, 'N'), { heads: 'both', via: 248 });
	conn(c, 'flow', port(db, 'W'), port(ev, 'W'), { via: 112, label: t.read, labelAt: 'below', icon: 'download-simple' });
	branch(c, 'flow', { x: 112, y: 336, nx: 0, ny: -1 }, port(fo, 'W'));
	conn(c, 'flow', port(ge, 'E'), port(db, 'E'), { via: 656, label: t.update, labelAt: 'below', icon: 'upload-simple' });
	conn(c, 'loop', { x: 400, y: 568, nx: 0, ny: 1 }, { x: 368, y: 568, nx: 0, ny: 1 }, { via: 592, label: t.next, labelAt: 'below' });
	return svg(c, { h: 624, aria: t.aria });
}
