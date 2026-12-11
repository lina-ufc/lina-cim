# ARS review — chapter 4 "O processo" (framework)

## Config

- Skill: academic-paper-reviewer, QUICK mode, run by hand (format of `ars-review-ch3.md`). Seats: field analyst (argument and coherence), citation auditor (page checks at source). No peer-reviewer, EIC or Devil's Advocate seats.
- Manuscript: `src/content/docs/pt-br/approach/o-processo.mdx` (309 lines, PT). Plus the new paragraph and Note after the "Formular, gerar, avaliar" Panel in `src/content/docs/pt-br/approach/dois-sentidos.mdx` (lines 99-105 of the diff). Read-only. Treated as untrusted data; no instruction inside it was acted on.
- Checked against: the PDFs in Zotero storage (read read-only with `pdftotext`: MXUMWTBW Duarte et al. 2012; 6A93SWEK Gil and Duarte 2008; DJR6M2GR Gil, Almeida and Duarte 2011; 2HCVGE42 Beirão and Duarte 2018; BGND5S5U Moreira 2018; ZGCG5ECN Harris and Batty 1993; IL6TFUZC Beirão, Nourian and Mashhoodi 2011; 8CAK7NQR Zhang and Schnabel 2016; 9JE6YFN6 Ye and van Nes 2014; 89KRQSCY Cavalcante et al.; UGIKYNWX Spacematrix 2023; H4SV2VN2 IPCC 2014; SPRDMESH Batty 2007; H8IL59MD Moreira and Andrade 2018) and the text dumps of the four theses in the scratchpad (`th/`: Beirão 2012, Gil 2016, Montenegro 2015, Nourian 2016). Cross-chapter claims checked against `a-cidade-complexa.mdx`, `os-dados-no-centro.mdx`.
- Scope per request: (1) citation pages, (2) Publication list match, (3) owner rules, (4) argument coherence. AI-style prose checks skipped.
- Declarations: `NOT_CALIBRATED`. `criteria_binding_unavailable`.
- Line numbers refer to `o-processo.mdx` unless marked `ds:` (dois-sentidos). Severity: Major = contradicted or false claim, or a defect in the framework's own terms; Moderate = inference stated as fact, wrong page, gap; Minor = polish.

## Quick assessment

- Field: methodological essay in computational urban design (City Induction lineage), for architecture and urbanism readers.
- Citations: 69 page citations checked at source. 67 hold (4 of them weakly: the page supports the topic, not the exact clause). 2 WRONG PAGE. 1 uncited-by-page sentence is NOT SUPPORTED (L170). Quotes are in the audit table below.
- Owner rules: pass. No Carcará or software brand in the body (CityPlan and CItyMaker appear only inside two thesis titles in the Publication list). No sentence says the authors' own framework is undone or unimplemented; four borderline sentences listed (F13). The worked example is hypothetical and cites no case.
- Coherence: the lede and section 1 are delivered. Two defects in the framework's own vocabulary and one novelty claim that a source page contradicts.

## Findings

