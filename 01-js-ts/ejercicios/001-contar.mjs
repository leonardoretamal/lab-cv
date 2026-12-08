// 01-js-ts/ejercicios/001-contar.mjs
//
// CÓMO SE CORRE:   node 01-js-ts/ejercicios/001-contar.mjs
//
// TEMA: la caja que es una LIBRETA (objeto), como el paso 6 de 000-reduce.
//
// La idea: la caja es un objeto vacío {}. Cada cosa que aparece es una
// etiqueta de la libreta. Si la etiqueta no existe todavía, vale undefined,
// y por eso usamos  (caja[cosa] || 0) + 1.
//
// Vamos de a un escalón. Si el 2 no sale, no mires el 3.

let ok = 0;
let fail = 0;

function show(v) {
  if (v === undefined) return "undefined";
  try {
    return JSON.stringify(v);
  } catch {
    return String(v);
  }
}

function razon(actual, esperado) {
  if (actual === undefined)
    return "la función no devolvió nada. ¿Falta el return, o la caja no se devuelve?";
  if (typeof actual !== typeof esperado)
    return `devolviste un ${typeof actual} y se esperaba un ${typeof esperado}.`;
  if (typeof esperado === "number")
    return "la cuenta no da. Revisa la condición y con qué empieza la caja.";
  if (typeof esperado === "object")
    return "el objeto no coincide. Revisa qué etiquetas creaste y si devolviste la caja.";
  return "revisa el paso a paso con lápiz.";
}

function check(nombre, actual, esperado) {
  if (JSON.stringify(actual) === JSON.stringify(esperado)) {
    console.log(`OK     ${nombre}  ->  ${show(actual)}`);
    ok++;
    return;
  }
  console.log(`FALLA  ${nombre}`);
  console.log(`       esperado:  ${show(esperado)}`);
  console.log(`       obtuviste: ${show(actual)}`);
  console.log(`       por qué:   ${razon(actual, esperado)}`);
  fail++;
}

// ===========================================================================
// PASO 1 — Contar unos. La caja aquí es un NÚMERO, no una libreta todavía.
//
// QUÉ HACER: recorre la lista y devuelve cuántos elementos son iguales a 1.
//            Por cada elemento sumas 1 si es un 1, y 0 si no lo es.
//            Pista: caja + (elemento === 1 ? 1 : 0)
// EJEMPLO:   contarUnos([1, 2, 1, 1])  ->  3
//
// VAS A VER:  OK     paso 1 (contar unos)  ->  3
// ===========================================================================
function contarUnos(lista) {
  return lista.reduce((ac, el, i) => {
    const result = ac + (el === 1 ? 1 : 0);
    console.log(`ejercicio 1 resultadao fila ${i}: ${result}`);
    return result;
  }, 0);
}

// ===========================================================================
// PASO 2 — Lo mismo, pero para cualquier número que le pases.
//
// QUÉ HACER: igual que el 1, cambiando el 1 fijo por el parámetro `buscado`.
// EJEMPLO:   contarNumero([5, 5, 2, 5], 5)  ->  3
//            contarNumero([5, 5, 2, 5], 2)  ->  1
//
// VAS A VER:  OK     paso 2 (contar un número cualquiera)  ->  3
// ===========================================================================
function contarNumero(lista, buscado) {
  return lista.reduce((ac, el, i) => {
    const result = ac + (el === buscado ? 1 : 0);
    console.log(`ejercicio 2 resultadao fila ${i}: ${result}`);
    return result;
  }, 0)
}

// ===========================================================================
// PASO 3 — Ahora sí: la libreta. Contar TODAS las letras de una vez.
//
// QUÉ HACER: la caja empieza en {}.
//            En cada vuelta, a la etiqueta de esa letra le sumas 1.
//            Pista: caja[letra] = (caja[letra] || 0) + 1
//            Y devuelve la caja.
// EJEMPLO:   contarLetras(["a", "b", "a"])  ->  { a: 2, b: 1 }
//
// VAS A VER:  OK     paso 3 (contar letras)  ->  {"a":2,"b":1}
// ===========================================================================
function contarLetras(letras) {
  return letras.reduce((caja, letra, i) => {
    // 1) suma 1 a la etiqueta de esa letra
    // 2) devuelve la caja
    caja[letra] = (caja[letra] || 0) + 1;
    console.log(`ejercicio 3 resultadao fila ${i}: ${caja[letra]}`);
    return caja;
  }, {});
}

// ===========================================================================
// PASO 4 — Contar palabras de una frase.
//
// QUÉ HACER: parte la frase en palabras con frase.split(" ") y aplica
//            exactamente la misma libreta del paso 3.
// EJEMPLO:   contarPalabras("hola mundo hola")  ->  { hola: 2, mundo: 1 }
//
// VAS A VER:  OK     paso 4 (contar palabras)  ->  {"hola":2,"mundo":1}
// ===========================================================================
function contarPalabras(frase) {
  // tu código aquí
  return frase.split(" ").reduce((acc, el, i) => {
    acc[el] = (acc[el] || 0) + 1;
    console.log(`ejercicio 4 resultadao fila ${i}: ${JSON.stringify(acc)}`);
    return acc;
  }, {})
}

// ===========================================================================
// PASO 5 — BONUS: cuántas unidades hay en el carrito.
//
// QUÉ HACER: cada producto tiene cantidad. Suma todas las cantidades.
//            Esto es el paso 3 de 000-reduce (sumar), pero leyendo una
//            propiedad de cada elemento en vez del elemento entero.
// EJEMPLO:   totalUnidades([{ cantidad: 2 }, { cantidad: 3 }])  ->  5
//
// VAS A VER:  OK     paso 5 (unidades del carrito)  ->  5
// ===========================================================================
function totalUnidades(productos) {
  return productos.reduce((acc, el, i) => {
    const result = acc + el.cantidad;
    console.log(`ejercicio 5 resultadao fila ${i}: ${result}`);
    return result;
  }, 0)
}

check("paso 1 (contar unos)", contarUnos([1, 2, 1, 1]), 3);
check("paso 2 (contar un número cualquiera)", contarNumero([5, 5, 2, 5], 5), 3);
check("paso 2 (otro número)", contarNumero([5, 5, 2, 5], 2), 1);
check("paso 3 (contar letras)", contarLetras(["a", "b", "a"]), { a: 2, b: 1 });
check("paso 4 (contar palabras)", contarPalabras("hola mundo hola"), {
  hola: 2,
  mundo: 1,
});
check(
  "paso 5 (unidades del carrito)",
  totalUnidades([{ cantidad: 2 }, { cantidad: 3 }]),
  5,
);

console.log(`\n${ok} OK, ${fail} FALLA`);
if (fail === 0) console.log("Escalera completa: la libreta ya es tuya.");
else console.log("Arregla el primer FALLA y vuelve a correr.");
process.exit(fail ? 1 : 0);
