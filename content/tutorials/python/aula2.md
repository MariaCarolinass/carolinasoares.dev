---
temas: ["python"]
title: "Aula 2 - Operadores e Expressões"
type: page
showToc: true
lessonPdf: 2
lastmod: 2024-11-13
description: "Faça cálculos, compare valores e combine condições com operadores do Python."
cover:
  hiddenInSingle: true
  image: images/artigos/python/aula2/capa.webp
  alt: "Peças com os símbolos de soma, igualdade e maior que"
---

Na primeira aula, registramos o nome e a idade de quem quer participar de uma oficina. Agora vamos calcular quantas vagas restam e expressar as regras de inscrição como valores `True` ou `False`.

## Operadores aritméticos

Uma oficina tem 20 vagas e 13 inscrições. Se cada instrutor puder orientar até cinco pessoas, podemos distribuir grupos completos e identificar quem ainda precisa de um lugar.

```python
capacidade = 20
inscritos = 13
por_grupo = 5

print(capacidade - inscritos)  # 7 vagas
print(inscritos // por_grupo)  # 2 grupos completos
print(inscritos % por_grupo)   # 3 pessoas restantes
```

| Operador | Exemplo | Resultado |
| --- | --- | --- |
| `+` e `-` | `5 + 2` e `5 - 2` | `7` e `3` |
| `*` | `5 * 2` | `10` |
| `/` | `5 / 2` | `2.5` |
| `//` e `%` | `5 // 2` e `5 % 2` | `2` e `1` |
| `**` | `5 ** 2` | `25` |

`/` devolve o resultado da divisão com parte decimal. `//` arredonda o quociente para baixo, o que dá a quantidade de grupos completos quando os números são positivos. `%` dá o resto. Com `13` inscrições, `2 * 5 + 3` recupera o total.

## Operadores relacionais

Comparações devolvem `True` ou `False`. Use `==` e `!=` para testar igualdade e diferença. Use `<`, `<=`, `>` e `>=` para comparar limites.

```python
capacidade = 20
inscritos = 20

print(inscritos < capacidade)   # False
print(inscritos == capacidade)  # True
print(inscritos <= capacidade)  # True
```

A diferença entre `<` e `<=` importa aqui. Com todas as vagas ocupadas, a inscrição seguinte já passa da capacidade. `inscritos = 20` atribui um valor, e `inscritos == 20` faz uma pergunta sobre esse valor.

## Operadores lógicos

Use `and` quando duas condições precisam ser verdadeiras e `or` quando basta uma delas. `not` inverte uma condição. Neste exemplo fictício, a oficina aceita pessoas a partir de 16 anos e depende de haver vaga.

```python
idade = 16
vagas_restantes = 1
ja_inscrita = False

pode_inscrever = idade >= 16 and vagas_restantes > 0
precisa_atendimento = vagas_restantes == 0 or ja_inscrita
print(pode_inscrever and not ja_inscrita)  # True
print(precisa_atendimento)               # False
```

Mude `ja_inscrita` para `True` e observe as duas saídas. A idade e as vagas continuam iguais, mas a regra impede uma inscrição repetida.

## Precedência de operadores

Em `2 + 3 * 4`, a multiplicação vem antes da soma e o resultado é `14`. Os parênteses de `(2 + 3) * 4` mudam o resultado para `20`. Nas expressões desta aula, faça os cálculos antes das comparações. Entre os operadores lógicos, `not` vem antes de `and`, que vem antes de `or`. Use parênteses se eles deixarem a condição mais fácil de ler.

## Operadores de atribuição

Depois de confirmar uma inscrição, atualize a contagem. `inscritos += 1` tem o mesmo efeito que `inscritos = inscritos + 1` neste exemplo. `-=`, `*=` e `/=` seguem a mesma ideia com outras operações.

```python
inscritos = 13
inscritos += 1
print(inscritos)  # 14
```

## Exercícios

1. Receba dois inteiros. Mostre a soma, a subtração, a multiplicação, a divisão, a divisão inteira e o resto. Use um segundo número diferente de zero.
2. Calcule a média de três notas e mostre se ela é pelo menos 6. Teste `4`, `6` e `8`. A média é `6.0` e a comparação dá `True`.
3. Peça um inteiro e dobre o valor usando `*=`. Teste com um número negativo.
4. Como desafio, calcule o discriminante `b ** 2 - 4 * a * c` e as raízes de uma equação do segundo grau. Use `a` diferente de zero e um caso com discriminante não negativo. Com `a = 1`, `b = -5` e `c = 6`, as raízes são `3.0` e `2.0`.

{{< exercise-solutions >}}
**1. Operações com dois inteiros**

```python
a = int(input("Primeiro inteiro: "))
b = int(input("Segundo inteiro, diferente de zero: "))

print("Soma:", a + b)
print("Subtração:", a - b)
print("Multiplicação:", a * b)
print("Divisão:", a / b)
print("Divisão inteira:", a // b)
print("Resto:", a % b)
```

**2. Média e aprovação**

```python
nota1 = float(input("Primeira nota: "))
nota2 = float(input("Segunda nota: "))
nota3 = float(input("Terceira nota: "))

media = (nota1 + nota2 + nota3) / 3
print("Média:", media)
print("Média de pelo menos 6:", media >= 6)
```

**3. Dobro com atribuição**

```python
numero = int(input("Digite um inteiro: "))
numero *= 2
print(numero)
```

**4. Raízes da equação**

A solução pressupõe o caso do exercício, com `a` diferente de zero e discriminante maior ou igual a zero.

```python
a = float(input("a (diferente de zero): "))
b = float(input("b: "))
c = float(input("c: "))

delta = b ** 2 - 4 * a * c
raiz_delta = delta ** 0.5
x1 = (-b + raiz_delta) / (2 * a)
x2 = (-b - raiz_delta) / (2 * a)
print("Discriminante:", delta)
print("Raízes:", x1, x2)
```
{{< /exercise-solutions >}}

[Exercícios e scripts da versão original da aula 2](https://github.com/MariaCarolinass/aulas-python/tree/main/exerc%C3%ADcios/aula2)

{{< anchor "aulas" >}}

## Para continuar

- [Próxima aula · Estruturas condicionais](/tutorials/python/aula3/)
- [Aula anterior · Primeiros passos com Python](/tutorials/python/aula1/)
- [Sumário da trilha de Python](/tutorials/introducao-python/)
- [Precedência de operadores na referência do Python](https://docs.python.org/pt-br/3/reference/expressions.html#operator-precedence)
