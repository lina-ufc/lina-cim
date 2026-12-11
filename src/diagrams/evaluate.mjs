// Evaluating: measure, compare, judge. Measuring and comparing are calculated; judging is done between
// people. The alternatives and the statement come in; five kinds of record go back to the process schema.
// Source: chapter 4, "Avaliar: medir, comparar, julgar": analysis versus evaluation (Gil and Duarte, 2008,
// p. 260-261); what evaluation returns (Gil, 2016, p. 80); calculation and discussion (Nourian, 2016, p. 61,
// 111; Harris and Batty, 1993, p. 195). The baseline travels inside the statement (chapter 4, "Formular").
// Canvas 768 x 456, grid 8. Inputs y 16-48; bands y 80-184; steps at y 144 (x 152, 384, 616); process box
// y 216-440 with columns centred under each step.
import { canvas, svg, phase, box, band, item, conn, port, text } from '../lib/diagram/board.mjs';

export const meta = {
	id: 'ev',
	legend: {
		'pt-br': [['phase', 'passo da avaliação'], ['band', 'modo: cálculo ou discussão'], ['item', 'dado'], ['env', 'esquema do processo'], ['flow', 'fluxo de dados']],
		en: [['phase', 'evaluation step'], ['band', 'mode: calculation or discussion'], ['item', 'data'], ['env', 'process schema'], ['flow', 'data flow']],
	},
};

const L = {
	'pt-br': {
		aria: 'Avaliar em três passos. Medir e comparar se calculam; julgar se faz entre pessoas. Medir recebe as alternativas e grava os valores dos indicadores. Comparar recebe o enunciado e a linha de base e grava a distância ao valor de comparação, a diferença à linha de base, o custo da mudança e o perfil por critério. Julgar grava o registro do julgamento: que alternativa segue e o que foi revisto.',
		alts: 'Alternativas', st: 'Enunciado e linha de base', calc: 'CÁLCULO', talk: 'ENTRE PESSOAS',
		m: 'MEDIR', c: 'COMPARAR', j: 'JULGAR', db: 'ESQUEMA DO PROCESSO',
		mOut: 'Valores dos indicadores', cOut: ['Distância ao valor', 'Diferença à linha de base', 'Custo da mudança', 'Perfil por critério'], jOut: 'Registro do julgamento',
	},
	en: {
		aria: 'Evaluating in three steps. Measuring and comparing are calculated; judging is done between people. Measuring receives the alternatives and records the indicator values. Comparing receives the statement and the baseline and records the distance to the comparison value, the difference from the baseline, the cost of change and the profile by criterion. Judging records the judgement: which alternative goes on and what was revised.',
		alts: 'Alternatives', st: 'Statement and baseline', calc: 'CALCULATION', talk: 'BETWEEN PEOPLE',
		m: 'MEASURE', c: 'COMPARE', j: 'JUDGE', db: 'PROCESS SCHEMA',
		mOut: 'Indicator values', cOut: ['Distance to the value', 'Difference from baseline', 'Cost of change', 'Profile by criterion'], jOut: 'Judgement record',
	},
};

export function draw(locale) {
	const t = L[locale], c = canvas('ev');
	band(c, 56, 80, 424, 104);
	text(c, 176, 105, t.calc, 'dg-caps', { anchor: 'start' });
	band(c, 520, 80, 192, 104);
	text(c, 536, 105, t.talk, 'dg-caps', { anchor: 'start' });
	const me = phase(c, 152, 144, t.m), co = phase(c, 384, 144, t.c), ju = phase(c, 616, 144, t.j);
	conn(c, 'flow', port(me, 'E'), port(co, 'W'));
	conn(c, 'flow', port(co, 'E'), port(ju, 'W'));
	conn(c, 'flow', port(item(c, 72, 16, 160, t.alts), 'S'), port(me, 'N'));
	conn(c, 'flow', port(item(c, 264, 16, 240, t.st), 'S'), port(co, 'N'));

	box(c, 24, 216, 720, 224, t.db, { tabAt: 'bottom-left' });
	conn(c, 'flow', port(me, 'S'), port(item(c, 48, 248, 208, t.mOut), 'N'));
	const cb = band(c, 272, 240, 224, 176);
	t.cOut.forEach((l, i) => item(c, 280, 248 + 40 * i, 208, l));
	conn(c, 'flow', port(co, 'S'), port(cb, 'N'));
	conn(c, 'flow', port(ju, 'S'), port(item(c, 512, 248, 208, t.jOut), 'N'));
	return svg(c, { h: 456, aria: t.aria });
}
