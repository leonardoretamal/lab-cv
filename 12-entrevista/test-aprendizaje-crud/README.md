# Test de aprendizaje — CRUD Full-Stack (Angular + Node.js + PostgreSQL)

**NO cronometrado.** Este es el test para **aprender**: lo hacemos juntos hasta que el CRUD full-stack funcione y entiendas cada pieza. Cuando terminemos y esté todo verificado, haremos **otro test cronometrado de 60 minutos**, sin guía y sin ayuda, parecido al real.

Aquí está **todo en un solo archivo**: enunciado, criterios, pasos y el código exacto que debe quedar en cada archivo después de cada paso.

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
- Requisitos: **Node.js + Angular**, **Linux**, APIs REST, **MySQL/PostgreSQL**; Flutter deseable.

Este test cubre el núcleo de un **live coding de ~1 hora**: CRUD full-stack pequeño, funcionando de punta a punta, con validaciones, errores, estados de UI y pruebas. Flutter queda fuera porque es deseable y no es prioridad central.

### Tecnologías que vas a usar

| Tecnología | Qué es | Qué hace | Para qué sirve aquí |
|---|---|---|---|
| Node.js | Runtime de JavaScript fuera del navegador | Ejecuta backend y herramientas | Correr Express y los tests |
| Express 5 | Framework HTTP para Node | Define rutas, middlewares, request/response | Construir la API REST |
| PostgreSQL 17 | Base de datos relacional | Guarda tablas y filas, ejecuta SQL | Persistir las tareas |
| `pg` | Cliente de PostgreSQL para Node | Ejecuta consultas y administra un pool de conexiones | Conectar Express con PostgreSQL |
| Angular 22 | Framework frontend | Componentes, plantillas, signals, HttpClient | Construir la interfaz CRUD |
| TypeScript | JavaScript con tipos | Se compila a JS y detecta errores antes de ejecutar | Escribir Angular |
| `curl` | Cliente HTTP de línea de comandos | Hace peticiones y muestra la respuesta | Probar endpoints sin navegador |
| `psql` | Cliente CLI de PostgreSQL | Ejecuta SQL dentro del contenedor | Verificar persistencia |
| Docker | Motor de contenedores | Corre PostgreSQL aislado en `pg-lab` | Base de datos del laboratorio |
| Vitest + TestBed | Runner de tests y entorno de pruebas de Angular | Ejecuta tests unitarios del frontend | Verificar componentes y servicios |

---

## 2. Qué vas a construir

Aplicación **Gestor de Tareas** con dos proyectos separados que se comunican por HTTP:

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

### Criterios de aceptación

**Backend**
- [ ] API arranca con `npm start` en `http://localhost:3000` y conecta con PostgreSQL.
- [ ] Crea la tabla `tareas` si no existe.
- [ ] Implementa los 6 endpoints con los códigos HTTP del contrato.
- [ ] Usa consultas SQL parametrizadas (`$1`, `$2`), nunca concatenación de strings.
- [ ] Valida que `titulo` sea texto no vacío y que `id` sea entero positivo.
- [ ] Tiene middleware de CORS, de 404 y de errores (4 parámetros).
- [ ] Tiene 4 tests automáticos del backend pasando (`npm test`).

**Frontend Angular**
- [ ] Corre en `http://localhost:4200` y consume `http://localhost:3000/api/tareas`.
- [ ] Tiene servicio con `inject(HttpClient)` y métodos para listar, crear, actualizar y eliminar.
- [ ] Usa signals para `tareas`, `cargando`, `error` y muestra los estados en orden: **cargando → error → vacío → lista**.
- [ ] Lista tareas con `@for (...; track tarea.id)` y permite completarlas.
- [ ] Formulario reactivo con validación (`titulo` obligatorio, mínimo 3 caracteres), con mensaje de error visible.
- [ ] Permite editar y eliminar tareas.
- [ ] Tests de Angular pasando con `npx ng test --watch=false`.
- [ ] Estilos mínimos legibles.

**Integración y documentación**
- [ ] Flujo completo funciona en el navegador: crear → listar → editar/completar → eliminar.
- [ ] `curl` demuestra 200, 201, 204, 400 y 404.
- [ ] README del proyecto explica cómo levantar base, backend, frontend, endpoints y tests.
- [ ] Puedes explicar con tus palabras cada pieza (se evalúa oralmente en los checkpoints).

---

## 3. Reglas del test de aprendizaje

1. **Sin reloj.** Si algo falla, pegas el error completo y lo diagnosticamos juntos.
2. **Entiende antes de copiar:** después de cada paso, lee la explicación y, si algo no te cuadra, pregunta antes de seguir.
3. **Checkpoint obligatorio:** al final de cada fase pegas las salidas que pide `VAS A VER` y esperas mi revisión.
4. **Pistas primero, solución después.** Si te trabas, pide `PISTA`.
5. **Sin IA para escribir el código.** Puedes consultar documentación oficial y este README.
6. **Errores completos:** comando + salida completa.
7. **No avances con algo roto:** si un test o endpoint falla, se arregla antes de seguir.

---

## 4. Mapa de fases

| Fase | Tema | Qué queda funcionando |
|---|---|---|
| 0 | Entorno y creación de proyectos | PostgreSQL arriba, `api-tareas` y `web-tareas` creados |
| 1 | API REST Express 5 + PostgreSQL | CRUD completo probado con `curl` y `psql` |
| 2 | Tests y documentación backend | `npm test` verde + README de API + notas MySQL |
| 3 | Angular: servicio y estados | Service + `HttpClient` + signals; lista con loading/error/empty |
| 4 | Angular: formulario y acciones | Crear/editar/completar/eliminar con formulario reactivo validado |
| 5 | Pruebas e integración | Tests Angular verdes, prueba de estados y flujo completo |
| 6 | Cierre y entrevista | README final, checklist y preguntas orales |

---

# FASE 0 — Entorno y creación de proyectos

## Conceptos: qué es, qué hace y para qué sirve

