---
temas: ["engenharia-de-software"]

date: 2025-01-23
lastmod: 2026-12-29
showToc: true
tags: ["Python", "métodos numéricos", "computação científica", "matemática", "algoritmos"]
title: "Métodos numéricos com Python: fundamentos da computação científica"
description: "Resolva quatro problemas em Python e confira os resultados de um sistema linear, uma raiz, uma interpolação e uma integral."
type: "post"
cover:
  image: images/artigos/metodos-numericos-python/capa.webp
  alt: "Em papel quadriculado, segmentos laranja ligam pontos de uma curva azul para ilustrar a interpolação linear."
---

{{< anchor "métodos-numéricos-com-python-fundamentos-da-computação-científica" >}}

O que acontece quando você executa `print(0.1 + 0.2)` em Python? A saída é `0.30000000000000004`. O cálculo parece estranho até você lembrar que alguns números decimais não têm representação exata no formato de ponto flutuante usado pelo computador.

Essa diferença é um bom ponto de partida para métodos numéricos. Além de calcular uma resposta, precisamos saber **como verificar se a aproximação serve para o problema**. Neste post, vou resolver um sistema linear, encontrar uma raiz, estimar um valor entre duas medições e calcular a área sob uma curva.

## Representação numérica em computadores

Parte do erro vem da representação dos números. Outra parte pode surgir da aproximação escolhida, como cortar uma série, parar uma iteração ou substituir uma curva por segmentos de reta.

Para comparar valores de ponto flutuante, use uma tolerância adequada ao problema. Neste exemplo, `math.isclose` considera a diferença pequena demais para importar:

```python
from math import isclose

soma = 0.1 + 0.2
print(soma)                       # 0.30000000000000004
print(isclose(soma, 0.3))         # True
```

Nos próximos exemplos, o critério de verificação muda. Para uma equação, vale conferir quanto o resultado se afasta de satisfazê-la. Para uma área, vale comparar estimativas obtidas com passos diferentes.

## Sistemas lineares

Suponha que dois valores, `x` e `y`, precisem satisfazer estas condições ao mesmo tempo:

$$
\begin{cases}
2x + y = 8 \\
x + 3y = 13
\end{cases}
$$

Podemos escrever o sistema na forma $A\mathbf{x}=\mathbf{b}$. Cada linha da matriz contém os coeficientes de uma equação. O vetor do lado direito contém os valores esperados.

### Resolvendo sistemas com NumPy

Para executar este exemplo, instale NumPy com `python -m pip install numpy` no ambiente em que vai rodar o script.

```python
import numpy as np

coeficientes = np.array([[2, 1], [1, 3]], dtype=float)
termos = np.array([8, 13], dtype=float)
solucao = np.linalg.solve(coeficientes, termos)

print(solucao)                                       # [2.2 3.6]
print(np.allclose(coeficientes @ solucao, termos))   # True
```

O primeiro resultado informa os valores encontrados. O segundo substitui esses valores nas equações e verifica se o produto é próximo de `[8, 13]`. A diferença `coeficientes @ solucao - termos` é o vetor de **resíduos**. Resíduos pequenos são uma forma de verificar a solução, embora em sistemas mal condicionados eles não garantam, por si só, que a solução esteja próxima da exata.

## Método de Newton-Raphson

Agora vamos encontrar a raiz positiva de $f(x)=x^2-2$. Começando por uma estimativa, o método de Newton usa a derivada para calcular o próximo valor:

$$
x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}.
$$

Para $f(x)=x^2-2$, a derivada é $2x$. Neste exemplo, paramos quando o resíduo da equação cai abaixo de uma tolerância ou quando o laço alcança o limite de iterações.

```python
x = 1.0
tolerancia = 1e-10

for _ in range(20):
    residuo = x**2 - 2
    if abs(residuo) < tolerancia:
        break
    x -= residuo / (2 * x)

print(f"{x:.10f}")           # 1.4142135624
print(abs(x**2 - 2) < tolerancia)  # True
```

O valor de `x` sozinho indica a aproximação. O teste com `x**2 - 2` mostra que ela satisfaz o critério definido. Em outros problemas, a convergência depende do ponto inicial e do comportamento da função. Se a derivada for zero, essa atualização não pode ser aplicada.

