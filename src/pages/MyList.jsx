import React, { useMemo } from 'react';
import MovieRow from '../components/MovieRow';
import { movies } from '../data/movies';
import { tvShows } from '../data/tvShows';

export default function MyList({ myListIds, searchTerm, onCardClick, onToggleMyList }) {
  const allContent = [...movies, ...tvShows];
  const myListItems = useMemo(() => {
    let items = allContent.filter((item) => myListIds.includes(item.id));
    if (searchTerm) {
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.genre.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    return items;
  }, [myListIds, searchTerm]);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>My List</h1>
        <p>{myListItems.length} items in your list</p>
      </div>

      <div className="content-section">
        {myListItems.length > 0 ? (
          <MovieRow
            title="My Saved Items"
            movies={myListItems}
            onCardClick={onCardClick}
            myListIds={myListIds}
            onToggleMyList={onToggleMyList}
          />
        ) : (
          <div className="no-results">
            <p>Your list is empty. Add movies and shows to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
}
