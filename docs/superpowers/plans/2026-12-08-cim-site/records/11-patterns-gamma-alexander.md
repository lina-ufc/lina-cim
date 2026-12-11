# Plan 11 record: patterns (Alexander, Gamma et al.) and the Carcará code

Purpose: material to deepen the section "Os padrões que o código segue" in
`src/content/docs/pt-br/tools/carcara/ensaio/a-logica.mdx`. Read-only research; nothing in the site or in `../carcara` was changed.

Page conventions and limits:

- "p." is the printed page of the book edition. Roman numerals are the front matter of the 2013 printing of *A Pattern Language* (PDF sheet = printed page + 0 for roman ix–xliv, +44 for arabic).
- *A Pattern Language* and *The Timeless Way* are scanned PDFs; text was OCR-ed (tesseract) for the pages cited. *Timeless Way* printed page = PDF sheet minus 16.
- *Notes on the Synthesis of Form*: printed page = PDF sheet minus 9.
- *A City is not a Tree*: the file is the 1966 *Design* (London) reprint, 17 sheets; page numbers below are the sheets of that reprint, not the 1965 *Architectural Forum* pagination.
- *Design Patterns* PDF is a reflowed edition: its own pagination does not match the book. The starting page of every catalogue pattern is the printed page, confirmed by the book's own cross-references (for example "Facade (185)"). Chapter 1 pages are the PDF page minus 11 to 13 (calibrated on the book's own "Section 1.4 (page 8)", "Table 1.1 (page 10)"), marked "≈". Conclusion pages (chapter 6 of the file) are marked "≈, not verifiable".
- Quotes are at most two per source and under 20 words. Everything else is paraphrase.

## 1. Alexander

### 1.1 A Pattern Language (Alexander et al., 1977; 2013 printing)

| Claim | p. |
| --- | --- |
| Vol. 1 (*Timeless Way*) is the theory and method, vol. 2 (*Pattern Language*) the sourcebook. The two are "an indivisible whole". Authors say both must be read. | ix |
| A pattern states a problem that recurs in the environment, then the core of its solution, so the solution can be reused indefinitely without being repeated identically. Quote: "use this solution a million times over, without ever doing it the same way twice". This is the sentence Gamma et al. cite. | x |
| Fixed format: picture of an archetypal example; an introductory paragraph that sets the context by naming the larger patterns the pattern helps complete; three diamonds; the problem as a bold headline, then the body (empirical background, evidence, variants); the solution in bold, always as an instruction; a diagram with labelled parts; three diamonds; a closing paragraph tying the pattern to the smaller patterns that complete it. | x–xi |
| Two purposes of the format: show each pattern connected to others so the 253 read as one language; present problem and solution so the reader can judge and modify them without losing the essence. | xi |
| Order: from region and town down to neighbourhood, building cluster, building, room, construction detail. The linear order is essential. A pattern helps complete the larger patterns above it and is completed by the smaller ones below it. Worked example: ACCESSIBLE GREEN (60) is linked up to four larger patterns on its first page and down to three smaller ones on its last. | xii |
| "No pattern is an isolated entity": each exists only as supported by the larger patterns around it, patterns of its own size, and the smaller ones inside it. Building a thing also means repairing the world around it. | xiii |
| Each solution is deliberately general and abstract, to be adapted to local conditions; it tries to capture the invariant common to all places that solve the problem. | xiii–xiv |
| Confidence asterisks: two asterisks = authors believe they found a true invariant (no proper solution avoids it); one asterisk = progress towards an invariant, treat with "disrespect" and look for variants; none = certainly not yet an invariant, a solution given only to be concrete. | xiv–xv |
| Each pattern is a hypothesis in the scientific sense (empirical questions: does the problem occur and is it felt so, does the solution resolve it); asterisks express degree of faith; all 253 stay tentative and open to revision. | xv |
| "A" pattern language: every society and person has its own; the book is one language, a first step towards people making their own. | xv–xvi |
| The language has the structure of a network; in use it is always traversed as a sequence from larger to smaller, from structure-giving to embellishing patterns; no single sequence captures the network; the sequence also serves as summary, index and "base map". | xviii |
| Any short subset of patterns is itself a language for a smaller part (ten patterns for a porch, porch example narrated step by step); a language can be chosen per project. | xxxv–xxxvi |
| Caution that the language can be prose or poetry; poetry comes from compressing several patterns into one space. | xli–xliv |
| Format in action: pattern 1 INDEPENDENT REGIONS (two asterisks): context line, problem, evidence, then "Therefore:" solution and the list of smaller patterns it leads to. | 9–15 (solution p. 14) |

