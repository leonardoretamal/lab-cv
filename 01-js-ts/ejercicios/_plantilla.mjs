// 01-js-ts/ejercicios/_plantilla.mjs
//
// PLANTILLA de todos los ejercicios del curso. Copiar este archivo para
// empezar uno nuevo, no inventar la estructura de memoria.
//
// Reglas que ya están resueltas aquí:
//   - PASOS 1..N del tema, de a un escalón.
//   - BONUS opcional: difícil, solo del tema del día.
//   - PLUS opcional: combina todo lo aprendido hasta ahora.
//   - check() imprime una línea en blanco DESPUÉS de cada resultado.
//   - Cada paso trae QUÉ HACER, EJEMPLO y VAS A VER dentro del archivo.
//
// Corre:  node 01-js-ts/ejercicios/ARCHIVO.mjs

let ok = 0;
let fail = 0;

function check(nombre, actual, esperado) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(esperado);
  if (a === e) {
    console.log(`OK     ${nombre}  ->  ${a}`);
    ok++;
  } else {
    console.log(`FALLA  ${nombre}\n       esperado:  ${e}\n       obtenido: ${a}`);
    fail++;
  }
  console.log("");
}

// ===========================================================================
// PASO 1 — YA ESTÁ HECHO. Léelo y córrelo.
//
// VAS A VER:  OK     paso 1 (...)  ->  ...
// ===========================================================================
function paso1() {
  return null;
}

// ===========================================================================
// PASO 2 — ...
//
// QUÉ HACER: ...
// EJEMPLO:   ...
//
// VAS A VER:  OK     paso 2 (...)  ->  ...
// ===========================================================================
function paso2() {
  // tu código aquí
}

// ===========================================================================
// BONUS (opcional) — difícil, SOLO del tema de hoy.
//
// QUÉ HACER: ...
// EJEMPLO:   ...
//
// VAS A VER:  OK     bonus (...)  ->  ...
// ===========================================================================
function bonus() {
  // tu código aquí
}

// ===========================================================================
// PLUS (opcional) — todo lo aprendido hasta ahora.
//
// QUÉ HACER: ...
// EJEMPLO:   ...
//
// VAS A VER:  OK     plus (...)  ->  ...
// ===========================================================================
function plus() {
  // tu código aquí
}

check("paso 1 (...)", paso1(), null);
check("paso 2 (...)", paso2(), null);
check("bonus (...)", bonus(), null);
check("plus (...)", plus(), null);

console.log(`\n${ok} OK, ${fail} FALLA`);
if (fail === 0) console.log("Escalera completa.");
else console.log("Arregla el primer FALLA y vuelve a correr.");
process.exit(fail ? 1 : 0);
