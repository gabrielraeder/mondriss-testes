# Mondriss

Um MMO pequeno, feito entre amigos: mundo em 3D, personagens em 2D, cinco classes e muito bicho estranho.
Ainda é um protótipo: nomes, desenhos e números mudam a cada versão.

**[Baixar a versão mais nova](https://github.com/gabrielraeder/mondriss-testes/releases/latest)**

## O que você precisa

- Windows 10 ou 11, de 64 bits.
- Placa de vídeo, ou vídeo integrado, com DirectX 12 ou Vulkan: quase todo PC de 2015 para cá.
- O [Radmin VPN](https://www.radmin-vpn.com), de graça. O servidor fica no PC do Gabriel, e o jogo chega nele por ali.

## Como jogar

1. **Radmin VPN:** instale, ligue e entre na rede do Gabriel. O nome e a senha dela, pergunte ao Gabriel. Deixe o Radmin ligado
   enquanto joga.
2. **Baixe o jogo** na [página de versões](https://github.com/gabrielraeder/mondriss-testes/releases/latest): em "Assets", o arquivo que
   começa com `NovoJogo-`. Os dois "Source code" não são o jogo.
3. **Extraia:** botão direito no arquivo baixado, "Extrair tudo...". De dentro do zip o jogo não abre.
4. Na pasta extraída, **dois cliques em `Jogar`** (ou `Jogar.bat`).
5. **Crie a sua conta:** invente um usuário e uma senha, de 6 letras ou mais, e clique em Entrar. A conta nasce na hora. Anote: das próximas
   vezes são os mesmos. Não use uma senha que você já usa em outro lugar.
6. Clique num espaço vazio, dê um nome ao personagem e entre. A Vigia, a da lanterna, está bem à sua frente: comece por ela.

O `GUIA.txt`, na pasta do jogo, conta o resto: teclas, classes, mapas, grupo e troca.

O servidor só está no ar quando o Gabriel o abre. Combine com ele antes.

## Se o Windows desconfiar

O jogo não tem assinatura digital, então o Windows não o conhece.

- Tela azul, "O Windows protegeu o computador": clique em **Mais informações** e em **Executar assim mesmo**. Só na primeira vez.
- "Não foi possível verificar o fornecedor": clique em **Executar**.

Baixe o jogo só desta página.

## Como atualizar

1. Baixe a versão nova e extraia numa **pasta nova**.
2. Para manter as suas teclas e opções, copie a pasta `client` da pasta velha para a nova. Se o Windows perguntar, substitua os arquivos.
3. Abra o `Jogar` da pasta nova. Funcionou, pode apagar a velha.

A sua conta e os seus personagens ficam no servidor: não se perdem ao trocar de versão.

## Não entrou?

| O que aparece | O que fazer |
|---|---|
| "Não foi possível conectar ao servidor" | Veja se o Radmin está ligado e se o PC do Gabriel aparece aceso na rede. Aparece? Então o servidor está fechado: fale com ele |
| "Este jogo é de outra versão que a do servidor" | Baixe a versão mais nova |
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
