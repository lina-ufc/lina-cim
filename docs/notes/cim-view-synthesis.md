# Eugênio Moreira's view of City Information Modeling (CIM): synthesis of five papers

> Synthesis of six papers by the author (Drive `CARCARA/_PRODUÇÃO ACADÊMICA` + Zotero), 2026-12-08. Working notes for the CIM site; definitions marked "synthesised" await the author's approval.

Prepared for the bilingual PT/EN site design. Language of report: English. Paper titles/terms kept in original language where useful.

## 0. Read status per paper

| Short name | Paper | Read fully? | Notes |
|---|---|---|---|
| **P2017** | Moreira & Cardoso, "Sistema integrado de modelagem da informação como método de representação da cidade" (chapter, AEAULP "A língua que habitamos", 21 pp) | Yes, all pages | Text layer drops every digit, so years were inferred from context and reference lists. Figs 1, 2, 3, 4 viewed as images. The year is not printed in the text. The 2020 paper cites a related 2017 Rede Lusófona de Morfologia Urbana paper, "Sistema integrado de modelagem da informação como suporte ao planejamento e ao projeto urbanos" (pp. 349-357). The two may be versions of the same work, so confirm which one to cite. |
| **P2018** | Moreira & Andrade, "Construção e Cidade: diferenças ontológicas na elaboração de um conceito de CIM" (ENANPARQ/Venanparq 2018, Salvador, 20 pp, PT/EN/ES abstracts) | Yes, all pages | Figs 1-5 viewed. This is the theoretical core. |
| **P2020** | Lima, Moreira, Farias, Freitas, "A data-driven approach to inform planning process in informal settlements" (SIGraDi XXIV, Medellín; Blucher Proc. pp. 516-521) | Yes, all pages | Figs 1, 2 viewed. Fig 3 (front-lot-line process) read from caption only. |
| **P2022** | "The use of visual programming interface for structuring a generic digital framework in a CIM workflow" (SIGraDi 2022 full-paper manuscript, blind-review version, 12 pp) | Yes, all pages | Figs 2, 3 viewed. This is the Carcará origin paper. Author names are suppressed in the manuscript. |
| **P2025** | Chaves, Ribeiro, Barreto, Moura, Moreira, "Zoning Tool: Scenario Generation and Evaluation of Urban Parameters in Brazil through Visual Programming" (SIGraDi 2025 manuscript, 6 pp) | Yes, all 6 pages (read as images; the PDF text layer is garbled) | **The manuscript is unfinished.** It stops at an empty §5 "Proof of Concept". It has no results, no discussion, no references list, and a strikethrough old title (tracked-change residue). Its citation "Moreira et al. (2023)" for the CIM framework is not among the five papers. |

| **P2022R** | Cavalcante, Cardoso, Moreira (listed as Carlos Eugênio Moreira de Sousa), Alexandrino, Fiuza, "City information modeling (CIM) applied to urban planning: the urban indicator of reachness" (SIGraDi 2022, UPC, Lima; 12 pp; English abstract, Portuguese body; work done in 2021) | Yes, all pages | Figs 1, 3, 4 viewed. Fig 2 (radius map) read from caption only. "R" = reachability. The English term in the paper is "reachness". |

Added after the first draft: P2022R is integrated in every section below.

---

## 1. Definition of CIM, the building-vs-city argument, and how the view evolves

### 1.1 Working definition (synthesised; no paper gives a one-line definition)

The author never states a single definition. Taken together, the papers imply this one:

> A **City Information Model** is an **open, incremental platform that integrates existing computational tools around a shared spatial relational database**. It represents the city through a **city-specific ontology** (not a scaled-up building ontology). It supports **description, prediction and prescription** inside a **continuous, feedback-driven planning process**. It serves as a **device for negotiation among stakeholders**.

Key anchors:
- P2018 abstract: the problem domain a CIM must address is description and prediction, plus support for creating *prescription* rules. It also asks who the subjects are and what activities they perform.
- P2018: the CIM should be "a platform of integration" for established and future ICTs, not a new tool replacing all existing software.
- P2022: information models are representations of portions of the real world through symbolic structures with their own ontology (Mylopoulos 1998; Guarino 1998).
- P2022: CIM is "a concept in dispute" (§2.1). The author positions himself against the BIM+GIS line and with City Induction.
- P2022R gives the most compact operational definition: CIM is essentially a **framework** (Beirão & Arrobas 2013, with Sousa 2018): a DBMS that feeds a GIS, plus a modelling interface made of CAD + VPI. The justification is that a GIS spatialises data but does not record design transformations and operations (Beirão & Cardoso 2018); a CIM does. Its intro opens with Khemlani's "digital model of the city able to simulate" and then moves to the framework reading.
- P2017 coins **SIMIC** (Sistema Integrado de Modelagem da Informação da Cidade). Footnote 2 says it was coined only to distinguish the work from Gil et al. 2011, and that "CIM" had become the generic term.

### 1.2 The building-vs-city ontological argument (P2018), step by step

1. **Information models formalise a knowledge domain through an ontology.** Guarino (1998) distinguishes the philosophical sense (a system of categories) from the engineering sense (an artefact: vocabulary plus assumptions about meaning). BIM's success rests on IFC, an open regional ontology for construction.
2. **The BIM→CIM analogy is inevitable but premature.** Before importing BIM concepts, one must ask what domain a CIM models. That domain is urban planning/urbanism. The author invokes Kuhn to argue that this is a paradigm break, not "normal science".
3. **Ground choice: General Systems Theory (Bunge 1977 via Vieira 2008).** A system is a set of aggregates ("things") plus relations, from which emerges a property of the whole that the parts lack.
   - Basic parameters: permanence, environment, autonomy (memory).
   - Evolutionary parameters: composition (quantity, quality, diversity, information, entropy), connectivity (cohesion), integrality (subsystems), structure, functionality, organisation, and the free parameter complexity.
