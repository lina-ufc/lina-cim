# Chapter 4 "O processo": from a reading of City Induction to a framework of our own

Date: 2026-12-11. Advisor report (Fable). Scope: `src/content/docs/pt-br/approach/o-processo.mdx`. No repo
file other than this one was edited. Nothing here is MDX text; it is the structure the owner asked to see
first.

Conventions. Page numbers are printed pages and come from the kb cards (`docs/kb/sources/`) or from the
records in this folder; I did not open any PDF in this round. **[F]** marks what a source states on the page
given. **[N]** marks what is our proposal or my synthesis. Anything I bring from my own knowledge of the
field, with no card behind it, is marked **[fetch]** and listed in section 6; none of it may reach the
chapter before it is in the library and read. Many excerpts on the cards have status `reader` (taken from a
subagent's reading of a text dump); section 6 lists the ones the framework leans on, to be re-checked before
any of this becomes chapter text.

What I took as settled, from the handoff and the owner's later decisions: the chapter cites no cases from the
group's own work in its body; it does not state what has been developed; the open-cycle figure is a triangle
around the database with dashed branches and pills; diagrams are redrawn one at a time.

Owner's ruling received during this round (2026-12-11), binding: Carcará stays out of chapter 4 and out of
the framework altogether. No mention, no example, no figure branch, no tools section, no precedent argued
from its platform. In the owner's words, it "is a specific solution to solve a specific problem. It works
within the framework, but comes after it." The framework is stated tool-neutral: the shared spatial database
is a principle, and no product is named for it. Any bridge to Carcará sits outside the Abordagem essay, on
the Carcará pages, pointing back to the framework. Everything below follows this; section 4 lists what has
to be removed.

## 1. Diagnosis

1. **City Induction is the grammatical subject of the chapter.** The first four paragraphs say what the
   model divides, which theory each submodel uses and what its authors concede. Our position arrives in the
   fifth paragraph, as a concession extracted from the source ("os próprios autores tratam essas teorias
   como escolhas ... Nós tomamos essa abertura como princípio"). A proposition is stated first and grounded
   afterwards; here it is derived.
2. **Each stage is defined through City Induction's apparatus.** What formulation delivers is introduced as
   "a estrutura de avaliação do City Induction desce das dimensões..."; generation opens with "No City
   Induction, gerar é produzir planos". The reader learns our stage by subtraction from theirs.
3. **The chapter says what varies and not what is fixed.** Apart from the question, no stage has a stated
   input, a stated product or a stated decision-maker. Without those, "question fixed, theory open" leaves
   three labels with lists under them, which is a catalogue.
4. **The open lists mix levels.** Under formulation the text and the figure put a theory (pattern language)
   beside two problem concepts (habitability, risk). Under generation they put a mechanism (shape grammar)
   beside two kinds of proposal (rule, design). Under evaluation they list methods. A reader cannot tell
   what kind of thing is being chosen at each stage.
5. **What makes it a framework is scattered.** Cycles, feedback, negotiated performance, the division
   between computation and judgement and the role of the database each appear once, attached to a source,
   and then in one closing paragraph. They have no section of their own.
6. **There is no use.** The closing paragraph gives three one-line combinations. The owner's question "how
   to think in this framework" has no answer in the text.
7. **Two promises are no longer kept.** Chapter 2 says chapters 3 and 4 detail "o que dele foi de fato
   demonstrado"; chapter 3 says "o capítulo 4 examina até onde ela chegou". Since the cut of everything
   after "Um esquema aberto", chapter 4 examines neither. Chapter 1's four requirements for a city
   information model are also never answered.

One point of substance, apart from framing. The chapter presents the three-group classification of a
precarious settlement (has minimum conditions; can reach them with some intervention; must be relocated) as
a formulation. Only the first group can be read off the existing city. Telling the second from the third
needs interventions to be proposed and measured. The classification is the product of a complete first
cycle. Section 3 uses this as the worked example, because it shows most of the framework at once.

## 2. The framework

### 2.1 The proposition

Stated in the form I suggest the chapter adopt, in our voice [N]:

> A design-support process in a data-centred CIM is organised by three questions. *Formulate*: what is the
> problem here, and what would count as an adequate answer? *Generate*: what kind of proposal answers it,
> and which alternatives are worth comparing? *Evaluate*: what must be measured so that the alternatives
> can be compared with what was asked, with the existing city and with one another, and what does the
> comparison say? Each question fixes what its answer must leave in the shared database. It leaves open the
> theory and the tools that produce the answer. The three are questions and not steps: they recur at every
> scale, and any of them may come first.

Three decisions sit behind this wording.

**The spine stays at three.** I tested the four additions the owner raised and one of my own. Each turns out
to be one of the three questions asked at another moment, or to be an actor, or to fall outside the model.

| Candidate | What it is in the framework | Ground |
| --- | --- | --- |
| Reading / analysis of the context | The first move of formulation: measuring the existing city with the indicators the formulation has chosen. Reading with no question behind it is the GIS operation without a substantive model that chapter 3 already criticises. | Harris and Batty (1993, p. 187) [F]; Montenegro (2015, p. 73–74), formulation in two phases, repository then proposals [F]; Beirão (2012, p. 116–117), step 1 "context analysis (formulation)" [F] |
| Monitoring | Evaluation applied to the city as built. Its results are the reading of the next cycle. | Duarte et al. (2012, p. 95): evaluation applies in site analysis, in vision evaluation and in post-implementation monitoring [F, `reader`]; Gil (2016, p. 193, 223), ex-ante and ex-post in one framework [F] |
| Decision / choice | The half of evaluation that is not computed. It is where the cycle hands over to the people who negotiate the plan. | Nourian (2016, p. 61, 111) [F]; Harris and Batty (1993, p. 195) [F] |
| Participation | The answer to "who decides" in each question, with a defined place in all three. | Beirão (2012, p. 85–87); Montenegro (2015, p. 73–74); Duarte et al. (2012, p. 83); Beirão and Duarte (2018, p. 238) [F] |
| Implementation | Outside the model. A design-support process ends in an informed choice. | Chapter 3's own stance; Beirão and Duarte (2018, p. 238) [F] |

This also gives the essay a bridge it lacks. Chapter 1 shows planning as six steps (identify the problem,
define objectives, generate alternatives, choose, implement, monitor; Moreira and Andrade, 2018, p.
12009–12011). The three questions cover five of them: formulating identifies the problem and defines the
objectives, generating produces the alternatives, evaluating supports the choice and, later, monitors.
Implementation is the only step outside [N].

**Measuring is the operation common to the three questions.** This is the one structural addition I
propose, and it is how the framework absorbs "analysis vs. evaluation" and "feedforward" without a fourth
stage [N]. The same indicator, computed by the same function on the same kind of object, is a *reading* when
run on the existing city, an *evaluation* when run on a proposal and confronted with what was asked, and
*monitoring* when run on the city after it changed. What separates analysis from evaluation is the yardstick
and the judgement, and the computation is identical (Gil and Duarte, 2008, p. 261; Nourian, 2016, p. 61;
Beirão, 2012, p. 42) [F]. Chapter 3 already carries the trace of this: in the design-process schema of Gil,
Almeida and Duarte (2011, p. 145–146) one group holds site analysis and design analysis side by side [F,
`reader`].

**Each question carries two open choices of different kinds.** This answers diagnosis point 4. The
alternatives under each choice are families, and the list of families stays open.

| Question | First choice | Second choice |
| --- | --- | --- |
| Formulate | The concept that names the problem (programme, habitability, risk, ambience, comfort, ...) | Where the statement of adequacy comes from (repertoire, norm, model, comparable cases, negotiation) |
| Generate | The object proposed (rule, design, decision) | The means of producing alternatives (by hand, parametric variation, rule system, search, many-agent simulation, selection) |
| Evaluate | The aspect of the city that is measured (configuration, access, density and form, visibility, climate, people, cost of the change, ...) | What the measure is compared with (the yardstick, the existing city, the other alternatives, comparable places) |

City Induction is one path through this table: programme, from a repertoire of patterns; design, by a rule
system of shape and description grammars; network configuration and sustainable urban form, against
benchmarks (Duarte et al., 2012, p. 79–83, 96) [F]. Its own history shows the choices being changed while
the questions stayed: the formulation that was built used ontologies and facility norms and left the pattern
language as future work (Montenegro, 2015, p. 119–121, 163–164) [F]; generation moved from a grammar
interpreter to parametric modelling (Beirão and Duarte, 2018, p. 237) [F]; the evaluation review concluded
that no single tool stands out and that combining them is advisable (Gil, 2016, p. 94–96) [F]. The chapter
can say this in two sentences and a note. It does not need to narrate it.

### 2.2 Formulate

**Question.** What is the problem here, and what would count as an adequate answer?

**Takes in.** The urban-environment schema (the existing city); the constraints that come from above
(regulation, higher-level plans); the concerns of the people involved; the results of earlier cycles.

**Does two things.** It *frames*: it states what adequate means. It *reads*: it measures the existing city
with the indicators the frame has chosen. The order between the two is free. A reading may suggest the
frame, and a frame decides what is worth reading (Montenegro, 2015, p. 73–74, on the two phases;
Nourian, 2016, p. 64 and endnote 20, p. 331, on analysis that comes first and steers the design) [F].

**Hands on.** A *problem statement* (PT suggestion: "enunciado"), written in the design-process schema. Its
parts, of which the first four are in the current chapter and the last three are additions [N]:

1. the scope: the area and the objects concerned;
2. the criteria;
3. the indicators, each with a calculation method and a unit;
4. the yardstick for each indicator;
5. the *unit of decision*: the object about which something will be decided (dwelling, lot, street segment,
   block, zone). It often differs from the object on which the indicator is measured, and the database must
   hold the relation between the two. Lima et al. (2020, p. 519) report this difficulty [F]: street
   measures had to be projected onto lots because the brief was to evaluate each dwelling;
6. the *margin of action*: what may be changed and by whom, and what is fixed. This is what generation
   receives as its field. In City Induction the equivalent is the set of parameters that formulation sets
   and the designer may reset (Duarte et al., 2012, p. 94; Beirão, 2012, p. 124–126) [F];
7. the *baseline*: the indicators measured on the existing city.

The five-level structure (dimension, issue, criterion, indicator, benchmark) is read on Duarte et al.
(2012, p. 96) and on Gil (2016, p. 78) [F]. Placing it in formulation is our move, with partial precedent:
Gil and Duarte (2008, p. 258–259) already have formulation setting the programme "with performance targets"
[F, `reader`], Montenegro and Duarte (2008, annex PDF 422–423) have the strategic step supplying "strategies
and weights as criterion targets" [F], and the proof-of-concept tool of Gil, Almeida and Duarte (2011,
p. 148–149) puts indicator weights in its formulation stage [F, `reader`]. The synthesis file says City
Induction kept criteria on the evaluation side. These three pages make that less clear-cut, and the chapter
should say "we place" and cite them, without claiming a break.

**Who decides.** Choosing the concern, the criteria and the yardstick is a judgement, and it belongs to the
people who negotiate the plan, residents included. Computation contributes the baseline, and it can show
what each candidate value would imply before it is adopted. Lima et al. (2020, p. 520) report thresholds
defined with residents, informed by the number of dwellings meeting each value [F]. Generalised, this is one
of the strongest arguments for the shared database: a yardstick can be negotiated with its consequences in
view [N].

**Families: where the statement of adequacy comes from.** I organise formulation theories by the source of
the yardstick, because that is what the next two questions depend on.

| Family | The problem is framed as | Instances in the library | Fits when |
| --- | --- | --- | --- |
| Repertoire | A situation that recurs, with solutions already judged good | Pattern language: City Induction's choice (Duarte et al., 2012, p. 80, 88–89); context patterns and design patterns (Sousa et al., 2020, p. 128); types as normative models (Gil, 2016, p. 56) | The kind of place is known and the task is to compose a programme. Weak on cultural fit and on scale (Montenegro and Duarte, 2008, annex PDF 420–421) |
| Norm or minimum | A distance from conditions that every unit must meet | Facility norms (Montenegro, 2015, p. 119–121); adequate walking distance per class of destination (Cavalcante et al., 2022, p. 300) | A right or a minimum is at stake and the decision is about who is below it. The product is a classification of units |
| Model of the phenomenon | A whole decomposed into factors | Risk as hazard, exposure and vulnerability (IPCC, 2014, p. 5); dimensions, issues and criteria (Gil, 2016, p. 78); quality tree with weights (Montenegro and Duarte, 2008, annex PDF 422–423) | The concern is composite and each factor answers to a different lever |
| Comparable cases | A position relative to places of the same kind, or to the present state | Reference values from "baseline assessment of similar cases" (Gil, 2016, p. 78); evaluation by type (Gil, 2016, p. 48) | No norm gives a number, or imported targets would not fit the context |
| Negotiation | What the people affected accept as adequate | Thresholds set in charrettes (Lima et al., 2020, p. 520); participatory vision before the programme (Beirão, 2012, p. 85–87) | Legitimacy of the yardstick matters more than its precision |

The families combine, and most real formulations use two or three. Criteria for choosing [N]: what kind of
claim the formulation must sustain (a right, a quality, a safety level); who must accept the yardstick;
which data exist at the unit of decision; the scale of the question.

### 2.3 Generate

**Question.** What kind of proposal answers this problem, and which alternatives are worth comparing?

**Takes in.** The problem statement, above all the margin of action and the yardsticks read as
requirements; the existing city; evaluation results from earlier rounds.

**Hands on.** Alternatives, each recorded so that the indicators of the formulation can be computed on it
exactly as they were on the existing city. What "recorded" means depends on the object proposed [N]:

- a **design** is a changed state of the city. It occupies its own schema, with the structure of the
  urban-environment schema (Gil, Almeida and Duarte, 2011, p. 145–146) [F];
- a **rule** is a table in the design-process schema (Beirão and Duarte, 2018, p. 234) [F]. A rule has no
  form of its own: it defines a space of admissible forms (Beirão, 2012, p. 36–38, 250) [F]. To be
  evaluated it needs one or more states that it would permit, each in a schema like any design (Zhang and
  Schnabel, 2016, p. 33–34; Turkienicz, Gonçalves and Grazziotin, 2008, p. 80) [F];
- a **decision** (a perimeter, an order of priority, a list of units to relocate) is a selection or an
  attribute over objects that already exist. It adds no geometry.

With each alternative goes its *recipe*: the parameters and the sequence of rules that produced it, so that
it can be regenerated and varied (Beirão, 2012, p. 125) [F].

**Who decides.** The designer chooses the object of the proposal and which alternatives differ in structure.
Computation details them, varies them and keeps the determinate part of the problem updated at each move
(Harris and Batty, 1993, p. 195; Beirão, Nourian and Mashhoodi, 2011, p. 281) [F]. A proposal drawn by hand
is as valid as a generated one. The framework asks one thing of it, the record. A proposal may also come
first and force the formulation to adjust (Lawson, 2006, and Darke, 1979, both apud Beirão, 2012, p. 39)
[F].

**Families: the means of producing alternatives.**

| Family | How alternatives arise | Instances in the library | Fits when |
| --- | --- | --- | --- |
| Direct design | The designer draws; the system records and measures | Moura et al. (2018, p. 11.3, 11.6) | The problem is mostly indeterminate, or there are few alternatives |
| Parametric variation | The structure is fixed by the designer and parameters are explored | Beirão, Nourian and Mashhoodi (2011, p. 279–282); Beirão and Duarte (2018, p. 237) | The move-by-move reflective practice is to be kept and feedback must be immediate |
| Rule system | Rules transform a state step by step within a language | Shape and description grammars: City Induction's choice (Duarte et al., 2012, p. 80); generic grammars (Beirão and Duarte, 2018, p. 225) | The proposal must stay within a recognisable domain, or the product is itself a set of rules |
| Search and optimisation | An objective function selects among many candidates | Named as a possibility in Duarte et al. (2012, p. 98) and Beirão (2012, p. 125); inverse design (Koltsova, 2017, p. 90–91) | Objectives are few, computable and agreed. This is the family that tempts a closed loop (section 2.5, principle 5) |
| Many-agent simulation | The form results from many actors responding to a rule over time | Agent-based facility locator (Montenegro, 2015, p. 119–121); positioned by Duarte et al. (2012, p. 82) | The proposal is a rule or an incentive and others will build the form |
| Selection | A query, a threshold or a ranking picks existing objects | Perimeter of an intervention area (Cavalcante et al., 2022, p. 297, 299) | The proposal is a decision and changes no geometry |

Criteria for choosing [N]: the object proposed; how much of the problem is determinate (Dorst apud Beirão,
2012, p. 209); whether the alternatives must differ in structure or only in parameters (Harris and Batty,
1993, p. 195); who will produce the final form; whether the people who will discuss the alternatives can
follow how they came about. On the last point Montenegro (2015, p. 119–120) wants small changes of input to
give small changes of output, and a good solution that can be adjusted interactively, in place of an
optimum [F].

### 2.4 Evaluate

**Question.** What must be measured on each alternative so that it can be compared, and what does the
comparison say?

**Takes in.** The problem statement (indicators and yardsticks), the baseline, the alternatives.

**Hands on.** Written in the design-process schema (design analysis and evaluation outcomes in Gil, Almeida
and Duarte, 2011, p. 145–146):

1. the value of each indicator, per alternative and per unit of decision;
2. its distance from the yardstick;
3. its difference from the baseline, including the *cost of the change*: what the alternative removes,
   displaces or demolishes. This is a measure of the difference between a proposal schema and the
   environment schema, and no stage of City Induction asked for it [N]. Carvalho (2020, p. 97–98) is an
   instance: of two scenarios, one needs more than forty removals [F];
4. a comparison across alternatives, kept as a profile per criterion and not collapsed into one score
   (Gil, 2016, p. 80, on total scores during design) [F];
5. a record of the judgement: which alternative goes on, and which criteria or values were revised on
   seeing the results [N].

**Who decides.** Measuring is computed. Weighing the criteria and choosing is done by people, in discussion
(Nourian, 2016, p. 61, 111; Harris and Batty, 1993, p. 195) [F]. Impressions gathered from the people
involved are evaluation data and go to the same place; the essay's opening page already gives web
applications that role. Only part of what matters is ever measured, and discretionary judgement remains
even with a complete system (Moreira, 2018, p. 125) [F].

**Families: the aspect that is measured.** I group measures by the part of the city they read, which ties
the list to the ontology of chapter 2.

| Family | Reads | Instances in the library |
| --- | --- | --- |
| Configuration | The network of spaces as a graph | Space syntax: City Induction's choice (Duarte et al., 2012, p. 81); alternative configurational models (Nourian, 2016, p. 31–32) |
| Access | The network, the destinations and a distance held adequate | Reachability (Cavalcante et al., 2022, p. 299–301); share of plots within a travel time (Nourian, 2016, p. 314–315) |
| Density and form | Built volume, plots and network, aggregated by area | Spacematrix (Berghauser Pont and Haupt, 2023, p. 89, 96–97) |
| Visibility | Three-dimensional form seen from public space | Visibility, visual reach and compared perception indices (Moreira, 2018, p. 86, 89, 91) |
| Climate and physics | Form under sun, wind or water | Solar radiation on city models (Turkienicz, Gonçalves and Grazziotin, 2008, p. 80); retention volume (Moura et al., 2018, p. 11.3) |
| Use and mix | Activities on plots | Mixed-use index (Ye and van Nes, 2014, p. 97–98) |
| People | Who lives where, and their condition | Vulnerability index per building (Gandini et al., 2020, p. 3, 8) |
| Cost of the change | The difference between proposal and existing city | [N]; instance in Carvalho (2020, p. 97–98) |
| Stated judgement | What the people involved say about an alternative | Methods named in Gil and Duarte (2008, p. 258) |

Criteria for choosing:

- the measure must answer a criterion of the formulation; otherwise it is analysis without evaluation (Gil
  and Duarte, 2008, p. 261) [F];
- it must resolve at the unit of decision [N];
- it must be computable on a proposal. Outcome indicators that need surveys or monitoring cannot be (Gil,
  2016, p. 80, 91) [F];
- its cost decides its position: some measures update at each move, others wait for a separate, more
  extensive run (Beirão, 2012, p. 234, 240) [F];
- its unit should be readable by people who are not specialists (Nourian, 2016, p. 32; Gil and Duarte,
  2008, p. 262) [F];
- it describes what a form allows, and it does not predict what will happen there (Nourian, 2016, p. 67;
  Gil, 2016, p. 220–221) [F];
- a method does not transfer from one context to another without adaptation (Cardoso, 2007, apud Lima et
  al., 2020, p. 517) [F];
- no single method gives the whole picture, so measures are combined (Ye and van Nes, 2014, p. 98; Gil,
  2016, p. 94–96) [F].

### 2.5 Principles that cross the three questions

These six are what turns three stages into a framework. Each should be one paragraph in the chapter.

1. **The question is fixed; the theory and the border are choices.** Besides the open theory, where one
   stage ends and the next begins is decided case by case. Montenegro (2015, p. 122) left geometry and
   accessibility out of formulation because they belonged to generation [F].
2. **One measurement, three positions.** Before a proposal exists, on the existing city, measuring feeds
   the formulation (feedforward). On proposals, it feeds the comparison and returns to generation and to
   formulation (feedback). After the city changes, it monitors and opens the next cycle. Sources: Nourian
   (2016, p. 64); Gil (2016, p. 193, 223); Duarte et al. (2012, p. 95, 99) [F]. The reading of the existing
   city can also feed generation directly: types found in existing fabric become patterns for new design
   (Gil, 2016, p. 111) [F].
3. **Every yardstick has a role and a source, and both are recorded.** Gil (2016, p. 78) separates reference
   values, which come from comparable cases, from targets, which come from a normative vision [F]. I add a
   third role, the *floor*: a minimum every unit must meet, which classifies units where the other two rank
   alternatives [N]. A value is judged against places of the same kind and at the scale of the question
   (Gil, 2016, p. 48), and it should carry its evidence (Gil, 2016, p. 225) [F]. Yardsticks are negotiated
   and move when proposals are seen (Beirão, 2012, p. 42; Berghauser Pont and Haupt, 2023, p. 207) [F]. In
   the database this means a source field on each value and a version on each formulation [N].
4. **Cycles nest, and any question may open one.** Over time and over scale (Duarte et al., 2012, p. 101);
   inside a single design move (Beirão, 2012, p. 111); in no fixed order (Lawson, 2006, apud Beirão, 2012,
   p. 39, 75) [F]. A consequence the chapter can state: what one cycle chooses becomes part of what the
   next one formulates [N].
5. **Computation takes the determinate part; judgement keeps the rest, and it has a place in each
   question.** In formulation, the choice of criteria and values. In generation, the choice of what kind of
   proposal and which structural alternatives. In evaluation, the weighing and the choice. Sources: Harris
   and Batty (1993, p. 195); Beirão, Nourian and Mashhoodi (2011, p. 281); Nourian (2016, p. 111) [F]. The
   loop between generating and evaluating is therefore not closed by the machine (Nourian, 2016, p. 62)
   [F]. This is chapter 1's "inform, not predict" carried into the process.
6. **The questions meet in the database, on the same objects.** Theories can differ by stage only if they
   speak of the same objects. Beirão (2012, p. 87) shows how tight the coupling is: what formulation
   outputs is what generation takes as its condition [F]. The environment schema is that shared vocabulary.
   Each theory adds attributes and tables to shared objects without duplicating them (Gil, 2016, p.
   221–222) [F], and the same object may need more than one representation along the process (Nourian,
   2016, p. 65, 93, 95) [F]. Everything a question produces is data with a link back: an alternative points
   to the formulation it answers, and a result points to its alternative, its indicator and its yardstick
   [N]. That chain is what lets a later cycle, or another participant, reopen a decision. It is also the
   point at which chapter 4 answers chapter 1's four requirements.

### 2.6 Which lessons of the theses earn a place

| Lesson | Verdict | Where |
| --- | --- | --- |
| Reference values vs. targets; values judged by type; evidence per value (Gil) | In | Principle 3 |
| Feedforward (Nourian); ex-ante and ex-post (Gil) | In | Principle 2 |
| Analysis is computed, evaluation is judged; no closed loop (Nourian) | In | Principle 5; Evaluate |
| Benchmarks caught in a circle with the programme (Beirão) | In | Principle 3 |
| The cycle inside each move; a proposal may open it (Beirão) | In | Principle 4 |
| Stage borders are choices (Montenegro) | In | Principle 1 |
| Shared object vocabulary; backbone with per-theory attributes (Beirão, Gil) | In | Principle 6 |
| Formulation in two phases, with participants (Montenegro) | In | Formulate |
| Generation yields a space of solutions; the plan as one instance (Beirão) | In | Generate, on rules |
| Outcome indicators vs. indicators computable on a proposal (Gil) | In | Evaluate, criteria |
| A good solution, adjustable, in place of an optimum (Montenegro) | In | Generate, criteria |
| Potential, not prediction (Nourian) | In | Evaluate, criteria |
| The 11-step design method (Beirão, 2012, p. 116–117) | Out | It is a method; it would close the scheme |
| OWL ontologies against the relational database (Montenegro) | Out of chapter 4 | Already in chapter 3 |
| The inventory of 45 patterns, LBCS, clustering mechanics, graph mathematics | Out | Detail of one instance |
| The pre-formulation "design machine 1" as a separate stage (Beirão) | Out as a stage | Folded into who decides |
| What each thesis failed to integrate | One short paragraph and a note | Closing section, as the reason for two of our moves |

## 3. How to think in it

### 3.1 The questions

A designer or researcher facing a new problem runs through these. They are the framework restated as a
checklist, and I suggest the chapter print them as a short list.

Formulate

1. What is at stake, and for whom?
2. About which object will something be decided? On which object can it be measured? How are the two
   related in the database?
3. What would count as adequate? For each criterion: which indicator, with what method and unit; which
   value; in which role (floor, target, reference); from which source.
4. What may change, who can change it, and what is fixed?
5. Measured today, where does the existing city stand?

Generate

6. Is the answer a rule, a design, a decision, or a combination?
7. By what means will alternatives arise, and in what do they differ?
8. How is each alternative written so that question 5 can be asked of it again?

Evaluate

9. Which measures can follow each move, which need a separate run, and which cannot be computed on a
   proposal at all?
10. Compared with what: the value asked for, the existing city, the other alternatives, comparable places?
11. What does each alternative cost in what it removes or displaces?
12. Who judges, and what goes back: an adjustment to the proposal, or a revision of the problem?

### 3.2 A precarious settlement, end to end

This is an illustration of the reasoning, built from the owner's problem statement. It reports no project.
The sources named show that each piece has been done somewhere in the group's work; the chain as a whole is
[N].

*First cycle, at the scale of the settlement. The question behind it is who stays as they are, who needs
works and who must move.*

- **Formulate.** Concern: habitability, the minimum conditions of a dwelling and of access to it. Unit of
  decision: the dwelling, or its lot. Several indicators are measured on the street segment (width, length
  of dead ends, distance to a wide street) and others on the lot (coverage, open area), so the relation
  between segment and lot must exist in the database (Lima et al., 2020, p. 519–520) [F]. Yardstick: floors,
  taken from the upgrading literature (Bueno, 2000, apud Lima, 2017, p. 77–78) and adjusted with residents,
  who see how many dwellings each candidate value leaves below it (Lima et al., 2020, p. 520) [F]. So two
  sources, norm and negotiation, and one role, the floor. Margin of action: street geometry may change,
  dwellings may be removed, areas where building is forbidden are fixed (Lima, 2017, p. 201) [F]. Reading:
  the indicators on the existing settlement. Units above every floor form the first group.
- **Generate.** For the units below a floor, alternatives of minimal works: widen this street, open that
  connection (the categories in Lima, 2017, p. 190, 192) [F]. Object: designs. Each alternative carries a
  decision, the dwellings removed to make room. Each occupies its own schema.
- **Evaluate.** The same indicators on each alternative, at the same unit. Then the cost of the change: how
  many dwellings each alternative removes. Units that pass the floors under some alternative form the
  second group. Units that pass under none, or that lie in the fixed areas, form the third. How many
  removals are acceptable for how many units brought above the floor is not computed. It is discussed, with
  the map and the counts in view.

The three-group map is thus the *result* of this cycle, and it is a decision. It formulates three further
cycles, each with another object:

- for the first group, a **rule**: parameters per urban tissue such as minimum lot, minimum open area and
  number of storeys (Lima, 2017, p. 208–210) [F]. It is evaluated on the states the rule would permit,
  against the same floors, so that the regulation cannot push the units it protects back below them;
- for the second, a **design**, at the scale of the street and the block, with its own finer criteria;
- for the third, a **decision** on where to resettle, whose formulation is about what the move must not
  take away, such as access to the destinations the household uses today [N].

What the example shows: a formulation that contains a cycle; three kinds of proposal for one problem; the
same measure used as reading and as evaluation; a yardstick with two sources; a change of scale between
cycles; the place where judgement enters.

### 3.3 Heritage ambience, in short

Run in the same order, to show what changes when the proposal is a rule.

- **Formulate.** Concern: the relation between a listed building and its surroundings. Criteria: visual
  access from public space, and balance between what the observer receives from the building and from its
  neighbours (Benedikt, 1979, apud Moreira, 2018, p. 83, 86) [F]. Unit of decision: the lots around the
  building. Which lots count as "around" is not known in advance and is one of the things to be decided.
  Yardstick: no norm gives a number, so the reference is the present state or a comparable setting, and the
  target is set by the heritage body. Source: comparable cases and negotiation. Role: reference.
- **Generate.** Object: a rule on the form of the surroundings, plus a decision, the perimeter. A rule has
  no single form, so each alternative rule is given a state, the surroundings built to the maximum the rule
  allows (Moreira, 2018, p. 121, as future work) [F].
- **Evaluate.** The three indices on each state, compared with the present (Moreira, 2018, p. 86, 89, 91)
  [F]. The lots whose replacement moves the indices are the ones that compose the surroundings. Here
  evaluation produces the perimeter, a proposal. Only some dimensions of ambience are measured, and the
  rest stays with the judgement of the actors (Moreira, 2018, p. 125) [F].

Two further contrasts, in a sentence each. In **risk**, the decomposition into hazard, exposure and
vulnerability (IPCC, 2014, p. 5) assigns the levers: works act on hazard, restrictions and relocation on
exposure, improvement of buildings on vulnerability, so the formulation already tells generation that the
answer will be mixed [N]. In **comfort**, the measure is a simulation too slow to follow each move, so the
decision is where in the cycle evaluation can run, and whether a faster approximation is acceptable (Passos
Filho and Cardoso, 2019, n.p.; Beirão, 2012, p. 234) [F].

## 4. Chapter structure

### Option A (recommended): proposition first, lineage last

Seven sections. PT titles are suggestions.

1. **Três perguntas e um banco.** States the proposition of 2.1 in our voice, in the first paragraph. Says
   in one sentence that it starts from the City Induction cycle shown in chapter 2 and that the
   generalisation is ours. Names measuring as the operation the three questions share. Ties the three
   questions to the six planning steps of chapter 1. The open-cycle figure moves here. Sources: Duarte et
   al. (2012, p. 79–83, 101); Lawson (2006, apud Beirão, 2012, p. 39, 75); Gil and Duarte (2008, p. 261);
   Moreira and Andrade (2018, p. 12009–12011).
2. **Formular: o enunciado do problema.** Claims: formulation frames and reads; it delivers a statement
   with seven parts; the yardstick is negotiated with its consequences visible; theories differ by where
   the statement of adequacy comes from. The pattern language enters as the repertoire family, with the
   fact that the built formulation used norms. The problem types the owner listed stay as short examples of
   the first choice, as now. Sources: Rittel and Webber (1973, apud Batty, 2007, p. 25); Duarte et al.
   (2012, p. 88–89, 96); Gil (2016, p. 48, 78); Montenegro (2015, p. 73–74, 119–121, 163–164); Gil and
   Duarte (2008, p. 258–259); IPCC (2014, p. 5).
3. **Gerar: regra, desenho, decisão.** Claims: the object proposed defines what "recording an alternative"
   means; a rule is evaluated on the states it permits; the means of producing alternatives is a second
   choice; a hand-drawn proposal is legitimate; a proposal may come first. Sources: Gil, Almeida and Duarte
   (2011, p. 145–146); Beirão and Duarte (2018, p. 225, 234, 237); Beirão (2012, p. 36–38, 39, 125, 250);
   Zhang and Schnabel (2016, p. 33–34); Harris and Batty (1993, p. 195).
4. **Avaliar: medir, comparar, julgar.** Claims: evaluation is measurement plus yardstick plus judgement;
   what it writes back, including the cost of the change; families of measures by the aspect of the city
   they read; criteria for choosing and combining. Keeps the current paragraphs on Gil and Duarte (2008),
   Spacematrix, reachability and Ye and van Nes almost as they are. Sources: those, plus Nourian (2016, p.
   32, 61, 67, 111); Gil (2016, p. 80, 91, 94–96); Beirão (2012, p. 42, 234, 240).
5. **O que atravessa as três perguntas.** The six principles of 2.5, a paragraph each. Sources as listed
   there. This section absorbs the current sentences on negotiable performance (Berghauser Pont and Haupt,
   2023, p. 207) and on the determinate and indeterminate parts (Beirão, Nourian and Mashhoodi, 2011, p.
   281).
6. **Diante de um problema novo.** The twelve questions, then one worked example in running prose (the
   settlement), written as a hypothetical and carrying only the notes for the theory it uses. Ends by
   saying that the list of problems, proposals and measures stays open.
7. **O que vem do City Induction, e o que muda.** Three short paragraphs. What we keep: the three questions
   and the cycles. What we change, four moves: the database, in place of the ontology, is where the stages
   meet; the yardstick is placed in formulation; measuring is one operation in three positions; the range
   of problems and proposals is wider. What stays undemonstrated: in the sources no tool ran the cycle
   across modules, and our scheme is a way of organising the work, with support that is piecewise. Closes
   on chapter 1's four requirements. Sources: Montenegro (2015, p. 17, 139, 159); Beirão (2012, p. 31, 239,
   242, 243); Gil (2016, p. 46); Beirão, Montenegro and Arrobas (2012, p. 1127, 1131).

