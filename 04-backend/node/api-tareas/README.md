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

## Mas Pruebas:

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

## Probar con Postman

1. Descarga Postman desde https://www.postman.com/downloads/ y ábrelo.
2. Crea una colección `API Tareas` y una variable de colección `baseUrl` con valor `http://localhost:3000`.
3. Crea estas peticiones dentro de la colección (si tiene body: **Body → raw → JSON**):

| Nombre | Método | URL | Body JSON | Respuesta esperada |
|---|---|---|---|---|
| Salud | GET | `{{baseUrl}}/api/salud` | — | 200 `{"ok":true}` |
| Listar tareas | GET | `{{baseUrl}}/api/tareas` | — | 200 lista |
| Crear tarea | POST | `{{baseUrl}}/api/tareas` | `{"titulo":"Estudiar Node"}` | 201 tarea |
| Obtener por id | GET | `{{baseUrl}}/api/tareas/1` | — | 200 / 404 |
| Actualizar tarea | PUT | `{{baseUrl}}/api/tareas/1` | `{"titulo":"Estudiar Node y Express","completada":true}` | 200 |
| Validar título vacío | POST | `{{baseUrl}}/api/tareas` | `{"titulo":""}` | 400 |
| Tarea inexistente | GET | `{{baseUrl}}/api/tareas/99999` | — | 404 |
| Eliminar tarea | DELETE | `{{baseUrl}}/api/tareas/1` | — | 204 |

**Cómo:** haz clic en **Send** en cada petición y revisa el status (arriba a la derecha) y el **Body** de la respuesta. En **Headers** verás `Access-Control-Allow-Origin: *`. Recuerda crear una tarea primero para obtener un `id` válido antes de probar Obtener/Actualizar/Eliminar.

Opcional: en **Scripts → Post-response** puedes agregar `pm.test('status 201', () => pm.response.to.have.status(201));` y correr toda la colección con **Run collection**. Postman no aplica CORS porque no es un navegador; si falla ahí, el problema es de la API.

## Tests
```bash
npm test
```

## Si la base fuera MySQL
Cambia el driver a `mysql2/promise`, los placeholders `$1` por `?`, `SERIAL` por `INT AUTO_INCREMENT`, `RETURNING *` por `insertId` + `SELECT`, y el booleano por `TINYINT(1)`.