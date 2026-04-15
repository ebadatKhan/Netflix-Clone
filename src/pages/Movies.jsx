import React, { useMemo } from 'react';
import MovieRow from '../components/MovieRow';
import { movies } from '../data/movies';

export default function Movies({ searchTerm, onCardClick, myListIds, onToggleMyList }) {
  const filteredMovies = useMemo(() => {
    if (!searchTerm) return movies;
    return movies.filter(
      (movie) =>
        movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        movie.genre.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Movies</h1>
        <p>{filteredMovies.length} movies found</p>
      </div>

      <div className="content-section">
        {filteredMovies.length > 0 ? (
          <MovieRow
            title="All Movies"
            movies={filteredMovies}
            onCardClick={onCardClick}
            myListIds={myListIds}
            onToggleMyList={onToggleMyList}
          />
        ) : (
          <div className="no-results">
            <p>No movies found matching "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
