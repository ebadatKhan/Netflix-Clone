import React from 'react';

export default function Navbar({ activeTab, setActiveTab }) {
  const tabs = ['Home', 'Movies', 'TV Shows', 'Trending', 'My List'];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="netflix-logo">NETFLIX</span>
        </div>

        <ul className="nav-menu">
          {tabs.map((tab) => (
            <li key={tab} className="nav-item">
              <button
                type="button"
                className={`nav-link ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}