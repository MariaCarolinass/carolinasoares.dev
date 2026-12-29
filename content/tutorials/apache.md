---
temas: ["docker-e-servidores"]
date: 2021-04-16T00:30:17-03:00
description: "Monte um laboratório com Debian no VirtualBox para servir páginas no Apache e praticar a administração de usuários, permissões e armazenamento."
lastmod: 2021-04-16
showToc: false
tags: ["apache", "servidores", "máquina virtual", "sistema operacional", "debian"]
title: "Criando e configurando um servidor em uma máquina virtual"
type: "post"
cover:
  image: images/artigos/apache/capa.webp
  alt: "Notebook com um servidor conectado a uma estação de trabalho"
---

Nesta sequência, vamos separar dois trabalhos que aparecem na administração de servidores. Na primeira parte, montamos uma VM Debian e fazemos o Apache responder a dois nomes de site. Na segunda, organizamos contas, grupos e armazenamento de um laboratório multiusuário.

1. [Configure um servidor Apache em uma VM Debian](/tutorials/apache/apacheparte1/). Instale o Debian no VirtualBox, use NAT com redirecionamento de portas e verifique no computador principal qual página cada nome recebe.
2. [Pratique administração de sistema no Debian](/tutorials/apache/apacheparte2/). Crie usuários e grupos, verifique o acesso a diretórios compartilhados e use um disco virtual extra para aplicar e testar cotas.

Você pode reutilizar a VM da primeira parte. Antes de começar a segunda, tire um snapshot e adicione o disco específico do exercício de cotas. Assim, fica fácil voltar ao ponto em que o servidor web estava pronto.

## Para continuar

- [Como funciona a hospedagem de aplicações web](/posts/hospedagemweb/)
- [Docker na prática](/tutorials/docker/)
