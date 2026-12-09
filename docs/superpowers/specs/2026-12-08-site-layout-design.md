# Site layout and visual identity — design

Date: 2026-12-08. Status: approved by the owner in conversation (mockup v4). Amends
[`2026-12-08-cim-site-design.md`](2026-12-08-cim-site-design.md) §5, §6, §8.2 and §8.8.

Mockup: [`assets/2026-12-08-site-layout/home-mockup.html`](assets/2026-12-08-site-layout/home-mockup.html)
(the built page; it expects the brainstorm server's `/files/` paths for fonts, the logo and the render).
[`home-mockup.src.html`](assets/2026-12-08-site-layout/home-mockup.src.html) is its source with
`{{weight/icon}}` placeholders for Phosphor icons.

## 1. Intent and why

The plan 03 skeleton is Starlight's documentation layout: a sidebar on every page and a home with a
heading and two cards. The owner found it confusing on three counts. The sidebar is everywhere, the
home does not say what the site is, and a visitor does not know where to start.

The owner's vision has also grown. CIM is the approach. Around it, LInA builds a **family of tools**
that all work on the same urban database: standalone platforms, notebooks, Python tools, Grasshopper
plugins and definitions. **Carcará is the base**, the most generic and flexible set. **Specific tools**
sit on top of it, each answering one urban question and usually coming from a paper. The first one is
the reachability work (2022). The site must grow by adding tools without being rebuilt.

The model for the layout is the Ladybug Tools site: a top bar, a full-width image, a short
"why", the tools, a map of how they connect, cases, and a footer with link columns. Only the
pattern is borrowed. No Ladybug text, artwork or branding is reused.

## 2. Goals

1. The home says what CIM is and what a visitor can do here before asking anything.
2. One obvious path per audience: students (PT first) and researchers (EN first).
3. Tools are first-class. Each tool has a card on the home and its own front page.
4. A sidebar appears only where people read in sequence: tool reference, exercises, and the
   step-by-step parts of Approach and Data.
5. The visual identity comes from the owner's own material: the Fortaleza render and the
   `CIM_rev01` framework diagram.

## 3. Non-goals and anti-goals

- Non-goal: a separate brand name for the tool family. The site keeps the CIM title.
- Non-goal: writing real section content. That stays in plans 06–08. This design changes layout
  and theme only.
- Anti-goal (replaces spec §5 "presenting CIM as a product…"): presenting **Carcará as CIM**, or
  presenting any one tool as the whole. CIM is the approach. The tools are what LInA builds with it.
- Anti-goal (replaces spec §5 "a look that breaks the LInA visual identity"): text overlapping the
  render or other images, colours outside the palette below, and inventing data or metrics for the
  page.

## 4. Constraints

- Static output, GitHub Pages, one base URL from `site.json` (unchanged).
- PT and EN have the same tree, and the locale check stays (unchanged).
- Icons: Phosphor only, taken from `../lina-design-system/assets/icons/phosphor/` (MIT). No emoji. Exception (2026-12-09): Carcará's own logo and component icons, from carcara.
- Fonts: Outfit and JetBrains Mono (already vendored in plan 03).
- Windows and macOS both work for any script (unchanged).
- Motion respects `prefers-reduced-motion`.

## 5. Approaches considered

| | Approach | Trade-off | Verdict |
| --- | --- | --- | --- |
| **A** | **Keep Astro + Starlight. Add custom Astro pages and layouts for the home, section fronts and tool fronts. Keep Starlight's docs layout for sequential reading** | Keeps i18n, search, the locale check and the plan 03 work. Two layout systems to keep coherent, sharing one header, footer and token set | **chosen** (Claude's call, not put to the owner as a choice; it keeps everything already built) |
| B | Drop Starlight and write every page as a custom Astro layout | Full control. Loses built-in search, i18n routing and sidebar generation, so plan 03 is mostly redone | rejected |
| C | Restyle Starlight only (CSS and component overrides) | Cheapest. Cannot produce the Ladybug-style home and section pages without fighting the docs layout | rejected |

## 6. Decided design

### 6.1 Palette ("dirty CMYK")

The owner described the colours: cyan carries 20% yellow, magenta carries 20% yellow, yellow carries
30% magenta, plus some grays. The values were sampled from the render and `CIM_rev01.ai`.