What it costs. Length: about twice the current body, which puts the chapter slightly above chapters 1 and 2.
Sections 2 to 4 are mostly rewritten; about a third of the current paragraphs survive in place. The
paragraph that glosses City Induction's three theories leaves the opening. Section 6 comes close to the
owner's "no cases" rule and needs the owner's ruling (question 2 below).

### Option B: light inversion of the current chapter

Keep the current five sections and their length. Rewrite the opening so that the proposition comes first.
Open each stage section with question, product and decider, and turn City Induction into one clause and a
note. Rename "Um esquema aberto" and fill it with principles 2, 3, 5 and 6. No checklist, no worked example,
no lineage section.

What it costs. The owner's second and third questions ("what theories can they reach", "how to think in
this framework") get a thin answer: no room for the families with their criteria, none for the procedure.
The two choices per question collapse back into one list, so diagnosis point 4 is only half fixed. The
promises in chapters 2 and 3 have to be reworded, because nothing in chapter 4 would examine what was
demonstrated. It is about a third of the work of option A.

### Recommendation

Option A. The request is for a framework and for a way of thinking in it, and B delivers the first without
the second. If length becomes a concern, section 6 can later move to a page of its own with one worked
example per problem type. I would not start there: the essay is announced as four chapters, and the
procedure is what proves the framework is usable.

