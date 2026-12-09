---
title: "3 · Por dentro"
status: rascunho — revisar
chapter: 3
---

<!--
Draft conventions (removed when the page is built):
  > nota: ...          margin note (short citation or aside)
  ::: painel ... :::   full-width concept panel (eyebrow / título / texto / diagrama)
  [fonte: ...]         where a claim comes from; for review only, never published
Facts: records/carcara-essay-facts-ch2-3.md (F §n below).
-->

# 3 · Por dentro

**O Carcará é uma biblioteca Python com 32 portas para o Grasshopper. Este capítulo abre a biblioteca:
como ela se divide, que regras suas funções seguem, como uma pasta de código vira um item na barra e
como o plugin chega ao computador de quem vai usá-lo.**

## Seis subpacotes

A biblioteca `crc_modules` tem cerca de 4 600 linhas de Python, divididas em seis subpacotes. Cada um
cuida de um assunto:

- `db`: a conexão, as consultas de navegação, a leitura de geometria com filtros e a escrita de
  tabelas, em cerca de 930 linhas e quatro módulos.
- `geometry`: operações sobre geometria em Python puro, a maior parte com a biblioteca `shapely`:
  manipulação de WKT, ponto interno de um polígono, polilinhas duplicadas, agrupamento por contêiner e
  a leitura dos padrões de tracejado.
- `rhino`: tudo o que precisa do Rhino. Construção de malhas de edifícios, deslocamento de curvas,
  conversão entre WKT e geometria do Rhino e o desenho no viewport.
- `svg`: os pedaços de SVG (polilinha, círculo, curva, texto) e a montagem do arquivo final.
- `viz`: a matemática dos quatro gráficos (histograma, dispersão, linhas e mapa de calor), com um
  módulo comum para eixos, rótulos e cores.
- `utils`: cores e gradientes, a origem falsa e o compositor de SQL.

> nota: Contagem por `wc -l`, dezembro de 2026. [fonte: F §3.1]

Só o subpacote `rhino` importa o Rhino, como o capítulo 1 mostrou. O resto roda em qualquer Python
3.11, num computador sem Rhino e sem banco, e é aí que os testes acontecem. O projeto também exige que
tudo funcione igual no Windows e no macOS, e manter o Rhino num canto só torna essa exigência mais
fácil de cumprir.

::: painel
eyebrow: Biblioteca
título: O pacote crc_modules
texto: Cinco subpacotes formam um núcleo em Python puro, testado fora do Rhino. O sexto, `rhino`,
reúne o que depende do Rhino e fica fora dos testes automáticos. Os componentes do Grasshopper chamam
os dois lados.
diagrama: árvore crc_modules com db, geometry, svg, viz, utils num bloco "núcleo (testado)" e rhino
num bloco separado "depende do Rhino"; setas dos componentes para ambos; tamanho relativo de cada
subpacote.
:::

A divisão em subpacotes não acompanha os grupos da barra. Os grupos seguem as tarefas de quem usa; os
subpacotes seguem o que o código precisa. `CRC_ConnectionString`, `CRC_RunQuery` e `CRC_RunCommand`
vivem em `db`, mas aparecem em 03.Utilities. `CRC_ColorCalculator` vive em `utils`, mas aparece em
01.Modeling. Para mudar o comportamento de um componente, o lugar certo é o módulo que ele importa, não
o nome do grupo.

> nota: [fonte: F §3.2; carcara CLAUDE.md, Component Inventory]

## As regras das funções

As funções públicas da biblioteca seguem um contrato curto. Recebem tudo o que usam como parâmetro,
inclusive a string de conexão: nenhuma função depende de um valor guardado em outro lugar do programa
nem lê um arquivo de configuração por conta própria.
Importar um módulo não abre conexão nem grava arquivo. Quando há mais de um resultado, a função devolve
um par ordenado de valores (em Python, uma tupla), como `(linhas, colunas)`, `(geometrias, chaves)` ou
`(Cx, Cy)`. Quando algo dá errado, a função interrompe o trabalho com um erro (uma exceção), e é o
componente que o captura e o escreve no `report`.

> nota: [fonte: F §3.3; carcara CLAUDE.md, Core Library API Contracts]

O contrato tem uma exceção conhecida. As funções que detectam a coluna de geometria e a chave primária
devolvem um resultado vazio quando falham, em vez de interromper com um erro. Uma conexão caída aparece, então,
como "nenhuma coluna de geometria encontrada". Cada execução abre a sua própria conexão e a fecha ao
terminar, com cinco segundos de limite para conectar. Não há reaproveitamento de conexões, e uma
leitura de geometria abre três ou quatro conexões curtas: uma para achar a coluna de geometria, outra
para a chave primária, às vezes uma para a primeira coluna e a última para a consulta.

