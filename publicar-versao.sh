#!/usr/bin/env bash
# Envia os instaladores para o site (GitHub Releases).   Uso: ./publicar-versao.sh desktop   ou   ./publicar-versao.sh mobile
set -euo pipefail
cd "$(dirname "$0")"; RAIZ=$(cd .. && pwd); APP=${1:-}
falha(){ echo "ERRO: $*" >&2; exit 1; }
versao(){ sed -nE 's/^ *"version": *"([^"]+)".*/\1/p' "$1" | head -1; }
ARQS=()
case "$APP" in
desktop)
  V=$(versao "$RAIZ/ESMERION DESKTOP/package.json"); D="$RAIZ/ESMERION DESKTOP/dist"
  # até a 1.0.18 os instaladores levavam planilhas com lançamentos pessoais
  [ "$(printf '%s\n' 1.0.19 "$V" | sort -V | head -1)" = 1.0.19 ] || falha "a versão $V não pode ser publicada: contém planilhas pessoais. Gere a 1.0.19 ou mais nova."
  for f in "$D/Esmerion-Setup-$V.exe" "$D/esmerion_${V}_amd64.deb" "$D/Esmerion-$V-x86_64.AppImage"; do [ -f "$f" ] && ARQS+=("$f"); done
  [ ${#ARQS[@]} -gt 0 ] || falha "nenhum instalador da versão $V em $D. Gere com: npm run dist:deb e npm run dist:exe"
  for f in "${ARQS[@]}"; do case "$f" in *.deb)
    N=$( { dpkg-deb --fsys-tarfile "$f" | tar -xO --wildcards '*/resources/app.asar' | grep -acE 'planilha-financeira-nova-reorganizada\.xlsx|Gerenciador_Financeiro_Modelo_Inteligente\.xlsx'; } || true)
    [ "${N:-0}" = 0 ] || falha "$(basename "$f") contém planilhas pessoais. Gere de novo com o package.json atual.";; esac; done ;;
mobile)
  V=$(versao "$RAIZ/ESMERION MOBILE/package.json"); D="$RAIZ/ESMERION MOBILE/android/app/build/outputs/apk/release"; CH=${ESMERION_CHAVE:-$HOME/esmerion.keystore}
  [ -f "$D/app-release-unsigned.apk" ] || falha "gere o APK antes, na pasta android: ./gradlew assembleRelease"
  [ -f "$CH" ] || falha "falta a chave de assinatura em $CH. Veja 'Assinar o APK' no LEIA-ME.md."
  BT=$(ls -d "${ANDROID_HOME:-$HOME/Android/Sdk}"/build-tools/* 2>/dev/null | sort -V | tail -1); [ -n "$BT" ] || falha "não achei o build-tools do Android SDK. Defina ANDROID_HOME."
  F="$D/Esmerion-$V.apk"; "$BT/zipalign" -f -p 4 "$D/app-release-unsigned.apk" "$F"; 
  echo "Digite a senha da chave do APK. Ela não aparece na tela enquanto você digita."
  OK=; for T in 1 2 3; do
    "$BT/apksigner" sign --ks "$CH" "$F" 2>/tmp/esmerion-assinar.txt && { OK=1; break; }
    grep -q "password was incorrect" /tmp/esmerion-assinar.txt || { cat /tmp/esmerion-assinar.txt >&2; falha "não consegui assinar o APK."; }
    echo "Senha incorreta (tentativa $T de 3)."
    grep -q "not ASCII" /tmp/esmerion-assinar.txt && echo "Entrou um acento ou caractere especial no que você digitou."
  done
  [ -n "$OK" ] || falha "a senha da chave não conferiu. Nada foi publicado. Rode de novo: ./publicar-versao.sh mobile"
  "$BT/apksigner" verify "$F" >/dev/null 2>&1 || falha "a assinatura do APK não passou na verificação."
  LIDA=$("$BT/aapt2" dump badging "$F" | sed -nE "s/.*versionName='([^']+)'.*/\1/p" | head -1); [ "$LIDA" = "$V" ] || falha "o APK é da versão $LIDA, e o package.json diz $V. Gere o APK de novo."
  ARQS=("$F") ;;
*) falha "diga qual aplicativo: ./publicar-versao.sh desktop  ou  ./publicar-versao.sh mobile" ;;
esac
NOTAS="notas/$APP-$V.txt"; [ -f "$NOTAS" ] || falha "escreva as novidades da versão em $NOTAS (uma por linha)."
git remote get-url origin >/dev/null 2>&1 || falha "publique o site primeiro: ./publicar-site.sh"
CERTA=vianasilva980-oss; CONTA=$(gh api user -q .login)
[ "${CONTA,,}" = "$CERTA" ] || falha "a conta ativa é $CONTA. Rode: gh auth switch --user $CERTA"
REPO=$(gh repo view --json nameWithOwner -q .nameWithOwner); DONO=${REPO%%/*}
[ "${DONO,,}" = "$CERTA" ] || falha "esta pasta está ligada a $REPO, que é de outra conta. Publique o site na conta certa primeiro."
 TAG="$APP-v$V"
echo "Repositório: $REPO"; echo "Versão: $TAG"; printf 'Arquivo: %s\n' "${ARQS[@]##*/}"; echo "Novidades:"; cat "$NOTAS"
read -rp "Publicar para todos baixarem? (s/N) " R; [[ ${R,,} == s* ]] || { echo "Nada foi publicado."; exit 0; }
gh release create "$TAG" "${ARQS[@]}" --repo "$REPO" --title "Esmerion ${APP^} $V" --notes-file "$NOTAS"
echo "Pronto. A versão já aparece na página Baixar do site."
