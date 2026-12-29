---
temas: ["python", "desenvolvimento-web"]
date: 2024-11-09
lastmod: 2026-12-29
showToc: true
tags: ["Python", "Flask", "web", "backend", "tutorial"]
title: "Criando um mini Twitter com Flask: introdução ao desenvolvimento web"
description: "Crie um mural local com Flask, HTML e SQLite. Publique mensagens curtas e veja como elas chegam do formulário ao banco e voltam à página."
type: "post"
cover:
  image: images/artigos/mini-twitter/capa.webp
  alt: "Dois cartões de mensagem sobre um balão de fala e um símbolo de banco de dados."
---

{{< anchor "criando-um-mini-twitter-com-flask-introdução-ao-desenvolvimento-web" >}}

Ao enviar uma mensagem pelo navegador, o que acontece entre clicar em **Publicar** e ver o texto no mural? Vamos seguir esse caminho com Flask, um framework web para Python. O navegador envia o formulário, a aplicação valida a mensagem, o SQLite guarda o texto e um template HTML mostra as publicações mais recentes.

O exemplo parte do meu [projeto Mini-Twitter](https://github.com/MariaCarolinass/Mini-Twitter) e funciona como um mural local de mensagens de até 280 caracteres.

{{< anchor "instalando-o-flask" >}}

## Prepare o projeto

Com Python 3 instalado, crie uma pasta chamada `mini-twitter` e abra o terminal nela. No Linux ou macOS, crie um ambiente virtual e instale o Flask e a extensão que vamos usar para acessar o banco.

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install Flask Flask-SQLAlchemy
```

No Windows, crie o ambiente com `py -m venv .venv`. Use `.venv\Scripts\python.exe -m pip install Flask Flask-SQLAlchemy` para instalar os pacotes. Nos comandos seguintes, substitua `python` por esse mesmo executável.

Crie dois arquivos na pasta do projeto. O Flask procura o HTML na pasta `templates`.

```text
mini-twitter/
├── app.py
└── templates/
    └── mural.html
```

{{< anchor "banco-de-dados" >}}

## Crie a aplicação Flask

Em `app.py`, configure o banco, defina o modelo de publicação e crie a rota `/`. Uma rota associa um endereço da aplicação à função que responde à requisição.

```python
from flask import Flask, redirect, render_template, request, url_for
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///mural.db"
db = SQLAlchemy(app)


class Publicacao(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    texto = db.Column(db.String(280), nullable=False)


@app.cli.command("init-db")
def iniciar_banco():
    db.create_all()


@app.route("/", methods=["GET", "POST"])
def mural():
    erro = None

    if request.method == "POST":
        texto = request.form.get("mensagem", "").strip()

        if 1 <= len(texto) <= 280:
            db.session.add(Publicacao(texto=texto))
            db.session.commit()
            return redirect(url_for("mural"), code=303)

        erro = "Digite uma mensagem de 1 a 280 caracteres."

    consulta = db.select(Publicacao).order_by(Publicacao.id.desc())
    publicacoes = db.session.scalars(consulta).all()
    pagina = render_template("mural.html", publicacoes=publicacoes, erro=erro)

    if erro:
        return pagina, 400
    return pagina
```

A classe `Publicacao` representa uma tabela com um identificador e o texto da mensagem. O comando `init-db` cria a tabela. Na rota, `GET` consulta as publicações em ordem decrescente de identificador, colocando a última publicação no topo. Já `POST` lê o formulário, remove os espaços das extremidades e verifica o tamanho do texto.

Se a mensagem for válida, `add()` coloca o novo objeto na sessão e `commit()` grava a mudança no banco. A resposta `303` manda o navegador voltar ao mural com um `GET`. Assim, atualizar a página repete a leitura do mural. Se a mensagem estiver vazia ou passar de 280 caracteres, a rota devolve o mural com um aviso e o status `400`.

{{< anchor "renderizando-templates" >}}

## Monte o formulário e o mural

Em `templates/mural.html`, use um formulário para enviar a mensagem e um laço para exibir as publicações. O Flask usa o Jinja para preencher o HTML com os dados que passamos a `render_template()`.

```html
<!doctype html>
<html lang="pt-BR">
<head>
    <meta charset="utf-8">
    <title>Mini Twitter</title>
</head>
<body>
    <main>
        <h1>Mini Twitter</h1>

        {% if erro %}
        <p role="alert">{{ erro }}</p>
        {% endif %}

        <form action="{{ url_for('mural') }}" method="post">
            <label for="mensagem">Mensagem (até 280 caracteres)</label>
            <textarea id="mensagem" name="mensagem" rows="3"
                      maxlength="280" required></textarea>
            <button type="submit">Publicar</button>
        </form>

        <h2>Publicações</h2>
        {% if publicacoes %}
        <ul>
            {% for publicacao in publicacoes %}
            <li>{{ publicacao.texto }}</li>
            {% endfor %}
        </ul>
        {% else %}
        <p>O mural ainda está vazio.</p>
        {% endif %}
    </main>
</body>
</html>
```

O atributo `name="mensagem"` é o nome do campo lido em `request.form`. O navegador usa `required` e `maxlength` para dar retorno imediato no formulário, e o servidor volta a validar a entrada antes de salvar. No laço, `{{ publicacao.texto }}` insere o conteúdo da mensagem como texto no HTML.

## Execute a aplicação

Na pasta de `app.py`, execute os comandos abaixo. O primeiro prepara o banco em `instance/mural.db`. O segundo inicia o servidor local de desenvolvimento.

```bash
python -m flask --app app init-db
python -m flask --app app run
```

Abra [http://127.0.0.1:5000/](http://127.0.0.1:5000/) no navegador. Você deve ver o formulário e o mural vazio. Confira o comportamento do mural com os testes abaixo.

1. **Ordem das publicações.** Envie `Minha primeira mensagem` e depois `Aprendendo Flask`. A segunda deve aparecer acima da primeira.
2. **Validação no servidor.** Tente publicar uma mensagem composta apenas de espaços. A página deve mostrar o aviso de validação e continuar com as duas publicações.
3. **Persistência.** Atualize a página depois de uma publicação bem-sucedida. Em seguida, pare o servidor com `Ctrl+C` e inicie-o novamente. As mensagens devem continuar no mural, uma vez cada, pois estão guardadas no arquivo SQLite.

## Exercícios

1. Acrescente uma coluna para guardar a data de publicação e exiba a data no mural. `create_all()` cria tabelas ausentes. Para mudar uma tabela existente e preservar os dados, estude migrações.
2. Mostre apenas as dez publicações mais recentes. Envie onze mensagens e confira qual delas fica fora da lista.

O tutorial usa o servidor de desenvolvimento na máquina local. Se quiser seguir para uma versão com contas, a próxima etapa é associar as mensagens aos usuários e estudar autenticação, permissões e proteção de formulários antes de disponibilizar o mural. O tutorial oficial do Flask tem um fluxo completo de registro e login.

{{< anchor "referências" >}}

## Para continuar

- [Projeto Mini-Twitter no GitHub](https://github.com/MariaCarolinass/Mini-Twitter)
- [Tutorial oficial do Flask](https://flask.palletsprojects.com/en/stable/tutorial/)
- [Guia do Flask-SQLAlchemy](https://flask-sqlalchemy.palletsprojects.com/en/stable/quickstart/)
- [Como funciona a hospedagem de aplicações web](/posts/hospedagemweb/)
