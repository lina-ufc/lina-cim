---
title: Instalar
sidebar:
  order: 1
---

:::caution[Rascunho — revisar]
Texto rascunhado a partir do README do Carcará; ainda não revisado pelo autor.
:::

## Pré-requisitos

- Rhino 8, no Windows 10/11 ou no macOS.
- Conexão com a internet durante a instalação.

Sem git, sem pip, sem copiar arquivos à mão.

## Passos

1. Baixe o instalador, [`carcara_setup_rev00.gh`](https://github.com/lina-ufc/carcara/raw/master/build/installer/carcara_setup_rev00.gh), uma pequena definição do Grasshopper que instala o plugin.
2. Arraste-o para a tela do Grasshopper e mude o alternador `install` para **True**. O instalador baixa a versão mais recente, copia para a pasta UserObjects, guarda uma cópia de segurança com data e hora e desfaz tudo se algo falhar.
3. Reinicie o Grasshopper.

## Onde é instalado

- Windows: `%APPDATA%\Grasshopper\UserObjects\carcara\`
- macOS: `~/Library/Application Support/McNeel/Rhinoceros/8.0/Plug-ins/Grasshopper (b45a29b1-4343-4035-989e-044e8580d9cf)/UserObjects/carcara/`

As dependências Python `psycopg2` e `shapely` são instaladas no primeiro uso, pela diretiva de pacotes `# r:` do Rhino 8.

## Conferir

Depois de reiniciar, a faixa do Grasshopper mostra a aba **Carcará** com quatro grupos: 01.Modeling, 02.Queries, 03.Utilities e 04.Dataviz. Veja os [componentes](../components/).

## Próximo

[Configurar o banco de dados](../../../setup/).
