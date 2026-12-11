// The statement, product of formulating: the chain from problem dimension to comparison value, and the parts
// we add (baseline, decision unit, margin of action) beside the scope.
// Source: chapter 4, "Formular: o enunciado do problema": structure from Gil (2016, p. 78) and Gil, Almeida and
// Duarte (2011, p. 148-149); decision unit, margin of action and baseline are our additions (Duarte et al.,
// 2012, p. 94; Beirão, 2012, p. 124-126). Formulating frames (the chain) and reads (the baseline).
// Canvas 768 x 488, grid 8. Question at y 40; statement band y 104-472; rows y 160-448 (stride 64); left column
// x 40-360, right column x 408-728; the decision unit sits on the indicator's row, joined by a relation.
import { canvas, svg, phase, band, item, conn, port, text } from '../lib/diagram/board.mjs';

export const meta = {
	id: 'st',
	legend: {
		'pt-br': [['phase', 'pergunta'], ['band', 'enunciado'], ['item', 'parte do enunciado'], ['flow', 'produz'], ['rel', 'relação entre partes']],
		en: [['phase', 'question'], ['band', 'statement'], ['item', 'part of the statement'], ['flow', 'produces'], ['rel', 'relation between parts']],
	},
};

const L = {
	'pt-br': {
		aria: 'Formular produz o enunciado, gravado no processo. Ao enquadrar, desce das dimensões do problema às questões, aos critérios, aos indicadores, com método e unidade, e aos valores de comparação, com papel e fonte. Ao ler a cidade existente, produz a linha de base. O enunciado traz ainda o recorte, a margem de ação e a unidade de decisão, ligada ao objeto em que o indicador é medido.',
		q: 'FORMULAR', st: 'ENUNCIADO', where: 'gravado no processo', frame: 'enquadra', read: 'lê',
		chain: ['Dimensão do problema', 'Questão', 'Critério', 'Indicador: método e unidade', 'Valor de comparação: papel e fonte'],
		side: ['Linha de base', 'Recorte: área e objetos', 'Margem de ação', 'Unidade de decisão'],
	},
	en: {
		aria: 'Formulating produces the statement, recorded in the process. Framing goes down from the problem dimensions to questions, criteria, indicators, with method and unit, and comparison values, with role and source. Reading the existing city produces the baseline. The statement also holds the scope, the margin of action and the decision unit, related to the object on which the indicator is measured.',
		q: 'FORMULATE', st: 'STATEMENT', where: 'recorded in the process', frame: 'frames', read: 'reads',
		chain: ['Problem dimension', 'Question', 'Criterion', 'Indicator: method and unit', 'Comparison value: role and source'],
		side: ['Baseline', 'Scope: area and objects', 'Margin of action', 'Decision unit'],
	},
};

export function draw(locale) {
	const t = L[locale], c = canvas('st');
	const fo = phase(c, 384, 40, t.q, { icon: 'clipboard-text' });
	band(c, 24, 104, 720, 368);
	text(c, 40, 129, t.st, 'dg-caps', { anchor: 'start' });
	text(c, 560, 129, t.where, 'dg-sub', { anchor: 'start' });
	const row = (i) => 160 + 64 * i;
	const left = t.chain.map((l, i) => item(c, 40, row(i), 320, l));
	const right = t.side.map((l, i) => item(c, 408, row(i), 320, l));
	left.slice(1).forEach((n, i) => conn(c, 'rel', port(left[i], 'S'), port(n, 'N'), { heads: 'none' }));
	conn(c, 'rel', port(left[3], 'E'), port(right[3], 'W'), { heads: 'none' });
	conn(c, 'flow', port(fo, 'S', -80), port(left[0], 'N', 104), { label: t.frame, labelAt: 'left' });
	conn(c, 'flow', port(fo, 'S', 80), port(right[0], 'N', -104), { label: t.read });
	return svg(c, { h: 488, aria: t.aria });
}
