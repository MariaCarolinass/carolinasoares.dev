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

Durante a descida, existem cinco chamadas ativas para calcular `5!`. Cada uma guarda seu próprio valor de `n`. São esses valores que permitem retomar a multiplicação correta quando chega a hora de voltar. Se você calcular `fatorial(0)`, há apenas uma chamada, porque a primeira já satisfaz o caso-base.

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

Com Java 17 ou mais recente, rode `java Fatorial.java` no terminal. As duas linhas de saída devem ser `1` e `120`.

## Recursão vs repetição

No fatorial, podemos acumular o produto de 2 até `n` em um laço. Acrescente este método à classe `Fatorial`.

```java
public static long calcularComLaco(int n) {
    if (n < 0 || n > 20) {
        throw new IllegalArgumentException("Use um inteiro de 0 a 20.");
    }

    long produto = 1;
    for (int fator = 2; fator <= n; fator++) {
        produto *= fator;
    }
    return produto;
}
```

Para `n` maior que 1, as duas versões fazem `n - 1` multiplicações. No laço, `produto` guarda o resultado parcial a cada passo, e a memória extra para o cálculo é constante. Na versão recursiva, o número de chamadas pendentes cresce com `n`. Em um problema com muitas chamadas aninhadas, Java pode lançar `StackOverflowError` mesmo que exista um caso-base.

No fatorial deste exemplo, a verificação até 20 protege outro limite. `21!` já é maior que o valor máximo de um `long`. Usar `BigInteger` permitiria representar fatoriais maiores, mas as chamadas da versão recursiva ainda ocupariam espaço na pilha.

## Quando a recursão acompanha a estrutura dos dados

Imagine uma pasta com duas subpastas. Uma delas tem outra pasta dentro, enquanto a outra está vazia. Para contar todas as pastas, podemos contar uma pela pasta atual e somar quantas há em cada subpasta. Cada chamada recebe uma parte menor da árvore. A pasta vazia encerra aquele caminho e contribui com 1.

Salve este exemplo em `ContagemPastas.java` e rode `java ContagemPastas.java` no terminal.

```java
import java.util.List;

public class ContagemPastas {
    record Pasta(String nome, List<Pasta> subpastas) {}

    static int contar(Pasta pasta) {
        if (pasta.subpastas().isEmpty()) {
            return 1;
        }

        int total = 1;
        for (Pasta subpasta : pasta.subpastas()) {
            total += contar(subpasta);
        }
        return total;
    }

    public static void main(String[] args) {
        Pasta rascunhos = new Pasta("rascunhos", List.of());
        Pasta posts = new Pasta("posts", List.of(rascunhos));
        Pasta imagens = new Pasta("imagens", List.of());
        Pasta blog = new Pasta("blog", List.of(posts, imagens));

        System.out.println(contar(blog)); // 4
    }
}
```

A chamada de `posts` só termina depois de contar `rascunhos`. Em seguida, o laço da pasta `blog` passa para `imagens`. A profundidade da pilha acompanha a altura da árvore. Se a árvore puder ter muitos níveis, uma alternativa é guardar as pastas pendentes em uma pilha criada pelo próprio programa e percorrê-las com um laço.

## Exercícios

1. Calcule `4!` no papel. Escreva as chamadas pendentes em uma coluna e os valores devolvidos em outra. Compare `calcularFatorial(4)` com `calcularComLaco(4)`. As duas chamadas devem devolver `24`.
2. Compare as duas versões do fatorial com as entradas 0, 1 e 20. Verifique também o que acontece com 21 e com uma entrada negativa.
3. Acrescente duas subpastas à pasta `imagens` do exemplo. Preveja a nova contagem, execute o programa e identifique a chamada que soma as duas novas pastas.

## Para continuar

- [StackOverflowError na documentação do Java](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/StackOverflowError.html)
- [Aula de funções em Python](/tutorials/python/aula6/)
