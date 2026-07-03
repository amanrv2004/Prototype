import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

export default function ColivingListings({ selectedLoc, filters }) {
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
      name: 'The Harmony Living',
      tag: 'Coliving',
      location: 'Saket, New Delhi',
      roomType: 'Private Room',
      features: ['Private Room', '2 Meals', 'Wifi', 'House Keeping'],
      moveIn: 'Move-in: Immediate',
      price: '₹ 15,000',
      priceLabel: 'Rent / Month',
      billing: 'All Inclusive',
      description: 'Modern coliving with vibrant community and great amenities',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
      postedBy: 'Owner',
      amenities: ['Lift', 'Parking', 'Wifi']
    },
    {
      id: 2,
      name: 'The Stanza Living',
      tag: 'PG',
      location: 'Vasant Kunj, New Delhi',
      roomType: 'Twin Sharing',
      features: ['Twin Sharing', '2 Meals', 'Wifi', 'House Keeping'],
      moveIn: 'Move-in: Immediate',
      price: '₹ 22,000',
      priceLabel: 'Rent / Month',
      billing: 'All Inclusive',
      description: 'Modern coliving with vibrant community and great amenities',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
      postedBy: 'Agent',
      amenities: ['Wifi', 'Power Backup']
    },
    {
      id: 3,
      name: 'The Konivas Living',
      tag: 'Coliving',
      location: 'Cyberhub, Gurugram',
      roomType: 'Triple Sharing',
      features: ['Triple Sharing', '2 Meals', 'Wifi', 'House Keeping'],
      moveIn: 'Move-in: Immediate',
      price: '₹ 8,500',
      priceLabel: 'Rent / Month',
      billing: 'All Inclusive',
      description: 'Modern coliving with vibrant community and great amenities',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80',
      postedBy: 'Owner',
      amenities: ['Lift', 'Wifi']
    },
    {
      id: 4,
      name: 'The Pipal Living',
      tag: 'PG',
      location: 'Dwarka, New Delhi',
      roomType: 'Dorm Bed',
      features: ['Dorm Bed', 'Meals', 'Wifi', 'House Keeping'],
      moveIn: 'Move-in: Immediate',
      price: '₹ 6,000',
      priceLabel: 'Rent / Month',
      billing: 'All Inclusive',
      description: 'Modern coliving with vibrant community and great amenities',
      image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=600&q=80',
      postedBy: 'Agent',
      amenities: ['Parking', 'Wifi', 'Pet Friendly']
    },
    {
      id: 5,
      name: 'The Zolo Stay',
      tag: 'PG',
      location: 'Noida Sector 62, Noida',
      roomType: 'Twin Sharing',
      features: ['Twin Sharing', '3 Meals', 'Wifi', 'House Keeping'],
      moveIn: 'Move-in: Immediate',
      price: '₹ 12,000',
      priceLabel: 'Rent / Month',
      billing: 'All Inclusive',
      description: 'Comfortable PG accommodation with full security and standard amenities',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
      postedBy: 'Owner',
      amenities: ['Lift', 'Parking', 'Wifi', 'Power Backup']
    },
    {
      id: 6,
      name: 'The Nest Co-living',
      tag: 'Coliving',
      location: 'Saket, New Delhi',
      roomType: 'Private Room',
      features: ['Private Room', '3 Meals', 'Wifi', 'House Keeping'],
      moveIn: 'Move-in: Immediate',
      price: '₹ 28,000',
      priceLabel: 'Rent / Month',
      billing: 'All Inclusive',
      description: 'Premium co-living space with housekeeping, gym, and security',
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=600&q=80',
      postedBy: 'Agent',
      amenities: ['Lift', 'Parking', 'Wifi', 'Power Backup', 'Pet Friendly']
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
      propertyTypes = [],
      budget = 35000,
      postedBy = 'All',
      amenities = []
    } = filters;

    // 2. Property Type (Sharing type) Filter
    if (propertyTypes.length > 0) {
      if (!propertyTypes.includes(item.roomType)) {
        return false;
      }
    }

    // 3. Budget Range Filter
    const priceNum = parseInt(item.price.replace(/[^\d]/g, ''), 10);
    if (priceNum > budget) {
      return false;
    }

    // 4. Posted By Filter
    if (postedBy !== 'All') {
      if (item.postedBy !== postedBy) {
        return false;
      }
    }

    // 5. Amenities Filter
    if (amenities.length > 0) {
      const hasAllAmenities = amenities.every(amenity => item.amenities.includes(amenity));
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
                  <div className="title-and-tag">
                    <h3>{space.name}</h3>
                    <span className={`listing-tag-badge tag-${space.tag.toLowerCase()}`}>
                      {space.tag}
                    </span>
                  </div>
                </div>

                <p className="listing-location-text">{space.location}</p>

                {/* Feature Tags Grid */}
                <div className="listing-features-grid">
                  {space.features.map((feat, idx) => (
                    <span key={idx} className="feat-chip">
                      {idx === 0 && '🏢 '}
                      {idx === 1 && '🍽️ '}
                      {idx === 2 && '📶 '}
                      {idx === 3 && '🧹 '}
                      {feat}
                    </span>
                  ))}
                  <span className="feat-chip move-in-chip">📅 {space.moveIn}</span>
                </div>

                {/* Amenities Badges */}
                <div className="rental-amenity-tags-flex" style={{ marginTop: '8px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {space.amenities.map((amenity, idx) => (
                    <span key={idx} className="rental-amenity-badge" style={{ fontSize: '0.75rem', padding: '3px 8px', backgroundColor: '#f0f0f0', borderRadius: '4px', color: '#666' }}>
                      {amenity}
                    </span>
                  ))}
                </div>

                <p className="listing-description-text" style={{ marginTop: '10px' }}>{space.description}</p>

                {/* Pricing and Action row */}
                <div className="listing-card-footer-row">
                  <div className="listing-pricing">
                    <div className="price-details">
                      <span className="bold-price">{space.price}</span>
                      <span className="price-label">/{space.priceLabel.split(' / ')[1]}</span>
                    </div>
                    <span className="billing-badge">{space.billing}</span>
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
          <button className="load-more-btn">Load More Spaces</button>
        </div>
      )}
    </div>
  );
}
