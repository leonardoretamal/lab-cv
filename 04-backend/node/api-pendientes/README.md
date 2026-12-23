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