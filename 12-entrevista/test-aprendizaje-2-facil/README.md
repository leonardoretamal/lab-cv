# Test de aprendizaje 2 — Lista de pendientes (versión simple)

**NO cronometrado.** Es otro test full-stack para practicar antes del test solo cronometrado. Es **más fácil y simple** que el anterior:

- Backend con **3 endpoints** (`GET`, `POST`, `DELETE`) y una tabla de **2 columnas**.
- Frontend sin edición ni completar: solo **listar, agregar y eliminar**.
- Un solo formulario reactivo con validación `required`.
- 4 tests de backend y 3 tests de Angular.

Todo está en este único archivo: pasos, código exacto que debe quedar en cada archivo y qué debes verificar.

**Proyectos nuevos:**

```text
~/lab/04-backend/node/api-pendientes/       ← backend Express 5 + PostgreSQL
~/lab/03-frontend/angular/web-pendientes/   ← frontend Angular 22
```

**Base de datos:** la misma de `pg-lab` (`postgres://lab:labpass@localhost:5432/labdb`), pero con una tabla nueva: `pendientes`.

---

## 1. Qué vas a construir

```text
Navegador (http://localhost:4200)
        │  HTTP + JSON
        ▼
Angular 22  ──────────────►  API REST Express 5 (http://localhost:3000)
                                 │  SQL parametrizado ($1)
                                 ▼
                          PostgreSQL (Docker pg-lab, tabla pendientes)
```

### Tabla `pendientes`

| Columna | Tipo | Restricción |
|---|---|---|
| `id` | `SERIAL` | `PRIMARY KEY` |
| `titulo` | `TEXT` | `NOT NULL` |

### Endpoints

| Método | Ruta | Body JSON | Éxito | Error |
|---|---|---|---|---|
| GET | `/api/pendientes` | — | 200 lista `[ {...} ]` | 500 |
| POST | `/api/pendientes` | `{ "titulo": "..." }` | 201 pendiente creado | 400 título vacío |
| DELETE | `/api/pendientes/:id` | — | 204 sin cuerpo | 400 id inválido, 404 no existe |

### Criterios de aceptación

- [ ] Backend corre en `http://localhost:3000` y conecta con PostgreSQL.
- [ ] `GET`, `POST` y `DELETE` funcionan con los códigos 200, 201, 204, 400 y 404.
- [ ] SQL parametrizado con `$1` (sin concatenar strings).
- [ ] CORS, middleware 404 y middleware de errores.
- [ ] `npm test` del backend pasa (4 tests).
- [ ] Angular usa arquitectura por capas: modelo en `core/models/pendiente.model.ts`, servicio en `core/services/pendientes.ts`, pantalla en `features/lista-pendientes/` y `App` como shell.
- [ ] Angular lista, agrega y elimina pendientes contra la API.
- [ ] Angular muestra **Cargando... → error → vacío → lista** en ese orden.
- [ ] Formulario reactivo con `Validators.required`, mensaje de error y botón deshabilitado si es inválido.
- [ ] `npx ng test --watch=false` en Angular pasa (3 tests).
- [ ] README del backend con endpoints y `curl`.

---

# FASE 0 — Entorno y creación de proyectos

## Conceptos: qué es, qué hace y para qué sirve

- **Backend:** parte que corre en el servidor (Node/Express). Recibe peticiones HTTP, valida, consulta PostgreSQL y responde JSON. Existe para centralizar datos y reglas que el navegador no debe manejar directamente.
- **Frontend:** parte que corre en el navegador (Angular). Muestra la interfaz y hace peticiones al backend.
- **API REST:** conjunto de endpoints (método HTTP + ruta) que exponen recursos; usa JSON y códigos de estado. Sirve para conectar frontend y backend sin que el frontend sepa de SQL.
- **CORS:** mecanismo del navegador que permite peticiones entre orígenes distintos (`localhost:4200` → `localhost:3000`). El servidor debe enviar `Access-Control-Allow-Origin`; `curl` y Postman no aplican CORS. No protege al backend de ataques.
- **Pool de conexiones:** grupo de conexiones reutilizables a PostgreSQL; evita abrir una conexión nueva por cada petición.
- **Middleware:** función `(req, res, next)` que procesa la petición antes de la ruta o después si hay error.

## Paso 0.1 — Verificar herramientas y base de datos

```bash
node -v
npm -v
ng version
docker start pg-lab
docker exec pg-lab pg_isready -U lab -d labdb
```

**VAS A VER:** Node ≥ `v22.22.3`, npm 10.x, Angular CLI 22.3.x y `accepting connections`.

## Paso 0.2 — Crear el backend

```bash
mkdir -p ~/lab/04-backend/node/api-pendientes
cd ~/lab/04-backend/node/api-pendientes
npm init -y
npm install express@5 cors pg
npm pkg set type=module
npm pkg set scripts.start="node src/server.js"
npm pkg set scripts.dev="node --watch src/server.js"
mkdir src
```

**Qué hace cada comando:** `npm init -y` crea `package.json`; `npm install express@5 cors pg` instala Express, CORS y pg; `npm pkg set type=module` activa `import`/`export`; `npm pkg set scripts.*` define `npm start` y `npm run dev`; `mkdir src` crea la carpeta del código.

