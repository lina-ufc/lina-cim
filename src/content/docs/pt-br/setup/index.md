---
title: Banco de dados
sidebar:
  order: 0
---

:::caution[Rascunho — revisar]
Texto redigido a partir da especificação do banco do curso; ainda não revisado pelo autor.
:::

Os exercícios do Carcará leem dados-base de Fortaleza em um banco PostGIS chamado `carcara_curso`. Há dois caminhos, e ambos terminam nos **mesmos esquemas e tabelas**, então todo exercício roda sem mudanças. Só as entradas do `CRC_ConnectionString` mudam.

| Caminho | Para quem | O que você precisa |
| --- | --- | --- |
| [A. Remoto](/pt-br/setup/remote/) | estudantes do curso, membros do laboratório | VPN ou rede da UFC, e um login em `carcara_curso` |
| [B. Local](/pt-br/setup/local/) | qualquer pessoa, offline ou fora da UFC | PostgreSQL + PostGIS na sua máquina e os arquivos-base do LInA |

## O que o banco contém

| Esquema.tabela | Geometria | Notas |
| --- | --- | --- |
| `fortaleza.bairros` | MultiPolygon, SRID 31984 | 118 bairros, com `bairro` e `regional` |
| `fortaleza.edificacoes` | MultiPolygon, SRID 31984 | cerca de um milhão de edificações: `altura`, `area`, `pav_arredo`, `pav_trunca`, `galpao` |
| `fortaleza.pontos_onibus` | Point, SRID 31984 | 4.783 paradas de ônibus (ETUFOR 2015) |
| `fortaleza.covid_julho` | nenhuma | casos, óbitos e recuperados mensais por bairro |
| `sandbox` | nenhuma | vazio e gravável: exercícios que criam tabelas escrevem aqui |

O esquema `fortaleza` é somente leitura. SRID 31984 é SIRGAS 2000 / UTM 24S; use `CRC_FindCorrectionParameters` para obter a origem falsa `Cx` e `Cy`.

## Escrevendo no sandbox

Em um servidor compartilhado, todos os estudantes escrevem no mesmo `sandbox`. Prefixe o nome das suas tabelas com o seu login, por exemplo `sandbox.joao_silva_volumes`, para que ninguém colida com ninguém. Os exercícios fazem isso automaticamente.
