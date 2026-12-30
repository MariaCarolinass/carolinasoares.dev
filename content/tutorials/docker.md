---
temas: ["docker-e-servidores"]
date: 2024-07-20T00:22:39-03:00
lastmod: 2026-05-12
description: "Execute containers, publique uma página local, construa uma imagem e teste persistência, backup e restauração com Docker."
showToc: true
tags: ["docker", "containers", "devops", "servidores"]
title: "Aprenda Docker na prática: containers, imagens, volumes e deploy de aplicações"
type: "post"
cover:
  image: images/artigos/docker/capa.webp
  alt: "Dois contêineres de vidro sobre uma plataforma ligados por tubos a um cilindro de armazenamento separado."
---

Vamos colocar uma página no ar no computador, criar uma imagem própria para o Apache e depois testar o que acontece com um arquivo quando trocamos o container que o escreveu. O laboratório usa nomes começando com `aula-` para que você possa reconhecer os recursos do exercício. Use um ambiente de desenvolvimento e rode os comandos na ordem em que aparecem.

## O que é Docker?

Uma **imagem** reúne os arquivos, as dependências e as instruções necessárias para iniciar uma aplicação. Um **container** é uma instância criada a partir dela. Você pode iniciar vários containers da mesma imagem sem misturar o que cada um escreve na sua camada local.

Em um host Linux, os containers Linux compartilham o kernel do host. Uma máquina virtual inicializa um sistema operacional com seu próprio kernel. No Docker Desktop para macOS e Windows, uma máquina virtual Linux fornece o ambiente onde os containers Linux rodam.

## Instalação do Docker

