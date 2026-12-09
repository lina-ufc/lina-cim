---
title: Database setup
sidebar:
  order: 0
---

:::caution[Draft — to review]
Text drafted from the course database specification; not yet reviewed by the author.
:::

The Carcará exercises read Fortaleza base data from a PostGIS database named `carcara_curso`. You can get it two ways, and both end in the **same schemas and tables**, so every exercise runs unchanged. Only the `CRC_ConnectionString` inputs differ.

| Path | For whom | What you need |
| --- | --- | --- |
| [A. Remote](/en/setup/remote/) | course students, lab members | VPN or UFC network, and a login on `carcara_curso` |
| [B. Local](/en/setup/local/) | anyone, offline or outside UFC | PostgreSQL + PostGIS on your machine, and the base files from LInA |

## What the database contains

| Schema.table | Geometry | Notes |
| --- | --- | --- |
| `fortaleza.bairros` | MultiPolygon, SRID 31984 | 118 neighbourhoods, with `bairro` and `regional` |
| `fortaleza.edificacoes` | MultiPolygon, SRID 31984 | about one million buildings: `altura`, `area`, `pav_arredo`, `pav_trunca`, `galpao` |
| `fortaleza.pontos_onibus` | Point, SRID 31984 | 4,783 bus stops (ETUFOR 2015) |
| `fortaleza.covid_julho` | none | monthly cases, deaths and recoveries per neighbourhood |
| `sandbox` | none | empty and writable: exercises that create tables write here |

The `fortaleza` schema is read-only. SRID 31984 is SIRGAS 2000 / UTM 24S; use `CRC_FindCorrectionParameters` to get the `Cx` and `Cy` false origin.

## Writing to the sandbox

On a shared server every student writes to the same `sandbox`. Prefix your table names with your login, for example `sandbox.joao_silva_volumes`, so students do not collide. The exercises do this automatically.
