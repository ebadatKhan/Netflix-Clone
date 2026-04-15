import React from 'react';
import MovieRow from '../components/MovieRow';
import { trending } from '../data/trending';

export default function Trending({ searchTerm, onCardClick, myListIds, onToggleMyList }) {
  const filteredTrending = trending.filter(
    (item) =>
      searchTerm === '' ||
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Trending Now</h1>
        <p>{filteredTrending.length} trending titles</p>
      </div>

      <div className="content-section">
        <MovieRow
          title="Trending Movies & Shows"
          movies={filteredTrending}
          onCardClick={onCardClick}
          myListIds={myListIds}
          onToggleMyList={onToggleMyList}
        />
      </div>
    </div>
  );
}
