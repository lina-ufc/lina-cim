---
citekey: gamma1995design
zotero: unknown
pdf: reflowed PDF edition; its pagination does not match the book
type: book
pages: catalogue pattern start pages are the printed page, confirmed by the book's own cross-references (e.g. "Facade (185)"). Chapter 1 pages are PDF page minus 11 to 13 (calibrated on "Section 1.4 (page 8)", "Table 1.1 (page 10)"), marked "~". Conclusion pages (chapter 6 of the file) are marked "~, not verifiable".
---

# Gamma et al. (1995): Design Patterns

GAMMA, E.; HELM, R.; JOHNSON, R.; VLISSIDES, J. *Design patterns: elements of reusable object-oriented software*. Reading, MA: Addison-Wesley, 1995.

Catalogue of 23 object-oriented design patterns, with a stated debt to Alexander. Used for the Carcará essay's section on code read through patterns.

## Excerpts

- **E1** p. 2 (PDF 15) · `design-pattern`, `pattern-language` · reader
  Note: ch. 1.1 "What is a design pattern?" opens the pattern definition by quoting Alexander's "million times over" sentence (citing A Pattern Language p. x); they say it holds for object-oriented patterns once walls and doors are replaced by objects and interfaces: at the core of both is a solution to a problem in a context.
- **E2** ~p. 356-358 (not verifiable; PDF 328-330) · `design-pattern`, `pattern-language` · reader
  Note: conclusion: Alexander "first studied patterns in buildings and communities"; his work "inspired" them. Similarities: both observe existing systems; both use templates (different), natural language and examples. Four stated differences: (1) architecture has a long tradition of classic examples, software does not; (2) Alexander orders his patterns, they do not; (3) Alexander stresses problems, they describe solutions in more detail; (4) Alexander claims patterns generate complete buildings, they do not claim to generate programs.
- **E3** ~p. 356-358 · `design-pattern`, `pattern-language` · reader
  Note: from Alexander's point of view the book's patterns do not form a pattern language; they call the catalogue a collection of related patterns and say a complete pattern language for software is unlikely. They credit Alexander for focusing them on "forces" and trade-offs.
- **E4** conclusion (PDF 327, 330) · `design-pattern` · reader
  Note: Kent Beck was one of the first to bring Alexander's work to software (PDF 330). Pattern name history: "Wrapper" became Decorator, "Glue" became Facade (PDF 327).
- **E5** p. 2-3 (PDF 15-16) · `design-pattern` · reader
  Note: four essential elements: pattern name (a handle that raises vocabulary and abstraction), problem (when to apply, context, conditions), solution (elements, relationships, responsibilities, collaborations; abstract, a template), consequences (results and trade-offs: space and time, flexibility, extensibility, portability).
- **E6** p. 3 · `design-pattern` · reader
  Note: level: patterns are neither low-level data structures (linked lists) nor whole-application designs; they are "descriptions of communicating objects and classes" customised for a general problem in a context. They assume Smalltalk and C++ features; in other languages some patterns become built-in (CLOS multi-methods lessen Visitor).
- **E7** ~pp. 6-8 (PDF 18-19); p. 8; p. 10-11 · `design-pattern` · reader
  Note: template for each pattern (section 1.3): name and classification, Intent, Also Known As, Motivation, Applicability, Structure, Participants, Collaborations, Consequences, Implementation, Sample Code, Known Uses, Related Patterns. Catalogue (1.4, p. 8); organisation (1.5, Table 1.1, p. 10): purpose axis (creational, structural, behavioral) by scope axis (class vs. object); class patterns relate classes through inheritance, fixed at compile time; object patterns relate objects, changeable at run time; most patterns have object scope.
- **E8** ~pp. 18, 20 (PDF 29, 31) · `design-pattern`, `idiom` · reader
  > "Program to an interface, not an implementation."
  Note: declare variables by abstract interface, not concrete class; creational patterns exist to place the unavoidable concrete instantiation.
- **E9** ~p. 18-20 · `design-pattern` · reader
  > "Favor object composition over class inheritance."
  Note: reuse by assembling existing components; inheritance overused; delegation makes composition as powerful.
- **E10** p. 185 (~187-188, PDF 177-178) · `design-pattern` · reader
  Note: Facade (structural, object): a single higher-level interface to a set of interfaces in a subsystem, making it easier to use; applicability: a simple default view of a complex subsystem, decouple clients from implementation classes, layer subsystems with one entry point each; consequences: shields clients from components, weak coupling, does not prevent clients from using subsystem classes directly.
- **E11** p. 139 · `design-pattern` · reader
  Note: Adapter (alias Wrapper; structural, class and object): convert the interface of a class into the interface clients expect; reuse an existing class whose interface does not match; two forms: class adapter (inheritance) and object adapter (composition).
- **E12** p. 175 · `design-pattern` · reader
  Note: Decorator (alias Wrapper): attach responsibilities to an object dynamically, keeping its interface; flexible alternative to subclassing; responsibilities can be withdrawn. Say "dinamicamente": the verdict turns on it (review item 55).
- **E13** p. 97 · `design-pattern` · reader
  Note: Builder (creational): separate construction of a complex object from its representation so the same process can create different representations; participants: Builder interface, ConcreteBuilder, Director, Product.