### 1.2 The Timeless Way of Building (Alexander, 1979)

| Claim | p. |
| --- | --- |
| Definition. "Each pattern is a three-part rule", relating a context, a problem and a solution. As an element of the world: relation between a context, a system of forces that recurs in that context, and a spatial configuration that lets the forces resolve. As an element of language: an instruction that says how to use that configuration to resolve those forces wherever the context applies. A pattern is simultaneously a thing in the world and a rule for making it, both process and thing. | 247 |
| "Patterns can exist at all scales." The same page begins the discussion of a pattern as relation across scales. | 247 |
| Worked pattern (alcove): three forces (private hobbies need places to leave things; communal rooms kept tidy; people want to be together) are incompatible in an ordinary living room and the alcove resolves them. The pattern must also state the range of contexts where it applies. | 252–253 |
| Language is a structure created by the network of connections among patterns; the language is alive "as a totality" to the degree the patterns form a whole. | 305 (chapter 16) |
| Each pattern sits at the centre of a network of connections: some patterns above it that it helps complete, some below that complete it. | 313 |
| A pattern gains meaning from its position: it is modified and intensified by its links; the network anchors and completes individual patterns. | 314–315 |
| Testing a language: it is good only if what it generates is good; if the patterns together do not make a beautiful whole, the language, not the designer's finesse, must be modified. | 315–316, 324 |
| Generative use: a language lets the designer generate an image of a building mentally by placing patterns in space "one pattern at a time", starting from vague "clouds" that sharpen. | 372 |
| Design is mostly done by the underlying languages; individual acts of design use structure already present in them. Changing a town means changing its languages. | 241 |

### 1.3 Notes on the Synthesis of Form (Alexander, 1964)

| Claim | p. |
| --- | --- |
| Design aims at form; every design problem is a search for fit between form and context. Quote: "The form is the solution to the problem; the context defines the problem." | 15 |
| Fit is easier to grasp through misfit: concrete failures (a hard-to-clean kitchen, no parking) are the "forces" that shape the form; good fit is the absence of misfits. | 23–24 |
| A list of requirements is potentially endless and needs a "field" description to be finite. | 24–25 |
| Designers break problems into subsets with ad hoc concepts ("economics", "acoustics") that need not match the real subsystems of the problem; adaptation must happen independently inside independent subsystems. | 65, 73 |
| The proper decomposition comes from the interaction links among requirements, not from the designer's labels; the result is a hierarchical decomposition (the "program") whose subsets are subproblems solvable independently. | 83 |

Use for Carcará: licenses reading `crc_modules` as a decomposition by minimal interaction (Rhino-dependent code kept apart, DB code kept apart), and reading each component as a fit between a recurring form (a wire carrying CString) and its context (a dataflow canvas that recomputes). It is an analogy; Alexander's method works on requirement graphs, not code.

### 1.4 A City is not a Tree (Alexander, 1965; *Design* 206 reprint, 1966)

| Claim | Reprint sheet |
| --- | --- |
| A tree is a collection of sets in which any two sets are either disjoint or nested. A semilattice is the more general structure: wherever two sets overlap, their intersection must also be a set in the collection. Every tree is a trivially simple semilattice. | 4–5 |
| The artificial city is organised as a tree; the natural city is a semilattice, with overlap, ambiguity and multiplicity of aspect. Quote: "every tree is a trivially simple semi-lattice" (sheet 5). | 5, 9 |
| A living city needs overlapping units (overlap is more orderly in the sense of richer, "thicker, tougher, more subtle"). | 9–10 |

Use for Carcará: CLAUDE.md states that module (`crc_modules` package) and subcategory (01 to 04) are independent and keeps component folders flat, with subcategory as a metadata field. Evidence of overlap, measured from the `from crc_modules.<package>` imports in each `build/components/CRC_*/code.py` (script run during this task):

