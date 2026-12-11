# Cycle figure (`o-processo`): what the sources say

Date: 2026-12-10. An advisory read (Fable) of the sources, checked against the figure crops. It decides the
content of the first figure in spec `2026-12-10-diagram-skill-port-design.md` §5.6. Page numbers are
printed pages.

Sources read: Duarte et al. (2012), pp. 80-86 and 91-101, with fig. 1 (p. 84); Moreira (2018), PDF sheets
33-39, with figs. 05 and 06 (p. 69) and fig. 07 (p. 76); Gil and Duarte (2008), pp. 257-258 and 263; Gil,
Almeida and Duarte (2011), by text search only. Beirão, Montenegro and Arrobas (2012) was not opened: its
pages come from `06-claims-design-lineage.md`.

## Duarte et al. (2012)

- The three boxes are systems of a computer platform (fig. 1 caption, p. 84), not purely human phases.
  Pre-design is formulation (p. 86).
- Formulation turns the context and the community into a programme, using a pattern language (pp. 83,
  88). Generation produces alternative designs that match the programme, using shape and description
  grammars (pp. 83, 91). Evaluation analyses, compares and ranks the alternatives with space syntax,
  inside a theory of sustainable urban form (p. 83).
- Evaluation comes early in design, not as a rating at the end (pp. 95, 99). It checks that "the program
  fits the context and the design matches the program" (p. 84).
- Links in fig. 1:
  - GIS/CAD "read context" sends data to formulation and to evaluation.
  - Formulation sends the program to generation.
  - The program and the plan go up to evaluation.
  - Evaluation sends data down to formulation and to generation.
  - Generation sends the plan to GIS/CAD, "update context".
- The process is not a ring. Generation takes feedback from evaluation and from formulation (p. 94). The
  process is not a single formulation-generation-evaluation cycle: it builds over time and across scales
  (p. 101).
- The designer and the stakeholders act throughout (pp. 91, 93-94, 97), but fig. 1 does not draw them.

## Moreira (2018)

- Fig. 05 (p. 69) keeps fig. 1's topology. It merges evaluation's links up and down into two-headed
  arrows, drops the edge labels, and turns the GIS/CAD baseline into a hatched container, with `dados` as
  input and `plano` as output.
- The thesis maps formulation, generation and evaluation to pre-design, design and post-design (p. 65).
  This conflicts with Duarte et al., pp. 95 and 99.
- Fig. 06 (p. 69), after Beirão (2012a, p. 1127), draws one database split into existing information and
  produced information, with SIG, IVP and CAD around it, and a dashed node for measurements and
  calculations.
- Fig. 07 (p. 76) hangs the SIG, the statistics package (SAP) and IVP with CAD off the database, with no
  phases.

## Database and platforms

- Existing and produced data live in one database, in separate parts:
  - Moreira (2018), fig. 06.
  - Gil, Almeida and Duarte (2011), pp. 145-146: an environment schema, a design-process schema and one
    schema per proposal.
  - Duarte et al. (2012), pp. 97-98: designs and indicators are stored in the project database.
- "The plan updates the next round's context" has no source sentence; it is an interpretation. Its
  grounds are p. 84 (read and update on one line), p. 93 (the input database is updated) and p. 101 (the
  process repeats). Produced data is re-read beside existing data, never merged into it.
- No source ties a phase to a tool. Duarte et al. leans soft: generation in rule-based CAD, assessment
  feedback from GIS tools (p. 95).

## Correction for the record

`carcara-essay-sources.md` places fig. 07 on p. 77. It is on p. 76.
