import React, { useState } from 'react';

export default function Modal({ movie, isOpen, onClose }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  if (!isOpen || !movie) return null;

  const handleImageLoad = () => setImageLoaded(true);
  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <div className="modal-poster-container">
          {!imageLoaded && <div className="modal-skeleton"></div>}
          <img
            src={movie.poster}
            alt={movie.title}
            className={`modal-poster ${imageLoaded ? 'loaded' : ''}`}
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
          {imageError && (
            <div className="modal-placeholder">
              <p>{movie.title}</p>
            </div>
          )}
        </div>
        
        <div className="modal-body">
          <h1 className="modal-title">{movie.title}</h1>
          
          <div className="modal-meta">
            <span className="modal-rating">{movie.rating}</span>
            <span className="modal-genre">{movie.genre}</span>
            {movie.seasons && <span className="modal-seasons">{movie.seasons} Seasons</span>}
          </div>

          <p className="modal-description">{movie.description}</p>

          <div className="modal-buttons">
            <button className="btn btn-lg btn-play">
              <span className="play-icon">▶</span> Play
            </button>
            <button className="btn btn-lg btn-info">
              ℹ More Info
            </button>
            <button className="btn btn-lg btn-list">
              <span className="list-icon">+</span> Add to My List
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
