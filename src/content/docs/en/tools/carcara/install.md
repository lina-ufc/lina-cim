---
title: Install
sidebar:
  order: 1
---

:::caution[Draft — to review]
Text drafted from the Carcará README; not yet reviewed by the author.
:::

## Prerequisites

- Rhino 8, on Windows 10/11 or macOS.
- An internet connection during the installation.

No git, no pip, no manual file copying.

## Steps

1. Download the installer, [`carcara_setup_rev00.gh`](https://github.com/lina-ufc/carcara/raw/master/build/installer/carcara_setup_rev00.gh), a small Grasshopper definition that bootstraps the plugin.
2. Drag it onto the Grasshopper canvas and set the `install` toggle to **True**. The installer downloads the latest release, copies it to the UserObjects folder, keeps a timestamped backup and rolls back on failure.
3. Restart Grasshopper.

## Where it installs

- Windows: `%APPDATA%\Grasshopper\UserObjects\carcara\`
- macOS: `~/Library/Application Support/McNeel/Rhinoceros/8.0/Plug-ins/Grasshopper (b45a29b1-4343-4035-989e-044e8580d9cf)/UserObjects/carcara/`

The Python dependencies `psycopg2` and `shapely` install on first use, through Rhino 8's `# r:` package directive.

## Check

After the restart, the Grasshopper ribbon shows a **Carcará** tab with four groups: 01.Modeling, 02.Queries, 03.Utilities and 04.Dataviz. See the [components](../components/).

## Next

[Set up the database](../../../setup/).