Order of the stage sections. I propose formulate, generate, evaluate. The current order puts evaluation
second because it carried the yardstick. With the yardstick in formulation that reason is gone, and reading,
the measurement that comes before any proposal, is now inside formulation.

### What moves between chapters

- **Chapter 2 receives** the paragraph that glosses the three theories of City Induction (pattern language,
  shape and description grammars, space syntax), placed under the figure "Formular, gerar, avaliar", whose
  caption already says each phase rests on a theory. The cross-link to the Carcará essay does not travel
  with it (see "To remove" below).
- **Chapter 2 and chapter 3 keep** their forward references; section 7 of option A honours them.
- **Chapter 3 stays** faithful to Gil, Almeida and Duarte (2011). The three things the framework asks of the
  process schema beyond that source (a source per yardstick, a version per formulation, a record of the
  choice) are stated in chapter 4, principle 6, as ours.
- **Chapter 1 gives** two anchors that chapter 4 now uses explicitly: the six planning steps and the four
  requirements. No text changes there.
- **Nothing returns** from the sections cut on 2026-12-11 (platforms, tools).

### To remove, under the tool-neutral ruling

- **Chapter 4, line 37 of the current file**, the last sentence of the theories paragraph: "A ideia de
  padrão volta no ensaio do Carcará, em [O código lido por padrões](../../tools/carcara/ensaio/a-logica/#o-código-lido-por-padrões)."
  It is the only mention of Carcará in the chapter. Delete it; if the reverse link is wanted, it goes on the
  Carcará page, pointing to chapter 4.
- **No product names in chapter 4.** The current text has none for the database, the GIS or the modeller,
  and the rewrite keeps it so: "banco compartilhado", "SIG", "modelagem paramétrica", never a brand. The
  sources that happen to work on a given platform are cited for what they say about the process, and the
  platform is not named.
- **No argument from platform precedent.** The reader notes and the kb cards record that one of the
  generation prototypes ran on the same platform Carcará extends. That observation is not used anywhere in
  the framework and should not enter the chapter.
- **Figures.** No branch, pill or legend entry for any tool in `opencycle` or in the new read-and-write
  figure. The bands of the new figure are kinds of schema, and the actors above them are the three
  questions; no application is drawn.
- **Outside chapter 4, for the owner to rule on.** `approach/index.mdx` carries the one other mention in the
  essay ("O [Carcará](../tools/carcara/) é uma das ferramentas que trabalham dentro dela."). Under "any
  bridge belongs outside the Abordagem essay" it would go as well. I did not touch it; chapters 1 to 3 have
  no mention.
- **Bridge to add elsewhere, not here.** One sentence on the Carcará pages saying which of the framework's
  operations the tool serves and linking back to chapter 4. That is a change to the Carcará section, out of
  this report's scope.

## 5. Figures

To be done one at a time, text first. In order of need:

1. **`opencycle` (existing; change and move).** It becomes the figure of section 1. Three changes, all in
   labels: (a) each stage's pills name things of one kind. Formulation now mixes a theory with two problem
   concepts and generation mixes a mechanism with two objects. The cheapest coherent set is problem
   concepts for formulation ("programa", "habitabilidade", "risco", "…"), objects for generation ("regra",
   "desenho", "decisão", "…") and families of measure for evaluation; (b) each link between a stage and the
   database carries the name of what the stage writes ("enunciado", "alternativas", "medidas"); (c) the
   legend entry "teoria possível" becomes "escolha aberta". The triangle, the dashed branches and the pills
   stay as the owner tuned them.
2. **New figure: what each question reads and writes.** The framework's own figure, and the continuation of
   chapter 3's data-model figure. Three horizontal bands for the three kinds of schema (urban environment;
   design process; one schema per proposal). Above them the three questions. Arrows down are writes, arrows
   up are reads. Formulate reads the environment and writes the statement and the baseline in the process
   band. Generate reads the environment and the statement and writes a proposal schema, or a rule table in
   the process band. Evaluate reads a proposal, the baseline and the yardstick, and writes results in the
   process band. One outer arrow: the alternative that is chosen and built becomes the environment of the
   next cycle. That last arrow is an interpretation, as recorded in `12-cycle-figure-sources.md`, and the
   caption must say so. It belongs in section 5, at principle 6.
