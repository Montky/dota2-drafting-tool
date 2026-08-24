import express from 'express';
import { getHeroes, getHeroById } from './services/opendota';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('API Status: OK');
});

// Ruta para obtener todos los héroes
app.get('/api/heroes', async (req, res) => {
  try {
    const heroes = await getHeroes();
    res.json({ count: heroes.length, data: heroes });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch heroes' });
  }
});

// Ruta para obtener un héroe específico por ID
app.get('/api/heroes/:id', async (req, res) => {
  try {
    const heroId = parseInt(req.params.id, 10);
    if (isNaN(heroId)) {
      return res.status(400).json({ error: 'Invalid Hero ID format' });
    }

    const hero = await getHeroById(heroId);
    if (!hero) {
      return res.status(404).json({ error: 'Hero not found' });
    }

    res.json({ data: hero });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch hero details' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
