---
temas: ["python"]
title: "Aula 6 - Funções"
type: page
showToc: true
lessonPdf: 6
lastmod: 2024-11-13
description: "Organize a lógica em funções com parâmetros e retorno e aprenda a importar módulos."
cover:
  hiddenInSingle: true
  image: images/artigos/python/aula6/capa.webp
  alt: "Setas levam duas formas a uma caixa com engrenagem e mostram um quadrado como saída."
---

O programa da oficina já sabe consultar vagas e decidir o que fazer com uma inscrição. Quando a mesma regra precisa ser usada em lugares diferentes, podemos colocá-la em uma função e dar um nome ao cálculo.

{{< anchor "funções-em-python" >}}
{{< anchor "criando-sua-primeira-função" >}}

## Funções com parâmetros

Defina a função com `def` e execute-a chamando seu nome com parênteses. Os parâmetros `capacidade` e `inscritos` recebem os valores da chamada, como `20` e `13`.

```python
def calcular_vagas(capacidade, inscritos):
    return capacidade - inscritos


vagas = calcular_vagas(20, 13)
print(vagas)  # 7
```

## Retornando valores

`return` encerra a chamada e entrega um valor a quem chamou a função. Assim, o resultado pode ser guardado em uma variável, comparado em uma condição ou passado a outra função. `print()` serve para exibir uma informação. Se uma função chega ao fim sem retornar um valor explicitamente, o resultado da chamada é `None`.

Quando precisar devolver mais de uma informação, você pode retornar uma tupla e desempacotá-la na chamada.

```python
def resumir_inscricoes(capacidade, inscritos):
    vagas = capacidade - inscritos
    return inscritos, vagas


total, restantes = resumir_inscricoes(20, 13)
print(f"{total} inscritos e {restantes} vagas.")
```

{{< anchor "parâmetros-padrão-default" >}}

## Parâmetros padrão e argumentos nomeados

Sempre que uma oficina tiver 20 lugares, podemos usar esse valor como padrão. Na chamada, escreva `capacidade=30` para deixar explícito que o segundo valor substitui a capacidade.

```python
def calcular_vagas(inscritos, capacidade=20):
    return capacidade - inscritos


print(calcular_vagas(13))                # 7
print(calcular_vagas(13, capacidade=30))  # 17
```

O valor padrão é definido quando a função é criada. Quando um parâmetro precisar de uma nova lista a cada chamada, use `None` como padrão e crie a lista dentro da função.

### Veja o efeito de um padrão mutável

Se uma função usar `nomes=[]` como parâmetro padrão e modificar essa lista com `append()`, duas chamadas sem informar `nomes` vão compartilhar a mesma lista. No exemplo abaixo, cada chamada recebe uma lista nova quando nenhum grupo é informado.

```python
def montar_grupo(nome, nomes=None):
    if nomes is None:
        nomes = []
    nomes.append(nome)
    return nomes


print(montar_grupo("Lia"))   # ['Lia']
print(montar_grupo("Caio"))  # ['Caio']
```

Se passar uma lista existente, ela será atualizada porque `append()` altera o objeto recebido. Se a intenção for devolver outra lista, faça uma cópia antes de acrescentar o nome.

{{< anchor "args-e-kwargs" >}}

## Funções com número variável de argumentos

`*args` reúne argumentos posicionais adicionais em uma tupla. `**kwargs` reúne argumentos nomeados adicionais em um dicionário. O exemplo soma inscritos de quantas turmas forem informadas e aceita detalhes para o relatório.

```python
def relatorio(*turmas, **detalhes):
    return sum(turmas), detalhes.get("cidade", "cidade não informada")


total, cidade = relatorio(13, 8, 5, cidade="Natal")
print(f"{cidade}: {total} inscritos")  # Natal: 26 inscritos
```

## Funções lambda

Uma expressão `lambda` cria uma função curta que devolve o valor de uma única expressão. Aqui, ela informa a `sorted()` que a ordem deve seguir a quantidade de vagas, que está no segundo item de cada tupla.

```python
oficinas = [("Dados", 4), ("Python", 2), ("Git", 3)]
por_vagas = sorted(oficinas, key=lambda oficina: oficina[1])
print(por_vagas)  # [('Python', 2), ('Git', 3), ('Dados', 4)]
```

A mesma ordenação pode receber uma função comum como `def quantidade_vagas(oficina): return oficina[1]`. Em ambos os casos, `sorted()` chama a função para cada item, usando o valor devolvido como chave da ordenação. Dê um nome a essa função se for reaproveitá-la ou se precisar descrever uma regra com mais de uma etapa.