3. **Optional small figure: one measure, three positions.** A strip with before, during and after, the same
   indicator under each, labelled reading, evaluation and monitoring. Only if principle 2 does not read
   clearly in prose.
4. **`cycle` (chapter 2), `planning` (chapter 1), `datamodel` (chapter 3): no change.** `cycle` remains the
   City Induction reading, which is what lets chapter 4 leave it behind.

## 6. Risks, open questions, sources to fetch

### Risks

- **Catalogue by another route.** Three tables of families can read as the list the owner wants to avoid.
  In the chapter each family should be one sentence with its criterion, and the tables stay in this record.
- **Thin support for some families.** Search and optimisation, many-agent simulation and stated judgement
  rest on one or two pages each, several with status `reader`. Either they are named as open slots without
  claims, or the sources below are read first.
- **The design-methods canon is all second-hand.** Lawson, Darke, Schön, Dorst and Rittel and Webber are
  cited apud. A chapter that proposes a methodological framework will be read against them and against
  geodesign [fetch], whose framework is also a set of fixed questions with open methods. The chapter needs
  one sentence that places ours beside it. My reading, to be confirmed at the source: ours comes from the
  design-generation lineage, makes the products of each question tables in one shared database, and treats
  measurement as one operation in three positions.
- **Excerpts to re-check before any MDX.** Duarte et al. (2012, p. 95), evaluation at three moments; Gil and
  Duarte (2008, p. 258–259), formulation sets performance targets; Gil, Almeida and Duarte (2011, p.
  145–146, group names; p. 148–149, what the tool does at each stage); everything from Nourian (2016);
  Gil (2016, p. 80, 91, 111, 193, 223). Beirão (2012) has an unresolved page-offset conflict on its card
  (PDF − 2 against PDF − 1).

