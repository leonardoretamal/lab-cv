// 01-js-ts/ejercicios/005-buscar.mjs
//
// Corre:  node 01-js-ts/ejercicios/005-buscar.mjs
//
// TEMA: find, some, every (y findIndex).
//
//   find   -> devuelve EL PRIMER elemento que cumple la condición (o undefined)
//   some   -> devuelve true si AL MENOS UNO cumple
//   every  -> devuelve true si TODOS cumplen
//   findIndex -> devuelve la POSICIÓN del primero que cumple (o -1)
//
// Los cuatro se detienen apenas ya saben la respuesta. Eso se llama
// "salida temprana" y es la razón de que existan: no hace falta recorrer
// toda la lista.
//
// Estructura del archivo:
//   PASOS 1-5  -> el tema de hoy
//   BONUS      -> difícil, solo del tema de hoy
//   PLUS       -> todo lo aprendido (find + some + filter + reduce)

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
// find devuelve el PRIMER elemento que cumple. Si ninguno cumple, undefined.
//
//   [3, 12, 20].find((n) => n > 10)  ->  12
//
// VAS A VER:  OK     paso 1 (primer mayor que 10)  ->  12
// ===========================================================================
function primerMayor(numeros) {
  const resultPrimerMayor = numeros.find((n) => {
    const value = n > 10;
    return value;
  });
  console.log("Ejercicio 1 existe un numero mayor a 10 ?:", resultPrimerMayor ? "si" : "no");
  return resultPrimerMayor;
}

// ===========================================================================
// PASO 2 — Buscar una persona por nombre.
//
// QUÉ HACER: devuelve el objeto de la persona cuyo nombre coincide.
// EJEMPLO:   buscar([
//              { nombre: "Ana", edad: 20 },
//              { nombre: "Luis", edad: 25 },
//            ], "Luis")  ->  { nombre: "Luis", edad: 25 }
//
// PISTA: personas.find((p) => p.nombre === nombre)
//
// VAS A VER:  OK     paso 2 (buscar por nombre)  ->  {"nombre":"Luis","edad":25}
// ===========================================================================
function buscar(personas, nombre) {
  const result = personas.find((v, i) => {
    const value = v.nombre === nombre;
    console.log(`Ejercicio 2 Existe ${nombre} fila ${i} = `, value ? "si" : "no");
    return value;
  })
  console.log("Resultado ejercicio 2: ", result ? "si" : "no")
  return result;
}

// ===========================================================================
// PASO 3 — ¿Hay algún precio en cero?
//
// QUÉ HACER: devuelve true si AL MENOS UN precio es 0, y false si no.
// EJEMPLO:   hayGratis([100, 0, 50])  ->  true
//            hayGratis([100, 50])     ->  false
//
// PISTA: precios.some((p) => p === 0)
//
// VAS A VER:  OK     paso 3 (algún precio en cero)  ->  true
// ===========================================================================
function hayGratis(precios) {
  const result = precios.some((v, i) => {
    const value = v === 0;
    console.log(`Ejercicio 3 hay algun precio en 0? - fila ${i} `, value ? "si" : "no");
    return value;
  })
  console.log("Resultado ejercicio 3: ", result ? "si" : "no")
  return result;
}

// ===========================================================================
// PASO 4 — ¿Todos son mayores de edad?
//
// QUÉ HACER: devuelve true si TODAS las personas tienen 18 o más.
// EJEMPLO:   todosMayores([{ edad: 20 }, { edad: 30 }])  ->  true
//            todosMayores([{ edad: 20 }, { edad: 15 }])  ->  false
//
// PISTA: personas.every((p) => p.edad >= 18)
//
// VAS A VER:  OK     paso 4 (todos mayores)  ->  true
// ===========================================================================
function todosMayores(personas) {
  const result = personas.every((v, i) => {
    const value = v.edad >= 18;
    console.log(`Ejercicio 4 son todos mayores o iguales a 18 años? - fila ${i} `, value ? "si" : "no");
    return value;
  })
  console.log("Resultado ejercicio 4: ", result ? "si" : "no")
  return result;
}

// ===========================================================================
// PASO 5 — ¿En qué posición está?
//
// QUÉ HACER: devuelve la POSICIÓN del primer precio negativo.
//            Si no hay ninguno, devuelve -1.
// EJEMPLO:   posicionNegativo([10, 20, -5, -8])  ->  2
//            posicionNegativo([10, 20])          ->  -1
//
// PISTA: precios.findIndex((p) => p < 0)
//
// VAS A VER:  OK     paso 5 (posición del negativo)  ->  2
// ===========================================================================
function posicionNegativo(precios) {
  const result = precios.findIndex((v, i) => {
    const value = v < 0;
    console.log(`Ejercicio 5 primer numero negativo? - fila ${i} `, value ? "si" : "no");
    return value;
  })
  console.log("Resultado ejercicio 5: ", result)
  return result;

}

