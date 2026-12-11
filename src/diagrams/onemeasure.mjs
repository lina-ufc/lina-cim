// One measure, three positions: the same indicator, by the same function, is a reading on the existing city,
// an evaluation on a proposal (with a comparison value and a judgement) and monitoring on the transformed city.
// Source: chapter 4, "Três perguntas e um banco" and "O que atravessa as três perguntas" (Gil and Duarte,
// 2008, p. 261; Nourian, 2016, p. 61, 64; Gil, 2016, p. 111, 193; Duarte et al., 2012, p. 95, 99).
// Canvas 768 x 376, grid 8. Indicator y 24-56; objects y 120-152 and positions y 224 in columns x 136/384/632;
// comparison value y 296-328 under the middle column; notes at y 284 (sides) and y 356 (middle).
import { canvas, svg, phase, item, conn, port, text } from '../lib/diagram/board.mjs';

export const meta = {
	id: 'om',
	legend: {
		'pt-br': [['item', 'dado'], ['phase', 'posição da medida'], ['flow', 'fluxo de dados']],
		en: [['item', 'data'], ['phase', 'position of the measure'], ['flow', 'data flow']],
	},
};

const L = {
	'pt-br': {
		aria: 'Um mesmo indicador, calculado pela mesma função, roda sobre três objetos. Sobre a cidade existente, antes da proposta, é uma leitura e alimenta a formulação. Sobre uma proposta, com o valor de comparação e o julgamento, é uma avaliação, que compara e volta à geração e à formulação. Sobre a cidade transformada, depois da obra, é um monitoramento e abre o ciclo seguinte.',
		ind: 'Mesmo indicador, mesma função', obj: ['Cidade existente', 'Proposta', 'Cidade transformada'],
		pos: ['LEITURA', 'AVALIAÇÃO', 'MONITORAMENTO'], when: ['antes', 'durante', 'depois'],
		val: 'Valor de comparação', feed: ['alimenta a formulação', 'compara e volta a gerar e formular', 'abre o ciclo seguinte'],
	},
	en: {
		aria: 'One indicator, computed by the same function, runs on three objects. On the existing city, before the proposal, it is a reading and feeds formulation. On a proposal, with the comparison value and the judgement, it is an evaluation, which compares and returns to generation and formulation. On the transformed city, after the works, it is monitoring and opens the next cycle.',
		ind: 'Same indicator, same function', obj: ['Existing city', 'Proposal', 'Transformed city'],
		pos: ['READING', 'EVALUATION', 'MONITORING'], when: ['before', 'during', 'after'],
		val: 'Comparison value', feed: ['feeds formulation', 'compares, returns to generate and formulate', 'opens the next cycle'],
	},
};

export function draw(locale) {
	const t = L[locale], c = canvas('om');
	const ind = item(c, 248, 24, 272, t.ind);
	const cx = [136, 384, 632];
	const pos = cx.map((x, i) => {
		const o = item(c, x - 88, 120, 176, t.obj[i]);
		conn(c, 'flow', port(ind, 'S', (i - 1) * 48), port(o, 'N'), { via: 88 });
		const p = phase(c, x, 224, t.pos[i], { w: 176 });
		conn(c, 'flow', port(o, 'S'), port(p, 'N'), { label: t.when[i] });
		return p;
	});
	conn(c, 'flow', port(item(c, 296, 296, 176, t.val), 'N'), port(pos[1], 'S'));
	text(c, 136, 284, t.feed[0], 'dg-note');
	text(c, 384, 356, t.feed[1], 'dg-note');
	text(c, 632, 284, t.feed[2], 'dg-note');
	return svg(c, { h: 376, aria: t.aria });
}
