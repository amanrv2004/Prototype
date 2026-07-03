import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Heart, Star } from 'lucide-react';

export default function TopPicks() {
  const [likes, setLikes] = useState({});

  const toggleLike = (id) => {
    setLikes(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const products = [
    {
      id: 'tp1',
      name: 'Stuart Study Table',
      originalPrice: '₹555/mo',
      rentPrice: '₹187/mo',
      rating: '4.5',
      reviews: '1.6k',
      image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'tp2',
      name: 'Aurora Low Height Queen Bed (Solid Wood)',
      originalPrice: '₹900/mo',
      rentPrice: '₹333/mo',
      rating: '4.5',
      reviews: '3.6k',
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'tp3',
      name: 'Dreamcatcher King Bed',
      originalPrice: '₹1250/mo',
      rentPrice: '₹555/mo',
      rating: '4.5',
      reviews: '1.6k',
      image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'tp4',
      name: 'Miller Engineered Wood With Storage Queen Bed',
      originalPrice: '₹1580/mo',
      rentPrice: '₹635/mo',
      rating: '4.5',
      reviews: '1.6k',
      image: 'https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?auto=format&fit=crop&w=400&q=80'
    }
  ];

  return (
    <section className="top-picks-section">
      <div className="container">
        <div className="section-header-row">
          <h2 className="section-title">
            Top Picks <span className="highlight-orange">For You</span>
          </h2>
          <Link to="/shop" className="view-more-link">
            <span>View More</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="picks-slider-container">
          <div className="picks-grid-row">
            {products.map((prod) => (
              <div key={prod.id} className="pick-product-card">
                <div className="pick-img-container">
                  <img src={prod.image} alt={prod.name} className="pick-photo" />
                  
                  {/* Heart btn */}
                  <button 
                    className={`pick-heart-btn ${likes[prod.id] ? 'liked' : ''}`}
                    onClick={() => toggleLike(prod.id)}
                    aria-label="Like product"
                  >
                    <Heart size={16} fill={likes[prod.id] ? '#ef4444' : 'transparent'} />
                  </button>

                  {/* Rating badge */}
                  <div className="pick-rating-badge">
                    <span>{prod.rating}</span>
                    <Star size={10} fill="#ff7a00" color="#ff7a00" />
                    <span className="reviews-count">| {prod.reviews}</span>
                  </div>
                </div>

                <div className="pick-body">
                  <h3>{prod.name}</h3>
                  <span className="original-price-strike">Rent from {prod.originalPrice}</span>
                  
                  <div className="pick-card-footer">
                    <div className="pick-rent-display">
                      <strong>{prod.rentPrice}</strong>
                    </div>
                    <Link to="/property" className="pick-arrow-btn">
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="picks-next-slider-arrow" aria-label="Next Slide">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
