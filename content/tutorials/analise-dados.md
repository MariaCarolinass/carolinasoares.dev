---
temas: ["python"]
date: 2024-09-30
lastmod: 2026-12-29
showToc: true
tags: ["Python", "Pandas", "dados", "análise de dados", "tutorial"]
title: "Introdução à análise de dados com Python e Pandas"
description: "Analise um CSV de eventos com Pandas, trate registros incompletos e compare a presença por cidade em uma tabela e em um gráfico."
type: "post"
cover:
  image: images/artigos/analise-dados/capa.webp
  alt: "Uma tabela, um funil e um gráfico de barras representam etapas de uma análise de dados."
---

Em quais cidades as pessoas inscritas comparecem mais aos eventos? Neste tutorial, vamos explorar essa pergunta com um CSV fictício de oficinas e encontros. Cada linha representa um evento e informa quantas pessoas se inscreveram e quantas compareceram.

Ao final, teremos um CSV com o resumo por cidade e um gráfico para comparar a proporção de pessoas que compareceram. Antes de calcular, vamos decidir como lidar com uma linha duplicada e com um evento cuja presença não foi registrada.

## Prepare o ambiente e o CSV

Com Python 3 instalado, abra o terminal em uma pasta para o projeto. No Linux ou macOS, crie um ambiente virtual e instale as duas bibliotecas usadas no tutorial.

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install pandas matplotlib
```

No Windows, use `py -m venv .venv` para criar o ambiente. Para instalar as bibliotecas sem ativá-lo, execute `.venv\Scripts\python.exe -m pip install pandas matplotlib`. Use esse mesmo executável no lugar de `python` para rodar o script.

[Baixe o CSV de eventos](/downloads/tutoriais/analise-dados/eventos.csv) e salve como `eventos.csv` na pasta do projeto. Crie ali um arquivo `analise.py`. A partir daqui, acrescente os blocos de Python ao mesmo arquivo, na ordem em que aparecem. Rode `python analise.py` no terminal para acompanhar o resultado à medida que avança.

## Leia e inspecione os dados

```python
import pandas as pd

eventos = pd.read_csv("eventos.csv")

print(f"Registros no CSV: {len(eventos)}")
print(eventos.head().to_string(index=False))
print("Valores ausentes por coluna:")
print(eventos.isna().sum().to_string())
```

`read_csv()` devolve um **DataFrame**, uma tabela com linhas e colunas. `head()` mostra as cinco primeiras linhas, e `isna().sum()` conta os valores ausentes em cada coluna. Você deve encontrar sete registros e um valor ausente em `presentes`. No CSV, o campo está vazio porque a contagem desse evento não foi informada.

Para consultar uma parte da tabela, você pode selecionar colunas como `eventos[["evento", "presentes"]]` ou filtrar linhas com `eventos.loc[eventos["inscritos"] >= 30]`. A primeira expressão escolhe os campos exibidos. A segunda mantém os eventos com pelo menos 30 inscrições.

{{< anchor "limpeza-de-dados" >}}

## Limpe os registros antes de agrupar

```python
eventos["cidade"] = eventos["cidade"].str.strip()
eventos_unicos = eventos.drop_duplicates()

sem_presenca = eventos_unicos["presentes"].isna().sum()
print(f"Linhas duplicadas removidas: {len(eventos) - len(eventos_unicos)}")
print(f"Eventos sem registro de presença: {sem_presenca}")

eventos_validos = eventos_unicos.dropna(subset=["presentes"]).astype(
    {"presentes": "int64"}
)
print(f"Eventos incluídos na análise: {len(eventos_validos)}")
```

`str.strip()` tira os espaços extras dos nomes das cidades para que `Natal` e ` Natal ` caiam no mesmo grupo. `drop_duplicates()` mantém uma cópia de cada linha idêntica. Neste CSV, você deve encontrar uma linha duplicada.

Para calcular presença, precisamos dos dois números do evento. Um campo vazio indica uma contagem desconhecida, então deixamos esse evento fora do cálculo e registramos a exclusão. A lista de eventos continua em `eventos_unicos`, caso você queira conferir qual ficou de fora. Depois da limpeza, temos cinco eventos com dados completos, e `astype()` volta a representar a quantidade de presentes como um número inteiro.

## Agrupe por cidade e calcule a presença

```python
resumo = eventos_validos.groupby("cidade", as_index=False).agg(
    eventos=("evento", "size"),
    inscritos=("inscritos", "sum"),
    presentes=("presentes", "sum"),
)
resumo["taxa_presenca_pct"] = (
    resumo["presentes"] / resumo["inscritos"] * 100
).round(1)
resumo = resumo.sort_values("taxa_presenca_pct", ascending=False)

print(resumo.to_string(index=False))
```

O `groupby("cidade")` reúne os eventos de cada cidade. A agregação conta os eventos e soma as inscrições e os comparecimentos. Dividimos o total de presentes pelo total de inscritos para que um evento com 40 inscrições tenha o dobro do peso de um evento com 20.

| Cidade | Eventos | Inscritos | Presentes | Taxa de presença |
| --- | ---: | ---: | ---: | ---: |
| Natal | 3 | 90 | 70 | 77,8% |
| Mossoró | 2 | 60 | 41 | 68,3% |

Caicó tem um evento no arquivo, mas ficou fora do resumo porque o único registro da cidade está sem a contagem de presentes. Cada taxa descreve os eventos com dados completos do exemplo.

{{< anchor "salvando-resultados" >}}

## Gere o gráfico e exporte o resumo

```python
import matplotlib.pyplot as plt

figura, eixo = plt.subplots(figsize=(6, 4))
eixo.bar(resumo["cidade"], resumo["taxa_presenca_pct"], color="#305f86")
eixo.set_title("Taxa de presença por cidade")
eixo.set_ylabel("Presença (%)")
eixo.set_ylim(0, 100)
figura.tight_layout()
figura.savefig("presenca-por-cidade.png", dpi=150)
plt.close(figura)

resumo.to_csv("resumo-por-cidade.csv", index=False)
```

Execute `python analise.py` e abra `presenca-por-cidade.png` e `resumo-por-cidade.csv` na pasta do projeto. O eixo do gráfico vai de 0 a 100 porque estamos comparando porcentagens. No CSV, `index=False` grava só as colunas do resumo. Confirme que aparecem duas cidades nos dois arquivos e que Natal tem a maior taxa.

## Exercícios

1. Preencha a presença do evento de Caicó com zero e rode de novo. Confira por que agora Caicó aparece no resumo e compare com o tratamento do campo vazio.
2. Ordene o resumo pelo número de inscritos. Depois, adicione um evento fictício para testar um caso em que a cidade com mais inscrições tenha uma taxa menor.
3. Adicione à tabela a coluna `faltas`, calculada como `inscritos - presentes`. Confira se as faltas de Natal e Mossoró coincidem com os totais da tabela.

{{< anchor "referências" >}}

## Para continuar

- [Repositório do material de análise de dados](https://github.com/MariaCarolinass/analise-de-dados)
- [Guia de leitura e escrita de tabelas com Pandas](https://pandas.pydata.org/docs/getting_started/intro_tutorials/02_read_write.html)
- [Guia de agrupamento e estatísticas com Pandas](https://pandas.pydata.org/docs/getting_started/intro_tutorials/06_calculate_statistics.html)
- [Guia de gráficos de barras do Matplotlib](https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.bar.html)
