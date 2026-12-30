---
temas: ["cpp-e-computacao-grafica"]
date: 2025-10-05
lastmod: 2026-12-29
showToc: true
tags: ["C++", "voxels", "computação gráfica", "3D", "tutorial"]
title: "Criando um escultor 3D em C++: introdução à computação gráfica"
description: "Compile um exemplo em C++, monte um portal de voxels e abra a escultura exportada como uma malha no formato OFF."
type: "post"
---

{{< anchor "criando-um-escultor-3d-em-c-introdução-à-computação-gráfica" >}}

Imagine montar um portal com blocos. Você começa com uma parede, tira os blocos do meio para abrir a passagem e muda a cor de um bloco no topo. Vamos fazer essas operações em C++ com a classe `Sculptor` do meu [projeto Escultor 3D](https://github.com/MariaCarolinass/escultor3D). No final, você terá um arquivo `portal.off` que pode abrir em um visualizador 3D.

## O que são voxels?

Uma imagem digital usa pixels organizados em linhas e colunas. Neste projeto, os voxels ocupam posições em três dimensões e são desenhados como cubos. Cada posição tem coordenadas `(x, y, z)`, uma cor RGBA e um campo `show` que indica se o bloco faz parte da escultura. O construtor reserva a grade e começa com todos os voxels desativados.

Vamos usar uma grade de `7 × 7 × 4`. As coordenadas válidas vão de 0 a 6 em `x` e `y` e de 0 a 3 em `z`. No exemplo, `y` representa a altura e `z`, a profundidade do portal. Respeite esses limites ao experimentar outras formas, porque as operações básicas da classe acessam a matriz diretamente.

## Monte e compile o exemplo

Você precisa de Git e de um compilador C++17. Os comandos abaixo usam `g++` no Linux. No macOS, com as ferramentas de linha de comando da Apple instaladas, você pode usar `clang++` no lugar de `g++`.

```bash
git clone https://github.com/MariaCarolinass/escultor3D.git
cd escultor3D
```

Na raiz do repositório, crie um arquivo `portal.cpp` com o conteúdo abaixo. Ele chama a classe `Sculptor` diretamente.

```cpp
#include "sculptor.h"

int main() {
    Sculptor portal(7, 7, 4);

    portal.setColor(0.16f, 0.55f, 0.62f, 1.0f);
    portal.putBox(1, 5, 1, 5, 1, 2);
    portal.cutBox(2, 4, 1, 3, 1, 2);

    portal.setColor(0.96f, 0.55f, 0.20f, 1.0f);
    portal.putVoxel(3, 5, 2);

    portal.writeOFF("portal.off");
}
```

Cada chamada a `putBox` ou `cutBox` recebe os pares de limites em `x`, `y` e `z`, com os dois extremos incluídos. `putBox` ativa uma parede de cinco blocos de largura, cinco de altura e dois de profundidade. `cutBox` desativa uma passagem de três por três blocos que atravessa toda a profundidade. Depois, `setColor` muda a cor usada nas próximas inclusões, e `putVoxel` recolore um bloco que já faz parte da parede.

Compile só o exemplo e a implementação da classe. A opção `-Iheader` diz onde encontrar `sculptor.h`.

```bash
g++ -std=c++17 -Iheader portal.cpp source/sculptor.cpp -o portal
./portal
```

Ao executar o programa, você deve ver `Arquivo salvo com sucesso em portal.off`. O arquivo é gravado no diretório atual. Se o compilador avisar que não encontra `sculptor.h`, confira se o comando está sendo executado na raiz do repositório, onde ficam `header/` e `source/`.

## Como a classe guarda e libera a grade

Abra `header/sculptor.h` e procure a estrutura `Voxel`. Os campos `r`, `g` e `b` guardam as componentes de cor, `a` guarda a opacidade e `show` diz se o bloco está ativo. Com `setColor()`, você configura os valores que `putVoxel()` vai copiar para o próximo bloco. `cutVoxel()` só muda `show`. A posição continua reservada na grade e pode ser ativada de novo.

Em `source/sculptor.cpp`, o construtor aloca a matriz em três níveis. Primeiro, cria um vetor de ponteiros para os planos em `x`. Para cada plano, aloca as linhas em `y`. Para cada linha, reserva um vetor com os voxels em `z`. É por isso que o acesso final tem três índices, como `v[3][5][2]`, a posição do bloco laranja.

Temos `7 * 7 * 4 = 196` posições reservadas no portal, mesmo quando só 32 são exportadas. `putBox()` percorre três intervalos com três laços e ativa cada posição visitada. `cutBox()` percorre a mesma estrutura e desativa as posições da abertura. A grade fica com as mesmas dimensões durante todo o processo.

O destrutor libera a memória na ordem inversa à da alocação. Primeiro libera os vetores de voxels em `z`, depois os vetores de linhas e, por último, o vetor de planos. Como `portal` foi declarado dentro de `main()`, o destrutor é chamado ao sair dessa função. Confira os três níveis no trecho abaixo, extraído da implementação.

```cpp
Sculptor::~Sculptor()
{
    for (int i = 0; i < nx; i++) {
        for (int j = 0; j < ny; j++) {
            delete[] v[i][j];
        }
        delete[] v[i];
    }
    delete[] v;
}
```

Esse modelo usa ponteiros para estudar alocação e destruição. Em uma implementação própria, um `std::vector<Voxel>` pode guardar a grade de forma contígua e administrar a memória. Nesse caso, a posição `(x, y, z)` corresponde ao índice `(x * ny + y) * nz + z`.

{{< anchor "estrutura-do-arquivo-off" >}}

## Leia a malha exportada

O formato OFF descreve uma malha por vértices e faces. A primeira linha identifica o formato. Na segunda, o exportador deste projeto escreve a quantidade de vértices, faces e o valor `0` no campo de arestas, porque ele não enumera as arestas separadamente.

```text
OFF
256 192 0
```

A parede começou com 50 voxels e perdeu 18 quando abrimos a passagem. Para cada um dos 32 voxels ativos, a implementação grava oito vértices e seis faces quadradas. Primeiro vêm as coordenadas dos vértices. Depois, cada face indica os índices dos seus quatro vértices e sua cor. Faces entre voxels vizinhos também são gravadas, o que explica por que o cabeçalho tem mais faces do que se vê pelo lado de fora.

## Visualização dos modelos

Abra `portal.off` em um visualizador que leia OFF, como o [MeshLab](https://www.meshlab.net/). Em **File → Import Mesh**, escolha o arquivo gerado e gire a malha para conferir se a abertura atravessa a parede. O resultado deve ter dois pilares e uma faixa superior, com o bloco laranja no centro da frente.

![Malha do portal de voxels, com dois pilares azuis, uma abertura central e um bloco laranja na parte superior](/images/artigos/escutor3d/portal-de-voxels.webp)

## Como a esfera é formada

Uma caixa é definida por intervalos em cada eixo. Para desenhar uma esfera, `putSphere()` percorre a grade e calcula a distância de cada posição ao centro. Se a distância é menor ou igual ao raio, o voxel entra na forma. Podemos escrever o mesmo teste comparando as distâncias ao quadrado.

```text
(x - xc)² + (y - yc)² + (z - zc)² ≤ raio²
```

Para ver o efeito, crie `esfera.cpp` na raiz do mesmo projeto com o exemplo abaixo. Numa esfera de raio 1, entram o centro e os seis vizinhos que diferem dele em apenas uma coordenada. Uma posição a um passo no eixo `x` e outro no eixo `y` já está a uma distância maior que 1.

```cpp
#include "sculptor.h"

int main() {
    Sculptor esfera(5, 5, 5);
    esfera.setColor(0.55f, 0.25f, 0.75f, 1.0f);
    esfera.putSphere(2, 2, 2, 1);
    esfera.writeOFF("esfera.off");
}
```

Compile com `g++ -std=c++17 -Iheader esfera.cpp source/sculptor.cpp -o esfera` e execute `./esfera`. O cabeçalho do arquivo deve indicar `56 42 0`. Se você abrir a malha, verá uma forma em cruz nos três eixos. Ao aumentar o raio, a superfície ganha mais degraus e começa a se aproximar do contorno de uma esfera.

## Experimente outras formas

1. Aumente a abertura em um bloco na altura e confira a nova contagem de vértices e faces.
2. Use `cutVoxel(x, y, z)` em um bloco da faixa superior. Compare a malha com a versão anterior e confira quantas faces deixaram de ser gravadas.
3. Aumente o raio da esfera para 2 e confira quantos voxels foram incluídos. A grade de `5 × 5 × 5` ainda comporta a forma centrada em `(2, 2, 2)`. Para raios maiores, ajuste a grade e o centro.

{{< anchor "referências" >}}

## Para continuar

- [Repositório do Escultor 3D](https://github.com/MariaCarolinass/escultor3D)
- [Enunciado do projeto de escultura 3D](https://agostinhobritojr.github.io/curso/progav-dca3303/escultor.html)
- [Especificação do formato OFF no Geomview](https://geomview.sourceforge.io/docs/html/OFF.html)
- [Tutorial sobre ponteiros em C](/posts/ponteiros/)
