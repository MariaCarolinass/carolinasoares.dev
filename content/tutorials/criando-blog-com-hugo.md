---
temas: ["desenvolvimento-web"]
date: 2025-04-10T00:06:26-03:00
description: "Crie um blog com Hugo e o tema Devise, confira seu primeiro post localmente e publique com GitHub Pages."
lastmod: 2026-12-29
previewImageContain: true
showToc: true
tags: ["hugo", "web", "blog", "markdown", "portfolio"]
title: "Como criar seu blog com Hugo"
type: "post"
---

![Logotipo do Hugo](/images/artigos/criando-blog-com-hugo/logo-hugo.svg "Fonte: https://gohugo.io/images/hugo-logo-wide.svg")

Vamos criar um blog, escrever um primeiro post e publicá-lo no GitHub Pages. O Hugo transforma arquivos Markdown em páginas HTML. O tema cuida da apresentação, e o resultado é um diretório de arquivos que pode ser servido como site estático.

{{< anchor "instalando-o-hugo" >}}

## Prepare o ambiente

Instale o [Git](https://git-scm.com/install/) e o [Hugo Extended](https://gohugo.io/installation/). A edição Extended inclui o processamento de Sass que o tema deste tutorial usa. O exemplo foi conferido com Hugo Extended 0.158.0.

```bash
git --version
hugo version
```

Em `hugo version`, procure a indicação `extended`. No Windows, você pode usar o Git Bash para seguir os mesmos comandos deste tutorial.

{{< anchor "criando-o-site" >}}
{{< anchor "tema-do-site" >}}

## Crie o blog com o tema Devise

No terminal, entre no diretório onde quer guardar o projeto. Crie o site e adicione o tema como submódulo Git.

```bash
hugo new site blog
cd blog
git init -b main
git submodule add https://github.com/austingebauer/devise.git themes/devise
```

O submódulo registra a versão do tema usada no blog. Quando o GitHub Actions baixar o projeto, ele também precisará buscar esse submódulo para encontrar as páginas e os estilos do Devise.

Edite o arquivo `hugo.toml` na raiz. Neste exemplo, o repositório do GitHub se chamará `blog`. Troque `usuario` pelo seu nome de usuário no GitHub.

```toml
baseURL = 'https://usuario.github.io/blog/'
locale = 'pt-BR'
title = 'Meu blog'
theme = 'devise'

[params]
  header_title = 'Meu blog'
  header_subtitle = 'Anotações de estudo e projetos'
  recent_posts = 5
  mainSections = ['posts']
```

Com esse `baseURL`, o site de projeto fica em `https://usuario.github.io/blog/`. Para um site pessoal no endereço raiz, use um repositório chamado `usuario.github.io` e configure `https://usuario.github.io/`. A barra final e o caminho do projeto são importantes para que os links e os arquivos de estilo apontem para o lugar certo.

![Página inicial de demonstração do tema Devise para Hugo](/images/artigos/criando-blog-com-hugo/tema-devise.webp "Fonte: https://raw.githubusercontent.com/austingebauer/devise/master/images/screenshot.png")

{{< anchor "publicando-uma-postagem-no-site" >}}

## Escreva e confira o primeiro post

```bash
hugo new content posts/primeiro-post.md
```

Abra `content/posts/primeiro-post.md`. O bloco inicial entre `+++` é o *front matter* em TOML. Ele contém o título, a data e o estado de rascunho. Preserve a data que o Hugo preencheu e escreva o conteúdo em Markdown depois do segundo `+++`. Você pode usar este texto.

```markdown
Esta é a primeira publicação do meu blog.

## O que estou estudando

Estou aprendendo a publicar um site com **Hugo**.
```

Rode `hugo server --buildDrafts` e abra a URL informada no terminal. Entre em `/posts/primeiro-post/` para conferir o texto. Use o título do *front matter* como título da página. Dentro do Markdown, use `##` para os subtítulos.

Quando estiver pronto, altere `draft = true` para `draft = false`. Encerre o servidor com `Ctrl+C` e gere o site com `hugo --minify`. Você deve encontrar `public/index.html` e `public/posts/primeiro-post/index.html`. O diretório `content/` guarda o que você edita e `public/` guarda o resultado do build.

## Entenda onde cada arquivo entra

Quando quiser mudar uma frase do post, edite o Markdown em `content/`. Quando quiser mudar o nome do blog ou o tema, edite `hugo.toml`. Arquivos que devem ser copiados como estão, como um PDF para download, podem ficar em `static/`. O Hugo copia o conteúdo de `static/` para a raiz da saída. Por exemplo, `static/downloads/guia.pdf` vira `public/downloads/guia.pdf` e, neste site de projeto, fica disponível em `/blog/downloads/guia.pdf`.

O Devise fornece modelos para renderizar a página inicial, a lista de posts e o post individual. Se um dia você quiser mudar o HTML de um desses modelos, use `layouts/` para as personalizações do projeto. Já `archetypes/` guarda os modelos de *front matter* usados por `hugo new content` ao criar um arquivo novo. Essa distinção ajuda a localizar a mudança antes de abrir os arquivos do tema.

## Adicione uma página Sobre

Crie a página na raiz de `content/`, ao lado da pasta `posts/`. Ela será uma página independente, com endereço `/sobre/` a partir da raiz do blog.

```bash
hugo new content sobre.md
```

Em `content/sobre.md`, mantenha o *front matter* e ajuste o título para `title = 'Sobre'` e o estado para `draft = false`. Depois do segundo `+++`, escreva um parágrafo sobre você e os assuntos do blog. Para mostrar a página no menu do Devise, acrescente este bloco ao `hugo.toml`.

```toml
[[menus.main]]
  name = 'Sobre'
  pageRef = '/sobre'
  weight = 10
```

`pageRef` aponta para a página do Hugo. Ao renderizar o menu, o tema usa o endereço dessa página no site, incluindo o prefixo `/blog/` da publicação. `weight` ajuda a ordenar o item quando você acrescentar outros links ao menu.

## Organize as postagens por categoria

Volte ao primeiro post e acrescente `categories = ['Hugo']` ao *front matter*. Quando publicar um segundo post sobre o mesmo tema, use a mesma categoria. O Hugo gera a página `categories/hugo/`, que reúne as publicações marcadas com esse termo. No exemplo publicado como site de projeto, o caminho completo fica `/blog/categories/hugo/`.

Gere o site novamente e abra o menu **Sobre** e a página da categoria. Você deve conseguir distinguir um post individual, uma página independente e uma lista de posts gerada a partir dos metadados.

{{< anchor "hospedando-o-código-no-github-e-fazendo-o-deploy-com-o-github-pages" >}}

## Publique com GitHub Pages

Crie um repositório público vazio chamado `blog` na sua conta do GitHub. Nas configurações desse repositório, abra **Settings → Pages** e escolha **GitHub Actions** em **Source**.

Crie `.github/workflows/hugo.yml` no projeto local. Este workflow baixa o tema junto com o projeto, instala o Hugo Extended, gera os arquivos estáticos e publica o resultado.

```yaml
name: Publicar blog com Hugo

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: github-pages
  cancel-in-progress: false

jobs:
  publicar:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deploy.outputs.page_url }}
    steps:
      - uses: actions/checkout@v7
        with:
          submodules: recursive

      - uses: actions/configure-pages@v6
        id: pages

      - name: Instalar Hugo Extended
        env:
          HUGO_VERSION: "0.158.0"
        run: |
          curl --fail --silent --show-error --location \
            "https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/hugo_extended_${HUGO_VERSION}_linux-amd64.deb" \
            --output "$RUNNER_TEMP/hugo.deb"
          sudo dpkg -i "$RUNNER_TEMP/hugo.deb"

      - name: Gerar site
        env:
          PAGES_BASE_URL: ${{ steps.pages.outputs.base_url }}
        run: hugo --minify --baseURL "${PAGES_BASE_URL%/}/"

      - uses: actions/upload-pages-artifact@v5
        with:
          path: public

      - uses: actions/deploy-pages@v5
        id: deploy
```

Inclua `public/`, `resources/_gen/` e `.hugo_build.lock` no `.gitignore`. O workflow gera `public/` a partir do código a cada publicação. Na raiz do projeto, faça o primeiro commit e o envio, substituindo `usuario` pela sua conta.

```bash
git add .
git commit -m "Cria o blog com Hugo"
git remote add origin https://github.com/usuario/blog.git
git push -u origin main
```

Acompanhe a execução pela aba **Actions**. Se você só conseguir habilitar o Pages depois do primeiro push, selecione **GitHub Actions** nas configurações e rode o workflow pela opção **Run workflow**. Quando o deploy terminar, abra o endereço mostrado na etapa de publicação, confira os estilos e clique no primeiro post. Se a página inicial carregar e o post estiver ausente, confira `draft` e a data do conteúdo. Se o CSS retornar 404, confira o `baseURL` no build e o caminho do site.

## Para continuar

- [Repositório do minicurso de Hugo](https://github.com/MariaCarolinass/minicurso-hugo)
- [Primeiros passos na documentação do Hugo](https://gohugo.io/getting-started/quick-start/)
- [Documentação do tema Devise](https://github.com/austingebauer/devise)
- [Menus na documentação do Hugo](https://gohugo.io/content-management/menus/)
- [Categorias e taxonomias no Hugo](https://gohugo.io/content-management/taxonomies/)
- [Guia de deploy do Hugo no GitHub Pages](https://gohugo.io/host-and-deploy/deploy-to-github-pages/)
- [Sintaxe básica do Markdown](https://www.markdownguide.org/basic-syntax/)
