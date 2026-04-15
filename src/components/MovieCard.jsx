import React, { useState } from 'react';

export default function MovieCard({ movie, onCardClick, isInMyList, onToggleMyList }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageLoad = () => setImageLoaded(true);
  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  return (
    <div className="movie-card" onClick={() => onCardClick(movie)}>
      {!imageLoaded && <div className="card-skeleton"></div>}
      <img
        src={movie.poster}
        alt={movie.title}
        className={`card-poster ${imageLoaded ? 'loaded' : ''} ${imageError ? 'error' : ''}`}
        onLoad={handleImageLoad}
        onError={handleImageError}
      />
      {imageError && (
        <div className="card-placeholder">
          <div className="placeholder-content">
            <p>{movie.title}</p>
          </div>
        </div>
      )}
      <div className="card-overlay">
        <div className="card-info">
          <h3 className="card-title">{movie.title}</h3>
          <p className="card-rating">{movie.rating}</p>
          <div className="card-buttons">
            <button className="btn btn-play">
              <span className="play-icon">▶</span> Play
            </button>
            <button
              className={`btn btn-list ${isInMyList ? 'active' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                onToggleMyList(movie.id);
              }}
            >
              <span className="list-icon">{isInMyList ? '✓' : '+'}</span>
            </button>
            <button className="btn btn-info" onClick={(e) => e.stopPropagation()}>
              More Info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