## Interpolação linear

Imagine que um sensor registrou 22 °C às 10h e 26 °C às 12h, mas faltou a leitura das 11h. Uma estimativa simples é ligar os dois pontos por uma reta e calcular a temperatura na posição correspondente ao horário que falta.

```python
def interpolar(x, x0, y0, x1, y1):
    if x0 >= x1 or not x0 <= x <= x1:
        raise ValueError("Use pontos em ordem e um valor dentro do intervalo.")
    fracao = (x - x0) / (x1 - x0)
    return y0 + fracao * (y1 - y0)


estimativa = interpolar(x=11, x0=10, y0=22, x1=12, y1=26)
print(f"{estimativa:.1f} °C")  # 24.0 °C
assert interpolar(10, 10, 22, 12, 26) == 22
assert interpolar(12, 10, 22, 12, 26) == 26
```

Às 11h, estamos na metade do intervalo. A estimativa soma metade da diferença de 4 °C ao valor inicial. Os testes verificam se a reta passa pelas duas medições conhecidas. Para avaliar a aproximação, escolha um dia com as três leituras, oculte a das 11h e estime o valor a partir das duas restantes. Depois, compare a estimativa com o valor observado às 11h. A reta funciona melhor quando o valor varia de forma aproximadamente uniforme entre as leituras.

## Integração numérica

Para estimar a área sob $f(x)=x^2$ de 0 a 1, o método dos trapézios divide o intervalo em partes menores. Em cada parte, aproxima a curva por uma reta e soma a área dos trapézios resultantes. A área exata, $1/3$, permite conferir o resultado.

### Método dos trapézios

```python
def f(x):
    return x**2


def area_trapezios(numero_de_intervalos):
    h = 1 / numero_de_intervalos
    valores_internos = sum(
        f(indice * h)
        for indice in range(1, numero_de_intervalos)
    )
    return h * (0.5 * (f(0) + f(1)) + valores_internos)


for intervalos in (4, 8, 16):
    area = area_trapezios(intervalos)
    print(intervalos, f"{area:.8f}", f"{abs(area - 1 / 3):.8f}")
```

| Intervalos | Área estimada | Erro absoluto em relação a $1/3$ |
| --- | --- | --- |
| 4 | 0,34375000 | 0,01041667 |
| 8 | 0,33593750 | 0,00260417 |
| 16 | 0,33398438 | 0,00065104 |

Ao dobrar a quantidade de intervalos, a aproximação melhora neste caso. Se a área exata fosse desconhecida, comparar os resultados com passos menores ajudaria a decidir se aumentar a resolução ainda muda algo importante. Para visualizar o efeito, você pode traçar o erro em função do tamanho do passo com Matplotlib.

## Qual método usar em outros problemas?

| Problema | Métodos para explorar |
| --- | --- |
| Resolver um sistema de equações | Solvers diretos, como no exemplo com NumPy, ou métodos iterativos, como Jacobi e Gauss-Seidel. |
| Estimar um valor entre pontos conhecidos | Interpolação linear para ligar os pontos mais próximos com uma reta. |
| Estimar uma integral | Trapézios, Simpson ou Monte Carlo, conforme a função e o problema. |
| Estimar uma derivada | Diferenças finitas para observar a variação entre valores próximos da função. |
| Acompanhar a evolução de um sistema | O método de Euler usa a taxa de variação no ponto atual para avançar um passo. |

Para escolher um método, comece pelo que você conhece do problema e defina como vai conferir o resultado. Nos exemplos deste artigo, verificamos a solução nas equações originais, medimos o resíduo de uma raiz, testamos os pontos conhecidos de uma interpolação e comparamos estimativas de área com uma referência.

{{< anchor "referências" >}}

## Para continuar

- [Exercícios e implementações de computação numérica](https://github.com/MariaCarolinass/computacao-numerica)
- [Documentação do NumPy](https://numpy.org/) e [SciPy](https://scipy.org/)
- [Documentação do Matplotlib](https://matplotlib.org/) e [SymPy](https://www.sympy.org/)
