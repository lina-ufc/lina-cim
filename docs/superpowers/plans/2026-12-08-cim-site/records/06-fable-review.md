# 06 final review (fable): Abordagem unit and the Carcará essay opening and patterns section

Reviewed 2026-12-09 against the spec `docs/superpowers/specs/2026-12-09-approach-cim-design.md` and the records `06-citation-facts.md` (authoritative), `06-claims-design-lineage.md`, `06-claims-batty.md`, `06-cim-discourse-survey.md`, `11-patterns-gamma-alexander.md`, `carcara-essay-sources.md` and `docs/notes/cim-view-synthesis.md`. No site file was edited. `npm run build` was run and passes (121 pages); the three relative links between the two essays resolve in `dist/`.

## Overall assessment

The unit builds the position in spec §1 and keeps most of the §4 rules: Batty is never made to speak about CIM, the 2024 volume is cited as Cheshmehzangi et al., the class lists are given as variants, the open evaluation loop is stated, the owner is always Moreira, and there is no SIMIC lineage. It is not ready for the owner yet. Four citations are wrong or point to placeholders (Lima et al. 2020 cited as "Moreira et al.", the advantages list attributed to Gil, Ascher's four adjectives, the Carcará origin paper), every Moreira & Andrade (2018) note lacks pages, and the four chapters have no reference list anywhere on the site. The argument has three weak spots: the prevalence claims about "mainstream" CIM rest on nothing in the records, the text never says that a database also appears in the BIM-to-city line (so the real contrast, what the database holds and what it is for, is left implicit), and the collaboration thread opened in chapter 1 is dropped. The same four or five passages are told two or three times across chapters 2 to 4. The patterns section is accurate against record 11 and honest in its individual verdicts, but its heading and framing promise more than the verdicts deliver, and at 2,895 words it is 60% of a chapter called "A lógica".

Counts: 6 blockers, 23 majors, 32 minors (61 items).

Severity: **blocker** = wrong or placeholder citation, or a breach of a binding rule; **major** = unsupported claim, missing page, argument gap, structural problem; **minor** = wording, consistency, style.

---

## `src/content/docs/pt-br/approach/index.mdx`

**1. major. Opening paragraph, "A Modelagem da Informação da Cidade (CIM), como este site a entende…"**
Problem: the thesis paragraph omits two of the four elements of spec §1 (the contrast with BIM-to-city, and Carcará as a tool inside the approach). CIM has no English expansion, BIM is never expanded anywhere in the unit, and "banco de dados relacional" is used where chapter 3 defines SGBDR.
Fix, replace the paragraph with:
> A Modelagem da Informação da Cidade (CIM, do inglês *City Information Modeling*), como este site a entende, é um processo de apoio ao projeto urbano organizado em torno dos dados. A informação da cidade é compartilhada, organizada e gerida num sistema gerenciador de banco de dados relacional (SGBDR), que funciona como nó de interoperabilidade entre as plataformas que a leem, analisam e gravam. Essa leitura difere daquela que trata o CIM como o BIM (*Building Information Modeling*, a modelagem da informação da construção) estendido à cidade. O [Carcará](../tools/carcara/) é uma das ferramentas que trabalham dentro dessa abordagem. O ensaio a seguir constrói o argumento em quatro capítulos.

**2. minor. Chapter list.**
Problem: titles only; a student cannot see the argument from the list. The page also has no "rascunho" flag (spec §7 asks for it on every page) and no `description` in the frontmatter.
Fix: add one clause per chapter, taken from the spec §3 "Claim" column, for example "1. [A cidade complexa](./a-cidade-complexa/): por que a cidade não se planeja com um desenho feito uma vez." Add a one-line "Rascunho em revisão." under the list, and `description:` to the frontmatter of the five pages.

---

## `src/content/docs/pt-br/approach/a-cidade-complexa.mdx`

**3. blocker. "Do plano-desenho ao processo", paragraph "O processo de planejamento acompanha essa mudança…" and its Note.**
Problem: three faults confirmed against `06-citation-facts.md` §1. (a) "Ascher o caracteriza como heurístico, iterativo, incremental e recorrente": those four words are not in Moreira & Andrade (2018); item (c) is marked UNRESOLVED. (b) The plan as "dispositivo de explicação, discussão e negociação" is Webster (1993) as cited on p. 12010, not Ascher. (c) The Note has no pages. "Positivista" is not confirmed by citation-facts either (Fig. 1 is "sequential, technocratic").
Fix, replace the paragraph from "No planejamento regulatório clássico" to the end with:
> No planejamento regulatório clássico, essas etapas formam uma cadeia linear e tecnocrática. Na concepção contemporânea, ligam-se em anel. Com Ascher, os autores notam que as etapas perdem o caráter sequencial, e descrevem um processo flexível, adaptativo e pautado pela retroalimentação, próprio de um sistema aberto e incremental. Com Webster, tratam o plano como dispositivo de explicação, discussão e negociação, que deixa de ser o produto final.

Note: "Moreira e Andrade (2018, p. 12009–12011), com base em Ascher (2010) e Webster (1993, 1994)." If the owner wants Ascher's four adjectives, they must be cited from Ascher (2010) directly, with a page read from the book.

**4. major. Three other Moreira & Andrade notes without pages.**
Locations and pages from citation-facts §1 (printed pages are inferred as PDF page + 12001; say so once in the reference entry):
- "A cidade como sistema complexo", "A mudança de metáfora acompanha a de sociedade…": use p. 12008 (Ascher on ICT change is on PDF p. 7; complexity parameters p. 12007–12008). The metaphor passage itself is not paged in citation-facts: confirm it on PDF p. 7–8 before publishing.
- "Modelos que informam", "O mesmo vale para os dados…": Webster's description, prediction, prescription is p. 12009.
- "Modelos que informam", last paragraph "Uma cidade desse tipo pede…": building versus city is p. 12017–12018.

**5. major. Chapter opening (before "Durante boa parte do século XX…").**
Problem: the chapter runs for 1,300 words without saying why a CIM essay starts with complexity theory. CIM appears only in the last paragraph.
Fix, add as first paragraph:
> Antes de discutir o que é um modelo de informação da cidade, este capítulo reúne o que a teoria da complexidade diz sobre a cidade e sobre o planejamento. Dessa descrição saem, ao final, as exigências que os capítulos seguintes cobram do CIM.

**6. major. "Modelos que informam", last paragraph, "Uma cidade desse tipo pede um modelo de informação que guarde dados…"**
Problem: the four requirements (store descriptive data, compare alternatives, accept revision each cycle, be shared by those who negotiate) are the hinge of the whole unit, but they are unsourced essay voice and no later chapter returns to them. "City Information Modeling" and "BIM" appear here for the first time with no expansion.
Fix: keep the four requirements, mark them as the essay's ("Este ensaio tira daí quatro exigências…"), and support the open, incremental, shared character with Moreira e Andrade (2018, p. 12011). Expand the terms: "O nome *City Information Modeling* (CIM) foi emprestado do BIM (*Building Information Modeling*), a modelagem da informação desenvolvida para a construção de edifícios". Chapter 4 must answer the four requirements (item 38).

**7. minor. "A cidade como sistema complexo", "Dos quatro traços que Durlauf atribui…"**
Problem: the paragraph says path dependence "ainda não apareceu", but the paragraph two above already says the city "depende do caminho que percorreu". "Universalidade" is named and never explained. "Marcado pelo tempo em cada detalhe" goes beyond the record ("intrinsically temporal", Batty 2007, p. 11).
Fix:
> Batty (2007) organiza esses traços com os quatro que Durlauf atribui aos sistemas complexos: a dependência de trajetória, em que choques passados deixam marcas permanentes; as transições de fase, pontos de virada em que pequenas mudanças produzem efeitos grandes; a emergência, já descrita; e a universalidade, a repetição de regularidades em sistemas muito diferentes. O resultado é um sistema imprevisível no sentido clássico e inseparável do tempo.

The gloss of "universalidade" is mine: check it against Batty (2007, p. 12–13) or drop the term.

**8. minor. "Do plano-desenho ao processo", "Batty chega à mesma conclusão por outro caminho."**
Problem: Moreira & Andrade build on Batty (2007, 2009), as the Note three paragraphs above says; it is not an independent route.
Fix: "Batty, em quem Moreira e Andrade se apoiam, chega a essa conclusão a partir da teoria da complexidade."

**9. minor. "Modelos que informam", "O mesmo vale para os dados…"**
Problem: "Os dados servem à descrição, e os modelos, à predição condicional. A prescrição […] depende de critérios que nenhum modelo fornece" is the essay's inference from Webster plus Harris & Batty (1993, p. 195), presented as if sourced. The four theories of Harris & Batty are told again, almost in the same words, in chapter 3 ("Dados e informação").
Fix: prefix "Na leitura deste ensaio,". Cut the sentence on the four theories here and keep it in chapter 3.

**10. minor. Second-hand sources.**
Problem: Jacobs, Ashby, Durlauf, Rittel & Webber, Lee and Shubik are all read through Batty, but "Jane Jacobs foi a primeira a criticá-lo de frente" is stated as fact.
Fix: "Batty credita a Jane Jacobs a primeira crítica frontal a esse esquema". Add years on first mention with the apud form in the Note, for example "Rittel e Webber (1973), citados por Batty (2007, p. 25)".

**11. minor. Wording.**
- "autoorganização" is misspelt: "auto-organização".
- "sistema de informação geográfica" in "O mesmo vale para os dados…": add "(SIG)"; chapter 2 uses the acronym without expansion.
- "cerca de 4,9 milhões de blocos de construção": "building blocks" in Batty (2007, p. 8) may mean elementary units, not construction blocks. Check the page; safer: "cerca de 4,9 milhões de unidades elementares (*building blocks*)".
- "Os modelos baseados em complexidade tornam essa cautela maior": no caution was stated before. Use "pedem ainda mais cautela".

**12. minor. Notes citing Batty (2007) and Batty (2009).**
Problem: the pages are those of CASA Working Papers 117 and 131, not of the published chapter and encyclopedia entry (`06-claims-batty.md` §1, §2).
Fix: cite both as working papers in the reference list (item 61), so the pages match.

---

## `src/content/docs/pt-br/approach/dois-sentidos.mdx`

**13. major. Prevalence claims: lede "A mais difundida estende o BIM à cidade"; "O CIM como BIM ampliado", "O uso mais frequente de City Information Modelling…"; "O CIM como apoio ao projeto urbano", "Existe outra linha, menor em extensão e mais coesa em propósito…"**
Problem: no record supports "mais difundida", "mais frequente" or "menor em extensão". The survey counts 18 works in group A and 17 in group B in the owner's own library, which is not a sample of the field.
Fix: remove the size claims, or ground them in review papers. Wording without the claim: lede "Uma estende o BIM à cidade. A outra nasce do projeto urbano…"; "Um uso corrente de *City Information Modeling* parte do BIM…"; "Existe outra linha, mais coesa em propósito, que surge do projeto urbano." To keep a prevalence claim, cite the reviews in survey group C: Souza e Bueno (2022), a systematic review that defines CIM as BIM plus GIS plus an urban database, and Amorim (2015). Both have only PDF page indices in the survey; read the printed pages first.

**14. major. "O CIM como BIM ampliado", Notes "Xu et al. (2014); Cheshmehzangi et al. …" and "Khemlani (2016); Corrêa & Santos (2015); Wang & Tian (2021); Mozuriunaite & Haiyan (2021)."**
Problem: five line-A works are characterised with no page. The survey classified them "from abstract, first PDF pages and title", and its page marks are PDF indices. The descriptions in the text match the survey, so nothing is misreported, but spec §4 asks for printed pages.
Fix: open each PDF and add the printed page (Xu et al. 2014: the BIM plus GIS sentence is on PDF p. 2; Corrêa e Santos 2015: PDF p. 2; Mozuriunaite e Haiyan 2021: PDF p. 2). Khemlani (2016) is a web article: cite without page and with access date. Until the pages are read, add to the Note: "Caracterização a partir do resumo e das páginas iniciais de cada trabalho." Also confirm the second author's surname in "Mozuriunaite e Haiyan" (Haiyan may be a given name).

**15. major. "Um edifício não é uma cidade pequena", "Nenhum desses autores dirige a crítica ao CIM como BIM ampliado. O contraste entre as duas leituras é o argumento deste ensaio…"**
Problem: the two-way split of this chapter is already in Moreira & Andrade (2018), who sort CIM prototypes into those with their own ontology and those reusing IFC and CityGML and defend the first (citation-facts §1 item g: p. 12012, 12016–12017). The chapter uses that paper for other points and does not credit it for the distinction. "Apenas no que dizem sobre o CityGML" is also too narrow: chapter 4 uses Gil e Duarte (2008, p. 260–261) on CAD and BIM tools.
Fix, replace the last two sentences of the paragraph with:
> Nenhum desses dois trabalhos dirige a crítica ao CIM como BIM ampliado. Moreira e Andrade (2018) o fazem: separam os protótipos de CIM em dois grupos, os que constroem uma ontologia própria a partir do domínio do planejamento e os que reaproveitam IFC e CityGML, e defendem o primeiro. Este ensaio retoma essa distinção e a estende à literatura posterior. As fontes da linha de projeto urbano a apoiam no que dizem sobre o CityGML e sobre as ferramentas de CAD e de BIM (Gil e Duarte, 2008, p. 260–261).

Add to the Note: "Moreira e Andrade (2018, p. 12012, 12016–12017)."

**16. major. Moreira & Andrade notes without pages.**
- "O CIM como BIM ampliado", "Essa família herda do edifício…": the IFC and CityGML group is p. 12016–12017.
- "Um edifício não é uma cidade pequena", "A diferença entre as duas linhas é, em primeiro lugar, de escopo.": aggregates and links are p. 12017–12018. The stable representational code and the BIM and CIM overlap zone are not paged in citation-facts: read them on the PDF (probably p. 17–19, printed 12018–12020) and add the pages.

**17. major. "Beirão et al. (2012)" against "Beirão (2012)".**
Locations: "O CIM como apoio ao projeto urbano", Note "Beirão (2012, p. 227); Beirão et al. (2012, p. 1126)"; "Na arquitetura descrita por Beirão et al. (2012)…" and its Note.
Problem: two different works by the same first author and year sit one line apart.
Fix: always "Beirão, Montenegro e Arrobas (2012)", as chapters 3 and 4 already do.

**18. major. Argument gap, end of "O CIM como apoio ao projeto urbano".**
Problem: the reader can leave the chapter thinking the database is what separates the two lines. It is not: Schiefelbein et al. (2015, survey group A) build a PostgreSQL city model for energy systems, and the 2024 volume says CIM needs a dedicated database (cap. 11, p. 224, in `06-claims-batty.md` §8). The contrast that carries spec §1 is what the database holds and what it is for.
Fix, add after "Na arquitetura descrita por…":
> Um banco de dados aparece nas duas linhas. Schiefelbein et al. (2015) montam em PostgreSQL um modelo de cidade para sistemas de energia, e o volume de 2024 registra que o CIM exige um banco dedicado. As linhas diferem no que o banco guarda e para que serve. Numa, ele reúne ativos físicos descritos por níveis de detalhe, para gestão e operação. Na outra, reúne a cidade existente e os dados de apoio ao projeto (regras, metas, indicadores e propostas alternativas), estruturados por uma ontologia do projeto urbano.

Note: "Cheshmehzangi et al. (2024, cap. 11, p. 224); Schiefelbein et al. (2015)". The Schiefelbein page is a PDF index in the survey: read the printed page.

**19. minor. "O CIM como apoio ao projeto urbano", "Beirão (2012) lembra que o BIM tem uma ontologia…"**
Problem: "ontologia" is used here and four more times in this chapter, and defined only in chapter 3. "Interoperabilidade" is also used here before its definition in chapter 3.
Fix: move the definition here: "Uma ontologia, neste contexto, é um sistema de classes e relações que nomeia o que um domínio contém e como as partes se ligam." In chapter 3 keep a short back-reference. The source lists "eixos, ruas, componentes, quadras, edifícios e lotes" (Beirão 2012, p. 227): restore "componentes".

**20. minor. "O projeto City Induction organiza esse ambiente em três módulos…"**
Problem: the two class lists given here are repeated in chapter 3 with a different translation of "property" ("lote" here; "propriedade" and "parcela" there). "Todas mantêm o banco de dados como ponto de integração" is too broad: in Duarte et al. (2012, p. 79, 81–83) the stated kernel is the GIS.
Fix: keep here only "As listas de classes variam de uma fonte para outra, e as implementações também; o capítulo seguinte as compara." Delete the two lists and the last sentence.

**21. minor. "Na arquitetura descrita por Beirão et al. (2012)…"**
Problem: this is the first of three tellings of the same architecture (also chapter 3, "Beirão, Montenegro e Arrobas (2012) mostram…", and chapter 4, "A arquitetura de trabalho que essas fontes descrevem…") and the first of four statements of the open evaluation loop. "O capítulo seguinte desenvolve esse arranjo" is wrong: chapters 3 and 4 both do.
Fix: reduce to two sentences (database as core, read and written by GIS and by CAD with visual programming; Beirão e Duarte call the set a CIM platform that does not replace the designer) and one clause on the limit: "Os capítulos 3 e 4 detalham esse arranjo e o que dele foi de fato demonstrado."

**22. minor. Wording in "O CIM como BIM ampliado".**
- "Moreira e Andrade (2018) resumem o resultado…": a 2018 paper cannot sum up a 2024 volume. Use "Moreira e Andrade (2018) já haviam notado, sobre protótipos baseados em IFC e CityGML, que…".
- "descreve a mesma ascendência": Batty describes GIS scaled down to the building and extended through BIM, which is a related but different path. Use "descreve uma ascendência próxima".
- "Em todas elas o ganho é concreto:" generalises over five works read from abstracts. Use "O ganho dessa leitura é concreto:".
- "pilha tecnológica" is developer jargon: "conjunto de tecnologias".
- Gloss on first use: "IFC, o formato aberto de troca do BIM, e CityGML, o padrão para modelos tridimensionais de cidades".

**23. minor. Citation form.**
- Body text has "City Information Modelling" (two l) where chapter 1 and the site title use "Modeling". Keep "Modelling" only inside titles of works.
- The 2024 volume is an edited book: name the chapter author in the Note and keep the volume as Cheshmehzangi et al., for example "Zhang, em Cheshmehzangi et al. (2024, cap. 4, p. 64)"; "La Russa (cap. 8, p. 143–144)"; "Omrany et al. (cap. 11, p. 223–224)". This keeps the spec rule and stops the reader from attributing each chapter to the editors.
- "Digital twins are not identical twins" stays in English: add a gloss, "(os gêmeos digitais não são gêmeos idênticos)".

**24. minor. Closing paragraph, "O site adota a segunda linha. […] Resta ver o que significa… É o assunto do capítulo seguinte."**
Problem: "Resta ver" or "Resta saber" closes or opens a turn in chapters 1, 2 and 3, and "É o assunto do capítulo seguinte" is a one-line closer. The best bridge to chapter 3 is already in this chapter and unused: La Russa's point that what makes a CIM is the meaning of the "I".
Fix:
> O site adota a segunda leitura. A cidade é complexa, sua representação não tem código estabelecido, e seu projeto precisa de dados organizados por uma ontologia própria, em que também cabem regras, metas e alternativas de projeto. Se o que define um CIM é o sentido dado à informação, o capítulo seguinte examina onde essa informação fica e como um banco de dados compartilhado a põe ao alcance das plataformas que a leem, analisam e gravam.

---

## `src/content/docs/pt-br/approach/os-dados-no-centro.mdx`

**25. blocker. "O banco como nó de interoperabilidade", first Note, "Moreira et al. (2020) chamam o SGBDR de eixo da interoperabilidade…"**
Problem: the paper is Lima, Moreira, Farias e Freitas (citation-facts §2). The wording is in the caption of Fig. 1, p. 518 ("hub for the interoperability"); "eixo" mistranslates "hub".
Fix: "Lima et al. (2020, p. 518, legenda da Fig. 1) descrevem o SGBDR como o centro (*hub*) da interoperabilidade entre as aplicações do ambiente de CIM."

**26. blocker. "O banco como nó de interoperabilidade", "A escolha de um SGBDR tem justificativa explícita na literatura do projeto urbano…" and its Note "Gil, Almeida e Duarte (2011, p. 144)."**
Problem: citation-facts §3 says Gil et al. (2011) have no advantages list in this form and no incremental-growth item; the closest passages are p. 146 (amount and diversity of information, and the need to serve different users, justify a managed data solution) and p. 147 (the database is more stable and efficient). The list is Lima et al. (2020, p. 517), who attribute it to Gil. "De modo que o sistema possa crescer por etapas" is in neither: it comes from the synthesis note §2.1.
Record conflict to settle: `06-claims-design-lineage.md` S1 does list these items at Gil p. 144. Citation-facts overrides it, so follow the fix below, and have someone open Gil p. 144 once to close the disagreement.
Fix, replace the paragraph with:
> A escolha de um SGBDR tem justificativa na literatura do projeto urbano. Gil, Almeida e Duarte (2011) partem das dificuldades do projeto urbano (muitos agentes, informação de fontes e formatos variados, grandes volumes de dados para usuários diferentes) e concluem que a quantidade e a diversidade da informação, somadas à necessidade de torná-la disponível a usuários distintos, bastam para optar por uma solução de dados gerenciada. Lima et al. (2020), que adotam o SGBDR como espinha dorsal do modelo, resumem as vantagens que atribuem àquele trabalho: ligar as ferramentas de análise, definir níveis de acesso, guardar geometria e atributos juntos, aceitar muitos formatos, lidar com volumes muito grandes de dados e manter um repositório central único, com acesso local ou remoto.

Note: "Gil, Almeida e Duarte (2011, p. 143, 146); Lima et al. (2020, p. 517)." This also removes the "Ele deve… Deve… Deve… E deve…" run.

**27. major. "O banco como nó de interoperabilidade", first paragraph, "Duas plataformas são interoperáveis quando trocam dados sem que alguém converta arquivos entre elas. Isso acontece quando ambas leem e escrevem no mesmo repositório."**
Problem: the definition is the essay's and has no source, and the second sentence implies a shared repository is the only route. Standard exchange formats are the other route, and they are exactly the route of the BIM-to-city line. This is where the unit should state its contrast, and it does not.
Fix:
> Duas plataformas são interoperáveis quando uma consegue usar os dados produzidos pela outra. Há dois caminhos para isso. O primeiro, seguido pela leitura do CIM como BIM ampliado, padroniza o formato de troca, como fazem o IFC e o CityGML. O segundo dispensa a troca de arquivos: as plataformas leem e gravam no mesmo repositório. A abordagem defendida neste ensaio segue o segundo e coloca esse repositório num sistema gerenciador de banco de dados relacional (SGBDR) compartilhado, pelo qual passam o SIG, o ambiente de projeto e as ferramentas de análise.

Add one sentence for students: "O SGBDR é o programa, aqui o PostgreSQL; o banco de dados é o conjunto de dados que ele gerencia. Daqui em diante, 'o banco' designa os dois."

**28. major. "Dados e informação", "O esquema compartilhado, com suas classes e identificadores definidos uma vez para todas as plataformas, responde ao problema das chaves."**
Problem: overclaim. Batty's point (2013, p. 276) is that source data sets usually lack common keys. A shared schema does not create them; the data preparation described two paragraphs below (Gil 2011, p. 148) is that very work.
Fix:
> O esquema compartilhado não cria as chaves que faltam nas fontes, e a preparação dos dados descrita adiante continua necessária. Ele oferece o lugar em que, feito esse trabalho, classes e identificadores ficam definidos uma só vez para todas as plataformas. A teoria continua vindo dos modelos e de quem planeja.

**29. major. "Dados e informação", "Um CIM centrado em dados é, portanto, apoio ao projeto: mantém à vista as consequências de cada decisão…"**
Problem: "portanto" derives a claim about CIM from Batty (2012, p. S15), which spec §4 forbids, and "as consequências de cada decisão" promises more than density indicators deliver.
Fix: "Na leitura deste ensaio, isso situa o CIM centrado em dados como apoio ao projeto: ele torna visíveis algumas consequências mensuráveis de cada decisão, e a decisão continua com quem projeta." The "informar, e não prever" sentence repeats chapter 1; shorten it to a back-reference.

**30. major. "Uma ontologia para a cidade", "As implementações também diferem.", sentence "Ela propõe ontologias em OWL fora do banco…"**
Problem: "Ela" reads as Montenegro. The author is Nuno Montenegro (citation-facts §4).
Fix: "A tese propõe ontologias em OWL (*Web Ontology Language*, linguagem para descrever ontologias) fora do banco…".

**31. minor. Redundancy; the chapter is the longest of the four (1,885 words). Target about 1,400.**
- "Uma ontologia para a cidade", first paragraph: the CityGML critique repeats chapter 2. Keep "O CityGML, já discutido no capítulo anterior, não traz esse conteúdo." The Beirão sentence on CityGML street classes in the next paragraph goes too.
- "Convém registrar o estado dessas realizações…": cut to one sentence with a pointer to chapter 4, which gives the full account.
- "Dados e informação", "Há ainda limites práticos…": keep the data limits (expertise, preparation, incomplete data) and move the Grasshopper performance sentence to chapter 4, where it is told again.
- "A motivação aparece com clareza em Beirão (2012)…": the GIS and CAD passage (p. 40) is repeated almost word for word in chapter 4. Keep it in chapter 4; keep only the Montenegro sentence here.

**32. minor. "Uma ontologia para a cidade", "A ontologia da cidade não se limita à cidade existente."**
Problem: "e por isso essas referências precisam estar no mesmo banco" is the essay's inference; Gil e Duarte (2008, p. 261) say nothing about a database. "Os resultados das avaliações […] voltam ao banco" states a design as fact. "A razão é conceitual." is a staged one-liner.
Fix: "Os números de uma análise só ganham sentido diante de um programa, de normas e de referências (Gil e Duarte, 2008). Este ensaio conclui daí que essas referências devem ficar no mesmo banco que os dados avaliados. No modelo de Duarte et al. (2012), os resultados da avaliação são guardados no banco do projeto e podem alimentar a geração."

**33. minor. "As fontes não trazem uma lista única de classes…"**
- "entre eles rua, construído, parcela, …" then lists all eight: use "a saber".
- Translate "property" the same way for Beirão e Duarte (2018) and Beirão (2012): "propriedade".
- Duarte et al. (2012, p. 84) have five main classes, with "systems" inside them: "cinco classes principais".

**34. minor. Style.**
- "As soluções divergem na forma e coincidem num ponto: o banco continua sendo o lugar de encontro." Colon reveal used as closer, and the same closing idea returns in chapter 4. Use "Nos três casos o banco segue como nó de integração."
- "O que as fontes sustentam é a arquitetura e sua demonstração parcial." and "A teoria vem dos modelos e de quem planeja." are one-line closers; fold each into the previous sentence.
- "compatíveis com o SIG, de modo que o resultado do projeto continue compatível com o SIG": drop the first.
- "grandes volumes de dado", "tipos de dado": "dados".

**35. minor. Closing paragraph, "Resta saber quem lê e quem escreve nesse nó, e em que ordem. O QGIS, o Rhino com o Grasshopper, o Carcará e outras ferramentas…"**
Problem: Carcará is listed as a peer of QGIS and Rhino; it is a plugin inside Grasshopper. QGIS and Rhino appear without gloss. Undefined in this chapter: shapefile, SQL, PostGIS.
Fix: "O capítulo seguinte trata do processo de projeto que se apoia nesse nó e das plataformas que chegam a ele: o QGIS, um SIG livre, e o Rhino com o Grasshopper, um programa de CAD com interface de programação visual, ligado ao banco pelo Carcará." Gloss on first use: "shapefiles, o formato de arquivo mais comum nos SIG"; "SQL, a linguagem de consulta dos bancos relacionais"; "PostGIS, a extensão espacial do PostgreSQL".

---

## `src/content/docs/pt-br/approach/o-processo.mdx`

**36. blocker. "Ferramentas dentro da abordagem", "O Carcará ocupa um lugar preciso nesse arranjo…" and its Note "Artigo de origem do Carcará, SIGraDi 2022 (ver Publicação no ensaio do Carcará)."**
Problem: (a) The word "Slingshot" does not appear in any file of the unit (checked by search), but the plugin is alluded to twice: here ("o conector até então usado executava só SQL bruto e não tratava geometria") and in "Banco, SIG e modelador visual" ("A conexão […] era feita por componentes que executam consultas SQL"). The first is the history plan 11 says not to retell. (b) The Note is a placeholder that sends the reader to a reference entry reading "[AUTORES a confirmar]", for a paper whose first author is the site owner.
Fix, replace the paragraph with:
> O Carcará ocupa um lugar preciso nesse arranjo. É o plugin que dá ao Grasshopper acesso de leitura e de gravação ao banco, com componentes que apresentam em forma visual as operações típicas de consulta e de gravação, de modo que o projetista não precise escrever SQL nem converter geometria à mão. É uma ferramenta que trabalha dentro da abordagem e não constitui, sozinho, um CIM; outro conector poderia ocupar o mesmo lugar. Sua lógica e seus componentes estão descritos em [Carcará](../../tools/carcara/).

Note: "Moreira et al. (2022)." Reference from citation-facts §5 (see item 49). Add the page after opening the published PDF (p. 675–686); citation-facts says it was not opened. In "Banco, SIG e modelador visual" keep the neutral sentence, in the present tense, and add p. 1128 to its Note.

**37. major. "Banco, SIG e modelador visual", "O papel do Grasshopper nessa arquitetura tem razões próprias. […] o que combina com um planejamento heurístico e iterativo." and Note "Moreira e Andrade (2018); …"**
Problem: same fault as item 3. "Heurístico e iterativo" is Ascher's wording, which is not in the paper. What citation-facts item (f) confirms on p. 12017 (also p. 12013) is: the visual program is a diagram, it gives access to programming without a language, and it has an "estrutura incremental".
Fix: "…o que combina com a estrutura incremental do processo de projeto." Note: "Moreira e Andrade (2018, p. 12013, 12017)".

**38. major. Closing paragraph, "Em resumo, a posição defendida nestes quatro capítulos é que…"**
Problem: "a maior parte do que se chama CIM descreve outra coisa" is the strongest form of the unsupported prevalence claim (item 13). "Que parte desse ciclo já funciona […] e é nela que o trabalho continua" is a closer that sounds good and says nothing; the sources do not leave the question open, they say the parts were not integrated. The paragraph recaps chapter titles and does not return to the four requirements of chapter 1.
Fix:
> A posição defendida nestes quatro capítulos é a de um CIM entendido como apoio ao projeto urbano, organizado em torno de dados e de um processo cíclico. O primeiro capítulo pediu um modelo de informação que guardasse dados para descrever, sustentasse a comparação de alternativas, aceitasse revisão a cada ciclo e fosse compartilhado por quem negocia o plano. Nas fontes examinadas, o banco compartilhado atende ao primeiro e ao último pedido. A comparação de alternativas e a revisão a cada ciclo estão desenhadas, com um esquema por proposta e resultados de avaliação gravados no banco, e nenhuma fonte as demonstra de ponta a ponta.

Note: "Gil, Almeida e Duarte (2011, p. 145–146, 150); Duarte et al. (2012, p. 98); Beirão, Montenegro e Arrobas (2012, p. 1131–1132)."

**39. major. Argument gap: who shares the database.**
Problem: chapter 1 argues that planning is collaborative and negotiated, and chapter 3 mentions access levels and a remote server once. Chapter 4, on process, has no paragraph on the people around the database, so one of the four requirements is never taken up.
Fix: add a short paragraph at the end of "Banco, SIG e modelador visual" from pages already in the records: the system is meant to support dialogue among community members, town halls, financiers, designers and developers (Duarte et al. 2012, p. 83); the server can be remote and shared in collaborative or participatory events (Beirão, Montenegro e Arrobas 2012, p. 1132); access levels per user profile (Lima et al. 2020, p. 517); the platform as an instrument of dialogue that keeps a record of alternatives and their assessments (Beirão e Duarte 2018, p. 238). State that these are design intentions and workshop reports.

**40. minor. "Formular, gerar, avaliar", "Isso se liga à ideia de que o planejamento se apoia em descrição, predição e prescrição…"**
Problem: no page for Moreira & Andrade (p. 12009). "A formulação e a geração produzem prescrições" sits badly with chapter 1, where prescription "depende de critérios que nenhum modelo fornece". The mapping adds little.
Fix: cut the first two sentences. Keep the determinate and indeterminate point with its sources: "Os indicadores de densidade calculados durante o projeto mostram a divisão de trabalho: a parte determinada do problema é recalculada a cada gesto e devolvida ao projetista, e a parte indeterminada continua com ele (Beirão, Nourian e Mashhoodi, 2011, p. 281; Beirão e Duarte, 2018, p. 237)."

**41. minor. Style.**
- "Os capítulos anteriores trataram do que o banco guarda." Only chapter 3 did: "O capítulo anterior tratou…".
- "A formulação mais desenvolvida desse processo…": "formulação" names a submodel in the next sentence. Use "A descrição mais desenvolvida".
- "Os três submodelos não formam uma linha de montagem." Start with the positive: "Os três submodelos se repetem em ciclos." Then the Duarte sentence.
- "Convém dizer com franqueza até onde essas fontes chegam." Candour marker; with "Convém registrar" in chapters 2 and 3 it is the third use of the formula. Use "Essas fontes têm um limite."
- "a divisão de tarefas é simples": delete "é simples"; say "No ambiente de trabalho deste site" where the text has "Aplicada a este projeto" ("projeto" means urban design everywhere else).
- "As medidas incluem cuidados:" is unclear. Use "As medições pedem cuidado:".
- "O que liga os dois lados é o banco… Compartilhar o mesmo banco… é o que permite essa interoperabilidade." The second sentence restates the first; keep one.
- "As plataformas mudam, e o ponto de integração continua sendo o banco." Third appearance of this closer in the unit; delete it, the paragraph already shows it.

**42. minor. Accuracy of wording.**
- "puseram o Rhino com o Grasshopper no lugar do CAD, mantendo o mesmo banco": Rhino is a CAD, and it was the same DBMS, not one database. Use "no lugar do AutoCAD Map 3D, mantendo o PostgreSQL com PostGIS".
- "A disponibilidade de uma API pesou na escolha": the record says it decided the choice (Beirão 2012, p. 180–183). Use "decidiu a escolha" and expand "API (interface de programação de aplicações)".
- "o banco não pôde ser usado": the source says the GIS import pattern was not used because the base was incomplete (Beirão, Mendes e Celani 2015, p. 106).
- Tenses mix in "A arquitetura de trabalho…" ("está", "leem", then "era feita", "voltavam", "podia"): use the present throughout.
- Heading "Banco, SIG e modelador visual": "modelador visual" appears nowhere else. Use "Banco, SIG e programação visual".

**43. minor. Lede and "Formular, gerar, avaliar".**
Problem: the lede ("O projeto avança em ciclos… Cada plataforma entra no ciclo pelo banco") and "Em City Induction a avaliação […] ocorre no início do projeto…" state the designed cycle as running fact, which the fifth paragraph then corrects.
Fix: lede "O projeto é pensado em ciclos de formulação, geração e avaliação."; body "Em City Induction a avaliação foi concebida para ocorrer no início do projeto…".

**44. minor. Redundancy with chapter 3.**
"A avaliação merece atenção…" (Gil e Duarte on analysis and evaluation) and "Há limites, e as próprias fontes os registram." both repeat chapter 3. Keep both here and cut them there (item 31); here, drop the Campinas sentence, which chapter 3 keeps.

**45. minor. Terms for students and a missing cross-link.**
"Linguagem de padrões", "gramáticas de forma" and "sintaxe espacial" are named with no gloss. Add one clause each, and after the Alexander sentence a link: "A ideia de padrão volta no ensaio do Carcará, em [Os padrões que o código segue](../../tools/carcara/ensaio/a-logica/)." (use the final heading name, see item 51).

---

## `src/content/docs/pt-br/tools/carcara/ensaio/a-logica.mdx`: opening to "O banco e o canvas"

**46. major. Three Beirão works in 150 words.**
Locations: "O Carcará na abordagem", "…e Beirão et al. (2012) o descrevem como o núcleo…" and its Note; "Por que o Grasshopper", "(Beirão, 2012)" and "(Beirão et al., 2011)"; "O preço é a escala." paragraph, "(Beirão et al., 2012, p. 1132)".
Fix: "Beirão, Montenegro e Arrobas (2012)" and "Beirão, Nourian e Mashhoodi (2011)" in full, and "Gil, Almeida e Duarte (2011)", as in the Abordagem chapters.

**47. major. "O banco e o canvas", "No Carcará, o banco é o repositório central da cidade. As aplicações se conectam a ele…"**
Problem: this older paragraph makes the database part of Carcará, against the new opening and spec §1, and repeats what the opening now says ("Outras plataformas, como um SIG, leem e gravam o mesmo banco").
Fix: "Na abordagem, o banco é o repositório central da cidade. O Grasshopper não o substitui: lê uma parte, trabalha sobre ela e pode gravar o resultado de volta, onde um SIG como o QGIS o encontra." In the first paragraph, "e no Carcará esse banco é o PostgreSQL" becomes "e o Carcará trabalha com o PostgreSQL".

**48. minor. Terms and a page.**
- "modelagem de informação da cidade (CIM, de City Information Modeling)": match the site title, "Modelagem da Informação da Cidade".
- "sistema de gerenciamento de banco de dados relacional": chapter 3 says "sistema gerenciador de banco de dados relacional (SGBDR)". Use that form.
- Note "Moreira (2018, p. 68, 74) sobre o diagrama…": the diagram point is p. 68 only (`carcara-essay-sources.md`); p. 74 is the central repository, already cited in the next section.
- "isso faz do programa um bom lugar para prototipar": "programa" is ambiguous. Use "do Grasshopper".
- "O preço é a escala." Staged one-liner. Use "Esse ganho tem um custo de escala: o Grasshopper fica lento…".

## `a-logica.mdx`: "Os padrões que o código segue"

**49. blocker. Reference list (`<Publication>`), four entries with placeholders or wrong data.**
Fix from citation-facts:
- Replace "[AUTORES a confirmar]. The use of visual programming interface…" with §5: "MOREIRA, Eugênio; ALEXANDRINO, João Victor Mota; MUNIZ, Vinícius Fernandes; CARDOSO, Daniel. The use of visual programming interface for structuring a generic digital framework in a city information modeling workflow. In: CONGRESO DE LA SOCIEDAD IBEROAMERICANA DE GRÁFICA DIGITAL (SIGRADI), 26., 2022, Lima. *Blucher Design Proceedings*, v. 11. São Paulo: Blucher, 2023. p. 675-686. DOI 10.5151/sigradi2022-sigradi2022_200." The issue number is unresolved; the title must follow the Blucher version.
- Beirão, Montenegro e Arrobas: remove "[verificar evento e anais]" and use §4: "In: PNUM 2012, Portuguese Network of Urban Morphology, 2012, Lisboa. *Actas* […]. Lisboa: ISCTE-IUL, 2012. p. 1122-1134."
- Gil, Almeida e Duarte: pages are 143-150 (§3, confirmed on the printed footers), not 143-151. The volume title "Respecting fragile places" is marked unverified in §3; confirm in Zotero (it applies to the Beirão, Nourian e Mashhoodi entry too).
- Alexander (1965): record 11 read the 1966 reprint in *Design* (London), n. 206, not the *Architectural Forum* text. Cite what was read, or let the owner supply the 1965 volume, numbers and pages. Do not publish with "[verificar…]".
- Moreira (2018): complete with §6 (programme, advisor Daniel Ribeiro Cardoso, co-advisor José Nuno Beirão).

**50. major. Section intro, "O artigo que apresentou o Carcará, em 2022, já o descrevia como apoiado em padrões de projeto." and Note "Artigo de origem do Carcará, SIGraDi 2022 (ver Publicação)."**
Status: two records report the claim from the blind-review manuscript (`cim-view-synthesis.md` §2.5: built on design patterns, Gamma et al. 1995; `carcara-essay-sources.md`, row "Design patterns (Gamma) as Carcará's logic basis: 2022 paper only"). Record 11 item 12 and citation-facts §5 say it was not checked on the published version. So it is supported by the manuscript and unverified in print.
Fix: "O artigo que apresentou o Carcará (Moreira et al., 2022) já o descrevia como apoiado em padrões de projeto, com referência a Gamma et al. (1995)." Note: "Moreira et al. (2022)" plus the page from the Blucher PDF. If the PDF cannot be opened before the owner's read, leave the page pending and tell the owner, who is the first author.

**51. major. Heading "Os padrões que o código segue" and the framing of the section.**
Problem: the verdicts do not support "segue". Of the five catalogue patterns, one is present in Carcará's own code (Fachada, at function scale), three are analogy (Adaptador for the converters, Decorador, Construtor) and one belongs to the host (Template Method); Strategy is absent. The two strong fits come from outside the catalogue (objeto humilde, esqueleto SQL). The reader learns this only after 1,500 words. Record 11 §4 item 3 already asked for a rename.
Fix: rename to "O código lido por padrões" (update the link in item 45). After "Como o código foi lido", add a table that carries the verdicts up front:

| Padrão | Origem | Onde no código | Veredito |
| --- | --- | --- | --- |
| Fachada (Facade) | Gamma et al. (1995, p. 185) | `get_geometries`, `query_values`, `create_table_with_geometry` | presente, em escala de função |
| Adaptador (Adapter) | p. 139 | conversores WKT; funções auxiliares de entrada | analogia; parcial |
| Decorador (Decorator) | p. 175 | `translate_expr` | analogia |
| Construtor (Builder) | p. 97 | resultado de `viz/` e duas representações | analogia |
| Template Method | p. 325 | `executingcomponent`, do Grasshopper | presente no host, ausente no Carcará |
| Objeto humilde (Humble Object) | Meszaros (2007) | `code.py` fino sobre a biblioteca | presente em 02 e 03, parcial em 01 e 04 |
| Esqueleto SQL | nome deste ensaio | `db/query.py`, `db/spatial_query.py` | idioma próprio |

**52. major. Length and balance: 2,895 words, 60% of the chapter. Target about 1,500 plus the table.**
What to cut, with current and target words:
- "O que é um padrão" (273 to 130): one sentence for Alexander et al. (1977, p. x), one for the three-part rule (1979, p. 247), one for the network ordered from large to small (1977, p. xii–xiii). Cut the alcove example and the asterisks.
- "Do padrão ao catálogo" (258 to 130): the four elements in one sentence; the four differences in one sentence; keep "not a language", which the conclusion needs. Cut Smalltalk and C++ and the purpose and scope axes.
- Each pattern subsection (about 180 to 110): the table carries origin, page and verdict, so drop the "Intenção:" opener and keep what the pattern is in plain words, what the code does, and why the verdict.
- "Construtor": cut the SVG exporter half ("A divisão dos exportadores de SVG…"), which record 11 calls the weaker match.
- "Método-modelo": cut the Strategy aside (an absent pattern, about 60 words).
- "Decorador": the false origin is explained again in chapter 2 ("A origem falsa"); keep two sentences and the pointer.
- "O esqueleto SQL" (211 to 100): chapter 2 has "O esqueleto e as lacunas". Keep the definition, the security caveat in one sentence, and the pointer. Move the three construction techniques (`str.format`, `psycopg2.sql`, f-strings) to chapter 3, "As regras das funções".
- "Objeto humilde" (185 to 120): chapter 3 has "Testes sem banco"; keep the rule, the two numbers and the pointer.
- "Uma linguagem de padrões?" (790 to 400): keep the guarded-execution pattern written in Alexander's form (context, three forces, solution, consequence), which is the best paragraph of the section; one sentence for the false origin; three breaks instead of six (no problem statement in `metadata.json`; no scale and no declared links; not generative); the conclusion. Cut the semilattice paragraph (item 57), the hypothesis sentence, and the testing sentence.

**53. major. "Objeto humilde (Humble Object)", "Meszaros (2007) o descreve entre os padrões de teste…"**
Problem: record 11 states this origin from memory ("confirm before citing"), and spec §5 names Feathers and Meszaros; the text names only Meszaros.
Fix: "Meszaros (2007) o descreve entre os padrões de teste, a partir de uma ideia de Feathers (2002)." Verify both against the books or an authoritative source, add the Meszaros page, and add Feathers to the reference list.

**54. minor. "Do padrão ao catálogo".**
- "Gamma et al. (1995) abrem o livro com a definição de Alexander": it opens section 1.1, p. 2, not the book. Use "abrem a definição de padrão de projeto com a de Alexander".
- "(Gamma et al., 1995, conclusão do livro)": record 11 gives about p. 356–358, unverifiable in the reflowed PDF. Confirm on a printed copy and replace.

**55. minor. Two paraphrases.**
- "O que é um padrão", "uma regra de três partes: um contexto, um sistema de forças […] e uma configuração espacial": the three-part rule relates context, problem and solution; forces and configuration are how the same page describes it as a thing in the world (1979, p. 247). Use "uma regra de três partes, que relaciona um contexto, um problema e uma solução: um sistema de forças que se repete naquele contexto e a configuração espacial que permite resolvê-las."
- "Decorador", "acrescentar responsabilidades a um objeto sem mudar sua interface": the intent says "dynamically", and the verdict turns on it. Add "dinamicamente".

**56. minor. "Uma linguagem de padrões?", "…`CString` na entrada, `CToggle` como porta e `report` na saída, nos 13 componentes que falam com o banco."**
Problem: record 11 counts 12 consumers plus `CRC_ConnectionString`, which produces the `CString`.
Fix: "nos 12 componentes que consultam ou gravam no banco; um décimo terceiro, `CRC_ConnectionString`, produz a `CString`."

**57. minor. "Uma linguagem de padrões?", "Há ainda uma estrutura em que o Carcará lembra Alexander (1965)."**
Problem: two crossing classifications are called a semilattice outright; the record's counter-note (the import cycle between `db` and `utils`) is left out; Alexander (1965) is cited with no page and from a reprint. It is the paragraph students need least.
Fix: cut it (item 52). If kept, move it to chapter 3 ("Seis subpacotes"), write "aproxima-se do que Alexander chama de semirreticulado", and cite the reprint sheets 4–5.

**58. minor. "Uma linguagem de padrões?", last paragraph, "O Carcará fica, portanto, no mesmo lugar que o catálogo de Gamma et al.…"**
Problem: it puts a plugin level with the catalogue. Record 11 §5 says "a library with idioms".
Fix: "Vale para o Carcará a ressalva que Gamma et al. fizeram ao próprio catálogo: há soluções nomeadas e relacionadas, com um núcleo bem definido, e nenhuma linguagem de padrões. O plugin é uma biblioteca com idiomas."

**59. minor. Readability for non-programmers.**
- Unexplained on first use: subsistema, classe, interface, herança, subclasse, tempo de execução, host, modo SDK, viewport, idioma. Add one sentence in "Como o código foi lido": "Os padrões do catálogo falam de classes e objetos, as unidades em que programas orientados a objetos se organizam; o Carcará se organiza em funções, e é por isso que vários vereditos são de analogia." Gloss "host" (o Grasshopper, que hospeda o plugin) and "idioma" (um modo recorrente de escrever o código).
- "funções de entrada" names two things: the entry functions of the library (Fachada) and the input helpers in `code.py` (Adaptador). Use "funções de fachada" and "funções auxiliares de entrada".
- Pattern names: "Método-modelo" is translated in the heading, but "Template Method" and "Strategy" stay in English in the text. Keep the English name everywhere with one gloss.
- "O adjetivo 'parametrizado' foi abandonado no título porque…" comments on a draft the reader never saw. Use "O esqueleto fixo não é, por si, proteção contra injeção de SQL."

**60. minor. `<Publication>` heading.**
Problem: the block is rendered under "Publicação" (`cim.essay.publication`) and holds twelve references.
Fix: label it "Referências" for this use (new i18n key or a prop), or keep "Publicação" for the origin paper only and add a separate reference list.

---

## Cross-unit

**61. blocker. No reference list for the four Abordagem chapters.**
The chapters use author-date citations for about thirty works, have no `<Publication>` block, and `/references` reads "Em construção". Add one reference block at the end of each chapter (same component as the Carcará essay), or one list on `references.md` linked from each chapter. Data: owner's papers and the three contested entries from citation-facts §1–§6; the design lineage from the reference lines of `06-claims-design-lineage.md` S1–S10; Batty, Harris & Batty and the 2024 volume from `06-claims-batty.md` §1–§8 (Batty 2007 and 2009 as CASA Working Papers 117 and 131). The five line-A works and Schiefelbein et al. (2015) have no full data in the records: take them from Zotero. In the Moreira e Andrade (2018) entry add "paginação dos anais inferida; o PDF consultado não traz páginas impressas".

### Citation form (apply to all six files)

| Point | Use | Found |
| --- | --- | --- |
| Three-author works | all names: "Gil, Almeida e Duarte (2011)", "Beirão, Montenegro e Arrobas (2012)", "Beirão, Nourian e Mashhoodi (2011)", "Beirão, Mendes e Celani (2015)" | "Gil et al." and "Beirão et al." in ch. 2 and a-logica; full names in ch. 3 and 4 |
| Connective | "e" in text and notes | "&" in ch. 1 and ch. 2 notes and in ch. 1 running text |
| Pages | "p." with en dash, as in the Carcará essay: "p. 143–150" | "pp." in all four chapters; hyphens in ch. 2 and ch. 4 |
| Year in running text | on first mention in each section | ch. 1 gives years only in notes; ch. 4 mostly omits them |
| Lima et al. (2020) | never "Moreira et al. (2020)" | ch. 3, first Note |
| Moreira e Andrade (2018) | always with page | eight notes without page (ch. 1 four, ch. 2 two, ch. 4 two) |

### Terminology

| Concept | Use consistently | Variants found, to replace |
| --- | --- | --- |
| CIM | "Modelagem da Informação da Cidade (CIM, do inglês *City Information Modeling*)" at first use on each page; then "CIM" | "modelagem de informação da cidade" (a-logica); "City Information Modelling" in ch. 2 body |
| BIM | "BIM (*Building Information Modeling*, modelagem da informação da construção)" at first use in index, ch. 1 and ch. 2 | never expanded |
| DBMS | "sistema gerenciador de banco de dados relacional (SGBDR)" at first use on each page; then "o banco" | "banco de dados relacional" (index); "sistema de gerenciamento de banco de dados relacional" (a-logica); "base de dados espacial" (ch. 2) |
| The essay's own term for the database's role | "nó de interoperabilidade" | "ponto de encontro" (ch. 2), "lugar de encontro" (ch. 3), "ponto de integração" (ch. 2, ch. 4), "eixo" (ch. 3 Note) |
| Sources' metaphors, only with the source named | "espinha dorsal" (Gil, Almeida e Duarte), "núcleo" and "denominador comum" (Beirão, Montenegro e Arrobas), "ponte" (Montenegro), "*hub*" (Lima et al.) | used correctly; keep them attributed |
| Read and write | "ler e gravar" | "leem e escrevem" (ch. 2, ch. 3 body) |
| Urban design | "projeto urbano"; "desenhar" only for the act in CAD | "desenho urbano" (ch. 2 lede and twice in the body; ch. 3 four times) |
| GIS | "sistema de informação geográfica (SIG)" at first use | spelled out without acronym in ch. 1; acronym alone in ch. 2 |
| Visual programming | "interface de programação visual"; short form "programação visual" | "modelador visual" (ch. 4 heading) |
| The two meanings | "leitura" ("a leitura do CIM como BIM ampliado", "a leitura de apoio ao projeto") | "linha", "família", "sentido", "leitura" alternate in ch. 2 |
| Ontology | defined once in ch. 2 (item 19), back-reference in ch. 3 | defined in ch. 3 after five uses in ch. 2 |
| "Property" system | "propriedade" | "lote" (ch. 2), "propriedade" and "parcela" (ch. 3) |
| Carcará | "plugin", "ferramenta dentro da abordagem" | listed as a platform beside QGIS (ch. 3 closing); owner of the database (a-logica, "No Carcará, o banco é…") |
| Glosses needed once | IFC, CityGML, PostgreSQL, PostGIS, SQL, shapefile, OWL, API, modelo paramétrico, QGIS, Rhino | all used without gloss in the Abordagem chapters |

### Redundancies to cut (keep in the place named)

| Passage | Appears in | Keep in |
| --- | --- | --- |
| Architecture: database read and written by GIS and by CAD with visual programming | ch. 2 ("Na arquitetura descrita…"), ch. 3 ("Beirão, Montenegro e Arrobas (2012) mostram…"), ch. 4 ("A arquitetura de trabalho…") | ch. 4 in full; ch. 3 keeps what the database stores; ch. 2 two sentences |
| Evaluation loop not closed | ch. 2, ch. 3 ("Convém registrar o estado…"), ch. 4 ("Convém dizer com franqueza…"), ch. 4 closing | ch. 4 fifth paragraph; one clause elsewhere |
| CityGML critique (Gil p. 144; Beirão p. 78) | ch. 2 and twice in ch. 3 | ch. 2 |
| Class lists of Duarte et al. and Beirão e Duarte | ch. 2 and ch. 3 | ch. 3 |
| Analysis is not evaluation (Gil e Duarte 2008, p. 261) | ch. 3 and ch. 4 | ch. 4; ch. 3 keeps only the inference about the database |
| GIS and CAD as two software cultures (Beirão 2012, p. 40) | ch. 3 and ch. 4 | ch. 4 |
| Workshop limits (slow Grasshopper, hard set-up, incomplete base, two mitigations) | ch. 3, ch. 4, a-logica ("O preço é a escala") | data limits in ch. 3; Grasshopper limits in ch. 4; one sentence in a-logica |
| Models inform and do not predict (Batty 2012, p. S15) | ch. 1 and ch. 3 | ch. 1; back-reference in ch. 3 |
| Four theories of Harris & Batty (1993, p. 187) | ch. 1 and ch. 3 | ch. 3 |
| Why Grasshopper | ch. 4 ("O papel do Grasshopper…") and a-logica ("Por que o Grasshopper") | both, shortened; link each to the other |
| Central repository and other platforms | a-logica opening and "O banco e o canvas" | opening (item 47) |
| Closer "the platforms change, the database stays" | ch. 2, ch. 3, ch. 4 | once, in ch. 4 "Ferramentas dentro da abordagem", first sentence |

### Bridges to add

1. Ch. 1 opening: why complexity comes first (item 5).
2. Ch. 1 closing to ch. 4 closing: the four requirements, asked and answered (items 6 and 38).
3. Ch. 2 to ch. 3: La Russa's "I" as the hook for "os dados no centro" (item 24).
4. Ch. 3 opening: the two routes to interoperability, which is where the contrast with BIM-to-city becomes concrete (item 27).
5. Ch. 2: what the database holds in each reading (item 18).
6. Ch. 4: the people around the database (item 39).
7. Ch. 4 "Formular, gerar, avaliar" to the Carcará essay's patterns section, through Alexander (item 45); and a-logica's patterns intro back to ch. 4, one clause: "A linguagem de padrões de Alexander já apareceu na Abordagem, como base da formulação em City Induction."

### AI-writing tells, summary (each is also listed at its location above)

- Formula closers and openers repeated across chapters: "Resta saber" or "Resta ver" (ch. 1, ch. 2, ch. 3); "Convém registrar" or "Convém dizer" (ch. 2, ch. 3, ch. 4); "O capítulo seguinte…" as last sentence of ch. 1, ch. 2 and ch. 3 (keep the bridge, vary the form).
- One-line closers: ch. 2 "É o assunto do capítulo seguinte."; ch. 3 "As soluções divergem na forma e coincidem num ponto:…", "A teoria vem dos modelos e de quem planeja."; ch. 4 "As plataformas mudam…", "…e é nela que o trabalho continua."; a-logica "O preço é a escala.", "O esqueleto pertence ao Grasshopper, e o Carcará preenche os passos."
- "X, e não Y" tails: 4 in ch. 2 and ch. 3, 2 in ch. 4, 8 in the patterns section (five of them in "Uma linguagem de padrões?"). Keep those that carry a verdict; rewrite the rest as plain statements.
- Staged short sentences: ch. 3 "A razão é conceitual."; ch. 4 "Por que combinar ferramentas em vez de usar uma só? As fontes dão duas razões."; a-logica "Os padrões não vêm sozinhos."
- Candour and filler: ch. 4 "com franqueza", "é simples", "Em resumo".
- No em dashes were found in the six files.

### MDX and site

- Build passes. Links checked in `dist/`: `approach/index` to the four chapters; `o-processo` to `../../tools/carcara/`; `a-logica` to `../../../../approach/`.
- `index.mdx` uses `./a-cidade-complexa/` and siblings. These resolve only when the page URL ends in a slash, which the static build guarantees and a slashless dev URL does not. Low risk; no change needed unless the owner sees a broken link in `npm run dev`.
- `<Note>` usage is consistent (blank lines inside, one per paragraph). The closing paragraphs of ch. 2 and two paragraphs in ch. 4 ("Aplicada a este projeto…", the last one) cite inline or not at all: after items 36 and 38 each gets a Note.
- The new table in item 51 sits inside the two-column essay grid: check on the built page that it does not overflow the 68ch column.

## Correction after review (checked on the PDF, 2026-12-09)

Gil, Almeida & Duarte (2011), printed p. 144, section "A spatial database for urban design", **does** list what a spatial database offers an integrated urban design approach: (1) management of different user roles with differentiated access; (2) a platform to which different design and analysis tools connect, with its own analytic methods; (3) simultaneous storage of geometry and attributes; (4) import from many data, image, GIS and CAD formats; (5) local or remote access to one repository, avoiding duplication and keeping the latest version accessible to all. `06-claims-design-lineage.md` S1 is right; `06-citation-facts.md` item 3 is wrong on this point. Keep the list cited to Gil et al. (2011, p. 144). "Incremental growth" is **not** in Gil's list: drop it or cite it to Lima et al. (2020, p. 517) as their reading. Item 26 is resolved accordingly.

## Responses (opus, 2026-12-09)

Moreira e Andrade (2018) pages were checked on Zotero copy I2VGJFA7, which prints the proceedings page numbers (printed = PDF page + 12002); they match the inferred pages in `06-citation-facts.md` §1, so the "inferred pagination" caveat of item 61 was not added.

1. Applied (thesis paragraph as proposed).
2. Applied: one clause per chapter, "Rascunho em revisão.", `description` in all five pages.
3. Applied as proposed; Note p. 12009–12011 (confirmed on the printed copy).
4. Applied: metaphor passage confirmed at p. 12008–12009; Webster p. 12009; building versus city p. 12017–12018.
5. Applied.
6. Applied: requirements marked as the essay's; supported by Moreira e Andrade (2018, p. 12011), whose requirement list (collaborative design, open and incremental, integration platform) was read on the PDF; CIM and BIM expanded.
7. Applied, with a different gloss of "universalidade": Batty (2007, p. 13–14) defines it as order robust to changes in the microstructure, signed by self-similarity across scales; the proposed gloss did not match. Note p. 11–14.
8. Applied.
9. Applied: "Na leitura deste ensaio" added; four theories cut here, kept in ch. 3.
10. Applied: Jacobs credited through Batty; apud notes for Jacobs, Ashby, Rittel e Webber (Durlauf given as "com base em").
11. Applied: auto-organização; SIG expanded; "unidades elementares (*building blocks*)" (checked, Batty 2007, p. 8–9: blocks switched on or off); "pedem ainda mais cautela".
12. Applied: Batty (2007) cited as CASA WP 117; Batty (2009) entry gives the encyclopedia data and states that the cited pages are those of WP 131 (2008), to keep the year in the text.
13. Applied: all prevalence claims removed (lede, "Um uso corrente", "mais coesa em propósito"; ch. 4 closing). Review-paper route not taken.
14. Applied in part: printed pages added for Xu et al. (p. 293, printed footer) and Mozuriunaite (p. 1, IOP numbering); Corrêa e Santos p. 344–345 inferred from page count (14 PDF pages = 344–357, no printed numbers). Deferred: Wang e Tian (no PDF in storage, cited without page); Khemlani is a web article (no page, access date in the reference). Second author of Mozuriunaite: deferred, unresolved; Zotero and the IOP citation line give "Gu Haiyan" with Haiyan as surname, but Gu may be the surname. Note "Caracterização a partir do resumo…" added.
15. Applied, with Moreira e Andrade (2018, p. 12012, 12016–12017) confirmed on the PDF.
16. Applied: p. 12016–12017 and p. 12017–12019 (overlap zone found at p. 12019).
17. Applied everywhere ("Beirão, Montenegro e Arrobas (2012)").
18. Applied; Schiefelbein et al. (2015) p. 949 inferred from page count (6 PDF pages = 949–954, no printed numbers).
19. Applied: ontology defined in ch. 2; "componentes" restored; interoperability glossed at first use.
20. Applied: class lists and last sentence cut from ch. 2.
21. Applied.
22. Applied (all five wording points). Also corrected the Xu et al. title, which is not "From BIM to CIM".
23. Applied: "Modeling" in body; chapter authors named in notes (Zhang, La Russa, Omrany et al.); gloss for the Batty quote.
24. Applied.
25. Applied.
26. Applied per "Correction after review": list cited to Gil, Almeida e Duarte (2011, p. 143–144), five items as in the correction; Lima et al. (2020, p. 517) cited for retaking the list. "Incremental growth" dropped from both, since neither source has it.
27. Applied, with the SGBDR/banco sentence.
28. Applied.
29. Applied; "informar e não prever" reduced to a back-reference.
30. Applied.
31. Applied: CityGML critique and Beirão street sentence cut; state of realisations cut to one sentence plus pointer; Grasshopper performance moved to ch. 4; Beirão p. 40 passage left only in ch. 4. Ch. 3 prose about 1,480 words (target 1,400).
32. Applied.
33. Applied.
34. Applied.
35. Applied, with glosses for shapefile, SQL and PostGIS.
36. Applied: paragraph replaced; Note "Moreira et al. (2022)". Deferred: page of the published paper (no PDF in Zotero storage; download not authorised in this run).
37. Applied, worded closer to the source ("estrutura incremental, capaz de absorver novos métodos e teorias"); Note p. 12013, 12017.
38. Applied as proposed.
39. Applied; access levels cited to Gil, Almeida e Duarte (2011, p. 144), checked in the correction, instead of Lima et al.
40. Applied (kept in a Note).
41. Applied (all eight points).
42. Applied (all five points; Campinas sentence removed from ch. 4 per item 44).
43. Applied.
44. Applied: both kept in ch. 4, cut in ch. 3; Campinas only in ch. 3.
45. Applied: glosses for pattern language, shape grammars, space syntax; link with anchor to "O código lido por padrões".
46. Applied.
47. Applied.
48. Applied.
49. Applied: SIGraDi 2022 entry from citation-facts §5; Beirão, Montenegro e Arrobas from §4; Gil pages 143–150 and volume title "Respecting fragile places" confirmed in Zotero (6JJDWT5F, with publisher); Moreira (2018) completed from §6. Alexander (1965) removed with the paragraph that cited it (item 57).
50. Applied. Deferred: page in the Blucher version (PDF not available); owner, as first author, should confirm the Gamma reference in print.
51. Applied: heading renamed, table added after "Como o código foi lido".
52. Applied with all listed cuts; the three SQL construction techniques were cut here, not moved (Carcará ch. 3 is outside this edit scope; deferred to a later pass). Patterns section prose about 1,700 words plus table (target 1,500).
53. Applied: Feathers (2002) added in text and references. Deferred: Meszaros page and verification of both books (not in the sources read).
54. Applied first point. Deferred: page of the conclusion (reflowed PDF; kept as "conclusão do livro").
55. Applied (both).
56. Applied.
57. Applied: paragraph cut.
58. Applied.
59. Applied: classes/objects sentence, host, idioma, viewport, SDK, subclass glossed; "funções de fachada" and "funções auxiliares de entrada"; English pattern name "Template Method" kept with one gloss; "parametrizado" sentence replaced.
60. Deferred: the heading comes from `Publication.astro` / i18n key `cim.essay.publication`, outside the files this pass may edit; the Abordagem chapters also show "Publicação" until the key or a prop is added.
61. Applied: a `<Publication>` reference list at the end of each of the four chapters, built from citation-facts, design-lineage, Batty records and Zotero (line-A works, Schiefelbein). Same heading issue as item 60.
