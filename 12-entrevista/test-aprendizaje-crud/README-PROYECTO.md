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