### Open questions for the owner

1. **Three questions, with measuring as a shared operation, or a fourth stage?** I argue for three. If
   reading should be visible for teaching, the alternative is to name "medir" in the figure and keep three
   stages.
2. **The worked example in the chapter.** Written as a hypothetical with theory notes only, written with
   citations to the group's work, or moved to a page of its own? The 2026-12-11 rule was no case citations
   and no statement of what is developed.
3. **The three-group classification as the result of a first cycle, and no longer as a formulation.** This
   changes a sentence of the owner's own problem statement. Accept?
4. **Additions to the process schema** (source per yardstick, version per formulation, record of the
   choice, cost of the change as a measured difference). State them in chapter 4 as ours, or leave them
   out until they exist in a database?
5. **Order of sections** (formulate, generate, evaluate) and the move of the City Induction theories
   paragraph to chapter 2. Accept both?
6. **What to call it, and how much to claim.** The current text says "um esquema de pensamento, mais do que
   um método"; the request says methodological framework. I suggest "esquema" in the running text and
   "quadro metodológico" once, in the lede, with one sentence in section 7 saying that the scheme has not
   been run end to end. Agree?

### Sources to fetch

Not in the library, or present only apud. Listed from my own knowledge of the field; titles and dates are to
be confirmed, and no page from them may be cited until they are read.