- **E14** p. 325 · `design-pattern` · reader
  Note: Template Method (behavioral, class): define the skeleton of an algorithm in an operation, deferring some steps to subclasses; invariant parts implemented once; remove duplication across subclasses ("refactoring to generalize", citing Opdyke and Johnson).
- **E15** p. 315, 233, 273, 293, 107, 127 · `design-pattern` · reader
  Note: Strategy (315): a family of algorithms made interchangeable; Command (233): a request as an object, parameterised, queued, logged, undone; Mediator (273); Observer (293): one-to-many dependency; Factory Method (107); Singleton (127): one instance, global access.

## Analysis

- Gamma et al. credit Alexander for the notion of pattern and for the forces/trade-off focus, and explicitly say their catalogue is not a pattern language (~p. 356-358). The site should say "inspired by the concept of a pattern", and cite the four differences if exact (record 11 §4 item 1). "Gamma et al. open the book with Alexander's definition" must read: open the definition of design pattern with Alexander's (review item 54). The conclusion pages are unverifiable in the reflowed PDF; confirm on a printed copy.
- Pattern has four elements and a 13-part template, intent is one section; the draft never used Applicability or Consequences, which is where fit is judged (item 2).
- Mapping against Carcará code (record 11 §3; verdicts: present, partial, analogy, absent; paths under /Users/eugenio/Developer/carcara/): Facade: present at function level (`db/spatial_query.py:124-175` get_geometries; `db/query.py:107-138`; `db/writer.py:327`), cost hidden: each detect_* opens its own connection (four connections per read). Adapter: analogy (WKT converters `rhino/wkt_conversion.py:7, :129`: copying, not wrapping) and partial (positional input helpers `_unwrap/_in_item/_in_list/_in_tree`, `CRC_RunQuery/code.py:25-43`, copied in all 32 code.py). Decorator: analogy (`utils/correction.py:20-31` translate_expr; four call sites `spatial_query.py:107, 118`, `writer.py:60, 402`; composes text not objects; `_negate` prevents `--` becoming a SQL comment). Builder: analogy (best match: the viz components, one result dict and two representations, `viz/histogram.py:62, 185`; `CRC_Histogram/code.py:150-232`; weaker: SVG exporters + SaveSVG). Template Method: present in the host (`executingcomponent`), absent in Carcará's own code (read skeleton repeated at `spatial_query.py:140-162, 197-220, 255-277`). Strategy: absent (flags `func`, `direction`). Command: analogy only (SQL as data; `sql_log`). Observer/Mediator: absent in Carcará (Grasshopper's dataflow is closer to pipes-and-filters, Buschmann et al. 1996, not in sources read). Factory Method/Singleton: absent (simple factory function `db/connection.py:44-50`; deliberate no-singleton by spec). Humble Object (Meszaros, not Gamma): present for 02 and 03, partial for 01 and 04 (7 of 10 SDK code.py are 235 to 421 lines against 58 to 61 for query components; `CRC_GeometryEntities/code.py:72-102` has a counting loop). "Esqueleto SQL parametrizado": the essay's own label; present as an idiom (9 sites), three construction techniques coexist (`str.format` + quoting helpers; `psycopg2.sql`; f-strings with raw quotes and raw `where` text), so "parameterised" in the driver sense only holds where psycopg2.sql is used. Layered thin-wrapper split: analogy.
- Corrections to the existing site section (record 11 §4): 3 heading lists Humble Object and the SQL skeleton beside four Gamma patterns (rename or group by origin); 4 shapely is used only for WKT to Rhino, Rhino to WKT writes text directly; 5 `geometry/wkt.py` does convert (WKT to shapely and back) and handles multipart; 8 Builder argument better via viz dual output; 9 quantify Humble Object exceptions; 10 avoid "parametrizado" as if it implied injection safety; the raw `where` string at `spatial_query.py:155` is not quoted; 11 CLAUDE.md uses "pattern" loosely ("Grasshopper Component Pattern", "Engine / reuse pattern", "Test pattern"); 13 spec/code drift: the spec shows `filter_wkt: str`, the code has `filter_wkts: List[str]` and `func` (`spatial_query.py:178-188`): cite the code. Review item 56: 12 components query or write, a 13th (`CRC_ConnectionString`) produces CString; 29 of 32 code.py mention `report` (absent in BuildingMeshes, CurveDisplay, OffsetPython).
- Site verdict (review item 51): of the five catalogue patterns, one is present in Carcará's own code (Facade, function scale), three are analogy (Adapter, Decorator, Builder), one belongs to the host (Template Method); Strategy absent. The two strong fits come from outside the catalogue (Humble Object, SQL skeleton). Heading renamed from "Os padrões que o código segue" to "O código lido por padrões".
- ARS review ch1 F11(c): page anchors for the essay's pattern mentions: Adapter p. 139, Builder p. 97, Decorator p. 175, Facade p. 185 (Gamma et al.); Humble Object p. 695 (Meszaros). Alexander is cited as 1977 while Moreira (2018) cites the 2013 printing; decide which to print.

## Used in

- `src/content/docs/pt-br/tools/carcara/ensaio/a-logica.mdx` (section "O código lido por padrões", table of verdicts).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/11-patterns-gamma-alexander.md` (§2, §3, §4); `docs/superpowers/plans/2026-12-08-cim-site/records/06-fable-review.md` (items 51-59).
- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/ars-review-ch1.md` (F11).
- Site: `src/content/docs/pt-br/tools/carcara/ensaio/a-logica.mdx` (Publication list and body citations)
