# carolinasoares.dev

Blog e portfólio pessoal de Carolina Soares, com artigos, tutoriais, projetos, palestras e currículo em português. O site usa [Hugo](https://gohugo.io/) com o tema [PaperMod](https://github.com/adityatelange/hugo-PaperMod) e é publicado no GitHub Pages.

[Acesse carolinasoares.dev](https://carolinasoares.dev/)

## Desenvolvimento local

Use Git e [Hugo Extended 0.158.0](https://github.com/gohugoio/hugo/releases/tag/v0.158.0), a mesma versão usada no GitHub Actions.

```bash
git clone --recurse-submodules https://github.com/MariaCarolinass/carolinasoares.dev.git
cd carolinasoares.dev
hugo version
hugo server
```

Abra [localhost:1313](http://localhost:1313/). Se o repositório já foi clonado, inicialize o tema com `git submodule update --init --recursive`. Para incluir rascunhos na prévia local, use `hugo server -D`.

## Organização do projeto

| Caminho | Conteúdo |
| --- | --- |
| [`config.toml`](config.toml) | Configuração do Hugo, navegação e parâmetros da home |
| [`content/posts/`](content/posts/) e [`content/tutorials/`](content/tutorials/) | Artigos, tutoriais e séries em Markdown |
| [`content/projects/`](content/projects/) e [`data/portfolio.toml`](data/portfolio.toml) | Página de projetos e dados dos cards do portfólio |
| [`content/talks/`](content/talks/) e [`content/slides/`](content/slides/) | Palestras e apresentações |
| [`content/temas/`](content/temas/) | Páginas dos temas usados no blog e nos tutoriais |
| [`layouts/`](layouts/) e [`assets/css/extended/`](assets/css/extended/) | Templates e estilos que complementam o PaperMod |
| [`static/images/artigos/`](static/images/artigos/) e [`static/downloads/`](static/downloads/) | Imagens e materiais para download, como PDFs e CSVs dos tutoriais |
| `themes/PaperMod/` | Submódulo com a revisão do tema usada pelo site |

## Edição de conteúdo

- Use `temas` no front matter dos posts e tutoriais para associá-los aos filtros da listagem. A ordem dos filtros fica em `topicGroups` no `_index.md` de cada seção.
- Marque um projeto com `featured = true` em `data/portfolio.toml` para destacá-lo na home. Ajuste a quantidade de posts recentes em `params.home.recentPosts`.
- Use KaTeX para fórmulas e blocos `mermaid` para diagramas.

### Capas e miniaturas

Os cards procuram a imagem nesta ordem: `previewImage`, `cover.image` e a primeira imagem do conteúdo. Use `cover.image` e `cover.alt` para colocar uma capa na página do artigo ou tutorial e aproveitá-la também como miniatura.

```yaml
cover:
  image: images/artigos/python/aula2/capa.webp
  alt: "Peças com os símbolos de soma, igualdade e maior que"
```

Use `previewImageContain: true` para encaixar uma imagem inteira no card, como o logotipo do Hugo, ou `hidePreviewImage: true` para ocultar a miniatura. Os prompts das capas geradas com IA estão em [PROMPTS-IMAGENS.md](static/images/artigos/PROMPTS-IMAGENS.md).

## Busca e índices

- A busca usa o índice `/index.json` e está disponível pelo menu e pela página `/busca/`.
- O Hugo gera o feed RSS em `/index.xml` e o sitemap em `/sitemap.xml`. O índice editorial `/llms.txt` é mantido em [`layouts/home.llms.txt`](layouts/home.llms.txt).

## Build e publicação

```bash
hugo --environment production --minify --panicOnWarning
```

O Hugo grava o site em `public/`. O [workflow do GitHub Actions](.github/workflows/hugo.yml) valida o build de pull requests para `main`. Pushes e execuções manuais em `main` publicam no GitHub Pages. Execuções manuais em outras branches geram o artefato do build.
