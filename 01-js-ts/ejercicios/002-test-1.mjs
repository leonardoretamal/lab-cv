// 01-js-ts/ejercicios/002-test-1.mjs
//
// TEST TÉCNICO 1 — 15 minutos, sin Copilot, sin mirar los otros archivos.
// Si no terminas uno, déjalo a medias y pasa al siguiente: se corrige igual.
//
// Corre:  node 01-js-ts/ejercicios/002-test-1.mjs
//
// Regla: usa reduce donde tenga sentido. No hay una sola forma correcta,
// pero sí una salida correcta.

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
}

// ===========================================================================
// PROBLEMA 1 (fácil) — Contar vocales.
//
// QUÉ HACER: devuelve cuántas vocales (a, e, i, o, u) tiene la palabra.
//            Las mayúsculas cuentan igual.
// EJEMPLO:   contarVocales("murcielago")  ->  5
//            contarVocales("HOLA")        ->  2
//
// PISTA: palabra.toLowerCase().split("") te da una lista de letras.
//        Y "aeiou".includes(letra) te dice si es vocal.
//
// VAS A VER:  OK     problema 1 (contar vocales)  ->  5
// ===========================================================================
function contarVocales(palabra) {
  return palabra.toLowerCase().split("").reduce((ac, el, i) => {
    const result = "aeiou".includes(el) ? ac + 1 : ac;
    console.log(`ejercicio 1 fila ${i}: ${el} -> ${result}`);
    return result;
  }, 0)
}

// ===========================================================================
// PROBLEMA 2 (medio) — Total del carrito con descuento.
//
// QUÉ HACER: cada producto es { nombre, precio, cantidad }.
//            Si cantidad es 3 o más, ese producto tiene 10 % de descuento.
//            Devuelve el total a pagar.
// EJEMPLO:   totalConDescuento([
//              { nombre: "pan",   precio: 1000, cantidad: 2 },  // 2000
//              { nombre: "leche", precio: 1000, cantidad: 3 },  // 2700 (10 % menos)
//            ])  ->  4700
//
// PISTA: dentro del reduce calculas el subtotal del producto:
//          precio * cantidad  y si cantidad >= 3 lo multiplicas por 0.9
//
// VAS A VER:  OK     problema 2 (total con descuento)  ->  4700
// ===========================================================================
function totalConDescuento(productos) {
  return productos.reduce((ac, el, i) => {
    const result = ac + (el.cantidad >= 3
      ? el.precio * 0.9 * el.cantidad
      : el.precio * el.cantidad);
    console.log(`ejercicio 2 fila ${i}: ${JSON.stringify(el)} -> ${result}`);
    return Math.round(result);
  }, 0);
}

// ===========================================================================
// PROBLEMA 3 (el de la libreta) — Contar palabras ignorando mayúsculas.
//
// QUÉ HACER: devuelve un objeto con cuántas veces aparece cada palabra.
//            "Hola" y "hola" son la misma palabra.
// EJEMPLO:   contarPalabras("Hola mundo hola")  ->  { hola: 2, mundo: 1 }
//
// PISTA: primero frase.toLowerCase().split(" "), después la libreta de siempre.
//
// VAS A VER:  OK     problema 3 (palabras sin mayúsculas)  ->  {"hola":2,"mundo":1}
// ===========================================================================
function contarPalabras(frase) {
  return frase.toLowerCase().split(" ").reduce((ac, el, i) => {
    ac[el] = (ac[el] || 0) + 1;
    console.log(`ejercicio 3 fila ${i}: ${el} -> ${ac[el]}`);
    return ac;
  }, {})
}

check("problema 1 (contar vocales)", contarVocales("murcielago"), 5);
check("problema 1 (mayúsculas)", contarVocales("HOLA"), 2);
check(
  "problema 2 (total con descuento)",
  totalConDescuento([
    { nombre: "pan", precio: 1000, cantidad: 2 },
    { nombre: "leche", precio: 1000, cantidad: 3 },
  ]),
  4700,
);
check("problema 3 (palabras sin mayúsculas)", contarPalabras("Hola mundo hola"), {
  hola: 2,
  mundo: 1,
});

console.log(`\n${ok} OK, ${fail} FALLA`);
process.exit(fail ? 1 : 0);
