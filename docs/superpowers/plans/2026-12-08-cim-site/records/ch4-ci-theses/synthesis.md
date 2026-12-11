# Chapter 4 vs. the City Induction theses: synthesis

Date: 2026-12-11. Sources: the four reader notes in this folder (`out-montenegro.md`, `out-beirao.md`, `out-gil.md`, `out-nourian.md`), checked against the thesis text at the points marked in them. Chapter under review: `src/content/docs/pt-br/approach/o-processo.mdx`.

Page numbers are printed pages unless marked PDF.

## 1. What each thesis did with its module

| Module | Duarte et al. (2012) intent | What the thesis built | Gap left open |
| --- | --- | --- | --- |
| Formulation (Montenegro 2015, CityPlan) | Pattern language; a formulation grammar that derives the program from context | OWL ontologies (process, context, land use LBCS, population, landmarks) and a NetLogo facility locator driven by Portuguese DGOTDU norms. Pattern language left as future work (PDF 163–164). No grammar. | Locator never integrated; DB link is a one-table proof of concept; classifications live in OWL, not in the DB (PDF 94, 159, 202) |
| Generation (Beirão 2012, CItyMaker) | Shape and description grammars | 45 Urban Induction Patterns in two prototypes (Civil 3D; Rhino + Grasshopper). Built as a tool usable on its own, without formulation or evaluation (p. 31, 242). Density indicators (Spacematrix) updated move by move. | "No data has been exported to the City Induction database yet" (p. 239); ontologies of formulation and generation not merged (p. 243) |
| Evaluation (Gil 2016, Urban Modality) | Space syntax and sustainable urban form; criteria tree with weights | Not the module. Thesis moved to regional sustainable mobility. Contributes the tool review and five-level structure (ch. 2 = Gil & Duarte 2013) and contextual evaluation by typology (ch. 7). | No design-evaluation module built in the thesis |
| (none) Nourian 2016, Configraphics | — | Never cites City Induction. Graph-based analysis and synthesis in Grasshopper; real-time Space Syntax; accessibility reports. DB and GIS declared out of scope. | — |

Common finding: every thesis kept the three-question frame but built its module alone. The cycle and the shared database stayed conceptual. Feedback between modules was never implemented in any of the three.

## 2. Where chapter 4 improves on Duarte et al. (2012)

1. **Question fixed, theory open.** The chapter states it as a principle. The history backs it: the authors themselves swapped theories once they built the tools. Montenegro replaced the pattern language with ontologies and norms; Beirão moved from a grammar interpreter to parametric Grasshopper; Gil found that no single evaluation tool suffices and advised combining them (ch. 2, PDF 96–98); Nourian built alternatives to Space Syntax. The chapter can say this, which turns its principle from a proposal into a reading of what City Induction did in practice.
2. **The database as the meeting place.** In City Induction the integration protocol was the shared ontology, and the database was the intended bridge (Montenegro PDF 17, 139, 192). Neither was finished. The working precedent is Beirão, Montenegro and Arrobas (2012): Rhino/Grasshopper, QGIS and one PostGIS database, "the central core of the process" (Montenegro annex, PDF 319). Chapter 4 makes the database, not the ontology, the integration point. That is a real step from what City Induction delivered.
3. **Formulation delivers the evaluation's yardstick.** In City Induction formulation produced a program (context classification, facility recommendations); criteria, weights and benchmarks sat on the evaluation side (Montenegro & Duarte 2008 quality tree, PDF 422; Gil & Duarte 2013 five levels). Chapter 4 moves the criteria, indicators and reference values into formulation, so evaluation measures against what formulation asked. This closes the loop the theses left open. The chapter should say it is a move, not a description of City Induction (see 3.3).
4. **Wider range of problems and proposals.** City Induction worked on greenfield site plans of 4–12 ha (Montenegro PDF 421) and on physical plans. The chapter extends formulation to habitability, risk, heritage and comfort, and generation to rules, designs and decisions. No thesis supports or contradicts these examples; they are the chapter's own contribution.

## 3. Corrections

