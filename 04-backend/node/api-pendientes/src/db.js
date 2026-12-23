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