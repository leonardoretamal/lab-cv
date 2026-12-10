// 01-js-ts/ejercicios/006-closures.mjs
//
// Corre:  node 01-js-ts/ejercicios/006-closures.mjs
//
// TEMA: closures (clausuras).
//
// Una closure es una función que se ACUERDA de las variables del lugar
// donde nació, aunque ese lugar ya haya terminado.
//
//   function saludador(saludo) {
//     return function (nombre) {
//       return saludo + ", " + nombre;   // <-- se acuerda de "saludo"
//     };
//   }
//
//   const hola = saludador("Hola");
//   hola("Ana");   // "Hola, Ana"
//
// Cuando `saludador` termina, la variable `saludo` debería desaparecer.
// Pero la función que devolvió la sigue teniendo: se la llevó en la mochila.
//
// Estructura: PASOS 1-5 · BONUS (difícil, solo closures) · PLUS (closures + arrays)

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
// crearSaludo("Hola") devuelve UNA FUNCIÓN, no un texto.
// Esa función se acuerda de "Hola".
//
// VAS A VER:  OK     paso 1 (saludo fijo)  ->  "Hola, Ana"
// ===========================================================================
function crearSaludo(saludo) {
  return function (nombre) {
    console.log("Respuesta ejercicio 1: ", `${saludo}, ${nombre}`)
    return `${saludo}, ${nombre}`;
  };
}

// ===========================================================================
// PASO 2 — Un sumador a medida.
//
// QUÉ HACER: crearSumador(5) devuelve una función que suma 5 a lo que le pases.
// EJEMPLO:   const suma5 = crearSumador(5);
//            suma5(3)   ->  8
//            suma5(10)  ->  15
//
// PISTA: devuelve  function (x) { return x + n; }
//
// VAS A VER:  OK     paso 2 (sumador)  ->  8
// ===========================================================================
function crearSumador(n) {
  return function suma(s) {
    const value = n + s;
    console.log(`Ejercicio 2 suma: ${n} + ${s} = ${value}`)
    return value;
  }
}

// ===========================================================================
// PASO 3 — Un contador que recuerda.
//
// QUÉ HACER: crearContador() devuelve una función que, cada vez que la llamas,
//            devuelve 1, después 2, después 3...
// EJEMPLO:   const contar = crearContador();
//            contar()  ->  1
//            contar()  ->  2
//
// PISTA: declara  let valor = 0;  ANTES del return, y dentro de la función
//        que devuelves haz  valor = valor + 1;  y devuelve valor.
//
// VAS A VER:  OK     paso 3 (contador)  ->  1
// ===========================================================================
function crearContador() {
  let contador = 0;
  return function contadorFuncion() {
    contador = contador + 1;
    console.log(`Ejercicio 3 contador:${contador}`)
    return contador;
  }
}

// ===========================================================================
// PASO 4 — Dos contadores independientes.
//
// QUÉ HACER: no hay que escribir código nuevo: hay que ENTENDER que cada
//            llamada a crearContador() tiene su propia mochila.
//            Este paso solo usa lo del 3, pero con dos contadores.
//
// VAS A VER:  OK     paso 4 (dos contadores)  ->  [2,1]
// ===========================================================================
function dosContadores() {
  const a = crearContador();
  const b = crearContador();
  a(); // 1
  const segundoDeA = a(); // 2
  const primeroDeB = b(); // 1
  return [segundoDeA, primeroDeB];
}

// ===========================================================================
// PASO 5 — Fábrica de multiplicadores.
//
// QUÉ HACER: crearMultiplicador(3) devuelve una función que multiplica por 3.
// EJEMPLO:   const triple = crearMultiplicador(3);
//            triple(5)  ->  15
//
// VAS A VER:  OK     paso 5 (multiplicador)  ->  15
// ===========================================================================
function crearMultiplicador(n) {
  return function mupltiplicador(b) {
    const value = n * b;
    console.log(`Ejercicio 5 multiplicación: ${n} * ${b} = ${value}`)
    return value;
  }
}

// ===========================================================================
// BONUS (opcional) — difícil, SOLO con closures.
//
// QUÉ HACER: un contador con tope. Cuenta 1, 2, 3... pero al llegar a `max`
//            se queda ahí: no sube más.
// EJEMPLO:   const c = crearContadorConTope(3);
//            c() -> 1   c() -> 2   c() -> 3   c() -> 3   c() -> 3
//
// PISTA: dentro,  if (valor < max) valor = valor + 1;  y devuelve valor.
//
// VAS A VER:  OK     bonus (contador con tope)  ->  [1,2,3,3]
// ===========================================================================
function crearContadorConTope(max) {
  let valor = 0;
  return function () {
    if (valor < max) valor = valor + 1;
    console.log(`valor=${valor} (max=${max})`);
    return valor;
  };
}

// ===========================================================================
// PLUS (opcional) — closures + array: map y reduce.
//
// QUÉ HACER: crearDescuento(10) devuelve una función que a un precio le
//            aplica ese porcentaje de descuento.
//            Después, totalConDescuento usa esa función con map (aplicar a
//            cada precio) y reduce (sumar todo).
// EJEMPLO:   const diez = crearDescuento(10);
//            diez(1000)  ->  900
//            totalConDescuento([1000, 2000], 10)  ->  2700
//
// PISTA: en crearDescuento devuelves  (precio) => precio - (precio * pct / 100)
//        en totalConDescuento:
//            const descuento = crearDescuento(pct);
//            return precios.map(descuento).reduce((a, p) => a + p, 0);
//
// VAS A VER:  OK     plus (closure + map + reduce)  ->  2700
// ===========================================================================
function crearDescuento(pct) {
  return function descuento(precio) {
    const resultado = precio - (precio * pct / 100);
    console.log(`  descuento(${precio}) con ${pct}% -> ${precio} - (${precio} * ${pct} / 100) = ${resultado}`);
    return resultado;
  };
}

function totalConDescuento(precios, pct) {
  const descuento = crearDescuento(pct);
  console.log(`crearDescuento(${pct}) creado`);

  const conDescuento = precios.map((p, i) => {
    const d = descuento(p);
    console.log(`map fila ${i}: precio ${p} -> ${d}`);
    return d;
  });

  const total = conDescuento.reduce((acc, p, i) => {
    const suma = acc + p;
    console.log(`reduce fila ${i}: ${acc} + ${p} = ${suma}`);
    return suma;
  }, 0);

  console.log("totalConDescuento resultado:", total);
  return total;
}

function intentar(fn) {
  try {
    return fn();
  } catch (e) {
    return `ERROR: ${e.message}`;
  }
}

check("paso 1 (saludo fijo)", intentar(() => crearSaludo("Hola")("Ana")), "Hola, Ana");
check("paso 2 (sumador)", intentar(() => crearSumador(5)(3)), 8);
check("paso 3 (contador)", intentar(() => crearContador()()), 1);
check("paso 4 (dos contadores)", intentar(() => dosContadores()), [2, 1]);
check("paso 5 (multiplicador)", intentar(() => crearMultiplicador(3)(5)), 15);

check(
  "bonus (contador con tope)",
  intentar(() => {
    const c = crearContadorConTope(3);
    return [c(), c(), c(), c()];
  }),
  [1, 2, 3, 3],
);

check(
  "plus (closure + map + reduce)",
  intentar(() => totalConDescuento([1000, 2000], 10)),
  2700,
);

console.log(`\n${ok} OK, ${fail} FALLA`);
if (fail === 0) console.log("Escalera completa.");
else console.log("Arregla el primer FALLA y vuelve a correr.");
process.exit(fail ? 1 : 0);