> nota: [fonte: F §2.0, §3.3; db/connection.py:44-50; db/spatial_query.py:34-35, 73-74, 101-102]

## Uma pasta por componente

Cada componente é uma pasta em `build/components/`, com o nome do componente, por exemplo
`CRC_QueryValues/`. Dentro dela há quatro arquivos (o capítulo 1
contou três peças porque os dois ícones são uma só). `metadata.json` descreve o componente: nome,
apelido, grupo, posição na barra, descrições em inglês e em português, versão, data e, para cada
entrada e saída, o nome, o tipo e se ela recebe um item, uma lista ou uma árvore. `code.py` é o script.
`icon.png` e `icon.svg` são o ícone, o primeiro para a barra do Grasshopper e o segundo para este site.

> nota: [fonte: F §3.4; build/components/CRC_QueryValues/]

Os scripts seguem um molde comum. Nos 18 componentes que usam bibliotecas de terceiros, o cabeçalho
traz uma linha como `# r: psycopg2-binary, shapely`, que pede ao Rhino 8 que instale essas bibliotecas
na primeira execução. Todo script encontra a biblioteca `crc_modules` pela pasta de objetos do usuário
do Grasshopper, sem caminho fixo, o que funciona nos dois sistemas. Grava
no componente a versão e a data, como `v0.5-02-2026-12-09`. Lê as entradas pela posição, e não pelo
nome, para que quem usa possa renomeá-las no canvas sem quebrar nada. O resto, o interruptor
`CToggle` e o `report`, é o que o capítulo 1 descreveu.

A versão tem duas partes. O plugin como um todo está na versão `0.5.0-beta.4`. Cada componente tem a
sua, como `0.5-02`: a linha de lançamento, `0.5`, e um contador que sobe a cada mudança naquele
componente. A data acompanha o contador. Assim, o selo no canvas diz qual versão de cada componente
está aberta.

> nota: [fonte: F §3.4; pyproject.toml:3]

Os quatro gráficos, os quatro exportadores de SVG,
`CRC_ColorCalculator` e `CRC_CurveDisplay` desenham diretamente no viewport do Rhino, com cores,
espessuras e textos próprios. Um script simples não consegue fazer isso, então esses componentes são
escritos de outro jeito: como uma versão própria do componente do Grasshopper (uma classe que o
estende), com acesso direto ao Rhino. O desenho passa por um objeto comum,
`PreviewPayload`, que junta curvas, malhas e textos e calcula a caixa que o Rhino precisa para
enquadrar a cena. Os gráficos e os exportadores também devolvem o desenho como texto SVG, montado com
a biblioteca padrão do Python, sem `matplotlib`.

> nota: [fonte: F §3.5; rhino/preview.py; specs/sdk-components.md]

## Da pasta ao `.ghuser`

O Grasshopper carrega componentes de arquivos `.ghuser`, um formato binário próprio, que o Carcará
nunca escreve à mão. O script `tools/build_userobjects.py` faz essa transformação com o componentizer
do projeto COMPAS, uma ferramenta aberta usada também por outros plugins. O componentizer escreve o
arquivo com `GH_IO.dll`, a peça do próprio Grasshopper que grava e lê seus arquivos, tirada da
instalação local do Rhino 8. Como essa peça é escrita para a plataforma .NET da Microsoft, e não para
Python, o build usa o `pythonnet` para chamá-la. Por isso o build exige um Rhino 8 instalado na
máquina.

> nota: [fonte: F §3.6; tools/build_userobjects.py; vendor/componentizer/VERSION.txt]

Duas adaptações locais mantêm o build funcionando nos dois sistemas. No macOS, o `pythonnet` usa a
versão moderna do .NET. Em ambos, um pequeno módulo grava o ícone sem `System.Drawing`, a biblioteca
de imagens do .NET, que no macOS falha fora de um Rhino aberto. Os dez componentes de desenho no viewport passam por um construtor separado, porque usam o
formato novo de componente de script do Rhino 8. Se um componente falha no build, o erro é informado
e os demais continuam.

::: painel
eyebrow: Build
título: Da pasta ao `.ghuser`
texto: `metadata.json`, `code.py` e o ícone entram no build. O componentizer, com a `GH_IO.dll` do
Rhino, escreve o `.ghuser`. Ao mesmo tempo, um exportador lê as mesmas pastas e gera o
`components.json` que alimenta as páginas de componentes deste site.
diagrama: pasta CRC_<Nome> (três arquivos) → build_userobjects.py (componentizer + GH_IO.dll +
pythonnet) → release/userobjects/CRC_<Nome>.ghuser; ramo paralelo: export_component_docs.py →
components.json → site.
:::

