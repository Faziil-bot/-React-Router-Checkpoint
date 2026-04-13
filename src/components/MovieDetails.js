import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const MovieDetails = ({ movies }) => {
  const { title } = useParams();
  const navigate = useNavigate();
  
  const decodedTitle = decodeURIComponent(title);
  const movie = movies.find(m => m.title === decodedTitle);

  // Debug: console.log to check if movies are received
  console.log("Looking for:", decodedTitle);
  console.log("Available movies:", movies.map(m => m.title));

  if (!movie) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Movie not found: {decodedTitle}</h2>
        <button 
          onClick={() => navigate('/')} 
          style={{ 
            padding: '10px 20px', 
            marginTop: '20px',
            background: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Back to Home
        </button>
      </div>
    );
  }

  // Check if trailer exists and format it properly
  let trailerUrl = movie.trailer || '';
  
  // Convert regular YouTube URL to embed URL if needed
  if (trailerUrl.includes('youtube.com/watch?v=')) {
    const videoId = trailerUrl.split('v=')[1].split('&')[0];
    trailerUrl = `https://www.youtube.com/embed/${videoId}`;
  } else if (trailerUrl.includes('youtu.be/')) {
    const videoId = trailerUrl.split('youtu.be/')[1].split('?')[0];
    trailerUrl = `https://www.youtube.com/embed/${videoId}`;
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
      <button 
        onClick={() => navigate('/')} 
        style={{
          padding: '10px 20px',
          background: '#3498db',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          marginBottom: '20px',
          fontSize: '16px'
        }}
      >
        ← Back to Home
      </button>

      <h1 style={{ color: '#2c3e50' }}>{movie.title}</h1>
      
      <div style={{ 
        display: 'flex', 
        gap: '30px', 
        marginTop: '20px', 
        flexWrap: 'wrap',
        alignItems: 'flex-start'
      }}>
        <img 
          src={movie.posterURL} 
          alt={movie.title} 
          style={{ 
            width: '300px', 
            borderRadius: '10px', 
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
          }} 
        />
        
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h3 style={{ color: '#34495e' }}>Description</h3>
          <p style={{ fontSize: '18px', lineHeight: '1.6', color: '#333' }}>
            {movie.description || 'No description available.'}
          </p>
          
          <div style={{ 
            marginTop: '20px', 
            padding: '15px', 
            background: '#f39c12', 
            color: 'white',
            borderRadius: '5px',
            fontSize: '20px',
            fontWeight: 'bold',
            display: 'inline-block',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
          }}>
            ⭐ {movie.rating}/10
          </div>
        </div>
      </div>

      {/* TRAILER SECTION - Only show if trailer exists */}
      {trailerUrl && (
        <div style={{ marginTop: '40px' }}>
          <h2 style={{ color: '#2c3e50', marginBottom: '20px' }}>🎬 Trailer</h2>
          <div style={{ 
            position: 'relative', 
            paddingBottom: '56.25%',  /* 16:9 Aspect Ratio */
            height: 0, 
            overflow: 'hidden',
            maxWidth: '100%',
            background: '#000',
            borderRadius: '10px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.3)'
          }}>
            <iframe
              src={trailerUrl}
              title={`${movie.title} Trailer`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                border: 'none',
                borderRadius: '10px'
              }}
            ></iframe>
          </div>
        </div>
      )}

      {!trailerUrl && (
        <div style={{ 
          marginTop: '40px', 
          padding: '20px', 
          background: '#ecf0f1', 
          borderRadius: '8px',
          textAlign: 'center',
          color: '#7f8c8d'
        }}>
          <h3>No trailer available for this movie.</h3>
        </div>
      )}
    </div>
  );
};

export default MovieDetails;