| Package | Used by components of subcategory |
| --- | --- |
| `rhino` | 01 (6), 02 (4), 03 (2), 04 (9) |
| `geometry` | 01 (3), 02 (1), 03 (1), 04 (1) |
| `db` | 02 (9), 03 (3) |
| `utils` | 01 (1), 03 (2) |
| `svg` | 04 (9) |
| `viz` | 04 (4) |

Both categorisations cut across each other (a semilattice). Storing the subcategory as an attribute instead of a folder is the choice that lets one component belong to a technical module and a user-facing group at once. Counter-note: inside the library there is one cycle, `db` imports `utils.correction` at module level (`spatial_query.py:8`, `writer.py:11`) and `utils.correction` imports `db` lazily (`correction.py:50-53`, comment says it avoids a circular import). The package graph is not a clean tree either.

## 2. Gamma, Helm, Johnson and Vlissides (1995)

### 2.1 Debt to Alexander and the limits they set

- Ch. 1.1, "What is a design pattern?", p. 2 (PDF 15): opens by quoting Alexander's definition (the "million times over" sentence, citing *A Pattern Language* p. x). They say the sentence holds for object-oriented patterns once walls and doors are replaced by objects and interfaces: at the core of both is a solution to a problem in a context.
- Conclusion (≈ p. 356-358, not verifiable; PDF 328-330): Alexander "first studied patterns in buildings and communities"; his work "inspired" them. Similarities: both observe existing systems; both use templates (different), natural language and examples. Four stated differences: (1) architecture has a long tradition of classic examples, software does not; (2) Alexander orders his patterns, they do not; (3) Alexander stresses problems, they describe solutions in more detail; (4) Alexander claims patterns generate complete buildings, they do not claim to generate programs.
- Same passage: "From Alexander's point of view" the book's patterns do not form a pattern language; they call the catalogue a collection of related patterns and say a complete pattern language for software is unlikely. They credit Alexander for focusing them on "forces" and trade-offs. Their closing quote from Alexander contrasts a loose assembly of patterns with a dense, profound one.
- Also: Kent Beck was one of the first to bring Alexander's work to software (conclusion, PDF 330). Pattern name history: "Wrapper" became Decorator, "Glue" became Facade (PDF 327).

### 2.2 What a design pattern is

- Four essential elements (p. 2-3, PDF 15-16): pattern name (a handle that raises vocabulary and abstraction), problem (when to apply, context, conditions), solution (elements, relationships, responsibilities, collaborations; abstract, a template and not a concrete design), consequences (results and trade-offs: space and time, flexibility, extensibility, portability).
- Level: patterns are neither low-level data structures (linked lists) nor whole-application designs; they are "descriptions of communicating objects and classes" customised for a general problem in a context (p. 3).
- Language assumption: patterns assume Smalltalk and C++ features; in other languages some patterns become built-in (example: CLOS multi-methods lessen Visitor, p. 3).
- Template used to describe each pattern (§1.3, ≈ pp. 6-8, PDF 18-19): name and classification, Intent, Also Known As, Motivation, Applicability, Structure, Participants, Collaborations, Consequences, Implementation, Sample Code, Known Uses, Related Patterns.
- Catalogue (§1.4, p. 8) with intents listed; organisation (§1.5, Table 1.1, p. 10): purpose axis (creational, structural, behavioral) by scope axis (class vs object). Scope: class patterns relate classes through inheritance, fixed at compile time; object patterns relate objects, changeable at run time; most patterns have object scope (≈ pp. 10-11).
- Principles (§1.6, ≈ pp. 18 and 20, PDF 29, 31). Quote 1: "Program to an interface, not an implementation." Declare variables by abstract interface, not concrete class; creational patterns exist to place the unavoidable concrete instantiation. Quote 2: "Favor object composition over class inheritance." Reuse by assembling existing components; inheritance overused; delegation makes composition as powerful.

### 2.3 Intents of the patterns relevant to Carcará

