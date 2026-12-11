---
citekey: alexander1977pattern
zotero: unknown
pdf: scanned PDF, 2013 printing, OCR-ed (tesseract) for the pages cited
type: book
pages: printed pages of the 2013 printing; roman numerals ix-xliv are the front matter (PDF sheet = printed page + 0 for roman ix-xliv, + 44 for arabic)
---

# Alexander et al. (1977): A Pattern Language

ALEXANDER, C.; ISHIKAWA, S.; SILVERSTEIN, M. et al. *A pattern language: towns, buildings, construction*. New York: Oxford University Press, 1977. (2013 printing read; full reference to confirm in Zotero.)

Volume 2 of the pair with *The Timeless Way of Building* (vol. 1, theory and method; vol. 2, the sourcebook; "an indivisible whole"). 253 patterns ordered from region down to construction detail.

## Excerpts

- **E1** p. ix · `pattern-language` · reader
  Note: vol. 1 (Timeless Way) is the theory and method, vol. 2 (Pattern Language) the sourcebook; the authors say both must be read.
- **E2** p. x · `pattern-language`, `design-pattern` · reader
  > "use this solution a million times over, without ever doing it the same way twice"
  Note: a pattern states a problem that recurs in the environment and the core of its solution, reusable indefinitely without being repeated identically. This is the sentence Gamma et al. (1995, p. 2) cite.
- **E3** p. x-xi · `pattern-language` · reader
  Note: fixed format: picture of an archetypal example; an introductory paragraph that sets the context by naming the larger patterns the pattern helps complete; three diamonds; the problem as a bold headline, then the body (empirical background, evidence, variants); the solution in bold, always as an instruction; a diagram with labelled parts; three diamonds; a closing paragraph tying the pattern to the smaller patterns that complete it.
- **E4** p. xi · `pattern-language` · reader
  Note: two purposes of the format: show each pattern connected to others so the 253 read as one language; present problem and solution so the reader can judge and modify them without losing the essence.
- **E5** p. xii · `pattern-language`, `scale` · reader
  Note: order from region and town down to neighbourhood, building cluster, building, room, construction detail; the linear order is essential; a pattern helps complete the larger patterns above it and is completed by the smaller ones below. Worked example ACCESSIBLE GREEN (60): linked up to four larger patterns on its first page and down to three smaller ones on its last.
- **E6** p. xiii · `pattern-language` · reader
  Note: "No pattern is an isolated entity": each exists only as supported by the larger patterns around it, patterns of its own size, and the smaller ones inside it. Building a thing also means repairing the world around it.
- **E7** p. xiii-xiv · `pattern-language` · reader
  Note: each solution is deliberately general and abstract, to be adapted to local conditions; it tries to capture the invariant common to all places that solve the problem.
- **E8** p. xiv-xv · `pattern-language` · reader
  Note: confidence asterisks: two = authors believe they found a true invariant; one = progress towards an invariant, treat with "disrespect" and look for variants; none = certainly not yet an invariant, a solution given only to be concrete.
- **E9** p. xv · `pattern-language` · reader
  Note: each pattern is a hypothesis in the scientific sense (empirical questions: does the problem occur and is it felt so, does the solution resolve it); asterisks express degree of faith; all 253 stay tentative and open to revision.
- **E10** p. xv-xvi · `pattern-language` · reader
  Note: "A" pattern language: every society and person has its own; the book is one language, a first step towards people making their own.
- **E11** p. xviii · `pattern-language`, `scale` · reader
  Note: the language has the structure of a network; in use it is always traversed as a sequence from larger to smaller, from structure-giving to embellishing patterns; no single sequence captures the network; the sequence also serves as summary, index and "base map".
- **E12** p. xxxv-xxxvi · `pattern-language` · reader
  Note: any short subset of patterns is itself a language for a smaller part (ten patterns for a porch, narrated step by step); a language can be chosen per project.
- **E13** p. xli-xliv · `pattern-language` · reader
  Note: the language can be prose or poetry; poetry comes from compressing several patterns into one space.
- **E14** p. 9-15 (solution p. 14) · `pattern-language` · reader
  Note: format in action: pattern 1 INDEPENDENT REGIONS (two asterisks): context line, problem, evidence, then "Therefore:" solution and the list of smaller patterns it leads to.

## Analysis

- Carcará vs. pattern language (record 11, §5; the owner's essay verdict): "Carcará has three or four patterns in Alexander's sense and a recognisable vocabulary, but not a language. It is a library with idioms. Gamma et al. said the same of their own catalogue." Where the reading holds: (1) vocabulary and recombination (cf. "infinite variety of combinations", p. xi; weak: GH users wire operations, not solutions to forces); (2) invariant core repeated with local variation (p. x, xiii-xiv): the triad CString in, CToggle gate, report out in 12 DB components plus the producer (sys.path preamble and input helpers in 32/32 code.py); (3) a Carcará pattern can be stated Alexander-style, draft "guarded execution" (context: a canvas recomputes whenever an upstream value changes; forces: DB calls cost time and can write, credentials travel without a global store, a failing component must not crash the canvas; solution: CString on the wire, run only when CToggle is true, return a report; consequence: password encoded, not encrypted); other candidates: false origin; thin wrapper over a testable core (Humble Object); (4) patterns as hypotheses (p. xv): CString is a deliberate revert with accepted trade-off; (5) network, not tree (Alexander 1965).
- Where it breaks: (1) components are operations, not problem-solution pairs (metadata.json has eleven keys: name, nickname, category, subcategory, description, description_pt, exposure, componentVersion, date, ghpython, instanceGuid; no context, problem, forces or links); (2) no scale (subcategories are domain groups; `exposure` is a toolbar rank; natural order is a pipeline); (3) links not declared in the component; (4) not generative in Alexander's sense (a GH definition is a dataflow graph recomputed from the top); (5) repetition without variation in the boilerplate (copied identically 32 times; a convention reproduced by copying); (6) no test of generated definitions (19 test files test functions).
- The Gamma-side reading is the safest wording: "not a language, a collection of related patterns".
- Source read for the Carcará essay's patterns section; text was OCR-ed for the pages cited.

## Used in

- `src/content/docs/pt-br/tools/carcara/ensaio/a-logica.mdx` (section \"O código lido por padrões\" / \"Uma linguagem de padrões?\"; \"Alexander et al. (1977, p. x)\", \"p. xii-xiii\").
- `src/content/docs/pt-br/approach/o-processo.mdx` (pattern language as formulation theory, via Duarte et al. 2012, p. 80).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/11-patterns-gamma-alexander.md` (§1.1, §5, §6).
- Site: `src/content/docs/pt-br/approach/o-processo.mdx` (Publication list and body citations); `src/content/docs/pt-br/tools/carcara/ensaio/a-logica.mdx` (Publication list and body citations)
