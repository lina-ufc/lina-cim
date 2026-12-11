# Reference knowledge base

Internal store of every source read for the site and the papers that may grow from it: bibliographic data, page-cited excerpts, and the analysis made of each source. Not published (lives under `docs/`, outside `src/`).

## Layout

- `index.md`: one row per source, with its card, Zotero key and the analyses that discuss it. Start here.
- `sources/<citekey>.md`: one card per source.
- Analyses stay where they were written (`docs/superpowers/plans/*/records/`, `docs/notes/`). Cards link to them; nothing is moved or summarised away.

## Card shape

```markdown
---
citekey: duarte2012cityinduction
zotero: D7M2683D            # Zotero item key (parent item, not the attachment)
pdf: MXUMWTBW               # Zotero storage folder of the PDF used
type: chapter | thesis | article | conference | book
pages: printed = PDF - 2    # how printed pages map to PDF pages in the copy read
---

# Short cite (year): title

Reference (ABNT, as used on the site).

One-paragraph summary of what the source is and what it does.

## Excerpts

- **E1** p. 39 (PDF 41) · `tag`, `tag` · checked
  > "Verbatim text, at most 25 words."
  Note: what it supports, caveats, how it may be cited (apud, translation).

## Analysis

Points of judgement about the source: how it relates to other sources, what it does not support, open checks.

## Used in

- Page or file where the source is cited, with the claim it backs.
- Analyses that discuss it (paths).
```

## Rules

1. Append, never delete. A wrong excerpt is marked `withdrawn: <reason>`, not removed.
2. Page numbers: printed page first, PDF page in brackets when they differ. State the offset in the front matter.
3. Excerpts are verbatim and short (25 words or fewer). Paraphrases go in `Note:` or `Analysis`, never in quote marks.
4. Status per excerpt: `checked` (read at source by Claude or the owner), `reader` (taken from a subagent's reading of the text dump, not yet re-checked), `apud` (reported by another source; name it).
5. Every new reading round adds its excerpts here in the same session, and links its analysis file in `Used in`.

## Tags

`formulation` `generation` `evaluation` `cycle` `database` `ontology` `theory-choice` `reference-values` `analysis-vs-evaluation` `feedforward` `judgement` `scale` `alternatives` `typology` `grasshopper` `implementation-gap` `cim-term` `pattern-language` `shape-grammar` `space-syntax` `density` `accessibility` `participation` `complexity` `planning` `big-data` `digital-twin` `design-pattern` `idiom`

Add a tag here before using it on a card.

## Cross-source analyses

Records that argue across many cards (read alongside the index):

- `docs/superpowers/plans/2026-12-08-cim-site/records/ch4-ci-theses/synthesis.md` (2026-12-11): City Induction theses vs. chapter 4.
- `docs/superpowers/plans/2026-12-08-cim-site/records/06-ch4-framework-advisor.md` (2026-12-11): chapter 4 as a methodological framework; families of theories per question; sources to fetch. Corrects synthesis §2.3: criteria and weights in formulation have partial precedent (Gil & Duarte 2008, p. 258–259; Gil, Almeida & Duarte 2011, p. 148–149; Montenegro & Duarte 2008), pending re-check.
