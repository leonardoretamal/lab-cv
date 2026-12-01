#!/usr/bin/env bash
# Lección 0.5c — el ciclo completo de un PR, sin abrir el navegador (gh CLI).
# Ejecuta:  bash 00-laboratorio/comandos/leccion-05c-pr.sh
#
# Requiere: gh autenticado (ya lo está) y el remoto origin configurado.
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
branch="lab/pr-demo-$(date +%H%M%S)"
echo "Rama de esta corrida: $branch"

echo
echo "== 1. Partir de main actualizado =="
git switch main
git pull --ff-only

echo
echo "== 2. Rama nueva con un cambio =="
git switch -c "$branch"
printf -- "- cambio hecho en %s\n" "$branch" >> 00-laboratorio/pr-demo.txt
git add 00-laboratorio/pr-demo.txt
git commit -m "docs(lab): cambio para el PR de practica"

echo
echo "== 3. Publicar la rama =="
git push -u origin "$branch"

echo
echo "== 4. Abrir el PR =="
gh pr create \
  --base main \
  --head "$branch" \
  --title "docs(lab): PR de practica ($branch)" \
  --body "PR del laboratorio 0.5: rama -> push -> PR -> squash merge -> pull."

echo
echo "== 5. Fusionar con squash y borrar la rama =="
git switch main
gh pr merge "$branch" --squash --delete-branch

echo
echo "== 6. Traer el resultado a local =="
git pull --ff-only

echo
echo "== 7. Resultado: un solo commit nuevo en main, historia lineal =="
git log --oneline --graph -6
