import React, { useState } from 'react';

export default function FlatmateHero() {
  const [activeTab, setActiveTab] = useState('Need a Room');
  const [city, setCity] = useState('Delhi/NCR');
  const [budget, setBudget] = useState('Select Range');
  const [moveDate, setMoveDate] = useState('');
  const [gender, setGender] = useState('Any');

  return (
    <section className="flatmate-hero-section">
      <div className="container">
        <div className="flatmate-hero-grid">
          {/* Left Text Info */}
          <div className="flatmate-hero-text">
            <h1>
              Find the <span className="highlight-orange">Right Flatmate</span>,<br />
              Not Just a Room.
            </h1>
            <p>
              Verified flatmates and communities that match your lifestyle, interests and budget.
            </p>
          </div>

          {/* Right Image Layout */}
          <div className="flatmate-hero-image-col">
            <div className="flatmate-banner-collage">
              <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80" alt="Flatmate search" className="collage-img-main" />
              <div className="collage-text-overlay">YOUR FLATMATE</div>
            </div>
          </div>
        </div>

        {/* Floating Multi-Tab Filter Widget */}
        <div className="flatmate-filter-box">
          <div className="filter-tab-header">
            <button 
              className={`filter-tab-btn ${activeTab === 'Need a Room' ? 'active' : ''}`}
              onClick={() => setActiveTab('Need a Room')}
            >
              Need a Room
            </button>
            <button 
              className={`filter-tab-btn ${activeTab === 'Need a Flatmate' ? 'active' : ''}`}
              onClick={() => setActiveTab('Need a Flatmate')}
            >
              Need a Flatmate
            </button>
          </div>

          <div className="filter-inputs-grid">
            <div className="filter-input-col">
              <label>Select City</label>
              <select value={city} onChange={(e) => setCity(e.target.value)}>
                <option value="Delhi/NCR">Delhi/NCR</option>
                <option value="Noida">Noida</option>
                <option value="Gurugram">Gurugram</option>
              </select>
            </div>

            <div className="filter-input-col">
              <label>Budget</label>
              <select value={budget} onChange={(e) => setBudget(e.target.value)}>
                <option value="Select Range">Select Range</option>
                <option value="5000-10000">₹5,000 - ₹10,000</option>
                <option value="10000-15000">₹10,000 - ₹15,000</option>
                <option value="15000-25000">₹15,000 - ₹25,000</option>
              </select>
            </div>

            <div className="filter-input-col">
              <label>Move-In-Date</label>
              <input 
                type="date" 
                value={moveDate} 
                onChange={(e) => setMoveDate(e.target.value)} 
                className="move-in-date-input"
              />
            </div>

            <div className="filter-input-col">
              <label>Gender Preference</label>
              <select value={gender} onChange={(e) => setGender(e.target.value)}>
                <option value="Any">Any</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <button className="flatmate-search-submit-btn">
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
