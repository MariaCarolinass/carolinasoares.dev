---
temas: ["engenharia-de-software"]
date: 2026-02-06
lastmod: 2026-12-29
showToc: true
tags: ["Python", "random", "programação", "bibliotecas"]
title: "Trabalhando com números aleatórios em Python usando a biblioteca random"
description: "Use o módulo random para sortear números, embaralhar cartas e reproduzir uma partida nos testes."
type: "post"
cover:
  image: images/artigos/random-python/capa.webp
  alt: "Três dados em pixel art sobre fundo amarelo, com um deles no ar durante o lançamento."
---

{{< anchor "trabalhando-com-números-aleatórios-em-python-usando-a-biblioteca-random" >}}

Em um [jogo de adivinhação](/tutorials/jogo-adivinhacao-python/), precisamos escolher um número secreto antes de começar a rodada. Se o jogo falhar, pode ser útil repetir a rodada para descobrir o que aconteceu. O módulo `random` do Python permite gerar os valores da partida e controlar essa repetição.

## Gerando números para uma partida

O módulo `random` faz parte da biblioteca padrão. Para escolher um inteiro de 1 a 100, use `randint(1, 100)`. Os dois extremos fazem parte do intervalo.

```python
import random

numero_secreto = random.randint(1, 100)
dado = random.randint(1, 6)

print(numero_secreto)
print(dado)
```

O primeiro número pode ser usado na adivinhação. O segundo simula um dado de seis faces. Execute o trecho mais de uma vez e compare as saídas. Os valores podem mudar a cada execução, mas cada um deve respeitar seu intervalo.

Se o jogo também usa valores decimais, `random.random()` gera um número a partir de zero e abaixo de um. Para um intervalo de valores como a duração de uma pausa, use `random.uniform(1.5, 3.0)`.

## Escolhendo e embaralhando elementos

Para distribuir cartas ou sortear quem começa a partida, a entrada já é uma lista. A função que você escolhe depende de quantos elementos quer obter e se a lista original pode mudar.

| Objetivo | Função | Efeito |
| --- | --- | --- |
| Sortear quem começa | `random.choice(jogadores)` | Retorna um elemento. |
| Retirar duas cartas distintas de um baralho sem cartas repetidas | `random.sample(baralho, 2)` | Retorna uma nova lista, sem selecionar a mesma posição duas vezes. |
| Embaralhar todo o baralho | `random.shuffle(baralho)` | Altera a ordem da lista original. |

```python
import random

jogadores = ["Ana", "Carlos", "Maria"]
baralho = ["ás", "rei", "dama", "valete"]

print("Começa:", random.choice(jogadores))
print("Cartas para a rodada:", random.sample(baralho, 2))
random.shuffle(baralho)
print("Ordem do baralho:", baralho)
```

`sample` seleciona sem reposição dentro da chamada e mantém o baralho original intacto. Se for necessário retirar as cartas também nas próximas rodadas, remova da coleção as que foram distribuídas.

## Seeds e resultados reproduzíveis

O módulo gera valores **pseudoaleatórios**. Ele produz uma sequência a partir de um estado inicial, que pode ser definido com uma *seed*. Ao testar, crie um gerador local com `random.Random(seed)`. Isso evita mudar o estado do gerador que outras partes do programa possam estar usando.

```python
import random


def lancar_dados(seed, quantidade):
    gerador = random.Random(seed)
    return [gerador.randint(1, 6) for _ in range(quantidade)]


rodada = lancar_dados(42, 5)

print(rodada)
assert rodada == lancar_dados(42, 5)
assert all(1 <= valor <= 6 for valor in rodada)
```

Os testes conferem se a mesma inicialização reproduz a rodada e se todos os valores ficam entre 1 e 6. Para reproduzir o teste, mantenha a versão do ambiente e a ordem das chamadas ao gerador.

Use `random` para jogos, sorteios simples e simulações. Para valores que precisam ser imprevisíveis, como tokens de segurança, a biblioteca padrão oferece o módulo [`secrets`](https://docs.python.org/3/library/secrets.html).

{{< anchor "referências" >}}

## Para continuar

- [Documentação do módulo `random`](https://docs.python.org/3/library/random.html)
- [Documentação do módulo `secrets`](https://docs.python.org/3/library/secrets.html)
- [Exemplos de números aleatórios em Python](https://realpython.com/python-random/)
