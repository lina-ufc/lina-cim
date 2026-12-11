// The three questions reading and writing one shared database, organised in layers by the role of each
// datum: sources, contract, readings, process and proposals.
// Sources: the site's own proposal, chapter 3 ("Das fontes ao contrato") and chapter 4 ("As perguntas se
// encontram no banco"), building on Gil, Almeida and Duarte (2011, p. 145-150) for the process and proposal
// schemas. Record: docs/superpowers/plans/2026-12-08-cim-site/records/06-db-organisation.md
// Reads and writes, from chapter 4: formulating measures the existing city (readings) and records the
// statement (process); generating receives the statement and returns alternatives (proposals); evaluating
// measures the proposals, reads the comparison values and writes the results (process).
// Canvas 768 x 496, grid 8. Questions at y 72 (x 160, 384, 608); database box y 136-480. Left column x 32-200:
// readings y 168, contract y 280, sources y 392. Proposals x 504 from y 168; process x 248-744 from y 280.
// Runs: formulating's write at x 224 (turn y 256), generating's read at x 360, write at x 424 (turn y 200),
// evaluating's link to the process at x 728. Tool-neutral: no product or plugin is drawn.
import { canvas, svg, phase, box, band, item, conn, port, text } from '../lib/diagram/board.mjs';

export const meta = {
	id: 'rw',
	legend: {
		'pt-br': [['phase', 'pergunta'], ['env', 'banco de dados'], ['band', 'camada'], ['item', 'registro'], ['flow', 'leitura e gravação']],
		en: [['phase', 'question'], ['env', 'database'], ['band', 'layer'], ['item', 'record'], ['flow', 'reading and writing']],
	},
};

const L = {
	'pt-br': {
		aria: 'Três perguntas no alto, formular, gerar e avaliar, sobre um banco de dados em camadas. À esquerda, de baixo para cima: as fontes, com os arquivos originais, passam pelo tratamento e formam o contrato, com os objetos de base; do contrato saem as leituras, vistas de cada teoria. À direita, as propostas, uma por esquema, e embaixo o processo, com os enunciados e suas versões, os indicadores e valores de comparação, e os resultados e escolhas. Formular lê as leituras e grava o enunciado no processo. Gerar lê o enunciado no processo e grava alternativas nas propostas. Avaliar lê as propostas, lê e grava no processo os valores de comparação e os resultados.',
		db: 'BANCO DE DADOS', f: 'FORMULAR', g: 'GERAR', a: 'AVALIAR',
		src: ['FONTES', 'arquivos originais'], ctr: ['CONTRATO', 'objetos de base'], rd: ['LEITURAS', 'vistas por teoria'],
		pr: ['PROPOSTAS', 'proposta 1…n'], pc: 'PROCESSO',
		pcI: ['Enunciados e suas versões', 'Indicadores e valores de comparação', 'Resultados e escolhas'],
		treat: 'tratamento', views: 'vistas', stmt: 'enunciado', alts: 'alternativas', res: 'resultados',
	},
	en: {
		aria: 'Three questions at the top, formulate, generate and evaluate, over a database in layers. Left, from the bottom up: the sources, holding the original files, go through processing and form the contract, holding the base objects; the readings, views for each theory, come out of the contract. Right, the proposals, one per schema, and below them the process, holding the statements and their versions, the indicators and comparison values, and the results and choices. Formulating reads the readings and writes the statement to the process. Generating reads the statement from the process and writes alternatives to the proposals. Evaluating reads the proposals, and reads and writes the comparison values and the results in the process.',
		db: 'DATABASE', f: 'FORMULATE', g: 'GENERATE', a: 'EVALUATE',
		src: ['SOURCES', 'original files'], ctr: ['CONTRACT', 'base objects'], rd: ['READINGS', 'views per theory'],
		pr: ['PROPOSALS', 'proposal 1…n'], pc: 'PROCESS',
		pcI: ['Statements and their versions', 'Indicators and comparison values', 'Results and choices'],
		treat: 'processing', views: 'views', stmt: 'statement', alts: 'alternatives', res: 'results',
	},
};

export function draw(locale) {
	const t = L[locale], c = canvas('rw');
	const fo = phase(c, 160, 72, t.f, { icon: 'clipboard-text' });
	const ge = phase(c, 384, 72, t.g, { icon: 'git-fork' });
	const av = phase(c, 608, 72, t.a, { icon: 'ranking' });
	box(c, 8, 136, 752, 344, t.db, { tabAt: 'bottom-left' });

	// A layer: a band with its name and one line on what it holds.
	const layer = (x, y, w, [name, sub]) => {
		const r = band(c, x, y, w, 64);
		text(c, x + 16, y + 25, name, 'dg-caps', { anchor: 'start' });
		text(c, x + 16, y + 45, sub, 'dg-sub', { anchor: 'start' });
		return r;
	};
	const rd = layer(32, 168, 168, t.rd), ctr = layer(32, 280, 168, t.ctr), src = layer(32, 392, 168, t.src);
	conn(c, 'flow', port(src, 'N'), port(ctr, 'S'), { label: t.treat });
	conn(c, 'flow', port(ctr, 'N'), port(rd, 'S'), { label: t.views });

	// Proposals: a stack of schemas, each with the structure of the contract (chapter 3).
	[16, 8].forEach((d) => band(c, 504 + d, 168 + d, 128, 64));
	const pr = layer(504, 168, 128, t.pr);

	const pc = band(c, 248, 280, 496, 176);
	text(c, 264, 305, t.pc, 'dg-caps', { anchor: 'start' });
	t.pcI.forEach((l, i) => item(c, 256, 320 + 40 * i, 480, l));

	conn(c, 'flow', port(rd, 'N'), port(fo, 'S', -44));
	conn(c, 'flow', port(fo, 'S', 64), port(pc, 'N', -224), { via: 256, label: t.stmt });
	conn(c, 'flow', port(pc, 'N', -136), port(ge, 'S', -24));
	conn(c, 'flow', port(ge, 'S', 40), port(pr, 'W'), { label: t.alts, labelAt: 'right' });
	conn(c, 'flow', port(pr, 'N', 40), port(av, 'S'));
	conn(c, 'flow', port(av, 'E'), port(pc, 'N', 232), { heads: 'both', label: t.res, labelAt: 'left' });
	return svg(c, { h: 496, aria: t.aria });
}
