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