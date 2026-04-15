import React, { useState } from 'react';

export default function Hero({ movie, onPlayClick, onInfoClick, isInMyList, onToggleMyList }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  
  if (!movie) return null;

  const backgroundImage = `linear-gradient(90deg, rgba(20, 20, 20, 0.95) 0%, rgba(20, 20, 20, 0.7) 50%, rgba(20, 20, 20, 0) 100%), url(${movie.poster})`;

  return (
    <div className="hero" style={{ backgroundImage }}>
      <img
        src={movie.poster}
        alt={movie.title}
        className={`hero-bg-image ${imageLoaded ? 'loaded' : ''}`}
        onLoad={() => setImageLoaded(true)}
        style={{ display: 'none' }}
      />
      {!imageLoaded && <div className="hero-skeleton"></div>}
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">{movie.title}</h1>
        <p className="hero-description">{movie.description}</p>
        <div className="hero-info">
          <span className="hero-rating">{movie.rating}</span>
          <span className="hero-genre">{movie.genre}</span>
        </div>
        <div className="hero-buttons">
          <button className="btn btn-lg btn-play" onClick={onPlayClick}>
            <span className="play-icon">▶</span> Play
          </button>
          <button className="btn btn-lg btn-info" onClick={onInfoClick}>
            ℹ More Info
          </button>
          <button
            className={`btn btn-lg btn-list ${isInMyList ? 'active' : ''}`}
            onClick={onToggleMyList}
          >
            <span className="list-icon">{isInMyList ? '✓' : '+'}</span> My List
          </button>
        </div>
      </div>
    </div>
  );
}
