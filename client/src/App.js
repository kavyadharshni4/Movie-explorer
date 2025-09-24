import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Load movie list from backend
  useEffect(() => {
    fetch('/api/movies')
      .then(res => res.json())
      .then(data => setMovies(data));
  }, []);

  // If one movie is selected, show full details
  if (selectedMovie) {
    return (
      <div className="movie-details">
        <button onClick={() => setSelectedMovie(null)}>← Back</button>
        <h2>{selectedMovie.title}</h2>
        <p><b>Tagline:</b> {selectedMovie.tagline}</p>
        <p><b>Overview:</b> {selectedMovie.overview}</p>
        <p><b>Release Date:</b> {new Date(selectedMovie.release_date).toLocaleDateString()}</p>
        <p><b>Runtime:</b> {selectedMovie.runtime} minutes</p>
        <p><b>Vote Average:</b> {selectedMovie.vote_average}/10</p>
      </div>
    );
  }

  // Otherwise show all movies
  return (
    <div className="movie-grid">
      {movies.map(movie => (
        <div
          key={movie.id}
          className="movie-card"
          onClick={() => {
            fetch(`/api/movies/${movie.id}`)
              .then(res => res.json())
              .then(data => setSelectedMovie(data));
          }}
        >
          <h3>{movie.title}</h3>
          <p>{movie.tagline}</p>
          <p>⭐ {movie.vote_average}/10</p>
        </div>
      ))}
    </div>
  );
}

export default App;
