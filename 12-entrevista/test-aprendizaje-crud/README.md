# Test de aprendizaje — CRUD Full-Stack (Angular + Node.js + PostgreSQL)

**NO cronometrado.** Este test es para aprender y lo hacemos **juntos**: leemos la fase, me explicas con tus palabras qué es cada cosa, la implementas, me pegas las salidas y yo te corrijo con pistas o explicaciones. Cuando este CRUD funcione y entiendas cada pieza, haremos **otro test cronometrado de 60 minutos** parecido al real, sin ayuda.

---

## 1. Contexto del puesto (por qué este test)

La oferta busca un desarrollador para:

- Desarrollar, implementar y mantener **plataformas web**.
- Diseñar, construir, integrar y documentar **APIs REST**.
- Integrar con plataformas de clientes y proveedores externos.
- Gestionar, consultar y optimizar **bases de datos** (MySQL Server y/o PostgreSQL).
- Ejecutar **pruebas funcionales y técnicas**.
- Desplegar, dar soporte, diagnosticar incidencias y documentar.
- Proponer mejoras de rendimiento y **seguridad**.
- Requisitos: **Node.js + Angular**, **Linux**, APIs REST; MySQL/PostgreSQL; Flutter deseable.

Este test cubre el núcleo que se evalúa en un **live coding de ~1 hora**: un CRUD full-stack pequeño, funcionando de punta a punta, con validaciones, errores, estados de UI y pruebas. Flutter queda fuera de este test porque es deseable, no requisito central.

### Tecnologías que vas a usar

| Tecnología | Qué es | Qué hace | Para qué sirve aquí |
|---|---|---|---|
| Node.js | Runtime de JavaScript fuera del navegador | Ejecuta el backend y las herramientas | Correr Express y los tests |
| Express 5 | Framework HTTP para Node | Define rutas, middlewares, request/response | Construir la API REST |
| PostgreSQL 17 | Base de datos relacional | Guarda tablas y filas, ejecuta SQL | Persistir las tareas |
| `pg` | Cliente de PostgreSQL para Node | Ejecuta consultas y administra un pool de conexiones | Conectar Express con PostgreSQL |
| Angular 22 | Framework frontend | Componentes, plantillas, signals, HttpClient | Construir la interfaz CRUD |
| TypeScript | JavaScript con tipos | Se compila a JS; detecta errores antes de ejecutar | Escribir Angular y (opcional) backend tipado |
| `curl` | Cliente HTTP de línea de comandos | Hace peticiones a la API y muestra la respuesta | Probar los endpoints sin navegador |
| `psql` | Cliente de línea de comandos de PostgreSQL | Ejecuta SQL dentro del contenedor | Verificar que los datos persisten |
| Docker | Motor de contenedores | Corre PostgreSQL aislado en `pg-lab` | Base de datos del laboratorio |
| Vitest + TestBed | Runner de tests y entorno de pruebas de Angular | Ejecuta tests unitarios del frontend | Verificar componentes y servicios |

---

## 2. Qué vas a construir

Una aplicación de **gestor de tareas** con dos proyectos separados que se comunican por HTTP:

```text
Navegador (http://localhost:4200)
        │  HTTP + JSON
        ▼
Angular 22  ──────────────►  API REST Express 5 (http://localhost:3000)
                                 │  SQL parametrizado ($1, $2...)
                                 ▼
                          PostgreSQL 17 (Docker: pg-lab, base labdb)
```

### Carpetas de trabajo

Créalas tú con los comandos oficiales (no vienen creadas por el tutor):

```text
~/lab/04-backend/node/api-tareas/       ← backend Node.js + Express + PostgreSQL
~/lab/03-frontend/angular/web-tareas/   ← frontend Angular 22
```

### Modelo de datos: tabla `tareas`

| Columna | Tipo PostgreSQL | Restricciones | Para qué sirve |
|---|---|---|---|
| `id` | `SERIAL` | `PRIMARY KEY` | Identificador único autoincremental |
| `titulo` | `TEXT` | `NOT NULL` | Nombre de la tarea |
| `completada` | `BOOLEAN` | `NOT NULL DEFAULT FALSE` | Estado de la tarea |
| `creada_en` | `TIMESTAMPTZ` | `NOT NULL DEFAULT NOW()` | Fecha/hora de creación |

### Contrato de la API REST