## Módulos

Funções como `print()`, `len()` e `sum()` já estão disponíveis. Outras vêm de módulos que você importa. O módulo `math` faz parte da biblioteca padrão. Você pode importar o módulo inteiro com `import math` ou só uma função com `from math import sqrt`.

```python
from math import radians, sin, sqrt

print(sqrt(25))            # 5.0
print(round(sin(radians(30)), 2))  # 0.5
```

Funções trigonométricas como `sin()` recebem ângulos em radianos. `radians(30)` converte os 30 graus antes do cálculo. Para praticar outra importação da biblioteca padrão, veja o [módulo random no jogo da adivinhação](/tutorials/jogo-adivinhacao-python/).

## Reaproveite a função em outro arquivo

Se o cálculo de vagas aparece em uma tela e em um relatório, mantenha a regra em um só lugar. Salve a função abaixo em `vagas.py`.

```python
def calcular_vagas(capacidade, inscritos):
    return capacidade - inscritos
```

Na mesma pasta, crie `relatorio.py`. Ele importa a função, chama com os dados da turma e decide como mostrar a resposta.

```python
from vagas import calcular_vagas

restantes = calcular_vagas(20, 13)
print(f"Vagas disponíveis: {restantes}")
```

Rode `python3 relatorio.py` para ver `Vagas disponíveis: 7`. Separar a lógica da exibição permite usar `calcular_vagas()` em outros programas e verificar seu retorno diretamente. Você pode testar o caso de uma turma cheia com `assert calcular_vagas(20, 20) == 0`, por exemplo.

## Exercícios

1. Escreva uma função que receba três inteiros e retorne o dobro da soma. Com `1`, `2` e `3`, o retorno deve ser `12`.
2. Crie uma função `eh_par(numero)` que devolva `True` ou `False`. Confira com `0`, `3` e `-2`.
3. Guarde produtos em uma lista. Separe em funções as operações de adicionar, procurar e remover um produto. Teste o que acontece quando o item procurado está ausente.
4. Escreva uma função que sorteie um número de 1 a 6 dez vezes e devolva um dicionário de frequências. Confira se a soma das frequências é 10.
5. Crie uma função que devolva os termos de Fibonacci até um limite informado, começando por 0 e 1. Para um limite de 10, o resultado deve ser `[0, 1, 1, 2, 3, 5, 8]`. Mantenha a impressão fora da função para poder testar a lista devolvida.

{{< exercise-solutions >}}
**1. Dobro da soma**

```python
def dobro_da_soma(a, b, c):
    return (a + b + c) * 2


print(dobro_da_soma(1, 2, 3))
```

**2. Função de paridade**

```python
def eh_par(numero):
    return numero % 2 == 0


for numero in [0, 3, -2]:
    print(numero, eh_par(numero))
```

**3. Cadastro de produtos**

```python
def adicionar(produtos, nome):
    produtos.append(nome)


def procurar(produtos, nome):
    return nome in produtos


def remover(produtos, nome):
    if not procurar(produtos, nome):
        return False
    produtos.remove(nome)
    return True


produtos = ["camiseta", "calça"]
adicionar(produtos, "meia")
print(procurar(produtos, "meia"))
print(remover(produtos, "jaqueta"))
print(remover(produtos, "meia"))
print(produtos)
```

**4. Frequência dos resultados do dado**

```python
from random import randint


def frequencias_do_dado():
    frequencias = {face: 0 for face in range(1, 7)}
    for _ in range(10):
        face = randint(1, 6)
        frequencias[face] += 1
    return frequencias


resultado = frequencias_do_dado()
print(resultado)
print(sum(resultado.values()))
```

**5. Fibonacci até um limite**

```python
def fibonacci_ate(limite):
    termos = []
    atual, proximo = 0, 1
    while atual <= limite:
        termos.append(atual)
        atual, proximo = proximo, atual + proximo
    return termos


print(fibonacci_ate(10))
```
{{< /exercise-solutions >}}

[Exercícios e scripts da versão original da aula 6](https://github.com/MariaCarolinass/aulas-python/tree/main/exerc%C3%ADcios/aula6)

{{< anchor "aulas" >}}

## Para continuar

- [Próxima aula · Strings](/tutorials/python/aula7/)
- [Aula anterior · Estruturas de dados](/tutorials/python/aula5/)
- [Sumário da trilha de Python](/tutorials/introducao-python/)
- [Definição de funções no tutorial oficial](https://docs.python.org/pt-br/3/tutorial/controlflow.html#defining-functions)
