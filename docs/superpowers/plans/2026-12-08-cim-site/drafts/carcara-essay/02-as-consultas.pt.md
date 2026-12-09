---
title: "2 · As consultas"
status: rascunho — revisar
chapter: 2
---

<!--
Draft conventions (removed when the page is built):
  > nota: ...          margin note (short citation or aside)
  ::: painel ... :::   full-width concept panel (eyebrow / título / texto / diagrama)
  [fonte: ...]         where a claim comes from; for review only, never published
Facts: records/carcara-essay-facts-ch2-3.md (F §n below).
-->

# 2 · As consultas

**Cada consulta do Carcará é um texto SQL fixo com poucas lacunas. Quem usa preenche as lacunas no
canvas, e a biblioteca completa o resto e devolve linhas e geometria em listas que andam juntas.**

## Navegar antes de consultar

Quem abre um banco pela primeira vez não sabe o que há dentro dele. Quatro componentes resolvem isso
em cadeia, na mesma ordem em que um banco relacional se organiza. `CRC_QuerySchemaNames` lista os
esquemas, os grupos de tabelas do banco. `CRC_QueryTableNames` recebe um esquema e lista suas tabelas.
`CRC_QueryColumnNames` recebe esquema e tabela e devolve duas listas paralelas, com o nome e o tipo de
cada coluna. `CRC_QueryValues` recebe esquema, tabela e coluna e devolve os valores. Cada componente devolve
uma lista; escolhe-se um item dela (com um List Item ou um Value List do Grasshopper) e liga-se esse
item ao componente seguinte, junto com `CString` e `CToggle`. Em quatro passos se chega do banco
inteiro a um atributo de uma tabela.

> nota: A mesma cadeia já aparecia nos clusters de consulta da dissertação de Moreira (2018, p. 77).
> [fonte: sources §1.5]

A lista de esquemas omite os esquemas internos do PostgreSQL
(`pg_catalog`, `information_schema` e os que começam com `pg_`), mas mostra `public`. A lista de
tabelas traz só tabelas de verdade: visões (views) não aparecem. Em `CRC_QueryValues`, a entrada de
coluna aceita um nome ou vários, separados por vírgula (a descrição do componente ainda fala em uma
coluna só), e a entrada `N` define um texto que substitui
os valores nulos, como "sem dado". Os valores chegam ao Grasshopper como texto, um ramo da árvore de
dados por linha da tabela.

> nota: [fonte: F §2.1; db/query.py:53-72; CRC_QueryValues code.py:59-72]

## O esqueleto e as lacunas

O SQL de cada componente de navegação está numa função da biblioteca, em `db/query.py`. A função
recebe só as partes que variam e as encaixa num texto que não muda. Para listar as tabelas do esquema
`fortaleza`, por exemplo, o Carcará envia:

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'fortaleza'
  AND table_type = 'BASE TABLE'
