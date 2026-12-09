// 01-js-ts/ejercicios/004-filter.mjs
//
// Corre:  node 01-js-ts/ejercicios/004-filter.mjs
//
// TEMA: filter.
//
// map transforma todos los elementos.
// filter deja pasar SOLO los que cumplen una condición. La lista puede
// quedar más corta, igual o vacía. El original no se toca.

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
// La función que le pasas devuelve true o false. Si devuelve true, el
// elemento se queda. Si devuelve false, se descarta.
//
//   [1, 2, 3, 4].filter((n) => n > 2)  ->  [3, 4]
//
// VAS A VER:  OK     paso 1 (mayores que 2)  ->  [3,4]
// ===========================================================================
function mayoresQueDos(numeros) {
  const result = numeros.filter((n, i) => {
    const filtro = n > 2;
    console.log(`Ejercicio 1 - fila: ${i} el resultado de ${n} > 2 es: `, filtro)
    return filtro;
  });
  console.log("ejercicio 1 resultado obtenido: ", result);
  return result;
}

// ===========================================================================
// PASO 2 — Quedarse solo con los pares.
//
// QUÉ HACER: copia el paso 1 y cambia la condición por "el número es par".
//            Un número es par si al dividirlo por 2 el resto es 0.
// EJEMPLO:   pares([1, 2, 3, 4, 5, 6])  ->  [2, 4, 6]
//
// PISTA: n % 2 === 0
//
// VAS A VER:  OK     paso 2 (pares)  ->  [2,4,6]
// ===========================================================================
function pares(numeros) {
  const pares = numeros.filter((n, i) => {
    const resultPares = n % 2 === 0;
    console.log(`Ejercicio 2 - fila ${i} - numero ${n} es par ?: `, resultPares);
    return resultPares;
  })
  console.log("Ejercicio 2 resultado obtenido: ", pares);
  return pares;
}

// ===========================================================================
// PASO 3 — Quedarse con las palabras largas.
//
// QUÉ HACER: deja solo las palabras que tengan MÁS de 4 letras.
// EJEMPLO:   largas(["sol", "ventana", "mar", "teclado"])  ->  ["ventana", "teclado"]
//
// PISTA: palabra.length > 4
//
// VAS A VER:  OK     paso 3 (palabras largas)  ->  ["ventana","teclado"]
// ===========================================================================
function largas(palabras) {
  const largas = palabras.filter((n, i) => {
    const resultLargas = n.length > 4;
    console.log(`Ejercicio 3 - fila ${i} - ${n} > 4 ?: `, resultLargas);
    return resultLargas;
  });
  console.log("Ejercicio 3 resultado obtenido: ", largas);
  return largas;
}

// ===========================================================================
// PASO 4 — Quedarse con las personas mayores de edad.
//
// QUÉ HACER: cada persona es { nombre, edad }. Deja solo las de 18 o más.
// EJEMPLO:   mayores([{ nombre: "Ana", edad: 20 }, { nombre: "Luis", edad: 15 }])
//              ->  [{ nombre: "Ana", edad: 20 }]
//
// PISTA: persona.edad >= 18
//
// VAS A VER:  OK     paso 4 (mayores de edad)  ->  [{"nombre":"Ana","edad":20}]
// ===========================================================================
function mayores(personas) {
  const resultMayores = personas.filter((val, i) => {
    const value = val.edad >= 18;
    console.log(`Ejercicio 4 - fila ${i} - ${JSON.stringify(val)} >= 18 ?: `, value);
    return value;
  })
  console.log("Ejercicio 3 resultado obtenido: ", resultMayores);
  return resultMayores;
}

// ===========================================================================
// BONUS (opcional) — filter difícil, SOLO con filter.
//
// QUÉ HACER: deja los productos que cumplen DOS condiciones a la vez:
//            stock mayor que 0  Y  precio de 1000 o más.
//            (Dos condiciones se unen con && )
// EJEMPLO:   carosDisponibles([
//              { nombre: "pan",   precio: 1000, stock: 3 },  // queda
//              { nombre: "leche", precio: 1200, stock: 0 },  // no: sin stock
//              { nombre: "huevo", precio:  800, stock: 5 },  // no: muy barato
//            ])  ->  [{ nombre: "pan", precio: 1000, stock: 3 }]
//
// PISTA: (p) => p.stock > 0 && p.precio >= 1000
//
// VAS A VER:  OK     bonus (dos condiciones)  ->  [{"nombre":"pan",...}]
// ===========================================================================
function carosDisponibles(productos) {
  const result = productos.filter((val, i) => {
    const value = val.stock > 0 && val.precio >= 1000;
    console.log(`Ejercicio BONUS - fila ${i} - ${JSON.stringify(val)} stock > 0 && precio >= 1000 ?: `, value);
    return value
  });
  console.log("Ejercicio BONUS resultado obtenido: ", result);
  return result;
}

