import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import MovieDetails from './components/MovieDetails';
import './App.css';

const App = () => {
  // Initial movies with trailer links
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
      posterURL: "https://via.placeholder.com/200x300/3498db/fff?text=Inception",
      rating: 9,
      trailer: "https://www.youtube.com/embed/YoHD9XEInc0"
    },
    {
      title: "The Dark Knight",
      description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological tests of his ability to fight injustice.",
      posterURL: "https://via.placeholder.com/200x300/e74c3c/fff?text=Dark+Knight",
      rating: 9.5,
      trailer: "https://www.youtube.com/embed/EXeTwQWrcwY"
    },
    {
      title: "Interstellar",
      description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      posterURL: "https://via.placeholder.com/200x300/2ecc71/fff?text=Interstellar",
      rating: 8.5,
      trailer: "https://www.youtube.com/embed/zSWdZVtXT7E"
    }
  ]);

  const [titleFilter, setTitleFilter] = useState('');
  const [rateFilter, setRateFilter] = useState(0);

  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: 0,
    trailer: ''
  });

  const filteredMovies = movies.filter(movie => {
    const matchesTitle = movie.title.toLowerCase().includes(titleFilter.toLowerCase());
    const matchesRating = movie.rating >= rateFilter;
    return matchesTitle && matchesRating;
  });

  const handleAddMovie = (e) => {
    e.preventDefault();
    if (newMovie.title && newMovie.posterURL) {
      setMovies([...movies, newMovie]);
      setNewMovie({
        title: '',
        description: '',
        posterURL: '',
        rating: 0,
        trailer: ''
      });
    }
  };

  return (
    <Router>
      <div className="app" style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        <Routes>
          {/* HOME PAGE */}
          <Route 
            path="/" 
            element={
              <>
                <h1 style={{ textAlign: 'center', color: '#333' }}>🎬 My Movie App</h1>
                
                {/* ADD MOVIE FORM */}
                <div style={{ 
                  background: '#f5f5f5', 
                  padding: '20px', 
                  borderRadius: '8px', 
                  marginBottom: '30px' 
                }}>
                  <h3>Add New Movie</h3>
                  <form onSubmit={handleAddMovie} style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                    gap: '10px' 
                  }}>
                    <input
                      type="text"
                      placeholder="Title"
                      value={newMovie.title}
                      onChange={(e) => setNewMovie({...newMovie, title: e.target.value})}
                      required
                      style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                    />
                    <input
                      type="text"
                      placeholder="Description"
                      value={newMovie.description}
                      onChange={(e) => setNewMovie({...newMovie, description: e.target.value})}
                      style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                    />
                    <input
                      type="text"
                      placeholder="Poster URL"
                      value={newMovie.posterURL}
                      onChange={(e) => setNewMovie({...newMovie, posterURL: e.target.value})}
                      required
                      style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                    />
                    <input
                      type="text"
                      placeholder="Trailer YouTube Embed URL"
                      value={newMovie.trailer}
                      onChange={(e) => setNewMovie({...newMovie, trailer: e.target.value})}
                      style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                    />
                    <input
                      type="number"
                      placeholder="Rating (0-10)"
                      min="0"
                      max="10"
                      step="0.1"
                      value={newMovie.rating}
                      onChange={(e) => setNewMovie({...newMovie, rating: Number(e.target.value)})}
                      style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
                    />
                    <button 
                      type="submit"
                      style={{
                        padding: '10px 20px',
                        background: '#3498db',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        gridColumn: '1 / -1'
                      }}
                    >
                      Add Movie
                    </button>
                  </form>
                </div>

                {/* FILTER SECTION */}
                <Filter 
                  titleFilter={titleFilter}
                  setTitleFilter={setTitleFilter}
                  rateFilter={rateFilter}
                  setRateFilter={setRateFilter}
                />

                {/* MOVIE LIST */}
                <h2>Movie List ({filteredMovies.length} movies)</h2>
                <MovieList movies={filteredMovies} />
              </>
            } 
          />
          
          {/* MOVIE DETAILS PAGE - Passes movies array as prop */}
          <Route 
            path="/movie/:title" 
            element={<MovieDetails movies={movies} />} 
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;