**VAS A VER:** `package.json` con `"type": "module"`, `scripts.start`, `scripts.dev` y dependencias `express`, `cors`, `pg`.

## Paso 0.3 — Crear el frontend

```bash
cd ~/lab/03-frontend/angular
ng new web-pendientes
```

Responde: sistema de estilos **CSS**, SSR/SSG **No**, herramientas de IA **None**.

```bash
cd web-pendientes
npm start
```

**VAS A VER:** `Local: http://localhost:4200/` y en el navegador `Hello, web-pendientes`. Luego `Ctrl + C`.

## Checkpoint Fase 0

Pega la salida de `node -v`, `npm -v`, `ng version`, `pg_isready`, `package.json` de `api-pendientes` y las últimas líneas de `ng new web-pendientes`.

---

# FASE 1 — Backend: API REST de pendientes

## Antes de empezar: ¿y si en la entrevista no hay Docker?

**Docker no es obligatorio para usar una base de datos.** Docker solo es una forma cómoda de tener PostgreSQL corriendo. Tu código Node se conecta mediante un **driver** y una **cadena de conexión** (`connectionString`). Si cambias la forma de levantar la base o cambias de PostgreSQL a MySQL/SQLite, normalmente solo cambias `db.js` (y el driver); Express y Angular no se tocan.

- **Driver:** librería que habla con la base (`pg` para PostgreSQL, `mysql2` para MySQL, `better-sqlite3` para SQLite). Traduce tus llamadas JavaScript a SQL.
- **Cadena de conexión:** texto con los datos para conectarse: `postgres://usuario:clave@host:5432/basedatos`.
- **Variable de entorno (`DATABASE_URL`):** guarda esa cadena fuera del código. Tu `db.js` ya la usa con `??`: si existe, se conecta ahí; si no, usa la del laboratorio.

### Opción 1 — PostgreSQL o MySQL ya instalado en la máquina (local)

Si la máquina tiene PostgreSQL o MySQL como servicio, creas la base y el usuario, y pasas la cadena por variable de entorno. **Para PostgreSQL tu `db.js` actual no cambia**:

```bash
DATABASE_URL="postgresql://usuario:clave@localhost:5432/labdb" npm start
```

Para MySQL la URL es `mysql://usuario:clave@localhost:3306/labdb`, pero hay que cambiar el driver y algunos detalles de SQL (ver Opción 3).

### Opción 2 — Base de datos en la nube (Neon, Supabase, Railway, Aiven, etc.)

Te dan una cadena de conexión y la usas como variable de entorno. En PostgreSQL en la nube suele necesitar SSL:

```bash
DATABASE_URL="postgresql://usuario:clave@host.neon.tech:5432/basedatos?sslmode=require" npm start
```

Ventaja: no instalas nada. Desventaja en entrevista: necesitas internet y que el entorno permita salir a ese host; no hardcodees la URL en el código.

### Opción 3 — Cambiar PostgreSQL por MySQL (`mysql2`)

Sigue siendo SQL y la API REST no cambia, pero sí `db.js`:

```bash
npm install mysql2
```

```js
import mysql from 'mysql2/promise';

export const pool = mysql.createPool(
  process.env.DATABASE_URL ?? {
    host: 'localhost',
    port: 3306,
    user: 'lab',
    password: 'labpass',
    database: 'labdb',
  },
);

export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS pendientes (
      id INT AUTO_INCREMENT PRIMARY KEY,
      titulo VARCHAR(255) NOT NULL
    )
  `);
}
```

Diferencias clave PostgreSQL vs MySQL:

| Tema | PostgreSQL (`pg`) | MySQL (`mysql2/promise`) |
|---|---|---|
| Placeholders | `$1`, `$2` | `?` |
| Resultado de `query` | `const { rows } = await pool.query(...)` | `const [rows] = await pool.query(...)` |
| Auto-incremento | `SERIAL` | `INT AUTO_INCREMENT` |
| Insertar y obtener fila | `INSERT ... RETURNING *` | `result.insertId` y luego `SELECT` |
| Borrar y saber cuántas | `rowCount` | `result.affectedRows` |
| Fecha | `TIMESTAMPTZ DEFAULT NOW()` | `TIMESTAMP DEFAULT CURRENT_TIMESTAMP` |
| Booleano | `BOOLEAN` | `TINYINT(1)` |

### Opción 4 — SQLite: base de datos en un archivo, sin servidor

Si no hay PostgreSQL/MySQL ni internet, SQLite te da una base real sin levantar servidor: todo vive en un archivo `.sqlite`.

```bash
npm install better-sqlite3
```

```js
import Database from 'better-sqlite3';

const db = new Database('lab.sqlite');

export function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS pendientes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL
    )
  `);
}
```

Usa `?` para parámetros, `AUTOINCREMENT` en vez de `SERIAL`/`AUTO_INCREMENT`, y es síncrono (`db.prepare(...).all()`), sin `Pool` ni `await`. Ventaja: funciona offline en segundos. Desventaja: la oferta pide PostgreSQL/MySQL; úsalo como plan B y dilo en la entrevista.

### Opción 5 — Repositorio en memoria (sin base de datos)

Si no hay forma de conectar una base y el reloj corre, usa un **repositorio en memoria** (un arreglo JavaScript) para terminar el flujo Angular + API:

```js
let pendientes = [];
let siguienteId = 1;

export const repo = {
  listar: () => pendientes,
  crear: (titulo) => {
    const pendiente = { id: siguienteId++, titulo };
    pendientes.push(pendiente);
    return pendiente;
  },
  eliminar: (id) => {
    const antes = pendientes.length;
    pendientes = pendientes.filter((p) => p.id !== id);
    return antes !== pendientes.length;
  },
};
```

Luego en `app.js` usas `repo.listar()`, `repo.crear(titulo)` y `repo.eliminar(id)` en vez de `pool.query(...)`. Para la entrevista dilo en voz alta: “la capa de datos está aislada; ahora uso memoria para priorizar el flujo completo y en producción la reemplazo por PostgreSQL/MySQL sin tocar Angular ni los endpoints”.

### Estrategia para el live coding

1. **Pregunta a los entrevistadores:** “¿Tienen PostgreSQL o MySQL disponible o me dan una cadena de conexión? ¿Hay restricción de red? ¿Puedo usar SQLite o memoria para avanzar?”
2. Si hay PostgreSQL/MySQL: usar `DATABASE_URL` por variable de entorno (tu `db.js` ya lo soporta).
3. Si no hay base: avanzar con memoria o SQLite para tener el CRUD vertical funcionando; decirlo claro y explicar cómo se cambiaría a PostgreSQL/MySQL.

**Trampas comunes al conectar otra base:**

- Cloud PostgreSQL suele pedir `?sslmode=require`.
- Host equivocado: `localhost` no es lo mismo desde Windows, WSL o un contenedor; desde WSL para llegar a un servicio de Windows a veces hay que usar la IP del host (`/etc/resolv.conf`), no `localhost`.
- Puertos: PostgreSQL 5432, MySQL 3306.
- Usuario sin permisos sobre la base o base que no existe.
- Confundir `$1` (PostgreSQL) con `?` (MySQL/SQLite).
- No cerrar el pool en tests (`pool.end()`); no poner credenciales en el código ni en Git: siempre variables de entorno.

## Paso 1.1 — Crear `src/db.js`

Crea `~/lab/04-backend/node/api-pendientes/src/db.js` con exactamente este contenido:

```js
import pg from 'pg';

const { Pool } = pg;

const connectionString =
  process.env.DATABASE_URL ??
  'postgres://lab:labpass@localhost:5432/labdb';

export const pool = new Pool({ connectionString });

export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS pendientes (
      id SERIAL PRIMARY KEY,
      titulo TEXT NOT NULL
    )
  `);
}
```

**Qué hace:** `Pool` administra conexiones reutilizables; `connectionString` sale de la variable de entorno o usa la base del laboratorio; `initDb()` crea la tabla `pendientes` con `id` autoincremental y `titulo` obligatorio si no existe.

## Paso 1.2 — Crear `src/app.js`

Crea `~/lab/04-backend/node/api-pendientes/src/app.js` con exactamente este contenido:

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

app.get('/api/pendientes', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM pendientes ORDER BY id');
  res.json(rows);
});

app.post('/api/pendientes', async (req, res) => {
  const titulo =
    typeof req.body?.titulo === 'string' ? req.body.titulo.trim() : '';

  if (titulo.length === 0) {
    return res.status(400).json({ error: 'El título es obligatorio' });
  }

  const { rows } = await pool.query(
    'INSERT INTO pendientes (titulo) VALUES ($1) RETURNING *',
    [titulo],
  );
  res.status(201).json(rows[0]);
});

app.delete('/api/pendientes/:id', async (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: 'id inválido' });
  }

  const { rowCount } = await pool.query(
    'DELETE FROM pendientes WHERE id = $1',
    [id],
  );
  if (rowCount === 0) {
    return res.status(404).json({ error: 'Pendiente no encontrado' });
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

**Qué es y qué hace cada parte:**

- `app.use(cors())`: permite llamadas desde Angular (`localhost:4200`).
- `app.use(express.json())`: convierte el body JSON en `req.body`.
- `parseId`: valida que `:id` sea entero positivo; si no, `null` y la ruta responde 400.
- `GET /api/pendientes`: devuelve todas las filas ordenadas por id.
- `POST /api/pendientes`: valida que `titulo` sea texto no vacío después de `.trim()`; inserta con `$1` y devuelve la fila con **201**.
- `DELETE /api/pendientes/:id`: borra con `$1`; si `rowCount` es 0 devuelve **404**; si borró, **204** sin cuerpo.
- Middleware 404: responde `Ruta no encontrada` a cualquier ruta que no exista; va después de las rutas.
- Middleware de errores: 4 parámetros `(err, req, res, next)`; loguea y responde **500** sin exponer detalles.

## Paso 1.3 — Crear `src/server.js`

Crea `~/lab/04-backend/node/api-pendientes/src/server.js` con exactamente este contenido:

```js
import { app } from './app.js';
import { initDb } from './db.js';

const PORT = Number(process.env.PORT ?? 3000);

await initDb();

app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});
```

**Qué hace:** importa la app y `initDb`; lee `PORT` (3000 por defecto); espera a crear la tabla; levanta el servidor y muestra el mensaje.

## Paso 1.4 — Levantar y probar con `curl`

```bash
cd ~/lab/04-backend/node/api-pendientes
npm start
```

**VAS A VER:** `API escuchando en http://localhost:3000`. En otra terminal:

