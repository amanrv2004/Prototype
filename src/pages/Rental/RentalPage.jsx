import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RentalHero from './RentalHero';
import Localities from '../../components/Localities'; // Reuse localities quick-filters
import RentalFilters from './RentalFilters';
import RentalListings from './RentalListings';

export default function RentalPage() {
  const [selectedLoc, setSelectedLoc] = useState('');
  
  const initialFilters = {
    propertyTypes: ['All'],
    bhk: ['2 BHK'],
    budget: 100000,
    furnishing: ['Semi Furnished'],
    postedBy: ['All'],
    amenities: ['Lift', 'Parking', 'Power Backup']
  };

  const [filters, setFilters] = useState(initialFilters);

  return (
    <div className="rental-page-wrapper">
      <RentalHero />
      <Localities showSpaces={true} selectedLoc={selectedLoc} onLocSelect={setSelectedLoc} />

      {/* Main search and listing section */}
      <section className="coliving-search-results-section">
        <div className="container main-results-layout">
          {/* Left: Filters */}
          <RentalFilters 
            filters={filters} 
            onFilterChange={setFilters} 
            onReset={() => setFilters(initialFilters)} 
          />

          {/* Center: Listings */}
          <RentalListings selectedLoc={selectedLoc} filters={filters} />

          {/* Right: Side CTA Promos */}
          <div className="right-promo-sidebar">
            {/* Post Your Property Card */}
            <div className="post-property-orange-card">
              <h3>Post Your Property?</h3>
              <p>Reach thousands of verified tenants quickly and easily</p>
              <Link to="/contact" className="post-property-orange-btn">
                Post Property
              </Link>
            </div>

            {/* How It Works Card */}
            <div className="why-choose-card">
              <h3>How It Works?</h3>
              <div className="promo-points-list">
                <div className="promo-point-item">
                  <span className="point-icon">1</span>
                  <div className="point-content">
                    <h5>Choose What you Need</h5>
                    <p>Select if you need a room or need a flatmate.</p>
                  </div>
                </div>

                <div className="promo-point-item">
                  <span className="point-icon">2</span>
                  <div className="point-content">
                    <h5>Browse & Connect</h5>
                    <p>View Verified listings and profiles that match your preferences.</p>
                  </div>
                </div>

                <div className="promo-point-item">
                  <span className="point-icon">3</span>
                  <div className="point-content">
                    <h5>Connect & Move In</h5>
                    <p>Move in with people you are comfortable with.</p>
                  </div>
                </div>
              </div>
              <button className="promo-learn-more-btn">Learn More</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
