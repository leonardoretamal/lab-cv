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