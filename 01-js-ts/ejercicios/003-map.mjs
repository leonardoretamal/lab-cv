// 01-js-ts/ejercicios/003-map.mjs
//
// Corre:  node 01-js-ts/ejercicios/003-map.mjs
//
// TEMA: map.
//
// reduce devuelve UN valor (un número, un objeto).
// map devuelve UNA LISTA NUEVA, del mismo tamaño, con cada elemento transformado.
//
//   [1, 2, 3].map((x) => x * 10)   ->   [10, 20, 30]
//
// No hay caja que arrastrar: por cada elemento devuelves su reemplazo.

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
// PASO 1 — Duplicar cada número. YA ESTÁ HECHO: léelo y córrelo.
//
//   [1, 2, 3].map((n) => n * 2)  ->  [2, 4, 6]
//
// VAS A VER:  OK     paso 1 (duplicar)  ->  [2,4,6]
// ===========================================================================
function duplicar(numeros) {
  return numeros.map((n, i) => {
    const result = n * 2;
    console.log(`ejercicio 1 fila : ${i} -> ${n} * 2 -> ${result}`);
    return result;
  });
}

// ===========================================================================
// PASO 2 — Sumarle 1 a cada número.
//
// QUÉ HACER: copia el paso 1 y cambia la operación por n + 1.
// EJEMPLO:   sumarUno([1, 2, 3])  ->  [2, 3, 4]
//
// VAS A VER:  OK     paso 2 (sumar uno)  ->  [2,3,4]
// ===========================================================================
function sumarUno(numeros) {
  const suma = numeros.map((valor, indice) => {
    const result = valor + 1;
    console.log(`ejercicio 2 fila : ${indice} -> ${valor} + 1 -> ${result}`);
    return result;
  })
  console.log("Resutado ejercicio 2: ", suma);
  return suma;
}

// ===========================================================================
// PASO 3 — Sacar el nombre de cada persona.
//
// QUÉ HACER: cada elemento es { nombre, edad }. Devuelve solo los nombres.
// EJEMPLO:   nombres([{ nombre: "Ana", edad: 30 }, { nombre: "Luis", edad: 25 }])
//              ->  ["Ana", "Luis"]
//
// PISTA: dentro del map devuelves persona.nombre.
//
// VAS A VER:  OK     paso 3 (nombres)  ->  ["Ana","Luis"]
// ===========================================================================
function nombres(personas) {
  const nombres = personas.map((val, i) => {
    const result = val.nombre;
    console.log(`ejercicio 3 fila : ${i} -> ${result}`);
    return result;
  })
  console.log("Resutado ejercicio 3: ",nombres);
  return nombres;
}

// ===========================================================================
// PASO 4 — Poner todo en mayúsculas.
//
// QUÉ HACER: recibe palabras y devuelve la misma lista en mayúsculas.
// EJEMPLO:   aMayusculas(["hola", "mundo"])  ->  ["HOLA", "MUNDO"]
//
// PISTA: .toUpperCase()
//
// VAS A VER:  OK     paso 4 (mayúsculas)  ->  ["HOLA","MUNDO"]
// ===========================================================================
function aMayusculas(palabras) {
  const mayus = palabras.map((val, i) => {
    const result = val.toUpperCase();
    console.log(`ejercicio 4 fila : ${i} -> ${result}`);
    return result
  })
  console.log("Resutado ejercicio 4: ", mayus);
  return mayus;
}

// ===========================================================================
// PASO 5 — De una lista de productos, quedarte solo con nombre y precio.
//
// QUÉ HACER: cada producto es { nombre, precio, cantidad }.
//            Devuelve objetos nuevos con SOLO nombre y precio.
// EJEMPLO:   resumen([{ nombre: "pan", precio: 1000, cantidad: 2 }])
//              ->  [{ nombre: "pan", precio: 1000 }]
//
// PISTA: dentro del map devuelves un objeto nuevo:
//        ({ nombre: p.nombre, precio: p.precio })
//
// VAS A VER:  OK     paso 5 (resumen)  ->  [{"nombre":"pan","precio":1000}]
// ===========================================================================
function resumen(productos) {
  const resumen = productos.map((val, i) => {
    const result = { nombre: val.nombre, precio: val.precio }
    console.log(`Ejercicio 5 fila: ${i} -> ${JSON.stringify(result)}`)
    return result;
  })
  console.log(`Resultado ejercicio 5: ${JSON.stringify(resumen)}`)
  return resumen;
}

check("paso 1 (duplicar)", duplicar([1, 2, 3]), [2, 4, 6]);
check("paso 2 (sumar uno)", sumarUno([1, 2, 3]), [2, 3, 4]);
check(
  "paso 3 (nombres)",
  nombres([
    { nombre: "Ana", edad: 30 },
    { nombre: "Luis", edad: 25 },
  ]),
  ["Ana", "Luis"],
);
check("paso 4 (mayúsculas)", aMayusculas(["hola", "mundo"]), ["HOLA", "MUNDO"]);
check(
  "paso 5 (resumen)",
  resumen([{ nombre: "pan", precio: 1000, cantidad: 2 },
  { nombre: "leche", precio: 1200, cantidad: 1 }
  ]),
  [{ nombre: "pan", precio: 1000 }, { nombre: "leche", precio: 1200 }],
);

console.log(`\n${ok} OK, ${fail} FALLA`);
if (fail === 0) console.log("Escalera completa.");
else console.log("Arregla el primer FALLA y vuelve a correr.");
process.exit(fail ? 1 : 0);