| Token | Hex | Role |
| --- | --- | --- |
| magenta | `#D60E4E` | single primary accent: buttons, highlights, the CIM tile |
| magenta-deep | `#A10B3C` | pressed state, plane on magenta |
| magenta-diagram | `#EC2B7C` | the diagram's discontinuous flow |
| cyan | `#16B3D1` | the diagram's continuous flow, the Utilities group, live status |
| cyan-deep | `#078E98` | cyan for text on light backgrounds |
| yellow | `#E39C0D` | highlights, duotone icon planes, years in the cases band |
| orange | `#DD6C25` | data colour (render ramp), the Dataviz group |
| ink | `#373535` | text; dark bands (tools tile, cases, footer) |
| gray | `#737476` | secondary text; the diagram's output boxes |
| gray-light | `#BDB4AA` | secondary text on dark bands |
| page | `#F2ECE4` | page background |
| panel | `#E5D9CC` | panels; it is also the render's floor colour, so the hero blends in |
| hairline / control | `#DDD3C7` / `#B9AFA4` | 1px lines and borders |

The render's ramp (magenta to teal through orange, yellow and green) may be used as a data gradient,
for example in the hero caption. It is not used for UI chrome.

Exact values may be tuned by the builder, but only toward the render and the diagram.

### 6.2 LInA's place

LInA is the lab that develops the tools. Its full logo (creme variant) appears **in the footer**,
with the credit line, and not in the header. The header identity is the CIM title.

### 6.3 Header

A fixed top bar, see-through over the hero, that becomes solid (page colour, blur, hairline) after
40 px of scroll.

- Left: a magenta "CIM" tile plus "Modelagem da Informação da Cidade" (EN: "City Information
  Modeling"), with the other language's title as a small subtitle.
- Centre: Abordagem · Ferramentas ▾ · Casos · Aprender ▾ · Sobre.
- Right: search, the PT | EN switch, GitHub.
- Below 860 px the centre nav collapses into a menu.

### 6.4 Home, top to bottom

1. **Hero, full screen** (`min-height: 100dvh`). The owner's Fortaleza render (`Carcará.png`,
   2499×1295) is drawn at 94% of the width, anchored bottom-left. The title block sits in the render's
   empty upper-right area, behind a soft panel-coloured halo, so text never sits on buildings. The
   title has inline icon pills: "Modelagem da [database] **Informação** da [buildings] Cidade". Then
   one line of lede, one primary button ("Comece aqui") and a quieter researcher link. A caption pill
   bottom-right gives the render's credit and its colour ramp, with "cor: [atributo]" until the owner
   names the attribute.
   **Parallax:** the render moves at 55% of scroll speed. The title block drifts up at 25% and fades
   as the hero leaves. It is off under reduced motion.
2. **What is CIM.** Left: the central argument as a large line ("Um edifício não é uma cidade
   pequena.") and one paragraph. Right: four traits in a 2×2 ruled grid with duotone icons (Centrado
   em dados, Incremental, Paramétrico, Reprodutível).
3. **Ferramentas, a bento layout** (not three equal cards). Carcará is the large dark tile (7 of 12
   columns, two rows). It holds the status, a description, chips (Grasshopper plugin, Rhino 8,
   Windows + macOS), its 32 components drawn as squares coloured by group (6/9/7/10), and a "Conhecer"
   button. Beside it are the in-development tool tile ("[nome] · Alcançabilidade", reachability
   2022) and a dashed "Próximas ferramentas" tile.
4. **How the pieces connect.** A redraw of the owner's `CIM_rev01` diagram, in its own visual language
   (dark hexagon server, outlined tool circles, cyan background apps, hatched "Modelador algorítmico",
   gray output boxes, cyan continuous and magenta dashed flows), with its legend. Nodes link to tool
   pages. The Carcará tag under IVP is Claude's reading of the diagram and needs the owner's check.
5. **Cases timeline** on a dark band: 2017 · 2020 · 2022 · 2025 (in progress), each with a title, one
   line and the tool chip it used.
6. **Two paths**: student (magenta tile, four steps: concepts, data, database, exercises) and
   researcher (panel tile, four steps: argument, framework, evidence, tools).
7. **Footer** on ink: the LInA logo and credit, then columns Aprender / Ferramentas / Sobre, then
   CC BY 4.0 and PT · EN.

### 6.5 Information architecture change

Spec §8.2 gains a tools level. `/carcara/` moves under it, and the structure is ready for more tools:

```
/                       home (6.4)
/approach/              section front (custom layout) → chapters (essay layout, §10.5)
/data/                  section front (custom layout) → chapters (docs layout with sidebar)
/tools/                 tools index (the bento, full)
/tools/carcara/         tool front (custom layout) → overview · install · components (generated) · exercises
/tools/<next>/          same shape for each new tool
/cases/                 cases index → one page per case, linking the tools it used
/setup/                 database A / B (docs layout)
/exercises/             index + pages (docs layout), grouped by tool
/glossary/ /references/ /credits/  (docs layout)
/about/                 LInA, team, publications
```

Every tool front page has the same shape: what it is and what question it answers, status, kind and
paper, install, then links into its reference and exercises.

### 6.6 What stays from plan 03

`site.json` and the base URL; the pt-br/en tree and the locale check; Starlight for search, i18n and
docs pages; the vendored fonts; the forced-light theme. The LInA token CSS stays vendored (the footer
logo and the icons come from there), but the Starlight mapping in `lina-theme.css` moves to the new
palette.

## 7. Left to the builder

- How the custom pages share the header and footer with Starlight pages (an Astro layout wrapping
  Starlight's `<StarlightPage>`, or component overrides of Header and Footer).
- Image handling: Astro `<Image>` / responsive sizes for the 4 MB render (AVIF/WebP, `srcset`).
- The mobile layout of the hero (the mockup stacks the text above a smaller render).
- Whether the diagram ships as an inline SVG component or a file.

## 8. Calls made after the builder check (owner may override)

- **Sources.** Render: `src/assets/render-fortaleza.png` (from `~/Downloads/Carcará.png`, owner's own work, OK to publish). Diagram:
  Drive `Shared drives/LInA_PESQUISA/CARCARA/ARQUIVOS DE SISTEMA/CIM_rev01.ai`, which is PDF-compatible.
  The mockup already has a hand redraw as inline SVG, so the plan reuses that and needs no `.ai` export.
- **`/carcara/` moves to `/tools/carcara/` without redirects.** Today it is a stub in both locales and nothing is
  published, so there are no old URLs to keep.
- **Content as data.** Tools and cases are Astro content collections (one entry per tool or case, both
  locales). Adding a tool means adding an entry, and the home bento, the tools index and the diagram's links read
  from it. Carcará's component counts per group come from plan 02's `components.json`, never typed by hand.
- **One header and footer on every page.** The see-through-then-solid behaviour applies only on pages with a
  full-screen hero (the home). Docs pages get the solid variant from the start. Starlight's search and
  language picker are kept inside it (component overrides).
- **Mobile hero.** Below 860 px the hero is not full-screen: the text sits above the render. The parallax
  and fade are off.
- **Placeholders.** An unnamed tool is a tile that links nowhere until it has a name and a page. Cases ship as
  the timeline only, and the case pages come with content (plan 06+). A placeholder never fails the build. Both
  locales still need the file.
- **EN copy.** Claude translates the PT copy, and the owner reviews it with the drafted pages.
- **Path and nav links** point to the section front pages that exist now (stubs) until the chapters land.

## 9. Open with the owner

1. ~~What attribute does the render's colour encode?~~ Answered 2026-12-09: distance to the nearest public square (caption PT "cor: distância à praça pública mais próxima", EN "colour: distance to the nearest public square").
2. Is the Carcará tag under IVP in the diagram right?
3. ~~The name of the reachability tool.~~ Void: see §10.
4. ~~One-line descriptions of the 2017 and 2020 cases.~~ Void: see §10.

## 10. Amendment 2026-12-09: applications replace cases

The owner rejected the cases timeline and the "Fortaleza como laboratório" band. This section
replaces §6.4 item 5, the cases parts of §6.5 and §8, and the in-development tool tile of §6.4 item 3.
§9 items 3 and 4 are void.

### 10.1 The model

- **Carcará is the platform.** It is the only piece built as a plugin so far. It gives access to the
  urban data in PostGIS and lets people manipulate it in Grasshopper. The site calls it a tool and keeps
  the "Ferramentas" level, because more plugins may come.
- **Applications are built on Carcará.** Each one implements a theory and its metrics for one urban
  question, using Carcará's representation of the data. It may come from a publication or not. An
  application may become a branded plugin later. That is not the focus now, so applications have
  descriptive names and no brand.
- The first four, in this order:

| Slug | PT / EN name | Basis (Zotero key, record `records/10-zotero-sources.md`) |
| --- | --- | --- |
| `reachability` | Alcançabilidade / Reachability | Cardoso, Cavalcante, Alexandrino, Fiuza, Moreira, SIGraDi 2022, DOI 10.5151/sigradi2022-sigradi2022_210 (DWQEQE7Y) |
| `heritage-ambience` | Ambiência do patrimônio / Heritage ambience | Moreira (Sousa), master's thesis, UFC 2018 (CZNCZ937); Moreira, Cardoso, Beirão, PNUM 2019 (FQ9HNEBV) |
| `thermal-comfort` | Conforto térmico / Thermal comfort | Passos Filho, master's thesis, UFC 2021 (77H4G9YW); Passos Filho, Cardoso, V!RUS 19, 2019 (FPRQGK26) |
| `spacematrix` | Spacematrix | No publication of the lab: an exploration. Theory: Berghauser Pont & Haupt 2009, 2023 (9XBPRJB9, 9TII2Y8F) |

### 10.2 Every application page has the same shape

1. **Contexto / Context**: the urban question and where it came from.
2. **Teoria / Theory**: the theory behind it, with its key references.
3. **Métricas / Metrics**: what is measured and how.
4. **Ferramentas / Tools**: what is available to run it (Carcará components, Grasshopper definitions,
   scripts), and its status.
5. **Publicação / Publication**: when one exists, the full citation. This is the only place a paper or
   thesis is named: no source chips or badges on tiles or headers (owner, 2026-12-09). All four applications
   show the status "em desenvolvimento".

Text is drafted from the sources above and flagged `rascunho — revisar` until the owner reviews it.

### 10.3 Layout and IA changes

- Nav: Abordagem · Ferramentas ▾ · **Aplicações ▾** · Aprender ▾ · Sobre. "Casos" is gone.
- `/cases/` is removed. `/applications/` lists the applications, and `/applications/<slug>/` is one page per
  application. Both use the custom (splash) layout. The `cases` collection becomes `applications`.
- Home: the cases band is removed. The tools section shows Carcará as the large platform tile with the four
  applications beside it ("built on Carcará"), and a slim dashed "Próximas aplicações" row.
- The diagram's nodes link to Carcará and to the application pages where they match.
- The researcher path's third step points to `/applications/`.

### 10.4 Paths by goal (owner, 2026-12-09)

The home's two paths (§6.4 item 6) are named by goal, not by audience: **Aprender a usar / Learn to use it**
(concepts, data, database, exercises) and **Entender a abordagem / Understand the approach** (argument,
framework, applications, tools). A visitor picks what they want to do, not who they are. The steps and links stay.

### 10.5 Essay layout for the CIM concepts (owner, 2026-12-09)

The `/approach/` chapters (the argument and the framework: "Entender a abordagem") get their own
layout, distinct from the docs layout used by tools, setup, data and exercises. The owner chose a
long-form essay (A) mixed with visual concept panels (C). This replaces goal 4's "step-by-step parts
of Approach" for `/approach/`; `/data/` keeps the docs layout (step-by-step, "Aprender a usar").

Each chapter is one scrolling page, no sidebar:

```
 2 · EDIFÍCIO ≠ CIDADE                         ‹ 1   capítulos ▾   3 ›
 lede (one or two sentences, large, light)
 ─────────────────────────────────────────────
 texto em coluna de leitura .............   | nota: Sousa 2022, p. 41
 .........................................  |
 ┌───────────────── painel de conceito (largura total) ─────────────────┐
 │ EYEBROW            │  diagrama / figura                               │
 │ Título curto       │                                                  │
 │ 2–3 frases         │                                                  │
 └──────────────────────────────────────────────────────────────────────┘
 texto continua ........................   | nota: ...
 ─────────────────────────────────────────────
 Publicação (citações completas)              ‹ 1 · anterior   próximo · 3 ›
```

- **Chapter header:** number, title, lede; chapter navigation (previous, list of chapters, next) at
  the top and again at the bottom.
- **Reading column:** about 68ch, the site's type scale, generous line height.
- **Margin notes:** short citations and asides sit in the right margin on wide screens and fold in
  under their paragraph below 860 px. Full citations go in the closing **Publicação / Publication**
  section (same rule as §10.2: no source chips).
- **Concept panels (the C part):** full-width breaks in the essay, each one concept: eyebrow, short
  title, two or three sentences, and a diagram or figure. Same visual language as the home sections
  (panel colour, eyebrow, duotone icons where an icon helps). Plan 05's interactive diagrams sit in
  these panels.
- No Starlight pagination (the chapter navigation replaces it); search still indexes the pages.
- Both locales, same structure. Mechanics (splash template plus an essay component set, or a page
  frame override scoped to `/approach/`) are the builder's call in plan 06.

