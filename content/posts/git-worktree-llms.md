---
temas: ["engenharia-de-software", "ia-e-visao-computacional"]
date: 2026-12-29
draft: false
description: "Use Git Worktree para dar a cada agente de IA uma branch e um diretório próprios, revisar as mudanças e testar a integração."
showToc: true
tags: ["git", "git worktree", "agentes de IA", "llms", "desenvolvimento de software"]
title: "Git Worktree + LLMs: desenvolvimento paralelo com agentes de IA"
type: "post"
cover:
  image: images/artigos/git-worktree-llms/capa.webp
  alt: "Dois caminhos saem do mesmo repositório, passam por espaços de trabalho separados e se encontram em um ponto de revisão."
---

Se eu quiser usar um agente de IA para corrigir um bug e outro para desenvolver uma funcionalidade, como deixo os dois trabalhar no mesmo repositório sem disputar os arquivos da mesma pasta?

O `git worktree` resolve a parte do Git. Posso manter mais de uma branch aberta ao mesmo tempo, cada uma em seu próprio diretório, e iniciar uma sessão de agente em cada pasta. Depois, reviso o que cada sessão fez e testo as mudanças juntas.

## O que o Git Worktree separa

Cada worktree tem seus próprios arquivos, `HEAD` e área de preparação (*staging area*). Se um agente editar um arquivo ou executar `git add` na worktree dele, essas alterações ficam naquela pasta. As worktrees compartilham o repositório Git, incluindo os objetos que guardam o histórico e as referências das branches. Quando um agente faz um commit, consigo inspecioná-lo de outra worktree pelo nome da branch.

Uma mesma branch normalmente só pode ficar aberta em uma worktree por vez. Para trabalhar em paralelo a partir do mesmo commit, crie uma branch por tarefa. Cada nova worktree começa com os arquivos do commit escolhido. Edições locais que ainda estão em andamento na pasta principal ficam lá.

## Crie uma branch e um diretório por tarefa

Vou retomar o sistema de [reservas de salas do post sobre Engenharia de Software](/posts/engenharia-software/). A primeira tarefa é corrigir um bug que bloqueia uma reserva das 10h às 11h quando outra termina às 10h. A segunda é acrescentar a exportação em CSV das reservas confirmadas. A exportação pode usar a consulta de reservas que já existe, então as duas tarefas podem começar em paralelo.

Com o terminal aberto na pasta principal do repositório, confira onde você está. O exemplo usa um remoto chamado `origin` e uma branch principal chamada `main`. Ajuste os nomes ao seu projeto.

```bash
git status --short --branch
git fetch origin
git worktree add -b fix/horarios-adjacentes ../reservas-fix-horarios origin/main
git worktree add -b feat/exportacao-csv ../reservas-feat-exportacao origin/main
git worktree list
```

O `-b` cria a branch, o caminho indica onde montar a worktree e `origin/main` é o ponto de partida. Os caminhos com `../` deixam as duas pastas ao lado da principal. A saída de `git worktree list` mostra o caminho, o commit e a branch de cada uma.

## Dê um escopo a cada agente

Abra uma sessão de agente em cada diretório. Se você usa um agente pelo terminal, entre na pasta antes de iniciá-lo. Em um editor, abra cada pasta em sua própria janela. Antes de pedir alterações, confira o diretório e a branch na sessão. Use `git status --short --branch` ou o indicador do editor.

Na pasta `reservas-fix-horarios`, eu pediria a correção e os testes de regressão.

```text
Corrija a validação de sobreposição de horários. Para a mesma sala,
uma reserva confirmada das 9h às 10h deve permitir outra começando às 10h.
Uma reserva começando às 9h30 deve continuar sendo recusada.
Acrescente testes de regressão para os dois casos e rode a suíte
relevante. Concentre a mudança na validação e nos testes.
```

Na pasta `reservas-feat-exportacao`, o segundo agente cuida do formato do CSV e dos filtros.

```text
Adicione uma exportação em CSV a partir da consulta existente de reservas
confirmadas. Inclua as colunas sala, início e fim. Teste o cabeçalho,
a exclusão de reservas canceladas e o tratamento de nomes com vírgula.
Mantenha a regra de disponibilidade de horários fora desta alteração.
```

