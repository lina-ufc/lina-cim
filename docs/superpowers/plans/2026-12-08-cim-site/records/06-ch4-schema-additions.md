# What the framework asks of the design-process schema: development and evaluation

Date: 2026-12-11. Owner's request: develop the schema additions proposed in `06-ch4-framework-advisor.md` (open question 4) and evaluate them. Base: the data model of Gil, Almeida and Duarte (2011, p. 144–149) as chapter 3 presents it (card `docs/kb/sources/gil2011backbone.md`, E12, E13, E21; status `reader`).

## 1. What already exists

Gil, Almeida and Duarte (2011) split the database into two domains plus one schema per proposal:

- **Urban environment**: landscape, boundaries, built, mobility networks, information system.
- **Design process**: zones, axes, focal points; site and design regulations (development constraints, density indices); site and design analysis (accessibility metrics, indicator results); evaluation goals (indicator benchmarks, indicator weights); evaluation outcomes (proposal comparison, indicator scores).
- **One schema per proposal**, mirroring the urban environment.

The design-process groups are linked only as a chain (regulations, analysis, goals, outcomes); relations are not typed (E22). Nothing ties a goal to the formulation it belongs to, a proposal to the goals it answers, or a result to the benchmark it was judged against.

## 2. What each question hands on, and where it would live

| Product (framework) | Existing home | Change needed |
| --- | --- | --- |
| Scope (area, objects) | none | **new**: part of the formulation record (F1) |
| Criteria | evaluation goals (implicit) | key to the formulation (F1) |
| Indicator, with method and unit | indicator results (definition implicit) | **new**: indicator catalogue (F2) |
| Yardstick | evaluation goals: benchmarks, weights | **columns**: role and source (F3) |
| Unit of decision, and its relation to the unit of measurement | none | **column** on the indicator use: which object it is measured on, which object it is decided on, and the rule that joins them (F2) |
| Margin of action | site and design regulations: development constraints | key to the formulation; no new group |
| Baseline | site and design analysis: indicator results | one results table with a *position* column (F4) |
| Alternative: design | one schema per proposal | **new**: alternative registry (F5) |
| Alternative: rule | none | registry entry of type rule + a rule table in the process schema + child entries for the states it permits, each a proposal schema (F5) |
| Alternative: decision | none | registry entry of type decision + a selection table: object, attribute, value (F5) |
| Recipe (parameters, rule sequence) | none | column on the registry (F5) |
| Values per alternative and unit | evaluation outcomes: indicator scores | same results table (F4) |
| Distance from yardstick | none | computed in a view from F3 and F4; not stored |
| Cost of the change | none | an indicator in the catalogue (F2) that compares a proposal schema with the environment (objects removed, displaced, added); no new structure |
| Profile across alternatives | evaluation outcomes: proposal comparison | a view over F4; not stored |
| Record of the judgement | none | **new**: decision log (F6) |

## 3. The additions, developed

Six items. Four are new tables, two are columns on what exists.

- **F1. Formulation.** One row per formulation: identifier, version, the formulation it derives from (for nested cycles), scale, scope (geometry and object classes), the concern it names, date and author role. Every criterion, constraint, yardstick and alternative carries the formulation key. A revision makes a new version; the old one stays.
- **F2. Indicator catalogue.** One row per indicator: name, method (the function or query that computes it), unit, the object class it is measured on, the object class decisions are made on, and the rule that carries a value from one to the other (for example: street segment to lot, by adjacency). The same function runs on the environment schema and on any proposal schema, which is what makes one measurement serve three positions.
- **F3. Yardstick role and source.** Two columns and a reference on each benchmark: role (floor, target, reference); source type (repertoire, norm, model, comparable cases, negotiation); citation or record of the negotiation (who agreed, when).
- **F4. Results with position.** One results table for all measurements: indicator, object, value, schema measured (environment or a proposal), position (reading, evaluation, monitoring), formulation version, date. Baseline and scores become one table read three ways.
- **F5. Alternative registry.** One row per alternative: identifier, formulation version it answers, object type (design, rule, decision), parent alternative (for variants and for the states a rule permits), recipe (parameters and rule sequence), schema name or selection table, origin (drawn, varied, generated, selected).
- **F6. Decision log.** One row per judgement: formulation version, alternatives considered, the one taken forward, the yardsticks or criteria revised on seeing the results, the roles of who decided, date. This is what lets a later cycle reopen a choice.