ORDER BY table_name;
```

Só `'fortaleza'` veio do canvas. Antes de entrar no texto, cada parte variável passa por uma regra de
escrita: nomes de tabela e de coluna vão entre aspas duplas, valores entre aspas simples, e uma aspa
que já exista dentro do nome é duplicada. Assim, nos componentes de navegação, um nome com espaço ou acento não
quebra a consulta, e um texto digitado numa entrada não vira um comando novo. Os componentes de
geometria e de escrita ainda não aplicam essa regra a todas as entradas, e por isso nomes de esquema e
de tabela devem ser simples, sem aspas. A saída `queries` mostra o SQL exatamente como foi enviado.

> nota: [fonte: F §2.0 quoting; db/query.py:8-15, 64-72]

Na dissertação, o mesmo esqueleto era montado dentro de clusters do Grasshopper, juntando pedaços de
texto com componentes nativos. Hoje ele é uma função Python com teste automático. A ideia é a mesma: o
usuário não escreve SQL, só escolhe o que perguntar.

> nota: Moreira (2018, p. 77, fig. 10). [fonte: sources §1.4]

::: painel
eyebrow: Consulta
título: Esqueleto fixo, entradas variáveis
texto: O texto SQL de cada consulta é fixo. As entradas do componente preenchem só as lacunas, e cada
uma passa por aspas antes de entrar. A saída `queries` devolve o texto completo, para quem quer ler.
diagrama: bloco SQL com as lacunas destacadas (schema, table, column), setas das entradas do
componente até cada lacuna, e a saída queries mostrando o texto final.
:::

## Geometria: texto que vira desenho

`CRC_GeometryEntities` lê a geometria de uma tabela. Recebe esquema, tabela e a correção de
coordenadas (`Cx` e `Cy`, dois números que aproximam o modelo da origem do Rhino, explicados na seção
"A origem falsa"). O resto a biblioteca descobre sozinha, como o capítulo 1 adiantou. Procura a
coluna de geometria entre as colunas da tabela de tipo geométrico; se houver mais
de uma, usa a primeira e o `report` lista todas. Procura a chave primária, a coluna que identifica
cada linha sem repetição; se a tabela não tiver, ordena pela primeira coluna. Para a tabela de edificações de Fortaleza, com uma origem falsa
ilustrativa, a consulta fica assim:

```sql
SELECT ST_AsText(ST_Translate("geom", -550000, -9580000)), "gid"
FROM "fortaleza"."edificacoes"
ORDER BY "gid"
```

`ST_Translate` desloca a geometria pela origem falsa, `"gid"` é a chave primária e `ORDER BY`
fixa a ordem das linhas. `ST_AsText` faz o PostGIS devolver cada geometria em WKT, a geometria escrita como texto, por exemplo
`POLYGON((0 0, 10 0, 10 8, 0 8, 0 0))`. Dentro do componente, cada WKT vira geometria do Rhino: um
ponto vira ponto, uma linha vira polilinha, um polígono vira curvas fechadas, primeiro o contorno
externo e depois cada buraco. Uma geometria de várias partes, como um lote formado por dois polígonos,
põe todas as partes no mesmo ramo.

> nota: [fonte: F §2.2; db/spatial_query.py:11-162; rhino/wkt_conversion.py:78-105;
> CRC_GeometryEntities code.py:76-88]

A chave primária sai numa segunda árvore, `primaryKeys`, repetida para cada parte. As duas árvores
andam juntas, ramo a ramo: o ramo 5 de `geometry` e o ramo 5 de `primaryKeys` falam da mesma linha da
tabela. Isso importa porque o Grasshopper liga dados pela posição. `CRC_QueryValues` ordena
pela mesma regra, então os valores lidos por ele, sobre a tabela inteira, caem nos mesmos ramos da
geometria, e uma altura encontra o seu edifício sem nenhuma junção feita à mão. O mesmo vale entre os
dois componentes com filtro espacial, desde que recebam o mesmo filtro. `CRC_RunQuery`, visto no fim
deste capítulo, organiza a resposta de outro modo, um ramo por coluna.

::: painel
eyebrow: Árvore de dados
título: Uma linha da tabela, um ramo
texto: Geometria, chave e atributos saem em árvores separadas, ordenadas pela chave primária. O ramo
de mesmo número, em cada árvore, é a mesma linha da tabela. Uma geometria de várias partes ocupa um
ramo só.
diagrama: tabela com três linhas (gid, geom, altura) à esquerda; à direita três árvores (geometry,
primaryKeys, values) com ramos {0} {1} {2} alinhados; a linha 2, multipartes, com duas curvas no mesmo
ramo.
:::

## Filtros espaciais

`CRC_GeometriesWithSpatialFilter` e
`CRC_ValuesWithSpatialFilter` leem só o que cai dentro de uma área desenhada no próprio Rhino. A
entrada `spatialFilter` recebe uma ou várias curvas fechadas. A biblioteca converte cada curva em WKT,
junta todas numa única máscara (`ST_Union`) e leva essa máscara às coordenadas do banco, somando a
origem falsa. A entrada `function` escolhe a regra: `0`, o padrão, traz tudo o que toca a máscara
(`ST_Intersects`); qualquer outro número traz só o que está inteiramente dentro dela (`ST_Contains`). A
entrada `srid` informa o sistema de coordenadas da máscara pelo seu código numérico (o SRID; 31984 é
SIRGAS 2000 / UTM 24S, usado em Fortaleza). Ela deve ser o mesmo da tabela, e o valor padrão, 4326
(latitude e longitude), raramente é o certo para dados de cidade: vale sempre informá-lo.

> nota: [fonte: F §2.3; db/spatial_query.py:110-121]

A versão de valores devolve uma coluna por vez, sem geometria, e na mesma ordem da versão de
geometria. Não há um componente de raio ou de buffer, como havia nos clusters da dissertação. Uma forma de
consultar o entorno de um ponto é desenhar no Grasshopper uma curva fechada em volta dele e usá-la
como filtro; um círculo é convertido em polígono, com segmentos de uma unidade do modelo.

## Escrever de volta

O banco é o repositório central, então o que se produz no Grasshopper volta para ele. Dois componentes
criam tabelas novas.

`CRC_CreateTable` recebe os nomes e os tipos das colunas e os valores, um ramo por linha. A tabela sai
sempre com uma chave primária chamada `id`: ela recebe os valores de `idValues`, quando há, ou é
numerada pelo próprio banco. Declarar uma coluna `id` sem dar `idValues` é recusado com erro. Os valores chegam do Grasshopper como texto e são convertidos segundo o tipo declarado;
um valor vazio vira nulo, e um valor que não cabe no tipo, como texto numa coluna `integer`,
interrompe a gravação com uma mensagem no `report`. Os tipos entram no SQL como foram escritos (`text`, `integer`,
`double precision`), e por isso precisam ser tipos válidos do PostgreSQL. Com `replaceTable` ligado, a
tabela existente com o mesmo nome é apagada e recriada, com todos os seus dados. Num banco
compartilhado, isso apaga o trabalho de outras pessoas; o mais seguro é gravar num esquema próprio,
como o `sandbox` do banco do curso, e usar um usuário sem permissão de apagar tabelas alheias. Apagar,
criar e inserir são confirmados juntos, numa única transação (um pacote de operações que o banco
aplica por inteiro ou não aplica): se algo falha no meio, nada muda.

> nota: [fonte: F §2.4; db/writer.py:99-193, 231-320]

`CRC_CreateShapefile` faz o mesmo e acrescenta uma coluna de geometria, `geom`. O nome vem do cluster
de mesmo nome da dissertação; o resultado é uma tabela do PostGIS, não um arquivo `.shp`, e o QGIS a
lê pela conexão com o banco, como qualquer tabela PostGIS. A entrada `srid` define o sistema de
coordenadas da nova coluna e também tem 4326 como padrão. As geometrias de um mesmo ramo viram uma única linha, e se alguma linha tiver
várias partes, a coluna inteira passa a ser do tipo múltiplo (`MULTIPOLYGON`, por exemplo). Tipos
misturados, como pontos e polígonos na mesma tabela, são recusados com uma mensagem de erro. Ao gravar,
a biblioteca soma a origem falsa e devolve cada geometria às coordenadas do banco.

> nota: [fonte: F §2.4; geometry/wkt.py:61-143; db/writer.py:327-440. Nome "shapefile": Moreira 2018,
> Quadro 05, "Create Shapefile"]

## A origem falsa

Fortaleza fica inteira na zona 24 Sul do sistema UTM. Nele, uma coordenada típica da cidade tem perto
de 550 000 metros na direção leste e 9 580 000 na direção norte. O Rhino guarda coordenadas como
números de ponto flutuante, e com valores dessa ordem a geometria treme, o snap (o encaixe em pontos e
linhas) falha e as operações booleanas, como união e subtração de sólidos, quebram. A dissertação já registrava o problema: o Grasshopper passava números com mais de
seis dígitos para notação científica e perdia precisão nos pontos.

> nota: Moreira (2018, p. 120–121). [fonte: sources §1.7; carcara CLAUDE.md, Coordinate Correction]

A solução, que a dissertação já usava nos clusters de geometria, é uma origem falsa: um ponto
(`Cx`, `Cy`) escolhido perto da área de estudo. Na leitura, o
Carcará subtrai esse ponto de cada coordenada, e o modelo fica perto da origem do Rhino. Na escrita e
no filtro espacial, soma o ponto de volta. As duas contas acontecem dentro do SQL, com `ST_Translate`,
e quem as faz é o PostGIS, com toda a precisão do banco. Ao Rhino chegam só números pequenos.

Por isso `Cx` e `Cy` entram como texto e nunca são convertidos em número pelo Carcará. A biblioteca só
confere que o texto tem a forma de um número, dígitos com casas decimais opcionais (um valor negativo ainda gera um erro, registrado na
lista de melhorias do plugin), e o coloca como
está dentro da consulta. A conferência também impede que um texto qualquer entre no SQL por essas
entradas. Os componentes que convertem entre WKT e geometria do Grasshopper
(`CRC_WKTtoGrasshopperGeometry` e `CRC_GrasshopperGeometryToWKT`) não deslocam nada: o deslocamento mora
numa camada só, o SQL, e assim nunca é aplicado duas vezes.

> nota: [fonte: F §2.5; utils/correction.py:6-24; carcara CLAUDE.md, regra 14]

Para escolher o ponto, `CRC_FindCorrectionParameters` recebe uma tabela e, opcionalmente, uma coluna e
um valor, como o nome de um bairro. Devolve, em texto, as coordenadas do centro da geometria dessa
linha. Sem coluna e valor, usa a primeira linha que o banco devolver, que não é sempre a mesma; vale
indicar uma feição no meio da área de estudo. A mesma dupla `Cx`, `Cy` deve ser ligada a todos os
componentes que leem e gravam geometria no mesmo modelo.

::: painel
eyebrow: Coordenadas
título: Origem falsa
texto: Na leitura, o PostGIS subtrai (`Cx`, `Cy`) e o Rhino recebe coordenadas pequenas. Na escrita e
no filtro, o PostGIS soma o mesmo ponto e a geometria volta ao lugar. A conta grande nunca sai do
banco.
diagrama: dois sistemas lado a lado: à esquerda o banco em UTM (eixos com 550 000 / 9 580 000), à
direita o canvas perto de (0, 0); seta de leitura "− Cx, − Cy", seta de escrita e filtro "+ Cx, + Cy".
:::

## SQL livre, quando for preciso

Os componentes acima cobrem as perguntas mais comuns. Para o resto há três utilitários.
`CRC_RunQuery` executa qualquer `SELECT` e devolve um ramo por coluna. `CRC_RunCommand` executa
comandos que alteram o banco, como `UPDATE` ou `CREATE INDEX`, confirma a alteração e informa quantas
linhas mudaram. `CRC_SQLComposer` monta um texto SQL a partir de um modelo, trocando marcadores pelos
valores ligados ao componente. Ele não põe aspas nem confere nada; quem escreve o modelo responde pelo
resultado.

> nota: [fonte: F §2.6; utils/sql_composer.py; db/query.py:18-50]

Quando uma consulta feita com esses três passa a ser usada sempre, ela pede um componente próprio, com
o esqueleto guardado numa função da biblioteca e as lacunas expostas como entradas. O capítulo 3 mostra onde essas funções moram e como um componente novo é
construído.

## Publicação

- POSTGIS PROJECT. *PostGIS documentation*. Disponível em: https://postgis.net/documentation/.
  [versão e data de acesso a incluir]
- OPEN GEOSPATIAL CONSORTIUM. *OpenGIS implementation standard for geographic information: simple
  feature access, part 1: common architecture*. Versão 1.2.1. OGC, 2011. [define o formato WKT]
- MOREIRA, E. *Modelando a percepção: o ambiente do patrimônio cultural edificado na regulação da forma
  urbana*. Dissertação (Mestrado), Universidade Federal do Ceará, Fortaleza, 2018.