| Método | Ruta | Body (JSON) | Respuesta éxito | Errores esperados |
|---|---|---|---|---|
| GET | `/api/salud` | — | 200 `{ "ok": true }` | — |
| GET | `/api/tareas` | — | 200 `[ {...}, ... ]` | 500 |
| GET | `/api/tareas/:id` | — | 200 `{ id, titulo, completada, creada_en }` | 400 id inválido, 404 no existe |
| POST | `/api/tareas` | `{ "titulo": "..." }` | 201 tarea creada | 400 título vacío/inválido |
| PUT | `/api/tareas/:id` | `{ "titulo": "...", "completada": true }` | 200 tarea actualizada | 400 inválido, 404 no existe |
| DELETE | `/api/tareas/:id` | — | 204 sin cuerpo | 400 id inválido, 404 no existe |

### Criterios de aceptación (lo que debe quedar funcionando)

**Backend**
- [ ] La API arranca con `npm start` en `http://localhost:3000` y conecta con PostgreSQL.
- [ ] Crea la tabla `tareas` si no existe.
- [ ] Implementa los 6 endpoints con los códigos HTTP del contrato.
- [ ] Usa consultas SQL parametrizadas (`$1`, `$2`), nunca concatenación de strings.
- [ ] Valida que `titulo` sea texto no vacío y que `id` sea entero positivo.
- [ ] Tiene middleware de CORS, de 404 y de errores (4 parámetros).
- [ ] Tiene al menos un test automático del backend (crear/listar/validar) o, si el tiempo aprieta, pruebas documentadas con `curl` y `psql`.

**Frontend Angular**
- [ ] Corre en `http://localhost:4200` y consume `http://localhost:3000/api/tareas`.
- [ ] Tiene un servicio con `inject(HttpClient)` y métodos para listar, crear, actualizar y eliminar.
- [ ] Usa signals para `tareas`, `cargando`, `error` y muestra los estados en orden: **cargando → error → vacío → lista**.
- [ ] Lista las tareas con `@for (...; track tarea.id)` y permite marcarlas como completadas.
- [ ] Tiene un formulario reactivo con validación (`titulo` obligatorio, mínimo 3 caracteres) para crear/editar, con mensajes de error visibles.
- [ ] Permite eliminar una tarea con confirmación o botón claro.
- [ ] Tiene tests de Angular pasando con `npx ng test --watch=false` (al menos: se crea el componente/servicio y un caso de lógica).
- [ ] Tiene estilos mínimos legibles (CSS del componente o global).

**Integración y documentación**
- [ ] El flujo completo funciona en el navegador: crear → listar → editar/completar → eliminar.
- [ ] `curl` demuestra los códigos 200, 201, 204, 400 y 404.
- [ ] Existe un `README.md` del proyecto que explica cómo levantar base, backend y frontend, los endpoints y cómo correr los tests.
- [ ] Puedes explicar con tus palabras cada archivo y cada pieza (se evalúa oralmente en los checkpoints).

---

## 3. Reglas del test de aprendizaje

1. **Lo hacemos juntos y sin reloj.** Si algo no funciona, pegas el error completo en el chat y lo diagnosticamos.
2. **Primero entiende, después copia.** Antes de cerrar cada fase, responde en el chat, con tus palabras: **qué es, qué hace y para qué sirve** cada pieza nueva de esa fase.
3. **Checkpoint obligatorio:** al final de cada fase pegas las salidas que pide la sección `VAS A VER` y esperas mi revisión antes de avanzar.
4. **Pistas primero, solución después.** Si te trabas, pide `PISTA`. La solución completa solo si después de la pista sigues bloqueado.
5. **Sin IA para escribir el código de las fases.** Puedes consultar documentación oficial (Angular, Express, Node, PostgreSQL) y este README. En el test cronometrado de mañana tampoco asumas que puedes usar IA si no te lo dicen.
6. **Errores bien pegados:** comando completo + salida completa (no solo “no funciona”).
7. **No avances con algo roto:** si un endpoint falla o un test está rojo, se arregla antes de seguir.

---

## 4. Mapa de fases

| Fase | Tema | Qué queda funcionando | Checkpoint |
|---|---|---|---|
| 0 | Entorno y proyectos | PostgreSQL arriba, `api-tareas` creado, `web-tareas` creado | Versiones + `pg_isready` + `ng new` OK |
| 1 | API REST + PostgreSQL | CRUD de tareas en Express con validación y errores | `curl` de todos los endpoints + `SELECT` en `psql` |
| 2 | Pruebas y documentación backend | Evidencia de status codes, README de API y test backend | Salidas de `curl`, test y README |
| 3 | Angular: servicio y estados | `Tareas` service + `HttpClient` + signals; lista con loading/error/empty | Pantalla con tareas reales desde la API |
| 4 | Angular: formulario y acciones | Crear/editar con formulario reactivo validado, completar y eliminar | Flujo completo en navegador |
| 5 | Pruebas e integración | Tests de Angular verdes, backend test verde, CORS funcionando | Salida de `ng test`, test backend, flujo E2E manual |
| 6 | Cierre y entrevista | README general, checklist y respuestas orales | Explicación de cada pieza + preguntas |

