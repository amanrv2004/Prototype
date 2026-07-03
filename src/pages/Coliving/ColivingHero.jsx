import React, { useState } from 'react';
import { Search, Compass, ShieldCheck, CreditCard, Wifi, Sparkles, Users } from 'lucide-react';

export default function ColivingHero() {
  const [city, setCity] = useState('Delhi');
  const [roomType, setRoomType] = useState('Any');
  const [budget, setBudget] = useState('Range');
  const [moveDate, setMoveDate] = useState('');

  return (
    <section className="coliving-hero-section">
      <div className="container">
        <div className="coliving-hero-grid">
          {/* Left Text Column */}
          <div className="coliving-hero-text">
            <h1>
              Comfortable Stays,<br /> Built for <span className="highlight-orange">Community</span> Living.
            </h1>
            <p>
              Fully Furnished Coliving Spaces & PGs with modern amenities and great locations and like-minded people.
            </p>
          </div>

          {/* Right Banner Image (Inline SVG illustration) */}
          <div className="coliving-hero-image-col">
            <svg viewBox="0 0 320 280" className="coliving-vector-graphic">
              <defs>
                <linearGradient id="colivHeroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fff5ed" />
                  <stop offset="100%" stopColor="#fed7aa" />
                </linearGradient>
              </defs>
              <rect width="320" height="280" fill="url(#colivHeroGrad)" />
              {/* Cozy apartment outline */}
              <rect x="40" y="60" width="240" height="180" rx="12" fill="#ffffff" stroke="#ff7a00" strokeWidth="4" />
              <path d="M40 140 H280 M160 60 V240" stroke="#ff7a00" strokeWidth="2" />
              <circle cx="100" cy="100" r="16" fill="none" stroke="#ff7a00" strokeWidth="3" />
              <circle cx="220" cy="180" r="16" fill="none" stroke="#ff7a00" strokeWidth="3" />
              <rect x="80" y="170" width="40" height="40" rx="4" fill="none" stroke="#ff7a00" strokeWidth="3" />
              <rect x="200" y="80" width="40" height="40" rx="4" fill="none" stroke="#ff7a00" strokeWidth="3" />
            </svg>
          </div>
        </div>

        {/* Floating Search Bar */}
        <div className="coliving-search-filter-box">
          <div className="filter-select-col">
            <label>Select City</label>
            <select value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="Delhi">Delhi</option>
              <option value="Noida">Noida</option>
              <option value="Gurugram">Gurugram</option>
            </select>
          </div>

          <div className="filter-select-col">
            <label>Room Type</label>
            <select value={roomType} onChange={(e) => setRoomType(e.target.value)}>
              <option value="Any">Any Room Type</option>
              <option value="Private">Private Room</option>
              <option value="Twin">Twin Sharing</option>
              <option value="Triple">Triple Sharing</option>
            </select>
          </div>

          <div className="filter-select-col">
            <label>Budget</label>
            <select value={budget} onChange={(e) => setBudget(e.target.value)}>
              <option value="Range">Select Range</option>
              <option value="5000-10000">₹5,000 - ₹10,000</option>
              <option value="10000-20000">₹10,000 - ₹20,000</option>
              <option value="20000-35000">₹20,000 - ₹35,000</option>
            </select>
          </div>

          <div className="filter-select-col">
            <label>Move-In-Date</label>
            <input 
              type="date" 
              value={moveDate} 
              onChange={(e) => setMoveDate(e.target.value)} 
              className="move-in-date-input"
            />
          </div>

          <button className="coliving-search-btn">
            <span>Search</span>
          </button>
        </div>

        {/* Highlights Row */}
        <div className="coliving-hero-highlights">
          <div className="c-highlight">
            <span className="c-highlight-icon">🛏️</span>
            <div>
              <strong>Fully Furnished</strong>
              <p>Move-In Ready</p>
            </div>
          </div>
          <div className="c-highlight">
            <span className="c-highlight-icon">🧾</span>
            <div>
              <strong>All Inclusive Rent</strong>
              <p>No Extra Bills</p>
            </div>
          </div>
          <div className="c-highlight">
            <span className="c-highlight-icon">📶</span>
            <div>
              <strong>High Speed Wi-Fi</strong>
              <p>Stay Productive</p>
            </div>
          </div>
          <div className="c-highlight">
            <span className="c-highlight-icon">🧹</span>
            <div>
              <strong>Regular Housekeeping</strong>
              <p>Hassle-Free Living</p>
            </div>
          </div>
          <div className="c-highlight">
            <span className="c-highlight-icon">🎉</span>
            <div>
              <strong>Community Events</strong>
              <p>Connect & Grow</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
