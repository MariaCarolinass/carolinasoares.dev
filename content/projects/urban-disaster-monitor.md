---
title: "Urban Disaster Monitor"
layout: article-with-tags
description: "Projeto de visão computacional para detectar civis, socorristas e animais em imagens de desastres."
hideMeta: true
showPostNavLinks: false
---

Em uma imagem de inundação, localizar uma pessoa e distinguir um civil de um socorrista são tarefas diferentes. Desenvolvi o Urban Disaster Monitor para investigar como modelos de visão computacional podem identificar essas classes e animais em cenas de desastres.

Comecei a pesquisa no SmartMetropolis Lab e dei continuidade no meu TCC na UFRN. Reuni e anotei imagens reais e sintéticas, comparei detectores e desenvolvi uma interface para inspecionar as previsões. A versão ampliada da base tem 3.240 imagens. Um estudo independente publicado na *Scientific Reports* usou 126 imagens do conjunto de teste para avaliar a detecção de pessoas em cenas de inundação e resgate.

## Código e dados

- [Urban Disaster Monitor no GitHub](https://github.com/MariaCarolinass/urban-disaster-monitor) · Código, notebooks de avaliação e demonstração.
- [Base de imagens no Kaggle](https://www.kaggle.com/datasets/mariacsoares/urban-disaster-object-detection-dataset/data) · Imagens anotadas, também disponíveis no [Roboflow](https://universe.roboflow.com/ufrnprojects-xlut9/urban-disaster-monitor).

## Pesquisa e apresentações

- [TCC no repositório da UFRN](https://repositorio.ufrn.br/handle/123456789/73161) · Metodologia e avaliação dos detectores.
- [Estudo independente na *Scientific Reports*](https://doi.org/10.1038/s41598-026-80420-5) · Uso do conjunto de teste do projeto.
- [Visão computacional com YOLO](/posts/visao-computacional/) · Artigo que apresenta o fluxo de detecção e as métricas.
- [IA no Caos](/slides/ia-no-caos/) · Slides da palestra na Python Brasil 2026.

[Voltar aos projetos](/projects/)
