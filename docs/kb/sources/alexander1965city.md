---
citekey: alexander1965city
zotero: unknown
pdf: scanned PDF of the 1966 *Design* (London) no. 206 reprint, 17 sheets
type: article
pages: page numbers are the sheets of the 1966 reprint, NOT the 1965 *Architectural Forum* pagination
---

# Alexander (1965): A City is not a Tree

ALEXANDER, C. A city is not a tree. *Architectural Forum*, 1965. (Read as the reprint in *Design*, London, n. 206, 1966; cite what was read, or let the owner supply the 1965 volume, numbers and pages.)

## Excerpts

- **E1** sheets 4-5 · `typology`, `ontology` · reader
  Note: a tree is a collection of sets in which any two sets are either disjoint or nested; a semilattice is the more general structure: wherever two sets overlap, their intersection must also be a set in the collection. Every tree is a trivially simple semilattice.
- **E2** sheets 5, 9 · `typology` · reader
  > "every tree is a trivially simple semi-lattice"
  Note: the artificial city is organised as a tree; the natural city is a semilattice, with overlap, ambiguity and multiplicity of aspect.
- **E3** sheets 9-10 · `typology` · reader
  Note: a living city needs overlapping units (overlap is more orderly in the sense of richer, "thicker, tougher, more subtle").

## Analysis

- Use for Carcará (record 11 §1.4): CLAUDE.md states that module (`crc_modules` package) and subcategory (01 to 04) are independent and keeps component folders flat. Import matrix measured from `from crc_modules.<package>` in each `build/components/CRC_*/code.py`: rhino used by 01 (6), 02 (4), 03 (2), 04 (9); geometry 01 (3), 02 (1), 03 (1), 04 (1); db 02 (9), 03 (3); utils 01 (1), 03 (2); svg 04 (9); viz 04 (4). Both categorisations cut across each other (a semilattice). Counter-note: one import cycle, `db` imports `utils.correction` at module level (`spatial_query.py:8`, `writer.py:11`) and `utils.correction` imports `db` lazily (`correction.py:50-53`), so the package graph is not a clean tree either.
- The review judged this paragraph the one students need least; the site cut it (item 57; response 57). If kept, write "aproxima-se do que Alexander chama de semirreticulado" and cite reprint sheets 4-5.

## Used in

- Analysis: `docs/superpowers/plans/2026-12-08-cim-site/records/11-patterns-gamma-alexander.md` (§1.4, §6 item 12); `docs/superpowers/plans/2026-12-08-cim-site/records/06-fable-review.md` (items 49, 57).
