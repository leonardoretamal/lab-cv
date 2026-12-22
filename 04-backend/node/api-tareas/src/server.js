import { app } from './app.js';
import { initDb } from './db.js';

const PORT = Number(process.env.PORT ?? 3000);

await initDb();

app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});