# Claims: City Induction / CItyMaker design lineage of CIM

Purpose: page-cited claims for the essay pitching CIM as a data-centred design-support process (relational DBMS as interoperability node, city-specific ontology, formulation-generation-evaluation, DBMS + GIS + CAD/visual programming).

Conventions
- Page numbers are PRINTED page numbers unless stated. Where the printed page differs from the PDF page, the offset is given in the reference line.
- Tags: T1 CIM definition/purpose vs BIM/CityGML; T2 database as backbone; T3 city ontology; T4 design process (formulation-generation-evaluation); T5 architecture DBMS+GIS+CAD+VPI; T6 planning context.
- All claims are paraphrases. Verbatim quotes are marked with quotation marks (max 2 per source, short).
- Source keys are the Zotero storage folder keys used in the brief (1 to 10 numbering kept).

---

## S1. DJR6M2GR — Gil, Almeida & Duarte 2011

Gil, J., Almeida, J., & Duarte, J. P. (2011). The backbone of a City Information Model (CIM): Implementing a spatial data model for urban design. In *Respecting Fragile Places, Proceedings of the 29th eCAADe Conference* (City Modelling session), Ljubljana, pp. 143-151. No DOI printed. Printed page = PDF page + 142.

- T1: CIM is framed as the urban counterpart of BIM, "something equivalent" for urban design; it would extend GIS-as-decision-support (planning) by integrating it with CAD so it becomes a design-support tool, not only an analysis tool (p. 143).
- T1/T2: The paper's central claim: "a spatial database that becomes the backbone of a City Information Model (CIM)", integrating formulation, design and evaluation into one urban design support system (p. 143, abstract).
- T6: Urban design faces five integration challenges: many stakeholders; analysis and evaluation inside a performance-based process; managing outputs of every design stage; access to information from varied sources and formats; managing very large volumes of information for different users (p. 143).
- T2: Why a spatial database fits: different user roles with differentiated access; a platform to which many design and analysis tools connect; geometry and attributes stored together; import of many data, image, GIS and CAD formats; local or remote network access; efficient selective queries on very large data; one central repository that avoids duplication and keeps one current version (p. 144).
- T2: A database still needs a data model configured for the kinds of information, methods and user roles of urban design; the infrastructure alone does not suffice (p. 144).
- T1: On CityGML (OGC): it is the most comprehensive urban data model but follows a logic aimed at data exchange and 3D visualisation, structured by levels of detail for visualisation rather than design process; it goes into building components and interiors that urban design barely needs. Quote: "strongly oriented towards data exchange and 3D city model visualization" (p. 144).
- T1/T3: Other urban data models (e.g. Koshak & Flemming 2002; Hamilton et al. 2005) serve retrieval, analysis and visualisation of existing information but lack design-process content such as regulations, development constraints, benchmarks and multiple design proposals (p. 144).
- T3: The data model has two knowledge domains: the urban environment (descriptive: landscape, built, mobility networks, boundaries, information systems) and the design process (prescriptive/analytic: zones, axes, focal points, site and design regulations, site and design analysis, evaluation goals, evaluation outcomes). Groups derive from the City Induction urban ontology work (Beirão et al. 2009; Montenegro & Duarte 2009) (pp. 145-146).
- T2/T3: Implementation in the database: two schemas (urban environment; design process), and each design proposal gets its own schema mirroring the environment schema; the group prefixes name tables (e.g. ue_blt_buildings), so the ontology becomes the naming and structure convention of the relational schema; custom tables allowed per project or locality (pp. 145-146, Fig. 1, Tables 1-3).
- T2/T5: Platform: PostgreSQL with PostGIS, linked to AutoCAD Map 3D as the CAD/design platform; pilot data for four Randstad (NL) neighbourhoods (p. 147).
- T2: Practical case for the DBMS: merging tiles, deleting records and editing tables in a commercial GIS with shapefiles was too slow or failed; moving the data into PostgreSQL/PostGIS and using SQL cut some operations from 40 minutes to 4 (pp. 147-148).
- T2: Data preparation: mapping each source dataset's attributes and geometry onto the data model and reclassifying values (languages, classifications); missing attributes had to be derived, surveyed or dropped, which limits the analyses possible (p. 148).
- T4/T5: Proof-of-concept tool follows City Induction's three stages: formulation (project set-up, data load, walking distance, indicator weights), generation (new schema per proposal, design toolbars), evaluation (thematic maps, radar comparison of proposals, reference-case comparison, weighted scores) (pp. 148-149).
- T2/T5: Design choice: indicator calculations written as PL/SQL functions inside PostGIS to gain performance and keep processing independent of any user interface; the AutoLISP front end only sends SQL; charts built in Python with Matplotlib over psycopg (p. 149-150).
- T2/T6: Limits: using a spatial database in design still demands GIS/database expertise, so friendly interfaces are essential; data collection and preparation is hard; the model gives clearer requirements and ontology-based tools would help classification; automated translation to/from CityGML is feasible given the structure; local authorities are a good test case since they act in data collection, planning, evaluation and participation (p. 150). Formulation and generation modules were not yet integrated (p. 150).