---

# FASE 0 — Entorno y creación de proyectos

## Conceptos: qué es, qué hace y para qué sirve

- **PostgreSQL en Docker (`pg-lab`):** contenedor que corre la base de datos. Existe para tener una base real sin instalarla en Windows; los datos viven en el volumen `pg-lab-data`, así que sobreviven a reiniciar el contenedor.
- **`pg_isready`:** comando que pregunta si PostgreSQL acepta conexiones. Sirve para no debuggear la API cuando en realidad la base está apagada.
- **`package.json`:** archivo de configuración del proyecto Node. Declara dependencias y scripts (`npm start`, `npm test`).
- **`node_modules/`:** carpeta donde npm instala las dependencias. No se edita ni se sube a Git.
- **ESM (`"type": "module"`):** permite usar `import`/`export` en Node, igual que en Angular. Existe para compartir sintaxis moderna entre frontend y backend.
- **Angular CLI (`ng`):** comando oficial que crea el proyecto Angular con su configuración de TypeScript, build y tests.
- **Servidor de desarrollo Angular (`ng serve` / `npm start`):** compila la app y la sirve en `http://localhost:4200` recargando al guardar.

## Qué hacer

### 0.1 Verificar herramientas

```bash
node -v
npm -v
ng version
docker ps -a --filter name=pg-lab
```

Debes ver Node ≥ 22.22.3, npm 10.x, Angular CLI 22.3.x y el contenedor `pg-lab`. Si `pg-lab` está detenido:

```bash
docker start pg-lab
docker exec pg-lab pg_isready -U lab -d labdb
```

**VAS A VER:** `accepting connections`. Si el contenedor no existe:

```bash
cd ~/lab/00-laboratorio
docker compose up -d
docker exec pg-lab pg_isready -U lab -d labdb
```

Datos de conexión: `postgres://lab:labpass@localhost:5432/labdb`.

### 0.2 Crear el backend vacío

```bash
mkdir -p ~/lab/04-backend/node/api-tareas
cd ~/lab/04-backend/node/api-tareas
npm init -y
npm install express@5 cors pg
npm pkg set type=module
npm pkg set scripts.start="node src/server.js"
npm pkg set scripts.dev="node --watch src/server.js"
mkdir src
```

**Qué hace cada comando:**
- `npm init -y` crea `package.json` con valores por defecto.
- `npm install express@5 cors pg` instala Express 5 (servidor HTTP), `cors` (permite llamadas desde Angular) y `pg` (cliente de PostgreSQL).
- `npm pkg set type=module` activa ESM.
- `npm pkg set scripts.*` define `npm start` y `npm run dev` (`node --watch` reinicia al guardar).
- `mkdir src` crea la carpeta del código.

### 0.3 Crear el frontend Angular vacío

```bash
cd ~/lab/03-frontend/angular
ng new web-tareas
```

Responde: sistema de estilos **CSS** (si aparece la opción), SSR/SSG **No**, herramientas de IA **None**.

```bash
cd web-tareas
npm start
```

**VAS A VER:** `Watch mode enabled` y `Local: http://localhost:4200/`, y en el navegador la página de bienvenida `Hello, web-tareas`. Luego detén el servidor con `Ctrl + C` (lo volveremos a levantar en la Fase 3).

## Checkpoint Fase 0 — pega en el chat

1. Salida de `node -v`, `npm -v`, `ng version`.
2. Salida de `docker exec pg-lab pg_isready -U lab -d labdb`.
3. Últimas líneas de `ng new web-tareas` y de `npm start` en `web-tareas`.
4. Lista de archivos de `api-tareas` (`ls -la`).

---

# FASE 1 — API REST con Node.js + Express 5 + PostgreSQL

## Conceptos: qué es, qué hace y para qué sirve