As mesmas pastas alimentam este site. O script `tools/export_component_docs.py` lê cada
`metadata.json` e gera um arquivo, `components.json`, com nomes, entradas, saídas, descrições nos dois
idiomas e ícones. As páginas de componentes e as contagens do capítulo 1 saem desse arquivo, e um teste
falha se ele ficar desatualizado em relação às pastas.

> nota: [fonte: F §3.9; tests/test_export_component_docs.py:141]

## Testes sem banco

O Carcará tem 455 testes, em 19 arquivos, executados com o `pytest`, uma ferramenta de testes para
Python; na máquina de desenvolvimento rodam em menos de um segundo. Nenhum deles
abre uma conexão real. A conexão é trocada por um objeto falso (um dublê de teste, na
terminologia de Meszaros, 2007), que devolve as linhas que o teste
escolher e guarda o SQL que recebeu. O teste então confere o texto: se a leitura usa os sinais
negativos da origem falsa, se `Cx` e `Cy` aparecem exatamente como foram digitados, se há `ORDER BY`
quando a tabela tem chave primária.

> nota: [fonte: F §3.7; tests/test_spatial_query.py:267-329]

Fica de fora o que depende do Rhino: o subpacote `rhino` e os scripts dos componentes. Essa parte só
pode ser conferida dentro do Rhino, o que é mais um motivo para manter os scripts finos. Os scripts
dos gráficos e dos exportadores ainda não são, como mostra a lista de melhorias abaixo.

## Instalar é copiar uma pasta

O que se instala é a pasta `release/` inteira: a biblioteca `crc_modules`, os 32 arquivos `.ghuser` e
um `version.txt`. Ela é copiada, com o nome `carcara`, para a pasta de objetos do usuário do
Grasshopper. Copiar só os `.ghuser` não basta: os componentes aparecem na barra, mas falham com "No
module named 'crc_modules'", porque não encontram a biblioteca.

> nota: [fonte: F §3.8; carcara CLAUDE.md, Build Pipeline]

Para quem usa, há um instalador: um arquivo do Grasshopper com um script que baixa o repositório do
GitHub, compara a versão instalada com a disponível e pede confirmação antes de atualizar, reinstalar ou voltar a uma versão anterior. Antes de substituir a pasta,
guarda uma cópia compactada da instalação atual e a restaura se algo der errado. As bibliotecas de
terceiros, `psycopg2` e `shapely`, não vêm no pacote: o Rhino as instala na primeira execução de cada
componente. O plugin pede Rhino 8 e um PostgreSQL 14 ou mais recente com PostGIS 3. A página de
instalação deste site descreve o passo a passo.

> nota: [fonte: F §3.8; build/installer/install_carcara.py:137-340]

## O que ainda falta

O plugin mantém uma lista de melhorias adiadas, com o motivo de cada adiamento. As principais: tirar dos
32 scripts os mesmos quatro auxiliares de leitura de entradas e pô-los num módulo comum; afinar os
scripts dos gráficos e dos exportadores, levando para a biblioteca a reorganização das árvores de
dados; e escrever o contrato entre os exportadores de SVG e o componente que monta o arquivo. A lista
registra também um erro conhecido: uma origem falsa negativa, possível em coordenadas geográficas
(latitude e longitude) no Brasil, gera um SQL inválido. Com coordenadas UTM, como as do curso, isso
não acontece. E registra os pontos em que a documentação interna ainda descreve uma versão anterior
do código. São os pontos de entrada mais diretos para quem quer contribuir.

> nota: [fonte: carcara docs/improvements.md]

O código está em github.com/lina-ufc/carcara, sob a licença GPL-3.0 (o texto deste site usa CC BY
4.0). Para quem vai estender o plugin, o caminho é curto.

::: painel
eyebrow: Contribuir
título: Como estender o Carcará
texto: Escrever a função em `crc_modules`, com teste, e rodar `conda run -n carcara pytest tests/`.
Criar a pasta do componente com `metadata.json`, `code.py` e os dois ícones; ao mudar um componente
existente, subir `componentVersion` e `date`. Gerar os `.ghuser` com `tools/build_userobjects.py`
(exige Rhino 8), atualizar `components.json` com `tools/export_component_docs.py` e copiar `release/`
para o Grasshopper com `tools/deploy.py`.
diagrama: cinco passos em linha: função + teste → pasta do componente → build → export docs → deploy;
cada passo com o comando.
:::

## Publicação

- COMPAS. *compas-actions.ghpython_components*. GitHub. Disponível em:
  https://github.com/compas-dev/compas-actions.ghpython_components. [data de acesso a incluir]
- MESZAROS, G. *xUnit test patterns: refactoring test code*. Upper Saddle River: Addison-Wesley,
  2007.
- Software citado: PostgreSQL, PostGIS, Rhino 8 e Grasshopper (Robert McNeel & Associates),
  `psycopg2`, `shapely`, `pythonnet` e `pytest`. [referências completas a incluir na página de
  Referências do site]