1. **Beirão (2012, p. 39) is Lawson.** The negotiation among analysis, synthesis and evaluation is Beirão reporting Lawson (2006). Also on p. 75. Suggested note: "Lawson (2006 apud Beirão, 2012, p. 39, 75)." The chapter's "a mesma ideia aparece" is fine, since Beirão himself maps the two trios (p. 116).
2. **Pattern language in formulation.** Correct as Duarte et al.'s intent; not what was built. Suggested addition after the theories paragraph: "Na implementação de Montenegro (2015), a formulação se apoiou em ontologias e em normas de equipamentos, e a linguagem de padrões ficou como trabalho futuro." This also serves the next paragraph ("os próprios autores tratam essas teorias como escolhas").
3. **"A estrutura de avaliação do City Induction desce das dimensões...".** The five-level structure (dimension, issue, criterion, indicator, benchmark) is verified in Gil & Duarte (2013) as reproduced in Gil (2016, p. 78). Duarte et al. (2012, p. 96) falls on image-only pages and was not checked. Either verify p. 96 in the PDF or add Gil & Duarte (2013) to the note. Gil & Duarte 2013 is still missing from Zotero.
4. **Cycles are conceptual in City Induction.** No tool implemented feedback across modules. The chapter does not claim otherwise, but "Os três submodelos se repetem em ciclos" reads as a property of the model as run. One clause would do: "no modelo, embora as ferramentas não tenham chegado a implementá-los."

## 4. What to take from the theses

Ordered by how much each adds to the chapter's argument.

1. **Reference values vs. targets (Gil).** Reference values come from comparable existing cases; targets come from policy or a normative vision (Gil 2016, p. 78). A number is judged against areas of the same type, not against an ideal (p. 48). Fits "Formular: do contexto ao problema": formulation also chooses the comparison set. Add: each value carries its source, evidence, norm or comparable cases (p. 225).
2. **Feedforward (Nourian) and ex-ante/ex-post (Gil).** Analysis of the existing city can come before generation and steer it, not only rank proposals after (Nourian 2016, p. 64 and endnote 20). Gil's typologies give the same thing from the evaluation side: potentials measured on existing areas become references for proposals (p. 193, 223). Both say the baseline analysis and the formulation are the same data. Suggested sentence for "Avaliar": "A avaliação também pode vir antes: a análise da cidade existente orienta o que se propõe, e não só ordena o que foi proposto."
3. **Evaluation is judgement, analysis is computation (Nourian).** "Performance analysis is automated by the system; but performance evaluation ... is intentionally left for human designers" (p. 111); no automated closed loop of generation and evaluation (p. 62). Supports Gil & Duarte (2008) independently and the chapter's line on the indeterminate part. Worth one sentence so the database-plus-stages picture is not read as an optimisation loop.
4. **Reference values are negotiated (Beirão).** Benchmarks tie to program goals, which shift on seeing proposals, so their definition "can become caught up in a closed circle" (p. 42). Pairs with Berghauser Pont and Haupt's negotiable performance already in the chapter.
5. **The cycle at every scale, in any order (Beirão).** Each design move carries its own formulation-generation-evaluation (p. 111); a proposal may open the cycle (Lawson's primary generator, p. 39). Extends "no tempo e na escala" downwards.
6. **Stage borders are choices (Montenegro).** Geometry and accessibility were kept out of formulation because they belonged to generation (PDF 122). One sentence fits the "pergunta fixa" section.
7. **Open theory still needs a shared object vocabulary (Beirão).** The formulation's output is the generation's predicate (p. 87), and the ontology fixed which objects existed. For the closing claim ("falem dos mesmos objetos"): the database works only if the stages agree on the objects. Gil's network backbone (one base layer, per-theory attributes, no duplicated objects, p. 221–222) and Nourian's changing representations (graph, map, geometry, p. 65, 95) are two ways to say what that agreement takes.

## 5. Do not cite

- Nourian for City Induction, for the database, or for formulation content.
- Gil (2016) as "the evaluation module". Cite ch. 2 (= Gil & Duarte 2013) or ch. 7 specifically.
- Beirão (2012) for one schema per alternative. Only Gil, Almeida and Duarte (2011) has it.
- Any thesis for the risk, heritage, habitability or comfort examples.

## 6. Open items

- Gil & Duarte (2013), *Proceedings of the ICE: Urban Design and Planning*, not in Zotero.
- Duarte et al. (2012, p. 96) not verified (image-only in the annex copy).
- Beirão (2012, p. 227) calls City Induction "a City Information Model". Conflicts with nothing in chapter 4, but check against the Carcará framing (Carcará is not a CIM implementation) before citing it anywhere.