- **API REST:** interfaz que expone recursos por HTTP. Un recurso es `tareas`; los verbos HTTP indican la acción: `GET` lee, `POST` crea, `PUT` actualiza, `DELETE` elimina. Existe para que cualquier cliente (Angular, otro sistema) use los datos sin saber cómo están guardados.
- **Endpoint:** cada combinación método + ruta, por ejemplo `GET /api/tareas/:id`.
- **JSON:** formato de texto para datos; es el idioma común entre Angular y Express.
- **Middleware:** función `(req, res, next)` que corre en una petición. Sirve para procesar JSON (`express.json()`), habilitar CORS (`cors()`), capturar errores o responder 404.
- **Códigos de estado HTTP:** 200 OK, 201 Created, 204 No Content, 400 Bad Request, 404 Not Found, 500 Internal Server Error. Son el contrato de la API.
- **Pool de conexiones (`pg.Pool`):** grupo de conexiones reutilizables a PostgreSQL. Existe porque abrir una conexión nueva por cada petición es lento y agota recursos.
- **Consulta parametrizada:** usar `$1`, `$2` y un arreglo de valores en vez de pegar strings. Existe para evitar **SQL injection**: si un usuario manda `'; DROP TABLE tareas; --` como título, se trata como texto, no como SQL.
- **CORS:** mecanismo del navegador que permite o bloquea peticiones entre orígenes distintos. Angular está en `localhost:4200` y la API en `localhost:3000`: sin CORS el navegador bloquea la respuesta. `curl` no aplica CORS.
- **Variable de entorno:** configuración externa al código (`PORT`, `DATABASE_URL`). Existe para no hardcodear credenciales y poder cambiar de entorno sin tocar el código.

## Ejemplo mínimo explicado (no es la solución de tareas, es para entender la sintaxis)

Así se ve una ruta Express con JSON y una respuesta:

```js
// app.js (ejemplo mínimo)
import express from 'express';
const app = express();
app.use(express.json()); // lee cuerpos JSON y los deja en req.body

app.get('/api/salud', (req, res) => {
  // req = lo que llega del cliente; res = lo que devolvemos
  res.json({ ok: true }); // responde 200 con JSON
});
```

- `app.get(ruta, handler)`: registra un endpoint para método GET.
- `req.body`: viene del middleware `express.json()`.
- `res.status(201).json(objeto)`: responde código 201 y JSON.
- `res.status(204).end()`: responde sin cuerpo.

Así se ejecuta una consulta parametrizada en `pg` (ejemplo genérico):

```js
// Ejemplo de uso del pool, NO la consulta real de tareas
const { rows } = await pool.query('SELECT * FROM algo WHERE id = $1', [id]);
```

- `$1` es el placeholder que PostgreSQL reemplaza de forma segura por el valor en la posición 0 del arreglo.
- `rows` es un arreglo con las filas devueltas.

## Qué hacer

Crea estos 3 archivos con lo que pide cada uno. No copies una solución de internet; escríbelos y consulta este README.

### `src/db.js`
Debe:
- Importar `pg` y obtener `Pool`.
- Crear `const connectionString = process.env.DATABASE_URL ?? 'postgres://lab:labpass@localhost:5432/labdb'`.
- Exportar `pool = new Pool({ connectionString })`.
- Exportar `async function initDb()` que ejecute `CREATE TABLE IF NOT EXISTS tareas (...)` con las columnas del modelo de datos.

### `src/app.js`
Debe:
- Exportar `app` de Express.
- Usar middlewares `cors()` y `express.json()`.
- Implementar los 6 endpoints del contrato (sección 2) con sus códigos de estado.
- Validar:
  - `id`: entero positivo; si no → 400 `{ error: 'id inválido' }`.
  - `titulo`: string no vacío después de `.trim()`; si no → 400 `{ error: 'El título es obligatorio' }`.
  - en PUT, `completada` debe ser booleano (puedes asumir `false` si no viene, pero si viene con otro tipo → 400).
- Usar consultas parametrizadas en todas las consultas.
- Devolver 404 `{ error: 'Tarea no encontrada' }` cuando el id no existe en GET/PUT/DELETE.
- `DELETE` exitoso responde `204` sin cuerpo.
- `POST` exitoso responde `201` con la fila creada (`INSERT ... RETURNING *`).
- Agregar al final un middleware 404 para rutas desconocidas y un middleware de errores con **4 parámetros** `(err, req, res, next)` que loguee el error y responda 500 `{ error: 'Error interno del servidor' }`.
- Pista: en Express 5 un handler `async` que lanza error o promesa rechazada pasa automáticamente al middleware de errores.

### `src/server.js`
Debe:
- Importar `app` y `initDb`.
- Leer `PORT = Number(process.env.PORT ?? 3000)`.
- `await initDb()` antes de escuchar.
- `app.listen(PORT, ...)` mostrando `API escuchando en http://localhost:3000`.

## Cómo verificar (VAS A VER)

Levanta la API:

```bash
cd ~/lab/04-backend/node/api-tareas
npm start
```

Debes ver `API escuchando en http://localhost:3000`. En otra terminal prueba (con `-i` para ver status):

