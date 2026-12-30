---
temas: ["python"]
title: "Aula 5 - Estruturas de Dados"
type: page
showToc: true
lessonPdf: 5
lastmod: 2024-11-13
description: "Organize valores com listas, tuplas, conjuntos e dicionários."
cover:
  hiddenInSingle: true
  image: images/artigos/python/aula5/capa.webp
  alt: "Quatro bandejas organizam peças de maneiras diferentes, incluindo uma sequência e pares de etiquetas e formas."
---

Até aqui, usamos valores isolados e percorremos uma lista de nomes. Agora a oficina precisa guardar uma fila de inscrição, identificar seu local, evitar nomes repetidos em uma consulta e associar turmas à quantidade de vagas. A estrutura que você escolhe depende do que precisa fazer com esses dados.

## Características das estruturas

| Estrutura | Quando usar | Exemplo |
| --- | --- | --- |
| Lista | Guardar uma sequência que muda | `["Lia", "Caio"]` |
| Tupla | Guardar uma sequência de posições fixas | `("Bloco A", 12)` |
| Conjunto | Guardar valores únicos e testar presença | `{"Lia", "Caio"}` |
| Dicionário | Consultar um valor pela sua chave | `{"Python": 3}` |

Listas e tuplas têm posições e aceitam índices. Conjuntos guardam elementos únicos e não têm posições para consultar. Um dicionário preserva a ordem de inserção, mas a consulta é feita pela chave.

## Listas

Use uma lista para guardar a ordem das inscrições. `append()` coloca um nome no fim. O índice `0` acessa o primeiro nome e `-1` acessa o último.

```python
fila = ["Lia", "Caio"]
fila.append("Bia")

print(fila[0])       # Lia
print(fila[-1])      # Bia
print("Caio" in fila)  # True

atendida = fila.pop(0)
print(atendida)      # Lia
print(fila)          # ['Caio', 'Bia']
```

`pop()` devolve o item removido. `remove(valor)` procura o valor e remove a primeira ocorrência. Se usar `fila.sort()`, a própria lista muda de ordem. Quando precisar de uma segunda lista ordenada, use `sorted(fila)`.

### Fatie a lista para separar as vagas

Se restam duas vagas, você pode usar um fatiamento para separar quem será chamado agora de quem continuará esperando. O limite final do recorte fica de fora. Assim, `fila[:2]` pega as posições 0 e 1, e `fila[2:]` começa logo após elas.

```python
fila = ["Lia", "Caio", "Bia", "Rui"]
vagas = 2

confirmadas = fila[:vagas]
espera = fila[vagas:]

print(confirmadas)  # ['Lia', 'Caio']
print(espera)       # ['Bia', 'Rui']
print(fila)         # ['Lia', 'Caio', 'Bia', 'Rui']
```

O fatiamento cria listas novas. Se você remover um nome de `espera`, a composição de `fila` continua igual. Já `espera = fila` faria os dois nomes apontarem para a mesma lista. Essa diferença importa quando você precisa preservar a lista de inscrições original.

## Tuplas

Uma tupla pode guardar o bloco e o número da sala. Você pode acessar as posições ou dar um nome a cada elemento ao desempacotar a tupla.

```python
local = ("Bloco A", 12)
bloco, sala = local
print(f"{bloco}, sala {sala}")  # Bloco A, sala 12
```

As posições de uma tupla são imutáveis. Para registrar outra sala, atribua uma nova tupla a `local`. Para criar uma tupla de um único item, use a vírgula em `("Bloco A",)`.

## Conjuntos

Um conjunto permite descobrir quem aparece nas duas listas de presença. `&` encontra a interseção, `|` reúne todos os nomes e `-` devolve os que só aparecem no conjunto da esquerda.

```python
manha = {"Lia", "Caio", "Bia"}
tarde = {"Bia", "Lia", "Rui"}

print(sorted(manha & tarde))  # ['Bia', 'Lia']
print(sorted(manha | tarde))  # ['Bia', 'Caio', 'Lia', 'Rui']
print(sorted(manha - tarde))  # ['Caio']
```

`sorted()` produz listas ordenadas para a exibição, com uma ordem que podemos prever. Para criar um conjunto vazio, use `set()`. `{}` cria um dicionário vazio.

Você também pode converter uma lista em conjunto com `set(nomes)` para eliminar repetições antes de comparar duas turmas. Use `add()` para incluir um elemento e `discard()` para excluí-lo quando a ausência for aceitável. Se a ordem dos nomes for importante, mantenha a lista e use o conjunto apenas na comparação.

## Dicionários

Use o nome da oficina como chave e o número de vagas como valor. `get()` permite informar um valor para quando a chave está ausente. Use `items()` quando quiser percorrer chaves e valores juntos.

