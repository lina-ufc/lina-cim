// Open cycle: formulate, generate and evaluate around one shared database, each stage branching under its
// question to an open set of choices (pills; the last pill "…" keeps the set open): problem concepts,
// kinds of proposal, families of measure (owner, 2026-12-11).
// Source: chapter 4 text (o-processo.mdx); arrangement from the `cycle` figure (Duarte et al., 2012, p. 84;
// Moreira, 2018, p. 69); the opening of the cycle is our proposal, from Duarte et al. (2012, p. 88–89, 96).
// Owner tuning (2026-12-11): src/diagrams/opencycle.notes.md.
// Canvas 768 x 696, grid 8. Evaluation row of four above (y 64–96); formulation and generation columns of four
// (y 504–680), branches leave 56 left of the stage axis.
import { canvas, svg, phase, server, option, conn, port, text } from '../lib/diagram/board.mjs';

export const meta = {
	id: 'n1',
	legend: {
		'pt-br': [['phase', 'etapa do ciclo'], ['server', 'banco compartilhado'], ['opt', 'escolha aberta'], ['rel', 'escolha da etapa'], ['flow', 'fluxo de informação'], ['loop', 'volta seguinte']],
		en: [['phase', 'cycle stage'], ['server', 'shared database'], ['opt', 'open choice'], ['rel', 'choice of the stage'], ['flow', 'information flow'], ['loop', 'next round']],
	},
};

const L = {
	'pt-br': {
		f: 'FORMULAR', g: 'GERAR', e: 'AVALIAR',
		qf: 'qual é o problema?', qg: 'que proposta responde?', qe: 'o que medir?', loop: 'refaz a pergunta',
		tf: ['habitabilidade', 'risco', 'ambiência', '…'],
		tg: ['regra', 'desenho', 'decisão', '…'],
		te: ['configuração', 'acesso', 'densidade', '…'],
	},
	en: {
		f: 'FORMULATE', g: 'GENERATE', e: 'EVALUATE',
		qf: 'what is the problem?', qg: 'what proposal answers it?', qe: 'what to measure?', loop: 'reframes the question',
		tf: ['habitability', 'risk', 'ambience', '…'],
		tg: ['rule', 'design', 'decision', '…'],
		te: ['configuration', 'access', 'density', '…'],
	},
};
const ARIA = {
	'pt-br': 'Ciclo aberto em triângulo: avaliar no alto, formular embaixo à esquerda e gerar embaixo à direita, em volta de um banco compartilhado ligado às três etapas. Formular leva a gerar, gerar leva a avaliar, e avaliar refaz a pergunta da volta seguinte. Cada etapa faz uma escolha numa lista aberta: formular, o conceito do problema, como habitabilidade, risco, ambiência e outros; gerar, o tipo de proposta, regra, desenho, decisão ou combinações; avaliar, a família de medidas, como configuração, acesso, densidade e forma e outras.',
	en: 'Open cycle as a triangle: evaluate on top, formulate below left and generate below right, around a shared database linked to all three stages. Formulating leads to generating, generating to evaluating, and evaluating reframes the question of the next round. Each stage makes a choice from an open list: formulating, the concept of the problem, such as habitability, risk, ambience and others; generating, the kind of proposal, rule, design, decision or combinations; evaluating, the family of measures, such as configuration, access, density and form and others.',
};

// The cycle of the chosen arrangement (variant B, owner 2026-12-11): evaluation on top, database at the centre,
// formulation and generation below; the theory part is what the variants change.
function cycle(c, t) {
	const ev = phase(c, 384, 216, t.e, { icon: 'ranking' });
	const fo = phase(c, 200, 432, t.f, { icon: 'clipboard-text' });
	const ge = phase(c, 568, 432, t.g, { icon: 'git-fork' });
	const db = server(c, 384, 336);
	conn(c, 'flow', port(fo, 'E'), port(ge, 'W'));
	conn(c, 'flow', port(ge, 'E'), port(ev, 'E'), { via: 712 });
	conn(c, 'loop', port(ev, 'W'), port(fo, 'W'), { via: 56, label: t.loop, labelAt: 'right' });
	conn(c, 'flow', port(db, 'N'), port(ev, 'S'), { heads: 'both' });
	conn(c, 'flow', port(db, 'W'), port(fo, 'N'), { heads: 'both' });
	conn(c, 'flow', port(db, 'E'), port(ge, 'N'), { heads: 'both' });
	return { ev, fo, ge };
}

export function draw(locale) {
	const t = L[locale], c = canvas('n1');
	const { ev, fo, ge } = cycle(c, t);
	t.te.forEach((s, i) => {
		const o = option(c, 96 + 144 * i, 64, 136, s);
		conn(c, 'rel', port(ev, 'N'), port(o, 'S'), { heads: 'none', via: 144 });
	});
	const col = (p, items) => items.forEach((s, i) => {
		const o = option(c, p.x + p.w / 2 - 24, 504 + 48 * i, 176, s);
		conn(c, 'rel', port(p, 'S', -56), port(o, 'W'), { heads: 'none' });
	});
	col(fo, t.tf);
	col(ge, t.tg);
	text(c, 392, 172, t.qe, 'dg-note', { anchor: 'start' });
	text(c, fo.x + fo.w / 2 - 48, 484, t.qf, 'dg-note', { anchor: 'start' });
	text(c, ge.x + ge.w / 2 - 48, 484, t.qg, 'dg-note', { anchor: 'start' });
	return svg(c, { h: 696, aria: ARIA[locale] });
}
