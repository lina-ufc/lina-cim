---
title: "1 · A lógica"
status: rascunho — revisar
chapter: 1
---

<!--
Draft conventions (removed when the page is built in Task 6):
  > nota: ...          margin note (short citation or aside)
  ::: painel ... :::   full-width concept panel (eyebrow / título / texto / diagrama)
  [fonte: ...]         where a claim comes from; for review only, never published
-->

# 1 · A lógica

**O Carcará liga um banco de dados espacial ao Grasshopper. A cidade fica guardada no banco, e cada
componente leva ao canvas só a parte que o desenho precisa.**

## O banco e o canvas

Quem projeta a cidade trabalha com dois materiais. O primeiro é a informação: lotes, edificações,
alturas, usos, vias, cada um com seus atributos e sua geometria. Esse material mora num banco de dados
espacial, e no Carcará esse banco é o PostgreSQL com a extensão PostGIS. O segundo material é a forma:
o modelo que se desenha, testa e redesenha. Ele mora no Rhino e no Grasshopper, cuja área de trabalho,
onde os componentes são ligados por fios, se chama canvas.

No Carcará, o banco é o repositório central da cidade. As aplicações se conectam a ele, pedem a porção
de que precisam e devolvem a ele o que produzem. O Grasshopper não guarda a cidade. Ele lê uma parte,
trabalha sobre ela e pode gravar o resultado de volta, onde um SIG como o QGIS o encontra.

> nota: A ideia do banco como repositório central, com fluxo contínuo de informação entre aplicações,
> vem de Sousa (2018, p. 74). [fonte: records/carcara-essay-sources.md §1.2]

O PostgreSQL é livre, tem uma comunidade ativa e responde a SQL, a linguagem de consulta dos bancos
relacionais. Com ela se pede só as linhas e colunas necessárias, sem carregar a cidade inteira. O
PostGIS executa as operações espaciais, como interseções e distâncias, dentro do próprio banco, perto
dos dados. O Grasshopper é uma interface de programação visual: o processo aparece como um diagrama, e
quem não domina uma linguagem de programação ainda consegue montá-lo e lê-lo.

> nota: Sousa (2018, p. 68, 74). [fonte: sources §1.2]

::: painel
eyebrow: Fluxo
título: Do banco ao canvas
texto: O componente monta uma consulta SQL e a envia ao banco. O PostGIS responde com linhas de dados e
com geometria escrita como texto, no formato WKT (well-known text). O Carcará transforma essa resposta
em listas e em geometria do Grasshopper. Para gravar, o caminho é o mesmo, no sentido inverso.
diagrama: canvas → componente → biblioteca crc_modules → PostgreSQL/PostGIS → linhas + WKT →
biblioteca → listas e geometria no canvas; seta de volta para a escrita.
:::

## Um componente é a face de uma biblioteca

O Carcará tem 32 componentes em Python, em quatro grupos na barra do Grasshopper: 01.Modeling (6),
02.Queries (9), 03.Utilities (7) e 04.Dataviz (10). A barra mostra ainda um 33º item, `CRC_SRID`, uma
lista de valores nativa do Grasshopper para escolher o sistema de coordenadas. Cada componente Python
é um script curto: lê as entradas, converte os tipos, chama uma função da biblioteca `crc_modules`,
escreve as saídas e informa o que aconteceu.

> nota: Contagens lidas de `components.json`, gerado a partir do plugin. [fonte: carcara
> docs/components.json; CLAUDE.md, Component Inventory]

A lógica mora na biblioteca. O núcleo dela (os subpacotes `db`, `geometry`, `svg`, `viz` e `utils`) é
Python comum, que usa bibliotecas como `psycopg2`, para falar com o PostgreSQL, e `shapely`, para
geometria, mas não importa nada do Rhino. Por isso o núcleo pode ser testado fora do Rhino, num
computador sem banco de dados: os testes simulam a conexão e verificam o SQL que seria enviado. Hoje
são mais de 450 testes. Cerca de um quinto do código depende do Rhino, como a construção de malhas, o
deslocamento de curvas e o desenho no viewport (a janela 3D do Rhino). Essa parte fica isolada no
subpacote `crc_modules/rhino/`, fora dos testes automáticos.

> nota: 455 testes em dezembro de 2026; `crc_modules/rhino/` tem cerca de 1 000 das 4 600 linhas da
> biblioteca. [fonte: carcara master 766031e, `pytest tests/ -q`; `wc -l`]

Meszaros (2007) chama essa divisão de Humble Object, o objeto humilde. Quando uma parte do sistema só
roda dentro de um ambiente difícil de testar, ela é reduzida ao mínimo, e a lógica vai para um objeto
que pode ser testado sozinho. Aqui o ambiente difícil é o Grasshopper. A regra ainda não vale por
inteiro: os componentes de gráficos e de exportação SVG guardam scripts de algumas centenas de linhas,
em boa parte reorganizando as árvores de dados do Grasshopper antes de chamar a biblioteca. Essa
limpeza está na lista de melhorias do plugin.