Design process and problem framing

- Lawson, *How designers think* (4th ed., 2006). Now apud Beirão (2012).
- Darke, "The primary generator and the design process", *Design Studies* (1979). Now apud Beirão (2012).
- Schön, *The reflective practitioner* (1983); Schön and Wiggins, "Kinds of seeing and their functions in
  designing", *Design Studies* (1992). For see-move-see.
- Dorst and Cross, "Creativity in the design process: co-evolution of problem-solution", *Design Studies*
  (2001); Dorst on determined and underdetermined design problems. Now apud Beirão.
- Rittel and Webber, "Dilemmas in a general theory of planning", *Policy Sciences* (1973). Now apud Batty.
- Alexander, *Notes on the synthesis of form* (1964): the problem as a list of misfits between form and
  context, an earlier formulation theory by the author of the pattern language, close to the floor-based
  family. Alexander et al., *A pattern language* (1977), now apud Duarte et al.
- Simon, "The structure of ill-structured problems", *Artificial Intelligence* (1973).

Frameworks to position against

- Steinitz, *A framework for geodesign* (2012): six questions with their models, from representation to
  decision. The nearest established relative of what is proposed here.

Evaluation in planning, and weights

- Lichfield, Kettle and Whitbread, *Evaluation in the planning process* (1975); Hill, "A goals-achievement
  matrix for evaluating alternative plans", *Journal of the American Institute of Planners* (1968). For
  ex-ante and ex-post evaluation and for criteria trees outside City Induction.
