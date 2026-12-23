# Site do Esmerion

Site estático para o GitHub Pages. Os instaladores ficam no GitHub Releases, e a página **Baixar** lista cada versão sozinha.

> Publique **somente esta pasta**. O código do aplicativo fica fora dela, junto com planilhas pessoais que não podem ir para um repositório público.

## Publicar o site
```bash
gh auth login            # só na primeira vez
gh auth switch --user vianasilva980-oss   # conta do Esmerion
./publicar-site.sh       # ou: ./publicar-site.sh outro-nome
```
O script mostra a conta e o endereço e pede confirmação. Para atualizar o site, rode de novo.

## Publicar tudo de uma vez
O Desktop e o Mobile usam sempre **o mesmo número de versão**.
```bash
./mudar-versao.sh 1.1.1      # muda os dois e cria os arquivos de novidades para você preencher
./publicar-tudo.sh           # gera o Web App, o APK e os instaladores e publica
```

## Publicar uma versão separada
1. Gere os instaladores do Desktop ou o APK do Mobile.
2. Escreva as novidades em `notas/desktop-1.1.1.txt` ou `notas/mobile-1.1.1.txt`, uma por linha.
3. Rode `./publicar-versao.sh desktop` ou `./publicar-versao.sh mobile`.

O script lê a versão do `package.json` e recusa as versões do Desktop até a 1.0.18, que levavam planilhas pessoais.

## Web App
A pasta `app/` é o Esmerion Mobile em versão web. Não edite nada nela. Depois de mudar o Mobile, gere de novo e publique o site:
```bash
cd "../ESMERION MOBILE" && npm run webapp
cd ../SITE && ./publicar-site.sh
```

## Assinar o APK
Crie a chave **uma única vez** e guarde uma cópia dela e da senha em lugar seguro. Sem a mesma chave, ninguém consegue atualizar o aplicativo por cima do antigo.
```bash
keytool -genkeypair -v -keystore ~/esmerion.keystore -alias esmerion -keyalg RSA -keysize 2048 -validity 10000
cd "../ESMERION MOBILE" && npm run build && npx cap sync android
cd android && ./gradlew assembleRelease
```
Quem usa hoje um APK de teste precisa exportar o backup em Ajustes, desinstalar e instalar o novo, porque a assinatura muda.

## Onde mudar cada coisa
| O quê | Arquivo |
|---|---|
| Textos das páginas | `index.html`, `tour.html`, `baixar.html`, `guia.html`, `projeto.html` |
| Passos do tour | `js/tour.js` |
| Cores e tamanhos | `css/site.css` |
| Política de Privacidade | `politica-privacidade/index.html` (igual à do aplicativo) |
| Domínio próprio | configure no GitHub e preencha `REPO` em `js/baixar.js` |
