import React from 'react';
import { Link } from 'react-router-dom';

export default function ShopByWhoYouAre() {
  const segments = [
    {
      title: 'Landlord Furniture',
      desc: 'Create the perfect living space with furniture designed for rental accommodation',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Student Accommodation',
      desc: 'High quality, durable and eye-catching furniture for student accommodation',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Co-Living Furniture',
      desc: 'Renting Carnival provides high quality furniture perfect for Co Living developments',
      image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80'
    }
  ];

  return (
    <section className="shop-who-you-are-section">
      <div className="container">
        <h2 className="section-title">
          Shop by <span className="highlight-orange">Who you are</span>
        </h2>

        <div className="who-you-are-grid">
          {segments.map((seg, idx) => (
            <div key={idx} className="segment-card">
              <div className="segment-img-wrapper">
                <img src={seg.image} alt={seg.title} className="segment-img" />
              </div>
              <div className="segment-body">
                <h3>{seg.title}</h3>
                <p>{seg.desc}</p>
                <button className="btn-segment-enquire">Enquire Now</button>
              </div>
            </div>
          ))}
        </div>

        {/* Furnish Today Orange Banner */}
        <div className="furnish-today-banner">
          <div className="furnish-today-content">
            <h3>Furnish Your New Home Today!</h3>
            <p>Affordable furniture rental with flexible plans</p>
            <Link to="/packages" className="btn-explore-packages">Explore Packages</Link>
          </div>
          <div className="furnish-today-image-wrapper">
            <img src="https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=600&q=80" alt="Stool" className="furnish-stool-img" />
          </div>
        </div>
      </div>
    </section>
  );
}
