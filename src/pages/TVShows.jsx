import React, { useMemo } from 'react';
import MovieRow from '../components/MovieRow';
import { tvShows } from '../data/tvShows';

export default function TVShows({ searchTerm, onCardClick, myListIds, onToggleMyList }) {
  const filteredShows = useMemo(() => {
    if (!searchTerm) return tvShows;
    return tvShows.filter(
      (show) =>
        show.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        show.genre.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>TV Shows</h1>
        <p>{filteredShows.length} shows found</p>
      </div>

      <div className="content-section">
        {filteredShows.length > 0 ? (
          <MovieRow
            title="All TV Shows"
            movies={filteredShows}
            onCardClick={onCardClick}
            myListIds={myListIds}
            onToggleMyList={onToggleMyList}
          />
        ) : (
          <div className="no-results">
            <p>No shows found matching "{searchTerm}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
