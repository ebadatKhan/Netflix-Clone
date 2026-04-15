import React, { useState } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import Modal from './components/Modal';
import Home from './pages/Home';
import Movies from './pages/Movies';
import TVShows from './pages/TVShows';
import Trending from './pages/Trending';
import MyList from './pages/MyList';
import './styles/App.css';
import './styles/Navbar.css';
import './styles/Hero.css';
import './styles/MovieRow.css';
import './styles/Modal.css';
import './styles/SearchBar.css';
import './styles/Responsive.css';

function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [myListIds, setMyListIds] = useState(() => {
    const saved = localStorage.getItem('netflixMyList');
    return saved ? JSON.parse(saved) : [];
  });

  const handleCardClick = (movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const handleToggleMyList = (movieId) => {
    setMyListIds((prev) => {
      const updated = prev.includes(movieId)
        ? prev.filter((id) => id !== movieId)
        : [...prev, movieId];

      localStorage.setItem('netflixMyList', JSON.stringify(updated));
      return updated;
    });
  };

  const renderPage = () => {
    switch (activeTab) {
      case 'Home':
        return (
          <Home
            onCardClick={handleCardClick}
            myListIds={myListIds}
            onToggleMyList={handleToggleMyList}
          />
        );
      case 'Movies':
        return (
          <Movies
            searchTerm={searchTerm}
            onCardClick={handleCardClick}
            myListIds={myListIds}
            onToggleMyList={handleToggleMyList}
          />
        );
      case 'TV Shows':
        return (
          <TVShows
            searchTerm={searchTerm}
            onCardClick={handleCardClick}
            myListIds={myListIds}
            onToggleMyList={handleToggleMyList}
          />
        );
      case 'Trending':
        return (
          <Trending
            searchTerm={searchTerm}
            onCardClick={handleCardClick}
            myListIds={myListIds}
            onToggleMyList={handleToggleMyList}
          />
        );
      case 'My List':
        return (
          <MyList
            myListIds={myListIds}
            searchTerm={searchTerm}
            onCardClick={handleCardClick}
            onToggleMyList={handleToggleMyList}
          />
        );
      default:
        return (
          <Home
            onCardClick={handleCardClick}
            myListIds={myListIds}
            onToggleMyList={handleToggleMyList}
          />
        );
    }
  };

  return (
    <div className="App">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      {activeTab !== 'Home' && (
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      )}
      {renderPage()}
      <Modal
        movie={selectedMovie}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}

export default App;