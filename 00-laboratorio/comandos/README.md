# Comandos del laboratorio

Cada práctica del curso vive aquí como un script versionado. No se copian comandos
del chat: se leen y se ejecutan.

## Cómo se usa

```bash
cat 00-laboratorio/comandos/leccion-05a-ramas.sh   # leer primero
bash 00-laboratorio/comandos/leccion-05a-ramas.sh  # ejecutar

bash 00-laboratorio/comandos/leccion-05b-rebase.sh
bash 00-laboratorio/comandos/leccion-05c-pr.sh
```

Orden: 05a (rama = puntero, merge) → 05b (rebase + conflicto) → 05c (PR con `gh`).

## Por qué

- No depende del portapapeles (la TUI de OpenCode dentro de Wave pierde la
  selección al repintar, y `$EDITOR` está vacío, así que `session.export` no abre nada).
- Queda en el repo: es evidencia de lo que se corrió y se puede repetir.
- Se puede revisar antes de ejecutar, que es la mitad del aprendizaje.

## Para leer texto largo (lecciones, notas)

```bash
code ~/lab/NOTAS.md
```

VS Code dentro de WSL copia y pega de forma nativa (`Ctrl+C` / `Ctrl+V`).
