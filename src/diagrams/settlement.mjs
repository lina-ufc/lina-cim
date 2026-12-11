// Hypothetical precarious settlement: one full cycle (habitability minima per dwelling; minimal works with
// removals; same indicators plus cost of change) ends in a classification into three groups, a decision that
// formulates three next cycles, each with another object: a rule, a design, a decision.
// Source: chapter 4, "Diante de um problema novo" (hypothetical example, our proposal). Nesting of cycles:
// Duarte et al. (2012, p. 101); Beirão (2012, p. 111).
// Canvas 768 x 472, grid 8. Cycle band y 24-168 with steps at y 104 (x 152, 384, 616); classification y 200-232;
// groups y 296-328 and next cycles y 392-456, both in columns x 152/384/616.
import { canvas, svg, phase, band, item, conn, port, text } from '../lib/diagram/board.mjs';

export const meta = {
	id: 'sm',
	legend: {
		'pt-br': [['band', 'ciclo'], ['phase', 'pergunta'], ['item', 'resultado'], ['flow', 'fluxo de dados']],
		en: [['band', 'cycle'], ['phase', 'question'], ['item', 'result'], ['flow', 'data flow']],
	},
};

const L = {
	'pt-br': {
		aria: 'Um assentamento precário hipotético. O primeiro ciclo trata da habitabilidade: formular fixa mínimos por moradia, gerar propõe obras mínimas e as remoções que elas pedem, avaliar calcula os mesmos indicadores e o custo da mudança. O resultado é uma classificação em três grupos: as moradias que permanecem como estão, as que precisam de obras e as que precisam de reassentamento. Cada grupo formula um ciclo seguinte com outro objeto: uma regra com parâmetros por tecido, um desenho na escala da via e da quadra, e uma decisão sobre onde reassentar.',
		cy: 'CICLO 1: HABITABILIDADE', q: ['FORMULAR', 'GERAR', 'AVALIAR'],
		notes: ['mínimos por moradia', 'obras mínimas e remoções', 'indicadores e custo da mudança'],
		cls: 'Classificação em três grupos', groups: ['Permanecem como estão', 'Precisam de obras', 'Reassentamento'],
		next: [['REGRA', 'parâmetros por tecido'], ['DESENHO', 'via e quadra'], ['DECISÃO', 'onde reassentar']], formula: 'formula',
	},
	en: {
		aria: 'A hypothetical precarious settlement. The first cycle deals with habitability: formulating sets minima per dwelling, generating proposes minimal works and the removals they need, evaluating computes the same indicators and the cost of change. The result is a classification into three groups: the dwellings that stay as they are, those that need works and those that need resettlement. Each group formulates a next cycle with another object: a rule with parameters per fabric, a design at the scale of the street and the block, and a decision on where to resettle.',
		cy: 'CYCLE 1: HABITABILITY', q: ['FORMULATE', 'GENERATE', 'EVALUATE'],
		notes: ['minima per dwelling', 'minimal works and removals', 'indicators and cost of change'],
		cls: 'Classification into three groups', groups: ['Stay as they are', 'Need works', 'Resettlement'],
		next: [['RULE', 'parameters per fabric'], ['DESIGN', 'street and block'], ['DECISION', 'where to resettle']], formula: 'formulates',
	},
};

export function draw(locale) {
	const t = L[locale], c = canvas('sm'), cx = [152, 384, 616], icons = ['clipboard-text', 'git-fork', 'ranking'];
	band(c, 24, 24, 720, 144);
	text(c, 40, 49, t.cy, 'dg-caps', { anchor: 'start' });
	const q = cx.map((x, i) => phase(c, x, 104, t.q[i], { icon: icons[i] }));
	cx.forEach((x, i) => text(c, x, 156, t.notes[i], 'dg-note'));
	conn(c, 'flow', port(q[0], 'E'), port(q[1], 'W'));
	conn(c, 'flow', port(q[1], 'E'), port(q[2], 'W'));

	const cls = item(c, 256, 200, 256, t.cls);
	conn(c, 'flow', port(q[2], 'E'), port(cls, 'E'), { via: 736 });
	cx.forEach((x, i) => {
		const g = item(c, x - 104, 296, 208, t.groups[i]);
		conn(c, 'flow', port(cls, 'S', (i - 1) * 48), port(g, 'N'), { via: 264 });
		const n = band(c, x - 104, 392, 208, 64);
		text(c, x - 88, 417, t.next[i][0], 'dg-caps', { anchor: 'start' });
		text(c, x - 88, 437, t.next[i][1], 'dg-sub', { anchor: 'start' });
		conn(c, 'flow', port(g, 'S'), port(n, 'N'), { label: t.formula });
	});
	return svg(c, { h: 472, aria: t.aria });
}
