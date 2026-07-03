import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

export default function RentalListings({ selectedLoc, filters }) {
  const [favorites, setFavorites] = useState({});
  const [sortBy, setSortBy] = useState('recommended');

  const toggleFavorite = (id) => {
    setFavorites(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const listings = [
    {
      id: 1,
      name: '2 BHK Semi furnished flat for Rent in Jaypee Aman Sector 143',
      location: 'JAYPEE AMAN SECTOR 143, Noida',
      beds: '2 Beds',
      baths: '2 Baths',
      area: '1100 sq.ft',
      furnishing: 'Semi Furnished',
      moveIn: 'Move-in: Immediate',
      price: '₹ 15,000',
      deposit: '₹ 45,000',
      badges: ['Lift', 'Parking', 'Power Backup'],
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
      type: 'Apartment',
      postedBy: 'Owner',
      bhk: '2 BHK'
    },
    {
      id: 2,
      name: '3 BHK Fully furnished flat for Rent in Saket',
      location: 'Saket South Delhi, Delhi',
      beds: '3 Beds',
      baths: '3 Baths',
      area: '1600 sq.ft',
      furnishing: 'Fully Furnished',
      moveIn: 'Move-in: Immediate',
      price: '₹ 35,000',
      deposit: '₹ 90,000',
      badges: ['Lift', 'Parking', 'Wifi', 'Power Backup'],
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
      type: 'Apartment',
      postedBy: 'Agent',
      bhk: '3 BHK'
    },
    {
      id: 3,
      name: '2 BHK Fully furnished flat for Rent in Saket',
      location: 'Saket South Delhi, Delhi',
      beds: '2 Beds',
      baths: '2 Baths',
      area: '1600 sq.ft',
      furnishing: 'Fully Furnished',
      moveIn: 'Move-in: Immediate',
      price: '₹ 30,000',
      deposit: '₹ 80,000',
      badges: ['Lift', 'Parking', 'Power Backup'],
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80',
      type: 'Apartment',
      postedBy: 'Owner',
      bhk: '2 BHK'
    },
    {
      id: 4,
      name: '1 RK Unfurnished Independent House in Saket',
      location: 'Saket South Delhi, Delhi',
      beds: '1 Bed',
      baths: '1 Bath',
      area: '500 sq.ft',
      furnishing: 'Unfurnished',
      moveIn: 'Move-in: 15 Days',
      price: '₹ 8,000',
      deposit: '₹ 16,000',
      badges: ['Parking', 'Wifi'],
      image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=600&q=80',
      type: 'Independent House',
      postedBy: 'Owner',
      bhk: '1 RK'
    },
    {
      id: 5,
      name: '1 BHK Semi furnished Studio Apartment in Noida Sector 62',
      location: 'Noida Sector 62, Noida',
      beds: '1 Bed',
      baths: '1 Bath',
      area: '700 sq.ft',
      furnishing: 'Semi Furnished',
      moveIn: 'Move-in: Immediate',
      price: '₹ 12,000',
      deposit: '₹ 24,000',
      badges: ['Lift', 'Wifi', 'Power Backup'],
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
      type: 'Studio Apartment',
      postedBy: 'Agent',
      bhk: '1 BHK'
    },
    {
      id: 6,
      name: '4 BHK Luxury Villa in Gurugram Phase 5',
      location: 'Phase 5 Gurugram, Gurugram',
      beds: '4 Beds',
      baths: '5 Baths',
      area: '4500 sq.ft',
      furnishing: 'Fully Furnished',
      moveIn: 'Move-in: Immediate',
      price: '₹ 85,000',
      deposit: '₹ 2,50,000',
      badges: ['Lift', 'Parking', 'Wifi', 'Power Backup', 'Pet Friendly'],
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=600&q=80',
      type: 'Villa',
      postedBy: 'Owner',
      bhk: '4+ BHK'
    }
  ];

  const filteredListings = listings.filter(item => {
    // 1. Locality Filter
    if (selectedLoc) {
      if (!item.location.toLowerCase().includes(selectedLoc.toLowerCase())) {
        return false;
      }
    }

    if (!filters) return true;

    const { 
      propertyTypes = ['All'], 
      bhk = [], 
      budget = 100000, 
      furnishing = [], 
      postedBy = ['All'], 
      amenities = [] 
    } = filters;

    // 2. Property Type Filter
    if (!propertyTypes.includes('All') && propertyTypes.length > 0) {
      if (!propertyTypes.includes(item.type)) {
        return false;
      }
    }

    // 3. BHK Filter
    if (bhk.length > 0) {
      if (!bhk.includes(item.bhk)) {
        return false;
      }
    }

    // 4. Budget Range Filter
    const priceNum = parseInt(item.price.replace(/[^\d]/g, ''), 10);
    if (priceNum > budget) {
      return false;
    }

    // 5. Furnishing Filter
    if (furnishing.length > 0) {
      if (!furnishing.includes(item.furnishing)) {
        return false;
      }
    }

    // 6. Posted By Filter
    if (!postedBy.includes('All') && postedBy.length > 0) {
      if (!postedBy.includes(item.postedBy)) {
        return false;
      }
    }

    // 7. Amenities Filter
    if (amenities.length > 0) {
      const hasAllAmenities = amenities.every(amenity => item.badges.includes(amenity));
      if (!hasAllAmenities) {
        return false;
      }
    }

    return true;
  });

  const sortedListings = [...filteredListings].sort((a, b) => {
    const priceA = parseInt(a.price.replace(/[^\d]/g, ''), 10);
    const priceB = parseInt(b.price.replace(/[^\d]/g, ''), 10);
    
    if (sortBy === 'low-high') {
      return priceA - priceB;
    } else if (sortBy === 'high-low') {
      return priceB - priceA;
    }
    return 0; // recommended / default
  });

  return (
    <div className="coliving-listings-block">
      {/* Search Result Headers */}
      <div className="listings-header-row">
        <h3>{sortedListings.length} Properties Found</h3>
        <div className="sort-wrapper">
          <span>Sort by:</span>
          <select 
            className="sort-select" 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="recommended">Recommended</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Listings List */}
      <div className="listings-container-col">
        {sortedListings.length === 0 ? (
          <div className="no-listings-message" style={{ padding: '40px 20px', textAlign: 'center', backgroundColor: '#f9f9f9', borderRadius: '8px', color: '#666', gridColumn: '1 / -1' }}>
            <h4>No listings match your selected filters.</h4>
            <p style={{ marginTop: '10px' }}>Try resetting filters or expanding your search criteria.</p>
          </div>
        ) : (
          sortedListings.map((space) => (
            <div key={space.id} className="listing-horizontal-card">
              {/* Left Image Area */}
              <div className="listing-card-img-wrapper">
                <img src={space.image} alt={space.name} className="listing-img" />
                <button
                  className={`card-fav-btn ${favorites[space.id] ? 'favorited' : ''}`}
                  onClick={() => toggleFavorite(space.id)}
                  aria-label="Add to favorites"
                >
                  <Heart size={18} fill={favorites[space.id] ? '#ef4444' : 'transparent'} />
                </button>
              </div>

              {/* Right Information Area */}
              <div className="listing-card-info">
                <div className="listing-title-row">
                  <h3 className="rental-listing-title-text">{space.name}</h3>
                </div>

                <p className="listing-location-text">{space.location}</p>

                {/* Specs Grid */}
                <div className="listing-features-grid">
                  <span className="feat-chip">🛏️ {space.beds}</span>
                  <span className="feat-chip">🚿 {space.baths}</span>
                  <span className="feat-chip">📐 {space.area}</span>
                  <span className="feat-chip">🛋️ {space.furnishing}</span>
                  <span className="feat-chip move-in-chip">📅 {space.moveIn}</span>
                </div>

                {/* Badges */}
                <div className="rental-amenity-tags-flex">
                  {space.badges.map((b, idx) => (
                    <span key={idx} className="rental-amenity-badge">{b}</span>
                  ))}
                </div>

                {/* Pricing and Action row */}
                <div className="listing-card-footer-row">
                  <div className="rental-pricing-group">
                    <div className="price-details">
                      <span className="bold-price">{space.price}</span>
                      <span className="price-label">/ Rent / Month</span>
                    </div>
                    <span className="deposit-tag-text">Deposit: {space.deposit}</span>
                  </div>

                  <Link to="/property" className="view-details-btn">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {sortedListings.length > 0 && (
        <div className="load-more-container">
          <button className="load-more-btn">Load More Properties</button>
        </div>
      )}
    </div>
  );
}
