---
temas: ["python"]
date: 2024-04-26
lastmod: 2026-12-29
showToc: true
tags: ["Python", "programação", "jogos", "lógica", "tutorial"]
title: "Criando um jogo da adivinhação em Python: aprendendo lógica de programação"
description: "Crie um jogo de adivinhação no terminal e pratique condicionais, laços e validação de entradas em Python."
type: "post"
cover:
  image: images/artigos/jogo-adivinhacao-python/capa.webp
  alt: "Uma forma dourada entre uma seta para cima e outra para baixo em pixel art."
---

{{< anchor "criando-um-jogo-da-adivinhação-em-python-aprendendo-lógica-de-programação" >}}

O computador escolhe um número inteiro entre 1 e 100. Você dá um palpite e recebe uma pista. Se chutar 60 e ouvir que o número secreto é menor, já sabe onde procurar na próxima tentativa. Vamos transformar essa regra em um jogo de terminal com Python.

## Antes de começar

Abra um terminal e execute `python3 --version` para verificar se o Python 3 está instalado. No Windows, você também pode usar `py --version` e trocar `python3` por `py` nos comandos deste tutorial.

Crie uma pasta para o projeto e, dentro dela, um arquivo chamado `jogo.py`. O módulo `random` já faz parte do Python.

## Faça a primeira tentativa

Comece com este código em `jogo.py`.

```python
import random

numero_secreto = random.randint(1, 100)
palpite = int(input("Seu palpite: "))

if palpite == numero_secreto:
    print("Você acertou!")
elif palpite > numero_secreto:
    print("O número secreto é menor.")
else:
    print("O número secreto é maior.")
```

Rode `python3 jogo.py` no terminal, digite um número inteiro e veja a pista. `randint(1, 100)` pode sortear os dois extremos do intervalo. Já `input()` devolve texto, então usamos `int()` para comparar o palpite numericamente. O `if` testa o acerto, o `elif` testa se o palpite foi alto e o `else` cobre o caso em que foi baixo.

A primeira versão termina depois de uma tentativa. Para aproveitar a pista, o jogador precisa poder tentar de novo **na mesma rodada**, com o mesmo número secreto.

## Código completo

Substitua o conteúdo de `jogo.py` por esta versão.

```python
import random

numero_secreto = random.randint(1, 100)
tentativas = 0

print("Adivinhe o número de 1 a 100.")

while True:
    entrada = input("Seu palpite: ")

    try:
        palpite = int(entrada)
    except ValueError:
        print("Digite um número inteiro.")
        continue

    if not 1 <= palpite <= 100:
        print("Escolha um número entre 1 e 100.")
        continue

    tentativas += 1

    if palpite == numero_secreto:
        print(f"Você acertou! Total de tentativas: {tentativas}.")
        break
    elif palpite > numero_secreto:
        print("O número secreto é menor.")
    else:
        print("O número secreto é maior.")
```

O sorteio fica antes do `while`, o que mantém o mesmo número durante a partida. Dentro do laço, `try` e `except ValueError` tratam entradas que `int()` não consegue converter, como `abc` ou `3.5`. Um inteiro fora do intervalo também é inválido, mas passa pela conversão e é tratado na condição seguinte.

Nos dois casos, `continue` volta ao início do laço antes de incrementar o contador. Uma tentativa válida gera uma pista ou encerra a partida com `break`. Em Python, uma string com o prefixo `f` permite inserir o valor de `tentativas` na mensagem final.

## Execute e confira uma partida

Rode `python3 jogo.py` de novo. Este é um exemplo de partida em que o número secreto foi 42. O que você digita aparece depois de `Seu palpite`.

```text
Adivinhe o número de 1 a 100.
Seu palpite: abc
Digite um número inteiro.
Seu palpite: 101
Escolha um número entre 1 e 100.
Seu palpite: 60
O número secreto é menor.
Seu palpite: 30
O número secreto é maior.
Seu palpite: 42
Você acertou! Total de tentativas: 3.
```

Para reproduzir exatamente essa partida, troque temporariamente a linha do sorteio por `numero_secreto = 42`. Assim, você consegue verificar as duas pistas, a contagem e o acerto. Depois do teste, recoloque o sorteio para voltar a escolher o número ao acaso em cada rodada.

## Exercícios

1. **Limite as tentativas.** Encerre a partida depois de cinco palpites válidos e revele o número secreto se o jogador perder. Confira o caso em que o jogador acerta na quinta tentativa.
2. **Adicione níveis de dificuldade.** Use intervalos diferentes para os níveis fácil e difícil. Guarde o limite superior em uma variável e use o mesmo valor no sorteio, na validação e nas mensagens.
3. **Separe uma função.** Crie uma função `jogar()` que execute uma rodada e peça ao jogador para iniciar outra. Verifique se cada rodada faz um novo sorteio e começa com a contagem zerada.

{{< anchor "referências" >}}

## Para continuar

- [Repositório do jogo da adivinhação](https://github.com/MariaCarolinass/jogodaadivinhacao)
- [Aula de laços de repetição](/tutorials/python/aula4/)
- [Como usar o módulo random em Python](/posts/random-python/)
- [Documentação do módulo random](https://docs.python.org/pt-br/3/library/random.html)
- [Erros e exceções no tutorial oficial do Python](https://docs.python.org/pt-br/3/tutorial/errors.html)