> nota: [fonte: carcara docs/improvements.md §2; linhas não vazias de `code.py`]

::: painel
eyebrow: Estrutura
título: Anatomia de um componente
texto: Cada componente é uma pasta com três peças: `metadata.json` descreve nome, grupo, entradas e
saídas; `code.py` é o script; o ícone identifica o componente na barra. Um passo de build transforma a
pasta no arquivo `.ghuser` que o Grasshopper carrega.
diagrama: entradas → coerção de tipos → função da biblioteca → saídas + report; ao lado, a pasta com as
três peças e a seta de build até o `.ghuser`.
:::

## A conexão: `CString` e `CToggle`

Os 13 componentes que falam com o banco recebem duas entradas antes de qualquer outra: `CString` e
`CToggle`. Os outros 19, de modelagem, conversão, SVG e gráficos, trabalham só sobre o que chega pelos
fios e recalculam assim que a entrada muda.

`CString` é a string de conexão. Quem a monta é o componente `CRC_ConnectionString`. No canvas ele
recebe só o nome do banco e a porta. Quando seu `CToggle` é ligado, abre uma janela que pede servidor,
usuário e senha, testa a conexão e devolve uma única string. Essa string segue por um fio até cada
componente de consulta, como qualquer outro dado do Grasshopper.

A senha vai dentro da string codificada em base64, não criptografada. A codificação só impede a
leitura de relance, e um único comando a desfaz: quem abrir um arquivo `.gh` salvo com a string
recupera a senha. Por isso um `.gh` com uma conexão ativa não deve ser compartilhado nem enviado a um
repositório, e o usuário do banco usado no Carcará deve ter só as permissões de que o trabalho precisa,
de preferência somente leitura. O Carcará aceita esse custo em troca de uma conexão visível, que se
liga com um fio.

> nota: [fonte: carcara CLAUDE.md, Connection model e Credential handling; CRC_ConnectionString
> metadata.json; db/connection.py `_encode_password`]

`CToggle` é um interruptor. Nenhuma consulta é executada enquanto ele estiver desligado. O Grasshopper
recalcula a definição sempre que algo muda e também quando o arquivo é aberto. Sem esse interruptor,
abrir um arquivo dispararia consultas, ou gravações, contra o banco.

Quase todos os componentes têm uma saída `report`. Nos componentes de banco ela distingue três estados:
ainda não executado ("Set 'CToggle' to True to execute"), sucesso (por exemplo, "OK – 12 schemas") e
erro ("ERROR: …"). Quando algo dá errado, o componente não derruba o Grasshopper: o erro aparece como
texto no `report`. As exceções são três componentes de modelagem e de exibição (`CRC_BuildingMeshes`,
`CRC_OffsetPython` e `CRC_CurveDisplay`), que não têm essa saída.

> nota: [fonte: carcara CLAUDE.md, Rules 5 e 6; metadata.json de cada componente; CRC_QuerySchemaNames
> code.py L47, L55, L58]

::: painel
eyebrow: Exemplo
título: Listar os esquemas de um banco
texto: Um banco PostgreSQL organiza as tabelas em esquemas, como pastas. `CRC_QuerySchemaNames` recebe
só `CString` e `CToggle`. Ligado o interruptor, devolve a lista de esquemas na saída `schemas`, uma
linha como "OK – 12 schemas" no `report` e, na saída `queries`, o SQL exato que enviou ao banco. Quem
quer entender o que o componente faz pode ler a consulta ali mesmo.
diagrama: ConnectionString → fio CString → QuerySchemaNames (+ toggle) → schemas / report / queries.
:::

## Os padrões que o código segue

Padrões de projeto são soluções com nome para problemas que se repetem. Gamma et al. (1995)
catalogaram 23 padrões de software orientado a objetos, inspirados na linguagem de padrões que
Alexander et al. (1977) propuseram para a arquitetura e a cidade. Cada padrão descreve uma intenção,
o problema que resolve. A especificação do Carcará não usa esses nomes. O artigo que apresentou o
Carcará, em 2022, já o descrevia como apoiado em padrões de projeto; a leitura abaixo é deste ensaio,
feita comparando o código atual com a intenção de cada padrão. Ela não prova que o código foi escrito
a partir do catálogo. Serve para falar do plugin e para saber onde mexer quando ele precisar mudar.
Onde o código só se aproxima da intenção, o texto diz.

> nota: Artigo de origem do Carcará, SIGraDi 2022 (ver Publicação). [fonte:
> docs/notes/cim-view-synthesis.md §2.5]

### Fachada (Facade)

Intenção: oferecer uma interface simples a um subsistema complexo (Gamma et al., 1995). Os
componentes de consulta chamam funções de entrada como `get_geometries`, que recebe a conexão, o
esquema, a tabela e a correção de coordenadas. Por trás dela, a biblioteca encontra a coluna de
geometria e a chave primária da tabela, monta o SQL e ordena o resultado pela chave, ou pela primeira
coluna quando não há chave. O componente vê uma função. As peças internas continuam públicas e outras
partes da biblioteca as reutilizam, o que a fachada permite.

