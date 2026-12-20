# Revisão do redesign

## Fidelidade ao protótipo

A referência foi o HTML e o CSS de `prototipo/`. A home segue a hierarquia visual do protótipo, com apresentação e foto, projetos em duas colunas, publicações por data e pesquisa e comunidade. Em telas estreitas, a navegação quebra em linhas e os cards ficam em uma coluna. Os modos claro e escuro usam a paleta magenta. A navegação inclui Tutoriais, Marcadores e Busca, e os links Blog e Projetos levam aos arquivos correspondentes.

## Correções

| Área | Alteração |
| --- | --- |
| Busca | Habilitei o índice JSON do PaperMod e adicionei a rota `/busca/` ao menu. A interface tem rótulo em português, anuncia a contagem de resultados e oferece um link para Marcadores quando o JavaScript está desativado. |
| Acessibilidade | Tabelas e blocos de código com rolagem horizontal passaram a receber foco por teclado quando o conteúdo excede a largura disponível. Reforcei a indicação de foco, dei títulos aos embeds e corrigi a hierarquia de subtítulos e o cabeçalho da tabela em Dados Livres. |
| SEO e RSS | A descrição do site agora caracteriza o blog e o portfólio. A busca fica fora do sitemap, do próprio índice e do RSS, com `noindex` na página. A home mantém as saídas HTML e RSS e acrescenta JSON. |
| Links e URLs | Corrigi o link de sumário para a seção de instalação do Hugo e recuperei os redirecionamentos de `/projects/page/1/` e `/talks/page/1/`. Ajustei a resolução de links e arquivos estáticos para que funcione tanto no domínio raiz quanto com uma `baseURL` em subdiretório. |
| Desempenho | Mantive a foto local otimizada e carreguei o script de cópia apenas nas páginas com blocos de código e os arquivos do KaTeX nas páginas com delimitadores potenciais. A busca carrega seu índice na página dedicada. |
| Publicação | Removi a instalação de Sass e Node, que o build atual dispensava. Atualizei o empacotamento do Pages para `upload-pages-artifact@v4`, adicionei a checagem das saídas essenciais e restringi o deploy a `main`. |

## Validação

- Builds de produção com Hugo Extended 0.158.0, no domínio raiz e com uma `baseURL` de teste em subdiretório. Rastreei 243 arquivos HTML em cada build, incluindo links, assets e fragmentos locais.
- Comparei as 140 URLs do sitemap com a versão pública e com a referência do Gokarna. Confirmei canonicals, âncoras dos conteúdos, imagens sociais e a identidade dos itens dos 101 feeds RSS.
- No Chromium, verifiquei larguras de 320 a 1440 px, navegação por teclado, busca sem acentos, abertura do resultado com Enter, busca vazia, limpeza com Escape e a navegação alternativa sem JavaScript. O índice contém 39 páginas de conteúdo.
- Rodei axe-core em dez páginas representativas, em claro e escuro a 320 px. A rodada final teve zero violações automáticas nas regras WCAG A/AA selecionadas e nas boas práticas.
- Validei a sintaxe do workflow com `actionlint`. A publicação no GitHub Pages não foi disparada durante a revisão.

Para reproduzir o build local:

```bash
hugo --environment production --minify
```