```bash
curl -s -i http://localhost:3000/api/salud
curl -s -i -X POST http://localhost:3000/api/tareas -H "Content-Type: application/json" -d '{"titulo":"Estudiar Node"}'
curl -s http://localhost:3000/api/tareas
curl -s -i http://localhost:3000/api/tareas/1
curl -s -i -X PUT http://localhost:3000/api/tareas/1 -H "Content-Type: application/json" -d '{"titulo":"Estudiar Node y Express","completada":true}'
curl -s -i -X POST http://localhost:3000/api/tareas -H "Content-Type: application/json" -d '{"titulo":""}'
curl -s -i http://localhost:3000/api/tareas/99999
curl -s -i -X DELETE http://localhost:3000/api/tareas/1
```

Y verifica en la base:

```bash
docker exec pg-lab psql -U lab -d labdb -c "SELECT id, titulo, completada FROM tareas ORDER BY id;"
```

## Checkpoint Fase 1 — pega en el chat

1. `src/db.js`, `src/app.js`, `src/server.js` (o dime si quieres que revise errores concretos).
2. Salida de `npm start`.
3. Las respuestas de los `curl`: deben verse 200, 201, 204, 400 y 404.
4. Salida del `SELECT` en `psql`.
5. Explica con tus palabras: **qué es un middleware, qué hace `$1`, para qué sirve CORS y qué diferencia hay entre 200, 201 y 204.**

---

# FASE 2 — Pruebas, documentación y MySQL

## Conceptos: qué es, qué hace y para qué sirve

- **Prueba funcional:** verificas desde fuera que el endpoint responde lo esperado (con `curl` o navegador). Sirve para validar el contrato HTTP.
- **Prueba técnica/automatizada:** código que ejecuta la prueba por ti y falla si algo se rompe. Node 22 trae `node --test` y `fetch`; sirve para que el CI o tú detecten regresiones.
- **README técnico:** documentación de cómo levantar el proyecto, endpoints, variables y pruebas. Sirve para que otro desarrollador (o el evaluador) use la API sin leer todo el código.
- **MySQL vs PostgreSQL:** misma idea relacional; cambian driver (`mysql2/promise`), placeholders (`?`), auto-incremento (`AUTO_INCREMENT`), booleanos (`TINYINT(1)`) y `insertId` en vez de `RETURNING`.

## Qué hacer

1. **Documentación de la API:** crea `api-tareas/README.md` con:
   - Requisitos y cómo levantar PostgreSQL (`pg-lab`).
   - Cómo instalar y levantar la API (`npm install`, `npm start`).
   - Variables de entorno (`PORT`, `DATABASE_URL`).
   - Tabla de endpoints: método, ruta, body, status y ejemplo de respuesta.
   - Ejemplos `curl` de cada operación.
2. **Test automático del backend (mínimo):** crea `api-tareas/test/tareas.test.js` usando `node:test` y `node:assert/strict` (puedes usar `fetch` contra la API levantada en puerto 3000, o probar una función de validación si separaste la lógica). El test debe cubrir al menos:
   - `GET /api/salud` devuelve `{ ok: true }`.
   - `POST /api/tareas` con `{ titulo: 'Prueba' }` devuelve 201 y un id.
   - `POST /api/tareas` con título vacío devuelve 400.
   - `GET /api/tareas/:id` inexistente devuelve 404.
   Agrega el script `"test": "node --test"` en `package.json` con `npm pkg set scripts.test="node --test"` y corre `npm test`.
3. **Nota MySQL:** agrega en el README una sección corta “Si la base fuera MySQL” con las diferencias de la tabla anterior.

## Checkpoint Fase 2 — pega en el chat

1. Salida de `npm test` (backend).
2. Contenido del `README.md` de `api-tareas` o confirma que lo terminaste.
3. Responde: **¿qué es una prueba funcional vs una prueba automatizada? ¿Qué cambiarías en el código para usar MySQL?**

---

# FASE 3 — Angular: servicio, `HttpClient` y estados de carga/error/vacío

## Conceptos: qué es, qué hace y para qué sirve

- **Servicio (`ng generate service tareas`):** clase que centraliza el acceso a datos. Existe para que el componente no se llene de URLs y lógica HTTP. En Angular 22 el CLI genera `@Service()`.
- **Inyección de dependencias + `inject()`:** Angular crea las dependencias y te las entrega con `inject(Tareas)`. Sirve para compartir una instancia y poder testear.
- **`HttpClient`:** servicio de Angular para HTTP. `http.get<Tarea[]>(url)` devuelve un `Observable`; desde Angular 21 está disponible para inyectar por defecto.
- **`Observable` y `subscribe`:** flujo asíncrono. La petición HTTP **no se ejecuta hasta suscribirse** (`.subscribe({ next, error, complete })`). En `complete` se apaga la carga, pero si hay `error`, `complete` no se llama.
- **Signal:** caja reactiva; se lee `tareas()` y se cambia con `.set()`/`.update()`. Para `computed`, valor derivado que se recalcula solo.
- **Estados de UI:** `cargando`, `error`, `tareas`. Sin ellos el usuario ve pantalla en blanco o cree que no hay datos cuando en realidad está cargando o falló.
- **Interfaz TypeScript `Tarea`:** contrato de tipos con `id: number`, `titulo: string`, `completada: boolean`, `creada_en?: string`.

