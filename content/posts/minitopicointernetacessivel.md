---
temas: ["internet-e-sociedade"]
date: 2022-03-15T00:53:15-03:00
lastmod: 2026-12-29
showToc: true
tags: ["acessibilidade", "internet", "web", "inclusão digital"]
title: "Os desafios para o desenvolvimento de uma Internet mais acessível"
type: "post"
description: "Acompanhe uma inscrição para entender como títulos, texto alternativo, teclado e formulários afetam a acessibilidade na web."
cover:
  image: images/artigos/minitopicointernetacessivel/capa.webp
  alt: "Uma seta liga a tecla Tab a um botão com contorno amarelo, indicando o foco do teclado."
---

Imagine tentar se inscrever em um evento pelo celular ou pelo computador usando um leitor de tela. O prazo aparece só em um cartaz, os campos do formulário têm apenas uma dica dentro da caixa e o botão de envio não mostra quando recebe foco. A pessoa pode encontrar o site e ainda assim precisar de ajuda para descobrir quando ou como se inscrever.

Uma página acessível permite identificar essas informações e realizar a tarefa com autonomia. Vamos acompanhar o caminho da inscrição, da leitura do cartaz ao envio do formulário.

## Encontrar as informações de que a pessoa precisa

Use títulos HTML para indicar a estrutura da página. Uma pessoa que navega pelo leitor de tela pode saltar entre títulos para procurar o prazo ou os requisitos da inscrição. Um subtítulo criado apenas com texto em negrito pode parecer um título na tela, mas não fica disponível da mesma forma na navegação por títulos.

Se o cartaz contém o prazo, escreva essa informação também como texto na página. Assim, ela pode ser lida, selecionada e encontrada numa busca. Para imagens informativas, use o atributo `alt` para descrever o que a imagem comunica naquele ponto do conteúdo. Se a imagem for decorativa, ou apenas repetir informações já presentes no texto ao lado, um `alt=""` pode evitar uma descrição redundante.

## Preencher o formulário com teclado e leitor de tela

Quem navega por teclado costuma usar `Tab` para avançar entre campos, links e botões. O contorno visível ajuda a saber onde está o foco. Mantenha a ordem do foco coerente com a ordem das informações e use um botão HTML para o envio. O botão já fornece comportamento de teclado e indica sua função à tecnologia assistiva.

O trecho ilustrativo abaixo usa rótulos visíveis ligados aos campos pelo atributo `for`. A dica de preenchimento fica junto do e-mail. O valor de `action` representa o endereço que receberia a inscrição em um site real.

```html
<form action="/inscricoes" method="post">
  <label for="nome">Nome completo</label>
  <input id="nome" name="nome" autocomplete="name" required>

  <label for="email">E-mail</label>
  <input id="email" name="email" type="email"
         autocomplete="email" aria-describedby="email-ajuda" required>
  <p id="email-ajuda">Enviaremos a confirmação para esse endereço.</p>

  <button type="submit">Enviar inscrição</button>
</form>
```

Se houver um erro, indique o campo e explique em texto como corrigi-lo. Um contorno vermelho sozinho não informa a causa a quem não enxerga a cor. Ao validar o e-mail, por exemplo, mostre uma mensagem como “Informe um e-mail no formato nome@exemplo.com”. Depois do envio, a confirmação também precisa estar disponível como texto.

## Testar o percurso antes de publicar

1. Abra a página e tente localizar o prazo usando a lista de títulos de um leitor de tela.
2. Percorra os campos com `Tab` e volte com `Shift + Tab`. Confira se o foco fica visível e se nenhum controle impede a saída por teclado.
3. Tente enviar o formulário com um campo obrigatório em branco. Veja se dá para identificar o campo, entender a mensagem e tentar novamente.
4. Aumente o zoom e confira se o prazo, o formulário e as mensagens continuam legíveis e disponíveis.
5. Quando possível, observe como pessoas com deficiência realizam a tarefa e incorpore os problemas encontrados ao trabalho da equipe.

Ferramentas automáticas ajudam a apontar problemas como rótulos ausentes e contraste insuficiente. O teste manual mostra se as etapas funcionam juntas e se é possível concluir a inscrição.

## Acessibilidade digital no Brasil

As [Diretrizes de Acessibilidade para Conteúdo Web (WCAG)](https://www.w3.org/WAI/standards-guidelines/wcag/), do W3C, reúnem critérios para avaliar barreiras como foco invisível, alternativas textuais ausentes e formulários difíceis de operar. No Brasil, o artigo 63 da [Lei Brasileira de Inclusão](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm#art63) trata da acessibilidade em sites de órgãos de governo e de empresas com sede ou representação comercial no país.

Na página de inscrição, essa revisão envolve quem escreve o conteúdo, quem desenha a interface e quem implementa e testa o formulário. Cada etapa pode remover uma barreira que impediria a mesma pessoa de chegar ao fim.

## Para continuar

- [Avaliação inicial de acessibilidade pelo W3C](https://www.w3.org/WAI/test-evaluate/preliminary/)
- [Como rotular campos de formulário](https://www.w3.org/WAI/tutorials/forms/labels/)
- [Como escrever alternativas textuais para imagens](https://www.w3.org/WAI/tutorials/images/)
- [Critério de foco visível nas WCAG](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)
- [Guia de acessibilidade da MDN](https://developer.mozilla.org/pt-BR/docs/Web/Accessibility)
