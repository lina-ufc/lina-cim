---
title: B. Banco local
sidebar:
  order: 2
---

:::caution[Rascunho — revisar]
Texto redigido a partir da especificação do banco do curso; ainda não revisado pelo autor.
:::

Monte o mesmo banco na sua máquina. Funciona offline e fora da UFC.

## 1. Instale PostgreSQL 14+ com PostGIS 3+

- **macOS**: [Postgres.app](https://postgresapp.com). Inclui PostGIS, `psql` e `shp2pgsql`. Adicione `/Applications/Postgres.app/Contents/Versions/latest/bin` ao PATH.
- **Windows**: o instalador EDB do PostgreSQL, depois Stack Builder, Spatial Extensions, PostGIS bundle. Adicione `C:\Program Files\PostgreSQL\<versão>\bin` ao PATH.

## 2. Crie o banco

```bash
createdb carcara_curso
```

## 3. Carregue os dados-base

Peça os arquivos-base (a pasta `arquivos_base`) ao LInA; eles não são publicados neste site. Depois baixe o zip do repositório do Carcará em <https://github.com/lina-ufc/carcara> (Code → Download ZIP) e descompacte. Na pasta descompactada, rode o carregador com Python 3.9+ puro (sem pacotes extras):

```bash
python tools/setup_course_db.py --data <caminho>/arquivos_base --target "dbname=carcara_curso"
```

Acrescente `--skip edificacoes` para uma carga rápida e leve: as edificações são um milhão de linhas.

## 4. Conecte

No `CRC_ConnectionString`, defina `database` como `carcara_curso`, `port` como `5432` e `CToggle` como True. No diálogo, informe host `localhost` e seu usuário e senha locais. Leia `report`.

## Executar de novo

O carregador é idempotente: apaga e recarrega as tabelas de `fortaleza` e mantém o `sandbox`. As senhas vêm de `~/.pgpass` (Windows: `%APPDATA%\postgresql\pgpass.conf`) ou `PGPASSWORD`, nunca da linha de comando.

:::caution
Nunca salve um `.gh` com um `CString` ativo em uma pasta compartilhada ou em um repositório.
:::