## Ejemplo mínimo explicado (no es la solución completa)

Así se ve un servicio Angular con `inject(HttpClient)` y un método que devuelve un Observable:

```ts
import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Service()
export class Ejemplo {
  private http = inject(HttpClient);

  obtenerAlgo() {
    return this.http.get<{ id: number }[]>('http://localhost:3000/api/algo');
  }
}
```

- `inject(HttpClient)` pide la instancia a Angular.
- `private http` es propiedad de la clase; no se usa en la plantilla.
- `http.get<T[]>` no ejecuta la petición hasta que un componente hace `.subscribe()`.

Así se ve un componente que carga datos con estados:

```ts
// Esquema para que lo adaptes a tareas; completa lo que falta
cargando = signal(false);
error = signal<string | null>(null);
datos = signal<Algo[]>([]);

cargar() {
  this.cargando.set(true);
  this.error.set(null);
  this.servicio.obtenerAlgo().subscribe({
    next: (datos) => this.datos.set(datos),
    error: () => {
      this.error.set('No se pudieron cargar los datos');
      this.cargando.set(false);
    },
    complete: () => this.cargando.set(false),
  });
}
```

## Qué hacer

1. En `web-tareas`, genera el servicio oficial:
   ```bash
   cd ~/lab/03-frontend/angular/web-tareas
   ng generate service tareas
   ```
2. En el servicio (`src/app/tareas.ts`):
   - Define `export interface Tarea { id: number; titulo: string; completada: boolean; creada_en?: string; }`.
   - Inyecta `HttpClient` con `inject`.
   - Define `API_URL = 'http://localhost:3000/api/tareas'` (o usa un archivo de entorno; para el test basta constante).
   - Implementa:
     - `listar(): Observable<Tarea[]>`
     - `crear(titulo: string): Observable<Tarea>`
     - `actualizar(id: number, cambios: { titulo: string; completada: boolean }): Observable<Tarea>`
     - `eliminar(id: number): Observable<void>`
3. En `src/app/app.ts` (o crea un componente `lista-tareas` si prefieres, pero para el test reutiliza `App`):
   - Inyecta el servicio con `inject(Tareas)`.
   - Crea signals `tareas`, `cargando`, `error`.
   - Implementa `ngOnInit()` que llame a `cargar()`.
   - Implementa `cargar()` con `subscribe` y los estados, como el esquema de arriba.
4. En `src/app/app.html`:
   - Muestra los estados en orden:
     - `@if (cargando()) { ... Cargando ... }`
     - `@else if (error()) { ... mensaje y botón Reintentar que llame cargar() ... }`
     - `@else if (tareas().length === 0) { ... No hay tareas ... }`
     - `@else { lista con @for (tarea of tareas(); track tarea.id) ... }`
   - Cada tarea debe mostrar `titulo` y `completada`.
5. En `src/app/app.spec.ts`:
   - Agrega `provideHttpClient()` y `provideHttpClientTesting()` en `providers` del `TestBed` (imports desde `@angular/common/http` y `@angular/common/http/testing`) para que los tests no llamen a internet.
   - Ajusta el test del título si cambiaste el `h1`; debe seguir pasando `npx ng test --watch=false`.

## Cómo verificar (VAS A VER)

Con la API corriendo (`npm start` en `api-tareas`) y Angular (`npm start` en `web-tareas`):

- Abre `http://localhost:4200/`.
- Primero se ve `Cargando...` (puede ser muy rápido), luego la lista de tareas que creaste por `curl`.
- Crea una tarea nueva con `curl` y recarga el navegador: debe aparecer.
- Corre `npx ng test --watch=false` y deben pasar todos los tests (al menos 3: 2 de App + 1 de Tareas).

## Checkpoint Fase 3 — pega en el chat

1. `src/app/tareas.ts`.
2. `src/app/app.ts` y `src/app/app.html`.
3. Salida de `npx ng test --watch=false`.
4. Explica: **¿qué hace `subscribe`? ¿por qué `cargando.set(false)` va en `error` y en `complete`? ¿qué pasaría si quitas `provideHttpClientTesting()` de los tests?**

---

# FASE 4 — Angular: formulario reactivo, crear/editar/completar/eliminar

## Conceptos: qué es, qué hace y para qué sirve

