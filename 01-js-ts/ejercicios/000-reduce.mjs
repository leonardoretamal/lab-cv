// 01-js-ts/ejercicios/000-reduce.mjs
//
// CÓMO SE CORRE:   node 01-js-ts/ejercicios/000-reduce.mjs
//
// Este archivo se explica solo: cada paso dice qué hacer, un ejemplo, y
// exactamente qué línea vas a ver cuando esté bien. No necesitas el chat.
//
// LA IDEA, EN 3 LÍNEAS:
//   reduce recorre un array arrastrando una "caja" (el acumulador).
//   Lo que devuelves en una vuelta es lo que la caja tiene en la siguiente.
//   El segundo argumento (0, "", {}, 1...) es con qué empieza la caja.
//
// OJO: reduce se pregunta en entrevistas. Este archivo es tu chuleta.
// Si en un mes no te sale, vuelve aquí y corre los pasos otra vez.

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

// Explica POR QUÉ falló, sin jerga.
function razon(actual, esperado) {
  if (actual === undefined)
    return "la función no devolvió nada. ¿Te falta el return, o el paso está vacío?";
  if (Array.isArray(esperado) !== Array.isArray(actual))
    return "devolviste otra cosa: se esperaba un array y devolviste algo que no lo es (o al revés).";
  if (typeof actual !== typeof esperado)
    return `devolviste un ${typeof actual} y se esperaba un ${typeof esperado}. Revisa qué tipo queda en la caja.`;
  if (typeof esperado === "number")
    return "la cuenta no da. Revisa con qué valor empieza la caja (0 o 1) y si sumaste o multiplicaste.";
  if (typeof esperado === "string")
    return 'el texto no coincide. Revisa los espacios entre las palabras y el valor inicial ("").';
  if (typeof esperado === "object")
    return "el objeto no coincide. Revisa qué claves estás creando y si devolviste la caja.";
  return "revisa el paso a paso: caja al entrar, elemento, caja al salir.";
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
// PASO 1 — YA ESTÁ HECHO. Solo léelo y corre el archivo.
//
// QUÉ HACE: suma 1 + 2 con reduce.
//   caja = 0  -> 0 + 1 = 1
//   caja = 1  -> 1 + 2 = 3   <- resultado
//
// VAS A VER:  OK     paso 1 (sumar 1+2)  ->  3
// ===========================================================================
function paso1() {
  return [1, 2].reduce((caja, n) => {
    const result = caja + n;
    console.log(result);
    return result;
  }, 0);
}
// 0 es el valor inicial de caja (acumulador), no de n. En la primera vuelta suma caja (0) + primer elemento n (1) = 1. 
// En la segunda vuelta caja ya tiene acumulado el 1 y le suma el siguiente elemento n (2), dando 3 como resultado final.


// ===========================================================================
// PASO 2 — Copiar el paso 1 con otro array.
//
// QUÉ HACER: copia la línea del paso 1 y cambia [1, 2] por [1, 2, 3].
// EJEMPLO:   paso2()  ->  6
//
// VAS A VER:  OK     paso 2 (sumar 1+2+3)  ->  6
// ===========================================================================
function paso2() {
  return [1, 2, 3].reduce((caja, e) => {
    const result = caja + e;
    console.log(result);
    return result;
  }, 0);
}

// ===========================================================================
// PASO 3 — Lo mismo, pero para cualquier array.
//
// QUÉ HACER: igual que el paso 2, pero en vez del array fijo usa el
//            parámetro `numeros`.
// EJEMPLO:   paso3([5, 5, 5])  ->  15
//            paso3([])         ->  0   (por eso la caja empieza en 0)
//
// VAS A VER:  OK     paso 3 (sumar cualquier array)  ->  15
//             OK     paso 3 (array vacío)  ->  0
// ===========================================================================
function paso3(numeros) {
  return numeros.reduce((acumulador, elemento) => {
    const result = acumulador + elemento;
    console.log(result);
    return result
  }, 0);
}

// ===========================================================================
// PASO 4 — Multiplicar.
//
// QUÉ HACER: es el paso 3 con DOS cambios chicos: el 0 pasa a 1, y el + a *.
//            (Si la caja empezara en 0, todo daría 0 para siempre.)
// EJEMPLO:   paso4([2, 3, 4])  ->  24
//
// VAS A VER:  OK     paso 4 (multiplicar)  ->  24
// ===========================================================================
function paso4(numeros) {
  return numeros.reduce((acumulador, elemento) => {
    const result = acumulador * elemento;
    console.log(result);
    return result;
  }, 1);
}

// ===========================================================================
// PASO 5 — Unir textos.
//
// QUÉ HACER: la caja deja de ser un número y pasa a ser texto. Empieza en "".
//            En cada vuelta le agregas la palabra, con un espacio delante
//            salvo en la primera (para que no quede " hola que tal").
// EJEMPLO:   paso5(["hola", "que", "tal"])  ->  "hola que tal"
//
// VAS A VER:  OK     paso 5 (unir palabras)  ->  "hola que tal"
// ===========================================================================
function paso5(palabras) {
  return palabras.reduce(
    (acumulador, elemento) => {
      const result = acumulador === "" ? elemento : acumulador + " " + elemento;
      console.log(result);
      return result;
    },
    "",
  );
}

/* Funciona porque el .reduce() recorre el arreglo uniendo cada palabra en un solo texto,
empezando con un acumulador vacío (""); en la primera vuelta, como el acumulador está vacío,
guarda la primera palabra sin agregar un espacio inicial,
y en las vueltas siguientes va concatenando un espacio en blanco (" ")
seguido de la nueva palabra hasta retornar la frase completa. */

// ===========================================================================
// PASO 6 — Contar repetidos.
//
// QUÉ HACER: la caja ahora es un objeto que empieza en {}. Cada vez que
//            aparece un número, le sumas 1 a su contador.
//            Pista: acumulador[elemento] = (acumulador[elemento] || 0) + 1
//            Y no olvides el return del acumulador.
// EJEMPLO:   paso6([1, 1, 2])  ->  { "1": 2, "2": 1 }
//
// VAS A VER:  OK     paso 6 (contar repetidos)  ->  {"1":2,"2":1}
// ===========================================================================
function paso6(numeros) {
  return numeros.reduce((acumulador, elemento) => {
    acumulador[elemento] = (acumulador[elemento] || 0) + 1;
    console.log(acumulador);
    return acumulador;
  }, {});
}

/* Funciona porque el .reduce() usa un objeto vacío ({}) como acumulador para contar
frecuencias, donde acumulador[elemento] no es un índice de arreglo sino la notación
de corchetes para crear o leer dinámicamente una propiedad dentro del objeto usando
el valor real de cada número como etiqueta; en cada vuelta busca si esa propiedad
ya existe (si no existe, asume 0 gracias al operador ||), le suma 1 y retorna el
objeto actualizado con el conteo final. */

// ===========================================================================
// PASO 7 — EL CARRITO (el que falta).
//
// QUÉ HACER:
//   Recibes una lista de productos. Cada producto es un objeto con 3 datos:
//       { nombre: "pan", precio: 1000, cantidad: 2 }
//   Tienes que devolver UN número: el total a pagar.
//   Cómo se calcula: por cada producto, precio * cantidad, y todo se suma.
//
// EL MISMO EJEMPLO CON NÚMEROS, pasa a paso:
//   producto 1 (pan):    1000 * 2 = 2000   -> caja = 0 + 2000 = 2000
//   producto 2 (leche):   500 * 3 = 1500   -> caja = 2000 + 1500 = 3500
//   resultado: 3500
//
// PISTA: es el paso 3 (sumar), pero en vez de sumar el producto entero,
//        sumas  producto.precio * producto.cantidad.
//        Dentro del reduce escribes algo como:
//            caja + (producto.precio * producto.cantidad)
//
// VAS A VER:  OK     paso 7 (total del carrito)  ->  3500
// ===========================================================================
function paso7(productos) {
  return productos.reduce((ac, el) => {
    const result = ac + (el.precio * el.cantidad);
    console.log(result);
    return result;
  }, 0)
}

check("paso 1 (sumar 1+2)", paso1(), 3);
check("paso 2 (sumar 1+2+3)", paso2(), 6);
check("paso 3 (sumar cualquier array)", paso3([5, 5, 5]), 15);
check("paso 3 (array vacío)", paso3([]), 0);
check("paso 4 (multiplicar)", paso4([2, 3, 4]), 24);
check("paso 5 (unir palabras)", paso5(["hola", "que", "tal"]), "hola que tal");
check("paso 6 (contar repetidos)", paso6([1, 1, 2]), { 1: 2, 2: 1 });
check(
  "paso 7 (total del carrito)",
  paso7([
    { nombre: "pan", precio: 1000, cantidad: 2 },
    { nombre: "leche", precio: 500, cantidad: 3 },
    { nombre: "cecina", precio: 200, cantidad: 4 },
  ]),
  4300,
);

console.log(`\n${ok} OK, ${fail} FALLA`);
if (fail === 0) {
  console.log("Escalera completa. Ahora sí puedes pasar a agrupar e indexar.");
} else {
  console.log("Arregla el primer FALLA y vuelve a correr. Los de abajo no importan todavía.");
}
process.exit(fail ? 1 : 0);
