import React from 'react';

export default function RentalFilters({ filters, onFilterChange, onReset }) {
  const { 
    propertyTypes = ['All'], 
    bhk = [], 
    budget = 100000, 
    furnishing = [], 
    postedBy = ['All'], 
    amenities = [] 
  } = filters || {};

  const handleCheckboxChange = (category, value) => {
    const current = filters?.[category] || [];
    let updated;
    if (value === 'All') {
      updated = ['All'];
    } else {
      const filtered = current.filter(x => x !== 'All');
      if (filtered.includes(value)) {
        updated = filtered.filter(x => x !== value);
        if (updated.length === 0) {
          updated = ['All'];
        }
      } else {
        updated = [...filtered, value];
      }
    }
    if (onFilterChange) {
      onFilterChange({ ...filters, [category]: updated });
    }
  };

  const handleToggleCheckbox = (category, value) => {
    const current = filters?.[category] || [];
    const updated = current.includes(value)
      ? current.filter(x => x !== value)
      : [...current, value];
    if (onFilterChange) {
      onFilterChange({ ...filters, [category]: updated });
    }
  };

  const handleBudgetChange = (value) => {
    if (onFilterChange) {
      onFilterChange({ ...filters, budget: Number(value) });
    }
  };

  return (
    <div className="filter-sidebar">
      <div className="filter-header">
        <h3>Filters</h3>
        <button className="reset-btn" onClick={onReset}>Reset</button>
      </div>

      {/* Property Type */}
      <div className="filter-group">
        <h4>Property Type</h4>
        <label className="checkbox-label">
          <input 
            type="checkbox" 
            checked={propertyTypes.includes('All')}
            onChange={() => handleCheckboxChange('propertyTypes', 'All')}
          />
          <span>All</span>
        </label>
        {['Apartment', 'Independent House', 'Builder Floor', 'Studio Apartment', 'Villa'].map(type => (
          <label key={type} className="checkbox-label">
            <input 
              type="checkbox" 
              checked={propertyTypes.includes(type)}
              onChange={() => handleCheckboxChange('propertyTypes', type)}
            />
            <span>{type}</span>
          </label>
        ))}
      </div>

      {/* BHK */}
      <div className="filter-group">
        <h4>BHK</h4>
        {['1 RK', '1 BHK', '2 BHK', '3 BHK', '4+ BHK'].map(option => (
          <label key={option} className="checkbox-label">
            <input 
              type="checkbox" 
              checked={bhk.includes(option)}
              onChange={() => handleToggleCheckbox('bhk', option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>

      {/* Budget Range */}
      <div className="filter-group">
        <h4>Budget Range</h4>
        <div className="range-labels">
          <span>₹5,000</span>
          <span>₹{budget.toLocaleString()}</span>
        </div>
        <input
          type="range"
          min="5000"
          max="100000"
          step="1000"
          value={budget}
          onChange={(e) => handleBudgetChange(e.target.value)}
          className="budget-slider"
        />
        <div className="slider-limits">
          <span>Min</span>
          <span>Max ₹1,00,000</span>
        </div>
      </div>

      {/* Furnishing */}
      <div className="filter-group">
        <h4>Furnishing</h4>
        {['Fully Furnished', 'Semi Furnished', 'Unfurnished'].map(option => (
          <label key={option} className="checkbox-label">
            <input 
              type="checkbox" 
              checked={furnishing.includes(option)}
              onChange={() => handleToggleCheckbox('furnishing', option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>

      {/* Posted By */}
      <div className="filter-group">
        <h4>Posted By</h4>
        <label className="checkbox-label">
          <input 
            type="checkbox" 
            checked={postedBy.includes('All')}
            onChange={() => handleCheckboxChange('postedBy', 'All')}
          />
          <span>All</span>
        </label>
        {['Owner', 'Agent'].map(option => (
          <label key={option} className="checkbox-label">
            <input 
              type="checkbox" 
              checked={postedBy.includes(option)}
              onChange={() => handleCheckboxChange('postedBy', option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>

      {/* Amenities */}
      <div className="filter-group">
        <h4>Amenities</h4>
        {['Lift', 'Parking', 'Wifi', 'Power Backup', 'Pet Friendly'].map(option => (
          <label key={option} className="checkbox-label">
            <input 
              type="checkbox" 
              checked={amenities.includes(option)}
              onChange={() => handleToggleCheckbox('amenities', option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
