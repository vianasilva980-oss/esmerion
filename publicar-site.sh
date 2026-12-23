#!/usr/bin/env bash
# Publica (ou atualiza) o site no GitHub Pages.   Uso: ./publicar-site.sh [nome-do-repositorio]
set -euo pipefail
cd "$(dirname "$0")"
command -v gh >/dev/null || { echo "Falta o GitHub CLI. Instale com: sudo apt install gh"; exit 1; }
gh auth status >/dev/null 2>&1 || { echo "Entre na sua conta primeiro: gh auth login"; exit 1; }
CERTA=vianasilva980-oss   # conta do GitHub dona do Esmerion
CONTA=$(gh api user -q .login)
[ "${CONTA,,}" = "$CERTA" ] || { echo "A conta ativa é $CONTA, e o Esmerion fica na $CERTA. Rode: gh auth switch --user $CERTA"; exit 1; }
if git remote get-url origin >/dev/null 2>&1; then REPO=$(gh repo view --json nameWithOwner -q .nameWithOwner); else REPO="$CONTA/${1:-esmerion}"; fi
NOME=${REPO#*/}; DONO=${REPO%%/*}
[ "${DONO,,}" = "$CERTA" ] || { echo "Esta pasta ainda está ligada a $REPO, que é de outra conta. Rode: rm -rf .git   e tente de novo."; exit 1; }
 URL="https://${DONO,,}.github.io/$NOME/"
echo "Conta do GitHub: $CONTA"; echo "Repositório público: $REPO"; echo "Endereço do site: $URL"
read -rp "Publicar? (s/N) " R; [[ ${R,,} == s* ]] || { echo "Nada foi publicado."; exit 0; }
# a prévia do link no WhatsApp e nas redes precisa do endereço completo da imagem
sed -i -E "s#(property=\"og:image\" content=\")[^\"]*#\1${URL}img/d-dashboard.webp#" ./*.html
[ -d .git ] || git init -q -b main
git add -A
git diff --cached --quiet || git commit -qm "Site do Esmerion"
if git remote get-url origin >/dev/null 2>&1; then git push -q origin main; else gh repo create "$REPO" --public --source . --push --description "Esmerion: gerenciador financeiro local e offline"; fi
gh api "repos/$REPO/pages" >/dev/null 2>&1 || gh api -X POST "repos/$REPO/pages" -f 'source[branch]=main' -f 'source[path]=/' >/dev/null
echo "Pronto. Em alguns minutos o site abre em $URL"
