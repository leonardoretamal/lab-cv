# 03-frontend/angular/001-angular-l1.md

**Corre:**

```bash
cd ~/lab/03-frontend/angular/mi-app
npm start                   # deja el servidor corriendo en http://localhost:4200/
npx ng test --watch=false   # tests
```

**TEMA:** Angular 22 — componente, signals, plantilla, `@if` y CSS.

## CHULETA DE ENTREVISTA

- **Componente:** clase TypeScript con el decorador `@Component` que junta lógica (`app.ts`), vista (`app.html`) y estilos (`app.css`). `selector: 'app-root'` se inserta en la etiqueta `<app-root>` de `index.html`.
- **`signal(valor)`:** caja reactiva. Se lee con `contador()`; se cambia con `set(valor exacto)` o `update((anterior) => nuevo)`.
- **`computed(fn)`:** valor derivado; se recalcula solo cuando cambia el signal que lee. No lleva `set` ni `update`.
- **Angular 22 zoneless:** actualiza la vista cuando cambia un signal leído por la plantilla, cuando hay un evento de plantilla o con `markForCheck()`. `zone.js` parcheaba APIs asíncronas para avisar a Angular cuándo revisar; los proyectos nuevos de Angular 22 ya no lo usan.
- **CSS:** `styles.css` es global; `app.css` es solo del componente. Angular encapsula con `ViewEncapsulation.Emulated` (agrega atributos `_ngcontent-...`). `:host` selecciona el elemento raíz del componente (`<app-root>`).
- **`@if (cond) { ... } @else { ... }`:** control flow integrado; no necesita importar `CommonModule`.
- **`@for (item of lista; track item.id) { ... }`:** repite HTML por cada elemento; `track` le dice a Angular cómo identificar cada uno.

**ARCHIVOS A EDITAR** (dentro de `~/lab/03-frontend/angular/mi-app`):

- `src/app/app.ts`
- `src/app/app.html`
- `src/app/app.css`
- `src/app/app.spec.ts`

**REGLA:** haz los pasos EN ORDEN. Si un paso no muestra lo que dice `VAS A VER`, arregla ese paso antes de pasar al siguiente. Si te trabas, pide **PISTA** en el chat.

---

## PASO 1 — YA ESTÁ HECHO. Léelo y córrelo.

En `src/app/app.ts` viene `title = signal('mi-app')`.
En `src/app/app.html` viene un `<h1>Hello, {{ title() }}</h1>` además del HTML de bienvenida gigante que sobra para nuestro ejercicio.

Levanta el servidor con `npm start` (si ya está corriendo, solo abre `http://localhost:4200/`).

**VAS A VER:** la página de bienvenida de Angular y el texto `Hello, mi-app`.

---

## PASO 2 — Limpiar la plantilla: dejar solo el título.

**QUÉ HACER:** reemplaza TODO el contenido de `src/app/app.html` por:

```html
<h1>{{ title() }}</h1>
```

**EJEMPLO:** si `title` vale `'mi-app'`, la plantilla muestra `mi-app`.

**VAS A VER:** la página queda en blanco salvo un título que dice `mi-app` (ya no aparece el diseño de bienvenida).

---

## PASO 3 — Cambiar el valor del signal `title`.

**QUÉ HACER:** en `src/app/app.ts` cambia `signal('mi-app')` por `signal('Hola, Angular 22')`.

**EJEMPLO:** `title()` ahora devuelve `'Hola, Angular 22'`.

**VAS A VER:** el título de la página dice `Hola, Angular 22`.

---

## PASO 4 — Mostrar un contador con un signal.

**QUÉ HACER:** en la clase `App` agrega `contador = signal(0)` y en `app.html` agrega:

```html
<p>Contador: {{ contador() }}</p>
```

**EJEMPLO:** `{{ contador() }}` lee el valor `0` del signal.

**VAS A VER:** debajo del título aparece `Contador: 0`.

---

## PASO 5 — Sumar 1 con un botón usando `update`.

**QUÉ HACER:** agrega a la clase el método `sumar()` con `this.contador.update((n) => n + 1)` y en `app.html` agrega:

```html
<button (click)="sumar()">+1</button>
```

**EJEMPLO:** clic 1 → `Contador: 1`; clic 2 → `Contador: 2`.

**VAS A VER:** cada clic en `+1` aumenta el número en 1.

---

## PASO 6 — El doble con `computed`.

**QUÉ HACER:** importa `computed` desde `'@angular/core'` en `app.ts`, agrega `doble = computed(() => this.contador() * 2)` y cambia el párrafo del contador por:

```html
<p>Contador: {{ contador() }} (doble: {{ doble() }})</p>
```

**EJEMPLO:** con contador en 2, el doble debe ser 4 sin cambiarlo a mano.

**VAS A VER:** con contador en 2 se lee `Contador: 2 (doble: 4)`.

