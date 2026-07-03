import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bed, Sofa, Utensils } from 'lucide-react';
import './RoomDesigns.css';

export default function RoomDesigns() {
  const rooms = [
    { 
      name: 'Warm Cozy Bedroom', 
      illustration: (
        <svg viewBox="0 0 200 150" className="room-vector-graphic">
          <defs>
            <linearGradient id="room1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff5ed" />
              <stop offset="100%" stopColor="#ffd8be" />
            </linearGradient>
          </defs>
          <rect width="200" height="150" fill="url(#room1)" />
          <Bed x="70" y="45" size={60} color="#ff7a00" />
        </svg>
      )
    },
    { 
      name: 'Modern Living Room Space', 
      illustration: (
        <svg viewBox="0 0 200 150" className="room-vector-graphic">
          <defs>
            <linearGradient id="room2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#eff6ff" />
              <stop offset="100%" stopColor="#bfdbfe" />
            </linearGradient>
          </defs>
          <rect width="200" height="150" fill="url(#room2)" />
          <Sofa x="70" y="45" size={60} color="#3b82f6" />
        </svg>
      )
    },
    { 
      name: 'Elegant Dining Area', 
      illustration: (
        <svg viewBox="0 0 200 150" className="room-vector-graphic">
          <defs>
            <linearGradient id="room3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5f3ff" />
              <stop offset="100%" stopColor="#ddd6fe" />
            </linearGradient>
          </defs>
          <rect width="200" height="150" fill="url(#room3)" />
          <Utensils x="70" y="45" size={60} color="#8b5cf6" />
        </svg>
      )
    }
  ];

  return (
    <section className="room-designs-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle-brand">At your Homes</span>
          <h2 className="section-title">
            Our designer already made a lot of beautiful prototypes of rooms that inspire you
          </h2>
        </div>

        <div className="room-designs-grid">
          {/* Left Hero Card */}
          <div className="room-hero-card">
            {/* Custom SVG backdrop instead of Bedroom.png */}
            <svg viewBox="0 0 340 380" className="room-vector-graphic">
              <defs>
                <linearGradient id="roomHero" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
              </defs>
              <rect width="340" height="380" fill="url(#roomHero)" />
              <circle cx="170" cy="190" r="100" fill="none" stroke="rgba(255, 122, 0, 0.15)" strokeWidth="8" />
              <path d="M120 190 H220 M170 140 V240" stroke="rgba(255, 122, 0, 0.2)" strokeWidth="4" />
            </svg>
            <div className="room-hero-overlay">
              <Link to="/shop" className="view-all-ideas-btn">
                <span>View all Room Ideas</span>
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>

          {/* Right Slides Grid */}
          <div className="room-slides-row">
            {rooms.map((room, idx) => (
              <div key={idx} className="room-slide-card">
                <div className="room-img-wrapper">
                  {room.illustration}
                </div>
                <div className="room-slide-body">
                  <h4>{room.name}</h4>
                  <span className="room-explore-text">Explore Setup</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