| Pattern | Gamma category | Printed p. | Intent (paraphrase) |
| --- | --- | --- | --- |
| Facade | structural, object | 185 | A single higher-level interface to a set of interfaces in a subsystem, making the subsystem easier to use. Applicability: a simple default view of a complex subsystem; decouple clients from implementation classes; layer subsystems with one entry point each. Consequences: shields clients from components, weak coupling, and does not prevent clients from using subsystem classes directly (≈ p. 187-188, PDF 177-178). |
| Adapter (alias Wrapper) | structural, class and object | 139 | Convert the interface of a class into the interface clients expect, so classes with incompatible interfaces cooperate. Applicability: reuse an existing class whose interface does not match; cooperate with unrelated or unforeseen classes. Two forms: class adapter (inheritance) and object adapter (composition). |
| Decorator (alias Wrapper) | structural, object | 175 | Attach responsibilities to an object dynamically, keeping its interface; flexible alternative to subclassing. Applicability: add responsibilities transparently to individual objects, responsibilities that can be withdrawn. |
| Builder | creational, object | 97 | Separate construction of a complex object from its representation so the same process can create different representations. Applicability: the construction algorithm is independent of the parts; construction must allow different representations. Participants: Builder interface, ConcreteBuilder, Director, Product. |
| Template Method | behavioral, class | 325 | Define the skeleton of an algorithm in an operation, deferring some steps to subclasses, which redefine them without changing the structure. Applicability: implement the invariant parts once, let subclasses vary the rest; remove duplication across subclasses ("refactoring to generalize", citing Opdyke and Johnson). |
| Strategy | behavioral, object | 315 | Define a family of algorithms, encapsulate each, make them interchangeable; algorithm varies independently of clients. Applicability: variants of an algorithm; many conditionals selecting behaviour. |
| Command | behavioral, object | 233 | Encapsulate a request as an object so clients can be parameterised with requests, requests queued or logged, operations undone. |
| Mediator | behavioral, object | 273 | An object that encapsulates how a set of objects interact, so they do not refer to each other explicitly. |
| Observer | behavioral, object | 293 | One-to-many dependency; when one object changes state, dependents are notified and updated automatically. |
| Factory Method | creational, class | 107 | Define an interface for creating an object, but let subclasses decide which class to instantiate. |
| Singleton | creational, object | 127 | Ensure a class has one instance and a global point of access. |

Not from Gamma: Humble Object. It is from Meszaros, *xUnit Test Patterns* (2007), whose idea traces to Feathers' "Humble Dialog Box" (2002). Neither book is in the sources read for this task (origin stated from memory; confirm before citing).

## 3. Mapping table: patterns vs Carcará code

Paths are under `/Users/eugenio/Developer/carcara/` (library `release/crc_modules/`, components `build/components/`). Verdict scale: present, partial, analogy, absent. "Evidence" counts are file:line citations in the table plus the notes below.

