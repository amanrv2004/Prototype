import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Heart, Star } from 'lucide-react';

export default function StealDeals() {
  const [likes, setLikes] = useState({});

  const toggleLike = (id) => {
    setLikes(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const products = [
    {
      id: 'sd1',
      name: 'Poise Wooden Queen Bed',
      originalPrice: '₹555/mo',
      rentPrice: '₹332/mo',
      rating: '4.5',
      reviews: '1.6k',
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'sd2',
      name: 'Taurus Engineered Wood King Size Bed With Storage',
      originalPrice: '₹900/mo',
      rentPrice: '₹425/mo',
      rating: '4.5',
      reviews: '3.6k',
      image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'sd3',
      name: 'Poise Queen Bed with Shelf',
      originalPrice: '₹1250/mo',
      rentPrice: '₹555/mo',
      rating: '4.5',
      reviews: '1.6k',
      image: 'https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'sd4',
      name: 'Aurora Low Height Single Bed (Solid Wood)',
      originalPrice: '₹900/mo',
      rentPrice: '₹635/mo',
      rating: '4.5',
      reviews: '1.6k',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=400&q=80'
    }
  ];

  return (
    <section className="steal-deals-section">
      <div className="container">
        <div className="section-header-row">
          <h2 className="section-title">
            Steal Deals on <span className="highlight-orange">Rental Items</span>
          </h2>
          <Link to="/category-stealdeal" className="view-more-link">
            <span>View More</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="steal-deals-slider-container">
          <div className="steal-deals-grid-row">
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
                    <Link to="/category-stealdeal" className="pick-arrow-btn">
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