### Adaptador (Adapter)

Intenção: converter a interface de uma classe na interface que o cliente espera (Gamma et al., 1995).
O PostGIS entrega geometria em WKT; o Grasshopper trabalha com geometria do Rhino. O módulo
`rhino/wkt_conversion.py` converte de um para o outro nos dois sentidos, usando `shapely` como passo
intermediário, e é ele que os componentes `CRC_WKTtoGrasshopperGeometry` e
`CRC_GrasshopperGeometryToWKT` chamam. O módulo `geometry/wkt.py`, em Python puro, não converte: ele
manipula o texto WKT, separando e juntando geometrias de várias partes. A correspondência é de
espírito. O padrão fala de classes, e o Carcará faz a adaptação com funções.

### Decorador (Decorator)

Intenção: acrescentar uma responsabilidade a um objeto sem mudar sua interface (Gamma et al., 1995).
Coordenadas projetadas, como as UTM (o sistema métrico usado nos mapas de Fortaleza), têm valores
grandes demais para o Rhino desenhar com precisão. O Carcará usa uma origem falsa: um ponto perto da
área de estudo, subtraído na leitura e somado de volta na escrita. O deslocamento acontece dentro do
SQL, com `ST_Translate`. Uma única função, `translate_expr`, envolve qualquer expressão de geometria
nesse deslocamento: na leitura, leva a geometria para perto da origem; na escrita e no filtro espacial,
leva a geometria do canvas de volta às coordenadas projetadas. A expressão envolvida continua sendo uma
expressão de geometria, e é nisso que a função lembra o padrão. Ela compõe texto SQL, não objetos. O
capítulo 2 trata a origem falsa em detalhe.

> nota: [fonte: carcara utils/correction.py `translate_expr`; spatial_query.py; writer.py; commit
> 77c4eeb]

### Construtor (Builder)

Intenção: separar a construção de um objeto complexo da sua representação, para que o mesmo processo
produza representações diferentes (Gamma et al., 1995). Os exportadores de SVG (polilinha, círculo,
NURBS, texto e os quatro gráficos) produzem, cada um, um pedaço do desenho, e `CRC_SaveSVG` junta os
pedaços num documento. Há montagem em etapas, mas há uma só representação, SVG, e nenhum diretor que
conduza a montagem. A correspondência é fraca, e o nome serve mais para descrever a divisão do
trabalho do que para afirmar o padrão.

### Objeto humilde (Humble Object)

Visto acima: o componente fino, a biblioteca testável (Meszaros, 2007). É o padrão que o Carcará segue
mais de perto, com as exceções já ditas nos componentes de gráficos.

### Esqueleto SQL parametrizado

Cada consulta de navegação e de geometria tem um esqueleto SQL fixo, e só as partes variáveis, como
esquema, tabela e coluna, aparecem como entradas do componente. Quem usa essas consultas não escreve
SQL. O nome mais próximo no catálogo seria Template Method, mas esse padrão depende de subclasses que
redefinem passos de um algoritmo, e o Carcará resolve o mesmo problema com funções que montam texto.
Quem precisa de SQL livre tem `CRC_RunQuery`, `CRC_RunCommand` e `CRC_SQLComposer`. A ideia do
esqueleto já estava nos clusters do Grasshopper descritos na dissertação que deu origem ao plugin e é o
assunto do próximo capítulo.

> nota: Sousa (2018, p. 77). [fonte: sources §1.4]

## O que isso muda para quem usa

Quem está aprendendo pode contar com alguns hábitos do plugin. Cada componente faz uma coisa. Nenhuma
consulta vai ao banco antes de ligar o `CToggle`. Quando algo falha, a explicação está no `report`. Nas consultas de
leitura, a saída `queries` mostra o SQL que foi enviado.

Quem quer estender o plugin escreve primeiro a função na biblioteca, com seu teste, e só depois o
componente que a chama. O capítulo 2 abre as consultas: a cadeia que vai do esquema ao valor, a
geometria em WKT e a origem falsa.

## Publicação

- ALEXANDER, C. et al. *A pattern language: towns, buildings, construction*. New York: Oxford
  University Press, 1977.
- GAMMA, E. et al. *Design patterns: elements of reusable object-oriented software*. Reading:
  Addison-Wesley, 1995.
- MESZAROS, G. *xUnit test patterns: refactoring test code*. Upper Saddle River: Addison-Wesley,
  2007.
- SOUSA, C. E. M. de. *Modelando a percepção: o ambiente do patrimônio cultural edificado na regulação
  da forma urbana*. Dissertação (Mestrado), Universidade Federal do Ceará, Fortaleza, 2018. [forma do
  nome a decidir pelo autor]
- [AUTORES a confirmar]. The use of visual programming interface for structuring a generic digital
  framework in a CIM workflow. In: SIGRADI, 2022. [verificar autoria, local, páginas e DOI na versão
  publicada; o manuscrito lido é a versão cega]
