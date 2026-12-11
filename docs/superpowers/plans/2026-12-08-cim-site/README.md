# CIM site + Carcará exercises — plan set

Implements [`../../specs/2026-12-08-cim-site-design.md`](../../specs/2026-12-08-cim-site-design.md)
(approved 2026-12-08; §8.1 revised the same day to two repos, one session). Progress:
[`progress.md`](progress.md). Execution logs: `records/`.

**One plan at a time.** Plans 01–03 and 10 are done; 07 is written. Each next plan is written when the previous one is
executed, tested and marked done in `progress.md`. A plan written early would freeze guesses about
code that does not exist yet.

## Reading order and status

| # | Plan | Repo | Status |
| --- | --- | --- | --- |
| 01 | [workspace-setup](01-workspace-setup.md): land pending plugin work; create `~/Developer/lina-cim` with the workspace layout and `carcara` attached; move the CIM spec, plans and notes from `carcara`; workflow rules in `carcara` | both | Done |
| 02 | [component-docs-export](02-component-docs-export.md): `carcara/tools/export_component_docs.py` → `components.json` (32 components, PT/EN); PT descriptions in bundles | carcara | Done |
| 03 | [site-skeleton](03-site-skeleton.md): Astro + Starlight, `pt-br`/`en` i18n, LInA token theme, locale-drift CI check, base-URL config | lina-cim | Done |
| 04 | exercise-generator-spike: build ex01 `.gh` (starter + solved) via `rhinocode` from a block list; go/no-go + fallback recorded | carcara | Not written |
| 05 | interactive-diagrams: table explorer, schema picker, rows→data tree, false-origin slider, hub map (synthetic data) | lina-cim | Not written |
| 06 | content-approach-data: essay layout for /approach (long-form + concept panels, [layout spec §10.5](../../specs/2026-12-08-site-layout-design.md)); draft /approach (essay) and /data (docs layout) pages PT + EN (owner reviews) | lina-cim | Not written |
| 07 | [carcara-reference-and-setup](07-carcara-reference-and-setup.md): Carcará brand (logo colour + mono, vector component icons), generated component pages, install (Win/mac), /setup A remote + B local ([design](../../specs/2026-12-09-carcara-section-design.md)) | both | Done |
| 08 | exercises-ex00-ex05: block library + ex00–ex05 PT/EN starter + solved (carcara); exercise pages pointing to them (lina-cim) | both | Not written |
| 09 | release: create `lina-ufc/lina-cim`, GitHub Pages, CC BY 4.0, links in `.gh` panels (owner-approved step) | lina-cim | Not written |
| 10 | [site-layout](10-site-layout.md): CIM header/footer, dirty-CMYK palette, Ladybug-pattern home, `/tools/` level, tools and applications as data ([layout spec](../../specs/2026-12-08-site-layout-design.md)) | lina-cim | Done |
| 11 | [carcara-essay](11-carcara-essay.md): three-chapter essay on Carcará as it is now (logic and patterns, queries, inside the library); drafts with humanizer + ARS review, then essay pages | lina-cim | Written; Task 1 in progress |
| 12 | [diagram-port](12-diagram-port.md): site diagram renderer ported from figure-system (2018 look), committed SVG per locale, `/diagram` skill, `o-processo` cycle figure + icon variant ([spec](../../specs/2026-12-10-diagram-skill-port-design.md)) | lina-cim | Done |
| 13 | [animated-hero](13-animated-hero.md): Three.js hero (footprints, rise, squares, links, colour) from the course DB; `fortaleza.pracas` from SEFIN; five-neighbourhood binary export ([spec](../../specs/2026-12-11-animated-hero-design.md)) | both | Written |

Order notes: execution order is 01–03, 10, **07**, **11**, 04, 05, 06, 08, 09. The owner asked for the content before the exercise generator (2026-12-09), so 11 (Carcará essay) runs next. The owner moved 07 ahead of the exercises (2026-12-09): the Carcará content and brand come first. 07 does not depend on 04–06. 10 came from the layout spec approved after plan 03; it ran before 04–09, and is numbered 10 so the spec's references to plans 06–08 stay valid. 02 and 03 are independent. 04 must precede 08 because the spike decides whether
exercises are generated or hand-built. 05 → 06 because the pages embed the diagrams; 05 sizes its diagrams for the essay's full-width concept panels (layout spec §10.5). After the MVP:
/cases, /platforms detail pages, ex06–ex11, and Pyodide / rhino3dm growth get their own plans.
