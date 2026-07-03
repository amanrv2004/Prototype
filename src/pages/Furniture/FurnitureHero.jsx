import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Bed, 
  Sofa, 
  Utensils, 
  Tv, 
  Baby, 
  BookOpen, 
  Archive, 
  Dumbbell, 
  Laptop, 
  Tag, 
  Package, 
  Flame 
} from 'lucide-react';

export default function FurnitureHero() {
  const categories = [
    { name: 'Bedroom', icon: <Bed size={28} />, path: '/category-bedroom' },
    { name: 'Living Room', icon: <Sofa size={28} />, path: '/category-livingroom' },
    { name: 'Dining', icon: <Utensils size={28} />, path: '/category-dining' },
    { name: 'Appliances', icon: <Tv size={28} />, path: '/category-appliances' },
    { name: 'Baby & Kids', icon: <Baby size={28} />, path: '/category-kids' },
    { name: 'Study', icon: <BookOpen size={28} />, path: '/category-study' },
    { name: 'Storage', icon: <Archive size={28} />, path: '/category-storage' },
    { name: 'Fitness', icon: <Dumbbell size={28} />, path: '/category-fitness' },
    { name: 'Work From Home', icon: <Laptop size={28} />, path: '/category-wfh' },
    { name: 'Steal Deals', icon: <Tag size={28} />, path: '/category-stealdeal' },
    { name: 'Combo', icon: <Package size={28} />, path: '/category-bhkcombo' },
    { name: 'Others', icon: <Flame size={28} />, path: '/category-others' }
  ];

  return (
    <section className="furniture-hero-section" id="furniture-hero">
      <div className="container">

        <div className="furniture-hero-grid">
          {/* Left Text and Search */}
          <div className="furniture-hero-text">
            <h1>
              Rent Furniture,<br /> Make any Space <span className="highlight-orange">Home</span>
            </h1>
            <p>
              High Quality Furniture & Appliances on rent. Flexible plans, free delivery & easy returns.
            </p>

            <div className="furniture-search-bar">
              <input
                type="text"
                placeholder="Search beds, sofas, wardrobes, appliances..."
                className="furniture-search-input"
              />
              <button className="furniture-search-btn" aria-label="Search">
                <Search size={20} />
              </button>
            </div>
          </div>

          {/* Right Slider Image */}
          <div className="furniture-hero-carousel">
            <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80" alt="Modern living room rental setup" className="furniture-hero-banner" />
            <div className="carousel-dots">
              <span className="dot active"></span>
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
        </div>

        {/* Shop by Categories */}
        <div className="shop-by-categories-block">
          <h2 className="section-title">
            Shop by <span className="highlight-orange">Categories</span>
          </h2>
          <div className="categories-grid-furniture">
            {categories.map((cat, idx) => (
              <Link to={cat.path} key={idx} className="furniture-cat-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="furniture-cat-circle" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#24434B', fontSize: '1.5rem', backgroundColor: '#f1f5f9' }}>
                  {cat.icon}
                </div>
                <span>{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
