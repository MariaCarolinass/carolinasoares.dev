---
temas: ["engenharia-de-software"]
date: 2026-05-11T00:27:18-03:00
description: "Acompanhe um sistema de reservas de salas da descoberta do problema aos requisitos, à modelagem e aos testes."
lastmod: 2026-12-29
showToc: true
tags: ["engenharia de software", "desenvolvimento de software", "requisitos de software", "metodologias ágeis", "qualidade de software"]
title: "Conceitos da Engenharia de Software"
type: "post"
cover:
  image: images/artigos/engenharia-software/capa.webp
  alt: "Ilustração de dois pedidos de reserva para o mesmo horário, com uma única confirmação no calendário."
---

Imagine que um instituto quer trocar a planilha de reservas de salas por um sistema. Qualquer pessoa pode reservar? O que acontece quando duas turmas pedem a mesma sala no mesmo horário? Quem pode cancelar uma reserva? As respostas influenciam a interface, o código, os testes e a forma como a equipe vai entregar o sistema.

Vou usar esse exemplo para acompanhar o trabalho de engenharia de software, desde a primeira conversa com usuários até a manutenção da aplicação.

## Entender o problema antes de desenvolver

Antes de desenhar telas, converse com quem reserva salas e com quem resolve conflitos. Uma entrevista pode revelar que a planilha é suficiente para consultar horários, mas falha quando dois pedidos chegam juntos. Observar uma reserva real e revisar as regras do instituto ajuda a separar problemas do processo e problemas da ferramenta.

Essa é uma oportunidade para esboçar o fluxo de reserva e mostrá-lo a docentes e à secretaria. Prototipar e testar cedo, como em abordagens de *Design Thinking*, ajuda a descobrir se o sistema resolve o problema que essas pessoas realmente enfrentam.

## Regras de negócio e requisitos

Uma regra de negócio descreve uma condição do domínio. No exemplo, uma sala não pode ter duas reservas confirmadas com horários sobrepostos. A partir dela, a equipe decide o que o sistema precisa fazer e como vai verificar o comportamento.

| Tipo | Exemplo no sistema de reservas |
| --- | --- |
| Regra de negócio | Duas reservas confirmadas para a mesma sala não podem se sobrepor. |
| Requisito funcional | Ao receber um pedido conflitante, o sistema deve recusá-lo e manter a reserva existente. |
| Requisito não funcional | Em uma carga de teste combinada, pelo menos 95% das consultas de disponibilidade devem responder em até dois segundos. |

O limite de desempenho é ilustrativo. A equipe precisa definir o ambiente, o volume de dados e a carga que serão usados para medi-lo. Com isso, “a consulta deve ser rápida” vira um requisito que pode ser verificado.

### Histórias de usuário

> Como docente, quero consultar horários livres antes de reservar uma sala para evitar conflitos com outras turmas.

A história descreve quem precisa da funcionalidade e para quê. Use os **critérios de aceitação** para verificar como o sistema responde em cada situação.

- Se a sala estiver disponível no intervalo informado, a solicitação pode ser confirmada.
- Se houver uma reserva que se sobreponha, o sistema recusa a solicitação e informa o conflito.
- Se dois pedidos conflitantes chegarem ao mesmo tempo, o sistema confirma no máximo um.

### Da regra ao teste de aceitação

Na conversa com a secretaria, surge uma dúvida. Se uma turma sai às 10h, outra pode entrar às 10h? Neste exemplo, a secretaria confirma que sim. A equipe registra que o horário final é o primeiro instante em que a sala volta a ficar disponível. Assim, duas reservas se sobrepõem quando cada uma começa antes do fim da outra.

Os casos abaixo partem de uma reserva confirmada das 9h às 10h.

| Novo pedido para a mesma sala | Resultado esperado |
| --- | --- |
| Das 8h30 às 9h | Confirmado. Termina quando a primeira reserva começa. |
| Das 9h30 às 10h30 | Recusado. Há 30 minutos de sobreposição. |
| Das 10h às 11h | Confirmado. Começa quando a primeira reserva termina. |

Esses casos testam a comparação de horários. Para verificar a concorrência, faça um teste de integração com dois pedidos para o mesmo intervalo inicialmente livre. Dispare os pedidos em paralelo e confira o estado final das reservas. Deve haver uma única confirmação, e o sistema deve informar o conflito no outro pedido. Essa verificação cobre a situação em que os dois pedidos consultam a disponibilidade antes de tentar gravar.

## UML e documentação

Um diagrama de classes pode registrar os conceitos que a equipe usa ao falar sobre o domínio. Neste exemplo, uma reserva vincula um usuário a uma sala e guarda o intervalo solicitado.

```mermaid
classDiagram
    class Sala {
        nome
        capacidade
    }
    class Reserva {
        inicio
        fim
        status
    }
    class Usuario {
        nome
    }

    Sala "1" --> "0..*" Reserva : recebe
    Usuario "1" --> "0..*" Reserva : solicita
```

Escolha o diagrama de acordo com a pergunta. Um caso de uso pode mostrar o que docentes e secretaria fazem. Um diagrama de sequência ajuda a discutir a ordem das verificações quando chega um pedido. A regra de sobreposição ainda precisa estar descrita e coberta por testes. Veja outro exemplo no post sobre [documentação de regras de negócio](/posts/documentacao-tecnica/).

## Processo de software

Em uma entrega incremental, a equipe pode começar com consulta e confirmação de reservas para um grupo pequeno. Depois de observar o uso, pode incluir cancelamento ou notificações. Práticas ágeis ajudam a repetir esse ciclo de entrega, avaliação e ajuste. Em um processo mais sequencial, como o modelo cascata, as etapas de especificação, implementação e validação são planejadas com mais antecedência.

Na primeira entrega, a equipe pode pedir que dois docentes tentem reservar a mesma sala e observem como a interface explica o conflito. Os testes cobrem a regra e a medição de desempenho cobre o tempo de resposta. Depois da entrega, chamados da secretaria e registros de uso ajudam a descobrir se ainda há dificuldades, como encontrar o próximo horário livre.

O resultado reúne trabalho de várias etapas. Uma conversa mostra o problema, uma regra delimita o comportamento, um modelo ajuda a discutir a solução e a validação indica se o sistema atende a quem o usa.

{{< anchor "referências" >}}

## Para continuar

- [Manifesto Ágil](https://agilemanifesto.org/)
- [Especificação UML](https://www.omg.org/spec/UML/)
- Ian Sommerville, *Engenharia de Software*.
- Roger S. Pressman, *Engenharia de Software: Uma Abordagem Profissional*.
- [IEEE Software Engineering Standards](https://standards.ieee.org/)
- [Artigos de Martin Fowler](https://martinfowler.com/)