| Pattern | Origin (book, p.) | Carcará evidence (file:line) | Verdict | Note |
| --- | --- | --- | --- | --- |
| Facade | Gamma 185 | `release/crc_modules/db/spatial_query.py:124-175` (`get_geometries` detects geometry column :140, primary key :144, orders by key or first column :148, builds expression :146, runs :164); `db/query.py:107-138` (`query_values`); `db/writer.py:327` (`create_table_with_geometry`); component call `build/components/CRC_GeometryEntities/code.py:70`; internals stay public and reused (`code.py:23`, `utils/correction.py:52`, `db/query.py:114`). 5 sites. | present (function-level, not class) | Matches intent and consequence 3 (subsystem still usable directly). Gamma's facade is a class; here a module-level function. Cost hidden by the facade: each detect_* call opens its own connection (`spatial_query.py:25, 63, 91, 164`), so four connections per read. |
| Adapter | Gamma 139 | `release/crc_modules/rhino/wkt_conversion.py:7` (`wkt_to_rhino`) and `:129` (`rh_geometry_to_wkt`); used at `CRC_GeometryEntities/code.py:24, 81`. Positional input helpers `_unwrap/_in_item/_in_list/_in_tree` adapt Grasshopper `VolatileData` to plain Python values: `CRC_RunQuery/code.py:25-43`, copied in all 32 `code.py`. 3 sites. | analogy (WKT converters); partial (input helpers) | Gamma's Adapter wraps an existing class behind the interface the client expects. The converters are functions that translate data between two representations (text/shapely and RhinoCommon), copying, not wrapping. Closer to a translation/mapper layer. The input helpers fit the intent better but are copy-pasted text, not one shared class. |
| Decorator (alias Wrapper) | Gamma 175 | `release/crc_modules/utils/correction.py:20-31` (`translate_expr` wraps any geometry SQL expression in `ST_Translate`), `:13-17` (`_negate`); call sites `db/spatial_query.py:107, 118`, `db/writer.py:60, 402`. 6 sites. | analogy | Wrapped expression keeps its type (still a geometry expression), and one function is the single place of the correction (CLAUDE.md "Correction lives in exactly one layer"). But it composes text, not objects, and nothing is attached or withdrawn at run time. The "attach responsibility without changing interface" idea is the only match. |
| Builder | Gamma 97 | Weak match one: `release/crc_modules/svg/save.py:13-60` (`save_svg` assembles element strings into a document), `svg/export.py:57, 102, 124, 158` (element producers). Better match two: `release/crc_modules/viz/histogram.py:62, 185` returns a representation-neutral dict (bars, axes, grid, labels); `build/components/CRC_Histogram/code.py:150-178` builds Rhino geometry from it and `:180-232` builds SVG from the same dict. 5 sites. | analogy | The "same construction, several representations" intent is real in the viz components (two representations from one result), but there is no Builder interface, no Director, and the two representations are assembled by hand in each `code.py`. The existing essay's argument (SVG pieces plus SaveSVG) is the weaker of the two. |
| Template Method | Gamma 325 | Host side, present: `build/components/CRC_Histogram/code.py:71` (`class Histogram(component)` with `component = executingcomponent`) overrides `RunScript :73`, `DrawViewportWires :273`, `DrawViewportMeshes :277`, `get_ClippingBox :281`); same shape in the other nine SDK components. Carcará side, absent: the read skeleton (pk detection, order-by, select) is copy-repeated at `db/spatial_query.py:140-162, 197-220, 255-277`. 3 repeated skeletons. | present in the host framework; absent in Carcará's own code | The class-scope template is Grasshopper's `executingcomponent`; Carcará only fills in hooks. Its own SQL skeleton is shared by copy, not by a common function, which is exactly the duplication Gamma says Template Method removes (Applicability, "refactoring to generalize"). |
| Strategy | Gamma 315 | Behaviour selected by flag: `db/spatial_query.py:119-121` (`func`: 0 Intersects else Contains); `utils/correction.py:27-31` (`direction`: to_local, to_projected). 2 sites. | absent (flag only) | Variants are branches on a parameter, not encapsulated interchangeable algorithms. Fine at this size (two variants). |
| Command | Gamma 233 | A request kept as data: SQL string passed to `db/query.py:37-50` (`run_command`) and `18-34` (`run_query`); executed SQL logged through `sql_log` (`spatial_query.py:167-168`, surfaced in the `queries` output, `CRC_GeometryEntities/code.py:116`). 3 sites. | analogy | Echoes "queue or log requests" only. No request object, no undo, no parameterised clients. |
| Observer / Mediator | Gamma 293 / 273 | None in Carcará code. Wires and recomputation are Grasshopper's own dataflow (host). | absent in Carcará; analogy at host level | Do not credit the plugin. Dataflow with typed ports is closer to the pipes-and-filters architectural pattern (Buschmann et al., 1996; not in the sources read, flag). |
| Factory Method / Singleton | Gamma 107 / 127 | `db/connection.py:44-50` (`connect(cstring)` builds a connection) and `db/query.py:26, 43` (one connection per call, closed in `finally :34, :50`). | absent (simple factory function; deliberate no-singleton) | The spec forbids global state and sticky handles (CLAUDE.md, Design Principles and Credential handling), which rules Singleton out by decision. |
| Humble Object | Meszaros 2007 (not Gamma) | Thin wrapper: `CRC_RunQuery/code.py:54-78` (one library call `:61`); pure core with no Rhino or Grasshopper imports outside `rhino/` (checked: grep over `db geometry svg viz utils` returned none; Rhino imports only at `rhino/building_mesh.py:14`, `rhino/offset.py:7`, deferred in `rhino/preview.py`); 19 test files under `tests/` mock the DB. Departures: `CRC_GeometryEntities/code.py:72-102` (counting loop), `CRC_Histogram/code.py:150-232` (geometry and SVG assembly in the wrapper); 7 of 10 SDK `code.py` are 235 to 421 lines (NurbsToSVG 235, ColorCalculator 255, TextToSVG 266, Histogram 285, LinePlot 324, Heatmap 372, ScatterPlot 421) against 58 to 61 for the query components. 10+ sites. | present for 02 and 03; partial for 01 and 04 | The strongest fit, and the spec states it as a rule (≤ ~5 non-plumbing lines per `code.py`, CLAUDE.md "Rules for component bundles"). The SDK components break the rule. |
| "Esqueleto SQL parametrizado" | the essay's own label (no catalogue) | Fixed SQL with variable slots: `db/query.py:53-83` (`_list_schemas/_list_tables/_list_columns`), `:86-104` (`_query_values_sql`), `db/spatial_query.py:14-23, 48-61, 80-89` (psycopg2.sql), `utils/sql_composer.py:1-16` + `CRC_SQLComposer/code.py:59` (free substitution). 9 sites. | present as an idiom, not a catalogue pattern | Three construction techniques coexist: `str.format` with `_quote_literal/_quote_identifier` (`query.py:8-15, 72, 83`); `psycopg2.sql.Literal/Identifier` (`spatial_query.py:14-23`, `correction.py:61-63`); f-strings with raw double quotes around schema/table (`spatial_query.py:157-162, 215-220, 272-277`) and raw `where` text (`:155`). Fixed skeleton true; "parameterised" in the driver sense (bound values) only holds where psycopg2.sql is used. |
| Layered / thin-wrapper split (Component → Facade function → helpers) | Gamma: "program to an interface" p. 18 | Library boundary rule CLAUDE.md "Design Principles 1-2, 4"; `build/components/*/code.py` import only `crc_modules.*` (32/32 include the sys.path preamble `DefaultUserObjectFolder`, e.g. `CRC_RunQuery/code.py:8-11`). | analogy | Dependency direction (component → library) matches the principle's spirit, but the plugin does not program to abstract classes; it uses modules and functions. |

