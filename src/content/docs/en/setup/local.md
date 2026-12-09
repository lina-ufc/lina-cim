---
title: B. Local database
sidebar:
  order: 2
---

:::caution[Draft — to review]
Text drafted from the course database specification; not yet reviewed by the author.
:::

Build the same database on your own machine. It works offline and outside UFC.

## 1. Install PostgreSQL 16 with PostGIS

- **macOS**: [Postgres.app](https://postgresapp.com). It includes PostGIS, `psql` and `shp2pgsql`. Add `/Applications/Postgres.app/Contents/Versions/latest/bin` to your PATH.
- **Windows**: the EDB PostgreSQL installer, then Stack Builder, Spatial Extensions, PostGIS bundle. Add `C:\Program Files\PostgreSQL\<version>\bin` to your PATH.

## 2. Create the database

```bash
createdb carcara_curso
```

## 3. Load the base data

Get the base files (the `arquivos_base` folder) from LInA; they are not published on this site. Then, from the Carcará repository root:

```bash
conda run -n carcara python tools/setup_course_db.py --data <path>/arquivos_base --target "dbname=carcara_curso"
```

Add `--skip edificacoes` for a quick, light load: the buildings are one million rows.

## 4. Connect

In `CRC_ConnectionString`, set `database` to `carcara_curso`, `port` to `5432` and `CToggle` to True. In the dialog enter host `localhost` and your local user and password. Read `report`.

## Re-running

The loader is idempotent: it drops and reloads the `fortaleza` tables and keeps `sandbox`. Passwords come from `~/.pgpass` or `PGPASSWORD`, never from the command line.

:::caution
Never save a `.gh` file with a live `CString` in a shared folder or a repository.
:::