---

## S2. MXUMWTBW — Duarte, Beirão, Montenegro & Gil 2012 (alt copy AXJUJGPQ exists; MXUMWTBW read)

Duarte, J. P., Beirão, J. N., Montenegro, N., & Gil, J. (2012). City Induction: A model for formulating, generating, and evaluating urban designs. In S. Müller Arisona et al. (Eds.), *Digital Urban Modeling and Simulation* (CCIS 242, pp. 79-104). Springer. No DOI printed in the PDF. Printed page = PDF page + 78. (Gil 2011 cites it as forthcoming 2011.)

- T4: Three sub-models: formulation (programme from context, based on Alexander's pattern language), generation (urban plans matching the programme, Stiny's shape and description grammars), evaluation (analysing, comparing and ranking alternatives, from Hillier's space syntax plus sustainable-urban-form theory) (p. 79, abstract; pp. 82-83).
- T3/T2: A common urban space ontology "guarantees the syntactic and semantic interoperability among the three sub-models" (p. 79, abstract); it is used to structure and codify information in a GIS that is the kernel of the implementation, with CAD building 3D models from the GIS content (pp. 79, 81-83).
- T5: Architectural statement of the platform: GIS as core, CAD as 3D constructor from GIS data, noting that tools such as AutoCAD Civil 3D already combine GIS and 3D CAD capabilities (pp. 81-82, 83).
- T3: Two ontologies: environment ontology (context, then context plus solution) and process ontology (the development methodology); together they are the protocol through which the three modules communicate (p. 84).
- T3: Environment ontology has five main classes/sub-ontologies: Networks, Blocks, Zones, Landscapes, Focal Points, the last partly inspired by Lynch's elements; "systems" are autonomous semantic units (e.g. street network inside Networks); systems divide into object classes, object types, dimensional parameters and qualitative attributes; each system encodes a particular way of understanding cities, e.g. "city as a street system" (pp. 84-85).
- T3: Street system example: Axial Network, Transportation Network, Street Nomenclature (cultural names such as boulevard), Street Descriptions and Street Components; the ontology records cultural and functional readings of the same street (pp. 85-86, Fig. 3).
- T3: The process ontology covers pre-design, design and post-design stages, data types and participants; its formulation part is expressed with taxonomy/partonomy/mereology relations (p. 86).
- T3/T4: Reasons given to build the ontology: shared understanding of information structure across people and software, reuse of domain knowledge, explicit assumptions, separation of concept knowledge from operations knowledge; building an ontology is formally equivalent to building a description grammar (p. 90).
- T2/T4: Generation module: the input database is conceived as interactive and dynamic, updated by the designer and by generated outputs, because not all data is known at the start and design proceeds in phases (guidelines, grids and networks, urban units, public-space details) (p. 93).
- T5/T4: Generation module summarised as a rule-based CAD environment linked to a GIS environment; benefits: fast generation and design exploration, export of plans to a geo-referenced GIS context for assessment feedback, output data that supports reflective exploration (p. 95).
- T4: Evaluation applies in site/context analysis, vision evaluation and post-implementation monitoring; this module targets early design, assessing performance potential of alternatives against sustainable urban development principles (p. 95).
- T2/T3: The designs to be evaluated are stored in a spatial database holding geometry plus attributes, whose structure is defined by the shared ontology (p. 97); evaluation outputs (large volumes of indicator values) are stored in the project spatial database and can drive the generation module, e.g. optimisation (p. 98).
- T4: Evaluation is not a rating applied at the end; it feeds back during early design with limited information and supports multi-stakeholder decisions (p. 99).
- T4/T6: The urban development process is not one formulation-generation-evaluation cycle but a composition of such cycles distributed over time and scale (p. 101).
- T6: Aims at a system for exploring design alternatives that supports dialogue among community members, town halls, financiers, designers, promoters and developers (p. 83; also pp. 82, 100-101).
- T1: Positioning against pure simulation: weak-AI approaches (cellular automata, agents, genetic algorithms) mostly simulate growth rather than serve as design tools; the project sits between strong and weak AI, aimed at exploration of alternatives (p. 82).

---

## S3. JMEKMECB — Beirão, Montenegro & Arrobas 2012

Beirão, J., Montenegro, N., & Arrobas, P. (2012). City Information Modelling: parametric urban models including design support data. Conference/proceedings paper, pp. 1122-1134 (continuous pagination; venue and proceedings title are not printed on the PDF; PDF page n = printed page 1121 + n). Cites Duarte et al. 2012 as forthcoming. Verify venue in Zotero before citing in full.

- T1: CIM is adopted "by analogy with BIM" and defined by its main idea: to "link a parametric model of an urban area with the data related with it" so one environment is both design and analysis, where urban spaces are measured, analysed and changed interactively (p. 1126, quotation 14 words).
- T1: Restates the definition at the end of the method: the approach "could be called CIM" because it correlates, on one interactive platform, an urban geometric model with data meaningful for supporting design decisions (p. 1131).
- T2: The database is "the central core of the process" and acts as the management centre; it stores both existing data and created (design) data in separate parts (p. 1127, Fig. 1).
- T5: Architecture (Fig. 1): PostgreSQL + PostGIS database; CAD (Rhinoceros) + visual programming interface (Grasshopper) form the parametric design interface; GIS (QGIS, 4CityPlan) is the analytical side; both CAD and GIS read from and write to the same DB; a calculation module in Grasshopper computes indicators from geometry (p. 1127).
- T5: Connection is made by the Slingshot components for Grasshopper, which run SQL queries; designs and indicators are written back as new tables, then readable again by GIS (p. 1128).
- T5/T4: Design patterns (after Woodbury): urban induction patterns (street, grid, square...), calculation patterns, generic patterns (filters, visualisers); designers extend or customise them in Grasshopper (pp. 1128, 1130).
- T4/T5: Seven-step method: GIS analysis and programme (4CityPlan); import to Grasshopper by thematic queries; design in Rhino with patterns; density indicators calculated live at district and island level; edits update indicators; export layouts back to DB/GIS; changes cheap after the first parametric model (pp. 1128-1130).
- T4: Evaluation is out of scope here but planned to integrate Gil & Duarte (2008), with "the database as the common denominator for interoperability" (p. 1131).
- T6: Context: contemporary urban design favours adaptable systems that accommodate change, acting as a negotiation protocol among agents (Ascher 2001); stakeholders' conflicting interests are discussed using a parametric model that exposes density and an infrastructure maintenance tax example (p. 1123).
- T6/T4: Design is a non-linear negotiation of analysis, synthesis, evaluation (Lawson) and incremental "see-move-see" (Schön); analysis therefore recurs throughout rather than occurring once; urban design emphasises this because cities are complex, futures unpredictable, many agents, and no objective best solution (pp. 1124-1125).
- T2/T5: The paper's aim: re-establish the intertwined role of analysis and synthesis, since GIS-based analysis tends to separate from synthesis; GIS and parametric platform sharing one database make that interoperability possible (pp. 1125, 1124).
- T5: Workshop lessons: qualities reported (analysis and synthesis integrated, one DB across software, easy changes); problems (slow Grasshopper at large scale, heavy with many components, DB tricky to set up); mitigations include querying only needed data and doing in SQL whatever the database does better (p. 1132).
- T2/T6: The database can sit on a remote server shared by a community for collaborative design or participatory events (p. 1132).
- T5: Conclusion: GIS-parametric integration is possible and efficient, and fits designers' reflective practice (p. 1133).

---

## S4. 8P9C9CH8 — Beirão 2012 (PhD, TU Delft)

Beirão, J. N. (2012). *CItyMaker: Designing grammars for urban design* (Doctoral dissertation). Delft University of Technology, Faculty of Architecture, Department of Urbanism; A+BE Architecture and the Built Environment 05/2012; 276 pp. No DOI printed. Printed page = PDF page - 1 (checked on chapter openings).

- T4: Urban design (incl. context and evaluation) is a negotiation of analysis, synthesis and evaluation in no fixed order (Lawson); in practice the three use separate procedures and tools, and synthesis should engage all three as much as possible; better integration of GIS and CAD tools and attention to data flow ("information support") improves results (p. 39).
- T5/T2: Analysis and design live in different software cultures: analysis tools in GIS, design tools in CAD; interoperability fails technically (topology and data-to-representation links) and methodologically (GIS data are queried not altered, designers want to alter) (p. 40).
- T6: Urban design differs from architecture: the object is a system of objects, shaped by many, often unknowable stakeholders; this adds unpredictability (p. 39 and note 2).
- T1: Distinguishes design-support tools (analysis, simulation) from design tools; simulation informs design but has different goals; density indicators are common currency among designers, stakeholders and municipal planners (pp. 27-29).
- T5: City Induction's idea: integrate CAD into a GIS environment to use existing urban-analysis tools directly with generative design tools; project has three modules: formulation (4CityPlan), generation (CItyMaker), evaluation (EvModule) (p. 29).
- T2/T3: §4.6: GIS problems named as data compatibility, relations between data kinds, keeping links during design operations, and CAD-GIS interoperability; all need shared representations; ontologies are the usual device, built as interoperability devices for data sharing (p. 77).
- T3/T1: Ontologies are by definition incomplete and evolve; weak top-level structure forces rebuilding while detail is easy to refine; CityGML is extensive but mismatches street classification work such as Marshall 2002, so a city-design ontology is not settled by a standard (p. 78).
- T2: CItyMaker needs three kinds of databases: existing data (context, regulations, standards), goals and requirements, generated data including a register of the design sequence (p. 125).
- T3: The design ontology is organised as thematic systems: street, built, property, natural, reference, public space, activity, detail (city character); relations between classes (primary/secondary) govern which patterns may apply and give inheritance and a layered structure (points/lines/polygons per class) that keeps output GIS-compatible (pp. 171, 173).
- T3/T5: The ontology stores definitions, measures and density goals used in data-based decisions; the parallel grammar structure by class and geometry type guarantees GIS-appropriate output (p. 173).
- T5: Survey of platforms (CityCAD, CityEngine, CityZoom, Civil 3D) against 11 criteria derived from "what a CIM should be" (ontology, regulations, context, programme formulation, design patterns, generative model, indicators, data-design interaction, visualisation, evaluation, API); none met all; API availability decided the choice (pp. 180-183).
- T5: Model A (AutoCAD, GIS-integrated, data stored in DB, heavy coding) vs Model B (Rhino+Grasshopper, easy to extend, real-time update, GIS only linkable, slow with heavy geometry) (pp. 222-223).
- T1: CIM is argued as BIM's analogue: BIM has an ontology of walls, windows, rooms; CIM has one of axes, streets, components, blocks, buildings, plots. "BIM is, in fact, the structure in question and as such the answer is yes" (p. 227). To meet BIM sceptics' complaint about early decisions, CItyMaker starts from axes, a GIS-native element (p. 227).
- T1/T3/T5: Recommendations for CIM development: (1) a GIS-compatible ontology of the urban design process (not only the environment) including base measurements for indicators; (2) generative features; (3) hide grammars, use urban-designer language via design patterns; (4) abstract, customisable patterns; (5) indicators captured from the model; (6) visible, queryable information; (7) reactive model; (8) selectable design moves; goals include compatibility with GIS and storing design-driven information in GIS (pp. 227-230).
- T6: Flexibility is the answer to complexity: design systems able to absorb change, support negotiation rather than top-down decision (p. 233).

---

## S5. PNFCK9NH — Montenegro 2015 (PhD, Lisboa)

Montenegro, N. F. S. de C. (2015). *CityPlan: Contributo para o desenvolvimento de uma metodologia e ferramenta computacional para apoio ao desenho urbano* (Doctoral thesis in Urbanism). Universidade de Lisboa, Faculdade de Arquitetura; advisor J. P. Duarte, co-advisor P. Urbano; July 2015, 2 vols. No DOI printed. In Portuguese; paraphrases below are in English. Printed page = PDF page.

- T1: Argues no urban model exists with BIM-like features for managing urban knowledge: BIM gained traction in CAAD because it combines databases with information on construction and design in an articulated set of standards, but no model of that kind exists specifically for managing urban knowledge (p. 40, fn. 46 defines BIM).
- T5/T4: A tool for urban planning/design must interoperate across stages: read local context from a GIS platform to formulate programmes, generate alternative designs matching the programme, evaluate them (p. 40). GIS were created for information-model-based design but are little used in the creative process (p. 40, after Gil et al. 2010).
- T5: Thesis sets CAD aside: CAD systems are drawing tools, not data tools, so the work centres on GIS and databases (p. 24, fn. 19).
- T3: Disagreement with relational DB/GIS taxonomy handling: GIS databases store categories as attributes with no semantics on relations and cannot be manipulated as data; changing taxonomy (e.g. LBCS vs CORINE land use) requires remodelling the database; the thesis proposes OWL computational ontologies so one application can load different vocabularies without reprogramming (pp. 25-26).
- T3: Two light-weight ontologies: process ontology (planning tasks: repository phase with strategies, regulations and context data; proposals phase with recommendations) and context ontology (physical and conceptual components); both serve as a consensual base to ease interoperability of formulation, generation and evaluation modules (pp. 71-74).
- T3: Architecture: knowledge separated from the application via OWL ontologies in three blocks (land use, workflow, population); fixed "Skeleton" ontologies plus user-defined ontologies that extend them, forming the TBox (pp. 90-91).
- T2: Integration proof of concept uses the PostgreSQL/PostGIS database already used by the other City Induction sub-models: the database serves as the bridge integrating the three submodels; original: "A base de dados atuará como a ponte da integração dos três submodelos do projeto" (p. 139; same text p. 192).
- T2: The shared database has four schemas (designprocess, evmodule, public, urbanenvironment); PostgreSQL 9.1 with PostGIS 1.5.3 is described as an open-source relational database (p. 193; schemas as in Gil et al. 2011).
- T2: Conclusion: CityPlan loads geographic data from PostgreSQL and uses it in ontology-based classification; integration needs substantial adaptation of existing data to ontologies but increases interoperability and flexibility (p. 159).
- T6: Planning context: planning is dynamic and must adapt to changing realities; efficient management of all available and projected information is needed to support planning actions; models are not universal, so tools must be flexible across realities (pp. 38-39).
- T4: Formulation model as Input (context, regulations, higher-level plans), Interpreter (the tool), Output (programmatic specifications) inside the wider discursive-grammar-inspired model of City Induction (p. 75).
- T4/T6: The process ontology's phases involve experts, politicians and community in discussion and interpretation, with provisional solutions returning for discussion (pp. 73-74).

---

## S6. 9FS3B5HC — Beirão, Montenegro, Gil, Duarte & Stouffs 2009

Beirão, J., Montenegro, N., Gil, J., Duarte, J., & Stouffs, R. (2009). The city as a street system: A street description for a city ontology. In *SIGraDi 2009* (13th Congress of the Iberoamerican Society of Digital Graphics), São Paulo, pp. 132-134 (only p. 133 shows a printed number; first and last pages inferred). No DOI printed.

- T3: Why an ontology: it is the common representation protocol that integrates formulation, generation and evaluation modules (p. 132).
- T3: A city ontology has sub-ontologies/systems for Networks, Blocks, Zones, Landscapes, Focal Points; systems are autonomous semantic units of a known domain; systems split into object classes, object types (with shape representation and shape description), parameters and attributes (p. 132).
- T3: The street system has five classes: Axial Network (compositional axes), Transportation Network (functional), Street Nomenclature (cognitive, common-language names), Street Descriptions, Street Components (profile components) (pp. 132-133).
- T3: Street names are cultural and language-dependent; they chose English vocabulary applicable to their European case studies, with additions possible later; objective was a consensual classification embedding common-language perception (p. 133).
- T3: The ontology is built to encode structures for designing, not to describe the urban environment faithfully; existent entities have existent representations, designs are constrained by embedded qualitative definitions within parameter ranges (p. 134).
- T3: Street Components decompose every street into a finite set of profile pieces, so any street is an arrangement of components with parameter ranges, leaving the designer freedom (pp. 133-134).
- T4: Shape-grammar rules operate on ontology objects to generate layered representations to be imported into a GIS topological representation for the evaluation module (p. 132).
- T4: Plan to detail external relationships between systems to represent real urban complexity without internal conflicts (p. 134).

---

## S7. KE53PYFV — Beirão & Duarte 2018

Beirão, J., & Duarte, J. P. (2018). Generic grammars for design domains. *Artificial Intelligence for Engineering Design, Analysis and Manufacturing, 32*(2), 225-239. https://doi.org/10.1017/S0890060417000452 (published online 2017). Read copy: folder 2HCVGE42 (15 pp.; folders LLHR6RZW, SN5B4PDS also hold copies); brief key KE53PYFV did not exist on disk. Printed page = PDF page + 224.

- T3: A design domain is defined by an ontology (objects, classes, attributes, relationships) complemented by a production system; "design domain" for urban design means the city as it is and as envisioned, including transformations under planning rules (pp. 225-226).
- T3: Urban ontology here has five systems: street, built, property, physical, focal points; each system is a way of seeing the city that can be analysed relatively independently (network analysis, morphology) (p. 226). (Differs in naming from S2/S6; see cross-source threads.)
- T3: Street system example: classes AN, TN, SN with SD/SC; street nomenclature depends on cultural and local planning definitions, so ontologies need local adaptation (pp. 226-227 and note 1).
- T4: A generic grammar is analytical, synthetic, regulatory and predictive; it is then specialised by choosing patterns, values and rule order, to a style or context (p. 225).
- T5: Geographic-information import patterns bring geometry and per-table data from the geographic DB into Grasshopper; query patterns map a table column (e.g. number of floors) onto the site, imitating GIS visualisation; filters replicate GIS queries (p. 233).
- T5: Implementation uses Rhinoceros + Grasshopper extended with Slingshot to talk to a Postgres DB connected to a GIS and an urban measures calculator (p. 233).
- T1/T5: CIM platform (Fig. 8) comprises DB, GIS, CAD, VPI and a measures/calculations unit; "CIM integrates into a single platform, urban design, and assessment tools" by analogy with BIM; existing context data are light grey, new design data dark grey (p. 237).
- T4/T5: Indicators (Berghauser-Pont & Haupt density measures) update in real time, giving immediate feedback and enabling regeneration of alternatives (p. 237).
- T4/T5: Parametric design interfaces were preferred over pure shape-grammar interpreters because they are interactive and fit Schön's see-move-see practice (p. 237).
- T1/T6: The CIM environment joins analysis, synthesis and evaluation in one environment; simultaneously design, simulation and decision-support platform and a dialogue instrument among stakeholders, keeping a record of alternatives and their assessments; it does not replace the designer (p. 238).

---

## S8. IL6TFUZC — Beirão, Nourian & Mashhoodi 2011

Beirão, J., Nourian, P., & Mashhoodi, B. (2011). Parametric urban design: An interactive sketching system for shaping neighborhoods. In *Respecting Fragile Places, Proceedings of the 29th eCAADe Conference* (Design Tool Development), Ljubljana, pp. 279-287. No DOI printed (ResearchGate cover page is PDF p. 1). Printed page = PDF page + 277 (from PDF p. 2).

- T6: Cities are complex, self-organising and non-linear; stakeholders and policies change; so inputs such as investment or functions shift, while relations between urban form elements can stay fixed; static blueprints that ignore process and time cannot serve regeneration (p. 279).
- T4/T5: Tool built on parametric design patterns in Rhinoceros + Grasshopper giving the designer live visual and numerical feedback (density indicators) on each move, keeping reflective practice (pp. 279, 281).
- T4: Design as Schön's see-move-see and Lawson's analysis-synthesis-evaluation; City Induction's formulation-generation-evaluation is "consistent" with these (p. 281).
- T4: Determinate parts of urban design problems (density indicators) can be computed and fed back continuously, undeterminate parts stay with the designer (Dorst) (p. 281).
- T5: Workflow with two input types, geometrical (site, main streets, focal points, grid types, floors) and data (goal indicators, programme, option switches, context adjustments), explored by parameters (p. 282).
- T5/T4: Indicators follow Spacematrix conventions: building intensity (FSI), coverage (GSI), network density (N), spaciousness (OSR); outputs include block-level regulations (pp. 284-285).
- T5: The system lacks geographic information of context: next step is integrating geo-referenced analysis and GIS; this is the gap that S3 later fills with the shared DB (p. 286).
- T4/T6: The result is a very empirical interface in which consequences of design moves appear in real time, supporting continuous exploration of alternatives (pp. 285-286).

---

## S9. 6A93SWEK — Gil & Duarte 2008

Gil, J., & Duarte, J. P. (2008). Towards an Urban Design Evaluation Framework: Integrating spatial analysis techniques in the parametric urban design process. In *Architecture in Computro, Proceedings of the 26th eCAADe Conference* (Section 06: City Modelling 1), Antwerp, pp. 257-264. No DOI printed. Printed page = PDF page + 256.

- T4: Evaluation module is driven by sustainable urban development principles, which set analysis criteria and benchmarks; it wraps the semi-automated loop between formulation, design and analysis (pp. 257, 263).
- T3: Names a unified urban planning ontology suitable for both analysis and design as a necessary first step, to share knowledge among models and tools and end separate jargons (p. 260).
- T1/T5: Section headings "CAD tools are not urban design tools" and "analysis tools are not urban design tools" (rendered with the not-equal sign in the original): CAD tools (AutoCAD, Microstation, Rhino, SketchUp, even BIM and Generative Components) do not specifically support parametric urban design; GIS does large-scale analysis and data management but is not simple or flexible enough for design; CityCAD, CityZoom show partial integration (pp. 260-261).
- T5: Design models are rich, flexible geometry; analytical models are simple, abstract, domain-specific and hard to change; parametric models share traits with analytical ones, so parametric urban design is a natural bridge (p. 261).
- T4: Analysis is distinguished from evaluation (section "Analysis not equal Evaluation"): analytical numbers acquire meaning only against a programme, regulations and benchmarks; evaluation needs quantitative output (to feed generation, reports) and qualitative output (visual feedback) (p. 261).
- T4/T6: The design process spans development vision and design outcome; formulation selects patterns and sets the programme with performance targets; evaluation gives constant feedback during generation (pp. 258-259, Fig. 1).
- T6: Sustainable urban development implies stakeholder dialogue, transparent process, vision, programme and measurable outcome; existing evaluation methods (SWOT, PERS, Spaceshaper...) do not intervene during design (p. 258).
- T6/T4: Diagrams must be "meaningful and operational" so designers can use them without expert intervention; proposal to borrow interaction design and serious games (p. 262).

---

## S10. F2PARV8H — Beirão, Mendes & Celani 2015

Beirão, J. N., Mendes, L. T., & Celani, G. (2015). O uso do CIM (City Information Modeling) para geração de implantação em conjuntos de habitação de interesse social: uma experiência de ensino. *Gestão e Tecnologia de Projetos, 10*(2), 101-112. https://doi.org/10.11606/gtp.v10i2.102564. In Portuguese; paraphrased in English. Printed page = PDF page + 100.

- T1: The CItyMaker name carries the acronym CIM; "like BIM", it aims to integrate urban design and analytical methods on one platform using georeferenced associated information (p. 105; also p. 104).
- T1: CIM (here) has the purpose to analyse, manage and design urban space and evaluate results as decision support for urban projects (p. 104; refs Montenegro, Beirão & Duarte 2011; Gil, Almeida & Duarte 2011).
- T4/T5: CItyMaker is a method plus tool set based on parametric design patterns coding typical urban-design actions; the plan is adjusted by changing parameters while urban indicators update in real time (p. 105). Platform: Rhino + Grasshopper (p. 104, fn. 1).
- T5: Tool set: urban design patterns (street, rectangular grid, filters, maximum height, open space/coverage distribution), data import pattern from a GIS database, analysis patterns (Spacematrix indicators) (p. 106).
- T2/T5: In the Campinas workshop the GIS data-import pattern was not used because the GIS database was incomplete; the needed data came in the CAD geometry model instead (p. 106). Useful as a caution on data-readiness.
- T4/T5: Students explored many variations before choosing a final solution, which the paper credits to the platform; measurements next to visualisation helped them perceive urban meaning quickly (p. 109).
- T4: Caution: measurement tools need methodological care in model building and interpretation of indicators in context (e.g. levels of aggregation); more theory teaching was needed (pp. 109-110).
- T5: The workshop showed that non-programmers could explore complex design spaces through visual parametric programming, combine analytical and design models, and justify solutions with analysis from geometric models (p. 110).
- T4: Pattern combination fixes the topological structure; a specific parameter assignment instantiates one solution in the space of the grammar; the set of patterns is a generic grammar (p. 110).

---

## Cross-source threads

### T1 CIM definition / design support vs BIM extension; critiques of BIM-to-city and CityGML
- Support for "CIM by analogy with BIM, but as design-support and not as data exchange": S3 (p. 1126, 1131), S4 (p. 227), S7 (p. 237), S10 (pp. 104-105), S1 (p. 143), S5 (p. 40).
- What the analogy means in these sources: BIM = an ontology of building parts (walls, windows, rooms) linked to data; CIM = an ontology of axes, streets, blocks, plots (S4 p. 227); both link a parametric/geometric model with design-relevant data (S3 p. 1126).
- Explicit critique of CityGML: S1 (p. 144: exchange- and visualisation-oriented, levels of detail unrelated to design, too much building detail); S4 (p. 78: classification mismatches such as streets). Both also see CityGML translation as a later compatibility step (S1 p. 150).
- Limits of generic CAD/BIM for urban design: S9 (p. 260-261: BIM listed among tools that do not support parametric urban design); S5 (p. 40: no BIM-like model for urban knowledge). S4 (p. 227) answers BIM sceptics on early design decisions by starting from axes.
- GAP: none of the ten sources explicitly criticises "extending BIM to the city / infrastructure" (IFC, infraBIM, digital-twin style CIM). The contrast with mainstream BIM-extended CIM must be argued by the essay itself, supported only indirectly by S1/S4 (CityGML) and S5/S9 (BIM and CAD not urban-design tools).

### T2 Database as backbone / interoperability node
- Strongest: S1 (pp. 143-150: requirements list, single repository, roles, PostgreSQL/PostGIS, SQL functions in the DB, 40-to-4-minute gain); S3 (pp. 1127-1128, 1131-1132: DB as central core, shared by CAD and GIS, remote shared server, SQL for heavy operations); S5 (p. 139 and 192-193: the DB as bridge across formulation, generation and evaluation; same four schemas); S7 (pp. 233, 237: import/query patterns, DB read/write).
- Supporting: S2 (p. 93, 97-98: input database dynamic; designs and indicators stored in a spatial DB shaped by the shared ontology); S4 (p. 125: three kinds of databases; p. 222: Model B can store in DB; p. 227-230: store design data in GIS); S10 (p. 106: DB import pattern unused because data incomplete).
- Disagreement/nuance: S1 and S3 treat the relational DBMS (PostGIS) as the node; S5 (pp. 25-26) criticises relational/GIS databases for treating categories as attributes without semantics and proposes OWL ontologies outside the DB, yet still uses PostGIS as integration bridge (p. 139). S4 Model B (p. 222) "lacks integration with GIS" and only links to a DB; S8 (p. 286) has no GIS or context data at all. So the DB-as-hub design is strongest in S1/S3/S7, and the hub was still a proof of concept in S5.
- Practical warnings: DB expertise and set-up difficulty (S1 p. 150; S3 p. 1132); data prep burden (S1 p. 148); data incompleteness (S10 p. 106).

### T3 City ontology
- Need for a city-specific ontology as common protocol: S2 (pp. 79, 84), S6 (p. 132), S9 (p. 260), S4 (pp. 77-78, 227-229), S5 (pp. 71-72), S7 (pp. 225-226).
- Why not an existing standard: S1 (p. 144) and S4 (p. 78) on CityGML; S5 (p. 26) on land-use taxonomies (LBCS, CORINE) differing by country.
- Class systems differ by source (note for the essay; do not present as one fixed list): S2 (p. 84) Networks, Blocks, Zones, Landscapes, Focal Points (Lynch-inspired, p. 84); S6 (p. 132) same five; S7 (p. 226) street, built, property, physical, focal points; S4 (p. 171) eight systems (street, built, property, natural, reference, public space, activity, detail); S1 (pp. 145-146) urban environment groups (landscape, built, mobility, boundaries, information) plus a separate design-process domain (zones, axes, focal points, regulations, analysis, goals, outcomes).
- Ontology is more than a description of the city: it contains design-process concepts and the base measurements for indicators (S4 pp. 227-228; S1 p. 145; S6 p. 134).
- Culture and language dependence of classes: S6 (p. 133), S7 (p. 227 note 1), S5 (pp. 24-26).
- Implementation disagreement: ontology as relational schema and naming convention (S1 pp. 145-146); as GIS-compatible class and layer structure driving a grammar (S4 pp. 171-173); as OWL TBox with Skeleton plus user ontologies outside the DB (S5 pp. 90-91). Also S2 (p. 90) uses Protégé-OWL for formulation rules.

### T4 Design process: formulation-generation-evaluation, patterns, grammars, evaluation
- Core scheme: S2 (pp. 79, 82-83, 101), S1 (p. 143, 148-149), S4 (p. 29), S5 (pp. 71-75), S9 (pp. 257-259), S6 (p. 132). Cycles, not a line: S2 (p. 101); non-linear analysis/synthesis/evaluation: S4 (p. 39), S3 (pp. 1124-1125), S8 (p. 281).
- Pattern language and grammars: S2 (pp. 80-83), S4 (pp. 170-171), S7 (pp. 225, 230), S10 (p. 105, 110), S3 (p. 1128), S8 (p. 280).
- Evaluation: S9 (pp. 257, 261: analysis is not evaluation, needs benchmarks and programme; quantitative and qualitative output); S2 (pp. 95-99: early-design evaluation, indicators in DB, not end-rating); S1 (pp. 148-149: indicators as DB functions, radar comparison, weighted scores); density indicators as design-time metrics: S3, S8, S7, S10, S4 (pp. 79-81).
- Partial coverage: formulation and generation were not integrated with the DB-backed evaluation at the time of S1 (p. 150); S3 states evaluation is not covered and is planned as an integration (p. 1131); S5 integrates formulation with the shared DB only as proof of concept (p. 139).

### T5 Architecture: DBMS + GIS + CAD + visual programming (Grasshopper)
- Complete statement of the architecture: S3 (p. 1127 Fig. 1) and S7 (p. 237 Fig. 8): DB (PostgreSQL/PostGIS) read by GIS and by CAD (Rhino) plus VPI (Grasshopper), indicators in a calculation unit, existing vs new data split; Slingshot as connector (S3 p. 1128; S7 p. 233).
- Rationale for combining rather than one tool: S4 (pp. 40, 181-183: GIS analytical vs CAD design, no platform meets all criteria, API decisive); S9 (pp. 260-261); S2 (p. 95).
- Role of Grasshopper: interactivity, easy customisation and real-time update (S4 p. 222; S3 pp. 1127, 1132; S10 p. 110; S8 p. 281; S7 p. 237). Limits: slow at scale, heavy with many components, no recursion (S3 p. 1132; S4 p. 222).
- Earlier iteration: CAD side was AutoCAD Map 3D / AutoLISP with PostGIS (S1 pp. 147-150; S4 Model A pp. 192-205 not read, pp. 222-223 summary).
- Alternative position: S5 dismisses CAD as a data tool (p. 24 fn. 19), focusing on GIS plus ontology.
- Fast exploration of alternatives: S2 (p. 95), S10 (p. 109-110), S8 (pp. 285-286), S7 (p. 237-238).

### T6 Planning context: continuous/iterative planning, design support data, stakeholders
- Adaptable systems and negotiation instead of fixed layouts: S3 (p. 1123), S4 (p. 233), S8 (p. 279), S5 (p. 38).
- Stakeholders: S1 (p. 143), S2 (pp. 83, 100-101), S3 (p. 1123), S4 (p. 39), S5 (pp. 73-74), S9 (p. 258), S7 (p. 238).
- Design-support data in the database: S1 (pp. 145-146: regulations, constraints, benchmarks, goals, outcomes belong to the data model), S4 (p. 125: goals and requirements database), S3 (p. 1127: existing vs created data).
- Public authorities and shared server: S1 (p. 150), S3 (p. 1132).
- Time and process: S8 (p. 279: static blueprints ignore process and time), S2 (p. 101: composition of cycles).
