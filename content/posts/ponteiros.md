---
temas: ["engenharia-de-software"]
date: 2025-03-16
lastmod: 2026-12-29
showToc: true
tags: ["C", "ponteiros", "memória", "programação"]
title: "Entendendo ponteiros em C"
type: "post"
description: "Acompanhe um inteiro em C para entender endereços, dereferência, passagem para funções e arrays."
cover:
  image: images/artigos/ponteiros/capa.webp
  alt: "Uma seta amarela aponta para a célula central de uma grade que representa a memória."
---

Como uma função pode alterar uma variável declarada em outra parte do programa? Em C, uma maneira é passar o endereço da variável. A função recebe uma cópia desse endereço e pode acessar a variável original usando um **ponteiro**.

Vamos acompanhar um mesmo número desde a declaração do ponteiro até a chamada de uma função que o altera.

## O que são ponteiros?

Um ponteiro armazena um endereço. Se `idade` é um `int`, a expressão `&idade` obtém seu endereço e `int *ponteiro` declara um ponteiro para `int`. Depois de inicializá-lo, `*ponteiro` acessa o valor que está naquele endereço.

```c
#include <stdio.h>

int main(void) {
    int idade = 20;
    int *ponteiro = &idade;

    printf("Endereço de idade: %p\n", (void *)&idade);
    printf("Endereço guardado: %p\n", (void *)ponteiro);
    printf("Valor antes: %d\n", *ponteiro);

    *ponteiro = 21;
    printf("Valor depois: %d\n", idade);

    return 0;
}
```

As duas primeiras linhas exibem o mesmo endereço naquela execução. A terceira mostra `20` e a última mostra `21`. O endereço concreto pode mudar entre execuções. Em uma chamada a `printf`, o formato `%p` espera um ponteiro convertido para `void *`.

O asterisco tem dois papéis no exemplo. Na declaração `int *ponteiro`, ele indica o tipo da variável. Na expressão `*ponteiro = 21`, ele acessa o objeto apontado. A atribuição muda `idade`, enquanto o ponteiro continua guardando o endereço dela.

## Alterando uma variável dentro de uma função

Agora extraímos a operação para uma função. Ao passar `&idade`, fornecemos o endereço que a função precisa para incrementar a variável original.

```c
#include <stdio.h>

void incrementar(int *valor) {
    (*valor)++;
}

int main(void) {
    int idade = 20;

    incrementar(&idade);
    printf("%d\n", idade);  // 21

    return 0;
}
```

A função recebe `valor` por valor, como qualquer argumento em C. A cópia guarda o mesmo endereço. Os parênteses em `(*valor)++` deixam claro que o incremento se aplica ao inteiro apontado.

## Ponteiros e arrays

Em muitas expressões, um array é convertido em ponteiro para o primeiro elemento. Isso permite passar o array a uma função que também recebe a quantidade de elementos disponíveis.

```c
#include <stddef.h>
#include <stdio.h>

int somar(const int *numeros, size_t quantidade) {
    int total = 0;

    for (size_t i = 0; i < quantidade; ++i) {
        total += numeros[i];
    }

    return total;
}

int main(void) {
    int numeros[] = {10, 20, 30};
    size_t quantidade = sizeof numeros / sizeof numeros[0];

    printf("%d\n", somar(numeros, quantidade));  // 60
    return 0;
}
```

Dentro de `somar`, `numeros[i]` acessa o elemento na posição `i`, assim como `*(numeros + i)`. O ponteiro não guarda o tamanho do array. Por isso calculamos a quantidade onde o array foi declarado e passamos esse valor junto.

## Cuidados importantes

- **Inicialize o ponteiro** antes de ler ou alterar o objeto apontado. `NULL` pode representar ausência de objeto, mas não pode ser dereferenciado.
- **Respeite a vida útil do objeto.** O endereço de uma variável local deixa de ser válido depois que aquela variável sai de escopo. O mesmo vale para memória depois de liberada.
- **Respeite os limites do array.** Para um array de três elementos, acesse apenas os índices de 0 a 2.

Para praticar, crie uma função que use dois ponteiros para trocar os valores de dois inteiros. Confira os valores antes e depois no `main`.

{{< anchor "exercícios-e-referências" >}}

## Para continuar

- [Exercícios de ponteiros em C](https://github.com/MariaCarolinass/c-cpp/tree/main/c/ponteiros/src)
- [Referência de ponteiros em C](https://en.cppreference.com/w/c/language/pointer)
- [Manual do GNU C](https://www.gnu.org/software/gnu-c-manual/)
- [Documentação de C da Microsoft](https://learn.microsoft.com/pt-br/cpp/c-language/) e [DevDocs](https://devdocs.io/c/)
