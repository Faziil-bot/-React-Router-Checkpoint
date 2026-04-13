import React from 'react';
import MovieCard from './MovieCard';

const MovieList = ({ movies }) => {
  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
      gap: '20px',
      padding: '20px 0'
    }}>
      {movies.length === 0 ? (
        <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#7f8c8d' }}>
          No movies found matching your criteria.
        </p>
      ) : (
        movies.map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))
      )}
    </div>
  );
};

export default MovieList;