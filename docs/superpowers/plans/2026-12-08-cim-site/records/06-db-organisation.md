# How the shared database should be organised: schemas, ontology, data contract

Date: 2026-12-11. Owner's questions: (1) if the database must hold Beirão's urban ontology (Lynch-based), is "three schemas" still right? (2) a layer for original files, then official data repurposed into a contract with standard names and standard PostGIS processing, so every tool connects to the same thing. Reasoning by Claude, for the owner to decide. Sources from the kb cards (status mostly `reader`).

## 1. Schemas and ontology are two different levels

- A PostgreSQL **schema** is a container: it separates data by role, life cycle and permission. Gil, Almeida and Duarte (2011, p. 145–146) use it that way: the existing city, the design process, one per proposal.
- The **ontology** says what things are and how they relate. It becomes tables and relations inside a schema. Gil, Almeida and Duarte already did this: their groups (landscape, boundaries, built, mobility networks, information system) are table prefixes inside the environment schema.
- So the two do not compete. The ontology lives inside the environment schema and is mirrored in every proposal schema. "Three kinds of schema" describes roles; the ontology describes content.

## 2. The ontology is not one list, and Lynch's elements are readings, not objects

- The class lists differ by source: five classes in Duarte et al. (2012, p. 84–85: networks, blocks, zones, landscapes, focal points, the last partly after Lynch); eight systems in Beirão (2012, p. 171: street, built, property, natural, reference, public space, activity, detail); five systems in Beirão and Duarte (2018: street, built, property, physical, focal points); five environment groups plus plan elements in Gil, Almeida and Duarte (2011).
- Beirão calls each system "a way of seeing the city" (Beirão and Duarte, 2018), and Duarte et al. (2012, p. 85–86) record cultural and functional readings of the same street. Lynch's elements are of the same kind: one street segment is a path for one observer and an edge for another.
- Gil, Almeida and Duarte put zones, axes and focal points in the design-process schema, while the City Induction ontology has them in the environment. The conflict dissolves if "existing or proposed" is the schema and not the class: a focal point is a class; an existing landmark sits in the environment, a proposed one in a proposal.

Consequence: store **base objects** once (lots, buildings, street segments, blocks, administrative boundaries, land cover, activities), and express each **system or reading** (Lynch's elements, the street system, the built system, axial lines, Spacematrix aggregates) as views or derived tables over them. Beirão's systems become views over shared tables. This is principle 6 of chapter 4 in database form: many theories, same objects, no duplication.

## 3. The owner's layered idea: original files, then a contract

Agreement, with reasons. It is the standard layered (raw / conformed / derived) pattern of data engineering, and it answers two limits chapter 3 already records: data preparation is laborious, and linking datasets needs common keys that the sources lack (Batty 2013, as cited in chapter 3).

Proposed layers:

1. **Fontes** (raw). Original files loaded as delivered, one schema per source or one landing schema, never edited. Keeps provenance and licence boundaries (data whose licence is unconfirmed stays here and never reaches the site).
2. **Contrato** (the conformed environment). Official data repurposed into the ontology's base classes: standard names, one SRID, valid geometry, topology cleaned, stable keys, a source and version on each row. All processing is PostGIS functions or SQL kept in the database, so it is re-run when a source updates. This is the existing-city schema of Gil, Almeida and Duarte, made explicit as a contract.
3. **Leituras** (derived). Views and derived tables for each system or theory: Lynch's elements, the street system, network graphs, Spacematrix aggregates, indicator inputs. Theory-specific, replaceable, never the source of truth.
4. **Processo**. Formulations, indicators, values to compare against, results, choices, rules (`06-ch4-schema-additions.md`).
5. **Propostas**. One per alternative, with the contract's structure. Option worth weighing: store only the changed objects and compose "contract + changes" in a view, which is lighter and makes the cost of the change a direct query.

What the contract buys: every tool (GIS, parametric modeller, scripts, web) connects to the same names and keys; the framework's "same function on the existing city and on any proposal" works only if both share the contract; a formulation can record which contract version it read.

## 4. Tensions to keep in view

- **Stability vs open theory.** Tools need a stable contract; the framework keeps theories open. Resolution: the contract fixes base objects only; theories live in the readings layer, where they can change freely.
- **Which base classes.** Choosing them is still a choice. Criterion: objects with physical or legal identity that many readings share (lot, building, segment, block, zone). Perceptual or analytical categories (path, edge, landmark, axial line, district) go to readings.
- **Contract versions.** Sources update; the contract needs versions, and results must point to the version they used.
- **Mirrored proposal schemas** get heavy at city scale; the changes-only option above avoids it.

## 5. What this means for the chapters

- Chapter 4 should speak of kinds of data (fontes, contrato, leituras, processo, propostas) rather than "three schemas". The read-and-write figure gains the two layers on the left: fontes feeding the contrato, and leituras derived from it.
- The contract and the layers belong to chapter 3 ("Por dentro" of the database) as our update to Gil, Almeida and Duarte (2011), next to the platforms update already there. Chapter 4 then refers to them.
- The ontology paragraph in chapter 2 (two ontologies of City Induction) stays; chapter 3 adds that the classes are stored once and the systems are readings.
