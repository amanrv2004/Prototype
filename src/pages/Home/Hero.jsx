import React, { useState } from 'react';
import { Search } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const [activeTab, setActiveTab] = useState('Furniture');

  const tabs = ['Furniture', 'Rentals', 'PG/Coliving'];

  return (
    <section className="hero-section">
      <div className="container hero-container">
        <h1 className="hero-title">
          Find Your Perfect <span className="highlight-text">Home, Flatmate & Rental Furniture</span>
        </h1>
        <p className="hero-subtitle">One Platform for all of your needs</p>

        <div className="hero-search-container">
          {/* Tabs */}
          <div className="hero-tabs">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`hero-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="search-bar-wrapper">
            <input
              type="text"
              placeholder="Tell us what you need — &quot;2BHK in Saket under 35k, pet-friendly&quot;"
              className="search-input"
            />
            <button className="search-submit-btn" aria-label="Search">
              <Search size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