```bash
curl -s -i http://localhost:3000/api/pendientes
curl -s -i -X POST http://localhost:3000/api/pendientes -H "Content-Type: application/json" -d '{"titulo":"Comprar pan"}'
curl -s http://localhost:3000/api/pendientes
curl -s -i -X POST http://localhost:3000/api/pendientes -H "Content-Type: application/json" -d '{"titulo":""}'
curl -s -i -X DELETE http://localhost:3000/api/pendientes/1
curl -s -i -X DELETE http://localhost:3000/api/pendientes/99999
docker exec pg-lab psql -U lab -d labdb -c "SELECT id, titulo FROM pendientes ORDER BY id;"
```

**VAS A VER:** 200 con lista vacía al inicio; 201 con el pendiente creado (`id`, `titulo`); lista con el pendiente; 400 con `{"error":"El título es obligatorio"}`; 204 al borrar; 404 con `{"error":"Pendiente no encontrado"}`; `psql` con las filas que queden.

## Paso 1.5 — Probar con Postman (también desde WSL)

**Qué es Postman:** un cliente HTTP con interfaz gráfica. Sirve para armar peticiones (método, URL, headers, body JSON) y ver la respuesta (status, headers, body) sin escribir `curl`. Habla HTTP igual que `curl`, así que **no aplica CORS** (no es un navegador): si falla en Postman, el problema está en la API.

Ya tienes una colección lista para importar en:

```text
~/lab/12-entrevista/test-aprendizaje-2-facil/postman/api-pendientes.postman_collection.json
```

Incluye la variable `baseUrl = http://localhost:3000` y las peticiones: listar, crear, título vacío (400), eliminar id 1 (204/404) y eliminar inexistente (404), con tests `pm.test` incluidos.

### Opción A — Postman Desktop en Windows (la más simple)

Postman para Windows se comunica con tu API de WSL porque WSL 2 reenvía `localhost` al puerto de la distribución. Descárgalo de https://www.postman.com/downloads/ si no lo tienes.

1. Copia la colección a una carpeta de Windows (por ejemplo Descargas):

```bash
cp ~/lab/12-entrevista/test-aprendizaje-2-facil/postman/api-pendientes.postman_collection.json /mnt/c/Users/b0nfire/Downloads/
```

2. Abre Postman en Windows → **Import** (arriba a la izquierda) → arrastra el archivo `api-pendientes.postman_collection.json` o búscalo en `C:\Users\b0nfire\Downloads\`.
3. Se crea la colección **API Pendientes (test 2)** con la variable `baseUrl`.
4. Levanta la API en WSL (`npm start` en `api-pendientes`).
5. En Postman haz clic en cada petición y luego en **Send**:

| Petición | Método | URL | Body (raw → JSON) | Esperado |
|---|---|---|---|---|
| 1. Listar pendientes | GET | `{{baseUrl}}/api/pendientes` | — | 200 lista |
| 2. Crear pendiente | POST | `{{baseUrl}}/api/pendientes` | `{"titulo":"Comprar pan"}` | 201 con `id` |
| 3. Título vacío | POST | `{{baseUrl}}/api/pendientes` | `{"titulo":""}` | 400 |
| 4. Eliminar pendiente | DELETE | `{{baseUrl}}/api/pendientes/1` | — | 204 o 404 |
| 5. Eliminar inexistente | DELETE | `{{baseUrl}}/api/pendientes/99999` | — | 404 |

6. En cada respuesta revisa arriba a la derecha el **status** (`200 OK`, `201 Created`, `400 Bad Request`, `204 No Content`, `404 Not Found`), la pestaña **Body** (JSON) y **Headers** (ahí verás `Access-Control-Allow-Origin: *`).
7. Si `http://localhost:3000` no responde desde Postman en Windows, en WSL ejecuta `hostname -I` y usa esa IP en la variable `baseUrl` de la colección (por ejemplo `http://172.24.x.x:3000`), o verifica que la API esté corriendo en la terminal de WSL.

**Si quieres crear la colección a mano:** **Collections → +** (API Pendientes) → pestaña **Variables** → agrega `baseUrl` con valor `http://localhost:3000` → **Add a request** por cada fila de la tabla → para el body: **Body → raw → tipo JSON**.

### Opción B — Postman Desktop para Linux dentro de WSL (GUI con WSLg)

Tu WSL tiene WSLg (puede abrir ventanas de Linux). Descarga Postman para Linux y ejecútalo dentro de WSL:

```bash
mkdir -p ~/tools && cd ~/tools
curl -L -o postman.tar.gz https://dl.pstmn.io/download/latest/linux_64
tar -xzf postman.tar.gz
rm postman.tar.gz
./Postman/Postman
```

Si aparece un error de sandbox, pruébalo con:

```bash
./Postman/Postman --no-sandbox
```

Luego en Postman: **Import** → `File` → `~/lab/12-entrevista/test-aprendizaje-2-facil/postman/api-pendientes.postman_collection.json` → **Send** en cada petición. Si faltan librerías o la ventana no abre, usa la **Opción A** o la **Opción C** (Newman).