4. **The city is a complex system, and the metaphor has changed.** The mid-century machine metaphor assumed equilibrium, cybernetic control, locational models and top-down plans. ICT-driven society (Ascher 2010; Castells 2007) pushes toward a biological metaphor, with cooperation, competition and self-organisation (Batty 2007, 2009). Durlauf's four traits (via Batty) apply: non-ergodicity, phase transition, emergence, universality.
5. **Planning domain.** The stages are problem identification, goals, generating alternatives, choosing, implementing, monitoring. They are informed by three scientific inputs (Webster 1993/1994): description, prediction, prescription.
   - Classic regulatory planning is linear, positivist and technocratic (Fig 1: a straight chain of six boxes).
   - Contemporary planning (Fig 2: all six stages interlinked in a ring) is continuous, non-sequential, driven by feedback. The plan is a *device* for explanation, discussion and negotiation, with multiple representations.
   - Planning is political, not neutral (Souza 2013). Klosterman (1997, in fn. 2) warns that technical language hides political choices in data and analysis.
6. **Requirements for a CIM** (a "mosaic"):
   - supports collaborative design, social interaction and community debate;
   - transparent processes;
   - exploits the data flood (data mining, remote sensing, crowdsourcing) for sustainable and resilient scenarios;
   - hosts research (new simulations, data, workflows);
   - handles poorly structured problems;
   - is an open, incremental system and an integration platform.
7. **Critical reading of CIM prototypes → two groups.**
   - **(A) Own regional ontology from the planning domain.** City Induction (Duarte et al. 2012), with Lynch-based classes (networks, blocks, zones, landscape, focal points) and a three-phase method:
     - formulation: pattern language;
     - generation: discursive grammars;
     - evaluation: space syntax and other sustainable-form theory.
     Related work: Gil et al. 2011 (PostgreSQL + AutoCAD Map 3D); Beirão 2012 (CityMaker, with Rhino + Grasshopper in place of the GIS/CAD); Beirão & Duarte 2018 (generic grammars).
   - **(B) Reuse of existing ontologies, IFC + CityGML.** Examples: Kang & Hong 2018, Chognard et al. 2018, Jusuf et al. 2017, Deng et al. 2016. These focus on LoD, geometry and coordinate mapping. They rest on no theory of the city, and their own authors list limits.
   - Verdict: (A) is clearly better. It gives a robust logical frame and a future route to share information with other disciplines.
8. **Why a building is not a small city (the central claim).**
   - A **building** has few kinds of aggregates (beams, columns, walls, pipes, breakers). Its relations are stable. It shows integrality (subsystems: architecture, structure, hydraulics, electrical) and functionality (shelter, stability, supply). The emergent whole is the building itself, which in the classical triad "is beautiful, stands up, serves a purpose". Its connectivity is constant.
   - A **city** has aggregates that are more numerous, more diverse, carry more information and have higher entropy. They include physical things (buildings, roads, bridges, furniture), **abstract things** (administrative limits, restriction zones) and **inhabitants**. Relations are topological **and** economic, political, social. The structure is mutable, with weaker and more numerous links (Ascher).
   - So the difference is **scale of complexity, not only physical scale**. Khemlani's idea (2005/2016) of extending BIM to cities is conceptually unviable. What is needed is a *new* ontology, for other processes, with other representation methods.
9. **Representation is unsettled for cities.** Building representation has had a stable code (projected views, Brunelleschi, over six centuries). The city has no consensus. So a CIM ontology must be **open**, in two senses: free access for planners, and accepting uncertainty and incompleteness. It must absorb every representation that proves useful, even divergent ones.
10. **CityGML critique** (Gil/Beirão): it is organised for 3D visualisation, not for the design process. It is too detailed on construction and interiors, and it clashes with other classifications (Marshall 2002 on streets).
11. **Close.** Philosophically grounded ontologies are needed. But this is *not* a call to separate urban design from architecture. A BIM/CIM overlap zone exists, so keep common or compatible types so information can flow **both ways**. Open item: add the management and participation sub-domains to reach IFC-like robustness.

### 1.3 Evolution 2017 → 2025