```python
vagas = {"Python": 3, "Dados": 5}
vagas["Python"] -= 1
vagas["Flask"] = 4

print(vagas.get("Git", 0))  # 0

for oficina, quantidade in vagas.items():
    print(f"{oficina}: {quantidade} vagas")
```

O acesso direto `vagas["Git"]` causaria `KeyError` nesse exemplo. Antes de usar um valor padrão, decida se uma oficina ausente pode ser tratada como sem vagas ou se vale informar que a oficina é desconhecida.

## Combine as estruturas em um cadastro

Quando cada oficina tem vários campos, uma lista de dicionários permite guardar um registro por oficina. Dentro de cada registro, a lista de inscritos preserva a ordem, e a tupla identifica o local.

```python
oficinas = [
    {"nome": "Python", "local": ("Bloco A", 12),
     "inscritos": ["Lia", "Caio"]},
    {"nome": "Dados", "local": ("Bloco B", 8),
     "inscritos": ["Bia"]},
]

print(oficinas[0]["inscritos"][1])  # Caio

for oficina in oficinas:
    bloco, sala = oficina["local"]
    quantidade = len(oficina["inscritos"])
    print(f"{oficina['nome']} · {bloco}, sala {sala} · Inscrições: {quantidade}")
```

A expressão `oficinas[0]["inscritos"][1]` percorre três níveis. `[0]` pega a primeira oficina, `["inscritos"]` pega a lista naquele registro e `[1]` recupera o segundo nome da lista. Para consultar todas as oficinas, o laço passa diretamente por cada dicionário.

## Exercícios

1. Receba três notas em uma lista. Mostre a maior com `max()` e calcule a média usando `sum()` e `len()`.
2. Guarde dois pontos em tuplas e calcule a distância com `((xb - xa) ** 2 + (yb - ya) ** 2) ** 0.5`. Para `(0, 0)` e `(3, 4)`, o resultado deve ser `5.0`.
3. Crie dois conjuntos com os intervalos de 50 a 70 e de 65 a 80, incluindo os extremos. Exiba a interseção em ordem e teste se ela começa em 65 e termina em 70.
4. Guarde cinco pessoas em uma lista de dicionários com nome e idade. Percorra a lista para calcular a idade média e encontrar a pessoa mais velha.
5. Acrescente uma oficina ao cadastro com uma lista de inscritos vazia. Use o laço para confirmar que ela aparece com 0 inscritos. Depois escreva um segundo laço que exiba apenas as oficinas com inscrições.

{{< exercise-solutions >}}
**1. Maior nota e média**

```python
notas = []

for posicao in range(1, 4):
    notas.append(float(input(f"Nota {posicao}: ")))

print("Maior nota:", max(notas))
print("Média:", sum(notas) / len(notas))
```

**2. Distância entre dois pontos**

```python
a = (0, 0)
b = (3, 4)
xa, ya = a
xb, yb = b

distancia = ((xb - xa) ** 2 + (yb - ya) ** 2) ** 0.5
print(distancia)
```

**3. Interseção de conjuntos**

```python
primeiro = set(range(50, 71))
segundo = set(range(65, 81))

comuns = sorted(primeiro & segundo)
print(comuns)
print(comuns[0] == 65 and comuns[-1] == 70)
```

**4. Idade média e pessoa mais velha**

```python
pessoas = [
    {"nome": "Ana", "idade": 22},
    {"nome": "Bia", "idade": 34},
    {"nome": "Caio", "idade": 19},
    {"nome": "Dani", "idade": 28},
    {"nome": "Eva", "idade": 41},
]

soma_idades = 0
mais_velha = pessoas[0]

for pessoa in pessoas:
    soma_idades += pessoa["idade"]
    if pessoa["idade"] > mais_velha["idade"]:
        mais_velha = pessoa

print("Idade média:", soma_idades / len(pessoas))
print("Pessoa mais velha:", mais_velha["nome"])
```

**5. Oficinas com e sem inscrições**

```python
oficinas = {
    "Python": ["Ana", "Bia"],
    "Git": ["Caio"],
}
oficinas["Dados abertos"] = []

for titulo, inscritos in oficinas.items():
    print(f"{titulo}: {len(inscritos)} inscritos")

print("Oficinas com inscrições:")
for titulo, inscritos in oficinas.items():
    if inscritos:
        print(titulo)
```
{{< /exercise-solutions >}}

[Exercícios e scripts da versão original da aula 5](https://github.com/MariaCarolinass/aulas-python/tree/main/exerc%C3%ADcios/aula5)

{{< anchor "aulas" >}}

## Para continuar

- [Próxima aula · Funções](/tutorials/python/aula6/)
- [Aula anterior · Laços de repetição](/tutorials/python/aula4/)
- [Sumário da trilha de Python](/tutorials/introducao-python/)
- [Análise de dados com Python e Pandas](/tutorials/analise-dados/)
- [Estruturas de dados no tutorial oficial](https://docs.python.org/pt-br/3/tutorial/datastructures.html)
