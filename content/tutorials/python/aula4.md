---
temas: ["python"]
title: "Aula 4 - Laços de Repetição"
type: page
showToc: true
lessonPdf: 4
lastmod: 2024-11-13
description: "Percorra sequências com for e repita tarefas com while, range, break e continue."
cover:
  hiddenInSingle: true
  image: images/artigos/python/aula4/capa.webp
  alt: "Setas amarelas formam um laço em torno de quatro blocos"
---

Quando há uma turma inteira para atender, aplicar a mesma regra a cada pessoa vira um trabalho repetitivo. Nesta aula, vamos usar `for` para percorrer uma sequência e `while` para continuar enquanto uma condição for verdadeira.

## Estrutura de repetição `for`

Um `for` passa por cada item de uma sequência. Neste exemplo, `nome` recebe um participante por vez, na ordem em que os nomes aparecem na lista.

```python
participantes = ["Lia", "Caio", "Bia"]

for nome in participantes:
    print(f"Crachá: {nome}")
```

{{< anchor "percorrendo-uma-sequência-númerica-com-range" >}}

## Percorrendo uma sequência numérica com `range`

`range(1, 4)` fornece `1`, `2` e `3`. O primeiro número entra no intervalo, e o limite final fica de fora. Podemos usar os valores para numerar lugares.

```python
for lugar in range(1, 4):
    print(f"Lugar {lugar}")

for segundos in range(3, 0, -1):
    print(segundos)
print("Começou!")
```

O terceiro argumento é o passo. O passo `-1` faz a segunda contagem andar para trás. Ela termina em `1` porque `0` é o limite excluído.

## Estrutura de repetição `while`

Use `while` quando a continuação depende do estado do programa. O exemplo abaixo ocupa uma vaga a cada volta e termina quando `vagas` chega a zero.

```python
vagas = 3

while vagas > 0:
    print(f"Vagas antes da inscrição: {vagas}")
    vagas -= 1

print("Turma lotada.")
```

Os números exibidos são `3`, `2` e `1`. A atualização de `vagas` dentro do bloco é o que faz a condição ficar falsa. Antes de escrever um `while`, identifique o que vai mudar entre uma volta e outra.

{{< anchor "comandos-auxiliadores" >}}
{{< anchor "usando-else-com-estruturas-de-repetição" >}}

## Comandos auxiliares

`break` encerra o laço. `continue` pula para a próxima volta. Neste exemplo, primeiro ignoramos um nome vazio, depois paramos assim que encontramos o nome procurado.

```python
nomes = ["", "Lia", "Caio", "Bia"]
busca = "Caio"

for nome in nomes:
    if nome == "":
        continue
    if nome == busca:
        print(f"Inscrição encontrada: {nome}")
        break
else:
    print("Nome fora da lista.")
```

O `else` do laço executa quando a sequência termina normalmente, sem `break`. Troque `busca` por `"Ana"` para ver esse caminho. Já `pass` é uma instrução vazia, usada quando a sintaxe pede um bloco e você quer deixar a implementação para depois.

## Exercícios

1. Imprima os múltiplos de 10 de `0` até `100`, incluindo os dois extremos. Depois faça a contagem regressiva de `10` até `1`.
2. Peça números ao usuário e some somente os positivos até receber um número menor ou igual a zero. Com `3`, `7` e `0`, a soma é `10`.
3. Peça um inteiro de 1 a 10 e mostre sua tabuada de `1` a `10` com um `for`.
4. Como desafio, determine se um inteiro é primo. Considere que valores menores que 2 estão fora dos primos e use `break` ao encontrar um divisor.

{{< exercise-solutions >}}
**1. Múltiplos de dez e contagem regressiva**

```python
for numero in range(0, 101, 10):
    print(numero)

for numero in range(10, 0, -1):
    print(numero)
```

**2. Soma até o primeiro número não positivo**

```python
soma = 0
numero = int(input("Digite um inteiro: "))

while numero > 0:
    soma += numero
    numero = int(input("Digite um inteiro: "))

print(soma)
```

**3. Tabuada**

```python
numero = int(input("Digite um inteiro de 1 a 10: "))

for fator in range(1, 11):
    print(f"{numero} x {fator} = {numero * fator}")
```

**4. Teste de número primo**

```python
numero = int(input("Digite um inteiro: "))
primo = numero >= 2

if primo:
    for divisor in range(2, numero):
        if numero % divisor == 0:
            primo = False
            break

print("Primo" if primo else "Não é primo")
```
{{< /exercise-solutions >}}

[Exercícios e scripts da versão original da aula 4](https://github.com/MariaCarolinass/aulas-python/tree/main/exerc%C3%ADcios/aula4)

{{< anchor "aulas" >}}

## Para continuar

- [Próxima aula · Estruturas de dados](/tutorials/python/aula5/)
- [Aula anterior · Estruturas condicionais](/tutorials/python/aula3/)
- [Sumário da trilha de Python](/tutorials/introducao-python/)
- [Jogo da adivinhação para praticar laços](/tutorials/jogo-adivinhacao-python/)
- [Laços no tutorial oficial do Python](https://docs.python.org/pt-br/3/tutorial/controlflow.html#for-statements)