### Opción C — Newman: la CLI de Postman dentro de WSL (sin interfaz)

**Newman** es la herramienta de línea de comandos de Postman: ejecuta una colección de Postman desde la terminal de WSL y muestra el resultado de cada petición y sus tests. Con la API levantada (`npm start` en `api-pendientes`), corre:

```bash
cd ~/lab/12-entrevista/test-aprendizaje-2-facil
npx --yes newman run postman/api-pendientes.postman_collection.json
```

**VAS A VER:** 5 requests ejecutadas con sus checks pasando (status 200, 201, 400, 204/404 y 404). Si `npx` tarda la primera vez, está descargando Newman.

### Opción D — Postman Web (navegador)

Entra a https://web.postman.co/ e inicia sesión; para llamar a `localhost` normalmente te pide instalar el **Postman Desktop Agent**. Si ya tienes Postman Desktop (Opción A), no necesitas esta opción.

### Tests automáticos en Postman (opcional)

La colección ya trae scripts `pm.test` en la pestaña **Scripts → Post-response**. También puedes correr toda la colección con **Run collection** en la app de Postman y ver el resumen de checks pasando.

> **Nota:** `curl` y Postman sirven para lo mismo (probar la API por HTTP). Usa `curl` cuando quieras copiar/pegar rápido en la terminal y Postman cuando quieras guardar la colección, ver la respuesta cómodamente y correr checks.

## Checkpoint Fase 1

Pega:

1. `src/db.js`, `src/app.js`, `src/server.js`.
2. Salida de los `curl` (200, 201, 400, 204, 404).
3. Salida del `SELECT` en `psql`.

---

# FASE 2 — Tests y README del backend

## Paso 2.1 — Crear `README.md` del backend

Crea `~/lab/04-backend/node/api-pendientes/README.md` con exactamente este contenido:

````md
# API de pendientes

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
| GET | /api/pendientes | — | 200 lista | 500 |
| POST | /api/pendientes | `{ "titulo": "texto" }` | 201 creado | 400 |
| DELETE | /api/pendientes/:id | — | 204 | 400, 404 |

## Probar con curl
```bash
curl -s -i -X POST http://localhost:3000/api/pendientes \
  -H "Content-Type: application/json" -d '{"titulo":"Comprar pan"}'
curl -s http://localhost:3000/api/pendientes
curl -s -i -X DELETE http://localhost:3000/api/pendientes/1
```

## Probar con Postman
Puedes importar la colección `postman/api-pendientes.postman_collection.json` (variable `baseUrl = http://localhost:3000`) o crearla a mano en Postman con:
- GET `{{baseUrl}}/api/pendientes`
- POST `{{baseUrl}}/api/pendientes` con Body raw JSON `{"titulo":"Comprar pan"}`
- POST `{{baseUrl}}/api/pendientes` con Body raw JSON `{"titulo":""}` (400)
- DELETE `{{baseUrl}}/api/pendientes/1` (204/404)
- DELETE `{{baseUrl}}/api/pendientes/99999` (404)

Desde WSL también puedes correr la colección con Newman: `npx --yes newman run postman/api-pendientes.postman_collection.json`. Postman y Newman no aplican CORS porque no son navegadores.

## Tests
```bash
npm test
```
````

## Paso 2.2 — Crear `test/pendientes.test.js`

Crea la carpeta `test/` y el archivo `~/lab/04-backend/node/api-pendientes/test/pendientes.test.js` con exactamente este contenido:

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

test('GET /api/pendientes devuelve una lista', async () => {
  const res = await fetch(`${baseUrl}/api/pendientes`);
  assert.equal(res.status, 200);
  assert.ok(Array.isArray(await res.json()));
});

test('POST /api/pendientes crea un pendiente', async () => {
  const res = await fetch(`${baseUrl}/api/pendientes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titulo: 'Comprar pan' }),
  });
  assert.equal(res.status, 201);
  const pendiente = await res.json();
  assert.equal(pendiente.titulo, 'Comprar pan');
  assert.ok(pendiente.id);
  await fetch(`${baseUrl}/api/pendientes/${pendiente.id}`, { method: 'DELETE' });
});

test('POST /api/pendientes rechaza título vacío', async () => {
  const res = await fetch(`${baseUrl}/api/pendientes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titulo: '' }),
  });
  assert.equal(res.status, 400);
});

test('DELETE /api/pendientes/:id inexistente devuelve 404', async () => {
  const res = await fetch(`${baseUrl}/api/pendientes/999999`, {
    method: 'DELETE',
  });
  assert.equal(res.status, 404);
});
```

**Qué hace:** `before` crea la tabla y levanta la app en un puerto libre; `fetch` prueba los endpoints reales; `assert` verifica status y datos; `after` cierra el servidor y el pool.

## Paso 2.3 — Correr los tests

```bash
cd ~/lab/04-backend/node/api-pendientes
npm pkg set scripts.test="node --test"
npm test
```

**VAS A VER:** 4 tests pasando.

## Checkpoint Fase 2

Pega la salida de `npm test` y confirma que quedó tu `README.md`.

---

# FASE 3 — Frontend Angular: arquitectura y servicio `Pendientes`

## Arquitectura real de Angular que vamos a usar

En un proyecto Angular real no se dejan todos los archivos sueltos en `src/app/`. Se separa por responsabilidades y por dominio:

```text
src/app/
  core/
    models/
      pendiente.model.ts          ← interfaz compartida (tipo de datos)
    services/
      pendientes.ts               ← servicio HTTP inyectable
      pendientes.spec.ts
  features/
    lista-pendientes/
      lista-pendientes.ts         ← componente de la pantalla
      lista-pendientes.html
      lista-pendientes.css
      lista-pendientes.spec.ts
  app.ts                          ← componente raíz (solo monta la feature)
  app.html
  app.css
  app.spec.ts
