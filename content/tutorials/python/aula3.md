---
temas: ["python"]
title: "Aula 3 - Estruturas Condicionais"
type: page
showToc: true
lessonPdf: 3
lastmod: 2024-11-13
description: "Use if, elif e else para escolher a resposta do programa em cada caso."
cover:
  hiddenInSingle: true
  image: images/artigos/python/aula3/capa.webp
  alt: "Diagrama de decisão com três caminhos que levam a resultados diferentes"
---

Na aula anterior, combinamos comparações para saber se uma inscrição seria possível. Agora vamos usar essas condições para decidir se o programa confirma a vaga, oferece um lugar na lista de espera ou explica a idade mínima.

## Estrutura condicional `if`

`if` executa um bloco quando a condição é verdadeira. A indentação indica quais linhas pertencem ao bloco.

```python
vagas = 2

if vagas > 0:
    print("Há vagas na oficina.")

print("Consulta encerrada.")
```

Com `vagas = 2`, as duas mensagens aparecem. Mude para `vagas = 0`. A mensagem dentro do `if` deixa de aparecer, mas o programa ainda exibe `Consulta encerrada.` porque essa linha está fora do bloco.

## Estrutura condicional `else`

Use `else` para definir o que fazer quando a condição do `if` é falsa. Neste exemplo, a resposta sempre indica se há lugar.

```python
vagas = 0

if vagas > 0:
    print("Inscrição confirmada.")
else:
    print("Você entrou na lista de espera.")
```

## Estrutura condicional `elif`

Acrescente `elif` quando houver outra condição a testar. Neste exemplo, a idade mínima é uma regra fictícia da oficina.

```python
idade = int(input("Idade: "))
vagas = int(input("Vagas disponíveis: "))

if idade < 16:
    print("Esta oficina é para pessoas a partir de 16 anos.")
elif vagas > 0:
    print("Inscrição confirmada.")
else:
    print("Você entrou na lista de espera.")
```

Python avalia as condições de cima para baixo e executa o primeiro bloco que corresponde ao caso. A idade vem primeiro porque receber uma vaga depende de atender à regra de participação. Se a pessoa tem 15 anos e há uma vaga, o primeiro bloco resolve a resposta.

| Idade | Vagas disponíveis | Resultado esperado |
| ---: | ---: | --- |
| 15 | 1 | A pessoa ainda não pode participar |
| 16 | 0 | Lista de espera |
| 16 | 1 | Inscrição confirmada |

Para tomar duas decisões independentes, use dois blocos `if`. Por exemplo, você pode avisar que há vagas e, em uma checagem separada, informar que existe uma lista de materiais para a oficina.

## Exercícios

1. Calcule a média de três notas. Exiba **reprovação** abaixo de 4, **recuperação** de 4 até menos de 6 e **aprovação** a partir de 6. Confira as duas fronteiras com médias exatamente 4 e 6.
2. Peça um inteiro e informe se ele é par ou ímpar. Teste com `0`, `-3` e `4`.
3. Faça uma calculadora com soma, subtração, multiplicação e divisão. Antes da divisão, verifique se o segundo valor é zero. Informe quando a operação digitada não fizer parte das opções.
4. Pergunte qual conversão de temperatura a pessoa quer fazer. Use `9 / 5 * celsius + 32` para converter a Fahrenheit e `5 / 9 * (fahrenheit - 32)` para voltar a Celsius. Teste `0 °C` e `32 °F`.

{{< exercise-solutions >}}
**1. Classificação pela média**

```python
nota1 = float(input("Primeira nota: "))
nota2 = float(input("Segunda nota: "))
nota3 = float(input("Terceira nota: "))
media = (nota1 + nota2 + nota3) / 3

if media < 4:
    print("Reprovação")
elif media < 6:
    print("Recuperação")
else:
    print("Aprovação")
```

**2. Par ou ímpar**

```python
numero = int(input("Digite um inteiro: "))

if numero % 2 == 0:
    print("Par")
else:
    print("Ímpar")
```

**3. Calculadora**

```python
a = float(input("Primeiro número: "))
operacao = input("Operação (+, -, *, /): ").strip()
b = float(input("Segundo número: "))

if operacao == "+":
    print(a + b)
elif operacao == "-":
    print(a - b)
elif operacao == "*":
    print(a * b)
elif operacao == "/":
    if b == 0:
        print("Divisão por zero.")
    else:
        print(a / b)
else:
    print("Operação inválida.")
```

**4. Conversão de temperatura**

```python
origem = input("Unidade de origem (C ou F): ").strip().upper()

if origem == "C":
    celsius = float(input("Temperatura em Celsius: "))
    print(9 / 5 * celsius + 32, "°F")
elif origem == "F":
    fahrenheit = float(input("Temperatura em Fahrenheit: "))
    print(5 / 9 * (fahrenheit - 32), "°C")
else:
    print("Unidade inválida.")
```
{{< /exercise-solutions >}}

[Exercícios e scripts da versão original da aula 3](https://github.com/MariaCarolinass/aulas-python/tree/main/exerc%C3%ADcios/aula3)

{{< anchor "aulas" >}}

## Para continuar

- [Próxima aula · Laços de repetição](/tutorials/python/aula4/)
- [Aula anterior · Operadores e expressões](/tutorials/python/aula2/)
- [Sumário da trilha de Python](/tutorials/introducao-python/)
- [Estruturas condicionais no tutorial oficial](https://docs.python.org/pt-br/3/tutorial/controlflow.html#if-statements)