| Year / paper | Emphasis | Move |
|---|---|---|
| 2017 (P2017) | **Concept + proof of concept** | Reviews three precedents: Saboya 2000 (SIG + urban models = Planning Support Systems), Laurini 2001 (ISUP: governance / controlled / information subsystems), Gil et al. 2011 (CIM). Proposes SIMIC: DB → RDBMS → algorithmic modeler (Grasshopper, via Slingshot!) → CAD (Rhino). Rhino is mainly a visualisation layer. Honest verdict: it only *emulates* existing GIS functions so far. Fig 4 projects increments: GIS ↔ DB, statistical analysis ↔ RDBMS, several urban models inside the modeler. |
| 2018 (P2018) | **Theory**: ontology, complexity, planning process | Argues building ≠ city. Sets the requirement list. Sorts the field into groups (A)/(B). Endorses the group-(A) stack (RDBMS + VPI) but says the ontology is still incomplete (management and participation missing). |
| 2020 (P2020) | **Applied, participatory, Global South** | RDBMS named explicitly as the "hub for interoperability". Collaborative multi-user editing through the database. Informal-settlement indicators. Dialogue with residents. |
| 2022 (P2022) | **Tooling**: Carcará formalised | Names five groups (Modelling, Queries, Utilities, Dataviz, Surrounding Analysis). Critiques Slingshot! (no geometry handling, forces SQL). Widens the diagram to GIS, SAS, IDE, Web apps. Admits limits: large coordinates, weak visual quality, DB schema not yet ontology-based. Future work: DB organisation by urban ontologies (Duarte 2012, Beirão 2012). |
| 2022/2021 work (P2022R) | **Indicator practice; CIM for public-policy decisions** | Same framework, now run by other researchers (UFC master's work) with Carcará as the standard bridge. Builds an *indicator* (reachability) for a real planning decision: where to draw the perimeter of a Health Innovation District. Claims CIM is viable for public policy because it manipulates, processes and stores urban data and **records the whole process for later iterations**. Raises the "perception/cognition → measurable data" conversion problem. |
| 2025 (P2025) | **Prescription / scenarios** | CIM framework (Moreira et al. 2023) now has *bidirectional* DB↔Grasshopper flow, results written back, QGIS maps. Uses it for **zoning-law scenario generation + Spacematrix evaluation** in Fortaleza. This closes the cycle: description (cadastre) → prediction/prescription (law-based scenarios, metrics). |

Note on authorship: "Sousa (2018)", cited in P2020, P2022 and P2022R as the source of the CIM framework figure, the SQL-writing components and the heritage-ambience work, is a UFC master's thesis by C. E. M. de Sousa. P2022R lists Carlos Eugênio Moreira de Sousa as a co-author under the name Moreira, so "Sousa 2018" is very likely the author's own thesis. Confirm with the author before the site says so.

Constants: Fortaleza as the test bed, PostgreSQL as the hub, Rhino+Grasshopper as the workbench, Ascher/Castells/Batty as the social-theory frame, and City Induction/Beirão as the lineage.
Shifts: from "emulating GIS" (2017) to participatory regulation (2020), to a reusable plugin (2022), to law-parameter scenarios (2025). The ontology-first rhetoric of 2018 becomes tool-first practice later.

---

## 2. The integrative environment

### 2.1 Idea
- A CIM is not one software. It is an **integrated set of existing applications that exchange data without format conversion**, coordinated through a **relational DBMS used as a hub** (P2020; P2022 §2.2).
- Why an RDBMS (Gil et al. 2011, repeated in P2017, P2018, P2020, P2022):
  1. different user profiles and access levels (supports participation);
  2. it becomes the **connector between design and analysis platforms**, so the system can adapt and be built incrementally;
  3. it stores and manipulates many data types from many sources;
  4. **single repository** with remote access: consistent, up-to-date, no duplication.
- PostgreSQL specifics (P2017): SQL access to parts of the data, and PostGIS for georeferenced data and spatial analysis.
- Why a **visual programming interface** (VPI, Grasshopper) (P2017, P2018, P2022):
  - no textual-language syntax to learn;
  - an algorithm becomes a process diagram, which is familiar to designers;
  - inputs → outputs recompute automatically, which allows heuristic, iterative planning (Ascher: "heuristic, iterative, incremental, recurrent");
  - rapid exploration of sets of solutions rather than one answer, plus rapid metric ("performance rule") evaluation.
- Rhino: CAD host, import/export of many formats, mainly the visualisation tool.
- Carcará's reason to exist (P2022): Slingshot! only runs raw SQL over ODBC. It has no geometry handling and forces textual SQL, which "kills" the VPI advantage. Carcará wraps typical urban-planning DB operations as visual components.

### 2.2 Tools and platforms named, with role

| Tool | Where | Role |
|---|---|---|
| **PostgreSQL + PostGIS** | all | Hub RDBMS. Stores geometry + attributes, users, views, spatial filters. Remote server (university). |
| **VPN** | P2020, P2022 | Secure access to the remote DB server (keys, then user/password). |
| **QGIS** | P2020, P2022, P2025 | GIS. Feeds the DB (vector editing, sector limits). Spatial/topological analysis. Maps and thematic maps. Multi-user editing on live DB layers. |
| **Rhinoceros 3D** | all | CAD host; 3D visualisation. |
| **Grasshopper 3D** | all | VPI / algorithmic modeler. Analysis algorithms, generative scenarios. |
| **Slingshot!** (Nathan Miller) | P2017, P2022 | GH add-on: SQL over ODBC. Used by Beirão 2012 and Duarte & Beirão 2018. Criticised in P2022. |
| **Carcará** | P2022, P2025 | GH plugin by the author's group. Groups: Modelling, Queries, Utilities, Dataviz, Surrounding Analysis. C# + Python in 2022. |
| **Shortest Walk** | P2020 | GH add-on. A* network topology. Distances lot→amenities, street→wide street. |
| **Anemone** | P2020 | GH loop add-on. Processes one entity at a time to avoid memory errors on 9000+ lots. |
| **Sousa 2018 components** | P2020 | Custom GH components that write results back to DB (SQL table creation). Footprint-reference-point algorithm. |
| **Jupyter Notebook / Python (IDE)** | P2022 | Data science, predictive models, data mining, charts. Proposed; no case shown. |
| **IBM SPSS Statistics (SAS)** | P2022 | Descriptive statistics, regression, clustering, charts. Proposed. |
| **Web applications (WA)** | P2020, P2022 | Interfaces for the public: show data, collect opinions on scenarios. Not built; "not explored". |
| **Data scraping** | P2022 | Capture of localised social-network data into the DB. Proposed only. |
| **AutoCAD Map 3D** | P2017, P2018 (Gil et al.) | Precedent: GIS/CAD with PostgreSQL plugin and indicator queries. |
| **CityMaker, UNA, Configurbanist, CityMetrics, Urbano** | P2020 | Other algorithmic-parametric urban tools. All except CityMetrics are from the Global North, and none is tuned for informal fabrics. |
| **Esri CityEngine** | P2020 | Moura's parametric zoning-landscape simulation (Belo Horizonte). Related work. |
| **IFC, CityGML** | P2018, P2022 | Existing ontologies; critiqued. IFC is for BIM, CityGML is for 3D GIS. |
| **Carcará, as used in P2022R** | P2022R | Credited to LED_UFC (Laboratório de Experiências Digitais, UFC). Structures the algorithm that handles city geometry, computes distances and **stores them as a DB table for later iterations**. Replaces writing SQL. |
| **UFC IT secretariat (STI) + VPN** | P2022R | Provides the server infrastructure and security. Secure remote access via VPN. PostgreSQL is open source and has a native QGIS connection. |
| **Street-axis graph / shortest path** | P2022R | Street axes become graph vertices. Shortest path from each lot to every instance of a POI type. The tool is not named in the paper (P2020 used Shortest Walk for the same job). |
| **Walkability references (iCam 2.0, ITDP/IRPH)** | P2022R | Pedestrian-quality index used only as a reference for three binary checks. |
| **Spacematrix (FSI, GSI, N)** | P2020, P2022, P2025 | Density metrics (Berghauser Pont & Haupt) coded as GH algorithms. |

### 2.3 Data flows (who reads / writes what)

| From → To | Data | Evidence |
|---|---|---|
| Official sources (Prefeitura): vector layers, orthophotos → DB | street axes, blocks, lots, footprints, facilities | P2017, P2020 |
| QGIS → DB (**write**) | edited/vectorised lots, sector limits | P2020 |
| DB → QGIS (**read**) | layers, views for mapping | P2020, P2025 |
| DB → Grasshopper (**read**, SQL via ODBC) | geometry (as text → parsed → Rhino geometry) + attributes; spatial filters; selection by location/attribute | P2017, P2022 |
| Grasshopper → DB (**write**) | computed metrics and new tables | P2020 (Sousa components), P2025 |
| Grasshopper ↔ Rhino | geometry display, 3D models | all |
| Rhino/Grasshopper → outputs | 3D models, charts, maps (SVG export in Carcará Dataviz) | P2022 Fig 2/3 |
| DB ↔ IDE / SAS / Web app | analysis, charts, public interaction | P2022 (proposed) |
| Outputs → participants | printed maps on transparent paper, charrettes ("digital → analogue") | P2020 |
| Secretariats (municipal) + authors → DB | POI layers (schools, health, services, transport, leisure), street axes, sidewalk/lighting/trees presence, lots | P2022R |
| DB → Grasshopper → DB | lots + POIs + street graph in; per-lot distances (a table) out and stored for later iterations | P2022R |
| DB → QGIS | per-lot reachability heat-map; retained/discarded lots after cutoff | P2022R |

### 2.4 ASCII diagram of the toolchain

```
  SOURCES                                   HUB                                  USERS / ROLES
  -------                                   ---                                  -------------
  Prefeitura layers (street axes,                                                (team, planners, community:
  blocks, lots, footprints,       +----------------------------+                 different access levels)
  facilities), orthophotos  ----->|  REMOTE SERVER  (DB)       |<-- VPN ----------------+
  field vectorisation (QGIS)      |  PostgreSQL + PostGIS      |                        |
  [scraped social data*]          |  RDBMS = interoperability  |<-----------------------+
                                  |  hub, single repository    |
                                  +-------------+--------------+
                                                ^ v  (SQL / ODBC; Carcará wraps the SQL)
        +----------------+----------------------+----------------+----------------------+
        |                |                      |                |                      |
        v ^              v ^                    v ^              v ^                    v ^
   +---------+     +------------+        +-------------+    +----------+     +------------------+
   |  GIS    |     | SAS*       |        | IDE*        |    |  WEB     |     |  ALGORITHMIC     |
   |  QGIS   |     | IBM SPSS   |        | Jupyter /   |    |  APPS*   |     |  MODELER         |
   |         |     | stats      |        | Python, ML  |    | public   |     |  VPI: Grasshopper|
   |         |     |            |        |             |    | feedback |     |   + Carcará      |
   +----+----+     +-----+------+        +------+------+    +-----+----+     |   + Shortest Walk|
        |                |                      |                 |          |   + Anemone      |
        v                v                      v                 v          |  CAD: Rhino 3D   |
     maps            charts               maps, charts      maps, charts,    +--------+---------+
   (thematic)                                                3D models                |
                                                                                      v
                                                          3D models, metrics, charts / SVG, maps
                                                                                      |
              write-back (new tables: metrics, scenarios) -----> DB  <---------------+

  * = proposed in P2020/P2022 but not implemented or demonstrated.
  Read path:  DB --SQL--> Carcará query component --> text geometry --> Grasshopper/Rhino geometry
  Write path: Grasshopper results --SQL INSERT/CREATE TABLE--> DB --> QGIS thematic maps (P2025)
  P2022R Fig 1 is the same hub, trimmed: DB -VPN- RDBMS -(driver)- [VPI <-> CAD];
         RDBMS <-> GIS (maps) and <-> a statistical block labelled "SAP" (charts);
         CAD -> charts, maps, 3D (discontinuous flows). IDE and web apps are dropped.
  Evolution:  P2017 = DB-RDBMS-Slingshot!-Grasshopper-Rhino only (Fig 1)
              P2020/P2022 = + GIS, statistics, IDE, web apps (Figs 1/2)
              P2025 = bidirectional flow and QGIS maps are in the working stack
```

### 2.5 Carcará facts stated in the papers (P2022)
- Built on **design patterns** (Gamma et al. 1995): reusable object-oriented functions for typical DB problems in planning.
- **Modelling**:
  - Building Meshes (C#): prism volumes from footprint + height as polygon meshes. Ground / side / roof faces are kept separate because visibility analysis uses only sides and solar analysis only roofs. Meshes are used instead of NURBS because thousands of volumes are needed.
  - Identify Duplicate Polylines (official maps often have duplicates).
  - Offset Python (more robust than the native offset).
  - Point Inside Polygon.
  - Sort By Container (e.g. lots by block, footprints by lot).
- **Queries**: the heart. The SQL statement is split into fixed structure + visible input variables, joined by native text concatenation, then run by a C# ODBC function. This is packaged as a cluster. Geometry comes back as hex WKB and is converted to a coordinate string, then rebuilt as point, polyline or polygon.
- **Utilities**: Connection String, Find Correction Parameters (reference point for coordinate correction), Geometry Types, SRID.
- **Dataviz**: scatterplot drawn in the Rhino viewport. SVG composers + exporter.
- **Surrounding Analysis**: visibility indices for the ambience of built heritage (from other research, Sousa 2018).
- P2022R confirms Carcará used "as the bridge" in a third-party master's project, and highlights its role as the **record of the process** for future iterations.
- Prior uses: public-space quality (Filipe et al. 2019); heritage ambience; informal settlements (Lima et al. 2019, 2021); machine-learning bypass for environmental-comfort indicators.

---

## 3. Key theoretical references the author leans on

| Author (year) | Idea used | Papers |
|---|---|---|
| Ascher (2010) *Os novos princípios do urbanismo* | Three modern ages of cities. Change driven by mobility/storage of goods, information, people. Planning must be heuristic, iterative, incremental, recursive. Plans as conflict-negotiation devices. | all but 2020/2025 |
| Castells (2007) | Information-technology paradigm, network society. | 2017, 2018, 2022 |
| Batty (2007, 2009) | Cities as complex systems. Machine → biological metaphor. | 2018, 2022, (2025: Batty 2005) |
| Vieira (2008) after Bunge (1977) | General Systems Theory as the scientific ontology (system parameters). | 2018 |
| Durlauf (2005) via Batty | Four traits of complex systems. | 2018 |
| Guarino (1998); Mylopoulos (1998) | Ontology (philosophical vs engineering). Information models. | 2018, 2022 |
| Khemlani (2005, 2016) | First/basic CIM idea (extend BIM to cities, for disaster simulation). The foil of the argument. | 2018, 2022 |
| Eastman et al. (2014) | BIM history and manual. | 2022 |
| Duarte, Beirão, Montenegro, Gil (2012) *City Induction* | CIM with city ontology (Lynch classes) and the phases formulation/generation/evaluation. Chosen lineage. | 2018, 2022 |
| Beirão (2012) *CItyMaker*; Beirão, Montenegro & Arrobas (2012) *CIM: parametric urban models including design support data* | Design module on Rhino + Grasshopper. CIM structure with GIS, DB, VPI, CAD (P2018 Fig 5). | 2017, 2018, 2020, 2022 |
| Beirão & Duarte (2018) | Generic grammars, ontology of objects/classes/attributes. | 2018, 2022 |
| Gil, Almeida & Duarte (2011) *The backbone of a CIM* | RDBMS requirements list. PostgreSQL + AutoCAD Map 3D proof of concept. | all |
| Saboya (2000) | GIS + urban models = Planning Support Systems. | 2017 |
| Laurini (2001) | ISUP: governance / controlled / informational subsystems (via Le Moigne). Holistic, with participation. | 2017 |
| Klosterman (1997, 2001); Geertman & Stillwell (2004); Harris & Batty (1993); Pettit et al. (2018) | Planning Support Systems. Warning against positivist, politically neutral tech. | 2018 |
| Webster (1993, 1994) | Scientific inputs to planning: description, prediction, prescription. | 2018 |
| Souza (2013) *Mudar a cidade* | Plans are political. Critical planning. Participatory democracy. | 2018 |
| Alexander et al. (1977) | Pattern language (formulation phase). | 2018, 2022 |
| Duarte (2005); Stiny (1980, 1981) | Discursive grammar = shape + description grammar (generation phase). | 2018, 2022 |
| Hillier & Hanson (1989); Hillier & Iida (2005) | Space syntax (evaluation). | 2018, 2022 |
| Lynch (1960/1997) | Image of the city. Elements behind the ontology classes. | 2018, 2022 |
| Berghauser Pont & Haupt (2009/2010; "2023") | Spacematrix: FSI, GSI, network density. | 2020, 2022, 2025 |
| Terzidis (2004) | Algorithmic design. Algorithm as a way to infer knowledge. | 2017 |
| Gamma et al. (1995) | Software design patterns (Carcará's function logic). | 2018, 2022 |
| Kuhn (1998) | Paradigm shift (CIM as a break). | 2018 |
| Roy (2005) | Informality and invisibility as structural in planning. | 2020 |
| Cardoso (2007); Bueno (2000); Moretti (1997) | Informal-settlement morphology and urbanisation criteria. | 2020 |
| Kapp et al. (2012) | "Creation of interfaces" for participatory workshops. | 2020 |
| Beirão & Arrobas (2013) *Interactive urban parametric design*; Beirão & Cardoso (2018) *Modelos de simulação para a medição e espacialização do capital criativo* | CIM as framework (DBMS + GIS + CAD/VPI). A GIS spatialises but does not log design operations. | 2022R |
| Hillier & Hanson (1984); Marcus (2007, 2010) *Spatial capital* | Space syntax; spatial capital (how much local diversity is reachable by the city). Basis for formalising the indicator. | 2022R |
| ITDP (2016) iCam 2.0 | Brazilian walkability index (safety, attraction, sidewalk quality, mobility, environment, public safety). | 2022R |
| Jannuzzi (2017) | Social indicators operationalise a demand through prior choices. Data → information. | 2022R |
| Gehl (2013), Moretti (1997), Gouvea (2008), Ferraz (2004), Pitts/Pittis | Walking-distance radii per facility type. | 2022R |
| Mineiro & Castro (2020); Audy (2017); Spolidoro (1997) | Innovation districts (quadruple helix: firms, university, government, community); university as development vector. | 2022R |
| Zhu et al. (2018); Arroyo Ohori et al. (2018); Zhu & Wu (2021) | The BIM–GIS integration line the author contrasts with their own. | 2022 |
| Costa Lima (2017), Sousa (2018), Lima/Freitas/Cardoso (2019, 2021) | Lab theses and papers on informal settlements and on heritage ambience. | 2020, 2022 |
| Nourian (2016); Montenegro (2015) | City Induction sister theses (evaluation; formulation). | 2022 |
| Brazil City Statute (2008); Fortaleza PDPFOR 062/2009, LPUOS 236/2017 | Legal frame for zoning. | 2025 |

---

## 4. Applications and case studies (candidate site stories)

### 4.1 P2017: Fortaleza "hello world" (proof of concept)
- **Place/data:** Fortaleza. Remote DB on university servers, loaded with Prefeitura layers (neighbourhood outlines, street axes, facilities).
- **Method:** Grasshopper reads via Slingshot! SQL, parses the stored geometry string into coordinates, rebuilds geometry. Further algorithms select by location and by attribute and build 3D infographics.
- **Result:** Fig 3, 3D view of a stretch of the city with colour by **occupancy rate (taxa de ocupação)**, all geometry from the DB. The authors state candidly that it so far emulates GIS functions. DB organisation is still lacking.

### 4.2 P2018: no case. Conceptual
- Useful as the "why" page. It reads Gil 2011 and Beirão 2012 as exemplars.

### 4.3 P2020: informal settlements, Fortaleza
- **Place:** three informally developed settlements in Fortaleza. A local planning agency commissioned a proposal for special regulation + urban plan. The largest territory exceeds 9,000 lots. About 11.4M Brazilians (6%) lived in informal settlements in 2010.
- **Data:** official vectors (street axes, blocks, lots, footprints, public facilities); orthophotos 2010 and 2016 (0.10 m). **Official lot layer had about 15% of the real parcelling.** Fig 2 shows 2,107 lots (official 2010) vs 9,034 (updated 2016) for the area depicted.
- **Method:**
  - Remote DB with VPN. Per-sector copies of the lot layer via SQL. A SQL "view" aggregates all sectors in real time. Several people edit in QGIS at once.
  - Lot status categories per year: registered/existing; registered but inconsistent with the image; new lot correcting a registered one; new lot where none existed.
  - Grasshopper algorithms:
    - street classification (Bueno 2000: dead ends, street width from perpendicular vectors, distance to the nearest wide street via Shortest Walk);
    - **front-lot-line detection** via "free faces" (segments with no neighbour lot), projected to the street (works where the centroid-to-street trick of UNA/Configurbanist fails on irregular lots);
    - accessibility from each lot to amenities (bus stops, schools, hospitals), with a custom fix to count partial segments;
    - FSI and GSI (Berghauser Pont & Haupt);
    - building-inside-lot test via a reference point (Sousa 2018);
    - Anemone loop for scale.
  - Results written back via custom SQL-table components.
- **Result:** automatic extraction of building height, front lot line, lot coverage, street width and more. Maps and indicator thresholds fed **design charrettes** with residents. Maps were printed on transparent paper to show how many lots fail a given threshold. The three settlements adopted different parameter values and indicator sets. Residents mostly grasped the idea of "parameter as legislation". A translation from digital to analogue tools was needed.
- **Why it matters for the site:** it is the participatory, Global South story, and the one with the clearest read-compute-write-map loop.

### 4.4 P2022: Carcará (tool story; cases only by citation)
- Cases cited, not detailed: public-space quality, heritage ambience (visibility indices), informal settlements, ML for environmental comfort.
- Diagram and the five-group toolbox screenshot (Fig 3) are visual assets for the site.

### 4.5 P2025: Fortaleza zoning tool
- **Place/data:** Fortaleza. Cadastral lot geometry + street network from the DB. Legal base: PDPFOR (Law 062/2009) and LPUOS (Law 236/2017). Macrozones: Environmental Protection and Urban Occupation. Zones include ZOP 1-2, ZOC, ZRU 1-2, ZOM 1-2, ZOR, ZO (coastal), plus special zones (ZEIS, ZEA, ZEPH, ZEDUS).
- **Parameters used:** Building Coverage Rate (taxa de ocupação), Floor Area Ratio (índice de aproveitamento), Maximum Building Height (gabarito máximo). Setbacks (recuos) are also applied.
- **Method, scenario generation (5 steps in Grasshopper clusters):**
  1. Simplify streets. Regularise lots toward ~90° angles.
  2. Find the front lot line by proximity to the street. Apply front/lateral setbacks, limited by lot width.
  3. Reorder, then split lots into 4-sided and irregular.
  4. Regular lots: scale by occupancy rate with minimum area. Irregular lots: build an internal grid and randomly pick cells until the occupancy rate is met.
  5. Merge lists back to original order. Assign random heights between 0 and the FAR-derived maximum, floors at 3 m.
- **Method, performance assessment:** aggregation unit = city block. GSI = footprint / block area. FSI = gross floor area / block area. N = (edge streets/2 + internal streets) / area. Results are saved to the DB and mapped in QGIS.
- **Planned proof of concept:** two scenarios in a representative zone: existing (from cadastre) vs maximum potential under the law. **No results are in the manuscript.**

### 4.6 P2022R: reachability indicator for a Health Innovation District (Fortaleza)
- **Place/context:** Viva@Porangabussu, around the UFC health campus in Porangabussu, Fortaleza. The task: delimit the perimeter of a Health Innovation District (DIS). Done in 2021 under COVID lockdown, so **no field surveys**; only municipal data and the authors' own data. The DIS attractiveness indicator has four layers: reachability, integrability, use diversity, social validation. This paper covers the first.
- **Data:** lots (origins); points of interest (destinations) in five classes: instruction (schools by level), health (primary/secondary/tertiary), installations (services, commerce, temples), mobility (bus, metro, bike-share), leisure (squares, parks, sports). Each POI type has a reference radius from the literature (Quadro 1; e.g. 500 m infant school, 1000 m primary care, 600 m square, 300-500 m bus stop). Sidewalk, public lighting and street-tree presence from municipal data.
- **Method:**
  1. Analysis area: 1,250 m radius around the health university buildings, equal to a 15-minute walk (Paris "ville du quart d'heure"; Fortaleza 2040 uses 10 min).
  2. Street axes → graph. Shortest path from each lot to all instances of each POI type, take the nearest.
  3. Binary score per POI type: 1 if within radius, else 0. Average per class. Quantitative reachability = sum of the five class means / 5.
  4. Qualitative reachability = mean of three binary items on the route (sidewalk, lighting, trees), loosely inspired by iCam 2.0.
  5. Final indicator = simple mean of the two (equal weights), range 0-1.
  6. Distances stored as a DB table (reusable). Heat map in QGIS.
- **Result:** Fig 3: lot-level map with values from about 0.42 to 0.96. Cutoff at 0.8: edge blocks with mostly sub-0.8 lots are excluded from the perimeter (Fig 4: retained / discarded lots / health universities); inner sub-0.8 lots are flagged for renovation or new POIs. The paper stresses that this makes the perimeter rest on technical parameters, unlike other decisions in the same project.
- **Why it matters:** a clean, small, reproducible example of read → graph analysis → write back → heat map, with a real policy question. A strong exercise candidate.

---

## 5. Recurring concepts and vocabulary (PT ↔ EN glossary)

Terms are taken from the papers. Pairs marked (P) appear as bilingual pairs in the papers (P2018 abstracts, P2022). Others are my renderings for review.

| PT | EN | Note |
|---|---|---|
| Modelo/Modelagem da Informação da Cidade (CIM) | City Information Model/Modeling (CIM) | SIMIC in P2017 (P) |
| Modelagem da Informação da Construção | Building Information Modeling (BIM) | (P) |
| Sistema Gerenciador de Banco de Dados Relacional (SGBDR) | Relational Database Management System (RDBMS) | the hub (P) |
| Sistema de Informação Geográfica (SIG) | Geographic Information System (GIS) | (P) |
| Modelador algorítmico | Algorithmic modeler | CAD + VPI (P) |
| Interface Visual de Programação (IVP) | Visual Programming Interface (VPI) | (P) |
| Ontologia (regional) | (Regional) ontology | system of categories for a domain (P2018) |
| Teoria Geral dos Sistemas (TGS) | General Systems Theory | P2018 |
| Sistema complexo | Complex system | |
| Emergência / não-ergodicidade / transição de fase / universalidade | Emergence / non-ergodicity / phase transition / universality | P2018 |
| Planejamento regulatório clássico | Classic regulatory planning | P2018 |
| Descrição / predição / prescrição | Description / prediction / prescription | Webster (P2018) |
| Regras de exigência vs regras de resultado | Requirement (prescriptive) rules vs performance rules | P2017 |
| Modelo baseado em resultado | Performance-based model | |
| Sistemas de Suporte ao Planejamento (PPS) | Planning Support Systems (PSS) | Saboya's acronym is PPS (P2017) |
| Prova de conceito | Proof of concept | |
| Interoperabilidade; nó de interoperabilidade | Interoperability; interoperability node | |
| Padrões de projeto / linguagem de padrões | Design patterns / pattern language | |
| Gramática discursiva / gramática da forma | Discursive grammar / shape grammar | |
| Sintaxe espacial | Space syntax | |
| Formulação – Geração – Avaliação | Formulation – Generation – Evaluation | City Induction phases (P2018) |
| Cenário | Scenario | |
| Parâmetros urbanísticos | Urban parameters | (P2025) |
| Taxa de ocupação | Building coverage rate (lot coverage) | (P2025); GSI-like |
| Índice de aproveitamento | Floor Area Ratio | (P2025) |
| Gabarito (máximo) | (Maximum) building height | (P2025) |
| Recuo | Setback | |
| Testada | Lot width / front lot line length | The papers say "front lot line" |
| Lote / quadra / sistema viário (eixos de via) | Lot / block / street network (street axes) | |
| Assentamento precário / informal | Precarious / informal settlement | (P2020) |
| Regulação urbanística especial | Special urban regulation | |
| Invisibilidade (da informalidade) | (Informality) invisibility | Roy (P2020) |
| Plano Diretor Participativo (PDP); LPUOS | Participatory Master Plan; Land Subdivision, Use and Occupancy Law | (P2025) |
| Zoneamento | Zoning | |
| Alcançabilidade | Reachability (paper writes "reachness") | P2022R. Suggest "reachability" on the site |
| Ponto de interesse (POI) | Point of interest (POI) | P2022R |
| Distrito de Inovação da Saúde (DIS) | Health Innovation District (HID) | P2022R (P) |
| Indicador (composto) | (Composite) indicator | P2022R |
| Nota de corte | Cutoff score | P2022R |
| Caminhabilidade; "cidade de 15 minutos" | Walkability; 15-minute city | P2022R |
| Mapa de calor | Heat map | P2022R |
| Percurso mais curto | Shortest path | P2022R |
| Capital espacial | Spatial capital | Marcus (P2022R) |
| Correção de coordenadas / origem falsa | Coordinate correction / false origin | Carcará term (P2022 "Find Correction Parameters"). The paper's problem statement is 6-digit coordinates in scientific notation. |
| Sistema aberto e incremental | Open, incremental system | P2018 |
| Cadeia/ambiente integrado de ferramentas | Integrated toolchain/environment | |

---

## 6. Proposed site narrative

Two reading tracks. **Students (PT first):** concept, then hands-on. **International researchers (EN first):** argument, framework, evidence, then reproducible tooling. The same page tree serves both, with "Start here" cards for each.

| # | Section / page | Content | Backed by | Audience |
|---|---|---|---|---|
| 1 | **Why cities need information models** | Complex city, no static master plan, feedback planning, the plan as a negotiation device. The ring diagram (P2018 Fig 2) vs the chain (Fig 1) as a hero visual. | P2017, P2018, P2022 | both |
| 2 | **Building ≠ city** | Side-by-side system comparison: aggregates, relations, structure, emergent whole. Systems-theory parameters in plain words. "Complexity scale, not just physical scale". Overlap zone and BIM↔CIM exchange. | P2018 | both (core) |
| 3 | **What a CIM is (and isn't)** | One-paragraph definition (my synthesis, to be approved by the author), the requirements list, "platform not product", openness, and the compact "DBMS + GIS + CAD/VPI framework" form (P2022R). The two research camps: own ontology vs IFC/CityGML. | P2018, P2022, P2022R | researchers; simplified for students |
| 4 | **Lineage** | Saboya PPS → Laurini ISUP → Gil CIM → City Induction/CityMaker → Moreira's SIMIC. Timeline graphic. | P2017, P2018, P2022 | researchers |
| 5 | **The integrative environment** | The hub diagram (redrawn from P2022 Fig 2, P2020 Fig 1, P2022R Fig 1; show the trimmed 2022R version as the "core" and the wider one as the "horizon"). One short page per node: DB, GIS, VPI+CAD, IDE, statistics, web. Mark which are in use vs proposed. | P2020, P2022, P2022R, P2017 | both |
| 6 | **Why a relational DB at the centre** | The four Gil requirements in plain language. Users and roles, single repository, multi-user editing, SQL views. | P2017, P2020, P2022 | students (esp.), researchers |
| 7 | **Why visual programming** | Process diagram as representation, no syntax barrier, inputs→outputs, exploring solution sets, performance rules. | P2017, P2022 | students |
| 8 | **Carcará: the bridge** | Toolbox groups. How a query component hides SQL. How geometry travels (text → Rhino geometry). The false-origin problem. Link to the plugin's docs. | P2022 (+ current repo for the up-to-date architecture) | both |
| 9 | **Data flows: read → compute → write → map** | The diagram from §2.4 as an interactive walk-through. | P2020, P2022R, P2025 | both |
| 10 | **Case 1: informal settlements** | The data gap (15%), SQL views for collaborative editing, front-lot-line algorithm, thresholds, charrettes. | P2020 (and P2022 cites) | both |
| 11 | **Case 2: zoning scenarios** | Fortaleza law (PDPFOR/LPUOS), 3 parameters, 5-step generator, Spacematrix GSI/FSI/N. Presented as a tool in progress. | P2025 | researchers; students as a model for exercises |
| 11b | **Case 3: reachability indicator** | Health Innovation District perimeter: POI radii, graph shortest paths, quantitative + qualitative score, 0.8 cutoff, heat map. Shows CIM feeding a real public-policy decision and storing the process for re-runs. | P2022R (+ P2020 for the method lineage) | both; best bridge to exercises |
| 12 | **Case 0: Fortaleza first model** | The 2017 occupancy-rate 3D view as the simplest demonstration. Good as the exercise preview. | P2017 | students |
| 13 | **Limits, politics, ethics** | Klosterman's non-neutrality, invisibility (Roy), participation needs analogue translation, data quality. | P2018, P2020 | researchers |
| 14 | **Exercises** | Suggested ladder, each linked back to the concept it exemplifies: (1) connect to DB and list schemas/tables/columns (§6, §8); (2) pull attributes and colour by taxa de ocupação (Case 0); (3) pull geometry with false-origin correction and build volumes (§8); (4) spatial filter and sort by container, lots in blocks (§8); (5) compute GSI/FSI/N per block (Case 2); (6) write results back and map them in QGIS (§9); (7) lot-level indicator and a threshold map (Case 1); (8) reachability: nearest POI per lot by street-graph distance, 0/1 score per radius, average, heat map, 0.8 cutoff (Case 3); (9) compare two scenarios (Case 2). | P2020, P2022, P2022R, P2025, P2017 | students |
| 15 | **Glossary, references, credits** | §5 and §3 of this report. Credit co-authors (Cardoso, Andrade, Lima, Freitas, Farias, Sousa and the zoning team). | all | both |

Navigation suggestion: a persistent switch "Concept → Framework → Cases → Do it". The hub diagram should be the site's recurring visual identity. Each node on it is a link.

---

## 7. Tensions, open points, things to update

**Added with P2022R**
- **Definition drift.** P2022R opens with Khemlani's "digital city model that simulates" and then switches to the framework reading. P2018 argued that Khemlani's BIM-extension idea is conceptually unviable. The site should say which reading it adopts (framework + city ontology) and why.
- **Terminology.** "Reachness" is not standard English. Use "reachability". The paper mixes PT body with EN abstract. The English reference "Pitts 2007" and "Pittis 2004" appear for the same source (sports facilities).
- **Fig 1 labels.** The figure has an unexplained "DPC" on the DB link (probably the ODBC driver, as in P2022) and "SAP" for the statistical block (SAS in P2022). Check before redrawing.
- **Lab naming.** P2022R credits Carcará to LED_UFC (Laboratório de Experiências Digitais). Confirm which lab name the site should show.
- **Indicator design weaknesses a researcher will notice:** binary 0/1 per radius (no distance decay); equal weights for five classes and for quantitative/qualitative parts; the "tertiary health: regional" POI has no radius, so its role in the average is unclear; iCam 2.0 used only as a loose reference (three yes/no items, no fieldwork); radii from mixed sources and the 1,250 m "15-minute" radius also stands for a 10-minute Fortaleza 2040 target; the rule is written with "≤ 0.8" in the formula and "< 0.8" in the text; paper says itself that the indicator needs further tests of viability and replication.
- **Ethics of exclusion.** The cutoff discards edge blocks. Say who decides the cutoff and with what participation (the fourth layer, social validation, is not yet presented).
- **Date.** Work is from 2021, SIGraDi 2022 proceedings. The coordinator's note says 2022/2023. Check the final proceedings year.

**Concept**
1. There is no single, citable definition of CIM across the five papers. The site will need one, and the author should approve the wording in §1.1. "SIMIC" was coined to avoid a naming clash and later disappears. Decide whether to mention it.
2. **Ontology-first vs tool-first gap.** P2018 insists on a city ontology and says management and participation sub-domains are missing. P2022 lists DB organisation by ontology as future work. Beirão's ontology classes (P2018 Fig 3) are not shown implemented in the DB schema in any paper. Decide whether the site should state that this is still open.
3. **BIM↔CIM bidirectional flow** (P2018 conclusion) is never demonstrated later.
4. P2018 dismisses IFC/CityGML-based approaches, while P2022 concedes that CityGML-line work is better at communicating visually. The tension between analytical value and public communication is stated but unresolved.
5. Newer notions that the papers do not engage: digital twins, open geospatial standards (OGC), cloud-native data. Researchers will ask about them. Mention where the author stands.
6. P2018 states that building representation was solved "more than 6 centuries ago" by Brunelleschi. This is rhetorically useful but contestable, since BIM is more than projected views. Consider softening for the site.

**Tooling (outdated vs the current plugin)**
7. P2017 and P2022 use **Slingshot!** and **ODBC**. The repository's current Carcará uses **psycopg2**, Python 3 in Rhino 8, WKT geometry text, and a CString + CToggle component pattern. P2022 describes C# modules and hex-encoded WKB. The site must follow the current repo for the how-to and treat the papers as history.
8. P2022 lists **five** groups, including **Surrounding Analysis** and the **Geometry Types** component. The current repo has four subcategories (01 Modeling, 02 Queries, 03 Utilities, 04 Dataviz). The site should not promise the dropped parts.
9. P2022 names the large-coordinate problem (6+ digits becoming scientific notation) as a platform limit. The current plugin handles it with a false-origin correction done inside SQL. This is a good "problem → solution" story that the papers themselves do not tell.
10. P2022 admits weak visual output. The current plugin has SVG and viewport dataviz components. Update the claim.
11. SAS = IBM SPSS (proprietary) and Jupyter, web apps and scraping were **proposed, not shown**. P2020 explicitly says web apps and statistical modelers were not explored. Keep "proposed" labels visible to avoid overclaiming.
12. Memory and speed limits of Grasshopper at 9,000+ lots (P2020, solved with Anemone loops) may or may not still apply. Check before repeating.

**P2025 manuscript issues (if it will be cited)**
13. Unfinished: no proof of concept, results or references. The CIM framework cited as Moreira et al. (2023) was not supplied, so the "framework" description for the 2020s rests only on P2022.
14. The "maximum constructive potential" scenario seems to conflict with the generator: heights are random between 0 and the FAR-derived maximum, and irregular-lot cells are picked randomly. A random height is not a maximum envelope. Flag to the author.
15. The Spacematrix axis assignment (FSI = z, GSI = x, N = y) looks different from the standard Spacematrix presentation (FSI vs GSI plane, N as a third dimension or derived). Verify against Berghauser Pont & Haupt before copying it to the site.
16. Berghauser Pont & Haupt appear as 2009 (P2022), 2010 (P2020) and 2023 (P2025). Harmonise the citation.

**Small errors seen in the source text**
17. P2018 says the metaphor changes at the "start of the 20th century". The sense is the 21st (it cites Ascher/Castells on ICT). Probably a typo.
18. P2022 cites "Ascher, 2021, p. 83" in the text but lists Ascher 2010 in references. Gil et al. appears as 2010 (p. 144) in P2017/P2018 and as 2011 in the lists.
19. P2017's text layer lost its digits, and the year and the exact venue are unconfirmed (see §0). The 2018 and 2022 papers both cite it as a conference paper, so check against the author's CV.

**Content and ethics to confirm with the author**
20. Which parts of P2022 can be reproduced publicly. It is a blind-review manuscript, and the paper itself still has "suppressed for blind review" gaps.
21. Participatory outcomes (P2020) involve real communities. Confirm what imagery and data may appear on the site.
22. Several co-authors. The site's credit line and the copyright of the figures should follow each paper's licence (Blucher/SIGraDi, AEAULP, ENANPARQ).
