---
temas: ["docker-e-servidores"]
title: "Configurando um servidor Apache2 em uma máquina virtual"
type: page
showToc: true
description: "Instale Debian no VirtualBox, teste o Apache por NAT e sirva dois sites locais com Virtual Hosts."
---

No [laboratório de servidores](/tutorials/apache/), esta é a primeira parte. Vamos montar uma máquina virtual com Debian e usar o Apache para publicar dois sites locais. O computador que executa o VirtualBox é o **host**. O Debian instalado na máquina virtual é o **convidado**. Identificar em qual dos dois um comando deve ser executado faz diferença, sobretudo na configuração de rede.

{{< anchor "instalação-da-máquina-virtual-virtualbox" >}}
{{< anchor "instalação-da-imagem-do-sistema-operacional-debian" >}}

## Prepare o VirtualBox e a imagem do Debian

Instale o [VirtualBox](https://www.virtualbox.org/wiki/Downloads) no host e baixe a [ISO de instalação pela rede do Debian](https://www.debian.org/distrib/netinst). O exemplo usa Debian 13 em um computador x86-64, com imagem `amd64`. Escolha uma imagem e um virtualizador compatíveis com a arquitetura do seu computador.

No VirtualBox, clique em **Novo** e associe a ISO à VM. Se o assistente oferecer instalação automática, escolha a configuração manual para acompanhar as telas do instalador. A tabela traz uma configuração de partida para este laboratório.

| Recurso | Configuração de exemplo |
| --- | --- |
| Processadores virtuais | 2 |
| Memória | 2 GiB |
| Disco | VDI dinâmico de 20 GiB |
| Adaptador 1 | NAT |

Um disco virtual dinâmico tem um tamanho máximo, mas cresce no host à medida que o convidado grava dados. O NAT permite que o convidado acesse a rede para baixar pacotes. Mais adiante, vamos adicionar uma regra específica para receber conexões do host.

## Instale o Debian na máquina virtual

1. **Inicie pela ISO.** Escolha `Graphical install` ou `Install`. Configure idioma, localização e teclado. A interface gráfica do instalador é opcional.
2. **Configure a rede e o nome da máquina.** Mantenha a configuração automática de rede e dê à VM um nome como `debian-lab`. Você pode deixar o campo de domínio vazio neste laboratório.
3. **Crie a conta administrativa.** Deixe a senha de `root` em branco e crie um usuário comum com sua própria senha. Essa opção do instalador desabilita o login direto de `root` e habilita o uso de `sudo` para o primeiro usuário.
4. **Particione o disco da VM.** Escolha **Assistido → usar o disco inteiro** e confirme que o disco apresentado tem o tamanho configurado para o VDI. A opção **Todos os arquivos em uma partição** atende a esta etapa. A confirmação grava a tabela de partições no disco virtual escolhido.
5. **Instale o sistema.** Use um espelho do Debian, como `deb.debian.org`. Deixe o campo de proxy vazio se sua rede não requerer um. Na seleção de software, mantenha **Utilitários de sistema padrão**. Um ambiente gráfico, como Xfce, é opcional para os testes deste artigo. Siga a etapa de instalação do carregador de inicialização no disco virtual, se o instalador pedir confirmação.
6. **Reinicie.** Retire a ISO da unidade virtual se a máquina voltar ao instalador. Entre com a conta que você criou e confira `cat /etc/os-release`. Deve aparecer o Debian.

Esta tela do laboratório original ajuda a localizar a seleção de software. Ela mostra uma instalação com Xfce. Para seguir pelo terminal, a opção **Utilitários de sistema padrão** é suficiente.

![Tela de seleção de software do instalador, com opções de ambiente gráfico, servidor SSH e utilitários de sistema padrão](/images/artigos/apacheparte2/selecao-de-software.webp "Fonte: https://github.com/MariaCarolinass/config-sistema-linux-debian/blob/main/imagens/softwares.png?raw=true")

{{< anchor "configurando-e-instalando-o-apache2" >}}

## Instale o Apache e teste no convidado

No terminal do Debian, atualize o índice de pacotes, instale o Apache e verifique o serviço.

```bash
sudo apt update
sudo apt install apache2 curl
sudo systemctl enable --now apache2
systemctl is-active apache2
curl -fsS http://127.0.0.1/
```

`systemctl is-active` deve mostrar `active`. O `curl` deve devolver o HTML da página padrão do Apache. Se o serviço não iniciar, use `sudo systemctl status apache2` e `sudo journalctl -u apache2 -n 30 --no-pager` no convidado para ver os últimos erros.

{{< anchor "configuração-de-rede-da-máquina-virtual" >}}

## Acesse a VM pelo navegador do host

Com a VM desligada, abra **Configurações → Rede** no VirtualBox. Mantenha o adaptador 1 em **NAT** e abra a seção **Redirecionamento de portas** nas opções avançadas do adaptador. Use estes campos para criar a regra.

| Campo | Valor |
| --- | --- |
| Nome | Apache |
| Protocolo | TCP |
| IP do host | `127.0.0.1` |
| Porta do host | `8080` |
| IP do convidado | Em branco para o convidado com DHCP do NAT |
| Porta do convidado | `80` |

A regra encaminha conexões da porta `8080` do host para a porta `80` do Debian. O IP `127.0.0.1` restringe a entrada ao próprio host. Se a porta `8080` já estiver ocupada, use outra porta no host e substitua `8080` nos endereços e comandos seguintes.

Inicie a VM. No navegador do **host**, abra [http://127.0.0.1:8080/](http://127.0.0.1:8080/). A página padrão deve ser a mesma que você viu no `curl` do convidado. Se o teste no convidado funciona mas o navegador do host não conecta, confira a regra NAT, a porta do host e se a VM está ligada.

{{< anchor "configurando-dois-sites-no-mesmo-servidor" >}}

## Configure dois Virtual Hosts

Um *Virtual Host* associa um nome a uma configuração. O Apache lê o nome pedido pelo cliente no cabeçalho HTTP `Host` e escolhe o diretório de conteúdo desse site. Os dois sites podem usar a mesma porta porque a escolha é feita pelo nome.

No Debian convidado, crie dois diretórios e duas páginas diferentes, para que seja possível reconhecer de qual site veio a resposta.

```bash
sudo mkdir -p /var/www/site1 /var/www/site2
printf '<!doctype html><meta charset="utf-8"><h1>Site 1</h1>\n' |
  sudo tee /var/www/site1/index.html
printf '<!doctype html><meta charset="utf-8"><h1>Site 2</h1>\n' |
  sudo tee /var/www/site2/index.html
```

Crie `/etc/apache2/sites-available/site1.conf` com `sudo nano /etc/apache2/sites-available/site1.conf`. O `ServerName` é o nome local do site. `DocumentRoot` aponta para o diretório que acabou de ser criado.

```apache
<VirtualHost *:80>
    ServerName site1.test
    DocumentRoot /var/www/site1
</VirtualHost>
```

Agora crie `/etc/apache2/sites-available/site2.conf`.

```apache
<VirtualHost *:80>
    ServerName site2.test
    DocumentRoot /var/www/site2
</VirtualHost>
```

Ative os dois arquivos e teste a sintaxe antes de recarregar o Apache. Se o teste de configuração falhar, corrija a mensagem exibida antes de rodar o `reload`.

```bash
sudo a2ensite site1.conf site2.conf
sudo apache2ctl configtest
sudo systemctl reload apache2
sudo apache2ctl -S
```

O teste deve mostrar `Syntax OK` e `apache2ctl -S` deve listar `site1.test` e `site2.test` na porta `80`. Para confirmar a configuração por etapas, faça primeiro duas requisições no convidado, passando o nome explicitamente.

```bash
curl -fsS -H 'Host: site1.test' http://127.0.0.1/
curl -fsS -H 'Host: site2.test' http://127.0.0.1/
```

A primeira saída deve conter `Site 1` e a segunda, `Site 2`. Se as duas mostrarem a página padrão, confira o `ServerName` do arquivo ativo e o nome que foi enviado. Mudanças só no HTML aparecem ao atualizar a página. O `reload` serve para aplicar mudanças de configuração.

{{< anchor "configurando-arquivo-hosts" >}}

## Teste os nomes no host

Para conferir o redirecionamento sem editar arquivos do host, use `curl --resolve` no host. Cada comando associa um nome a `127.0.0.1` apenas naquela requisição.

```bash
curl -fsS --resolve site1.test:8080:127.0.0.1 http://site1.test:8080/
curl -fsS --resolve site2.test:8080:127.0.0.1 http://site2.test:8080/
```

Se quiser acessar os dois endereços pelo navegador do host, adicione esta linha ao arquivo `hosts` **do host**. No Linux e no macOS, o arquivo fica em `/etc/hosts`. No Windows, use `C:\Windows\System32\drivers\etc\hosts`. Salvar o arquivo requer permissões administrativas.

```text
127.0.0.1 site1.test site2.test
```

Abra `http://site1.test:8080/` e `http://site2.test:8080/`. O nome resolve para o host, a regra NAT encaminha a conexão para a VM e o Apache usa o nome pedido para selecionar o site. Ao encerrar o laboratório, retire a linha dos nomes locais se ela não for mais necessária.

{{< anchor "referências" >}}

## Para continuar

- [Parte 2 · Usuários, grupos, permissões e cotas no Debian](/tutorials/apache/apacheparte2/)
- [Sumário do laboratório de servidores](/tutorials/apache/)
- [Guia de instalação do Debian 13](https://www.debian.org/releases/trixie/amd64/)
- [Rede NAT e redirecionamento de portas no manual do VirtualBox](https://docs.oracle.com/en/virtualization/virtualbox/7.2/user/networkingdetails.html)
- [Exemplos de Virtual Hosts na documentação do Apache](https://httpd.apache.org/docs/2.4/vhosts/examples.html)
