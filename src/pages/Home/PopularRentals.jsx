import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Shield, Sparkles, RefreshCw, Layers } from 'lucide-react';
import './PopularRentals.css';

export default function PopularRentals() {
  const rentalProducts = [
    {
      title: 'STUDIO Semi furnished flat for Rent in Jaypee Aman',
      location: 'JAYPEE AMAN SECTOR 143',
      subLocation: 'Sector 143, Noida, Delhi NCR',
      tenants: 'For Boys, Girls, Family',
      rent: '₹ 15,000',
      deposit: '₹ 45,000',
      area: '1000 sq.ft',
      tags: ['Verified Properties', 'Move-In Ready', 'Flexible Lease', 'Fully Sanitized'],
      illustration: (
        <svg viewBox="0 0 240 200" className="rental-card-illustration">
          <defs>
            <linearGradient id="rent1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff5ed" />
              <stop offset="100%" stopColor="#ffd3b6" />
            </linearGradient>
          </defs>
          <rect width="240" height="200" fill="url(#rent1)" />
          {/* Studio layout outline */}
          <rect x="50" y="45" width="140" height="110" rx="8" fill="#ffffff" stroke="#ff7a00" strokeWidth="4" />
          <line x1="50" y1="80" x2="190" y2="80" stroke="#ff7a00" strokeWidth="2" strokeDasharray="4 4" />
          <rect x="80" y="105" width="30" height="50" fill="none" stroke="#ff7a00" strokeWidth="3" />
          <rect x="135" y="105" width="30" height="30" fill="none" stroke="#ff7a00" strokeWidth="3" />
          <circle cx="150" cy="120" r="4" fill="#ff7a00" />
        </svg>
      )
    },
    {
      title: '2 BHK Fully furnished flat for Rent in Saket South Delhi',
      location: 'SAKET SOUTH DELHI',
      subLocation: 'Saket, New Delhi, Delhi NCR',
      tenants: 'For Girls, Family',
      rent: '₹ 25,000',
      deposit: '₹ 65,000',
      area: '1200 sq.ft',
      tags: ['Verified Properties', 'Fully Furnished', 'Secure Living', 'Fully Sanitized'],
      illustration: (
        <svg viewBox="0 0 240 200" className="rental-card-illustration">
          <defs>
            <linearGradient id="rent2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#eff6ff" />
              <stop offset="100%" stopColor="#bfdbfe" />
            </linearGradient>
          </defs>
          <rect width="240" height="200" fill="url(#rent2)" />
          {/* 2BHK layout outline */}
          <rect x="40" y="40" width="160" height="120" rx="10" fill="#ffffff" stroke="#3b82f6" strokeWidth="4" />
          <line x1="120" y1="40" x2="120" y2="160" stroke="#3b82f6" strokeWidth="3" />
          <rect x="60" y="110" width="30" height="50" fill="none" stroke="#3b82f6" strokeWidth="3" />
          <rect x="150" y="110" width="30" height="50" fill="none" stroke="#3b82f6" strokeWidth="3" />
          <rect x="60" y="60" width="25" height="25" rx="3" fill="none" stroke="#3b82f6" strokeWidth="3" />
          <rect x="155" y="60" width="25" height="25" rx="3" fill="none" stroke="#3b82f6" strokeWidth="3" />
        </svg>
      )
    },
    {
      title: '2 BHK Fully furnished flat in Vasant Kunj',
      location: 'VASANT KUNJ DELHI',
      subLocation: 'Vasant Kunj, New Delhi, Delhi NCR',
      tenants: 'For Girls, Family',
      rent: '₹ 28,000',
      deposit: '₹ 70,000',
      area: '1100 sq.ft',
      tags: ['Verified Properties', 'High Speed Wi-Fi', 'Flexible Lease', 'Fully Sanitized'],
      illustration: (
        <svg viewBox="0 0 240 200" className="rental-card-illustration">
          <defs>
            <linearGradient id="rent3" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5f3ff" />
              <stop offset="100%" stopColor="#ddd6fe" />
            </linearGradient>
          </defs>
          <rect width="240" height="200" fill="url(#rent3)" />
          {/* Vasant Kunj flat outline */}
          <rect x="40" y="40" width="160" height="120" rx="10" fill="#ffffff" stroke="#8b5cf6" strokeWidth="4" />
          <path d="M40 90 H200 M120 40 V160" stroke="#8b5cf6" strokeWidth="3" />
          <circle cx="80" cy="65" r="10" fill="none" stroke="#8b5cf6" strokeWidth="3" />
          <circle cx="160" cy="65" r="10" fill="none" stroke="#8b5cf6" strokeWidth="3" />
          <rect x="65" y="115" width="30" height="45" fill="none" stroke="#8b5cf6" strokeWidth="3" />
          <rect x="145" y="115" width="30" height="45" fill="none" stroke="#8b5cf6" strokeWidth="3" />
        </svg>
      )
    }
  ];

  return (
    <section className="popular-rentals-section" id="rentals">
      <div className="container">
        <div className="section-header-row">
          <h2 className="section-title">
            Popular <span className="highlight-orange">Rentals</span>
          </h2>
          <Link to="/rentals" className="view-more-link">
            <span>View More</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="rentals-layout-grid">
          {/* Left Explore Card */}
          <div className="explore-rental-left-card">
            <div className="explore-rental-content">
              <span className="subtitle">EXPLORE RENTAL OPTIONS</span>
              <h3>HOMELY VIBE</h3>
              <div className="brand-logo-small">RENTING Carnival</div>
            </div>
            
            {/* Inline SVG Background Pattern */}
            <svg className="explore-bg-vector" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,80 Q25,50 50,80 T100,80 L100,100 L0,100 Z" fill="rgba(255, 255, 255, 0.05)" />
              <path d="M0,90 Q30,70 60,90 T100,90 L100,100 L0,100 Z" fill="rgba(255, 255, 255, 0.08)" />
            </svg>
          </div>

          {/* Right Cards Slider */}
          <div className="rentals-slider-wrapper">
            {rentalProducts.map((product, idx) => (
              <div key={idx} className="rental-product-card">
                <div className="card-image-container">
                  {product.illustration}
                  <button className="favorite-btn" aria-label="Add to favorites">
                    <Heart size={18} />
                  </button>
                  <div className="sub-badge">{product.tenants}</div>
                </div>

                <div className="card-body">
                  <span className="location-tag">{product.location}</span>
                  <h3 className="product-title">{product.title}</h3>
                  <p className="sub-location-text">{product.subLocation}</p>

                  <div className="price-details-row">
                    <div className="price-col">
                      <span className="price-label">Rent / Month</span>
                      <span className="price-val">{product.rent}</span>
                    </div>
                    <div className="price-col">
                      <span className="price-label">Deposit</span>
                      <span className="price-val">{product.deposit}</span>
                    </div>
                    <div className="price-col">
                      <span className="price-label">Area</span>
                      <span className="price-val">{product.area}</span>
                    </div>
                  </div>

                  {/* Feature Badges */}
                  <div className="product-tags-flex">
                    {product.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="product-tag-badge">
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
