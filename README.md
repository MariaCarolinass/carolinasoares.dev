<div style="text-align: center;">
    <img src="static/favicon.ico" alt="favicon" 
    style="width: 5%; max-width: 32px; border-radius: 10px;">
</div>

# carolinasoares.dev

Blog e portfólio pessoal, construído com [Hugo](https://gohugo.io/) e o tema [PaperMod](https://github.com/adityatelange/hugo-PaperMod).

O site reúne postagens, tutoriais, projetos e palestras, com conteúdo em português e suporte a componentes como KaTeX e Mermaid.

## Requisitos

- [Hugo Extended 0.158.0](https://github.com/gohugoio/hugo/releases/tag/v0.158.0), mesma versão usada no GitHub Actions
- `git`

## Estrutura

- `config.toml`: configuração principal do site
- `content/`: páginas, posts, tutoriais, projetos e palestras
- `data/portfolio.toml`: projetos exibidos no portfólio
- `layouts/`: layouts personalizados
- `assets/css/extended/`: estilos dos componentes do site integrados ao PaperMod
- `static/`: imagens, ícones e outros arquivos estáticos
- `themes/PaperMod`: submódulo com a revisão do tema usada pelo site

## Instalação

Clone o repositório e inicialize o submódulo do tema:

```bash
git submodule update --init --recursive
```

## Desenvolvimento local

Confira a versão que o terminal está usando com `hugo version`. Se aparecer uma versão anterior à 0.158.0, instale a edição Extended da versão indicada acima e verifique se seu diretório vem antes do Hugo antigo no `PATH`. Em uma sessão Bash que já executou o Hugo antigo, rode `hash -r` para atualizar a resolução do comando.

Inicie o servidor de desenvolvimento:

```bash
hugo server
```

O site ficará disponível em `http://localhost:1313/`.

## Build de produção

Gere a versão final do site com:

```bash
hugo --environment production --minify
```

Os arquivos compilados serão enviados para a pasta `public/`.

O GitHub Actions valida o build em pull requests para `main`. Pushes e execuções manuais em `main` publicam o artefato no GitHub Pages. Execuções manuais em outras branches geram apenas o artefato.

A [revisão do redesign](docs/revisao-redesign.md) registra as correções e as verificações do build.

## Conteúdo

O conteúdo principal fica em `content/` e segue a organização do site:

- `posts/`
- `tutorials/`
- `projects/`
- `talks/`

Em `data/portfolio.toml`, marque um projeto com `featured = true` para exibi-lo na home. A página Projetos lista todas as entradas do arquivo e os artigos de `content/projects/`. A seção de publicações recentes usa os posts publicados em `content/posts/`, em ordem de data. A quantidade fica em `params.home.recentPosts` no `config.toml`.

A opção Busca do menu abre uma janela na página atual e carrega o índice `/index.json` do PaperMod sob demanda. O endereço `/busca/` continua disponível para acesso direto.

Os cards usam a primeira imagem do conteúdo como miniatura. Use `hidePreviewImage: true` no front matter para ocultá-la.

Blog e Tutoriais têm filtros por tema na própria página. A ordem dos filtros fica em `topicGroups` no `_index.md` de cada seção. Para classificar uma publicação, use os mesmos identificadores no campo `temas`. Os títulos dos filtros e as páginas alternativas sem JavaScript ficam em `content/temas/`.
