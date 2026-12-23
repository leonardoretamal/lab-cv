# Plan de entrenamiento — Prueba técnica Angular + Node.js

**Formato confirmado:** live coding de ~1 hora, en tiempo real, con los entrevistadores mirando todo lo que haces.
**Meta:** llegar a 10/10 en un CRUD pequeño full-stack (tareas/productos), pensando en voz alta y con la cabeza fría.
**Fecha de la entrevista:** mañana 2026-12-23. **Stack confirmado:** Node.js + Angular.

## Descripción del puesto (resumen) y foco

Desarrollo de plataformas web, APIs REST (diseño, construcción, integración y documentación), integraciones con plataformas de clientes/proveedores, bases de datos MySQL Server y/o PostgreSQL, pruebas funcionales/técnicas en QA, despliegues, soporte, documentación técnica y mejoras de rendimiento/seguridad. Requisitos: Node.js + Angular, MySQL/PostgreSQL, Linux, APIs REST; deseable Flutter. Ubicación Providencia, teletrabajo con ~2 asistencias presenciales al mes, contrato inicial 3 meses + 3 meses.

**Prioridad para mañana (live coding ~1 h):** CRUD Angular + API Node/Express + PostgreSQL + CORS + validación/errores + pruebas con `curl`/tests + README. Flutter: fuera de prioridad.

## Formato confirmado (selector 2026-12-22)

1. **Test de aprendizaje full-stack, SIN cronómetro**, con `README.md` dentro del test que explica paso a paso qué hacer y qué hace cada parte. Se resuelve en conjunto hasta dejarlo funcionando y entendido. → `12-entrevista/test-aprendizaje-crud/README.md` (en curso, Fase 0 pendiente del alumno).
2. **Test cronometrado de 60 min** estilo entrevista real, después de que el test de aprendizaje esté listo, sin ayuda.

## Sprint de hoy — 2026-12-22 (un día)

Objetivo del día: llegar a construir de punta a punta un CRUD pequeño **Angular + API Node/Express** y poder repetirlo en ≤ 60 minutos. Horario tentativo (se ajusta según lo que tardes en cada test):

| Tramo | Qué hacemos | Resultado esperado |
|---|---|---|
| 11:10–11:45 | **L0** Instalar/verificar Angular, crear `mi-app` y levantarlo | `mi-app` corriendo en `localhost:4200` |
| 11:45–12:35 | **L1** Componente, signals, plantilla, `@if`/`@for`, CSS | Ejercicio `001-angular-l1.md` aprobado |
| 12:35–13:20 | **L3** Servicio + `inject()` + `HttpClient` + loading/error/empty (y `input()`/`output()` si el tiempo alcanza) | Lista conectada a API |
| 13:20–13:50 | Almuerzo / pausa | — |
| 13:50–14:35 | **L4** Formulario reactivo con validaciones (crear/editar) | Crear tarea/producto con validación |
| 14:35–15:15 | **L5** Routing + detalle `:id` + búsqueda y CRUD | Lista → detalle → editar/eliminar |
| 15:15–16:15 | **L6** Node.js + Express 5: API REST CRUD, status, validación, errores, tests | API funcionando con `curl` |
| 16:15–16:30 | Pausa | — |
| 16:30–17:15 | **L7** Conectar Angular con la API Node (CORS, service, errores) | App full-stack funcionando |
| 17:15–17:50 | **L8** Auth compacta: JWT, bcrypt, middleware Bearer, guard/interceptor (explicar + mínimo código) | Flujo explicado y middleware funcionando |
| 17:50–19:00 | **L9** Simulacro completo de 60 min sin ayuda + reporte y repaso de fallas | CRUD en ≤ 60 min |
| 19:00 en adelante | Repaso de chuletas, corregir fallas del simulacro y **dormir** | Mañana solo repaso ligero |

Regla del día: velocidad sí, saltarse la explicación no. Cada lección mantiene **qué es / qué hace / para qué sirve → test en archivo → corrección → preguntas**. No se avanza con un paso roto.

---

## Formato de cada lección (siempre en este orden)

1. **Teoría desde cero:** qué es, qué hace, para qué sirve, modelo mental, sintaxis oficial, errores y trampas de entrevista.
2. **Test práctico corto:** lo haces tú, sin buscar ni usar IA; se corrige con honestidad.
3. **Preguntas de entrevista:** respondes con tus palabras; nota de 0 a 10 + respuesta modelo.
4. **Mini live coding cronometrado** al cerrar cada bloque: repetir el flujo completo hasta que salga en ≤ 60 min.

---

## Qué se pide en Chile (resumen de la investigación)

- **Formatos:** take-home, live coding, quiz y pair debugging. El tuyo es **live coding observado**.
- **Angular:** consumo de API REST con CRUD, componentes y plantillas, formularios reactivos con validaciones, estados de carga/error/vacío, routing, servicios + `HttpClient`, a veces JWT + guard + interceptor, y tests básicos.
- **Node.js:** API REST con Express, CRUD, códigos de estado HTTP, validación de entrada, middleware de errores, JWT + bcrypt, base de datos, separación en capas y tests.
- **Prioridad:** como es live coding, pesa más **terminar un flujo vertical que funcione** que memorizar teoría suelta.

