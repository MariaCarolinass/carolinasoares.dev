---
temas: ["engenharia-de-software", "ia-e-visao-computacional"]
date: 2026-02-16
lastmod: 2026-12-29
showToc: true
tags: ["documentação", "IA", "APIs", "engenharia de software", "desenvolvimento"]
title: "Documentação técnica, IA e padronização de APIs"
description: "Acompanhe uma regra de cupom da documentação aos testes, ao contrato da API e à revisão assistida por IA."
type: "post"
cover:
  image: images/artigos/documentacao-tecnica/capa.webp
  alt: "Colagem de duas folhas unidas por linhas verdes, com símbolos de documentação, IA e código."
---

{{< anchor "documentação-técnica-ia-e-padronização-de-apis" >}}

Um checkout aceita cupons promocionais apenas em compras acima de R$ 100. Um cupom de frete grátis também não pode ser combinado com outro desconto. Quem chega ao projeto precisa descobrir três coisas: como interpretar o limite, onde a regra é aplicada e o que mudar se o produto redefinir a promoção.

Vou usar esse exemplo para mostrar como documentar uma regra de negócio, ligá-la ao código e revisar uma alteração que também aparece no contrato da API.

## Documentação de regras de negócio

A regra precisa dizer o que acontece num caso de fronteira. “Acima de R$ 100” quer dizer que R$ 100,00 ainda recebe uma recusa. Se a documentação disser apenas “compra mínima de R$ 100”, duas pessoas podem implementar comportamentos diferentes.

Uma página curta no repositório pode registrar a condição, as exceções e onde encontrá-las no código. Os nomes abaixo são de um projeto ilustrativo:

```markdown
## Uso de cupom promocional

**Regra:** o total da compra precisa ser maior que R$ 100,00.

**Exceção:** cupom de frete grátis não acumula com outro desconto.

**Onde é aplicada:**
- validators/coupon_validator.py: valida o cupom e a combinação de descontos.
- services/payment_service.py: usa a validação durante o checkout.
- tests/test_coupon_validator.py: cobre os limites e as exceções.
```

### Rastreabilidade entre documentação e código

Vincular a regra ao validador ajuda a encontrar a implementação. Vincular a regra aos testes ajuda a descobrir o que a equipe decidiu para situações que geram dúvidas.

| Compra | Cupom | Resultado esperado |
| --- | --- | --- |
| R$ 99,99 | Promocional | Recusado pelo valor |
| R$ 100,00 | Promocional | Recusado pelo valor |
| R$ 100,01 | Promocional | Permitido se as demais condições forem atendidas |
| R$ 150,00 | Frete grátis com outro desconto | Recusado pela combinação |

Esses casos podem virar exemplos ao lado da regra ou ficar no teste, com um link na documentação. O importante é que uma pessoa revisando a mudança consiga percorrer o caminho nas duas direções.

## Quando a regra muda

Suponha que o time decida aceitar compras de **R$ 100 ou mais**. O caso de R$ 100,00 muda de resultado. A exceção de frete grátis continua valendo. Esse é um bom exemplo de revisão em que um detalhe pequeno no texto muda o comportamento do sistema.

1. Atualize a validação para aceitar o novo limite.
2. Altere o teste de R$ 100,00 e mantenha os casos logo abaixo e acima dele.
3. Atualize a frase na documentação e verifique se material de suporte ou exemplos da API ainda dizem “acima de R$ 100”.
4. Revise código, testes e documentação juntos, no mesmo pull request quando possível.

### ADRs e design docs

A ficha da regra descreve o comportamento atual. Para uma mudança mais ampla, um **design doc** pode reunir a proposta e seus impactos antes da implementação. Um **ADR** (*Architecture Decision Record*) pode registrar uma decisão técnica, como centralizar a validação de cupons em um serviço compartilhado entre checkout e outros canais. Inclua o contexto, as opções consideradas e as consequências que a equipe aceitou.

## Padronização de APIs

Se um cliente chama `POST /checkout` e o cupom é recusado, ele precisa de um retorno previsível para saber o que mostrar. Quando o fornecedor do checkout usa um código de erro estável para o valor insuficiente, a aplicação cliente consegue reagir sem depender da mensagem exibida para a pessoa.

Um exemplo de organização é deixar a rota receber a requisição, delegar a validação ao serviço e traduzir o resultado para o contrato HTTP. A revisão de R$ 100,00 muda **quando** a recusa acontece. Ela não precisa mudar o formato da resposta. Registre o formato, os códigos e exemplos no OpenAPI quando o projeto usar essa especificação.

```mermaid
flowchart LR
    Rota[Rota de checkout] --> Servico[Serviço de checkout]
    Servico --> Regra[Validador de cupons]
    Servico --> Resposta[Resposta da API]
    Testes[Testes da regra] --> Regra
```

## IA generativa aplicada à documentação

Para revisar esse pull request, uma ferramenta de IA pode comparar a documentação, a implementação e os testes, sugerir quais trechos atualizar ou rascunhar um diagrama. O pedido fica mais útil se tiver um recorte verificável:

```text
Compare a documentação do cupom com a alteração do validador e dos testes.
Confira o resultado para R$ 99,99, R$ 100,00 e R$ 100,01.
Aponte frases desatualizadas, indicando o arquivo ou teste que sustenta
cada observação. Se a mudança não estiver clara, sinalize a dúvida.
```

Confira as observações na implementação, nos testes e na decisão do time. Uma ferramenta que só recebeu parte do repositório pode deixar escapar outra validação ou uma mensagem usada por um cliente. Instruções em um arquivo como `AGENTS.md` podem indicar onde o projeto guarda regras, testes e contratos. A descrição da promoção continua no documento da regra, onde a equipe pode atualizá-la junto com o código.

{{< anchor "links" >}}

## Para continuar

- [Exemplo de respostas de erro com RFC 9457](https://dev.to/diegobrandao/padronizacao-de-respostas-de-erro-em-apis-com-rfc-9457-implementando-no-spring-framework-4kk0)
- [Exemplos e modelos de registros de decisões arquiteturais](https://adr.github.io/)
- [Especificação OpenAPI](https://spec.openapis.org/oas/latest.html)
- [Engenharia de prompt, tokens e integração via API](/posts/aprofundamento-llm/)
