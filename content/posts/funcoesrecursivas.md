---
temas: ["engenharia-de-software"]
date: 2024-07-26
lastmod: 2026-12-29
showToc: true
tags: ["Funções", "Pilhas", "Recursão"]
title: "Entendendo funções recursivas"
type: "post"
description: "Use o cálculo de 5! para entender o caso-base, a pilha de chamadas e o retorno em uma função recursiva em Java."
---

Para calcular `5!`, você pode multiplicar `5 × 4 × 3 × 2 × 1`. Se já souber o resultado de `4!`, basta multiplicá-lo por 5. O mesmo vale para `4!`, que depende de `3!`. Na recursividade, você resolve uma versão menor do mesmo problema até chegar a uma resposta conhecida.

![Caixas de papelão encaixadas, cada uma menor que a anterior](/images/artigos/funcoesrecursivas/analogia-caixas.webp "Fonte: https://github.com/user-attachments/assets/2d01e536-e560-4167-8837-6ec8bb7cefa7")

## Estrutura de uma função recursiva

No fatorial, a **chamada recursiva** troca `n` por `n - 1`. Assim, cada chamada se aproxima do **caso-base**, em que o resultado já é conhecido. Tanto `0!` quanto `1!` valem 1.

```text
fatorial(5) = 5 × fatorial(4)
fatorial(4) = 4 × fatorial(3)
fatorial(3) = 3 × fatorial(2)
fatorial(2) = 2 × fatorial(1)
fatorial(1) = 1
```

A função precisa de uma condição de parada e de uma chamada que avance em direção a ela. Diminuir `n` funciona aqui porque o exemplo aceita inteiros não negativos. Se a entrada fosse negativa, continuar diminuindo o valor jamais levaria ao caso-base.

## Pilha de chamadas e retorno

Cada caixa aberta deixa uma operação pendente. Quando `fatorial(5)` chama `fatorial(4)`, a multiplicação por 5 fica esperando. A pilha guarda as chamadas até a menor delas retornar.

![Caixas encaixadas com as chamadas recursivas de fatorial de 5 até 1](/images/artigos/funcoesrecursivas/caixas-fatorial.webp "Fonte: https://github.com/user-attachments/assets/d510c224-b798-434c-9d0f-6e828d586160")

Depois que `fatorial(1)` retorna 1, as chamadas terminam na ordem inversa.

```text
fatorial(1) → 1
fatorial(2) → 2 × 1  = 2
fatorial(3) → 3 × 2  = 6
fatorial(4) → 4 × 6  = 24
fatorial(5) → 5 × 24 = 120
```

Esse percurso de volta é o **desempilhamento**. Cada chamada retoma o cálculo exatamente de onde parou.

## Exemplo da função fatorial em Java

O código abaixo aceita valores de 0 a 20 porque o resultado precisa caber em um `long`. Salve o exemplo em `Fatorial.java` para executar.

```java
public class Fatorial {
    public static long calcularFatorial(int n) {
        if (n < 0 || n > 20) {
            throw new IllegalArgumentException("Use um inteiro de 0 a 20.");
        }
        if (n <= 1) {
            return 1;
        }
        return n * calcularFatorial(n - 1);
    }

    public static void main(String[] args) {
        System.out.println(calcularFatorial(0)); // 1
        System.out.println(calcularFatorial(5)); // 120
    }
}
```

Em `return n * calcularFatorial(n - 1)`, a função primeiro encontra o fatorial menor e depois multiplica esse resultado por `n`. A expressão descreve tanto a abertura das caixas quanto o caminho de volta.

## Recursão vs repetição

No fatorial, um laço pode acumular o produto de 2 até `n` e usa uma quantidade fixa de memória extra. A versão recursiva mantém as chamadas na pilha até retornar. Se o número de chamadas crescer demais, a pilha pode se esgotar mesmo com uma condição de parada correta.

Em outros problemas, a recursão acompanha a forma dos dados. Ao percorrer uma árvore de pastas, por exemplo, cada subpasta pode ser tratada como uma árvore menor. A escolha entre laço e recursão depende de qual versão explica melhor o percurso e de quão profundo ele pode ficar.

Para praticar, calcule `4!` no papel. Escreva as chamadas que ficam pendentes em uma coluna e os valores devolvidos em outra. Em seguida, escreva uma versão com `for` e compare o resultado com o da função recursiva.