### Plantilla de tiempos para los 60 minutos

| Minutos | Qué hacer |
|---|---|
| 0–5 | Leer el enunciado y preguntar dudas. |
| 5–10 | Plan mínimo y estructura de archivos. |
| 10–40 | Flujo vertical completo: un endpoint + una pantalla funcionando de punta a punta. |
| 40–50 | Probar con `curl` y en el navegador. |
| 50–60 | Tests o pulido mínimo; si no alcanzas, decir con honestidad qué falta. |

**Reglas del live coding:** pensar en voz alta; no quedarse callado más de 3 minutos; si aparece un error, leerlo antes de tocar código; no asumir que la IA está permitida; revisar los textos visibles (erratas también se ven).

---

## Entorno y documentación oficial

- **Angular 22.3.x** (https://angular.dev/installation) pide **Node.js v22.22.3 o superior**. En tu WSL ya tienes Node v22.23.1 y v24.18.0, y Angular CLI 22.3.x.
- Tu proyecto: `~/lab/03-frontend/angular/mi-app`, creado con `ng new mi-app`. Angular 22 crea proyectos **zoneless** por defecto.
- **Node.js** (https://nodejs.org/en/learn/getting-started/introduction-to-nodejs): runtime de JavaScript fuera del navegador; un solo proceso con I/O asíncrono no bloqueante.
- **Express 5** (https://expressjs.com/) para la API de la lección L6.

### Comandos oficiales de instalación (Angular)

```bash
npm install -g @angular/cli
ng new mi-app
cd mi-app
npm start
```

- `npm install -g @angular/cli` instala el CLI de Angular de forma global.
- `ng new mi-app` crea el proyecto (no existe `ng init`; la sintaxis es `ng <comando> <nombre>`).
- `npm start` levanta el servidor de desarrollo en `http://localhost:4200/` y muestra `Watch mode enabled`.
- Alternativa oficial sin instalar el CLI global: `npm init @angular@latest mi-app`.

Docs de Angular que usaremos: [Componentes](https://angular.dev/guide/components), [Signals](https://angular.dev/guide/signals), [Routing](https://angular.dev/guide/routing), [Forms](https://angular.dev/guide/forms), [HTTP Client](https://angular.dev/guide/http), [Testing](https://angular.dev/guide/testing).

---

## Plan de lecciones L0–L9

| Lección | Tema | Entregable / test | Estado |
|---|---|---|---|
| **L0** | Instalar Angular desde 0: qué es Angular, CLI, `ng new`, `npm start`. | Proyecto `mi-app` creado por ti y corriendo en `localhost:4200`. | **Cerrada** (2026-12-22): `mi-app` instalado y corriendo en `localhost:4200` con `npm start`; `lw` fue un typo sin efecto. |
| **L1** | Componente, plantilla, bindings, `signal`/`computed`, `@if`/`@for`, detección de cambios en Angular 22 zoneless, CSS de componente y encapsulación. | Contador con doble, botón de volver a 0, CSS, test actualizado y preguntas de entrevista. | **Cerrada** (2026-12-22): código 10/10, tests 2/2; oral flojo (1/10, 5/10, 0/10): repasar componente, zoneless/`zone.js`, encapsulación/`:host`. |
| **L2** | Componentes hijos y comunicación: `input()`/`output()`, eventos. | Lista de tareas con componente hijo que avisa cambios al padre. | Pendiente. |
| **L3** | Servicios, `inject()` y `HttpClient`: obtener datos, estados loading/error/empty. | Listar productos desde una API con los tres estados bien manejados. | Pendiente. |
| **L4** | Formularios reactivos con validaciones: crear y editar. | Formulario de tarea/producto que valida y muestra errores. | Pendiente. |
| **L5** | Routing y detalle con parámetro (`:id`), CRUD + búsqueda. | Lista → detalle + crear/editar/eliminar; mini challenge de 45 min. | Pendiente. |
| **L6** | Node.js desde cero: event loop, Express 5, API REST CRUD, códigos de estado, validación, middleware de errores, capas mínimas, tests. | API REST de tareas con `curl`: 200/201/204/400/404 y errores centralizados. | Pendiente. |
| **L7** | Conectar Angular con la API Node: CORS, servicio, manejo de errores. | La app Angular lista y crea tareas contra la API Node. | Pendiente. |
| **L8** | Auth en versión compacta: JWT, bcrypt, middleware Bearer, guard e interceptor en Angular. | Explicar el flujo completo y un middleware que valide token. | Pendiente. |
| **L9** | Simulacro completo de 60 min sin ayuda (tutor como entrevistador), reporte honesto y segunda ronda del otro stack. | App full-stack pequeña terminada o con resumen honesto de lo que falta. | Pendiente. |

---

## Test de aprendizaje 2 — más fácil (2026-12-23)

Antes del test cronometrado, práctica extra más simple en `12-entrevista/test-aprendizaje-2-facil/README.md`:

- [ ] Fase 0 — crear `api-pendientes` y `web-pendientes`.
- [ ] Fase 1 — backend GET/POST/DELETE de `pendientes` (tabla id, titulo) + curl/Postman.
- [ ] Fase 2 — README backend + 4 tests `node --test`.
- [ ] Fase 3 — Angular servicio `pendientes.ts` + spec (3 tests).
- [ ] Fase 4 — `app.ts`, `app.html`, `app.css`, `app.spec.ts`; flujo listar/agregar/eliminar y estado de error.
- [ ] Fase 5 — README final y 10 preguntas de entrevista.
- [ ] Después: test cronometrado de 60 min.

## Progreso test de aprendizaje (2026-12-22)

- [x] **Fase 0** — Entorno y proyectos: Node v22.23.1, Angular CLI 22.3.2, `pg-lab` accepting, `api-tareas` y `web-tareas` creados. Faltó pegar `npm start` de `web-tareas` y `ls -la` de `api-tareas` (se pidió para cerrar).
  - Oral Fase 0: backend 5/10, API REST 7/10, CORS 5/10 (correcciones dadas).
- [x] **Fase 1** — Backend API REST Express 5 + PostgreSQL completa: `db.js`, `app.js`, `server.js`; curl 200/201/200/200/400/404/204 verificados; middleware 404 y errores; validaciones; SQL parametrizado.
- [x] **Fase 2** — README backend, `test/tareas.test.js` con `node --test` (4 tests) y notas MySQL: verificado 4 passed.
- [ ] **Fase 3** — Angular: `ng generate service tareas`, `tareas.ts` y `tareas.spec.ts`; `npx ng test --watch=false` → 3 tests.
- [ ] **Fase 4** — Angular: `app.ts`, `app.html`, `app.css`, `app.spec.ts`; flujo CRUD completo y estado de error.
- [ ] **Fases 5–6** — README proyecto, checklist, integración final y 12 preguntas de entrevista.
- [ ] **Test cronometrado 60 min** — después del test de aprendizaje.

## TODO visible (plan original)

### Progreso del plan

- [x] **L0** — Instalación (2026-12-22): `mi-app` creado con `ng new` y `npm start` confirmado en `http://localhost:4200` (`Hello, mi-app`).
- [x] **L1** — Componente, signals, `@if`/`@for`, CSS y encapsulación. *(Cerrada 2026-12-22: código 10/10, tests 2/2 sin warnings; oral 1/10 + 5/10 + 0/10: repasar componente, zoneless/`zone.js`, encapsulación/`:host`.)*
  - [x] **Ejercicio en archivo:** `03-frontend/angular/001-angular-l1.md` (PASOS 1–11 + BONUS + PLUS, con QUÉ HACER / EJEMPLO / VAS A VER).
  - [x] Escribir `app.ts`, `app.html`, `app.css` y actualizar `app.spec.ts`; `npx ng test --watch=false` → 2 tests pasando sin warnings.
  - [x] Corregir: quitar `RouterOutlet` sin usar (warning NG8113), `Contador:`, texto `Llevas 1 clic.` sin `jiji`, CSS `.numero` y `margin: 0.25rem;`.
  - [x] Responder las 3 preguntas de entrevista de L1 (nota oral baja; respuestas modelo dadas).
- [ ] **L2** — Componentes hijos con `input()`/`output()` (pospuesta en el sprint; se puede ver si sobra tiempo).
- [ ] **L3** — Servicio, `inject()` y `HttpClient` con loading/error/empty. *(En curso 2026-12-22: ejercicio `03-frontend/angular/002-angular-http.md` entregado; pendiente que el alumno lo haga.)*
- [ ] **L4** — Formulario reactivo con validaciones.
- [ ] **L5** — Routing + detalle + CRUD + búsqueda (mini challenge 45 min).
- [ ] **L6** — Node.js + Express 5: API REST CRUD, validación, errores, tests.
- [ ] **L7** — Integrar Angular con la API Node.
- [ ] **L8** — Auth compacta: JWT/bcrypt/guard/interceptor/middleware.
- [ ] **L9** — Simulacro completo de 60 min + reporte + segunda ronda.

### Datos por confirmar con la entrevistadora

- [ ] ¿La prueba es de Angular, de Node.js o de ambos?
- [ ] ¿Trabajan sobre un proyecto ya entregado o desde cero?
- [ ] ¿Qué plataforma usan (CoderPad, HackerRank, Teams/Zoom + VS Code)?
- [ ] ¿Permiten consultar documentación o usar IA? (Si no lo dicen, no asumir que sí.)

---

## Reglas para las sesiones

- Escribes tú el código y corre los comandos en tu WSL; yo no los ejecuto por ti.
- Feedback honesto: si está mal o incompleto, se dice de frente con nota y qué faltaba.
- Teoría primero (qué es, qué hace, para qué sirve), después test, después preguntas.
- Versión de referencia: Angular 22.3.x y Node.js de tu entorno; si algo cambia en una versión, se apunta a la documentación oficial.