```

**Qué es cada carpeta y para qué sirve:**

- **`core/`:** cosas compartidas por toda la aplicación que se crean una sola vez (singleton): modelos, servicios de API, interceptores, guards. Existe para centralizar la infraestructura y no duplicarla en cada feature.
- **`core/models/`:** interfaces TypeScript que describen los datos (`Pendiente`). Sirven para que servicio y componentes hablen del mismo tipo.
- **`core/services/`:** servicios que encapsulan las llamadas HTTP (`Pendientes`). El componente no conoce URLs ni `HttpClient`; solo llama al servicio.
- **`features/`:** una carpeta por dominio o pantalla (`lista-pendientes/`). Cada feature tiene su componente, plantilla, estilos y tests. Sirve para que la app escale y, más adelante, se pueda cargar cada feature con lazy loading/routing.
- **`app.ts` / `app.html`:** el componente raíz queda como **shell**: solo muestra la feature principal `<app-lista-pendientes></app-lista-pendientes>`.
- **`@Service()` / `inject()`:** Angular 22 genera servicios con `@Service()` (equivalente al clásico `@Injectable({ providedIn: 'root' })`); `inject()` pide la dependencia sin constructor.

## Conceptos: qué es, qué hace y para qué sirve

- **Servicio Angular:** clase que centraliza las llamadas HTTP. Existe para que el componente no tenga URLs ni lógica de red; se inyecta con `inject()`.
- **`HttpClient`:** servicio de Angular para hacer peticiones HTTP; `get`, `post` y `delete` devuelven `Observable`.
- **`Observable`:** flujo asíncrono; la petición **no se ejecuta hasta `.subscribe()`**.
- **Signal:** caja reactiva que guarda estado y avisa a Angular cuando cambia; se lee con `()` y se actualiza con `.set()`/`.update()`.
- **Formulario reactivo:** formulario definido en TypeScript con `FormBuilder` y `Validators`; la plantilla se conecta con `formControlName`. Existe para validar de forma explícita y testeable.

## Paso 3.1 — Generar el servicio y el componente con el CLI en sus carpetas

```bash
cd ~/lab/03-frontend/angular/web-pendientes
ng generate service core/services/pendientes
ng generate component features/lista-pendientes
```

El CLI crea:
- `src/app/core/services/pendientes.ts` y `pendientes.spec.ts` (clase `Pendientes`, con `@Service()` en Angular 22).
- `src/app/features/lista-pendientes/lista-pendientes.ts`, `.html`, `.css` y `.spec.ts` (clase `ListaPendientes`, selector `app-lista-pendientes`).

**Por qué así:** `core/services` agrupa servicios compartidos y `features/lista-pendientes` agrupa la pantalla con su plantilla y estilos. Es la organización que se usa en proyectos Angular reales para que la app crezca ordenada.

## Paso 3.2 — Crear el modelo `src/app/core/models/pendiente.model.ts`

Crea `src/app/core/models/pendiente.model.ts` con exactamente este contenido:

```ts
export interface Pendiente {
  id: number;
  titulo: string;
}
```

**Qué es:** una interfaz TypeScript que describe la forma de un pendiente. Sirve para tipar las respuestas de la API y compartir el tipo entre el servicio y el componente; no genera código al ejecutarse.

## Paso 3.3 — Escribir `src/app/core/services/pendientes.ts`

Reemplaza `src/app/core/services/pendientes.ts` por exactamente este contenido:

```ts
import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pendiente } from '../models/pendiente.model';

@Service()
export class Pendientes {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:3000/api/pendientes';

  listar(): Observable<Pendiente[]> {
    return this.http.get<Pendiente[]>(this.url);
  }