No Linux, siga o guia do Docker Engine para [Debian](https://docs.docker.com/engine/install/debian/) ou [Ubuntu](https://docs.docker.com/engine/install/ubuntu/). No macOS ou Windows, use o [Docker Desktop](https://docs.docker.com/desktop/). Mantenha o Docker iniciado e trabalhe em um terminal do host. Os comandos com `$PWD` e `read` nos exemplos usam Bash.

{{< anchor "conferindo-a-versão-do-docker" >}}

## Testando a instalação

```bash
docker version
docker run --rm hello-world
```

O primeiro comando deve mostrar as seções `Client` e `Server`. O segundo baixa e executa uma imagem de teste, imprime `Hello from Docker!` e remove o container após a saída. Se a seção `Server` não aparecer, confira se o Docker está iniciado e se sua conta tem acesso ao daemon.

## Containers

Comece com um terminal interativo em Alpine. A opção `-i` mantém a entrada aberta, `-t` cria um terminal e `--rm` remove o container depois de sair.

```bash
docker run --rm -it alpine:3.23 sh
```

Dentro do container, rode `cat /etc/os-release` para confirmar que você está no Alpine e `exit` para voltar ao host.

## Containers em segundo plano

Inicie o Nginx em segundo plano com `-d`. O mapeamento liga a porta `8080` do host à porta `80` do container. O endereço `127.0.0.1` deixa o teste acessível pelo próprio host. Se a porta `8080` já estiver em uso, escolha outra porta no host e ajuste o endereço nos próximos testes.

```bash
docker run -d --name aula-nginx \
  -p 127.0.0.1:8080:80 nginx:alpine

curl -fsS http://127.0.0.1:8080/
docker logs --tail 10 aula-nginx
```

A resposta deve conter a página inicial do Nginx. O navegador fala com o endereço do host, e o Docker encaminha a requisição ao serviço na porta interna.

### Acessando e inspecionando o container

```bash
docker ps
docker port aula-nginx
docker inspect --format '{{.Config.Image}}' aula-nginx
docker exec aula-nginx ls /usr/share/nginx/html
docker top aula-nginx
docker stats --no-stream aula-nginx
```

`docker exec` cria um processo dentro de um container que já está em execução. Para abrir um shell, use `docker exec -it aula-nginx sh` e saia com `exit`. `docker attach` conecta você à entrada e à saída do processo principal. Para praticar em um shell iniciado como processo principal, crie um container separado:

```bash
docker run -dit --name aula-terminal alpine:3.23 sh
docker attach aula-terminal
```

Pressione `Ctrl+P` seguido de `Ctrl+Q` para desconectar o terminal sem encerrar o shell. Use `docker ps` para conferir se `aula-terminal` segue ativo.

### Pause, pare e inicie

```bash
docker pause aula-nginx
docker unpause aula-nginx
docker stop aula-nginx
docker ps -a --filter name=aula-nginx
docker start aula-nginx
curl -fsS http://127.0.0.1:8080/
```

`pause` suspende os processos do container. `stop` pede o encerramento do processo principal e `start` inicia novamente o mesmo container com sua configuração. Use `restart` para juntar a parada e a partida. Se quiser limitar recursos no laboratório Linux, use `docker update --memory 128m --memory-swap 128m --cpus 0.5 aula-nginx` e confira os valores com `docker inspect`. O limite de CPU de `0.5` dá ao container o equivalente à metade de uma CPU, e o suporte a esses limites depende dos recursos do host.

## Volumes e bind mounts

O volume nomeado guarda os dados fora da camada gravável do container. Crie um volume, escreva um arquivo nele com um container e leia o arquivo de outro.

```bash
docker volume create aula-dados

docker run --rm --mount type=volume,src=aula-dados,dst=/dados \
  alpine:3.23 sh -c 'printf "%s\n" "salvo no volume" > /dados/nota.txt'

docker run --rm --mount type=volume,src=aula-dados,dst=/dados,readonly \
  alpine:3.23 cat /dados/nota.txt

docker volume inspect aula-dados
```

O segundo container deve imprimir `salvo no volume`. Ambos foram removidos depois que terminaram, e o volume continua existindo. A opção `readonly` é útil para a etapa que só precisa ler o arquivo.

Um **bind mount** conecta um caminho específico do host ao container. Use quando quiser editar os arquivos locais com seu editor. Crie o diretório antes de montar com `--mount`.

```bash
mkdir -p pagina-local
printf '<h1>Minha pagina local</h1>\n' > pagina-local/index.html

docker run --rm \
  --mount "type=bind,src=$PWD/pagina-local,dst=/pagina,readonly" \
  alpine:3.23 cat /pagina/index.html
```

O resultado deve mostrar o HTML que você acabou de escrever. A pasta `pagina-local` pertence ao host. O volume `aula-dados` é gerenciado pelo Docker.

{{< anchor "backup-de-volumes" >}}

## Backup e restauração de um volume

O volume deste exercício contém um único arquivo e nenhum container escreve nele durante a cópia. Crie o arquivo de backup em uma pasta do host.

```bash
mkdir -p backup
docker run --rm \
  --mount type=volume,src=aula-dados,dst=/dados,readonly \
  --mount "type=bind,src=$PWD/backup,dst=/backup" \
  alpine:3.23 tar -czf /backup/aula-dados.tar.gz -C /dados .

tar -tzf backup/aula-dados.tar.gz
```

Confira se a listagem mostra `./nota.txt`. Para verificar se o arquivo pode ser recuperado, restaure em um volume vazio e leia a nota de novo.

```bash
docker volume create aula-restaurado
docker run --rm \
  --mount type=volume,src=aula-restaurado,dst=/dados \
  --mount "type=bind,src=$PWD/backup,dst=/backup,readonly" \
  alpine:3.23 tar -xzf /backup/aula-dados.tar.gz -C /dados

docker run --rm \
  --mount type=volume,src=aula-restaurado,dst=/dados,readonly \
  alpine:3.23 cat /dados/nota.txt
```

Esse teste confirma que o backup recupera o arquivo do exercício. Para um banco em funcionamento, use o mecanismo de backup do banco ou siga o procedimento de cópia consistente indicado na documentação da aplicação.

{{< anchor "dockerfile-apache" >}}
{{< anchor "build-da-imagem-apache" >}}
{{< anchor "executando-apache" >}}

## Construa uma imagem com Apache

Crie uma pasta `aula-apache`. Dentro dela, salve um arquivo `index.html` com `<h1>Apache no Docker</h1>` e um `Dockerfile` com as instruções abaixo. A imagem oficial `httpd:2.4` já configura o processo do Apache e o diretório de arquivos servidos.

```dockerfile
FROM httpd:2.4
COPY index.html /usr/local/apache2/htdocs/index.html
```

Na mesma pasta, gere a imagem e abra a página na porta `8081` do host.

```bash
docker build -t aula-apache:1.0 .
docker image ls aula-apache
docker image inspect --format '{{.Id}}' aula-apache:1.0
docker run -d --name aula-apache -p 127.0.0.1:8081:80 aula-apache:1.0
curl -fsS http://127.0.0.1:8081/
```

O ponto no `docker build` indica o contexto, que é a pasta na qual está o HTML. `COPY` incorpora o arquivo à imagem. Ao editar o HTML, faça outro build e recrie o container para usar a nova imagem. O resultado de `curl` deve incluir `Apache no Docker`.

## PostgreSQL com Docker

Para comparar com o exemplo do arquivo de texto, crie um volume para o PostgreSQL. Este laboratório usa a imagem `postgres:17`, cujo diretório de dados é `/var/lib/postgresql/data`. Vamos acessar o banco com `docker exec`, dentro do container. Execute estas linhas em Bash e informe uma senha exclusiva para o laboratório quando o terminal pedir.

```bash
docker volume create aula-pg-dados
read -r -s -p "Senha do banco do laboratório: " POSTGRES_PASSWORD
```

Depois de digitar a senha, exporte a variável e inicie o container.

```bash
export POSTGRES_PASSWORD
docker run -d --name aula-postgres \
  --env POSTGRES_PASSWORD \
  --mount type=volume,src=aula-pg-dados,dst=/var/lib/postgresql/data \
  postgres:17

unset POSTGRES_PASSWORD
```

Rode `docker exec aula-postgres pg_isready -h 127.0.0.1 -U postgres`. Se o banco ainda estiver iniciando, espere e repita até ver `accepting connections`. Depois crie a tabela e faça a consulta.

```bash
docker exec aula-postgres psql -v ON_ERROR_STOP=1 -U postgres -d postgres \
  -c 'CREATE TABLE presencas (nome text PRIMARY KEY);' \
  -c "INSERT INTO presencas VALUES ('Lia');" \
  -c 'SELECT nome FROM presencas;'

mkdir -p backup
docker exec aula-postgres pg_dump -U postgres -d postgres \
  > backup/aula-postgres.sql
```

A consulta imprime `Lia`. O dump SQL é um backup lógico das tabelas e dados do banco `postgres`. Se você tiver entrado na pasta `aula-apache` para o build, volte à pasta em que quer guardar a pasta `backup` antes de executar os comandos de backup.

## Docker Hub e registry local

A tag `aula-apache:1.0` identifica a imagem localmente. Se quiser enviá-la a um repositório **seu** no Docker Hub, crie um repositório, autentique-se com `docker login` e troque `usuario` pelo seu namespace.

```bash
docker tag aula-apache:1.0 usuario/aula-apache:1.0
docker push usuario/aula-apache:1.0
```

Para praticar o mesmo fluxo na própria máquina, inicie um registry local e use o endereço dele na tag.

```bash
docker run -d --name aula-registry -p 127.0.0.1:5000:5000 registry:3
docker tag aula-apache:1.0 localhost:5000/aula-apache:1.0
docker push localhost:5000/aula-apache:1.0
docker pull localhost:5000/aula-apache:1.0
```

Nesse exemplo, o registry recebe conexões na interface local. A tag começa com `localhost:5000/` para indicar a qual registry o Docker deve enviar a imagem.

## Removendo recursos não utilizados

Ao terminar, pare os containers que você criou e remova somente os que já pode dispensar. Se pulou alguma etapa, retire da lista o nome do container correspondente. Confira o backup antes de decidir se quer apagar os volumes.

```bash
docker stop aula-nginx aula-terminal aula-apache aula-postgres aula-registry
docker rm -v aula-nginx aula-terminal aula-apache aula-postgres aula-registry
docker volume ls --filter name=aula-
docker system df
```

Em `docker rm -v`, o Docker remove os volumes anônimos associados aos containers indicados. Os volumes nomeados, como `aula-pg-dados`, continuam no daemon. Quando puder descartar os dados deste exercício, use `docker volume rm aula-dados aula-restaurado aula-pg-dados`. Para remover as imagens que você criou e etiquetou, confira as tags com `docker image ls` e remova cada uma com `docker image rm TAG`.

Comandos como `docker system prune` e `docker volume prune` avaliam recursos no daemon inteiro. Podem alcançar recursos parados ou volumes de outros projetos, conforme o comando e as opções. Os nomes do exercício permitem limpar o laboratório sem depender desses comandos gerais.

{{< anchor "referências" >}}

## Para continuar

- [Documentação do Docker Engine](https://docs.docker.com/engine/)
- [Volumes, backup e restauração no Docker](https://docs.docker.com/engine/storage/volumes/)
- [Referência de publicação de portas](https://docs.docker.com/engine/network/port-publishing/)
- [Imagem oficial do PostgreSQL](https://hub.docker.com/_/postgres)
- [Servidor Apache em uma VM Debian](/tutorials/apache/)
