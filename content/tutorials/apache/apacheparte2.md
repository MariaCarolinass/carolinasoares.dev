---
temas: ["docker-e-servidores"]
title: "Praticando configurações de sistema na distribuição Linux Debian"
type: page
showToc: true
description: "Crie contas e grupos no Debian, teste o acesso a diretórios compartilhados e aplique cotas em um disco virtual dedicado."
---

Na [primeira parte](/tutorials/apache/apacheparte1/), instalamos o Debian e colocamos dois sites no ar com o Apache. Agora vamos definir quem pode ler ou escrever em uma pasta compartilhada e limitar quanto espaço cada pessoa pode usar em um disco.

Use uma VM Debian com uma conta que tenha `sudo`. Você pode reaproveitar a VM do Apache. Tire um snapshot antes de começar e mantenha os testes dentro do convidado.

## Crie os usuários e grupos

Vamos manter as contas e os grupos do exercício original. `adduser` cria uma conta local e o diretório pessoal. Ao criar as contas, defina senhas para o laboratório e deixe em branco os campos de contato que não quiser preencher.

```bash
sudo adduser donald
sudo adduser margarida
sudo adduser patinhas
sudo adduser huguinho
sudo adduser zezinho
sudo adduser luizinho

sudo addgroup adultos
sudo addgroup criancas
```

Se `donald` já for a conta criada durante a instalação, aproveite a conta existente. Agora adicione as pessoas aos seus grupos suplementares.

```bash
sudo usermod -aG adultos donald
sudo usermod -aG adultos margarida
sudo usermod -aG adultos patinhas

sudo usermod -aG criancas huguinho
sudo usermod -aG criancas zezinho
sudo usermod -aG criancas luizinho
```

Em `-aG`, o `-a` acrescenta o grupo à lista atual de grupos suplementares. Para conferir os cadastros, consulte `getent` e `id`. Se a pessoa já estiver conectada, faça um novo login antes de testar as permissões naquela sessão.

```bash
getent passwd margarida
getent group adultos
getent group criancas
id margarida
id huguinho
```

A saída de `getent passwd` mostra o identificador da conta, o grupo primário, o diretório pessoal e o shell. `getent group` mostra os grupos e seus membros suplementares. `id` ajuda a conferir os grupos de uma pessoa específica.

A captura do laboratório original mostra `groups`, outro comando que lista os grupos de uma conta. Procure `adultos` na saída de `margarida` e `criancas` na de `huguinho`.

![Terminal com a saída de groups mostrando contas associadas aos grupos adultos e criancas](/images/artigos/apacheparte2/grupos-do-usuario.webp "Fonte: https://github.com/MariaCarolinass/config-sistema-linux-debian/blob/main/imagens/groups.png?raw=true")

## Prepare os diretórios compartilhados

Vamos criar duas pastas em `/srv/compartilhado`. O grupo `adultos` terá acesso exclusivo à sua pasta, além do proprietário e de quem administra o sistema. O grupo `criancas` poderá editar sua pasta, enquanto outros usuários poderão listá-la e atravessá-la.

```bash
sudo install -d -m 0755 -o root -g root /srv/compartilhado
sudo install -d -m 2770 -o root -g adultos /srv/compartilhado/adultos
sudo install -d -m 2775 -o root -g criancas /srv/compartilhado/criancas
ls -ld /srv/compartilhado /srv/compartilhado/{adultos,criancas}
```

| Pasta | Proprietário e grupo | Modo esperado |
| --- | --- | --- |
| `/srv/compartilhado` | `root:root` | `drwxr-xr-x` |
| `adultos` | `root:adultos` | `drwxrws---` |
| `criancas` | `root:criancas` | `drwxrwsr-x` |

Em um diretório, `r` permite listar os nomes, `w` permite criar ou remover entradas quando a pessoa também tem `x`, e `x` permite atravessar o caminho para acessar os itens. É por isso que a pasta pai precisa ser atravessável pelas contas do exercício.

O `2` inicial nos modos `2770` e `2775` ativa o **setgid** do diretório. Arquivos e subdiretórios novos herdam o grupo do diretório pai. As permissões do arquivo ainda dependem do modo com que foi criado e da `umask` da sessão. Para as mensagens compartilhadas abaixo, usamos `umask 0002`, que permite escrita pelo grupo em arquivos comuns criados pelo shell.