  crear(titulo: string): Observable<Pendiente> {
    return this.http.post<Pendiente>(this.url, { titulo });
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
```

**Qué hace:** `@Service()` marca la clase como servicio inyectable de Angular 22; `inject(HttpClient)` obtiene el cliente HTTP; `listar`, `crear` y `eliminar` devuelven Observables con las llamadas a `http://localhost:3000/api/pendientes`. El modelo `Pendiente` se importa desde `../models/pendiente.model`.

## Paso 3.4 — Escribir `src/app/core/services/pendientes.spec.ts`

Reemplaza `src/app/core/services/pendientes.spec.ts` por exactamente este contenido:

```ts
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Pendientes } from './pendientes';

describe('Pendientes', () => {
  let service: Pendientes;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Pendientes);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
```

## Checkpoint Fase 3

Corre:

```bash
cd ~/lab/03-frontend/angular/web-pendientes
npx ng test --watch=false
```

**VAS A VER:** 4 tests pasando (2 de `App`, 1 de `Pendientes` y 1 de `ListaPendientes` recién generado).

Pega en el chat: `core/models/pendiente.model.ts`, `core/services/pendientes.ts`, `core/services/pendientes.spec.ts` y la salida de `npx ng test --watch=false`.

---

# FASE 4 — Frontend Angular: componente de la feature, formulario y lista

## Paso 4.1 — Escribir `src/app/features/lista-pendientes/lista-pendientes.ts`

Reemplaza `src/app/features/lista-pendientes/lista-pendientes.ts` por exactamente este contenido:

```ts
import { Component, OnInit, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Pendiente } from '../../core/models/pendiente.model';
import { Pendientes } from '../../core/services/pendientes';

@Component({
  selector: 'app-lista-pendientes',
  imports: [ReactiveFormsModule],
  templateUrl: './lista-pendientes.html',
  styleUrl: './lista-pendientes.css',
})
export class ListaPendientes implements OnInit {
  private readonly pendientesService = inject(Pendientes);
  private readonly fb = inject(FormBuilder);

  protected readonly title = signal('Lista de pendientes');
  protected readonly pendientes = signal<Pendiente[]>([]);
  protected readonly cargando = signal(false);
  protected readonly error = signal<string | null>(null);

  protected readonly formulario = this.fb.nonNullable.group({
    titulo: ['', [Validators.required]],
  });

  ngOnInit(): void {
    this.cargar();
  }

  protected cargar(): void {
    this.cargando.set(true);
    this.error.set(null);

    this.pendientesService.listar().subscribe({
      next: (datos) => this.pendientes.set(datos),
      error: () => {
        this.error.set('No se pudieron cargar los pendientes');
        this.cargando.set(false);
      },
      complete: () => this.cargando.set(false),
    });
  }

  protected agregar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const titulo = this.formulario.controls.titulo.value.trim();
    if (titulo.length === 0) return;

    this.pendientesService.crear(titulo).subscribe({
      next: () => {
        this.formulario.reset({ titulo: '' });
        this.cargar();
      },
      error: () => this.error.set('No se pudo agregar el pendiente'),
    });
  }

  protected eliminar(id: number): void {
    this.pendientesService.eliminar(id).subscribe({
      next: () => {
        this.pendientes.update((lista) =>
          lista.filter((p) => p.id !== id),
        );
      },
      error: () => this.error.set('No se pudo eliminar el pendiente'),
    });
  }
}
```

**Qué es y qué hace:**

- `ListaPendientes` es el **componente de la feature**: tiene la lógica de la pantalla (estado, formulario, acciones) y consume el servicio `Pendientes` de `core/services`; no llama a `HttpClient` directamente.
- `ngOnInit()`: al iniciar el componente llama a `cargar()` para traer los pendientes.
- `pendientes`, `cargando`, `error`: signals de estado; la vista se actualiza cuando cambian.
- `formulario`: formulario reactivo con un campo `titulo` y `Validators.required` (no puede estar vacío).
- `cargar()`: pone `cargando` en true, limpia error y se suscribe a `listar()`. En `next` guarda datos; en `error` muestra mensaje y apaga carga; en `complete` apaga carga.
- `agregar()`: si el formulario es inválido marca los campos como tocados y sale; si es válido crea el pendiente, limpia el formulario y recarga la lista.
- `eliminar(id)`: borra en la API y quita el pendiente de la lista local con `.update()` y `.filter()`.

## Paso 4.2 — Escribir `src/app/features/lista-pendientes/lista-pendientes.html`

Reemplaza todo `src/app/features/lista-pendientes/lista-pendientes.html` por exactamente este contenido:

```html
<main class="contenedor">
  <h1>{{ title() }}</h1>

  <form [formGroup]="formulario" (ngSubmit)="agregar()">
    <input
      formControlName="titulo"
      placeholder="Nuevo pendiente"
      aria-label="Nuevo pendiente"
    />
    <button type="submit" [disabled]="formulario.invalid">Agregar</button>
    @if (formulario.controls.titulo.touched && formulario.controls.titulo.invalid) {
      <p class="error-campo">El título es obligatorio.</p>
    }
  </form>

  @if (cargando()) {
    <p>Cargando...</p>
  } @else if (error()) {
    <p class="error">{{ error() }}</p>
    <button type="button" (click)="cargar()">Reintentar</button>
  } @else if (pendientes().length === 0) {
    <p>No hay pendientes.</p>
  } @else {
    <ul class="lista">
      @for (p of pendientes(); track p.id) {
        <li class="pendiente">
          <span>{{ p.titulo }}</span>
          <button type="button" (click)="eliminar(p.id)">Eliminar</button>
        </li>
      }
    </ul>
  }
</main>
```

**Qué hace:**

- `[formGroup]="formulario"` y `formControlName="titulo"` conectan el HTML con el formulario reactivo de TypeScript.
- `(ngSubmit)="agregar()"` ejecuta `agregar()` al enviar el form.
- `[disabled]="formulario.invalid"` deshabilita el botón si el campo está vacío.
- `@if`/`@else if`/`@else` muestran los estados en orden: cargando → error → vacío → lista.
- `@for (p of pendientes(); track p.id)` recorre la lista usando `id` como identificador.
- `(click)="eliminar(p.id)"` elimina el pendiente.

## Paso 4.3 — Escribir `src/app/features/lista-pendientes/lista-pendientes.css`

Reemplaza `src/app/features/lista-pendientes/lista-pendientes.css` por exactamente este contenido:

```css
:host {
  display: block;
  padding: 2rem;
  font-family: system-ui, sans-serif;
  max-width: 600px;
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
  flex: 1 1 200px;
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

.pendiente {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid #eee;
}

.pendiente span {
  flex: 1;
}
```

**Qué hace:** `:host` estiliza el elemento raíz `<app-lista-pendientes>`; los selectores internos quedan encapsulados a la plantilla de este componente.

## Paso 4.4 — Escribir `src/app/features/lista-pendientes/lista-pendientes.spec.ts`

Reemplaza `src/app/features/lista-pendientes/lista-pendientes.spec.ts` por exactamente este contenido:

```ts
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ListaPendientes } from './lista-pendientes';

describe('ListaPendientes', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaPendientes],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ListaPendientes);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(ListaPendientes);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(
      'Lista de pendientes',
    );
  });
});
```

## Paso 4.5 — Dejar `App` como shell que monta la feature

Reemplaza `src/app/app.ts` por exactamente este contenido:

```ts
import { Component } from '@angular/core';
import { ListaPendientes } from './features/lista-pendientes/lista-pendientes';

@Component({
  selector: 'app-root',
  imports: [ListaPendientes],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
```

Reemplaza todo `src/app/app.html` por exactamente este contenido:

```html
<app-lista-pendientes></app-lista-pendientes>
```

Deja `src/app/app.css` vacío (0 bytes): los estilos de la pantalla ahora viven en `features/lista-pendientes/lista-pendientes.css`.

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
});
```

**Qué hace el shell:** `App` ya no tiene formulario ni lista; solo importa `ListaPendientes` y renderiza `<app-lista-pendientes></app-lista-pendientes>`. Así la raíz queda limpia y cada pantalla vive en su feature.

## Paso 4.6 — Probar todo en el navegador

Deja corriendo la API (`npm start` en `api-pendientes`) y en otra terminal:

```bash
cd ~/lab/03-frontend/angular/web-pendientes
npm start
```

Abre `http://localhost:4200/` y prueba:

1. Al cargar aparece `Cargando...` y después la lista (o `No hay pendientes.`).
2. Con el input vacío, el botón `Agregar` está deshabilitado y, al tocar el campo, aparece `El título es obligatorio.`.
3. Escribe `Comprar pan` y clic en **Agregar**: aparece en la lista.
4. Recarga la página: sigue ahí (está en PostgreSQL).
5. Clic en **Eliminar**: desaparece de la lista y de la base.
6. Detén la API y recarga: aparece el error y el botón **Reintentar**; vuelve a levantar la API y prueba Reintentar.
7. Corre los tests:

```bash
npx ng test --watch=false
```

**VAS A VER:** 4 tests pasando (1 de `App` + 2 de `ListaPendientes` + 1 de `Pendientes`).

## Checkpoint Fases 3–4

Pega en el chat:

1. `src/app/core/models/pendiente.model.ts`
2. `src/app/core/services/pendientes.ts` y `pendientes.spec.ts`
3. `src/app/features/lista-pendientes/lista-pendientes.ts`, `.html`, `.css` y `.spec.ts`
4. `src/app/app.ts`, `app.html` y `app.spec.ts`
5. Salida de `npx ng test --watch=false`
6. Confirmación de que probaste el flujo completo y el estado de error en el navegador.

---

# FASE 5 — Cierre y preguntas de entrevista

## Paso 5.1 — Documentación final

Pega en `~/lab/12-entrevista/test-aprendizaje-2-facil/README-PROYECTO.md` un resumen de:

- Cómo levantar PostgreSQL, `api-pendientes` y `web-pendientes`.
- Endpoints y códigos de estado.
- Comandos de tests (`npm test` y `npx ng test --watch=false`).
- Tres mejoras para producción (variables de entorno, CORS restringido, autenticación/validación más estricta, logs, HTTPS, Docker, CI).

## Preguntas de entrevista para este test

1. ¿Qué es una API REST y qué códigos usaste en tu API?
2. ¿Qué es un middleware y cuál es el orden de los middlewares en tu `app.js`?
3. ¿Qué hace `$1` en `pool.query` y qué evita?
4. ¿Qué es CORS y por qué Postman/curl pueden funcionar sin CORS?
5. ¿Qué hace `subscribe` en Angular y por qué la petición no sale sin él?
6. ¿Qué diferencia hay entre `signal()` y `computed()`? (aunque en este test no uses `computed`, debes saberlo)
7. ¿Qué es un formulario reactivo y cómo validas un campo?
8. ¿Cómo manejas los estados `cargando`, `error` y `vacío`?
9. ¿Qué es una prueba funcional y qué es una prueba automatizada?
10. ¿Qué diferencia hay entre PostgreSQL y MySQL a nivel de driver y SQL?

---

## Después de este test

Cuando termines y esté funcionando, haremos el **test cronometrado de 60 minutos** parecido al real (Angular + Node.js + PostgreSQL, sin guía y sin ayuda). Este test más simple es el último ensayo antes de ese.

**Empieza por Fase 0, Paso 0.1.**
