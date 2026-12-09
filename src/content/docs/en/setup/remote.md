---
title: A. Remote database
sidebar:
  order: 1
---

:::caution[Draft — to review]
Text drafted from the course database specification; not yet reviewed by the author.
:::

Use the LInA server. You need a login, and you must be on the UFC network or the LInA VPN.

1. Connect to the UFC network or the LInA VPN.
2. Ask the course coordination for a login. You receive a host, a port, a user name and a password.
3. In Grasshopper (the `Carcara` tab), place `CRC_ConnectionString`. On the canvas set `database` to `carcara_curso` and `port` to `5432`, then set `CToggle` to True.
4. A dialog opens. Enter host `<host>`, user `<user>` and password `<your-password>`.
5. Read `report`. The `CString` output goes to the other Carcará components. Then run `CRC_QuerySchemaNames`: it should list `fortaleza` and `sandbox`.

:::caution
Never save a `.gh` file with a live `CString` in a shared folder or a repository. The password travels inside the `CString`, encoded but not encrypted.
:::