## 4. Evaluation

Tested against the two worked examples of the advisor report (§3.2 settlement, §3.3 heritage).

| Item | Settlement | Heritage | Verdict |
| --- | --- | --- | --- |
| F1 Formulation | The three-group map closes the first cycle and opens three derived formulations (rule, design, relocation): needs parent and version | The perimeter is decided inside the cycle and narrows the scope: needs version | **Keep.** Without it nested cycles and revised yardsticks cannot be told apart |
| F2 Indicator catalogue | Street indicators decided per dwelling: needs the measured-on / decided-on rule (Lima et al., 2020, p. 519) | Three visibility indices run on the present state and on each maximal state: same function on different schemas | **Keep.** The core of "one measurement, three positions" |
| F3 Role and source | Floors from literature, adjusted with residents: two sources, role floor | Reference = present state, target set by the heritage body: two roles | **Keep.** Two columns; highest value for least cost |
| F4 Results with position | Baseline on the settlement and scores on alternatives in one table | Present-state indices as reference and alternative indices side by side | **Keep, as a merge** of two existing groups, not an addition |
| F5 Alternative registry | Design alternatives each carry removals (a decision inside a design): object type must allow combination | Rule alternatives each need a maximal state: parent link | **Keep.** Without it a proposal schema has no link to what it answers |
| F6 Decision log | "How many removals for how many units" is decided in discussion: record it | Which lots form the surroundings is a decision taken on seeing results | **Keep, minimal.** Roles, not names of people |
| Distance, profile | Views | Views | **Do not store.** Derived |
| Margin of action | Fixed areas = existing constraints group | Listed building and its protection = constraints | **No change** beyond the formulation key |
| Cost of the change | Removals counted per alternative | Lots replaced per state | **No structure.** An indicator in F2 |

What the evaluation shows:

1. **The additions are small.** Four tables and a few columns over Gil, Almeida and Duarte (2011). Most of what the framework hands on already has a home; what is missing is the *links*: formulation to everything, alternative to formulation, result to alternative, indicator and yardstick.
2. **Two existing groups merge.** Site analysis and evaluation outcomes hold the same kind of datum (an indicator value on an object) in two positions. Merging them is the database form of principle 2.
3. **Combination of objects is the one hard case.** A design that removes dwellings is a design and a decision at once; a rule is evaluated through states that are designs. The registry needs a parent link and a type that admits combination, or the three kinds of proposal stop being combinable.
4. **Risk: turning a scheme into a product.** Spelled as tables, the additions read as a database design. In chapter 4 they should appear as requirements on what the database keeps, not as table names.
5. **Sensitive data.** The decision log and negotiated yardsticks record who agreed to what. Store roles, not people.

## 5. Recommendation for the chapter

State the additions in chapter 4, principle 6, as five requirements in our voice, with no table names and no claim about their state:

- each formulation is kept with its versions and with the formulation it comes from;
- each indicator is defined once, with method and unit, and runs on the existing city and on any proposal;
- each value an indicator is judged against carries its role and its source;
- each alternative points to the formulation it answers and keeps the recipe that produced it;
- each result points to its alternative, its indicator and its yardstick, and each choice is recorded with what it revised.

Chapter 3 stays as it is, faithful to Gil, Almeida and Duarte (2011). Whether the data-model figure of chapter 3 or the new read-and-write figure of chapter 4 shows the links is a figure decision for later, one figure at a time. The table sketch above stays in this record.
