// Generating: the statement in, three kinds of proposal out, each recorded in the database in its own way,
// and the open set of means of producing alternatives.
// Source: chapter 4, "Gerar: regra, desenho, decisão": a design takes its own schema with the contract's
// structure; a rule is a table in the process schema, evaluated through the states it would allow, each in a
// schema; a decision is a selection or attribute on existing objects (Gil, Almeida and Duarte, 2011, p. 145-146;
// Beirão and Duarte, 2018, p. 234; Zhang and Schnabel, 2016, p. 33-34). Means: Beirão and Duarte (2018, p. 225,
// 237); Duarte et al. (2012, p. 82, 98); Montenegro (2015, p. 122-123).
// Canvas 768 x 576, grid 8. Statement and question on y 176; kind pills x 424-552 on rows y 80/160/240;
// database box x 568-760, items x 584-744; means band y 408-560, two rows of pills.
import { canvas, svg, phase, box, band, item, option, conn, port, text } from '../lib/diagram/board.mjs';

export const meta = {
	id: 'pp',
	legend: {
		'pt-br': [['phase', 'pergunta'], ['item', 'registro'], ['opt', 'escolha aberta'], ['env', 'banco de dados'], ['flow', 'fluxo de dados'], ['rel', 'escolha da etapa']],
		en: [['phase', 'question'], ['item', 'record'], ['opt', 'open choice'], ['env', 'database'], ['flow', 'data flow'], ['rel', 'choice of the stage']],
	},
};

const L = {
	'pt-br': {
		aria: 'Gerar recebe o enunciado e escolhe o tipo de proposta. Um desenho ocupa um esquema próprio. Uma decisão é uma seleção sobre objetos do contrato. Uma regra é uma tabela no processo, avaliada pelos estados que ela permite, cada um num esquema. Embaixo, os meios de produzir alternativas, numa lista aberta: desenho direto, variação paramétrica, sistema de regras, busca, simulação de agentes, seleção e outros.',
		st: 'Enunciado', q: 'GERAR', db: 'BANCO DE DADOS',
		kinds: ['desenho', 'decisão', 'regra'], rec: ['Esquema próprio', 'Seleção no contrato', 'Tabela no processo'], states: 'Estados permitidos',
		means: 'MEIO DE PRODUZIR ALTERNATIVAS',
		m: ['desenho direto', 'variação paramétrica', 'sistema de regras', 'busca', 'simulação de agentes', 'seleção', '…'],
	},
	en: {
		aria: 'Generating receives the statement and chooses the kind of proposal. A design takes its own schema. A decision is a selection on contract objects. A rule is a table in the process, evaluated through the states it allows, each in a schema. Below, the means of producing alternatives, an open list: direct design, parametric variation, rule system, search, agent simulation, selection and others.',
		st: 'Statement', q: 'GENERATE', db: 'DATABASE',
		kinds: ['design', 'decision', 'rule'], rec: ['Own schema', 'Contract selection', 'Table in process'], states: 'Permitted states',
		means: 'MEANS OF PRODUCING ALTERNATIVES',
		m: ['direct design', 'parametric variation', 'rule system', 'search', 'agent simulation', 'selection', '…'],
	},
};

export function draw(locale) {
	const t = L[locale], c = canvas('pp');
	const st = item(c, 24, 160, 120, t.st);
	const ge = phase(c, 272, 176, t.q, { icon: 'git-fork' });
	conn(c, 'flow', port(st, 'E'), port(ge, 'W'));

	box(c, 568, 48, 192, 344, t.db, { tabAt: 'bottom-left' });
	t.kinds.forEach((k, i) => {
		const y = 80 + 80 * i, o = option(c, 424, y, 128, k), r = item(c, 584, y, 160, t.rec[i]);
		conn(c, 'rel', port(ge, 'E'), port(o, 'W'), { heads: 'none' });
		conn(c, 'flow', port(o, 'E'), port(r, 'W'));
		if (i === 2) conn(c, 'flow', port(r, 'S'), port(item(c, 584, 320, 160, t.states), 'N'));
	});

	const mb = band(c, 24, 408, 720, 152);
	text(c, 40, 433, t.means, 'dg-caps', { anchor: 'start' });
	t.m.forEach((s, i) => option(c, 40 + 176 * (i % 4), 456 + 48 * Math.floor(i / 4), 160, s));
	conn(c, 'rel', port(ge, 'S'), port(mb, 'N', -112), { heads: 'none' });
	return svg(c, { h: 576, aria: t.aria });
}