// ===========================================================================
// PLUS (opcional) — filter + map + reduce: TODO lo aprendido hasta ahora.
//
// QUÉ HACER: de la lista de productos:
//            1) quédate con los que tienen stock > 0        (filter)
//            2) de esos, saca sus nombres                   (map)
//            3) y calcula el total en dinero (precio*stock) (reduce)
//            Devuelve un objeto: { nombres: [...], total: N }
// EJEMPLO:   resumen([
//              { nombre: "pan",   precio: 1000, stock: 3 },   // 3000
//              { nombre: "leche", precio: 1200, stock: 0 },   // fuera
//              { nombre: "huevo", precio:  800, stock: 5 },   // 4000
//            ])  ->  { nombres: ["pan", "huevo"], total: 7000 }
//
// PISTA: usa una variable intermedia:
//          const conStock = productos.filter(...)
//          const total = conStock.reduce((a, p) => a + p.precio * p.stock, 0)
//          const nombres = conStock.map(...)
//
// VAS A VER:  OK     plus (filter + map + reduce)  ->  {...}
// ===========================================================================
function resumen(productos) {
  const resultFilter = productos.filter((val, i) => {
    const valueFilter = val.stock > 0;
    console.log(`Ejercicio PLUS parte 1 - fila ${i} - ${JSON.stringify(val)} stock > 0: `, valueFilter);
    return valueFilter;
  })
  console.log("Resultado obtenido parte 1 PLUS: ", resultFilter)
  const resultMap = resultFilter.map((val, i) => {
    const valueMap = val.nombre;
    console.log(`Ejercicio PLUS parte 2 - fila ${i} - `, valueMap);
    return valueMap;
  })
  console.log("Resultado obtenido parte 2 PLUS: ", resultMap)
  const resultReduce = resultFilter.reduce((ac, el, i) => {
    const valueReduce = ac + el.precio * el.stock;
    console.log(`Ejercicio PLUS parte 2 - fila ${i} - ${ac} + ${el.precio} * ${el.stock} = `, valueReduce);
    return valueReduce;
  }, 0)
  console.log("Resultado obtenido parte 3 PLUS: ", resultReduce);
  return {
    nombres: resultMap, total: resultReduce
  };
}

check("paso 1 (mayores que 2)", mayoresQueDos([1, 2, 3, 4]), [3, 4]);
console.log("")
check("paso 2 (pares)", pares([1, 2, 3, 4, 5, 6]), [2, 4, 6]);
console.log("")
check("paso 3 (palabras largas)", largas(["sol", "ventana", "mar", "teclado"]), [
  "ventana",
  "teclado",
]);
console.log("")
check(
  "paso 4 (mayores de edad)",
  mayores([
    { nombre: "Ana", edad: 20 },
    { nombre: "Luis", edad: 15 },
  ]),
  [{ nombre: "Ana", edad: 20 }],
);
console.log("")
check(
  "bonus (dos condiciones)",
  carosDisponibles([
    { nombre: "pan", precio: 1000, stock: 3 },
    { nombre: "leche", precio: 1200, stock: 0 },
    { nombre: "huevo", precio: 800, stock: 5 },
  ]),
  [{ nombre: "pan", precio: 1000, stock: 3 }],
);
console.log("")
check(
  "plus (filter + map + reduce)",
  resumen([
    { nombre: "pan", precio: 1000, stock: 3 },
    { nombre: "leche", precio: 1200, stock: 0 },
    { nombre: "huevo", precio: 800, stock: 5 },
  ]),
  { nombres: ["pan", "huevo"], total: 7000 },
);
console.log("")


console.log(`\n${ok} OK, ${fail} FALLA`);
if (fail === 0) console.log("Escalera completa.");
else console.log("Arregla el primer FALLA y vuelve a correr.");
process.exit(fail ? 1 : 0);
