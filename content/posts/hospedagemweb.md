---
temas: ["engenharia-de-software"]

date: 2024-07-11T00:15:06-03:00
lastmod: 2026-12-29
showToc: true
tags: ["web", "servidores", "hospedagem", "deploy", "cloud"]
title: "Como funciona a hospedagem de aplicações web"
type: "post"
description: "Acompanhe uma aplicação Flask do domínio ao deploy para entender DNS, proxy reverso, servidores, containers e operação."
cover:
  image: images/artigos/hospedagemweb/capa.webp
  alt: "Desenho isométrico de um navegador ligado a dois servidores por um cabo laranja."
---

{{< anchor "como-funciona-a-hospedagem-de-aplicações-web" >}}

Uma aplicação Flask já roda no seu computador e responde em `http://127.0.0.1:5000`. O próximo passo é fazer com que outra pessoa consiga acessá-la pelo navegador. Para entender o que muda, vamos acompanhar uma requisição a essa mesma aplicação desde o domínio até a resposta e, depois, ver como publicar novas versões.

## O que acontece quando acessamos um site?

Imagine que a aplicação mostra uma lista de tarefas. Quando alguém abre a página, o navegador precisa encontrar o servidor, estabelecer uma conexão e enviar a requisição. O DNS resolve o nome do domínio em um endereço. De posse desse endereço, o navegador envia a requisição ao servidor, que encaminha o pedido à aplicação.

```mermaid
flowchart LR
    Navegador[Navegador]
    DNS[DNS]
    Proxy[Nginx]
    WSGI[Gunicorn]
    Flask[Aplicação Flask]
    Banco[(Banco de dados)]

    Navegador -->|Resolve o domínio| DNS
    Navegador -->|Envia a requisição HTTPS| Proxy
    Proxy --> WSGI
    WSGI --> Flask
    Flask -->|Consulta as tarefas| Banco
```

O DNS participa da resolução do domínio. O tráfego HTTP segue do navegador para o endereço resolvido. No exemplo, o Nginx recebe a conexão pública e repassa a requisição ao Gunicorn. A aplicação Flask executa a lógica, consulta o banco quando necessário e devolve HTML ou JSON. O navegador usa a resposta para exibir a lista.

### Nginx e proxy reverso

Nginx e Apache são exemplos de servidores HTTP que podem receber tráfego na frente da aplicação. Nessa posição, o servidor atua como **proxy reverso**. Ele pode cuidar da conexão HTTPS, servir arquivos estáticos e encaminhar as demais requisições à aplicação.

