---
temas: ["engenharia-de-software", "internet-e-sociedade"]
date: 2022-03-10T00:52:54-03:00
lastmod: 2026-12-29
showToc: true
tags: ["internet", "rfc", "ietf", "protocolos", "documentação técnica"]
title: "A importância das RFCs para o funcionamento da Internet"
type: "post"
description: "Entenda como as RFCs ajudam a Internet a funcionar acompanhando uma requisição HTTP e a resposta 304 Not Modified."
cover:
  image: images/artigos/minitopicorfc/capa.webp
  alt: "Um documento com um diagrama se conecta a três computadores diferentes, representando um padrão compartilhado."
---

Você abre a página de programação de um evento, fecha a aba e volta mais tarde. O navegador já tem uma cópia da página e, se precisar validá-la, pode perguntar ao servidor se ela precisa ser atualizada. Quando recebe `304 Not Modified`, ele reaproveita a versão armazenada.

O servidor e o navegador podem ter sido feitos por equipes diferentes. O que permite que concordem sobre o significado desse código é uma especificação compartilhada. Neste caso, a [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html) descreve a semântica do HTTP.

## Como um navegador usa a RFC 9110

Na primeira visita, o servidor pode enviar a programação junto de um cabeçalho `ETag`, que identifica a versão da representação recebida. Suponha que o navegador tenha armazenado o documento com o identificador `"programacao-v1"`.

Na próxima visita, ele pode fazer uma requisição condicional. Este é um trecho ilustrativo em HTTP/1.1.

```http
GET /programacao HTTP/1.1
Host: eventos.example
If-None-Match: "programacao-v1"
```

O campo `If-None-Match` informa qual versão o navegador já tem. Se o identificador ainda corresponder à representação selecionada pelo servidor e a resposta normal fosse `200 OK`, o servidor responde com `304 Not Modified`. A resposta vem sem o corpo da página, e o navegador usa a cópia armazenada. Se a programação mudou, o servidor pode enviar `200 OK` com o documento atualizado e seu novo identificador.

Podemos observar esse fluxo nas ferramentas de desenvolvedor do navegador, na aba **Rede**, quando um site envia um `ETag` e o cache precisa revalidar a resposta. A [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#name-304-not-modified) explica o significado de `304`. A [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html) descreve como caches HTTP armazenam e reutilizam respostas.

## O que são RFCs?

RFC é a sigla de *Request for Comments*. A série começou no contexto da ARPANET e hoje reúne documentos técnicos sobre a internet. A RFC 9110 especifica métodos, códigos de resposta e outros elementos do HTTP. Na mesma série, há documentos de práticas recomendadas, textos informativos e trabalhos experimentais.

Ao encontrar uma RFC, confira a categoria e o estado da publicação. A página de registro também mostra se o documento atualiza, substitui ou é atualizado por outro. Essa informação ajuda a distinguir um texto histórico da referência que você precisa para implementar ou investigar um comportamento hoje.

## Como uma especificação é publicada

Na [IETF](https://www.ietf.org/process/process/), é comum que um trabalho comece como *Internet-Draft*. O rascunho passa por discussão e revisão abertas, geralmente em um grupo de trabalho, antes das avaliações previstas para sua publicação. A série RFC também recebe documentos por outras vias de publicação. Por isso, a edição, a categoria e o caminho de aprovação fazem parte da identificação do documento.

No exemplo da programação, o valor desse processo aparece na prática. Uma pessoa que implementa o servidor e outra que escreve o cliente podem consultar a mesma definição de `If-None-Match` e `304`. Assim, uma visita pode reaproveitar a página armazenada de forma previsível mesmo quando os componentes vêm de projetos diferentes.

## Para continuar

- [RFC 9110, seção sobre 304 Not Modified](https://www.rfc-editor.org/rfc/rfc9110.html#name-304-not-modified)
- [RFC 9111, cache HTTP](https://www.rfc-editor.org/rfc/rfc9111.html)
- [Registro da RFC 9110 e seus relacionamentos](https://www.rfc-editor.org/info/rfc9110)
- [Como funciona o processo de padrões da IETF](https://www.ietf.org/process/process/)
- [Sobre a série RFC e sua publicação](https://www.rfc-editor.org/about/rfc-editor/)
- [Guia de HTTP da MDN](https://developer.mozilla.org/pt-BR/docs/Web/HTTP)
