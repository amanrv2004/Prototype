import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Shield, Sparkles, RefreshCw, Layers } from 'lucide-react';
import './ColivingSpaces.css';

export default function ColivingSpaces() {
  const pgSpaces = [
    {
      title: 'Twin-sharing PG room for girls in Lajpat Nagar, New Delhi',
      location: 'Lajpat Nagar',
      type: 'Coliving',
      tenants: 'For Girls',
      meals: 'Meals Included',
      rent: '₹ 12,000',
      deposit: '₹ 25,000',
      area: '150 sq.ft',
      tags: ['All Inclusive Rent', 'Community Events', 'Fully Furnished', 'Secure Living'],
      illustration: (
        <svg viewBox="0 0 240 200" className="rental-card-illustration">
          <defs>
            <linearGradient id="coliv1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff1f2" />
              <stop offset="100%" stopColor="#fecdd3" />
            </linearGradient>
          </defs>
          <rect width="240" height="200" fill="url(#coliv1)" />
          {/* Twin beds layout */}
          <rect x="30" y="70" width="55" height="70" rx="4" fill="#ffffff" stroke="#f43f5e" strokeWidth="3" />
          <rect x="35" y="75" width="45" height="15" fill="#fecdd3" />
          <rect x="155" y="70" width="55" height="70" rx="4" fill="#ffffff" stroke="#f43f5e" strokeWidth="3" />
          <rect x="160" y="75" width="45" height="15" fill="#fecdd3" />
          <rect x="100" y="80" width="40" height="40" fill="none" stroke="#f43f5e" strokeWidth="3" />
          <circle cx="120" cy="100" r="6" fill="#f43f5e" />
        </svg>
      )
    },
    {
      title: 'Private room in a coliving house, Sector 62, Noida',
      location: 'Sector 62, Noida',
      type: 'Coliving',
      tenants: 'For Boys',
      meals: 'Housekeeping Included',
      rent: '₹ 15,000',
      deposit: '₹ 25,000',
      area: '200 sq.ft',
      tags: ['All Inclusive Rent', 'Community Events', 'Fully Furnished', 'Secure Living'],
      illustration: (
        <svg viewBox="0 0 240 200" className="rental-card-illustration">
          <defs>
            <linearGradient id="coliv2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ecfdf5" />
              <stop offset="100%" stopColor="#a7f3d0" />
            </linearGradient>
          </defs>
          <rect width="240" height="200" fill="url(#coliv2)" />
          {/* Single private bedroom layout */}
          <rect x="70" y="60" width="100" height="85" rx="6" fill="#ffffff" stroke="#059669" strokeWidth="3" />
          <rect x="75" y="65" width="90" height="20" fill="#a7f3d0" />
          <rect x="105" y="50" width="30" height="10" fill="#059669" />
          {/* Table lamp */}
          <path d="M190 110 H210 M200 110 V130" stroke="#059669" strokeWidth="3" />
          <circle cx="200" cy="100" r="8" fill="#f59e0b" />
        </svg>
      )
    }
  ];

  return (
    <section className="coliving-section" id="coliving">
      <div className="container">
        <div className="section-header-row">
          <h2 className="section-title">
            Top <span className="highlight-orange">Coliving/PG Spaces</span>
          </h2>
          <Link to="/coliving" className="view-more-link">
            <span>View More</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="coliving-layout-grid">
          {/* Left Explore Gradient Card */}
          <div className="explore-coliving-left-card">
            <div className="gradient-card-content">
              <h3>Explore Co-living/PG Spaces</h3>
              <ul className="benefit-bullets">
                <li>
                  <span className="bullet-dot"></span>
                  Fully Furnished
                </li>
                <li>
                  <span className="bullet-dot"></span>
                  Regular Housekeeping
                </li>
                <li>
                  <span className="bullet-dot"></span>
                  High Speed Wi-Fi
                </li>
                <li>
                  <span className="bullet-dot"></span>
                  Community Events
                </li>
              </ul>
            </div>
          </div>

          {/* Right Cards Row */}
          <div className="coliving-cards-row">
            {pgSpaces.map((space, idx) => (
              <div key={idx} className="pg-product-card">
                <div className="card-image-container">
                  {space.illustration}
                  <button className="favorite-btn" aria-label="Add to favorites">
                    <Heart size={18} />
                  </button>
                  <div className="twin-sharing-badge">{space.tenants}</div>
                </div>

                <div className="card-body">
                  <div className="pg-meta-row">
                    <span className="meta-badge">{space.location}</span>
                    <span className="meta-badge">{space.type}</span>
                  </div>
                  <h3 className="product-title">{space.title}</h3>
                  <p className="sub-location-text">{space.meals}</p>

                  <div className="price-details-row">
                    <div className="price-col">
                      <span className="price-label">Rent / Month</span>
                      <span className="price-val">{space.rent}</span>
                    </div>
                    <div className="price-col">
                      <span className="price-label">Deposit</span>
                      <span className="price-val">{space.deposit}</span>
                    </div>
                    <div className="price-col">
                      <span className="price-label">Area</span>
                      <span className="price-val">{space.area}</span>
                    </div>
                  </div>

                  {/* Feature Badges */}
                  <div className="product-tags-flex">
                    {space.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="product-tag-badge coliving-tag">
                        {tIdx === 0 && <Shield size={12} className="tag-icon text-purple" />}
                        {tIdx === 1 && <Sparkles size={12} className="tag-icon text-orange" />}
                        {tIdx === 2 && <RefreshCw size={12} className="tag-icon text-blue" />}
                        {tIdx === 3 && <Layers size={12} className="tag-icon text-green" />}
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
