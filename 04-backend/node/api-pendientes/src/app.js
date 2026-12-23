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