Na captura original de `ls -l`, compare as três últimas posições de cada modo. A pasta `adultos` tem `---` para outros usuários, enquanto `criancas` tem `r-x`. A coluna do grupo identifica a quem se aplicam as permissões do meio. No laboratório desta página, a letra `s` aparece nessa coluna de permissões porque os dois diretórios usam setgid.

![Saída de ls -l do laboratório original, mostrando os grupos proprietários e a diferença nas permissões das pastas adultos e criancas](/images/artigos/apacheparte2/permissoes-de-arquivos.webp "Fonte: https://github.com/MariaCarolinass/config-sistema-linux-debian/blob/main/imagens/permissoes.png?raw=true")

## Confira as permissões com as contas certas

Teste com `sudo -u` para executar cada comando como uma pessoa da turma. Executar os testes de acesso como `root` esconderia o efeito das permissões.

```bash
sudo -u margarida sh -c '
  umask 0002
  printf "Aviso para adultos\n" > /srv/compartilhado/adultos/aviso.txt
'

sudo -u huguinho sh -c '
  umask 0002
  printf "Aviso para criancas\n" > /srv/compartilhado/criancas/aviso.txt
'

sudo -u donald cat /srv/compartilhado/adultos/aviso.txt
sudo -u margarida cat /srv/compartilhado/criancas/aviso.txt
```

As duas leituras devem funcionar. Em seguida, teste os acessos que precisam ser recusados.

```bash
sudo -u huguinho ls /srv/compartilhado/adultos
sudo -u margarida touch /srv/compartilhado/criancas/rascunho.txt
```

O primeiro comando deve falhar porque `huguinho` não atravessa a pasta `adultos`. O segundo deve falhar porque `margarida` pode ler e atravessar `criancas`, mas não pode criar entradas nesse diretório. Use `ls -l /srv/compartilhado/criancas/aviso.txt` para conferir que o arquivo criado pertence ao grupo `criancas`.

{{< anchor "definição-de-cotas-de-armazenamento" >}}

## Adicione um disco virtual para as cotas

Permissões lidam com **quem** pode acessar um arquivo. Cotas controlam **quanto** espaço ou quantos arquivos cada conta pode usar em um sistema de arquivos. Vamos usar um segundo disco virtual vazio para o exercício. O disco onde o Debian foi instalado continua com o particionamento da primeira parte.

1. Desligue a VM. No VirtualBox, abra **Configurações → Armazenamento** e adicione um novo disco VDI ao controlador SATA. Um disco dinâmico de 1 GiB basta para este teste.
2. Ligue a VM. Rode os comandos a seguir para identificar o disco novo pelo tamanho, pela ausência de sistema de arquivos e pela falta de um ponto de montagem.
3. Confirme o disco antes de formatar. No exemplo, o novo disco é `/dev/sdb`. Use o caminho que você identificou nessa VM. O comando `mkfs.ext4` substitui o sistema de arquivos do dispositivo indicado.

```bash
findmnt -no SOURCE /
lsblk -o PATH,SIZE,TYPE,FSTYPE,MOUNTPOINTS
```

Se você vir uma partição montada em `/`, `/boot` ou `/home` sob o dispositivo que pretendia usar, volte ao VirtualBox e confira a configuração do segundo disco.

## Formate e monte o sistema de arquivos com cotas

Instale as ferramentas de cota, formate o **disco vazio do exercício** e monte-o em `/srv/cotas-aula`. A opção `quota` leva os metadados das cotas para dentro do ext4. `quotatype=usrquota` prepara as cotas de usuários, e `mount -o usrquota` ativa a aplicação dos limites de usuário.

```bash
sudo apt update
sudo apt install quota
sudo mkfs.ext4 -L aula-cotas -O quota -E quotatype=usrquota /dev/sdb
sudo mkdir -p /srv/cotas-aula
sudo mount -o usrquota /dev/sdb /srv/cotas-aula
findmnt /srv/cotas-aula
sudo quotaon -p -u /srv/cotas-aula
```

