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