- **Formulario reactivo (`ReactiveFormsModule`):** el formulario se define en TypeScript con `FormGroup`/`FormControl`/`FormBuilder`; la plantilla se conecta con `formControlName`. Existe para validar y manejar estado complejo de forma explícita y testeable.
- **`Validators`:** reglas de validación declarativas (`required`, `minlength`, `maxlength`). El formulario queda `invalid` hasta que se cumplan; sirve para bloquear envíos inválidos y mostrar errores.
- **`FormBuilder`:** servicio que ayuda a construir el formulario con menos código; se inyecta con `inject(FormBuilder)` o `inject(NonNullableFormBuilder)`.
- **Event binding `(submit)` y `(click)`:** conectan eventos del DOM con métodos de la clase; `$event.preventDefault()` evita que el formulario recargue la página.
- **Editar:** para el test puedes hacer edición simple con un formulario que cambia entre “crear” y “editar” (si hay `id` seleccionado) o un botón “Editar” que carga la tarea en el formulario; no necesitas una pantalla de detalle separada, pero sí el flujo completo.
- **Eliminar:** llamar al servicio y, cuando `complete`, volver a cargar o quitar la tarea del signal local.
- **Completar:** botón que invoca `actualizar(id, { titulo, completada: !tarea.completada })` y actualiza la lista.

## Qué hacer

1. Importa `ReactiveFormsModule` en `src/app/app.ts` (en `@Component({ imports: [...] })`) y crea el formulario:
   - Campo `titulo` con `Validators.required` y `Validators.minLength(3)`.
   - Muestra mensaje de error cuando el campo es inválido y fue tocado (`touched`) o al intentar enviar.
   - El botón de guardar debe estar deshabilitado si el formulario es inválido (`[disabled]="formulario.invalid"`).
2. Implementa en `App`:
   - `formulario = inject(FormBuilder).nonNullable.group({ titulo: ['', [Validators.required, Validators.minLength(3)]] })` (o `FormGroup` equivalente).
   - `editandoId = signal<number | null>(null)`.
   - `guardar()`: si `editandoId()` es `null` llama `crear(titulo)`; si tiene id llama `actualizar(...)`; en `next`/`complete` recarga la lista y limpia el formulario; maneja `error` mostrando mensaje.
   - `editar(tarea)`: carga `titulo` en el formulario, activa modo edición (`editandoId.set(tarea.id)`).
   - `cancelarEdicion()`: limpia formulario y vuelve a modo crear.
   - `eliminar(id)`: llama al servicio; al completar quita la tarea o recarga.
   - `alternarCompletada(tarea)`: actualiza con el booleano contrario.
3. Plantilla:
   - Formulario con `<form [formGroup]="formulario" (ngSubmit)="guardar()">`, input `formControlName="titulo"`, mensaje de error, botón guardar/actualizar y botón cancelar si estás editando.
   - Lista con botones **Editar**, **Completar/Pendiente** y **Eliminar** por tarea.
   - Muestra `completada` visualmente (texto o tachado) y deshabilita acciones mientras se guarda si quieres pulir.
4. Actualiza/agrega tests en `app.spec.ts`:
   - Test de que el componente se crea y muestra el título.
   - Test de que el formulario es inválido vacío y válido con un título de 3+ caracteres.
   - Si puedes, un test de que al crear se llama al servicio (puedes espiar con `vi.spyOn` de Vitest o inyectar un stub). Si se complica, deja al menos los dos primeros y explícalo.

## Cómo verificar (VAS A VER)

En el navegador, con API y Angular corriendo:

1. Escribe un título de 1-2 letras: el formulario debe estar inválido y mostrar error; el botón no envía.
2. Escribe `Comprar pan` y guarda: la tarea aparece en la lista y en PostgreSQL (verifica con `psql`).
3. Clic en **Completar**: se actualiza `completada` en pantalla y en la base.
4. Clic en **Editar**, cambia el título y guarda: se actualiza en pantalla y en la base.
5. Clic en **Eliminar**: desaparece de la lista y de la base.
6. Recarga la página: los cambios persisten.
7. `npx ng test --watch=false` pasa sin errores.

## Checkpoint Fase 4 — pega en el chat

1. `src/app/app.ts`, `src/app/app.html` y `src/app/app.css` (si lo tocaste).
2. `src/app/app.spec.ts`.
3. Salida de `npx ng test --watch=false`.
4. Explica: **¿qué es un formulario reactivo, qué hace `Validators.minLength(3)` y cómo se conecta el formulario de TypeScript con el HTML?**

---

# FASE 5 — Pruebas e integración final

## Conceptos: qué es, qué hace y para qué sirve

