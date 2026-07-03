import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Heart } from 'lucide-react';

export default function FlatmateProfiles({ selectedLoc }) {
  const [likes, setLikes] = useState({});

  const handleLike = (idx) => {
    setLikes(prev => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  const profiles = [
    {
      name: 'Rahul, 26',
      profession: 'Software Engineer',
      gender: 'Male',
      type: 'Working',
      location: 'Lajpat Nagar',
      city: 'Delhi',
      lookingFor: 'Private Room',
      budget: '₹ 12,000 - ₹ 15,000',
      moveIn: 'Immediate',
      habits: ['Non-Veg', 'No Smoking', 'Pet Friendly'],
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=250&q=80'
    },
    {
      name: 'Aakash, 32',
      profession: 'Digital nomads',
      gender: 'Male',
      type: 'Working',
      location: 'Vasant Kunj',
      city: 'Delhi',
      lookingFor: 'Private Room',
      budget: '₹ 22,000 - ₹ 25,000',
      moveIn: 'Immediate',
      habits: ['Veg', 'Smoking', 'Pet Friendly'],
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80'
    },
    {
      name: 'Ayush, 22',
      profession: 'Student',
      gender: 'Male',
      type: 'Student',
      location: 'Kirti Nagar',
      city: 'Delhi',
      lookingFor: 'Private Room',
      budget: '₹ 12,000 - ₹ 15,000',
      moveIn: 'Immediate',
      habits: ['Non-Veg', 'No Smoking', 'Pet Friendly'],
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80'
    }
  ];

  const filteredProfiles = profiles.filter(item => {
    if (selectedLoc) {
      return item.location.toLowerCase().includes(selectedLoc.toLowerCase()) ||
             item.city.toLowerCase().includes(selectedLoc.toLowerCase());
    }
    return true;
  });

  return (
    <section className="flatmate-profiles-section">
      <div className="container">
        <div className="section-header-row">
          <h2 className="section-title">
            Find Your <span className="highlight-orange">Ideal Flatmate</span>
          </h2>
          <Link to="/flatmates" className="view-more-link">
            <span>View More</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="profiles-slider-container">
          <div className="profiles-grid-row">
            {filteredProfiles.length === 0 ? (
              <div style={{ padding: '20px', color: '#666' }}>No flatmate profiles found in this locality.</div>
            ) : (
              filteredProfiles.map((p, idx) => (
              <div key={idx} className="flatmate-profile-card">
                {/* Profile header */}
                <div className="profile-header-banner">
                  <div className="profile-avatar-circle">
                    <img src={p.avatar} alt={p.name} className="profile-avatar-img" />
                  </div>
                  <div className="profile-meta-info">
                    <h4>{p.name}</h4>
                    <span className="profession-title">{p.profession}</span>
                    <div className="gender-tags">
                      <span className="gender-tag">{p.gender}</span>
                      <span className="gender-tag">{p.type}</span>
                    </div>
                  </div>
                </div>

                {/* Profile specs */}
                <div className="profile-details-body">
                  <div className="profile-loc-badge-row">
                    <span className="loc-badge">{p.location}</span>
                    <span className="loc-badge">{p.city}</span>
                  </div>

                  <div className="spec-info-row">
                    <span>Looking for:</span>
                    <strong>{p.lookingFor}</strong>
                  </div>

                  <div className="spec-info-row">
                    <span>Budget:</span>
                    <strong>{p.budget}</strong>
                  </div>

                  <div className="spec-info-row">
                    <span>Move-in:</span>
                    <strong>{p.moveIn}</strong>
                  </div>

                  {/* Habits badges */}
                  <div className="profile-habits-flex">
                    {p.habits.map((h, hIdx) => (
                      <span key={hIdx} className="habit-chip">{h}</span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="profile-action-row">
                    <Link to="/contact" className="view-profile-btn">
                      View Profile
                    </Link>
                    <button 
                      className={`profile-like-btn ${likes[idx] ? 'liked' : ''}`}
                      onClick={() => handleLike(idx)}
                      aria-label="Like Profile"
                    >
                      <Heart size={20} fill={likes[idx] ? '#ef4444' : 'transparent'} />
                    </button>
                  </div>
                </div>
              </div>
              )))}
          </div>

          <button className="profiles-next-slider-arrow" aria-label="Next Slide">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
