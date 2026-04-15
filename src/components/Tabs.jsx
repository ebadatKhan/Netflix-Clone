import React from 'react';

export default function Tabs({ activeTab, setActiveTab }) {
  const tabs = ['Home', 'Movies', 'TV Shows', 'Trending', 'My List'];

  return (
    <div className="tabs-container">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={`tab ${activeTab === tab ? 'active' : ''}`}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
