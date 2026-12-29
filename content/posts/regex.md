---
temas: ["engenharia-de-software"]
date: 2024-08-26T00:04:19-03:00
lastmod: 2026-12-29
showToc: true
tags: ["Python", "Expressões Regulares", "RegEx"]
title: "Expressões Regulares no Python (RegEx)"
description: "Extraia, valide e substitua identificadores de pedidos usando o módulo re do Python."
type: "post"
---

Imagine uma lista de mensagens que chegam com o número de um pedido em posições diferentes. Você quer extrair esse número sem confundi-lo com a quantidade de itens. Uma expressão regular permite descrever o padrão e depois reutilizá-lo para buscar, validar ou transformar o texto.

## Escrevendo uma expressão regular

Comece com a mensagem `Pedido 12345 realizado com 2 itens`. Procurar apenas por números encontraria `12345` e `2`. Use a palavra `Pedido` como parte do padrão para identificar o número certo.

```python
import re

texto = "Pedido 12345 realizado com 2 itens"
padrao = r"Pedido\s+(\d+)"
resultado = re.search(padrao, texto)

if resultado:
    print(resultado.group(1))  # 12345
```

O prefixo `r` cria uma *raw string* e mantém as barras invertidas usadas pelo padrão. Em `\s+`, o `+` indica um ou mais caracteres de espaço em branco. Em `(\d+)`, os parênteses capturam a sequência de dígitos em um grupo. Por isso `group(1)` devolve apenas o número.

## Principais funções do módulo `re`

A função certa depende de onde o padrão deve ocorrer e do que você quer receber. Compare as operações usando os mesmos identificadores de pedido.

```python
import re

texto = "Hoje: Pedido 12345 e Pedido 67890."
padrao = r"Pedido\s+(\d+)"

print(re.match(padrao, texto))                   # None
print(re.search(padrao, texto).group(1))          # 12345
print(re.findall(padrao, texto))                  # ['12345', '67890']
print(re.fullmatch(r"\d{5}", "12345") is not None) # True
print(re.sub(padrao, "Pedido [ID]", texto))        # Hoje: Pedido [ID] e Pedido [ID].
```

- `match` tenta encontrar o padrão **no início**. Aqui, a mensagem começa com “Hoje”.
- `search` encontra a primeira ocorrência em qualquer posição. Se nada corresponder, retorna `None`.
- `findall` encontra todas as ocorrências. Como o padrão tem um grupo de captura, o resultado traz só os números.
- `fullmatch` exige que a string inteira corresponda ao padrão. No exemplo, ela deve ter exatamente cinco dígitos.
- `sub` substitui as ocorrências. Aqui, preservamos o restante da mensagem e trocamos o identificador por um marcador.

## Metacaracteres e quantificadores

Ao montar um padrão, diferencie o que identifica um caractere do que controla quantas vezes ele pode aparecer. Por exemplo, `\d{5}` combina a classe de dígitos com a exigência de cinco ocorrências.

| Símbolo | Como ler |
| --- | --- |
| `\d`, `\w`, `\s` | Dígito, caractere de palavra e espaço em branco, respectivamente. |
| `.` e `\.` | O ponto tem significado especial. A barra invertida faz o padrão procurar um ponto literal. |
| `[A-Z]` e `[^A-Z]` | Um caractere no intervalo indicado ou fora dele. |
| `*`, `+`, `?` | Zero ou mais, uma ou mais e zero ou uma ocorrência. |
| `{n}` e `{n,m}` | Exatamente `n` ocorrências ou entre `n` e `m`. |
| `^` e `$` | Âncoras de início e fim, cujo comportamento pode variar com as opções de múltiplas linhas. |
| `()` | Agrupa uma parte do padrão. Por padrão, também captura esse trecho. |

![Tabela com metacaracteres de expressões regulares e seus significados](/images/artigos/regex/tabela-metacaracteres-regex.webp "Fonte: https://github.com/user-attachments/assets/c6a548b2-7cca-438e-8e58-157d663f028a")

## Validação e testes do padrão

Se o formulário pede um identificador como `PED-12345`, confira o formato completo. Use exemplos válidos e casos que devem falhar, como informação extra, poucos dígitos e prefixo incorreto.

```python
import re

padrao = re.compile(r"PED-[0-9]{5}")

assert padrao.fullmatch("PED-12345")
assert not padrao.fullmatch("PED-1234")
assert not padrao.fullmatch("Pedido PED-12345")
assert not padrao.fullmatch("PAG-12345")
```

Esse teste confirma a **forma** do identificador. Para descobrir se o pedido existe, consulte o lugar onde ele foi registrado. Em um campo de e-mail, também vale verificar o formato primeiro e depois confirmar que o endereço funciona.

{{< anchor "exercícios-e-referências" >}}

## Para continuar

- [Exercícios de expressões regulares](https://github.com/MariaCarolinass/expressoes-regulares/tree/main/exercicios)
- [Documentação do módulo `re`](https://docs.python.org/3/library/re.html)
- [Guia de expressões regulares da MDN](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Regular_expressions)
- [Testador de padrões Regex101](https://regex101.com/)
- [Referência sobre expressões regulares](https://www.regular-expressions.info/)
