import React from 'react';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import { movies } from '../data/movies';
import { tvShows } from '../data/tvShows';
import { trending } from '../data/trending';

export default function Home({ onCardClick, myListIds, onToggleMyList }) {
  const featuredMovie = movies[0];
  const trendingMovies = trending.filter((t) => t.type === 'movie');
  const trendingShows = trending.filter((t) => t.type === 'tv');

  return (
    <div className="page-container">
      <Hero
        movie={featuredMovie}
        onPlayClick={() => console.log('Play clicked')}
        onInfoClick={() => onCardClick(featuredMovie)}
        isInMyList={myListIds.includes(featuredMovie.id)}
        onToggleMyList={() => onToggleMyList(featuredMovie.id)}
      />

      <div className="content-section">
        <MovieRow
          title="Trending Now"
          movies={trendingMovies.slice(0, 8)}
          onCardClick={onCardClick}
          myListIds={myListIds}
          onToggleMyList={onToggleMyList}
        />

        <MovieRow
          title="Top Movies"
          movies={movies}
          onCardClick={onCardClick}
          myListIds={myListIds}
          onToggleMyList={onToggleMyList}
        />

        <MovieRow
          title="Top TV Shows"
          movies={tvShows}
          onCardClick={onCardClick}
          myListIds={myListIds}
          onToggleMyList={onToggleMyList}
        />

        <MovieRow
          title="Trending Series"
          movies={trendingShows.slice(0, 8)}
          onCardClick={onCardClick}
          myListIds={myListIds}
          onToggleMyList={onToggleMyList}
        />
      </div>
    </div>
  );
}
