---
title: A. Banco remoto
sidebar:
  order: 1
---

:::caution[Rascunho — revisar]
Texto redigido a partir da especificação do banco do curso; ainda não revisado pelo autor.
:::

Use o servidor do LInA. Você precisa de um login e deve estar na rede da UFC ou na VPN do LInA.

1. Conecte-se à rede da UFC ou à VPN do LInA.
2. Peça um login à coordenação do curso. Você recebe host, porta, usuário e senha.
3. No Grasshopper (aba `Carcara`), coloque o `CRC_ConnectionString` e preencha:

| Entrada | Valor |
| --- | --- |
| host | `<host>` |
| port | `5432` |
| database | `carcara_curso` |
| user | `<usuario>` |
| password | `<sua-senha>` |

4. Ponha `CToggle` em True e leia `report`. Depois rode `CRC_QuerySchemaNames`: ele deve listar `fortaleza` e `sandbox`.

:::caution
Nunca salve um `.gh` com um `CString` ativo em uma pasta compartilhada ou em um repositório. A senha viaja dentro do `CString`, codificada, mas não criptografada.
:::