// ===========================================================================
// BONUS (opcional) — difícil, SOLO con some / every.
//
// QUÉ HACER: devuelve true solo si TODOS los productos tienen stock mayor
//            que 0 Y precio menor que 2000. O sea: dos condiciones con every.
// EJEMPLO:   todoDisponibleYBarato([
//              { precio: 1000, stock: 3 },   // cumple
//              { precio: 1500, stock: 1 },   // cumple
//            ])  ->  true
//            todoDisponibleYBarato([
//              { precio: 1000, stock: 3 },
//              { precio: 2500, stock: 1 },   // no cumple: caro
//            ])  ->  false
//
// PISTA: .every((p) => p.stock > 0 && p.precio < 2000)
//
// VAS A VER:  OK     bonus (todos con stock y baratos)  ->  true
// ===========================================================================
function todoDisponibleYBarato(productos) {
  const result = productos.every((v, i) => {
    const value = v.stock > 0 && v.precio < 2000;
    console.log(`Ejercicio BONUS - fila ${i} stock > 0 && precio < 2000`, value ? "si" : "no");
    return value;
  })
  console.log("Resultado BONUS ", result ? "si" : "no")
  return result;
}

// ===========================================================================
// PLUS (opcional) — find + some + filter + reduce: TODO junto.
//
// QUÉ HACER: de la lista de productos:
//            1) hayStock:  true si AL MENOS UNO tiene stock > 0        (some)
//            2) buscado:   el producto cuyo nombre coincide (o undefined) (find)
//            3) total:     la suma de precio * stock de los que tienen
//                          stock > 0                                     (filter + reduce)
//            Devuelve { hayStock, buscado, total }
// EJEMPLO:   informe([
//              { nombre: "pan",   precio: 1000, stock: 3 },
//              { nombre: "leche", precio: 1200, stock: 0 },
//            ], "pan")
//            -> { hayStock: true, buscado: { pan... }, total: 3000 }
//
// PISTA: usa variables intermedias para que se lea:
//          const hayStock = productos.some(...)
//          const buscado  = productos.find(...)
//          const total    = productos.filter(...).reduce(...)
//
// VAS A VER:  OK     plus (find + some + filter + reduce)  ->  {...}
// ===========================================================================
function informe(productos, nombre) {
  // 1) some -> ¿hay al menos uno con stock > 0?
  const hayStock = productos.some((v, i) => {
    const value = v.stock > 0;
    console.log(`Plus p1 -> fila ${i} ${v.nombre} stock=${v.stock} > 0 ?`, value ? "si" : "no");
    return value;
  });
  console.log("Plus p1 hayStock:", hayStock);

  // 2) find -> el producto cuyo nombre coincide (o undefined)
  const buscado = productos.find((v, i) => {
    const value = v.nombre === nombre;
    console.log(`Plus p2 -> fila ${i} ${v.nombre} === ${nombre} ?`, value ? "si" : "no");
    return value;
  });
  console.log("Plus p2 buscado:", buscado);

  // 3) filter (stock > 0) + reduce (precio * stock)
  const total = productos
    .filter((v, i) => {
      const value = v.stock > 0;
      console.log(`Plus p3 -> fila ${i} ${v.nombre} stock=${v.stock} > 0 ?`, value);
      return value;
    })
    .reduce((ac, e, i) => {
      const value = ac + e.precio * e.stock;
      console.log(`Plus p4 -> fila ${i} ${ac} + ${e.precio} * ${e.stock} = ${value}`);
      return value;
    }, 0);

  const resultado = { hayStock, buscado, total };
  console.log("Plus resultado:", resultado);
  return resultado;
}

check("paso 1 (primer mayor que 10)", primerMayor([3, 12, 20]), 12);
check(
  "paso 2 (buscar por nombre)",
  buscar(
    [
      { nombre: "Ana", edad: 20 },
      { nombre: "Luis", edad: 25 },
    ],
    "Luis",
  ),
  { nombre: "Luis", edad: 25 },
);
check("paso 3 (algún precio en cero)", hayGratis([100, 0, 50]), true);
check("paso 3 (ninguno en cero)", hayGratis([100, 50]), false);
check("paso 4 (todos mayores)", todosMayores([{ edad: 20 }, { edad: 30 }]), true);
check("paso 4 (uno menor)", todosMayores([{ edad: 20 }, { edad: 15 }]), false);
check("paso 5 (posición del negativo)", posicionNegativo([10, 20, -5, -8]), 2);
check("bonus (todos con stock y baratos)", todoDisponibleYBarato([
  { precio: 1000, stock: 3 },
  { precio: 1500, stock: 1 },
]), true);
check("bonus (uno caro)", todoDisponibleYBarato([
  { precio: 1000, stock: 3 },
  { precio: 2500, stock: 1 },
]), false);
check(
  "plus (find + some + filter + reduce)",
  informe(
    [
      { nombre: "pan", precio: 1000, stock: 3 },
      { nombre: "leche", precio: 1200, stock: 0 },
    ],
    "pan",
  ),
  {
    hayStock: true,
    buscado: { nombre: "pan", precio: 1000, stock: 3 },
    total: 3000,
  },
);

console.log(`\n${ok} OK, ${fail} FALLA`);
if (fail === 0) console.log("Escalera completa.");
else console.log("Arregla el primer FALLA y vuelve a correr.");
process.exit(fail ? 1 : 0);