- **PostgreSQL en Docker (`pg-lab`):** contenedor que corre la base de datos. Existe para tener una base real sin instalarla en Windows; los datos viven en el volumen `pg-lab-data` y sobreviven a reiniciar el contenedor.
- **`pg_isready`:** comando que pregunta si PostgreSQL acepta conexiones. Sirve para no debuggear la API cuando en realidad la base está apagada.
- **`package.json`:** archivo de configuración del proyecto Node. Declara dependencias y scripts (`npm start`, `npm test`).
- **`node_modules/`:** carpeta donde npm instala las dependencias. No se edita ni se sube a Git.
- **ESM (`"type": "module"`):** permite usar `import`/`export` en Node, igual que en Angular.
- **Angular CLI (`ng`):** comando oficial que crea el proyecto Angular con su configuración de TypeScript, build y tests.
- **Servidor de desarrollo (`ng serve` / `npm start`):** compila y sirve la app en `http://localhost:4200` recargando al guardar.

## Paso 0.1 — Verificar herramientas

```bash
node -v
npm -v
ng version
docker ps -a --filter name=pg-lab
docker start pg-lab
docker exec pg-lab pg_isready -U lab -d labdb
```

**Qué hace cada comando:**

- `node -v` y `npm -v`: muestran versiones de Node y npm.
- `ng version`: muestra Angular CLI, Node, npm y sistema operativo.
- `docker ps -a --filter name=pg-lab`: busca el contenedor `pg-lab` aunque esté detenido.
- `docker start pg-lab`: inicia el contenedor existente (si no existe: `cd ~/lab/00-laboratorio && docker compose up -d`).
- `pg_isready`: comprueba que PostgreSQL acepta conexiones.

**VAS A VER:** Node ≥ `v22.22.3`, npm 10.x, Angular CLI 22.3.x y `accepting connections`.

Datos de conexión: `postgres://lab:labpass@localhost:5432/labdb`.

## Paso 0.2 — Crear el backend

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

- `npm init -y`: crea `package.json` con valores por defecto.
- `npm install express@5 cors pg`: instala Express 5 (servidor HTTP), `cors` (permite llamadas desde Angular) y `pg` (cliente de PostgreSQL).
- `npm pkg set type=module`: activa ESM (`import`/`export`).
- `npm pkg set scripts.*`: define `npm start` y `npm run dev` (`node --watch` reinicia al guardar).
- `mkdir src`: crea la carpeta del código.

**VAS A VER:** `package.json` debe verse así (las versiones pueden variar):

```json
{
  "name": "api-tareas",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "start": "node src/server.js",
    "dev": "node --watch src/server.js"
  },
  "dependencies": {
    "cors": "^2.x.x",
    "express": "^5.x.x",
    "pg": "^8.x.x"
  }
}
```

## Paso 0.3 — Crear el frontend Angular

```bash
cd ~/lab/03-frontend/angular
ng new web-tareas
```

Responde: sistema de estilos **CSS** (si aparece), SSR/SSG **No**, herramientas de IA **None**.

```bash
cd web-tareas
npm start
```

**VAS A VER:** `Watch mode enabled`, `Local: http://localhost:4200/` y en el navegador `Hello, web-tareas`. Detén el servidor con `Ctrl + C`.

## Checkpoint Fase 0

Pega en el chat:

1. Salida de `node -v`, `npm -v`, `ng version`.
2. Salida de `pg_isready`.
3. `package.json` de `api-tareas`.
4. Últimas líneas de `ng new web-tareas` y `npm start` de `web-tareas`.
5. Explica con tus palabras: ¿qué es backend, qué es una API REST y para qué sirve CORS?

---

# FASE 1 — API REST con Node.js + Express 5 + PostgreSQL

## Conceptos: qué es, qué hace y para qué sirve

- **API REST:** interfaz que expone recursos por HTTP. El recurso es `tareas`; los verbos indican la acción: `GET` lee, `POST` crea, `PUT` actualiza, `DELETE` elimina. Existe para que cualquier cliente (Angular, otro sistema) use los datos sin saber cómo están guardados.
- **Endpoint:** cada combinación método + ruta, por ejemplo `GET /api/tareas/:id`.
- **JSON:** formato de texto para datos; es el idioma común entre Angular y Express.
- **Middleware:** función `(req, res, next)` que corre en una petición. Sirve para procesar JSON (`express.json()`), habilitar CORS (`cors()`), capturar errores o responder 404.
- **Códigos de estado HTTP:** 200 OK, 201 Created, 204 No Content, 400 Bad Request, 404 Not Found, 500 Internal Server Error. Son el contrato de la API.
- **Pool de conexiones (`pg.Pool`):** grupo de conexiones reutilizables a PostgreSQL. Existe porque abrir una conexión nueva por cada petición es lento y agota recursos.
- **Consulta parametrizada:** usar `$1`, `$2` y un arreglo de valores en vez de pegar strings. Existe para evitar **SQL injection**.
- **CORS:** mecanismo del navegador que permite o bloquea peticiones entre orígenes distintos. Angular está en `localhost:4200` y la API en `localhost:3000`: sin CORS el navegador bloquea la respuesta. `curl` no aplica CORS y CORS no protege al backend de ataques.
- **Variable de entorno:** configuración externa al código (`PORT`, `DATABASE_URL`). Existe para no hardcodear credenciales.

## Paso 1.1 — Crear `src/db.js`

Crea `~/lab/04-backend/node/api-tareas/src/db.js` con exactamente este contenido:

```js
import pg from 'pg';

const { Pool } = pg;

const connectionString =
  process.env.DATABASE_URL ??
  'postgres://lab:labpass@localhost:5432/labdb';

export const pool = new Pool({ connectionString });

export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS tareas (
      id SERIAL PRIMARY KEY,
      titulo TEXT NOT NULL,
      completada BOOLEAN NOT NULL DEFAULT FALSE,
      creada_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
}
```

**Qué es y qué hace cada pieza:**

