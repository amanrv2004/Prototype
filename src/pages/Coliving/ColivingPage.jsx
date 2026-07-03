import React, { useState } from 'react';
import ColivingHero from './ColivingHero';
import Localities from '../../components/Localities';
import FilterSidebar from './FilterSidebar';
import ColivingListings from './ColivingListings';
import RightPromoSidebar from './RightPromoSidebar';
import Amenities from './Amenities';
import './ColivingPage.css';

export default function ColivingPage() {
  const [selectedLoc, setSelectedLoc] = useState('');

  const initialFilters = {
    propertyTypes: ['Private Room', 'Twin Sharing'],
    budget: 35000,
    postedBy: 'All',
    amenities: ['Lift', 'Parking', 'Wifi']
  };

  const [filters, setFilters] = useState(initialFilters);

  return (
    <div className="coliving-page-wrapper">
      <ColivingHero />
      <Localities showSpaces={true} selectedLoc={selectedLoc} onLocSelect={setSelectedLoc} />
      
      {/* Main filter & search result section */}
      <section className="coliving-search-results-section">
        <div className="container main-results-layout">
          {/* Left Column: Filter Sidebar */}
          <FilterSidebar 
            filters={filters} 
            onFilterChange={setFilters} 
            onReset={() => setFilters(initialFilters)} 
          />

          {/* Middle Column: Property Listings */}
          <ColivingListings selectedLoc={selectedLoc} filters={filters} />

          {/* Right Column: Advertisements / Promo Widgets */}
          <RightPromoSidebar />
        </div>
      </section>

      <Amenities />
    </div>
  );
}
