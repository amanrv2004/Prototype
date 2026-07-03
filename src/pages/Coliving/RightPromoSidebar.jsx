import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, MapPin, Handshake, Shield } from 'lucide-react';

export default function RightPromoSidebar() {
  const points = [
    {
      icon: '💵',
      title: 'Affordable Living',
      text: 'All inclusive rent with no hidden charges.'
    },
    {
      icon: '📍',
      title: 'Great Locations',
      text: 'Stay close to work, college & transport.'
    },
    {
      icon: '🛡️',
      title: 'Safe & Secure',
      text: 'Verified spaces with 24/7 security & support.'
    },
    {
      icon: '👥',
      title: 'Active Community',
      text: 'Meet new people and build lasting connections.'
    }
  ];

  return (
    <div className="right-promo-sidebar">
      {/* Why Choose Card */}
      <div className="why-choose-card">
        <h3>Why Choose Coliving/PG</h3>
        <div className="promo-points-list">
          {points.map((p, idx) => (
            <div key={idx} className="promo-point-item">
              <span className="point-icon">{p.icon}</span>
              <div className="point-content">
                <h5>{p.title}</h5>
                <p>{p.text}</p>
              </div>
            </div>
          ))}
        </div>
        <button className="promo-learn-more-btn">Learn More</button>
      </div>

      {/* List Your Space Purple Card */}
      <div className="list-space-purple-card">
        <h3>List Your Space</h3>
        <p>
          Reach thousands of people looking for Coliving and PG accommodations.
        </p>
        <Link to="/contact" className="list-property-white-btn">
          List Your Property
        </Link>
      </div>
    </div>
  );
}