- **Prueba de integración:** verifica que varias piezas juntas funcionan (Angular → HTTP → Express → PostgreSQL). Sirve para detectar errores de CORS, JSON, rutas o contratos que un test unitario no ve.
- **CORS en la práctica:** el backend debe incluir `cors()`; si Angular llama a `http://localhost:3000` desde `http://localhost:4200` y ves error de CORS en la consola del navegador, el problema está en el backend.
- **Manejo de errores en UI:** si la API está caída, la app debe mostrar el mensaje y el botón Reintentar, no quedarse en blanco.
- **Prueba funcional (manual/E2E):** recorrer el flujo de usuario en el navegador; sirve para validar la experiencia completa.
- **Evidencias para QA:** capturas o salidas de comandos que demuestren que probaste los casos felices y los errores.

## Qué hacer

1. Apaga la API (`Ctrl + C` en `api-tareas`) y recarga Angular: debe verse el estado de error y el botón Reintentar; vuelve a levantar la API y prueba Reintentar.
2. Prueba `curl` de los códigos 200, 201, 204, 400 y 404 y guarda las salidas.
3. Prueba `npm test` en backend y `npx ng test --watch=false` en frontend.
4. Revisa que no haya `console.log` de depuración olvidados ni claves hardcodeadas raras (la URL de la API puede ser constante en el test; en producción se usaría environment/runtime config).
5. Escribe el `README.md` del proyecto Angular (o raíz) con cómo correr todo el sistema.

## Checkpoint Fase 5 — pega en el chat

1. Salida de `npm test` (backend).
2. Salida de `npx ng test --watch=false` (frontend).
3. Salidas de `curl` de 200, 201, 204, 400 y 404.
4. Confirmación de que probaste el estado de error apagando la API.
5. Explica: **¿qué es una prueba de integración y cómo comprobaste que Angular se comunica con Node y PostgreSQL?**

---

# FASE 6 — Cierre, documentación y preguntas de entrevista

## Qué hacer

1. Completa el `README.md` general con:
   - Arquitectura (diagrama o texto: Angular → Express → PostgreSQL).
   - Cómo levantar PostgreSQL, API y Angular paso a paso.
   - Endpoints de la API y ejemplos.
   - Cómo correr tests de backend y frontend.
   - Qué mejorarías en producción (seguridad/rendimiento): variables de entorno, CORS restringido, rate limiting, helmet, validación más estricta, índices, logs, despliegue con Docker, HTTPS, CI.
2. Revisa el checklist de criterios de aceptación de la sección 2 y marca lo que cumpliste.

## Preguntas de entrevista para responder con tus palabras

El tutor te hará estas preguntas al cerrar el test (puedes prepararlas):

1. ¿Qué es una API REST y qué códigos de estado usaste para crear, listar, actualizar, eliminar y validar?
2. ¿Qué es un middleware en Express y cuál es el orden correcto de los middlewares de tu app?
3. ¿Por qué usas `pool` de PostgreSQL y consultas con `$1` en vez de concatenar strings?
4. ¿Qué es CORS y por qué `curl` funciona pero el navegador puede bloquear la petición?
5. ¿Qué diferencia hay entre `GET /api/tareas` y `POST /api/tareas`? ¿Cuándo usarías `PUT` vs `PATCH`?
6. ¿Qué es un `Observable` en Angular y por qué `http.get` no hace la petición si no haces `subscribe`?
7. ¿Qué diferencia hay entre un `signal` y `computed`? ¿Cómo manejas los estados `cargando`, `error` y `vacío`?
8. ¿Qué es un formulario reactivo y cómo validas un campo?
9. ¿Qué es una prueba unitaria, funcional y de integración? ¿Qué probaste en cada lado?
10. Diferencias entre PostgreSQL y MySQL a nivel de driver y SQL (`pg`/`$1` vs `mysql2`/`?`, `SERIAL` vs `AUTO_INCREMENT`, `RETURNING` vs `insertId`).
11. ¿Qué es SQL injection y cómo lo evitaste?
12. ¿Qué harías para desplegar esta app en Linux y qué mejorarías de seguridad y rendimiento?

## Checkpoint final — pega en el chat

1. Checklist de criterios de aceptación.
2. `README.md` final.
3. Cuéntame en 5 líneas qué fue lo más difícil y qué aprendiste.
4. Tus respuestas a las 12 preguntas (o las que te haga el tutor en vivo).

---

## Después de este test

Cuando este CRUD esté funcionando y entiendas cada pieza, haremos el **test cronometrado de 60 minutos** con un enunciado nuevo parecido al de mañana (mismas tecnologías: Angular + Node.js + Express + PostgreSQL/MySQL + REST + validaciones + estados + tests + README), sin guía paso a paso y sin ayuda. Ese será el ensayo real.

**Empieza por la Fase 0 y pega el Checkpoint Fase 0 en el chat.**