`findmnt` deve mostrar o disco de teste montado como ext4, e `quotaon -p` deve indicar que a cota de usuário está ativa. Se a cota aparecer desligada, confira a opção de montagem e veja se `sudo quotaon -u /srv/cotas-aula` ativa o controle. Aplique os limites só depois de verificar esse estado.

{{< anchor "configurando-etcfstab" >}}

### Monte o disco nos próximos boots

Um `mount` manual vale até o sistema desmontar o disco. Para tornar a montagem persistente, obtenha o UUID com `sudo blkid /dev/sdb`. Faça uma cópia de `/etc/fstab` antes de editá-lo e use o UUID real no lugar de `UUID_DO_DISCO` na linha abaixo.

```fstab
UUID=UUID_DO_DISCO  /srv/cotas-aula  ext4  defaults,usrquota,nofail  0  2
```

O UUID identifica o sistema de arquivos mesmo se o nome do dispositivo mudar. `nofail` permite iniciar a VM se o disco de laboratório estiver ausente. Depois de salvar o arquivo, rode `sudo systemctl daemon-reload` para o systemd reler a configuração e `findmnt --verify --verbose` para conferi-la. Após reiniciar, confirme a montagem com `findmnt /srv/cotas-aula`.

## Aplique e verifique um limite

Crie uma pasta para `margarida` dentro do sistema de arquivos montado. A cota por usuário soma o espaço de todos os arquivos que pertencem à conta nesse sistema de arquivos, mesmo quando eles estão em diretórios diferentes.

```bash
sudo install -d -m 0700 -o margarida -g adultos /srv/cotas-aula/margarida
sudo setquota -u margarida 4096 6144 0 0 /srv/cotas-aula
sudo quota -s -u margarida
sudo repquota -s -u /srv/cotas-aula
```

`4096` e `6144` significam 4 MiB e 6 MiB, respectivamente. O **limite suave** pode ser excedido por um período de tolerância. O **limite rígido** impede novas alocações acima do valor estabelecido. Os dois zeros desativam os limites de contagem de arquivos. Use valores pequenos no laboratório para poder verificar o comportamento sem gravar grandes volumes de dados.

A captura original mostra como ler o relatório de `repquota`. Em **Space limits**, o valor em `used` é o espaço já ocupado, e `soft` e `hard` são os dois limites. A imagem usa o disco e os valores do laboratório original. Neste exercício, confira a linha de `margarida` e os limites de 4 MiB e 6 MiB.

![Relatório repquota do laboratório original com as colunas de espaço usado, limite suave e limite rígido para cada usuário](/images/artigos/apacheparte2/relatorio-de-cotas.webp "Fonte: https://github.com/MariaCarolinass/config-sistema-linux-debian/blob/main/imagens/usuarios-criados.png?raw=true")

Faça a primeira escrita como `margarida` e confira se a cota registrou o uso. Depois peça mais 8 MiB. Isso ultrapassa o limite rígido e deve produzir um erro de cota. O segundo comando pode deixar um arquivo parcial.

```bash
sudo -u margarida dd if=/dev/zero of=/srv/cotas-aula/margarida/primeiro.bin \
  bs=1M count=1
sudo quota -s -u margarida
sudo -u margarida dd if=/dev/zero of=/srv/cotas-aula/margarida/segundo.bin \
  bs=1M count=8
```

Ao terminar, apague os arquivos criados pelo teste e confira a redução no relatório de uso.

```bash
sudo -u margarida rm -f /srv/cotas-aula/margarida/primeiro.bin \
  /srv/cotas-aula/margarida/segundo.bin
sudo quota -s -u margarida
```

{{< anchor "referências" >}}

## Para continuar

- [Parte 1 · Configurando o Apache na VM Debian](/tutorials/apache/apacheparte1/)
- [Sumário do laboratório de servidores](/tutorials/apache/)
- [Permissões e modos de arquivo no manual do GNU Coreutils](https://www.gnu.org/software/coreutils/manual/html_node/File-permissions.html)
- [Opções de quota do mke2fs no Debian](https://manpages.debian.org/trixie/e2fsprogs/mke2fs.8.en.html)
- [Referência de setquota no Debian](https://manpages.debian.org/trixie/quota/setquota.8.en.html)