Counts for the tables in section 4: the CString and CToggle pair is declared in the metadata of 13 components (12 consumers: `CreateTable`, `CreateShapefile`, `GeometriesWithSpatialFilter`, `FindCorrectionParameters`, `GeometryEntities`, `QuerySchemaNames`, `QueryTableNames`, `QueryValues`, `QueryColumnNames`, `RunQuery`, `RunCommand`, `ValuesWithSpatialFilter`; plus `ConnectionString`, the producer); 29 of 32 `code.py` mention `report` (absent in `BuildingMeshes`, `CurveDisplay`, `OffsetPython`).

## 4. Corrections to the existing section

1. Intro: "inspirados na linguagem de padrões que Alexander propuseram". Gamma et al. credit Alexander for the notion of pattern and for the forces/trade-off focus, and explicitly say their catalogue is not a pattern language (≈ p. 356-358). Say "inspired by the concept of a pattern", and cite the four differences if the essay wants to be exact.
2. Intro: "Cada padrão descreve uma intenção, o problema que resolve." Gamma's pattern has four elements (name, problem, solution, consequences, p. 2-3) and a 13-part template. Intent is one section. The draft never uses Applicability or Consequences, which are where fit is judged. Add them.
3. Heading "Os padrões que o código segue" lists Humble Object and the SQL skeleton beside four Gamma patterns. The first sentence says Gamma catalogued 23; Humble Object is Meszaros (2007, from memory, confirm) and the SQL skeleton is the essay's own label. Group by origin, or rename the heading.
4. Adapter: "usando shapely como passo intermediário, e nos dois sentidos" is wrong. Shapely is used only in WKT to Rhino (`rhino/wkt_conversion.py:13-23`, `:49`). Rhino to WKT writes the text directly (`:120-128` `_fmt_coords`, then `:129`).
5. Adapter: "O módulo `geometry/wkt.py` ... não converte" is imprecise. It converts WKT to shapely and back (`geometry/wkt.py:7-14`); it also splits and combines multipart text (`:27+`). "Python puro" means no Rhino; the module still needs shapely.
6. Adapter: calling it "de espírito" is fair. Say plainly: analogy (data converter, not wrapper). Better supporting evidence: the positional input helpers at `CRC_RunQuery/code.py:25-43`, which adapt Grasshopper's parameter objects to plain values.
7. Decorator: the draft is honest. Add that all geometry correction goes through one function with four call sites (`spatial_query.py:107, 118`; `writer.py:60, 402`) and that the validated numeric text plus `_negate` (`correction.py:13-17`, prevents `--` becoming a SQL comment) is part of the "wrapping" contract. Gamma's alias for Decorator is Wrapper, which matches the function's "wrap" docstring.
8. Builder: stronger and more accurate argument is the dual output of the viz components (one pure result dict, two representations: viewport and SVG) at `CRC_Histogram/code.py:150-232`, not the exporter/SaveSVG split. Keep the verdict "analogy".
9. Humble Object: "As exceções já ditas nos componentes de gráficos" should be quantified (7 of 10 SDK `code.py` over 235 lines, SVG assembly in the wrapper) and should add that `CRC_GeometryEntities` also carries a counting loop (`code.py:72-102`).
10. SQL skeleton paragraph: "esqueleto fixo ... Template Method depende de subclasses". Add: Grasshopper itself supplies the true Template Method (`executingcomponent`, hooks overridden in the 10 SDK components); and Carcará's own skeleton is repeated by copy three times in `spatial_query.py`, not shared. Avoid "parametrizado" as if it implied driver-level parameter binding or injection safety; three techniques coexist (see table). The raw `where` string at `spatial_query.py:155` is not quoted.
11. Spec silence: the essay says the spec "não usa esses nomes". True for pattern names. But CLAUDE.md uses the word loosely ("Grasshopper Component Pattern", "Engine / reuse pattern", "Test pattern"). One clause avoids the objection.
12. The sentence that the 2022 paper already described Carcará as based on design patterns stays unverified here (prior record `carcara-essay-sources.md:68, 82` flagged it unresolved).
13. Spec/code drift, for caution when quoting CLAUDE.md signatures: the spec shows `get_geometries_with_spatial_filter(..., filter_wkt: str, sql_filter)`, the code has `filter_wkts: List[str]` and `func` (`spatial_query.py:178-188`). Cite the code.