- A multicriteria source for weights (Saaty on the analytic hierarchy process; Malczewski on GIS and
  multicriteria decision analysis), if the chapter says anything on weighting.
- Gil and Duarte (2013), review of sustainable urban design evaluation tools, *Proceedings of the ICE:
  Urban Design and Planning*. Already an open item: missing from Zotero.
- Montenegro and Duarte (2008): title and venue to confirm; read only in the annex of Montenegro (2015).

Theories named in the chapter and now cited apud

- Hillier and Hanson, *The social logic of space* (1984). Stiny and Gips (1972); Stiny (1981). Benedikt,
  "To take hold of space: isovists and isovist fields", *Environment and Planning B* (1979).

Problem types

- Bueno (2000) and Samora (2009), on upgrading parameters and habitability, now apud Lima (2017).
- Cardoso (2007), space syntax adapted to informal settlements, now apud Lima et al. (2020).
- IPCC, Sixth Assessment Report, Working Group II (2022), to check whether the framing of risk as hazard,
  exposure and vulnerability was restated.
- The Brazilian thermal-performance standard on bioclimatic zoning, now apud Passos Filho and Cardoso
  (2019); the year on the card needs checking.
- Sevtsuk and Mekonnen (2012), urban network analysis toolbox, now apud Lima et al. (2020).
- A source on form-based codes beyond Zhang and Schnabel (2016), if regulation of form becomes a full
  family.

## 7. Owner decisions (2026-12-11)

- Option A implied (worked example and section order accepted).
1. Three questions vs. fourth stage: owner asked for a fuller explanation (given in chat; recommendation: three questions, "medir" named as the shared operation).
2. Worked example: keep it hypothetical, notes for theory only.
3. Three-group habitability classification as the result of a first cycle: accepted.
4. Schema additions: develop and evaluate. Done in `06-ch4-schema-additions.md`.
5. Order formulate, generate, evaluate; City Induction theories paragraph moves to chapter 2: accepted.
6. No sentence saying what is not done or not demonstrated, anywhere in the chapter. Everything is stated as proposition; future work is in development and statements of absence would date the chapter. Option A section 7 keeps "what we keep / what we change" and drops "what stays undemonstrated" and the sentence that the scheme has not been run end to end.
