# Mondriss

Um MMO pequeno, feito entre amigos: mundo em 3D, personagens em 2D, cinco classes (e dez segundas classes) e muito bicho estranho.
Ainda é um protótipo: nomes, desenhos e números mudam a cada versão. Os desenhos foram feitos com ajuda de IA.

**[Baixar o Mondriss-Instalar.exe](https://github.com/gabrielraeder/mondriss-testes/releases/latest/download/Mondriss-Instalar.exe)**
([o que mudou na versão mais nova](https://github.com/gabrielraeder/mondriss-testes/releases/latest))

**[Abrir o guia do Mondriss](https://mondriss.dogworkstv.com)**: mapas, monstros e o que largam, itens, classes, missões e onde caçar no seu nível.

## O que você precisa

- Windows 10 ou 11, de 64 bits, e uns 350 MB livres para instalar.
- Placa de vídeo, ou vídeo integrado, com DirectX 12 ou Vulkan: quase todo PC de 2015 para cá.
- O [Radmin VPN](https://www.radmin-vpn.com), de graça. O servidor fica no PC do Gabriel, e o jogo chega nele por ali.

## Como jogar

1. **Radmin VPN:** instale, ligue e entre na rede do Gabriel. O nome e a senha dela, pergunte ao Gabriel. Deixe o Radmin ligado
   enquanto joga.
2. **Baixe o [Mondriss-Instalar.exe](https://github.com/gabrielraeder/mondriss-testes/releases/latest/download/Mondriss-Instalar.exe)** e abra.
   O Windows vai desconfiar: veja [o que fazer](#o-windows-vai-desconfiar).
3. Clique em **Instalar**. Ele cria os atalhos e baixa o jogo: são uns 120 MB para baixar e 210 MB no disco, sem pedir administrador. Se a
   internet cair, abra de novo: ele continua de onde parou.
4. Clique em **Jogar**.
5. **Crie a sua conta:** invente um usuário e uma senha, de 6 letras ou mais, e clique em Entrar. A conta nasce na hora. Anote: das próximas
   vezes são os mesmos. Não use uma senha que você já usa em outro lugar.
6. Clique num espaço vazio, dê um nome ao personagem e entre. A Vigia, a da lanterna, está bem à sua frente: comece por ela.

O `GUIA.txt`, na [pasta do jogo](#onde-fica-a-pasta-do-jogo), conta o resto: teclas, classes, mapas, grupo e troca.

O servidor só está no ar quando o Gabriel o abre. Combine com ele antes.

## O Windows vai desconfiar

O jogo não tem assinatura digital, então o Windows não o conhece. Na primeira vez pode aparecer:

- No navegador, um aviso de que o arquivo não é baixado com frequência: abra o menu do aviso e escolha **Manter**.
- Tela azul, "O Windows protegeu o computador": clique em **Mais informações** e em **Executar assim mesmo**.
- "Não foi possível verificar o fornecedor": clique em **Executar**.

Baixe o jogo só desta página.

## Como atualizar

Não precisa fazer nada: abra o Mondriss pelo atalho, e ele baixa só o que mudou antes de liberar o **Jogar**.

**Tem a pasta de um zip antigo?** Abra o instalador, clique em **Trocar pasta** e escolha essa pasta: as suas teclas e opções ficam.

A sua conta e os seus personagens ficam no servidor: não se perdem ao trocar de versão.

**Para tirar o jogo:** Configurações do Windows, **Aplicativos instalados**, Mondriss. Ele pergunta antes de apagar as suas opções e fotos.

## Onde fica a pasta do jogo

Se você não trocou a pasta ao instalar, é a `%LOCALAPPDATA%\Mondriss`: copie isso na barra de endereço de uma pasta do Windows e aperte Enter.

## Não entrou?

| O que aparece | O que fazer |
|---|---|
| "Não foi possível conectar ao servidor" | Veja se o Radmin está ligado e se o PC do Gabriel aparece aceso na rede. Aparece? Então o servidor está fechado: fale com ele |
| "Este jogo é de outra versão que a do servidor" | Feche o jogo e abra o Mondriss de novo: ele se atualiza |
| O Mondriss não acha o jogo ou a atualização na internet | Espere uns minutos e clique em **Tentar de novo**. Se continuar, mande ao Gabriel o `.atualizacao\registro.txt`, da pasta do jogo |
| "O launcher já está aberto" | Procure a janela do Mondriss na barra de tarefas |
| "Senha errada", na primeira vez | O nome já é de alguém, ou o nome ou a senha têm menos de 6 letras. Tente outro |
| "O servidor mostrou outro certificado" | Não entre. Avise o Gabriel |
| Esqueci a senha | O Gabriel põe outra |

## Achou um problema?

[Conte aqui](https://github.com/gabrielraeder/mondriss-testes/issues/new?template=problema.md) ou mande uma mensagem ao Gabriel. Ajuda muito dizer
o que você estava fazendo e em que lugar.

- Se o jogo fechou sozinho, mande o **`Mondriss-erro.txt`**, que fica na pasta do jogo, e o **`Mondriss-problemas.txt`**, se houver. Eles não levam
  senha nem conversa.
- **Print Screen** salva uma imagem da tela em `ScreenShot`, na pasta do jogo.
- **Não mande a pasta `client`:** ela pode guardar a sua senha.
