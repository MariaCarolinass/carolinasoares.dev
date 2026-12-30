---
temas: ["ia-e-visao-computacional"]

date: 2025-05-12
lastmod: 2026-12-29
showToc: true
tags: ["Python", "YOLO", "visão computacional", "machine learning", "OpenCV"]
title: "Visão computacional com YOLO: detecção de objetos em tempo real"
description: "Do Urban Disaster Monitor às métricas: veja como um detector YOLO localiza pessoas e animais em imagens de desastres."
type: "post"
---

{{< anchor "visão-computacional-com-yolo-detecção-de-objetos-em-tempo-real" >}}

Numa imagem de uma inundação, dizer que há pessoas na cena só responde a uma parte da pergunta. Onde elas estão? O detector consegue distinguir um civil de um socorrista? Foi com questões como essas que desenvolvi o [Urban Disaster Monitor](https://github.com/MariaCarolinass/urban-disaster-monitor), um projeto de visão computacional para detectar civis, socorristas e animais em imagens de desastres.

![Monitoramento urbano com visão computacional no Urban Disaster Monitor](/images/artigos/visao-computacional/urban-disaster-monitor.webp "Fonte: https://raw.githubusercontent.com/MariaCarolinass/urban-disaster-monitor/eed582379dcf603b4175812bd04c64bc4567bf35/static/images/capa1.webp")

A imagem do projeto ajuda a percorrer o problema inteiro: da leitura dos pixels à avaliação das detecções. Vou usar esse cenário para explicar o que o YOLO retorna, como preparar os exemplos de treinamento e o que medir antes de chamar um sistema de tempo real.

## O que é detecção de objetos?

Uma imagem digital é uma matriz de pixels. Em uma imagem colorida, cada posição armazena valores dos canais de cor. O modelo recebe essa representação numérica e tenta encontrar padrões que ajudem a identificar os objetos da cena.

| Tarefa | O que ela responde na cena de inundação |
| --- | --- |
| Classificação de imagem | Há pessoas na imagem? |
| Detecção de objetos | Onde está cada pessoa e a qual classe ela pertence? |
| Segmentação | Quais pixels fazem parte de cada objeto ou região? |

### Como funciona a detecção?

Uma detecção costuma trazer uma **classe**, uma **caixa delimitadora** e um **escore de confiança**. A caixa pode ser representada pelas coordenadas de dois cantos opostos. Neste exemplo ilustrativo, a caixa delimita a região em que o modelo prevê um socorrista:

```text
Classe prevista: socorrista
Caixa em pixels (x_min, y_min, x_max, y_max): (120, 80, 208, 260)
Confiança: 0,82
```

Esse escore ajuda a filtrar previsões, mas, sozinho, não informa a taxa de acerto do detector. Se a água encobre parte da pessoa ou se o equipamento de resgate é pouco visível, a classe pode estar errada mesmo com uma caixa bem posicionada.

## O que é YOLO?

YOLO (*You Only Look Once*) é uma família de detectores que produz previsões para uma imagem em uma passagem pela rede. A combinação de localização e classificação nessa inferência ajuda a explicar por que a abordagem é usada em aplicações com câmeras, drones e vídeo. Versões como YOLOv3, YOLOv5, YOLOv7 e YOLOv8 fazem parte dessa evolução. Para escolher uma versão ou variante, vale comparar resultados na tarefa e no equipamento que você pretende usar.

### Pipeline de visão computacional

No Urban Disaster Monitor, a imagem entra no fluxo como um arquivo ou quadro de vídeo. Depois da leitura, ela passa pelo pré-processamento esperado pelo modelo. A inferência produz as caixas, classes e escores que podem ser exibidos na interface.

```mermaid
flowchart LR
    Imagem[Imagem ou quadro] --> Preparo[Pré-processamento]
    Preparo --> Modelo[Detector YOLO]
    Modelo --> Deteccoes[Caixas, classes e escores]
    Deteccoes --> Interface[Visualização]
```

### OpenCV e Python

O OpenCV ajuda a ler imagens, capturar vídeo e preparar os quadros. Neste exemplo, o código só abre a imagem. O detector entra na etapa seguinte.

```python
import cv2

imagem = cv2.imread("inundacao.jpg")
if imagem is None:
    raise FileNotFoundError("Não foi possível abrir inundacao.jpg")

print(imagem.shape)
```

Coloque uma imagem de teste chamada `inundacao.jpg` no mesmo diretório do script. A saída informa altura, largura e quantidade de canais. Para a inferência, redimensionamento, normalização e conversão de cores dependem do modelo escolhido e da biblioteca que executa a previsão.

## Dataset e treinamento

Para ensinar o detector a distinguir civis de socorristas, são necessárias imagens anotadas nas duas classes. Em detecção supervisionada, cada objeto de interesse recebe uma caixa e um rótulo. A classificação é mais difícil quando a roupa, o equipamento ou parte do corpo está encoberta. Nesses casos, critérios de anotação consistentes são tão importantes quanto a quantidade de imagens.

Antes de treinar, separe imagens para treino, validação e teste. Em vídeo, evite distribuir quadros da mesma sequência entre essas partes. Cenas quase idênticas na avaliação dão uma ideia otimista demais de como o detector se sai em uma inundação diferente.

Um conjunto de teste público também pode ser reutilizado por outros pesquisadores. Em um [estudo publicado na *Scientific Reports*](https://doi.org/10.1038/s41598-026-80420-5) em 2026, Song, Lee e Kwon avaliaram a detecção de pessoas em 126 imagens de inundação e resgate do conjunto de teste do Urban Disaster Monitor.

## Métricas importantes

| Métrica | Como interpretar na cena de inundação |
| --- | --- |
| Precisão | Entre as detecções feitas, quantas correspondem a objetos da classe esperada? |
| Recall | Entre os objetos anotados, quantos o detector encontrou? |
| mAP | Como o detector combina precisão e recall considerando as classes e os critérios de sobreposição escolhidos? |
| Latência e FPS | Quanto tempo leva para obter uma detecção e quantos quadros o sistema processa por segundo? |

Em uma revisão de resultados, procure os erros por classe. Confundir um civil com um socorrista é diferente de deixar a pessoa passar sem detecção. Ajustar o limiar de confiança muda essa relação: limiares mais baixos podem recuperar detecções, mas também trazer mais alarmes falsos.

### Tempo real e desempenho

Meça a latência do fluxo inteiro no dispositivo de destino, da leitura do quadro até a exibição do resultado. CPU, GPU, resolução da entrada e tamanho do modelo afetarão essa medida. Um detector rápido no laboratório pode se comportar de outro jeito em vídeo com reflexos, pouca luz ou pessoas parcialmente encobertas.

Se quiser acompanhar como levei essas perguntas à prática, no [relato da Python Brasil 2026](/posts/como-foi-palestrar-na-python-brasil-2026/) mostro o caminho da pesquisa até a apresentação e reúno os links para código, dados e slides.

{{< anchor "referências" >}}

## Para continuar

- [Urban Disaster Monitor no GitHub](https://github.com/MariaCarolinass/urban-disaster-monitor)
- [Documentação do OpenCV](https://docs.opencv.org/4.x/)
- [Detecção de objetos com Ultralytics YOLO](https://docs.ultralytics.com/tasks/detect/)
- [Página do projeto original YOLO](https://pjreddie.com/darknet/yolo/)
- [Documentação do PyTorch](https://pytorch.org/)
- [Documentação do TensorFlow](https://www.tensorflow.org/)
