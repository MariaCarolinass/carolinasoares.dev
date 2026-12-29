---
temas: ["software-livre"]
date: 2024-06-22T00:53:24-03:00
lastmod: 2026-12-29
showToc: true
tags: ["software livre", "colaboração", "contribuição", "open source"]
title: "Como colaborar com software livre"
type: "post"
description: "Acompanhe uma primeira contribuição em software livre, da identificação de um problema à revisão da proposta."
cover:
  image: images/artigos/colaborar-software-livre/capa.webp
  alt: "Uma pessoa aponta uma linha em um documento enquanto outra anota uma correção a lápis."
---

Você abre o README de um projeto, segue as instruções e percebe que falta um passo. Sua primeira contribuição pode ser avisar o que faltou, testar a correção e escrever o passo de um jeito que outra pessoa consiga seguir.

## Escolha uma primeira contribuição

Comece por um projeto que você usa ou entende o suficiente para testar. No [Dados Livres](/posts/dadoslivres/), por exemplo, contribuições podem envolver a plataforma de catálogo ou os materiais que ensinam a usá-la.

| Se você encontrou… | Uma contribuição possível |
| --- | --- |
| Uma instrução confusa | Testar o roteiro e sugerir uma explicação ou exemplo. |
| Um comportamento inesperado | Relatar o que aconteceu, os passos para repetir o problema e o resultado esperado. |
| Um recurso que precisa de teste | Usar uma versão de teste e descrever o cenário que conseguiu validar. |
| Uma melhoria de código pequena | Conversar sobre a proposta, implementar a mudança e mostrar como verificou o resultado. |

GitHub, GitLab e Codeberg são plataformas onde você pode encontrar projetos. Confira o README, o guia de contribuição e as discussões recentes do repositório escolhido. Etiquetas como `good first issue` ajudam a localizar tarefas menores, mas vale verificar se já existe alguém trabalhando nelas.

## Descreva o que a outra pessoa precisa saber

Voltando ao passo que faltou no README, procure primeiro se já existe uma discussão sobre o assunto. Se abrir uma *issue*, diga qual instrução seguiu, em que ponto ficou sem saber o que fazer e qual informação teria ajudado.

Para uma correção simples, o guia do projeto pode aceitar que você envie a proposta direto para revisão. Se a mudança altera o funcionamento ou a direção do projeto, converse antes para entender se ela faz sentido para quem mantém o software.

## Fluxo básico de contribuição

Em um fluxo comum no GitHub ou no GitLab, você cria um *fork* se precisar de uma cópia editável do repositório, abre uma *branch* para trabalhar na correção e registra a mudança em um *commit*. Depois, envia um *pull request* ou *merge request* com a proposta de incorporar a alteração.

```mermaid
flowchart LR
    Problema[Identificar a lacuna] --> Alteracao[Testar e ajustar o README]
    Alteracao --> Proposta[Enviar a proposta]
    Proposta --> Revisao[Revisar com a equipe]
    Revisao --> Integracao[Integrar a mudança]
```

Na descrição da proposta, explique por que a alteração ajuda e o que você testou. No exemplo do README, refaça as etapas como alguém que está começando. Se o projeto mantém instruções para sistemas diferentes e você só conferiu um deles, mencione qual usou. Isso deixa a revisão mais fácil.

## A revisão faz parte da contribuição

Quem mantém o projeto pode pedir ajustes, sugerir outra solução ou decidir que a mudança não cabe naquele momento. O resultado útil pode ser um README corrigido, um relato que ajude outra pessoa a corrigir um problema ou um teste que confirme o comportamento esperado. Tradução, documentação, acolhimento no fórum e revisão também sustentam o trabalho coletivo.

## Para continuar

- [Como contribuir com o Dados Livres](https://dadoslivres.org/how_to_contribute)
- [Como o modelo colaborativo do software livre transformou a tecnologia](/posts/modelo-software-livre/)