- `import pg from 'pg'`: importa el paquete `pg`. Como `pg` es CommonJS, en ESM se importa por defecto y luego se desestructura.
- `const { Pool } = pg`: obtiene la clase `Pool`. Un **pool** es un grupo de conexiones abiertas que se reutilizan; evita abrir una conexión nueva en cada petición.
- `connectionString`: dirección de la base. `process.env.DATABASE_URL` permite configurarla con variable de entorno; `??` significa "si no existe, usa lo de la derecha".
- `export const pool = new Pool(...)`: crea el pool una sola vez y lo exporta para que `app.js` lo use.
- `CREATE TABLE IF NOT EXISTS tareas`: crea la tabla si no existe (idempotente). `SERIAL PRIMARY KEY` es id autoincremental; `TEXT NOT NULL` texto obligatorio; `BOOLEAN DEFAULT FALSE` booleano por defecto falso; `TIMESTAMPTZ DEFAULT NOW()` fecha/hora con zona horaria.

## Paso 1.2 — Crear `src/app.js`

Crea `~/lab/04-backend/node/api-tareas/src/app.js` con exactamente este contenido:

```js
import express from 'express';
import cors from 'cors';
import { pool } from './db.js';

export const app = express();

app.use(cors());
app.use(express.json());

function parseId(valor) {
  const id = Number(valor);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function leerTitulo(body) {
  if (typeof body?.titulo !== 'string') return null;
  const titulo = body.titulo.trim();
  return titulo.length > 0 ? titulo : null;
}

app.get('/api/salud', (req, res) => {
  res.json({ ok: true });
});

app.get('/api/tareas', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM tareas ORDER BY id');
  res.json(rows);
});

app.get('/api/tareas/:id', async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: 'id inválido' });
  }

  const { rows } = await pool.query('SELECT * FROM tareas WHERE id = $1', [id]);
  if (rows.length === 0) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }
  res.json(rows[0]);
});

app.post('/api/tareas', async (req, res) => {
  const titulo = leerTitulo(req.body);
  if (titulo === null) {
    return res.status(400).json({ error: 'El título es obligatorio' });
  }

  const { rows } = await pool.query(
    'INSERT INTO tareas (titulo) VALUES ($1) RETURNING *',
    [titulo],
  );
  res.status(201).json(rows[0]);
});

app.put('/api/tareas/:id', async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: 'id inválido' });
  }

  const titulo = leerTitulo(req.body);
  if (titulo === null) {
    return res.status(400).json({ error: 'El título es obligatorio' });
  }

  if (req.body?.completada !== undefined && typeof req.body.completada !== 'boolean') {
    return res.status(400).json({ error: 'completada debe ser booleano' });
  }

  const completada = req.body?.completada === true;

  const { rows } = await pool.query(
    'UPDATE tareas SET titulo = $1, completada = $2 WHERE id = $3 RETURNING *',
    [titulo, completada, id],
  );

  if (rows.length === 0) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }
  res.json(rows[0]);
});

app.delete('/api/tareas/:id', async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: 'id inválido' });
  }

  const { rowCount } = await pool.query('DELETE FROM tareas WHERE id = $1', [id]);
  if (rowCount === 0) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }
  res.status(204).end();
});

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});
```

**Explicación de cada bloque:**

- `app.use(cors())`: agrega cabeceras CORS para que el navegador de Angular (`http://localhost:4200`) pueda llamar a la API (`http://localhost:3000`). CORS es una regla del **navegador**; `curl` no la aplica y no protege al backend de ataques.
- `app.use(express.json())`: lee el cuerpo JSON de las peticiones y lo deja en `req.body`.
- `parseId(valor)`: convierte el parámetro de la URL (texto) a número y valida que sea entero positivo; si no, devuelve `null` y la ruta responde 400.
- `leerTitulo(body)`: revisa que `body.titulo` sea string, le quita espacios con `.trim()` y rechaza vacío. `body?.titulo` evita error si no viene body.
- `GET /api/salud`: endpoint de salud; responde `{ "ok": true }` con 200.
- `GET /api/tareas`: `pool.query` devuelve `{ rows }`; `res.json(rows)` responde 200 con el arreglo.
- `GET /api/tareas/:id`: `:id` es parámetro de ruta; usa `$1` y `[id]` (consulta parametrizada). Si no hay filas, 404; si hay, 200 con la fila.
- `POST /api/tareas`: valida; `INSERT ... RETURNING *` devuelve la fila creada con su id; responde **201 Created**.
- `PUT /api/tareas/:id`: valida id, título y que `completada` sea booleano si viene; actualiza y devuelve la fila con `RETURNING *`; si no existe, 404.
- `DELETE /api/tareas/:id`: `rowCount` dice cuántas filas borró; si 0, 404; si borró, **204 No Content** sin cuerpo.
- `app.use((req, res) => ...)`: middleware 404 para rutas que no existen; debe ir después de todas las rutas.
- `app.use((err, req, res, next) => ...)`: middleware de errores; **tiene 4 parámetros** y Express lo reconoce por eso. En Express 5, si un handler `async` falla, el error llega aquí automáticamente; se loguea y se responde 500 sin exponer detalles internos.
- **Seguridad:** todas las consultas usan `$1`, `$2`, `$3` y un arreglo de valores; nunca concatenes strings con datos del usuario. Eso evita **SQL injection**.

## Paso 1.3 — Crear `src/server.js`

Crea `~/lab/04-backend/node/api-tareas/src/server.js` con exactamente este contenido:

```js
import { app } from './app.js';
import { initDb } from './db.js';

const PORT = Number(process.env.PORT ?? 3000);

await initDb();

app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});
```

**Qué hace cada línea:**

- `import { app } from './app.js'`: trae la aplicación Express con rutas y middlewares. En ESM local los imports llevan `.js`.
- `import { initDb } from './db.js'`: trae la función que crea la tabla.
- `PORT`: toma la variable de entorno `PORT` o usa 3000 por defecto.
- `await initDb()`: espera a que la tabla exista antes de aceptar peticiones; en ESM se puede usar `await` arriba del todo.
- `app.listen(PORT, ...)`: abre el puerto 3000 y ejecuta el callback cuando está listo.