Eu acrescentaria a mesma instrução de entrega às duas sessões.

> Trabalhe na branch aberta e registre as mudanças em um commit local. Informe os arquivos alterados, os testes que rodou e as pendências. Deixe a publicação e a integração para depois da revisão.

O mesmo fluxo serve para uma tarefa de documentação ou de testes, com um resultado esperado que eu consiga conferir no diff.

### Separe também o que roda fora da pasta

Se as duas sessões precisarem subir a aplicação, use portas diferentes e bancos de teste separados. Em um projeto com Docker Compose, confira os nomes dos projetos, as portas publicadas e os volumes que cada sessão usa. Dois testes que escrevem no mesmo banco podem interferir entre si mesmo com o código em diretórios diferentes.

O isolamento do Git termina nos arquivos e no estado de trabalho de cada pasta. O acesso do agente ao restante da máquina, às credenciais e à rede depende das permissões da ferramenta e do ambiente onde ela roda. Configure essas permissões conforme o que a tarefa precisa.

## Revise as branches e teste a combinação

Quando as duas sessões terminarem, volte à pasta principal e confira o que está nas branches e o que ainda ficou pendente em cada worktree.

```bash
git -C ../reservas-fix-horarios status --short --branch
git -C ../reservas-feat-exportacao status --short --branch

git log --oneline origin/main..fix/horarios-adjacentes
git diff origin/main...fix/horarios-adjacentes

git log --oneline origin/main..feat/exportacao-csv
git diff origin/main...feat/exportacao-csv
```

Com três pontos, `git diff` compara o ancestral comum com a ponta da branch da tarefa. Ele mostra as mudanças já registradas nos commits. Se o status indicar edições pendentes, abra a worktree correspondente e confira `git diff` para as mudanças fora da área de preparação e `git diff --cached` para as mudanças já preparadas. Confira também os arquivos novos que o status listar.

Na correção, eu verificaria se os testes distinguem horários adjacentes de horários sobrepostos. Na exportação, conferiria se o CSV pode ser lido por um leitor de CSV e contém apenas reservas confirmadas. Se os agentes tocarem no mesmo módulo ou mudarem um contrato compartilhado, decida qual tarefa precisa entrar primeiro. Se uma precisar do resultado da outra para começar, vale fazer essa parte em sequência.

Para testar a combinação localmente, crie uma terceira worktree para integração. Execute um merge de cada vez e confira se ele terminou antes de seguir.

```bash
git fetch origin
git worktree add -b integracao/reservas ../reservas-integracao origin/main
git -C ../reservas-integracao merge --no-edit fix/horarios-adjacentes
git -C ../reservas-integracao merge --no-edit feat/exportacao-csv
```

Se surgir um conflito, resolva-o nessa pasta e conclua o merge antes de executar o próximo. Rode a suíte do projeto a partir da worktree de integração. Um cenário útil é criar a reserva das 9h às 10h, confirmar outra começando às 10h e conferir se as duas aparecem no CSV. Vale checar isso mesmo quando o Git junta os arquivos sem conflito. Depois, siga o fluxo de revisão e integração do projeto.

## Remova as worktrees que já cumpriram o papel

Quando terminar, encerre os processos de cada pasta, preserve o que quiser aproveitar e confirme que as worktrees estão limpas. Da pasta principal, remova as que você já pode dispensar.

```bash
git worktree remove ../reservas-fix-horarios
git worktree remove ../reservas-feat-exportacao
git worktree remove ../reservas-integracao
git worktree list
```

O Git preserva as branches e os commits quando remove essas pastas. Se ele recusar a remoção por mudanças locais, confira o status antes de decidir o destino dos arquivos.

Eu começaria com duas tarefas que tenham critérios de aceitação próprios e possam ser revisadas separadamente. No exemplo das reservas, corrigir horários e exportar um CSV são duas entregas pequenas, e existe um cenário simples para verificar as duas juntas.

## Para continuar

- [Documentação do Git Worktree](https://git-scm.com/docs/git-worktree)
- [Como comparar branches com git diff](https://git-scm.com/docs/git-diff)
- [Como critérios de aceitação viram testes](/posts/engenharia-software/#da-regra-ao-teste-de-aceitação)
- [Documentação técnica, IA e padronização de APIs](/posts/documentacao-tecnica/)
