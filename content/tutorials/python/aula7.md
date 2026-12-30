---
temas: ["python"]
title: "Aula 7 - Strings"
type: page
showToc: true
lessonPdf: 7
lastmod: 2024-11-13
description: "Leia e transforme textos com índices, recortes, laços e métodos de string."
cover:
  hiddenInSingle: true
  image: images/artigos/python/aula7/capa.webp
  alt: "Colchetes selecionam três formas em uma sequência, que aparecem separadas logo abaixo."
---

Um formulário pode receber `" Lia "`, `"LIA"` ou `"lia"`. São entradas diferentes, embora representem o mesmo nome para a busca da oficina. Nesta aula, vamos ler partes de uma string e transformar textos para obter valores comparáveis.

{{< anchor "strings-em-python" >}}
{{< anchor "o-que-é-uma-string" >}}

## Índices da string

Uma string é uma sequência de caracteres. O índice começa em zero e `-1` acessa a última posição.

```python
nome = "Lia Silva"
print(nome[0])   # L
print(nome[-1])  # a
print(len(nome)) # 9
```

Nesse exemplo, `len()` conta as letras e o espaço. Um índice fora do intervalo gera `IndexError`. Antes de acessar a primeira letra de uma resposta do usuário, confira se a string tem conteúdo.

## Intervalo (slicing)

Um recorte segue a forma `texto[início:fim:passo]`. A posição inicial entra no recorte, e a final fica de fora.

```python
nome = "Lia Silva"
print(nome[:3])    # Lia
print(nome[4:])    # Silva
print(nome[::-1])  # avliS aiL
```

O passo `-1` percorre de trás para frente. Você pode combinar strings com `+` e repetir um trecho com `*`. `"=" * 5`, por exemplo, produz `"====="`.

{{< anchor "verificando-se-uma-string-está-em-outra" >}}

## Strings em estruturas de repetição

Como a string é uma sequência, `for` consegue ler um caractere por vez. O exemplo conta quantas vogais simples aparecem no nome.

```python
nome = "Lia Silva"
vogais = 0

for letra in nome.lower():
    if letra in "aeiou":
        vogais += 1

print(vogais)  # 4
```

O operador `in` também procura trechos maiores. `"Silva" in nome` é verdadeiro para esse nome. A busca distingue maiúsculas de minúsculas, a menos que a gente normalize os dois lados da comparação.

## Métodos importantes de strings

Os métodos de string devolvem novos valores. Guarde o resultado em uma variável para usá-lo depois. `strip()` tira espaços das pontas, `split()` separa partes e `join()` junta uma sequência de textos com um separador.

```python
def normalizar_nome(texto):
    return " ".join(texto.split()).casefold()


entrada = "  Lia   Silva  "
cadastro = "LIA SILVA"
print(normalizar_nome(entrada))  # lia silva
print(normalizar_nome(entrada) == normalizar_nome(cadastro))  # True
```

Sem argumento, `split()` trata vários espaços consecutivos como um separador e ignora os das pontas. `casefold()` normaliza a caixa para comparações. Para exibir a forma original do nome, mantenha o texto de exibição em uma variável separada.

Outros métodos úteis são `upper()` para converter em maiúsculas, `replace(antigo, novo)` para fazer substituições e `startswith()` ou `endswith()` para verificar o início ou o fim de uma string.

## Caracteres de escape

`\n` insere uma quebra de linha e `\t` insere uma tabulação. Aspas triplas também permitem escrever um texto em várias linhas no próprio código.

```python
print("Oficina de Python\nSala 12")
print("Nome\tVagas")
```

## Exercícios

1. Percorra `"Python"` de trás para frente e imprima uma letra por linha. A primeira saída deve ser `n` e a última, `P`.
2. Escreva uma função que detecta palíndromos ignorando espaços e diferenças de caixa. Compare o texto normalizado com seu recorte invertido. Teste `"Ana"`, `"radar"`, `"a mala nada na lama"` e `"abacate"`.
3. Separe `"banana uva maçã melão abacaxi"` em uma lista. Troque `"uva"` por `"morango"` e mostre todos os itens em maiúsculas.
4. Receba uma data no formato `dd/mm/aaaa` e use `split("/")` para separar dia, mês e ano. Use o mês para procurar seu nome em um dicionário. Com `12/05/2025`, o resultado deve ser `maio`.

{{< exercise-solutions >}}
**1. Python ao contrário**

```python
for letra in "Python"[::-1]:
    print(letra)
```

**2. Palíndromos**

```python
def eh_palindromo(texto):
    normalizado = "".join(texto.casefold().split())
    return normalizado == normalizado[::-1]


for texto in ["Ana", "radar", "a mala nada na lama", "abacate"]:
    print(texto, eh_palindromo(texto))
```

**3. Lista de frutas**

```python
frutas = "banana uva maçã melão abacaxi".split()
frutas[frutas.index("uva")] = "morango"

for fruta in frutas:
    print(fruta.upper())
```

**4. Nome do mês**

```python
meses = {
    "01": "janeiro", "02": "fevereiro", "03": "março",
    "04": "abril", "05": "maio", "06": "junho",
    "07": "julho", "08": "agosto", "09": "setembro",
    "10": "outubro", "11": "novembro", "12": "dezembro",
}

dia, mes, ano = input("Data (dd/mm/aaaa): ").split("/")
print(meses[mes])
```
{{< /exercise-solutions >}}

[Exercícios e scripts da versão original da aula 7](https://github.com/MariaCarolinass/aulas-python/tree/main/exerc%C3%ADcios/aula7)

{{< anchor "aulas" >}}

## Para continuar

- [Aula anterior · Funções](/tutorials/python/aula6/)
- [Sumário da trilha de Python](/tutorials/introducao-python/)
- [Mini Twitter com Flask](/tutorials/mini-twitter/)
- [Análise de dados com Python e Pandas](/tutorials/analise-dados/)
- [Tipos e métodos de string na documentação do Python](https://docs.python.org/pt-br/3/library/stdtypes.html#text-sequence-type-str)