## 5. Alexander to Carcará: a pattern language?

Verdict in one line: Carcará has three or four patterns in Alexander's sense and a recognisable vocabulary, but not a language. It is a library with idioms. Gamma et al. said the same of their own catalogue.

Where the reading holds:

1. Vocabulary and recombination. Components are a finite vocabulary; a user's `.gh` definition is a combination no one pre-wrote (cf. "infinite variety of combinations", PL p. xi; "one pattern at a time", TW p. 372). Weak: GH users wire operations, not solutions to forces.
2. An invariant core repeated with local variation (PL p. x, xiii-xiv). The triad `CString` in, `CToggle` gate, `report` out is the core of the solution in 12 DB components plus the producer; the variation is the domain function (`run_query`, `get_geometries`, `create_table`). The same shape appears in every `code.py` (sys.path preamble 32/32, input helpers 32/32).
3. A Carcará pattern can be stated Alexander-style. Draft ("guarded execution"):
   - Context: a Grasshopper canvas recomputes a definition whenever any upstream value changes.
   - Forces: DB calls cost time and can write (`RunCommand`, `CreateTable`, `CreateShapefile`); credentials must travel without a global store; a failing component must not crash the canvas (CLAUDE.md, Design Principle 3, Rule 6).
   - Solution: pass a `CString` on the wire, run only when a boolean `CToggle` is true, return a `report` string for not-run, success and error. Evidence: `CRC_RunQuery/code.py:54-78`, `CRC_GeometryEntities/code.py:57-118`.
   - Consequence (Gamma's fourth element): the password is encoded, not encrypted, so it can sit on the canvas (CLAUDE.md "Security tradeoff (accepted)"). This is the kind of stated trade-off Gamma add to Alexander.
   Other candidates: false origin (forces: float precision at UTM magnitude; solution: shift inside SQL with numeric text; `utils/correction.py:20-31`, four call sites); thin wrapper over a testable core (Humble Object).
4. Patterns as hypotheses (PL p. xv). The CString choice is recorded as a deliberate revert with an accepted trade-off, and the spec says a sticky-backed handle could return: that is hypothesis-like.
5. Network, not tree (Alexander 1965): module and subcategory overlap, measured in section 1.4.

Where it breaks:

1. Components are operations; patterns are problem-solution pairs. `metadata.json` has eleven keys (name, nickname, category, subcategory, description, description_pt, exposure, componentVersion, date, ghpython, instanceGuid); no context, problem, forces or links. `description` says what the component does ("Draws the geometric entities from a given table with coordinate correction"). Alexander's bold problem statement has no counterpart. The icon (24 by 24 px) is the only analogue of the "picture".
2. No scale. Alexander orders patterns from region down to detail and each is completed by the smaller ones (PL p. xii-xiii, xviii). Carcará's four subcategories are domain groups (modeling, queries, utilities, dataviz). `exposure` (2 to 16) is a toolbar prominence rank, not a scale. The natural order is dataflow (CString, query, convert, model, visualise), which is a pipeline, not larger-to-smaller completion.
3. Links are not declared in the component. In PL each pattern names the patterns above and below it (p. xi); in Carcará the user draws wires and the plugin does not say which component usually follows which. Closest declared link: input and output types (a string `CString`, DataTree outputs).
4. Not generative in Alexander's sense. A pattern language generates a whole by progressive unfolding (TW p. 372, PL p. xviii); a GH definition is a dataflow graph recomputed from the top.
5. Repetition without variation in the boilerplate. Alexander wants the same solution never done identically twice (PL p. x). The preamble, helpers and guard are copied identically 32 times; only the domain logic varies. That is a convention reproduced by copying, not a pattern re-instantiated each time.
6. Alexander tests a language by whether what it generates is good (TW p. 315-316, 324). The plugin has unit tests of functions (19 files in `tests/`), not a test of the generated definitions.

Gamma-side reading (Carcará as a catalogue-like vocabulary): the closer analogy is a small collection of idioms with names and intents. Gamma's own bar, "not a language, a collection of related patterns", is the safest wording for the essay.

## 6. Suggested outline for a deeper version (Portuguese headings)

1. **O que é um padrão** — Alexander (1977, p. x; 1979, p. 247): problema recorrente, contexto, forças, núcleo da solução; Gamma et al. (1995, p. 2-3): quatro elementos e a dívida declarada.
2. **Linguagem, rede e escala** — Alexander (1977, p. xii-xiii, xviii; 1979, p. 305, 313): padrões como rede percorrida em sequência, do maior ao menor; Gamma et al. dizem que o catálogo deles não é uma linguagem.
3. **O catálogo e a leitura dele aqui** — organização por propósito e escopo (p. 10); por que a leitura é do ensaio e não da especificação do Carcará; advertência sobre o uso solto da palavra "padrão" em CLAUDE.md.
4. **Fachada** — `get_geometries` e o resto: intenção (p. 185), o que a função esconde, o custo escondido, subsistema ainda acessível.
5. **Adaptador** — conversores WKT e as funções de entrada; onde há analogia e onde há diferença (cópia, não encapsulamento).
6. **Decorador** — `translate_expr` e a origem falsa; uma só camada; limite da analogia (texto, não objeto).
7. **Construtor** — os componentes de gráfico (um resultado, duas representações); análise do que falta (diretor, interface).
8. **Template Method e Strategy** — onde estão (no host) e onde não estão (esqueleto SQL repetido, flags); o que a duplicação diz.
9. **Objeto humilde, com outra origem** — Meszaros (2007); fino versus testável; números por categoria de componente; as exceções.
10. **O esqueleto SQL** — idioma próprio; três técnicas de montagem; o que "parametrizado" quer dizer ali e o que não quer.
11. **Um padrão no sentido de Alexander** — guarda de execução (`CToggle`), escrito com contexto, forças, solução e consequência; a origem falsa em forma idêntica.
12. **Módulo e subcategoria: a árvore e o semirreticulado** — Alexander (1965, folhas 4-5, 9) e a matriz de importação; Alexander (1964, p. 65, 83) para a decomposição do problema; o ciclo `db` e `utils`.
13. **O Carcará é uma linguagem de padrões?** — onde a leitura vale, onde quebra (seção 5), conclusão cautelosa: vocabulário e idiomas, não linguagem.
14. **O que isso muda para quem usa** — já existente; acrescentar o uso da leitura para localizar onde mexer.