## Paso 1.4 — Levantar y probar el backend

```bash
cd ~/lab/04-backend/node/api-tareas
npm start
```

**VAS A VER:** `API escuchando en http://localhost:3000`. Deja esta terminal corriendo.

En otra terminal:

```bash
curl -s -i http://localhost:3000/api/salud
curl -s -i -X POST http://localhost:3000/api/tareas -H "Content-Type: application/json" -d '{"titulo":"Estudiar Node"}'
curl -s http://localhost:3000/api/tareas
curl -s -i http://localhost:3000/api/tareas/1
curl -s -i -X PUT http://localhost:3000/api/tareas/1 -H "Content-Type: application/json" -d '{"titulo":"Estudiar Node y Express","completada":true}'
curl -s -i -X POST http://localhost:3000/api/tareas -H "Content-Type: application/json" -d '{"titulo":""}'
curl -s -i http://localhost:3000/api/tareas/99999
curl -s -i -X DELETE http://localhost:3000/api/tareas/1
docker exec pg-lab psql -U lab -d labdb -c "SELECT id, titulo, completada FROM tareas ORDER BY id;"
```

**VAS A VER:** 200 con `{"ok":true}`; 201 con la tarea creada; lista JSON; 200 por id; 200 actualizada; 400 con `{"error":"El título es obligatorio"}`; 404 con `{"error":"Tarea no encontrada"}`; 204 al borrar; y en `psql` las filas que quedaron.

## Paso 1.5 — Probar la API con Postman (alternativa gráfica a `curl`)

**Qué es Postman:** un cliente HTTP con interfaz gráfica. Sirve para armar peticiones (método, URL, headers, body JSON) y ver la respuesta (status, headers, body) sin escribir `curl`. Es lo mismo que hace `curl` por debajo: ambos hablan HTTP contra `http://localhost:3000`. Como Postman no es un navegador, **no aplica CORS**; si la petición falla en Postman es un problema de la API, no de CORS.

Si no lo tienes instalado, descárgalo de https://www.postman.com/downloads/ (versión desktop para Windows; tu API en WSL se alcanza en `http://localhost:3000`).

### 1. Crear una colección y una variable `baseUrl`

1. Abre Postman y haz clic en **Collections** → **+** (New Collection).
2. Nómbrala `API Tareas`.
3. Selecciona la colección → pestaña **Variables**.
4. Agrega la variable:
   - **Variable:** `baseUrl`
   - **Initial value:** `http://localhost:3000`
   - **Current value:** `http://localhost:3000`
5. Guarda. Ahora en las URLs puedes escribir `{{baseUrl}}/api/salud` en vez de la URL completa.

### 2. Crear las peticiones de la colección

Con la API corriendo (`npm start` en `api-tareas`), agrega una petición por cada fila. En cada una: elige el **método** arriba a la izquierda, escribe la **URL**, y si tiene body ve a **Body → raw → tipo JSON** (el selector que dice `Text` cámbialo a `JSON`). Escribe el JSON tal cual, sin comillas extra.

| Nombre en Postman | Método | URL | Body (raw → JSON) | Respuesta esperada |
|---|---|---|---|---|
| Salud | GET | `{{baseUrl}}/api/salud` | — | 200 `{"ok": true}` |
| Listar tareas | GET | `{{baseUrl}}/api/tareas` | — | 200 arreglo JSON |
| Crear tarea | POST | `{{baseUrl}}/api/tareas` | `{"titulo": "Estudiar Node"}` | 201 tarea con `id` |
| Obtener por id | GET | `{{baseUrl}}/api/tareas/1` | — | 200 tarea o 404 |
| Actualizar tarea | PUT | `{{baseUrl}}/api/tareas/1` | `{"titulo": "Estudiar Node y Express", "completada": true}` | 200 tarea actualizada |
| Validar título vacío | POST | `{{baseUrl}}/api/tareas` | `{"titulo": ""}` | 400 `{"error":"El título es obligatorio"}` |
| Tarea inexistente | GET | `{{baseUrl}}/api/tareas/99999` | — | 404 `{"error":"Tarea no encontrada"}` |
| Eliminar tarea | DELETE | `{{baseUrl}}/api/tareas/1` | — | 204 sin cuerpo |

**Cómo hacerlo en cada petición:**

1. Clic en **+** (New Request) o en **Add a request** dentro de la colección.
2. Pon el nombre de la tabla (por ejemplo `Crear tarea`), el método `POST` y la URL `{{baseUrl}}/api/tareas`.
3. Si hay body: pestaña **Body** → selecciona **raw** → en el desplegable de tipo elige **JSON** → pega `{"titulo": "Estudiar Node"}`.
4. Clic en **Send**.
5. Abajo verás la respuesta:
   - Arriba a la derecha de la respuesta: el **status** (`201 Created`, `400 Bad Request`, etc.).
   - Pestaña **Body**: el JSON devuelto.
   - Pestaña **Headers**: cabeceras de respuesta (ahí verás `Access-Control-Allow-Origin: *`).
6. Guarda cada petición con **Ctrl + S** dentro de la colección `API Tareas`.

**Importante sobre el orden:** crea primero una tarea con **Crear tarea** para que exista el `id` (normalmente `1`; si ya tienes datos, usa el `id` que devuelva el POST) y después prueba **Obtener por id**, **Actualizar** y **Eliminar**.

**Opcional — tests automáticos en Postman:** en la pestaña **Scripts → Post-response** (o **Tests** según versión) de una petición puedes agregar una verificación:

```js
pm.test('status 201', () => {
  pm.response.to.have.status(201);
});
```

Luego corre la colección con **Run collection** para ejecutar todas las peticiones y ver cuáles pasan.

**Opcional — documentar en el repo:** puedes exportar la colección (**...** de la colección → **Export**) y guardarla como `api-tareas/postman/api-tareas.postman_collection.json`.

