import React from 'react';

export default function Amenities() {
  const amenitiesList = [
    { name: 'Rooftop Lounge', image: '/images/Living Room.png' },
    { name: 'Fitness Room', image: '/images/Fitness.png' },
    { name: 'Game Zone', image: '/images/Kids.png' },
    { name: 'Co-Working Space', image: '/images/Work From Home.png' },
    { name: 'Laundry Area', image: '/images/Appliances.png' }
  ];

  return (
    <section className="coliving-amenities-section">
      <div className="container">
        <h2 className="section-title">
          Explore <span className="highlight-orange">Community Amenities</span>
        </h2>

        <div className="amenities-horizontal-grid">
          {amenitiesList.map((item, idx) => (
            <div key={idx} className="amenity-display-card">
              <div className="amenity-img-wrapper">
                <img src={item.image} alt={item.name} className="amenity-img" />
              </div>
              <div className="amenity-info-overlay">
                <h4>{item.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
