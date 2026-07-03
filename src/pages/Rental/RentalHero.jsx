import React, { useState } from 'react';
import { Search } from 'lucide-react';

export default function RentalHero() {
  const [activeTab, setActiveTab] = useState('Rent');
  const [city, setCity] = useState('Delhi');
  const [propType, setPropType] = useState('Any');
  const [budget, setBudget] = useState('Range');
  const [moveDate, setMoveDate] = useState('');

  return (
    <section className="rental-hero-section">
      <div className="container">
        <div className="rental-hero-grid">
          {/* Left Text Column */}
          <div className="rental-hero-text">
            <h1>
              Find a Home<br /> That Fits <span className="highlight-orange">Your Life.</span>
            </h1>
            <p>
              Verified properties, flexible options and hassle free renting.
            </p>
          </div>

          {/* Right Image Collage */}
          <div className="rental-hero-collage-col">
            <div className="collage-grid">
              <div className="collage-left-wide">
                <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80" alt="Home interior 1" />
              </div>
              <div className="collage-right-split">
                <img src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80" alt="Home interior 2" />
                <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80" alt="Home interior 3" />
              </div>
            </div>
          </div>
        </div>

        {/* Search floating box */}
        <div className="rental-search-box">
          <div className="rental-search-tabs">
            {['Rent', 'Coliving', 'PG'].map((tab) => (
              <button
                key={tab}
                className={`rental-tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="rental-inputs-grid">
            <div className="rental-input-col">
              <label>Select City</label>
              <select value={city} onChange={(e) => setCity(e.target.value)}>
                <option value="Delhi">Delhi</option>
                <option value="Noida">Noida</option>
                <option value="Gurugram">Gurugram</option>
              </select>
            </div>

            <div className="rental-input-col">
              <label>Property Type</label>
              <select value={propType} onChange={(e) => setPropType(e.target.value)}>
                <option value="Any">Any Property Type</option>
                <option value="Apartment">Apartment</option>
                <option value="House">Independent House</option>
                <option value="Villa">Villa</option>
              </select>
            </div>

            <div className="rental-input-col">
              <label>Budget</label>
              <select value={budget} onChange={(e) => setBudget(e.target.value)}>
                <option value="Range">Select Range</option>
                <option value="5000-15000">₹5,000 - ₹15,000</option>
                <option value="15000-30000">₹15,000 - ₹30,000</option>
                <option value="30000-50000">₹30,000 - ₹50,000</option>
              </select>
            </div>

            <div className="rental-input-col">
              <label>Move-In-Date</label>
              <input
                type="date"
                value={moveDate}
                onChange={(e) => setMoveDate(e.target.value)}
                className="move-in-date-input"
              />
            </div>

            <button className="rental-search-submit-btn">
              Search
            </button>
          </div>
        </div>

        {/* Highlights Row */}
        <div className="rental-highlights-row">
          <div className="r-highlight-item">
            <span className="r-highlight-icon">✔️</span>
            <div className="r-highlight-text">
              <strong>Verified Listings</strong>
              <p>100% Verified Properties</p>
            </div>
          </div>

          <div className="r-highlight-item">
            <span className="r-highlight-icon">📅</span>
            <div className="r-highlight-text">
              <strong>Flexible Lease</strong>
              <p>6 to 24+ Months</p>
            </div>
          </div>

          <div className="r-highlight-item">
            <span className="r-highlight-icon">🚀</span>
            <div className="r-highlight-text">
              <strong>Easy Move In</strong>
              <p>Hassle-Free Process</p>
            </div>
          </div>

          <div className="r-highlight-item">
            <span className="r-highlight-icon">💻</span>
            <div className="r-highlight-text">
              <strong>Digital KYC</strong>
              <p>2 Hr Self Video KYC</p>
            </div>
          </div>

          <div className="r-highlight-item">
            <span className="r-highlight-icon">📞</span>
            <div className="r-highlight-text">
              <strong>Priority Support</strong>
              <p>We're here to help</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
