// 01-js-ts/ejercicios/007-this.mjs
//
// Corre:  node 01-js-ts/ejercicios/007-this.mjs
//
// TEMA: this.
//
// this = "quién soy cuando me llaman". No depende de dónde escribiste la
// función, sino de CÓMO se llama:
//
//   persona.saludar()   ->  this = persona      (el objeto a la izquierda del punto)
//   const f = persona.saludar;  f()  ->  this = undefined  (la función quedó "suelta")
//   persona.saludar.call(otro)       ->  this = otro  (se lo dices tú)
//   persona.saludar.bind(persona)    ->  devuelve una versión atada a persona
//
// LAS FUNCIONES FLECHA NO TIENEN SU PROPIO this: usan el this de donde nacieron.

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

function intentar(fn) {
  try {
    return fn();
  } catch (e) {
    return `ERROR: ${e.message}`;
  }
}

// ===========================================================================
// PASO 1 — YA ESTÁ HECHO. Léelo y córrelo.
//
// persona.saludar() -> el punto hace que this sea persona.
//
// VAS A VER:  OK     paso 1 (this en un método)  ->  "Hola, Ana"
// ===========================================================================
function crearPersona() {
  return {
    nombre: "Ana",
    edad: 30,
    saludar() {
      const value = `Hola, ${this.nombre}`;
      console.log(`Paso 1: ${value}`)
      return value
    },
    presentarse() {
      // PASO 2: tu código aquí (usa this.nombre y this.edad)
      const value = `Soy ${this.nombre} y tengo ${this.edad} años`
      console.log(`Paso 2: ${value}`)
      return value;
    },
  };
}

// ===========================================================================
// PASO 2 — Presentarse usando this dos veces.
//
// QUÉ HACER: completa presentarse() dentro de crearPersona (arriba).
// EJEMPLO:   crearPersona().presentarse()  ->  "Soy Ana y tengo 30 años"
//
// VAS A VER:  OK     paso 2 (presentarse)  ->  "Soy Ana y tengo 30 años"
// ===========================================================================
function paso2() {
  return crearPersona().presentarse();
}

// ===========================================================================
// PASO 3 — La función suelta pierde el this: atarla con bind.
//
// QUÉ HACER: agarra persona.saludar (sin llamarla), átala a persona con
//            .bind(persona) y llama al resultado.
// EJEMPLO:   const suelta = persona.saludar;   suelta()  -> explota (this = undefined)
//            const atada = suelta.bind(persona); atada() -> "Hola, Ana"
//
// VAS A VER:  OK     paso 3 (bind)  ->  "Hola, Ana"
// ===========================================================================
function paso3() {
  const persona = crearPersona();
  const suelta = persona.saludar;
  const value = suelta.bind(persona);
  return value();
  // tu código aquí: átala y llámala
}

// ===========================================================================
// PASO 4 — Un método con una flecha adentro: la flecha hereda el this.
//
// QUÉ HACER: haz que saludarMasTarde devuelva el saludo usando una función
//            flecha dentro del método (const flecha = () => ...).
//            La flecha usa el this de donde nació = el del método.
// EJEMPLO:   crearPersonaConFlecha().saludarMasTarde()  ->  "Hola, Luis"
//
// VAS A VER:  OK     paso 4 (flecha dentro de método)  ->  "Hola, Luis"
// ===========================================================================
function crearPersonaConFlecha() {
  return {
    nombre: "Luis",
    saludarMasTarde() {
      const flecha = () => `Hola, ${this.nombre}`;   // hereda el this del método
      return flecha();
    },
  };
}

// ===========================================================================
// PASO 5 — call: decirle a this quién es en el momento.
//
// QUÉ HACER: usa persona.saludar.call(otra) para que this sea otra.
// EJEMPLO:   paso5({ nombre: "Eva" })  ->  "Hola, Eva"
//
// VAS A VER:  OK     paso 5 (call)  ->  "Hola, Eva"
// ===========================================================================
function paso5(otra) {
  const persona = crearPersona();
  return persona.saludar.call(otra);   // call: ata this Y ejecuta en un paso
}

// ===========================================================================
// BONUS (opcional) — difícil, solo this.
//
// QUÉ HACER: crea un objeto con una propiedad "saludar" que sea una FUNCIÓN
//            FLECHA, y comprueba que NO puede usar this.nombre.
//            Devuelve ese objeto ya con saludar() ejecutado.
// EJEMPLO:   crearObjetoConFlecha()  ->  "Hola, undefined"
//
// PISTA: una flecha en un objeto NO tiene el this del objeto: hereda el de
//        fuera del objeto (en un .mjs, undefined). Eso es la trampa.
//
// VAS A VER:  OK     bonus (flecha en objeto no usa el this del objeto)  ->  "Hola, undefined"
// ===========================================================================
function crearObjetoConFlecha() {
  const obj = {
    nombre: "Pedro",
    saludar: () => `Hola, ${this?.nombre}`,
    //                        ↑👈 el ?. evita el crash
  };
  return obj.saludar();
}

// ===========================================================================
// PLUS (opcional) — this + reduce: todo lo aprendido junto.
//
// QUÉ HACER: un carrito con productos y un método total() que use this.productos
//            y sume precio * cantidad con reduce.
// EJEMPLO:   crearCarrito().total()  ->  3500   (1000*2 + 500*3)
//
// VAS A VER:  OK     plus (this + reduce)  ->  3500
// ===========================================================================
function crearCarrito() {
  return {
    productos: [
      { precio: 1000, cantidad: 2 },
      { precio: 500, cantidad: 3 },
    ],
    total() {
      return this.productos.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
    },
  };
}

check("paso 1 (this en un método)", intentar(() => crearPersona().saludar()), "Hola, Ana");
check("paso 2 (presentarse)", intentar(() => paso2()), "Soy Ana y tengo 30 años");
check("paso 3 (bind)", intentar(() => paso3()), "Hola, Ana");
check(
  "paso 4 (flecha dentro de método)",
  intentar(() => crearPersonaConFlecha().saludarMasTarde()),
  "Hola, Luis",
);
check("paso 5 (call)", intentar(() => paso5({ nombre: "Eva" })), "Hola, Eva");
check(
  "bonus (flecha en objeto no usa el this del objeto)",
  intentar(() => crearObjetoConFlecha()),
  "Hola, undefined",
);
check("plus (this + reduce)", intentar(() => crearCarrito().total()), 3500);

console.log(`\n${ok} OK, ${fail} FALLA`);
if (fail === 0) console.log("Escalera completa.");
else console.log("Arregla el primer FALLA y vuelve a correr.");
process.exit(fail ? 1 : 0);
