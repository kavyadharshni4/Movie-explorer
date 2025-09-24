const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());

const dataPath = path.join(__dirname, 'movies_metadata.json');
let movies = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

movies = movies.map(m => {
  if (m.id && typeof m.id !== 'number') {
    const num = Number(m.id);
    if (!isNaN(num)) m.id = num;
  }
  return m;
});

app.get('/api/movies', (req, res) => {
  const list = movies.map(m => ({
    id: m.id,
    title: m.title,
    tagline: m.tagline,
    vote_average: m.vote_average
  }));
  res.json(list);
});

app.get('/api/movies/:id', (req, res) => {
  const id = Number(req.params.id);
  const movie = movies.find(m => Number(m.id) === id);
  if (!movie) return res.status(404).json({ error: 'Movie not found' });
  res.json(movie);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
