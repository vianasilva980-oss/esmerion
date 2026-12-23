#!/usr/bin/env bash
# Gera e publica tudo: Web App e site, APK do Mobile e instaladores do Desktop.   Uso: ./publicar-tudo.sh
set -euo pipefail
cd "$(dirname "$0")"; SITE=$(pwd)
versao(){ sed -nE 's/^ *"version": *"([^"]+)".*/\1/p' "$1" | head -1; }
V=$(versao "../ESMERION DESKTOP/package.json"); VM=$(versao "../ESMERION MOBILE/package.json")
[ "$V" = "$VM" ] || { echo "ERRO: Desktop $V e Mobile $VM. Rode antes: ./mudar-versao.sh NUMERO"; exit 1; }
for N in "notas/desktop-$V.txt" "notas/mobile-$V.txt"; do [ -s "$N" ] || { echo "ERRO: escreva as novidades em $N (uma por linha)."; exit 1; }; done
CONTA=$(gh api user -q .login); [ "${CONTA,,}" = vianasilva980-oss ] || { echo "ERRO: a conta ativa é $CONTA. Rode: gh auth switch --user vianasilva980-oss"; exit 1; }
[ -s ../google-desktop.json ] || { echo "ERRO: falta o google-desktop.json na pasta ESMERION."; exit 1; }; cp ../google-desktop.json "../ESMERION DESKTOP/backend/google-cliente.json"
echo "== Esmerion $V: gerando o Web App =="; (cd "../ESMERION MOBILE" && npm run webapp)
echo "== Gerando o APK =="; (cd "../ESMERION MOBILE" && npm run build && npx cap sync android && cd android && ./gradlew assembleRelease)
echo "== Gerando os instaladores =="; (cd "../ESMERION DESKTOP" && npm run dist:deb && npm run dist:appimage && npm run dist:exe)
echo "== Publicando =="; ./publicar-site.sh; ./publicar-versao.sh mobile; ./publicar-versao.sh desktop
echo; echo "Para instalar neste computador:"; echo "sudo apt install \"$(cd .. && pwd)/ESMERION DESKTOP/dist/esmerion_${V}_amd64.deb\""
