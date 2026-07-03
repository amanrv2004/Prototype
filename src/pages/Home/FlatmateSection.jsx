import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, GraduationCap, Laptop, Sparkles, Smile } from 'lucide-react';
import './FlatmateSection.css';

export default function FlatmateSection() {
  const flatmateCategories = [
    { 
      name: 'Students', 
      count: '239 spaces', 
      vector: (
        <svg viewBox="0 0 160 120" className="flatmate-cat-vector">
          <defs>
            <linearGradient id="studentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff1f2" />
              <stop offset="100%" stopColor="#fecdd3" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" fill="url(#studentGrad)" />
          <circle cx="80" cy="50" r="22" fill="#f43f5e" opacity="0.15" />
          <GraduationCap x="64" y="34" size={32} color="#f43f5e" />
        </svg>
      )
    },
    { 
      name: 'Remote workers', 
      count: '1,392 spaces', 
      vector: (
        <svg viewBox="0 0 160 120" className="flatmate-cat-vector">
          <defs>
            <linearGradient id="remoteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ecfdf5" />
              <stop offset="100%" stopColor="#a7f3d0" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" fill="url(#remoteGrad)" />
          <circle cx="80" cy="50" r="22" fill="#10b981" opacity="0.15" />
          <Laptop x="64" y="34" size={32} color="#10b981" />
        </svg>
      )
    },
    { 
      name: 'Young professionals', 
      count: '645 spaces', 
      vector: (
        <svg viewBox="0 0 160 120" className="flatmate-cat-vector">
          <defs>
            <linearGradient id="proGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5f3ff" />
              <stop offset="100%" stopColor="#ddd6fe" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" fill="url(#proGrad)" />
          <circle cx="80" cy="50" r="22" fill="#8b5cf6" opacity="0.15" />
          <Sparkles x="64" y="34" size={32} color="#8b5cf6" />
        </svg>
      )
    },
    { 
      name: 'Digital nomads', 
      count: '1,573 spaces', 
      vector: (
        <svg viewBox="0 0 160 120" className="flatmate-cat-vector">
          <defs>
            <linearGradient id="nomadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fffbeb" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
          </defs>
          <rect width="160" height="120" fill="url(#nomadGrad)" />
          <circle cx="80" cy="50" r="22" fill="#d97706" opacity="0.15" />
          <Smile x="64" y="34" size={32} color="#d97706" />
        </svg>
      )
    }
  ];

  return (
    <section className="flatmate-section" id="flatmates">
      <div className="container">
        <div className="flatmate-grid">
          {/* Left Content Column */}
          <div className="flatmate-left-content">
            <h2 className="section-title">
              Find the Right Flatmate,<br />
              <span className="highlight-orange">Not Just a Room.</span>
            </h2>
            <p className="section-subtitle-description">
              Connect with verified flatmates who match your lifestyle, budget, and living preferences. Move in with confidence and build meaningful connections.
            </p>
            
            <Link to="/flatmates" className="btn-find-flatmate">
              Find Flatmate
            </Link>

            {/* Micro Slider or Badges Grid */}
            <div className="flatmate-categories-grid">
              {flatmateCategories.map((cat, idx) => (
                <div key={idx} className="flatmate-category-card">
                  {cat.vector}
                  <div className="flatmate-cat-overlay">
                    <h4>{cat.name}</h4>
                    <span>{cat.count}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Slider arrows */}
            <div className="slider-arrows">
              <button className="arrow-btn" aria-label="Previous">
                <ArrowLeft size={16} />
              </button>
              <button className="arrow-btn" aria-label="Next">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="flatmate-right-image-wrapper">
            <div className="flatmate-orange-border-box">
              {/* Clean flatmate matching theme graphic SVG */}
              <svg viewBox="0 0 360 320" className="flatmate-right-vector-svg">
                <defs>
                  <linearGradient id="fmRight" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffedd5" />
                    <stop offset="100%" stopColor="#fed7aa" />
                  </linearGradient>
                </defs>
                <rect width="360" height="320" rx="20" fill="url(#fmRight)" />
                {/* Friendship illustration shapes */}
                <circle cx="130" cy="120" r="35" fill="#f97316" />
                <path d="M70 230 C70 170 190 170 190 230" fill="#f97316" />
                
                <circle cx="230" cy="150" r="30" fill="#ea580c" />
                <path d="M180 250 C180 200 280 200 280 250" fill="#ea580c" />

                {/* Speech bubbles */}
                <path d="M120 60 H180 V90 H140 L120 100 Z" fill="#ffffff" />
                <text x="130" y="78" fill="#1e293b" fontSize="12" fontWeight="bold">Hello!</text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
