import express from 'express';
import { getHeroes } from './services/opendota';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('API Status: OK');
});

app.get('/api/heroes', async (req, res) => {
  try {
    const heroes = await getHeroes();
    res.json({ count: heroes.length, data: heroes });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch heroes' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