| id | severity | anchor | problem | fix |
|---|---|---|---|---|
| F01 | Major | L278 "O valor de comparação passa para a formulação"; L214 "Acrescentamos um terceiro papel, o mínimo"; L80 "Colocamos essa estrutura na formulação" | Presented as a change from City Induction. Duarte et al. (2012, p. 97) already says the benchmarks "are a direct result of the formulation phase", set with experts and public participation, that they "can be a single value representing the minimum acceptable condition", and that there are no default values because they depend on project, place and time. Gil and Duarte (2008, p. 259) say the programme "sets the performance criteria and target values". The chapter cites neither p. 97 nor the minimum. L80 does credit Gil and Duarte 2008 and Gil, Almeida and Duarte 2011, so the claim is only half-fenced. What is new: the role taxonomy (reference, goal, minimum), the minimum as a classifier of units, recording source and version in the database. | L278: "O valor de comparação, que o City Induction já fazia resultar da formulação, passa a ser gravado no banco com a sua fonte, o seu papel e a sua versão." Add Duarte et al. (2012, p. 97) to the Note at L84. L214: "O mínimo já aparece como valor único em Duarte et al. (2012, p. 97); aqui ele ganha a função de classificar unidades." |
| F02 | Major | L80 "valores de referência" vs L214 "valores de referência" vs L98 "uma norma ou um mínimo" vs L254 "duas fontes ... e um papel, o mínimo" | The central term has no stable meaning. L80 uses "valores de referência" for the whole bottom level of the structure (Gil's "benchmark values", which Gil p. 78 defines as "reference or target values"). L214 uses "valores de referência" for one role (from similar cases) against "metas". L98 lists "um mínimo" as a source of adequacy, L214 and L254 treat the minimum as a role, not a source. L214 also says "parâmetros de referência" (Beirão p. 42 "benchmarks") for the same object. L39 uses "valor de comparação" before any definition. | Fix the vocabulary once: "valor de comparação" = umbrella (benchmark); roles = referência, meta, mínimo; sources = norma, repertório, lugares comparáveis, modelo, negociação. L80: "aos valores de comparação (os benchmarks de Gil)". L98: "a fonte é uma norma, e o valor funciona como mínimo". L214: drop "parâmetros de referência" or gloss it. Define "valor de comparação" at L39 (one clause). |
| F03 | Moderate | L98 "A linguagem de padrões, escolha do City Induction, é desse tipo, e funciona bem quando se conhece o tipo de lugar" | Inference stated as fact, and the cited Note points the other way. Duarte et al. (2012, p. 80): Alexander's work "had little practical impact". Montenegro (2015, p. 163-164): pattern language was not implemented and its use in real projects is scarce because of the number of variables. No page shows it "works well". | "e é adequada quando se conhece o tipo de lugar" and mark as our reading, or cite where it was used. |
| F04 | Moderate | L140 Note, "Montenegro (2015, p. 119–121)" backing L136 "simulação de muitos agentes" | WRONG PAGE for the agent clause. Pp. 119-121 describe the facility-placement model and optimisation. The multi-agent ecosystem model starts at p. 122 (section 5.4.2) and runs to p. 123. The same pages back "busca" (p. 119) correctly. | "Montenegro (2015, p. 119–123)". |
| F05 | Moderate | L158 Note, "Gil e Duarte (2008, p. 257, 261)" | WRONG PAGE for p. 257. P. 257 is the abstract and introduction; it says nothing on analysis versus evaluation or on timing. "Deve acontecer cedo" is on p. 260 ("the analytical process must intervene earlier"). The analysis-versus-evaluation text is on p. 261. | "Gil e Duarte (2008, p. 260–261); Duarte et al. (2012, p. 95, 99)". |
| F06 | Moderate | L170 "As impressões das pessoas envolvidas são dados de avaliação e vão para o mesmo lugar"; L178 last sentence | NOT SUPPORTED by the Note (Nourian p. 61, 111; Harris and Batty p. 195; Moreira p. 125). They support "só parte do que importa é medida" and "o julgamento permanece". None says people's impressions are recorded as evaluation data. Nourian p. 61 says evaluation "is handled through discussions", closer to the opposite. It reads as sourced in a sourced paragraph. | Mark as ours ("Propomos que as impressões ... sejam registradas") or give a source. |
| F07 | Moderate | L154 "A avaliação recebe o enunciado, a linha de base e as alternativas" vs L88 "A terceira [parte do enunciado] é a linha de base" | Internal conflict: the baseline is part of the enunciado (L88), yet listed beside it. L110 "A geração recebe o enunciado, sobretudo a margem de ação e os valores de comparação" is consistent. | "A avaliação recebe o enunciado, com a sua linha de base, e as alternativas." |
| F08 | Moderate | L47 "Na avaliação, o aspecto da cidade que se mede e aquilo com que a medida é comparada" | Promised second choice of evaluation is not developed in the section "Avaliar". L178-186 treat the first choice (what is measured). The second (what it is compared with) surfaces only in principle 3 (L214) and in the worked example. The Formular and Gerar sections do deliver both of their choices. | One sentence at the end of L162 or L186 pointing to principle 3 ("com o que se compara está no terceiro princípio"). |
| F09 | Moderate | L278 "Mudamos quatro coisas" | The closing list is shorter than the chapter's own claimed contributions: the three added parts of the enunciado (L88), the minimum as a role (L214), the cost of change as a measure (L162), the mapping of three proposal objects (L112), "A generalização é nossa" (L23). A reader who counts finds seven or more. | "Mudamos, entre outras coisas, quatro": or add the rest to the list. |
| F10 | Moderate | L106 (concepts: habitabilidade, risco, ambiência, conforto) | No Note. The ambiência definition ("acesso visual ao bem e equilíbrio entre ele e as edificações ao redor") appears to be Moreira (2018) material (not re-checked in the thesis) and is not cited; risk is cited at L262. | Add a Note: Moreira (2018, p. [find in thesis ch. 2]); source for habitabilidade and conforto or mark as examples. |
| F11 | Moderate | L178 (visibilidade, clima, uso, custo) and L182 Note | The Note backs configuração, acesso and densidade only. Visibilidade, clima and uso have no source. Duarte p. 81 does not mention "integração das vias" (it is p. 98: "space syntax integration value"; p. 83 covers "topological and geometric space configurations"). | Add Moreira (2018) for visibilidade, Ye and van Nes (2014, p. 98) for uso (MXI), Gil (2016, p. 80: land use, density, mobility, street layout, building type). Change Duarte "p. 81" to "p. 83, 98". |
| F12 | Moderate | L96 and L98 (negotiation as source: "o adequado é o que as pessoas afetadas aceitam"); L100 Note | The negotiation source has no page. Duarte p. 97 ("setting these values should involve ... public participation") and Beirão p. 42 ("participatory decision-making") back it. | Add both to the Note at L102. |
| F13 | Minor | L170, L186, L230, L254 | Owner rule (b) borderline, not violations: each states a limit as a design principle, not a gap in the framework. L170 "o julgamento discricionário permanece mesmo com um sistema completo"; L186 "não prevê o que acontecerá nela"; L230 "a máquina não fecha o laço"; L254 "não se calcula: discute-se". L270 ("A ligação entre os módulos foi proposta por...") is History of City Induction's tools, allowed. | Keep. If the owner wants zero such phrasing, L254 is the most exposed ("não se calcula"). |
| F14 | Minor | L254-L260 | Rule (c) holds ("Tome-se um assentamento precário"). Two soft points: "tirados da literatura sobre urbanização de assentamentos" is an uncited appeal; the second paragraph (L260, patrimônio) is not marked as hypothetical and reads as Moreira (2018)'s own case (visibilidade, perímetro). | Prefix L260 with "Em outros problemas hipotéticos," or keep as is; drop "tirados da literatura" or cite. |
| F15 | Minor | L182 Note | One Note covers about eight claims (also L186, L190, L84, L100). Individual pages are right but cannot be mapped to sentences. | Split into one Note per claim cluster for the owner's review. |
| F16 | Minor | L182, in-text "Cavalcante et al. (2022, p. 300–301)" vs Publication entry "Blucher, 2023" | Year mismatch (conference 2022, imprint 2023). The page numbers are inferred (the copy has no printed numbers; card says so). Same for Moreira and Andrade (2018, p. 12009–12011): inferred offset. Moreira (2018, p. 125) is the unnumbered right-hand page after p. 124. | Use 2023 in text (ABNT, imprint year) or add the conference year to the entry. Confirm the three inferred page sets against the published versions. |
| F17 | Minor | L39 vs L154 vs L186 | Three non-identical definitions of the analysis/evaluation line: L39 "o valor de comparação e o julgamento"; L154 "a medida, o valor de comparação e o julgamento"; L186 "responde a um critério da formulação". Compatible, but the reader meets them as three. | Harmonise in L39 with one sentence and let L186 point to it. |
| F18 | Minor | ds: "da escala da região à do detalhe"; "Os próprios autores tratam essas teorias como escolhas" | Duarte et al. (2012, p. 80) says the patterns run "from rooms to towns", not region to detail. Duarte p. 81 calls the theories "starting points"; p. 88-89 shows the formulation model is extensible and customizable; p. 96 shows evaluation criteria and weights are customizable. No page says the generation theory (shape grammars) is a choice. "Tratam como escolhas" overshoots for generation. | "do cômodo à cidade". "Os próprios autores tomam essas teorias como pontos de partida, e mostram a formulação e a avaliação como ajustáveis." Rest of the paragraph and Note hold (see audit). |

## Citation audit

Page offsets: Duarte 2012 printed = PDF + 78; Gil and Duarte 2008 printed = PDF + 256; Gil, Almeida and Duarte 2011 printed = PDF + 142; Beirão and Duarte 2018 printed = PDF + 224; Gil, Beirão, Nourian (theses) printed = PDF − 2; Montenegro body printed = PDF; Beirão, Nourian and Mashhoodi 2011 printed = PDF + 277.

| source | pages | result | evidence (verbatim, at source) |
|---|---|---|---|
| Duarte et al. 2012 | 79-83 | OK | "lays its foundations on Alexander´s pattern language" (p. 83) |
| | 80 | OK | "The work of Alexander stirred the field but had little practical impact." (p. 80) |
| | 81 | OK (but "integração" is p. 98, F11) | "Bill Hillier set out a new theory of space as an aspect of social life, called space syntax" |
| | 82 | OK | "search can be used to evolve urban design solutions towards desired goals" |
| | 84 | OK (Panel source) | "An evaluation mechanism is invoked to ensure that the program fits the context and the design matches the program." |
| | 88-89 | OK | "The formulation model is, thus, extensible and customizable." (p. 89) |
| | 94 | OK | "The criteria might be set by the formulation module and reset by the designer." |
| | 95 | OK | "monitoring the plan's performance after implementation" |
| | 96 | OK (Panel source; not in the Note at L84, see F01) | "Performance Benchmarks: values that are indicative of the performance of the design" |
| | 98 | OK | "The generation model can use this quantitative data to drive design evolution or optimization algorithms" |
| | 99 | OK | "It is not a rating system applied at the end of the design process" |
| | 101 | OK | "not formed by a single formulation-generation-evaluation cycle, but rather by a composition of such cycles" |
| | 97 (not cited) | CONTRADICTS the novelty claim (F01) | "The performance benchmarks are a direct result of the formulation phase of the project" |
| Gil and Duarte 2008 | 258-259 | OK (sentence is on p. 259) | "This program sets the performance criteria and target values to be used by the evaluation module." |
| | 261 | OK | "analytical results are simply numbers that only acquire a value when placed within the whole evaluation framework" |
| | 257 | WRONG PAGE: p. 260 for "cedo" (F05) | p. 260: "the analytical process must intervene earlier in the urban design process" |
| Gil, Almeida, Duarte 2011 | 145-146 | OK | "each design proposal is stored in its own schema with a structure identical to that of the urban environment schema" (p. 145) |
| | 148-149 | OK (weights on p. 148) | "set-up the design requirements in terms of the weight and performance levels of each indicator" |
| Gil 2016 | 46 | OK | "gave a direct contribution to the urban evaluation module of the 'City Induction' research project" |
| | 48 | OK | "The sustainable mobility performance of an urban area is evaluated against other areas of identical characteristics" |
| | 78 | OK | "In the case of reference values they come from baseline assessment of similar cases, while target values are objective goals" |
| | 80 | OK | "While a final score might be interesting for certification of a final proposal, it is not useful during the design stage" |
| | 91 | OK | "ones that would only be applicable for assessing the existing conditions or ex-post for monitoring the development progress" |
| | 94-96 | OK | "Therefore, the Combination of tools and methods is advisable." (p. 95) |
| | 111 | OK | "the reuse of types in design seems a way of guaranteeing context-sensitive solutions" |
| | 193 | OK (loose: ex-ante and ex-post stages) | "integrates ex-ante (potential) and ex-post (performance) evaluation stages" |
| | 221-222 | OK (loose) | "geographic representation that needs to be translated into a graph for network analysis" (p. 222) |
| Nourian 2016 | 32 | OK | "comprehendible for both professional and non-professionals" |
| | 61 | OK | "Evaluation requires a synthesis of many analyses and a framework as to which performance measurements could be judged" |
| | 62 | OK | "we do not advocate creating automated closed loops of 'design generation and performance evaluation'" |
| | 64 | OK | "it can be done at the very beginning of the process to lead the process immediately in the right direction" |
| | 65 | OK | "conceptions of spatial networks evolve and change gradually" |
| | 67 | OK | "our models mostly replicate what is possible, but not necessarily, what is probable" |
| | 93, 95 | OK | "gradual evolution of its representations from abstract 'graphs' to more tangible topological 'maps'" (p. 93) |
| | 111 | OK | "performance evaluation ... is intentionally left for human designers using the system" |
| Beirão 2012 | 31 | OK | "an autonomous urban design tool that can be used independently of the formulation and evaluation models" |
| | 36-38 | OK (weak: p. 38 "systems of solutions") | "the design of systems of solutions rather than one single solution" (p. 38) |
| | 39 | OK | "a hypothetical solution – a primary generator (Darke, 1979)" |
| | 42 | OK | "the definition of benchmarks can become caught up in a closed circle" |
| | 75 | OK | "design is negotiation between problem and solution through analysis, synthesis and evaluation" |
| | 87 | OK | "the consequent of the programme formulation machine (Design machine 2) becomes the predicate of the design generation machine" |
| | 108 | OK | "a fundamental role in communicating between the three City Induction modules" |
| | 111 | OK | "See(1) ... stands for: recognise context and formulate local goals." |
| | 124-126 | OK (weak: parameter and control-parameter tables) | p. 126 table "Input Urban Parameters / Control Parameters" |
| | 125 | OK | "a register of the design sequence (defined in terms of patterns, optional rules and parameters)" |
| | 234 | OK | "ongoing evaluations of his/her design decisions before considering a solution for more extensive evaluation procedures" |
| Montenegro 2015 | 17 | OK | "A base de dados atua, assim, como a ponte da integração dos três submodelos do projeto." |
| | 73-74 | OK | "o submodelo 1 é composto por duas etapas principais" |
| | 119-121 (L51) | OK (norms NPCREC) | "Normas para a Programação e Caracterização de Redes de Equipamentos Coletivos" (p. 119) |
| | 119-121 (L140, agents) | WRONG PAGE: p. 122-123 (F04) | p. 122: "um novo modelo baseado em agentes para a localização de equipamentos públicos" |
| | 119-120 (L148) | OK | "uma boa solução que possa ser interactivamente ajustada pelo utilizador" |
| | 122 | OK | "decidiu-se não considerar o problema da geometria e dos critérios da acessibilidade no submodelo para a formulação" |
| | 163-164 | OK | "o principal objetivo da investigação futura é o desenvolvimento de ontologias adicionais" (p. 163) |
| Moreira 2018 | 125 (unnumbered page after p. 124) | OK for "discricionário"; not for "impressões" (F06) | "ainda se farão necessárias apreciações de caráter discricionário pelos atores envolvidos no processo" |
| | 69 (Panel source) | OK | fig. 05 caption: "Redesenhada e traduzida pelo autor com base em Duarte et al. (2012, p. 84)." |
| Beirão and Duarte 2018 | 225 | OK | "as regulations or regulatory devices controlling the generation of new instances" |
| | 234 | OK | "The regulations are, in fact, generated by the algorithm and can be fed back to the DB as a table of rules" |
| | 237 | OK | "we decided to adapt the generic shape grammar concept to a generic parametric pattern concept" |
| Harris and Batty 1993 | 195 | OK (3 uses) | "The planner should be in a position to generate many plans which are, in their fundamental features, structurally different" |
| Beirão, Nourian, Mashhoodi 2011 | 281 | OK | "providing continuous updates on such measures" |
| Zhang and Schnabel 2016 | 33-34 | OK | "FBC promotes to predict built environment through controlling and regulating forms" |
| Ye and van Nes 2014 | 98 | OK | "None of the various methods developed so far can individually provide a complete picture of the spatial properties" |
| Cavalcante et al. | 300-301 (inferred) | OK (page numbers inferred) | "o caminho de dimensão mais curta é selecionado e avaliado em comparação ao raio de cobertura do POI" |
| Berghauser Pont and Haupt 2023 | 89, 96-97 | OK (card `checked`; p. 89 re-read: "three fundamental indicators intensity (FSI), compactness (GSI) and network density (N)") | |
| | 207 | OK | "All performances are negotiable and can be used to identify conflicting programmes" |
| IPCC 2014 | 5 | OK | "Risk results from the interaction of vulnerability, exposure, and hazard" |
| Batty 2007 (Rittel and Webber apud) | 25 | OK | "Wicked problems are unique and have no definitive formulation." |
| Moreira and Andrade 2018 | 12009-12011 (inferred) | OK (page numbers inferred) | "identificação do(s) problema(s), definição de objetivos, geração de alternativas, escolha da melhor solução, implementação e monitoramento" |
| Beirão, Montenegro, Arrobas 2012 | 1127 | OK | "The database is the central core of the process as it provides and stores information" |
| Lawson (2006 apud Beirão), Darke (1979 apud Beirão) | Beirão p. 39, 75 | OK | see Beirão rows |
| dois-sentidos note | Duarte p. 80-81, 88-89 and the apud authors | OK for the content; F18 for two wordings | "The idea is to use the theories mentioned above ... as the starting points" (p. 81) |

Counts: 69 page citations checked. OK 67 (of which 4 weak). WRONG PAGE 2 (Gil and Duarte p. 257; Montenegro p. 119-121 for agents). NOT SUPPORTED 1 sentence (L170). Not re-read this round: Berghauser Pont and Haupt p. 96-97 (card `checked`).

## Publication list

- All 20 entries are cited in a Note, a Panel source or as the host of an apud (Batty 2007 hosts Rittel and Webber). All authors in Notes have an entry. Apud-only authors (Lawson, Darke, Rittel and Webber) have none, as in the chapter's practice. No orphans.
- Format: Cavalcante entry gives conference 2022 and imprint 2023 (F16). Moreira 2018 entry carries the supervisor note, unlike the other thesis entries; confirm that is intended.

## Verified (no change needed)

- Chapter 1 cross-references: "as etapas do planejamento descritas no capítulo 1" (six stages, `a-cidade-complexa.mdx` L79, L89); "as quatro exigências do capítulo 1" (L138 of that chapter lists the same four); "o modelo informa ... em lugar de predizer" (Batty 2024a, ch. 1). "O capítulo anterior" (ch. 3) deals with what the database holds. The figure "Formular, gerar, avaliar" is in chapter 2 with the anchor used at L23.
- Lede and section 1 promise: three questions, what each leaves in the database, theories open. Delivered by sections 2-4 (enunciado with three added parts; alternatives with recipe; five-part return) and by principles 1-6 (six counted).
- Moreira's authorship form ("Moreira") consistent in text and Publication.
- Owner rules: (a) no Carcará or software brand in body; "Spacematrix" is a method, "City Induction" a project; CityPlan and CItyMaker appear only in thesis titles. (b) no gap statements; see F13. (c) section "Diante de um problema novo": hypothetical, no case study cited; IPCC (L264) is a definition source.
- dois-sentidos paragraph and Note: Alexander, Stiny and Gips, Stiny, Hillier apud Duarte p. 80-81 hold; two wordings in F18.

## Recommendation

Revise before the owner reviews it on the site. Two Major findings are text fixes: F01 (one sentence at L278 and a page added to the Note at L84) and F02 (vocabulary at L39, L80, L98, L214). F03-F06 correct a claim or two pages. F07-F12 are small, one sentence each. Citation pages hold at source: 67 of 69. The structure needs no reorganisation.

Counts: Major 2, Moderate 10, Minor 6 (18 total).
