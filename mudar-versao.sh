#!/usr/bin/env bash
# Põe o mesmo número de versão no Desktop e no Mobile.   Uso: ./mudar-versao.sh 1.1.1
set -euo pipefail
cd "$(dirname "$0")"; V=${1:-}
[[ $V =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || { echo "Diga a versão com três números, por exemplo: ./mudar-versao.sh 1.1.1"; exit 1; }
for A in DESKTOP MOBILE; do
  P="../ESMERION $A"; ATUAL=$(sed -nE 's/^ *"version": *"([^"]+)".*/\1/p' "$P/package.json" | head -1)
  [ "$ATUAL" = "$V" ] || [ "$(printf '%s\n' "$ATUAL" "$V" | sort -V | tail -1)" = "$V" ] || { echo "ERRO: o $A já está na $ATUAL, maior que $V."; exit 1; }
done
for A in DESKTOP MOBILE; do
  (cd "../ESMERION $A" && npm version "$V" --no-git-tag-version --allow-same-version --ignore-scripts >/dev/null); N="notas/${A,,}-$V.txt"
  [ -f "$N" ] || { : > "$N"; echo "Escreva as novidades em $N (uma por linha)."; }
done
echo "Desktop e Mobile na versão $V."
