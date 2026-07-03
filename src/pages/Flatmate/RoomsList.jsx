import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';

export default function RoomsList({ selectedLoc }) {
  const rooms = [
    {
      title: 'Private Room in 2 BHK',
      location: 'Lajpat Nagar',
      city: 'Delhi',
      flatmatesCount: '1 Male Flatmate already living',
      price: '₹ 12,000',
      moveIn: 'Move-in: Immediate',
      badges: ['Furnished', 'Wifi', 'Kitchen'],
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Private Room in 2 BHK',
      location: 'Saket',
      city: 'Delhi',
      flatmatesCount: '1 Male Flatmate already living',
      price: '₹ 10,000',
      moveIn: 'Move-in: Immediate',
      badges: ['Furnished', 'Wifi', 'Kitchen'],
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Private Room in 2 BHK',
      location: 'Vasant Kunj',
      city: 'Delhi',
      flatmatesCount: '1 Male Flatmate already living',
      price: '₹ 14,000',
      moveIn: 'Move-in: Immediate',
      badges: ['Furnished', 'Wifi', 'Kitchen'],
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const filteredRooms = rooms.filter(item => {
    if (selectedLoc) {
      return item.location.toLowerCase().includes(selectedLoc.toLowerCase()) ||
             item.city.toLowerCase().includes(selectedLoc.toLowerCase());
    }
    return true;
  });

  return (
    <section className="flatmate-rooms-section">
      <div className="container">
        <div className="rooms-layout-flex">
          {/* Left Rooms Cards List */}
          <div className="rooms-cards-block">
            <div className="section-header-row">
              <h2 className="section-title">
                Top <span className="highlight-orange">Rooms Available</span>
              </h2>
              <Link to="/flatmates" className="view-more-link">
                <span>View More</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="rooms-cards-slider-container">
              <div className="rooms-slider-row">
                {filteredRooms.length === 0 ? (
                  <div style={{ padding: '20px', color: '#666' }}>No rooms available in this locality.</div>
                ) : (
                  filteredRooms.map((room, idx) => (
                    <div key={idx} className="room-card-item">
                      <div className="room-img-container">
                        <img src={room.image} alt={room.title} className="room-photo" />
                        <button className="heart-love-btn" aria-label="Add to favorites">❤️</button>
                      </div>

                      <div className="room-body">
                        <h3>{room.title}</h3>
                        <div className="room-loc-badge-row">
                          <span className="loc-badge">{room.location}</span>
                          <span className="loc-badge">{room.city}</span>
                        </div>
                        <p className="occupant-count-text">{room.flatmatesCount}</p>
                        
                        <div className="room-price-row">
                          <strong>{room.price}</strong>
                          <span>/ Month</span>
                        </div>

                        <p className="move-in-date-text">{room.moveIn}</p>

                        <div className="room-amenities-tags">
                          {room.badges.map((b, bIdx) => (
                            <span key={bIdx} className="r-badge">{b}</span>
                          ))}
                        </div>

                        <Link to="/property" className="view-room-btn">
                          View Room
                        </Link>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Slider next arrow icon overlay */}
              <button className="rooms-next-slider-arrow" aria-label="Next Slide">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Right Sidebar How It Works */}
          <div className="how-it-works-sidebar-card">
            <h3>How It Works?</h3>
            <div className="how-steps">
              <div className="how-step">
                <div className="step-num">1</div>
                <div className="step-info">
                  <h5>Choose What you need</h5>
                  <p>Select if you need a room or need a flatmate.</p>
                </div>
              </div>

              <div className="how-step">
                <div className="step-num">2</div>
                <div className="step-info">
                  <h5>Browse & Connect</h5>
                  <p>View Verified listings and profiles that match your preferences.</p>
                </div>
              </div>

              <div className="how-step">
                <div className="step-num">3</div>
                <div className="step-info">
                  <h5>Connect & Move in</h5>
                  <p>Move in with people you are comfortable with.</p>
                </div>
              </div>
            </div>
            <button className="how-learn-more-btn">Learn More</button>
          </div>
        </div>
      </div>
    </section>
  );
}
