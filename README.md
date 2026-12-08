Warning: fs was declared with const; use let for reassignable variables.
# Prints da Locadora

Site estatico de tirinhas, publicado pelo GitHub Pages.

## Configuracao inicial

1. Crie um repositorio publico no GitHub e envie todos os arquivos e pastas deste projeto.
2. No repositorio, acesse **Settings > Pages**.
3. Em **Build and deployment**, escolha **GitHub Actions**.
4. Aguarde a execucao de **Publish site to GitHub Pages** na aba **Actions**. O endereco publicado aparecera em **Settings > Pages**.

## Adicionar uma tirinha

Envie o PNG numerado para `imagens/`. Se houver legenda, envie tambem o TXT de mesmo nome. Depois de salvar o envio no GitHub, a automacao gera `imagens/catalogo.json` e publica o site novamente. Nao e preciso editar o catalogo manualmente.

## Observacao

No GitHub Free, o repositorio precisa ser publico para usar o GitHub Pages. Os arquivos do site tambem ficam publicos.