## Checkpoint Fase 1

Pega en el chat:

1. `src/db.js`, `src/app.js` y `src/server.js`.
2. Salida de `npm start`.
3. Salida de los `curl` (200, 201, 204, 400 y 404).
4. Salida del `SELECT` en `psql`.
5. Explica con tus palabras: **¿qué es un middleware, qué hace `$1` y para qué sirve CORS?**

---

# FASE 2 — Tests y documentación del backend

## Conceptos: qué es, qué hace y para qué sirve

- **Prueba funcional:** verificas desde fuera que el endpoint responde lo esperado (con `curl`). Sirve para validar el contrato HTTP.
- **Prueba automatizada/técnica:** código que ejecuta la prueba por ti y falla si algo se rompe. Node 22 trae `node --test` y `fetch`; sirve para detectar regresiones.
- **README técnico:** documentación de cómo levantar el proyecto, endpoints y pruebas. Sirve para que otro desarrollador use la API sin leer todo el código.
- **MySQL vs PostgreSQL:** misma idea relacional; cambian driver (`mysql2/promise`), placeholders (`?`), auto-incremento (`AUTO_INCREMENT`), booleanos (`TINYINT(1)`) y `insertId` en vez de `RETURNING`.

## Paso 2.1 — Crear `api-tareas/README.md`

Crea `~/lab/04-backend/node/api-tareas/README.md` con este contenido:

````md
# API de tareas

## Requisitos
- Node.js 22+
- PostgreSQL 17 en Docker (`pg-lab`, base `labdb`, usuario `lab`, contraseña `labpass`)

## Levantar PostgreSQL
```bash
docker start pg-lab
docker exec pg-lab pg_isready -U lab -d labdb
```

## Levantar la API
```bash
npm install
npm start
```

Variables: `PORT` (por defecto 3000), `DATABASE_URL` (por defecto `postgres://lab:labpass@localhost:5432/labdb`).

## Endpoints
| Método | Ruta | Body | Éxito | Errores |
|---|---|---|---|---|
| GET | /api/salud | — | 200 `{ ok: true }` | — |
| GET | /api/tareas | — | 200 lista | 500 |
| GET | /api/tareas/:id | — | 200 tarea | 400, 404 |
| POST | /api/tareas | `{ "titulo": "texto" }` | 201 tarea | 400 |
| PUT | /api/tareas/:id | `{ "titulo": "texto", "completada": true }` | 200 tarea | 400, 404 |
| DELETE | /api/tareas/:id | — | 204 | 400, 404 |

## Probar con curl
```bash
curl -s -i -X POST http://localhost:3000/api/tareas \
  -H "Content-Type: application/json" -d '{"titulo":"Estudiar Node"}'
```

## Tests
```bash
npm test
```

## Si la base fuera MySQL
Cambia el driver a `mysql2/promise`, los placeholders `$1` por `?`, `SERIAL` por `INT AUTO_INCREMENT`, `RETURNING *` por `insertId` + `SELECT`, y el booleano por `TINYINT(1)`.
````

## Paso 2.2 — Crear `test/tareas.test.js`

Crea la carpeta `test/` y el archivo `~/lab/04-backend/node/api-tareas/test/tareas.test.js` con exactamente este contenido:

```js
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/app.js';
import { initDb, pool } from '../src/db.js';

let server;
let baseUrl;

before(async () => {
  await initDb();
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
  await pool.end();
});

test('GET /api/salud responde ok', async () => {
  const res = await fetch(`${baseUrl}/api/salud`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
});

test('POST /api/tareas crea una tarea', async () => {
  const res = await fetch(`${baseUrl}/api/tareas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titulo: 'Tarea de prueba' }),
  });
  assert.equal(res.status, 201);
  const tarea = await res.json();
  assert.equal(tarea.titulo, 'Tarea de prueba');
  assert.ok(tarea.id);
  await fetch(`${baseUrl}/api/tareas/${tarea.id}`, { method: 'DELETE' });
});

