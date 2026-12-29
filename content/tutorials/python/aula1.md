---
temas: ["python"]
title: "Aula 1 - Introdução à Linguagem de Programação Python"
type: page
showToc: true
lessonPdf: 1
lastmod: 2024-11-13
description: "Instale o Python 3, execute seu primeiro arquivo e use variáveis, entradas e f-strings."
---

Nesta aula você vai escrever um programa que recebe o nome de uma pessoa, registra sua idade e mostra uma mensagem de inscrição em uma oficina. O mesmo exemplo volta nas próximas aulas, quando o programa passa a decidir quem se inscreve e quantas vagas ainda estão disponíveis.

## Como começar com Python?

Use uma versão estável do Python 3 e um editor de texto ou de código. Se precisar instalar o interpretador, comece pela [página oficial de downloads](https://www.python.org/downloads/).

No Linux ou macOS, abra o terminal e execute `python3 --version`. No Windows, use `py --version` ou, se esse comando estiver disponível na sua instalação, `python --version`. O resultado deve começar com `Python 3.`. Nos exemplos abaixo, troque `python3` pelo comando que funcionou no seu computador.

{{< anchor "executando-um-programa-python" >}}

## Seu primeiro programa

Crie uma pasta para as aulas. Dentro dela, salve um arquivo chamado `inscricao.py` com esta linha.

```python
print("Olá, mundo!")
```

Abra o terminal nessa pasta e execute `python3 inscricao.py`. Você deve ver `Olá, mundo!`. O arquivo `.py` guarda o código que você pode editar e executar novamente.

## Variáveis em Python

Uma variável liga um nome a um valor. No cadastro, podemos dar nomes que ajudam a entender o papel de cada informação.

```python
nome = "Lia"
idade = 18
taxa = 12.5
confirmada = True

print(nome, idade, taxa, confirmada)
```

## Tipos primitivos

| Tipo | O que representa | Exemplo |
| --- | --- | --- |
| `str` | Texto | `"Lia"` |
| `int` | Número inteiro | `18` |
| `float` | Número de ponto flutuante | `12.5` |
| `bool` | Valor lógico | `True` ou `False` |

Experimente `print(type(idade))` depois de definir a variável. O resultado `<class 'int'>` indica que `idade` guarda um inteiro. As aspas em `"18"` fazem desse valor um texto. No código Python, o separador decimal de um literal como `12.5` é o ponto.

{{< anchor "convertendo-tipos" >}}
{{< anchor "tipando-entradas" >}}
{{< anchor "formatando-mensagens" >}}

## Entrada de dados (input)

Agora substitua o conteúdo de `inscricao.py` por este programa.

```python
nome = input("Seu nome: ")
idade = int(input("Sua idade: "))
taxa = 12.5

print(f"{nome} tem {idade} anos.")
print(f"Taxa da oficina: R$ {taxa:.2f}")
```

`input()` lê uma linha e devolve texto. A conversão com `int()` permite usar a idade em cálculos. Se digitar `dezoito`, você verá uma mensagem de erro de conversão. Rode de novo e informe `18`. A f-string coloca os valores dentro da mensagem, e `:.2f` mostra duas casas decimais. Digite `Lia` e `18` e compare com a saída abaixo.

```text
Lia tem 18 anos.
Taxa da oficina: R$ 12.50
```

Você também pode converter texto com `float("12.50")` e formatar mensagens com `"Olá, {}!".format("Lia")`. Para interpretar um texto como `"sim"` ou `"não"`, compare o conteúdo da resposta. `bool("não")` devolve `True` porque a string tem conteúdo.

## Exercícios

1. Imprima seu nome completo. Em seguida, crie variáveis para seu nome, idade e altura e exiba as três.
2. Peça uma frase e mostre o que a pessoa digitou. Veja o que acontece com uma resposta vazia.
3. Peça nome e idade. Mostre a idade que a pessoa terá no ano seguinte. Com `18`, o esperado é `19`.
4. Peça uma cor favorita e monte uma mensagem com `.format()`. Refaça com uma f-string.

{{< exercise-solutions >}}
**1. Nome, idade e altura**

```python
nome = "Carolina Soares"
idade = 18
altura = 1.65

print(nome)
print(nome, idade, altura)
```

**2. Repita a frase digitada**

Se você pressionar Enter sem digitar nada, `input()` devolve uma string vazia e `print()` imprime uma linha em branco.

```python
frase = input("Digite uma frase: ")
print(frase)
```

**3. Idade no ano seguinte**

```python
nome = input("Seu nome: ")
idade = int(input("Sua idade: "))
print(f"{nome}, no ano seguinte você terá {idade + 1} anos.")
```

**4. Cor favorita**

```python
cor = input("Sua cor favorita: ")
print("Sua cor favorita é {}.".format(cor))
print(f"Sua cor favorita é {cor}.")
```
{{< /exercise-solutions >}}

[Exercícios e scripts da versão original da aula 1](https://github.com/MariaCarolinass/aulas-python/tree/main/exerc%C3%ADcios/aula1)

## A Comunidade Python

![Foto de grupo da Python Brasil](/images/python/foto_oficial.jpg)

O código é só uma parte do aprendizado. Na comunidade Python, eventos e grupos de estudo são espaços para tirar dúvidas e compartilhar projetos. Para conhecer caminhos de participação, consulte a [Wiki da comunidade Python no Brasil](https://wiki.python.org.br/).

{{< anchor "aulas" >}}

## Para continuar

- [Próxima aula · Operadores e expressões](/tutorials/python/aula2/)
- [Sumário da trilha de Python](/tutorials/introducao-python/)
- [Primeiros passos no tutorial oficial do Python](https://docs.python.org/pt-br/3/tutorial/introduction.html)
