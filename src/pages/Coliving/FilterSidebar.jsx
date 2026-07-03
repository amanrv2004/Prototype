import React from 'react';

export default function FilterSidebar({ filters, onFilterChange, onReset }) {
  const {
    propertyTypes = [],
    budget = 35000,
    postedBy = 'All',
    amenities = []
  } = filters || {};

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

  const handlePostedByChange = (value) => {
    if (onFilterChange) {
      onFilterChange({ ...filters, postedBy: value });
    }
  };

  return (
    <div className="filter-sidebar">
      <div className="filter-header">
        <h3>Filters</h3>
        <button className="reset-btn" onClick={onReset}>Reset</button>
      </div>

      <div className="filter-group">
        <h4>Property Type</h4>
        {['Private Room', 'Twin Sharing', 'Triple Sharing', 'Dorm Bed'].map(option => (
          <label key={option} className="checkbox-label">
            <input
              type="checkbox"
              checked={propertyTypes.includes(option)}
              onChange={() => handleToggleCheckbox('propertyTypes', option)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h4>Budget Range</h4>
        <div className="range-labels">
          <span>₹5,000</span>
          <span>₹{budget.toLocaleString()}</span>
        </div>
        <input 
          type="range" 
          min="5000" 
          max="35000" 
          step="500"
          value={budget} 
          onChange={(e) => handleBudgetChange(e.target.value)}
          className="budget-slider"
        />
        <div className="slider-limits">
          <span>Min</span>
          <span>Max ₹35,000</span>
        </div>
      </div>

      {/* Posted By */}
      <div className="filter-group">
        <h4>Posted By</h4>
        {['All', 'Owner', 'Agent'].map(option => (
          <label key={option} className="checkbox-label">
            <input
              type="radio"
              name="postedBy"
              checked={postedBy === option}
              onChange={() => handlePostedByChange(option)}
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
