#!/usr/bin/env bash
# Lección 0.5a — qué es una rama de verdad (un puntero a un commit).
# Ejecuta:  bash 00-laboratorio/comandos/leccion-05a-ramas.sh
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
echo "Repo: $(pwd)"

if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
  echo "ERROR: árbol de trabajo sucio. Commitea o haz stash antes."
  git status --short
  exit 1
fi

echo
echo "== 1. Dónde está main ahora =="
git switch main
git log --oneline -1

echo
echo "== 2. Crear la rama lab/ramas y commitear ahí =="
git switch -c lab/ramas
echo "esto lo escribi en la rama" > 00-laboratorio/rama.txt
git add 00-laboratorio/rama.txt
git commit -m "docs(lab): archivo creado en la rama"

echo
echo "El archivo de la rama pesa $(wc -c < .git/refs/heads/lab/ramas) bytes. Su contenido es:"
cat .git/refs/heads/lab/ramas
echo "(eso es TODO lo que es una rama: un archivo con un hash)"

echo
echo "== 3. El grafo: la rama avanzó, main se quedó =="
git log --oneline --graph --all -5

echo
echo "== 4. Volver a main: el archivo no existe aquí =="
git switch main
if [ -f 00-laboratorio/rama.txt ]; then
  echo "(inesperado: el archivo está en main)"
else
  echo "00-laboratorio/rama.txt NO existe en main -> crear rama no copió nada, solo movió un puntero"
fi

echo
echo "== 5. Merge con --no-ff (conserva la rama visible) =="
git merge --no-ff lab/ramas -m "merge: integrar lab/ramas"
git log --oneline --graph -3

echo
echo "Padres del último commit (un merge tiene DOS):"
git log --pretty=%p -1

echo
echo "== 6. Borrar la rama ya integrada =="
git branch -d lab/ramas
git branch

echo
echo "Listo. main ya tiene el archivo y la historia muestra la bifurcación."
