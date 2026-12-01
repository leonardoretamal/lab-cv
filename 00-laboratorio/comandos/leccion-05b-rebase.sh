#!/usr/bin/env bash
# Lección 0.5 — ramas, rebase y conflicto.
# Ejecuta:  bash 00-laboratorio/comandos/leccion-05-rebase.sh
# Antes de ejecutarlo, léelo:  cat 00-laboratorio/comandos/leccion-05-rebase.sh
#
# Qué hace, en orden:
#   1. Crea un archivo base en main y lo commitea.
#   2. Crea la rama lab/conflicto y cambia la línea 2.
#   3. Vuelve a main y cambia la MISMA línea 2 (simula a tu compañero).
#   4. Rebasa lab/conflicto sobre main: provoca el conflicto, lo muestra,
#      lo resuelve conservando ambos cambios y continúa el rebase.
#   5. Muestra el log con el hash nuevo.
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
echo "Repo: $(pwd)"

if [ -n "$(git status --porcelain --untracked-files=no)" ]; then
  echo "ERROR: tienes cambios sin commitear. Haz commit o stash antes de correr esto."
  git status --short
  exit 1
fi

echo
echo "== 1. Base en main =="
git switch main
cat > 00-laboratorio/conflicto.txt <<'EOF'
linea 1: base
linea 2: base
linea 3: base
EOF
git add 00-laboratorio/conflicto.txt
git commit -m "docs(lab): archivo base para practicar conflictos" || echo "(nada que commitear)"

echo
echo "== 2. Rama lab/conflicto =="
git switch -c lab/conflicto
sed -i 's/linea 2: base/linea 2: cambio desde la rama/' 00-laboratorio/conflicto.txt
git add 00-laboratorio/conflicto.txt
git commit -m "docs(lab): cambiar linea 2 desde la rama"
echo "hash antes del rebase: $(git rev-parse --short HEAD)"

echo
echo "== 3. main avanza por otro lado =="
git switch main
sed -i 's/linea 2: base/linea 2: cambio desde main/' 00-laboratorio/conflicto.txt
git add 00-laboratorio/conflicto.txt
git commit -m "docs(lab): cambiar linea 2 desde main"

echo
echo "== 4. Rebase: aquí debe salir el conflicto =="
git switch lab/conflicto
set +e
git rebase main
rebase_status=$?
set -e

if [ "$rebase_status" -ne 0 ]; then
  echo
  echo "--- archivo en conflicto, con los marcadores ---"
  cat 00-laboratorio/conflicto.txt
  echo "------------------------------------------------"

  # Resolución: quitar solo las 3 líneas de marcadores, conservar ambos lados.
  sed -i '/^<<<<<<< /d; /^=======$/d; /^>>>>>>> /d' 00-laboratorio/conflicto.txt
  git add 00-laboratorio/conflicto.txt
  GIT_EDITOR=true git rebase --continue
else
  echo "(no hubo conflicto: revisa que el archivo existiera antes)"
fi

echo
echo "== 5. Resultado =="
echo "hash después del rebase: $(git rev-parse --short HEAD)   <- debe ser distinto"
echo
cat 00-laboratorio/conflicto.txt
echo
git log --oneline --graph --all