---

## PASO 7 — Volver a cero con `set` y segundo botón.

**QUÉ HACER:** agrega a la clase el método `volverACero()` con `this.contador.set(0)` (usa `set`, NO `update`) y en `app.html` agrega:

```html
<button (click)="volverACero()">volver a 0</button>
```

**EJEMPLO:** con contador en 3, clic en `volver a 0` → contador 0 y doble 0.

**VAS A VER:** el contador vuelve a `Contador: 0 (doble: 0)`.

---

## PASO 8 — Mensaje condicional con `@if` / `@else`.

**QUÉ HACER:** en `app.html` agrega debajo de los botones:

```html
@if (contador() > 0) {
  <p>Ya hiciste clic.</p>
} @else {
  <p>Todavía no has hecho clic.</p>
}
```

**EJEMPLO:** al cargar (0) → `Todavía no has hecho clic.`; con 1 clic → `Ya hiciste clic.`

**VAS A VER:** el mensaje cambia en el primer clic y vuelve al mensaje inicial cuando aprietas `volver a 0`.

---

## PASO 9 — Estilos propios con `:host`.

**QUÉ HACER:** en `src/app/app.css` (está vacío) escribe una regla para `:host`:

```css
:host {
  display: block;
  padding: 2rem;
  font-family: system-ui, sans-serif;
  text-align: center;
}
```

**EJEMPLO:** `:host` apunta al elemento raíz del componente (`<app-root>`); por eso el padding y el centrado afectan a todo el componente.

**VAS A VER:** el contenido queda centrado, con espacio alrededor y usando la tipografía del sistema.

---

## PASO 10 — Estilos de párrafo y botones.

**QUÉ HACER:** en `src/app/app.css` agrega:

```css
p {
  font-size: 1.1rem;
}

button {
  background: #c2185b;
  color: white;
  border: none;
  border-radius: 10px;
  padding: 0.5rem 1rem;
  margin: 0.25rem;
  cursor: pointer;
}

button:hover {
  background: #8e1245;
}
```

**EJEMPLO:** `:hover` es lo que pasa cuando el mouse está encima del botón.

**VAS A VER:** ambos botones se ven rosados, con texto blanco y bordes redondeados; al pasar el mouse se ponen más oscuros.

---

## PASO 11 — Actualizar el test generado y correrlo.

**QUÉ HACER:** en `src/app/app.spec.ts`, dentro de `'should render title'`, cambia `toContain('Hello, mi-app')` por `toContain('Hola, Angular 22')`. Luego corre:

```bash
npx ng test --watch=false
```

**EJEMPLO:** el test viejo esperaba el texto `Hello, mi-app` del `h1`; ahora el `h1` muestra `Hola, Angular 22`.

**VAS A VER:** la salida termina con **2 tests pasando y 0 fallando**. Pega la salida completa en el chat, no solo un resumen.

---

## BONUS (opcional) — difícil, SOLO del tema de hoy.

**QUÉ HACER:** reemplaza el bloque del mensaje del PASO 8 por uno de tres casos con `@if` / `@else if` / `@else`:

- contador 0 → `Todavía no has hecho clic.`
- contador 1 → `Llevas 1 clic.`
- contador 2 o más → `Llevas {{ contador() }} clics.`

**EJEMPLO:** al cargar: `Todavía no has hecho clic.`; 1 clic: `Llevas 1 clic.`; 2 clics: `Llevas 2 clics.`

**VAS A VER:** el texto cambia bien en los tres casos, con singular y plural correctos y sin erratas.

---

## PLUS (opcional) — combina signals, `computed`, `@if`, `@for` y CSS con clases.

**QUÉ HACER:** crea un `computed` llamado `lista` que devuelva los números del 1 al contador actual; con contador 0 devuelve `[]`.

PISTA:

```ts
lista = computed(() => Array.from({ length: this.contador() }, (_, i) => i + 1));
```

Muéstrala debajo del mensaje con:

```html
@for (n of lista(); track n) {
  <span class="numero">{{ n }}</span>
}
```

Y en `app.css` dale a `.numero`: `color: #c2185b; margin: 0.25rem; font-weight: 700;`.

**EJEMPLO:** contador 0 → no se muestra ningún número; contador 3 → se muestran `1 2 3`.

**VAS A VER:** al sumar con `+1` aparecen 1, 2, 3... debajo del mensaje; al volver a 0 desaparecen todos.

---

## AL TERMINAR, pega en el chat:

1. Contenido final de `src/app/app.ts`.
2. Contenido final de `src/app/app.html`.
3. Contenido final de `src/app/app.css`.
4. La línea que cambiaste en `src/app/app.spec.ts`.
5. Salida completa de `npx ng test --watch=false`.
6. Si hiciste BONUS o PLUS, cuéntalo (o pega cómo quedó).
