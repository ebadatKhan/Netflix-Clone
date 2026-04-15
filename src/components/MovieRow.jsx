import React, { useState, useRef } from 'react';
import MovieCard from './MovieCard';

export default function MovieRow({ title, movies, onCardClick, myListIds, onToggleMyList }) {
  const rowRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const handleScroll = () => {
    if (rowRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction) => {
    if (rowRef.current) {
      const scrollAmount = 300;
      rowRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="movie-row-container">
      <h2 className="row-title">{title}</h2>
      <div className="movie-row-wrapper">
        {showLeftArrow && (
          <button className="scroll-arrow left" onClick={() => scroll('left')}>
            ‹
          </button>
        )}
        <div className="movie-row" ref={rowRef} onScroll={handleScroll}>
          {movies.map((movie) => (
            <div key={movie.id} className="movie-card-wrapper">
              <MovieCard
                movie={movie}
                onCardClick={onCardClick}
                isInMyList={myListIds.includes(movie.id)}
                onToggleMyList={onToggleMyList}
              />
            </div>
          ))}
        </div>
        {showRightArrow && (
          <button className="scroll-arrow right" onClick={() => scroll('right')}>
            ›
          </button>
        )}
      </div>
    </div>
  );
}
