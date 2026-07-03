import React from 'react';
import { Link } from 'react-router-dom';
import './CombosPage.css';

export default function CombosPage() {
  const combos = [
    {
      id: 'combo1',
      title: 'Full Bedroom Combo',
      originalPrice: '₹1,299',
      rentPrice: '₹849/mo',
      items: ['Stuart Queen Bed', 'Foam Mattress', 'Single Wardrobe', 'Bedside Table'],
      image: '/images/Bedroom.png',
      badge: 'Comfort Living'
    },
    {
      id: 'combo2',
      title: 'Spacious Living Room Combo',
      originalPrice: '₹1,899',
      rentPrice: '₹1,199/mo',
      items: ['3-Seater Premium Fabric Sofa', 'Wooden Center Coffee Table', 'Minimal TV Unit Entertainment Cabinet'],
      image: '/images/Living Room.png',
      badge: 'Best Seller'
    },
    {
      id: 'combo3',
      title: 'Study & WFH Work Station',
      originalPrice: '₹550',
      rentPrice: '₹349/mo',
      items: ['Ergonomic Office Chair', 'Spacious Stuart Study Table', 'Multi-Level Desktop Organizer Bookstand'],
      image: '/images/Work From Home.png',
      badge: 'Students & Pros'
    },
    {
      id: 'combo4',
      title: 'Essential Appliances Combo',
      originalPrice: '₹1,499',
      rentPrice: '₹999/mo',
      items: ['Single Door Refrigerator (190L)', 'Semi-Automatic Washing Machine (6.5kg)'],
      image: '/images/Appliances.png',
      badge: 'Student Special'
    },
    {
      id: 'combo5',
      title: 'Smart Dining Room Combo',
      originalPrice: '₹899',
      rentPrice: '₹599/mo',
      items: ['Solid Wood 4-Seater Dining Table', 'Cushioned Wooden Chairs (x4)'],
      image: '/images/Dining.png',
      badge: 'Family Gathering'
    },
    {
      id: 'combo6',
      title: 'Fitness & Home Gym Setup',
      originalPrice: '₹1,999',
      rentPrice: '₹1,299/mo',
      items: ['Motorized Treadmill', 'Adjustable Dumbbells Set', 'Exercise Yoga Mat'],
      image: '/images/Fitness.png',
      badge: 'Health & Wellness'
    }
  ];

  return (
    <div className="combos-page">
      <section className="combos-hero">
        <div className="container">
          <span className="tag-orange">APSR Rental Combos</span>
          <h1>Double The Choice, <span className="highlight">Half The Cost</span></h1>
          <p>Curated product bundles. Get high-quality items styled perfectly together at heavily discounted rates.</p>
        </div>
      </section>

      <section className="combos-grid-section">
        <div className="container">
          <div className="combos-grid">
            {combos.map((combo) => (
              <div key={combo.id} className="combo-premium-card">
                <div className="combo-card-img-wrapper">
                  <img src={combo.image} alt={combo.title} className="combo-photo" />
                  {combo.badge && <span className="combo-badge">{combo.badge}</span>}
                </div>
                <div className="combo-body">
                  <h3>{combo.title}</h3>
                  <ul className="combo-items-list">
                    {combo.items.map((item, idx) => (
                      <li key={idx}>📦 {item}</li>
                    ))}
                  </ul>

                  <div className="combo-price-footer">
                    <div className="combo-pricing">
                      <span className="combo-strike">Rent from {combo.originalPrice}</span>
                      <strong className="combo-rent">{combo.rentPrice}</strong>
                    </div>
                    
                    <Link to="/selection" className="combo-select-btn">
                      Select Combo
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