test('POST /api/tareas rechaza título vacío', async () => {
  const res = await fetch(`${baseUrl}/api/tareas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titulo: '' }),
  });
  assert.equal(res.status, 400);
});

test('GET /api/tareas/:id inexistente devuelve 404', async () => {
  const res = await fetch(`${baseUrl}/api/tareas/999999`);
  assert.equal(res.status, 404);
});
```

**Qué hace cada parte:** `node:test` agrupa tests con `test()`; `before` levanta la app en un puerto libre (`0`) y espera a que escuche; `fetch` hace peticiones reales contra Express y PostgreSQL; `assert.equal` compara status; `after` cierra el servidor y el pool para que el proceso termine.

## Paso 2.3 — Agregar el script de tests y correrlos

```bash
cd ~/lab/04-backend/node/api-tareas
npm pkg set scripts.test="node --test"
npm test
```

**VAS A VER:** 4 tests pasando. Si falla, pega el error completo.

## Checkpoint Fase 2

Pega en el chat:

1. Salida de `npm test` (deben pasar los 4 tests).
2. Tu `api-tareas/README.md`.
3. Explica: **¿qué es una prueba funcional vs una prueba automatizada? ¿Qué cambiarías para usar MySQL?**

---

# FASE 3 — Angular: servicio, `HttpClient` y estados de carga/error/vacío

## Conceptos: qué es, qué hace y para qué sirve

- **Servicio (`ng generate service tareas`):** clase que centraliza el acceso a datos. Existe para que el componente no se llene de URLs y lógica HTTP. En Angular 22 el CLI genera `@Service()`.
- **Inyección de dependencias + `inject()`:** Angular crea las dependencias y te las entrega con `inject(Tareas)`. Sirve para compartir una instancia y poder testear.
- **`HttpClient`:** servicio de Angular para HTTP. `http.get<Tarea[]>(url)` devuelve un `Observable`; desde Angular 21 está disponible para inyectar por defecto.
- **`Observable` y `subscribe`:** flujo asíncrono. La petición HTTP **no se ejecuta hasta suscribirse** (`.subscribe({ next, error, complete })`). En `complete` se apaga la carga, pero si hay `error`, `complete` no se llama.
- **Signal:** caja reactiva; se lee `tareas()` y se cambia con `.set()`/`.update()`.
- **Estados de UI:** `cargando`, `error`, `tareas`. Sin ellos el usuario ve pantalla en blanco o cree que no hay datos cuando en realidad está cargando o falló.
- **Interfaz TypeScript `Tarea`:** contrato de tipos con `id: number`, `titulo: string`, `completada: boolean`, `creada_en?: string`.

## Paso 3.1 — Generar el servicio

```bash
cd ~/lab/03-frontend/angular/web-tareas
ng generate service tareas
```

Se crean `src/app/tareas.ts` y `src/app/tareas.spec.ts`. Reemplaza `src/app/tareas.ts` por exactamente este contenido:

```ts
import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Tarea {
  id: number;
  titulo: string;
  completada: boolean;
  creada_en?: string;
}

@Service()
export class Tareas {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:3000/api/tareas';

  listar(): Observable<Tarea[]> {
    return this.http.get<Tarea[]>(this.url);
  }

  crear(titulo: string): Observable<Tarea> {
    return this.http.post<Tarea>(this.url, { titulo });
  }

  actualizar(
    id: number,
    cambios: { titulo: string; completada: boolean },
  ): Observable<Tarea> {
    return this.http.put<Tarea>(`${this.url}/${id}`, cambios);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
```

**Qué es y qué hace cada pieza:**

- **Servicio:** clase que centraliza el acceso a la API; el componente no sabe URLs ni detalles HTTP.
- `@Service()`: decorador de Angular 22 que marca la clase como servicio inyectable (equivale al clásico `@Injectable({ providedIn: 'root' })`). Angular crea una instancia compartida.
- `inject(HttpClient)`: pide a Angular el cliente HTTP sin usar constructor; es **inyección de dependencias**.
- `Observable<Tarea[]>`: flujo asíncrono que emitirá datos. `http.get/post/put/delete` devuelve Observables: la petición **no se ejecuta hasta que alguien hace `.subscribe()`**.
- `Tarea`: interfaz TypeScript que describe la forma de los datos; solo existe para el compilador.

## Paso 3.2 — Actualizar `src/app/tareas.spec.ts`

Reemplaza `src/app/tareas.spec.ts` por exactamente este contenido:

```ts
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Tareas } from './tareas';

describe('Tareas', () => {
  let service: Tareas;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Tareas);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
```

**Qué hace:** `TestBed.configureTestingModule` prepara el ambiente de test; `provideHttpClient()` y `provideHttpClientTesting()` permiten inyectar `HttpClient` sin hacer peticiones reales; `TestBed.inject(Tareas)` crea el servicio para probar que se puede instanciar.

## Checkpoint Fase 3 (parcial)

Cuando tengas estos dos archivos, corre:

```bash
cd ~/lab/03-frontend/angular/web-tareas
npx ng test --watch=false
```

**VAS A VER:** 3 tests pasando (2 de `App` + 1 de `Tareas`).

---

# FASE 4 — Angular: componente, formulario reactivo y acciones CRUD

## Conceptos: qué es, qué hace y para qué sirve

- **Formulario reactivo (`ReactiveFormsModule`):** el formulario se define en TypeScript con `FormBuilder`/`FormControl`; la plantilla se conecta con `formControlName`. Existe para validar y manejar estado del formulario de forma explícita y testeable.
- **`Validators`:** reglas de validación declarativas (`required`, `minlength`). El formulario queda `invalid` hasta que se cumplan; sirve para bloquear envíos inválidos y mostrar errores.
- **`ngOnInit`:** ciclo de vida que Angular llama una vez al iniciar el componente; se usa para cargar los datos iniciales.
- **Event binding `(submit)` / `(click)`:** conecta eventos del DOM con métodos de la clase; `(ngSubmit)` es el evento de envío del formulario Angular.
- **Editar:** el formulario cambia entre “crear” y “editar” según `editandoId` (si es `null` crea; si tiene id actualiza).
- **Eliminar y completar:** llaman al servicio y actualizan el signal local de la lista.

## Paso 4.1 — Escribir `src/app/app.ts`

Reemplaza `src/app/app.ts` por exactamente este contenido:

```ts
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Tarea, Tareas } from './tareas';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly tareasService = inject(Tareas);
  private readonly fb = inject(FormBuilder);

  protected readonly title = signal('Gestor de tareas');
  protected readonly tareas = signal<Tarea[]>([]);
  protected readonly cargando = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly editandoId = signal<number | null>(null);

  protected readonly formulario = this.fb.nonNullable.group({
    titulo: ['', [Validators.required, Validators.minLength(3)]],
  });

  ngOnInit(): void {
    this.cargar();
  }

  protected cargar(): void {
    this.cargando.set(true);
    this.error.set(null);

    this.tareasService.listar().subscribe({
      next: (datos) => this.tareas.set(datos),
      error: () => {
        this.error.set('No se pudieron cargar las tareas');
        this.cargando.set(false);
      },
      complete: () => this.cargando.set(false),
    });
  }

  protected guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const titulo = this.formulario.controls.titulo.value.trim();
    if (titulo.length === 0) return;

    const id = this.editandoId();
    const peticion =
      id === null
        ? this.tareasService.crear(titulo)
        : this.tareasService.actualizar(id, {
            titulo,
            completada: this.buscarCompletada(id),
          });

    peticion.subscribe({
      next: () => {
        this.cancelarEdicion();
        this.cargar();
      },
      error: () => this.error.set('No se pudo guardar la tarea'),
    });
  }

  private buscarCompletada(id: number): boolean {
    return this.tareas().find((t) => t.id === id)?.completada ?? false;
  }

  protected editar(tarea: Tarea): void {
    this.editandoId.set(tarea.id);
    this.formulario.setValue({ titulo: tarea.titulo });
  }

  protected cancelarEdicion(): void {
    this.editandoId.set(null);
    this.formulario.reset({ titulo: '' });
  }

  protected alternarCompletada(tarea: Tarea): void {
    this.tareasService
      .actualizar(tarea.id, {
        titulo: tarea.titulo,
        completada: !tarea.completada,
      })
      .subscribe({
        next: (actualizada) => {
          this.tareas.update((lista) =>
            lista.map((t) => (t.id === actualizada.id ? actualizada : t)),
          );
        },
        error: () => this.error.set('No se pudo actualizar la tarea'),
      });
  }

  protected eliminar(id: number): void {
    this.tareasService.eliminar(id).subscribe({
      next: () => {
        this.tareas.update((lista) => lista.filter((t) => t.id !== id));
      },
      error: () => this.error.set('No se pudo eliminar la tarea'),
    });
  }
}
```

**Qué es y qué hace cada pieza:**

- `implements OnInit` + `ngOnInit()`: ciclo de vida que Angular llama una vez al iniciar el componente; carga la lista inicial.
- `tareas`, `cargando`, `error`: **signals** de estado. Se leen con `()` y se actualizan con `.set()`/`.update()`. `error` puede ser `string | null`.
- `editandoId`: signal que dice si el formulario está creando (`null`) o editando una tarea (id).
- `formulario = fb.nonNullable.group(...)`: **formulario reactivo** definido en TypeScript. `titulo` empieza vacío y tiene `Validators.required` y `minLength(3)`. El formulario es inválido mientras no cumpla; la plantilla lo refleja y `guardar()` no envía si es inválido.
- `inject(Tareas)` y `inject(FormBuilder)`: inyección de dependencias sin constructor.
- `cargar()`: pone `cargando` en true, limpia error y se suscribe a `listar()`. En `next` guarda tareas; en `error` muestra mensaje y apaga carga; en `complete` apaga carga. Si hay error, `complete` no se ejecuta, por eso se apaga en ambos.
- `guardar()`: si es inválido marca los campos como tocados (para mostrar error) y sale; si es válido decide `crear` o `actualizar` según `editandoId()`, y al terminar limpia formulario y recarga.
- `editar(tarea)`: activa modo edición y carga el título actual en el formulario.
- `alternarCompletada(tarea)`: manda `actualizar` con el booleano contrario y actualiza la lista localmente con `.update()`.
- `eliminar(id)`: llama al servicio y quita la tarea de la lista local con `.filter()`.

## Paso 4.2 — Escribir `src/app/app.html`

Reemplaza todo `src/app/app.html` por exactamente este contenido:

```html
<main class="contenedor">
  <h1>{{ title() }}</h1>

  <form [formGroup]="formulario" (ngSubmit)="guardar()">
    <input
      formControlName="titulo"
      placeholder="Título de la tarea"
      aria-label="Título de la tarea"
    />
    <button type="submit" [disabled]="formulario.invalid">
      {{ editandoId() === null ? 'Agregar' : 'Actualizar' }}
    </button>
    @if (editandoId() !== null) {
      <button type="button" (click)="cancelarEdicion()">Cancelar</button>
    }
    @if (formulario.controls.titulo.touched && formulario.controls.titulo.invalid) {
      <p class="error-campo">
        El título es obligatorio y debe tener al menos 3 caracteres.
      </p>
    }
  </form>

  @if (cargando()) {
    <p>Cargando...</p>
  } @else if (error()) {
    <p class="error">{{ error() }}</p>
    <button type="button" (click)="cargar()">Reintentar</button>
  } @else if (tareas().length === 0) {
    <p>No hay tareas.</p>
  } @else {
    <ul class="lista">
      @for (tarea of tareas(); track tarea.id) {
        <li class="tarea" [class.completada]="tarea.completada">
          <span>{{ tarea.titulo }}</span>
          <button type="button" (click)="alternarCompletada(tarea)">
            {{ tarea.completada ? 'Pendiente' : 'Completar' }}
          </button>
          <button type="button" (click)="editar(tarea)">Editar</button>
          <button type="button" (click)="eliminar(tarea.id)">Eliminar</button>
        </li>
      }
    </ul>
  }
</main>
```

**Qué es y qué hace:**

- `[formGroup]="formulario"`: conecta el `<form>` con el formulario reactivo de TypeScript.
- `formControlName="titulo"`: conecta el `<input>` con el control `titulo` del formulario.
- `(ngSubmit)="guardar()"`: evento de envío del formulario; Angular ejecuta `guardar()`.
- `[disabled]="formulario.invalid"`: **property binding**: deshabilita el botón si el formulario es inválido.
- `@if / @else if / @else`: muestra un solo estado en orden correcto: cargando → error → vacío → lista. Si el orden está mal, se ve “No hay tareas” mientras carga.
- `@for (...; track tarea.id)`: recorre tareas y Angular usa `id` para identificarlas de forma eficiente.
- `[class.completada]="tarea.completada"`: agrega la clase CSS `completada` si la tarea está completada.
- `{{ tarea.completada ? 'Pendiente' : 'Completar' }}`: **ternario** en la plantilla: muestra un texto u otro según el booleano.

## Paso 4.3 — Escribir `src/app/app.css`

Reemplaza `src/app/app.css` por exactamente este contenido:

```css
:host {
  display: block;
  padding: 2rem;
  font-family: system-ui, sans-serif;
  max-width: 720px;
  margin: 0 auto;
}

h1 {
  text-align: center;
}

form {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
  margin-bottom: 1rem;
}

input {
  padding: 0.5rem;
  font-size: 1rem;
  flex: 1 1 220px;
}

button {
  background: #c2185b;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 0.9rem;
  cursor: pointer;
}

button:hover {
  background: #8e1245;
}

button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.error,
.error-campo {
  color: #b00020;
}

.lista {
  list-style: none;
  padding: 0;
}

.tarea {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid #eee;
}

.tarea span {
  flex: 1;
}

.completada span {
  text-decoration: line-through;
  color: #777;
}
```

**Qué hace:** `:host` estiliza el elemento raíz del componente; los selectores `form`, `input`, `button`, `.tarea`, `.completada` aplican solo a la plantilla de este componente gracias a la encapsulación de Angular (`ViewEncapsulation.Emulated`). `.completada span` tacha el título de las tareas terminadas.

## Paso 4.4 — Escribir `src/app/app.spec.ts`

Reemplaza `src/app/app.spec.ts` por exactamente este contenido:

```ts
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Gestor de tareas');
  });

  it('should disable submit button when form is invalid', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const boton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(boton.disabled).toBe(true);
  });
});
```

**Qué hace cada pieza:** `TestBed.configureTestingModule` prepara el entorno de pruebas del componente; `providers` con `provideHttpClient()` y `provideHttpClientTesting()` evitan que los tests hagan peticiones reales a internet; `TestBed.createComponent(App)` crea el componente; `await fixture.whenStable()` espera a que Angular estabilice la vista; `querySelector` busca elementos en el DOM renderizado; `expect(...).toContain(...)` verifica el texto del `h1`; el tercer test verifica que el botón de guardar esté deshabilitado con el formulario vacío.

## Paso 4.5 — Levantar Angular y probar el flujo completo

En una terminal deja corriendo la API (`npm start` en `api-tareas`). En otra:

```bash
cd ~/lab/03-frontend/angular/web-tareas
npm start
```

Abre `http://localhost:4200/`.

**Prueba esta secuencia:**

1. Al cargar aparece `Cargando...` y luego la lista (o `No hay tareas.` si está vacía).
2. Escribe un título de 1-2 letras: el botón debe estar deshabilitado y, al tocar el campo, mostrar el mensaje de error.
3. Escribe `Comprar pan` y presiona **Agregar**: la tarea aparece en la lista y en PostgreSQL.
4. Clic en **Completar**: el texto se tacha y en la API queda `completada: true`.
5. Clic en **Editar**, cambia el título y guarda con **Actualizar**: se actualiza en pantalla y en la base.
6. Clic en **Eliminar**: desaparece de la lista y de la base.
7. Recarga la página: los cambios persisten.
8. Corre los tests:

```bash
npx ng test --watch=false
```

**VAS A VER:** 4 tests pasando (3 de `App` + 1 de `Tareas`).

## Paso 4.6 — Probar el estado de error

1. Detén la API (`Ctrl + C` en `api-tareas`).
2. Recarga Angular: debe verse el mensaje `No se pudieron cargar las tareas` y el botón `Reintentar`.
3. Vuelve a levantar la API (`npm start` en `api-tareas`) y presiona `Reintentar`: la lista vuelve a cargar.

**Qué demuestra:** que Angular maneja el error real y no se queda pegado en `Cargando...`.

## Checkpoint Fases 3–4

Pega en el chat:

1. `src/app/tareas.ts` y `src/app/tareas.spec.ts`.
2. `src/app/app.ts`, `src/app/app.html`, `src/app/app.css` y `src/app/app.spec.ts`.
3. Salida de `npx ng test --watch=false`.
4. Confirmación de que probaste el flujo completo y el estado de error.
5. Explica: **¿qué es un servicio, qué hace `subscribe`, qué es un formulario reactivo y qué hace `Validators.minLength(3)`?**

---

# FASE 5 — Cierre, documentación final y preguntas de entrevista

## Paso 5.1 — README general del proyecto

Crea `~/lab/12-entrevista/test-aprendizaje-crud/README-PROYECTO.md` con este contenido (puedes mejorarlo):

```md
# Gestor de Tareas — Angular + Node.js + PostgreSQL

## Arquitectura
Angular 22 (http://localhost:4200) → API REST Express 5 (http://localhost:3000) → PostgreSQL 17 (Docker pg-lab).

## Cómo levantar todo
1. Base de datos:
   docker start pg-lab
   docker exec pg-lab pg_isready -U lab -d labdb
2. Backend:
   cd ~/lab/04-backend/node/api-tareas
   npm install
   npm start
3. Frontend:
   cd ~/lab/03-frontend/angular/web-tareas
   npm install
   npm start
4. Abrir http://localhost:4200

## Endpoints
- GET /api/salud → 200 { ok: true }
- GET /api/tareas → 200 lista
- GET /api/tareas/:id → 200 / 400 / 404
- POST /api/tareas { titulo } → 201 / 400
- PUT /api/tareas/:id { titulo, completada } → 200 / 400 / 404
- DELETE /api/tareas/:id → 204 / 400 / 404

## Tests
- Backend: cd api-tareas && npm test
- Frontend: cd web-tareas && npx ng test --watch=false

## Mejoras para producción
Variables de entorno para URL/credenciales, CORS restringido por origen, autenticación/autorización, validación más estricta, rate limiting, helmet, índices en la base, logs, Docker, HTTPS y CI.
```

## Checkpoint Fase 5 y checklist final

Marca el checklist de criterios de aceptación de la sección 2 y pégame:

1. Checklist completo marcado.
2. `README-PROYECTO.md`.
3. Salida de `npm test` (backend) y `npx ng test --watch=false` (frontend).
4. Salidas de `curl` de 200, 201, 204, 400 y 404.
5. Cuéntame en 5 líneas qué fue lo más difícil y qué aprendiste.

---

## Preguntas de entrevista para responder con tus palabras

Al cerrar el test te haré estas preguntas:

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

---

## Después de este test

Cuando todo lo anterior esté funcionando y entiendas cada pieza, haremos el **test cronometrado de 60 minutos** con un enunciado nuevo parecido al de mañana (mismas tecnologías: Angular + Node.js + Express + PostgreSQL/MySQL + REST + validaciones + estados + tests + README), sin guía paso a paso y sin ayuda. Ese será el ensayo real.

**Empieza por la Fase 0, Paso 0.1, y pega el Checkpoint Fase 0.**
