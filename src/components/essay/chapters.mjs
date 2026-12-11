// Long-form essays: one entry per essay, chapters in reading order.
export const essays = {
	carcara: {
		base: 'tools/carcara/ensaio/',
		draft: true,
		chapters: [
			{ slug: 'a-logica', title: { 'pt-br': 'A lógica', en: 'The logic' }, summary: { 'pt-br': 'O lugar do plugin na abordagem, por que o Grasshopper, a conexão por CString e o código lido por padrões.', en: 'Where the plug-in sits in the approach, why Grasshopper, the CString connection and the code read as patterns.' } },
			{ slug: 'as-consultas', title: { 'pt-br': 'As consultas', en: 'The queries' }, summary: { 'pt-br': 'SQL fixo com lacunas: navegar, trazer geometria, filtrar no espaço, gravar de volta e a origem falsa.', en: 'Fixed SQL with gaps: browsing, bringing geometry, spatial filters, writing back and the false origin.' } },
			{ slug: 'por-dentro', title: { 'pt-br': 'Por dentro', en: 'Inside' }, summary: { 'pt-br': 'A biblioteca Python, as regras das funções, da pasta ao .ghuser, os testes e a instalação.', en: 'The Python library, the rules its functions follow, from folder to .ghuser, the tests and installation.' } },
		],
	},
	abordagem: {
		base: 'approach/',
		chapters: [
			{ slug: 'a-cidade-complexa', title: { 'pt-br': 'A cidade como sistema complexo', en: 'The city as a complex system' }, summary: { 'pt-br': 'A cidade como sistema complexo, o planejamento como processo contínuo e os modelos como dispositivos de negociação.', en: 'Why a city cannot be planned with a drawing made once, and why models inform without predicting.' } },
			{ slug: 'dois-sentidos', title: { 'pt-br': 'Dois sentidos de CIM', en: 'Two meanings of CIM' }, summary: { 'pt-br': 'O CIM como BIM ampliado e o CIM como apoio ao projeto urbano, com ontologia própria.', en: 'CIM as BIM scaled up, and CIM as support to urban design, with its own ontology.' } },
			{ slug: 'os-dados-no-centro', title: { 'pt-br': 'Os dados no centro', en: 'Data at the centre' }, summary: { 'pt-br': 'O banco compartilhado como nó de interoperabilidade e a ontologia que estrutura o que ele guarda.', en: 'The shared database as the interoperability node, and the ontology that structures what it holds.' } },
			{ slug: 'o-processo', title: { 'pt-br': 'O processo', en: 'The process' }, summary: { 'pt-br': 'O projeto em ciclos de formulação, geração e avaliação, com ferramentas que acessam o mesmo banco.', en: 'Design in cycles of formulation, generation and evaluation, with tools that reach the same database.' } },
		],
	},
};