O Gunicorn tem outro papel nesse exemplo: é o servidor WSGI que executa a aplicação Flask. O servidor iniciado com `flask run` é para desenvolvimento. A [documentação de implantação do Flask](https://flask.palletsprojects.com/en/stable/deploying/) apresenta alternativas para produção e plataformas que já cuidam de parte dessa configuração.

## Onde a aplicação vai rodar?

Você precisa de um ambiente para executar o código e manter os dados disponíveis. Antes de escolher uma máquina, estime o tráfego, o volume de dados e quanto tempo você pode dedicar à operação.

| Opção | O que significa para a aplicação Flask |
| --- | --- |
| Servidor físico próprio | Você controla o hardware e também assume a manutenção da máquina e da rede. |
| VPS ou máquina virtual | Você administra um sistema Linux provisionado por um provedor, sem gerenciar o equipamento físico. |
| Plataforma gerenciada | Você publica o código ou uma imagem, e o provedor assume parte da operação, conforme o serviço escolhido. |

Na nossa VPS, o **frontend** é a interface que o navegador exibe, o **backend** é a aplicação Flask e o **banco de dados** guarda as tarefas. Eles podem começar no mesmo ambiente ou usar serviços separados. Se você optar por uma plataforma gerenciada, parte dessas peças fica atrás da interface de publicação do provedor.

### SSH e acesso ao servidor

Ao operar uma VPS, o SSH é um dos meios de administração remota. Um comando típico é `ssh usuario@ip-do-servidor`, com o usuário e o endereço fornecidos pelo provedor. Em uma instalação própria, planeje como vai manter o acesso administrativo, aplicar atualizações, configurar HTTPS e restringir os serviços que precisam ficar acessíveis pela rede. O banco da lista de tarefas, por exemplo, geralmente precisa aceitar conexões da aplicação.

## Deploy da aplicação

Deploy é colocar uma versão da aplicação em execução no ambiente que atende os usuários. Para a lista de tarefas, o percurso começa com o código versionado e termina quando a versão nova responde a uma requisição real.

1. Identifique a versão a publicar e rode os testes.
2. Instale as dependências ou gere uma imagem do container.
3. Configure o ambiente e a conexão com o banco.
4. Coloque a aplicação em execução e confirme que o proxy consegue alcançá-la.
5. Abra a página pelo domínio e confirme que a lista carrega com os dados esperados.

### Containers e Docker

O Docker permite empacotar o código e suas dependências em uma imagem. Se a aplicação rodar em container, a imagem pode ser criada no pipeline, enviada a um registro e executada na VPS ou na plataforma escolhida. Configurações específicas do ambiente, como o endereço do banco, continuam separadas da imagem. Planeje onde os dados persistem quando um container é substituído.

```mermaid
flowchart LR
    Codigo[Versão no Git] --> Testes[Testes]
    Testes --> Imagem[Imagem da aplicação]
    Imagem --> Registro[Registro de imagens]
    Registro --> Servidor[Ambiente de produção]
    Servidor --> Checagem[Checagem após o deploy]
```

Não é preciso usar containers para publicar uma aplicação Flask. Nesse caso, o pipeline instala as dependências na máquina e atualiza o serviço de outra forma. O conceito de deploy é o mesmo.

### CI/CD

A integração contínua pode rodar os testes a cada mudança. Um pipeline de entrega também pode preparar o pacote ou a imagem e promover a versão para o ambiente adequado. GitHub Actions, GitLab CI e Jenkins são exemplos de ferramentas que ajudam a automatizar essas etapas.

## O que muda quando a aplicação cresce?

Depois de publicar, acompanhe erros, tempo de resposta e uso de recursos antes de escolher uma ferramenta nova. Para a lista de tarefas, a medida depende de onde está o gargalo:

- **Arquivos estáticos:** uma CDN pode atender imagens, CSS e JavaScript mais perto do público.
- **Processamento das requisições:** pode fazer sentido rodar várias instâncias e distribuir o tráfego. Confira se os dados de cada usuário continuam acessíveis ao trocar de instância.
- **Consultas lentas:** investigue o acesso ao banco antes de aumentar o número de instâncias da aplicação.
- **Muitos serviços e containers:** a orquestração com ferramentas como Kubernetes pode ajudar a coordenar as implantações e a operação.

Acompanhe uma requisição do navegador até a aplicação e confira o que acontece quando uma versão muda. Esses dois caminhos ajudam a localizar o próximo problema, seja no domínio, no proxy, no código ou no banco.

{{< anchor "links-úteis" >}}

## Para continuar

- [Configuração de um servidor Apache em máquina virtual](/tutorials/apache/)
- [Docker na prática](/tutorials/docker/) · [Documentação do Docker](https://docs.docker.com/)
- [Deploy em produção na documentação do Flask](https://flask.palletsprojects.com/en/stable/deploying/)
- [Nginx](https://nginx.org/) · [Apache HTTP Server](https://httpd.apache.org/) · [Gunicorn](https://gunicorn.org/)
- [Introdução à web na MDN](https://developer.mozilla.org/pt-BR/)
- [OpenSSH](https://www.openssh.com/) · [PuTTY](https://www.putty.org/)
- [Git](https://git-scm.com/) · [GitHub](https://github.com/)
- Provedores de nuvem: [AWS](https://aws.amazon.com/pt/), [Azure](https://learn.microsoft.com/pt-br/azure/), [Google Cloud](https://cloud.google.com/) e [DigitalOcean](https://www.digitalocean.com/).
