import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowUpRight, 
  Bed, 
  Sofa, 
  Utensils, 
  Tv, 
  Flame, 
  Baby, 
  BookOpen, 
  Archive, 
  Dumbbell, 
  Laptop, 
  BookOpenCheck 
} from 'lucide-react';
import './Categories.css';

export default function Categories() {
  const categoriesList = [
    { name: 'Bedroom', icon: <Bed size={32} />, path: '/category-bedroom' },
    { name: 'Living Room', icon: <Sofa size={32} />, path: '/category-livingroom' },
    { name: 'Dining', icon: <Utensils size={32} />, path: '/category-dining' },
    { name: 'Appliances', icon: <Tv size={32} />, path: '/category-appliances' },
    { name: 'Kitchen', icon: <Flame size={32} />, path: '/category-others' },
    { name: 'Baby & Kids', icon: <Baby size={32} />, path: '/category-kids' },
    { name: 'Study', icon: <BookOpen size={32} />, path: '/category-study' },
    { name: 'Storage', icon: <Archive size={32} />, path: '/category-storage' },
    { name: 'Fitness', icon: <Dumbbell size={32} />, path: '/category-fitness' },
    { name: 'Work From Home', icon: <Laptop size={32} />, path: '/category-wfh' }
  ];

  return (
    <section className="categories-section">
      <div className="container">
        <h2 className="section-title">
          Explore Home Essential <span className="highlight-orange">Categories</span>
        </h2>
        
        {/* Category Icons Row */}
        <div className="categories-grid">
          {categoriesList.map((cat, idx) => (
            <Link to={cat.path} key={idx} className="category-item-card">
              <div className="category-image-circle">
                {cat.icon}
              </div>
              <span className="category-name">{cat.name}</span>
            </Link>
          ))}
        </div>

        {/* Two Call to Actions Side-by-Side */}
        <div className="categories-promos-grid">
          {/* Left Orange Banner */}
          <div className="promo-banner-orange">
            <div className="promo-banner-content">
              <h3>Furnish Your New Home Today!</h3>
              <p>Affordable furniture rental with flexible plans</p>
              <Link to="/packages" className="promo-btn-white">
                Explore Packages
              </Link>
            </div>
            <div className="promo-banner-image-wrapper">
              {/* Inline SVG Stool/Furniture Illustration */}
              <svg viewBox="0 0 100 100" className="promo-vector-graphic">
                <circle cx="50" cy="50" r="45" fill="rgba(255,255,255,0.15)" />
                <rect x="35" y="45" width="30" height="8" rx="2" fill="#ffffff" />
                <line x1="40" y1="53" x2="35" y2="85" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
                <line x1="60" y1="53" x2="65" y2="85" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
                <line x1="50" y1="53" x2="50" y2="80" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                <ellipse cx="50" cy="45" rx="16" ry="6" fill="#ffffff" />
              </svg>
            </div>
          </div>

          {/* Right Catalogue Banner */}
          <div className="promo-banner-catalogue">
            <div className="promo-catalogue-content">
              <div className="tag-brand">Renting Carnival</div>
              <h3>Browse the full catalogue</h3>
              <p className="subtitle">300+ Products across 20+ Categories</p>
              
              {/* Inline SVG Catalogue Illustration */}
              <svg viewBox="0 0 120 120" className="promo-vector-graphic">
                <rect x="25" y="20" width="70" height="85" rx="8" fill="#fff5ed" stroke="#ff7a00" strokeWidth="3" />
                <path d="M40 35 H80 M40 50 H80 M40 65 H70" stroke="#ff7a00" strokeWidth="3" strokeLinecap="round" />
                <rect x="75" y="75" width="25" height="25" rx="4" fill="#ff7a00" />
                <BookOpenCheck x="79" y="79" size={17} color="#ffffff" />
              </svg>

              <Link to="/shop" className="explore-categories-btn">
                <span>Explore More Categories</span>
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
