import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductSelectionPage.css';

export default function ProductSelectionPage() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('bed');
  const [selections, setSelections] = useState({
    bed: { name: 'Stuart Queen Bed (Wood)', priceDiff: 0, image: '/images/Bedroom.png' },
    sofa: { name: '3-Seater Fabric Sofa', priceDiff: 0, image: '/images/Living Room.png' },
    fridge: { name: 'Single Door Refrigerator (190L)', priceDiff: 0, image: '/images/Appliances.png' },
    wardrobe: { name: 'Engineered Wood 2-Door Wardrobe', priceDiff: 0, image: '/images/Storage.png' }
  });

  const categories = [
    { id: 'bed', name: 'Bed & Bedding' },
    { id: 'sofa', name: 'Sofa / Seating' },
    { id: 'fridge', name: 'Refrigerator' },
    { id: 'wardrobe', name: 'Wardrobe' }
  ];

  const categoryOptions = {
    bed: [
      { name: 'Stuart Queen Bed (Wood)', priceDiff: 0, image: '/images/Bedroom.png', desc: 'Sleek design, solid posture support' },
      { name: 'Aurora Low Height Bed', priceDiff: 50, image: '/images/Bedroom.png', desc: 'Minimalist low platform bed' },
      { name: 'Dreamcatcher King Storage Bed', priceDiff: 150, image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=400&q=80', desc: 'Premium spacious storage bed' }
    ],
    sofa: [
      { name: '3-Seater Fabric Sofa', priceDiff: 0, image: '/images/Living Room.png', desc: 'Elegant gray linen, soft seat cushions' },
      { name: '5-Seater L-Shaped Sectional Sofa', priceDiff: 250, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=400&q=80', desc: 'Ultimate lounge comfort, micro-fiber fabric' }
    ],
    fridge: [
      { name: 'Single Door Refrigerator (190L)', priceDiff: 0, image: '/images/Appliances.png', desc: '5-star energy rated single door fridge' },
      { name: 'Double Door Refrigerator (240L)', priceDiff: 200, image: '/images/Appliances.png', desc: 'Frost-free double door with big freezer' }
    ],
    wardrobe: [
      { name: 'Engineered Wood 2-Door Wardrobe', priceDiff: 0, image: '/images/Storage.png', desc: 'Curated clothes hanging bar + shelves' },
      { name: 'Spacious 3-Door Wooden Wardrobe', priceDiff: 120, image: '/images/Storage.png', desc: 'Includes full length dressing mirror' }
    ]
  };

  const handleSelect = (category, option) => {
    setSelections(prev => ({
      ...prev,
      [category]: option
    }));
  };

  const basePrice = 1899;
  const customizationCost = Object.values(selections).reduce((sum, item) => sum + item.priceDiff, 0);
  const totalRent = basePrice + customizationCost;
  const deposit = totalRent * 2;

  const handleOrder = () => {
    alert(`Package Ordered Successfully!\nTotal Rent: ₹${totalRent}/mo\nDeposit: ₹${deposit}\nWe will contact you for delivery scheduling!`);
    navigate('/dashboard');
  };

  return (
    <div className="product-selection-page">
      <div className="container selection-layout-grid">
        
        {/* Left Side: Category Tabs and Product Options */}
        <div className="selection-customizer-card">
          <div className="customizer-header">
            <h2>Customize Your <span className="highlight-orange">1 BHK Package</span></h2>
            <p>Select alternative styles or sizes to fit your home's layout.</p>
          </div>

          {/* Category Tabs */}
          <div className="customizer-tabs-row">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`tab-item-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Option Grid */}
          <div className="options-grid-wrapper">
            {categoryOptions[selectedCategory].map((opt, idx) => {
              const isSelected = selections[selectedCategory].name === opt.name;
              return (
                <div 
                  key={idx} 
                  className={`selection-option-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleSelect(selectedCategory, opt)}
                >
                  <div className="option-img-wrapper">
                    <img src={opt.image} alt={opt.name} className="option-img" />
                    {isSelected && <span className="selection-active-dot">✓ Selected</span>}
                  </div>
                  <div className="option-body">
                    <h3>{opt.name}</h3>
                    <p>{opt.desc}</p>
                    <div className="option-price-diff">
                      {opt.priceDiff === 0 ? (
                        <span className="price-tag-included">Included in Package</span>
                      ) : (
                        <span className="price-tag-extra">+{opt.priceDiff === 0 ? '' : `₹${opt.priceDiff}`}/mo</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Package Summary Panel */}
        <div className="selection-summary-sidebar">
          <div className="summary-card">
            <h3>Package Summary</h3>
            <p className="package-tag-name">Essential 1 BHK Combo</p>

            <div className="summary-items-list">
              {Object.entries(selections).map(([key, value]) => (
                <div key={key} className="summary-item-row">
                  <div>
                    <h5>{categories.find(c => c.id === key)?.name}</h5>
                    <p>{value.name}</p>
                  </div>
                  <span className="summary-price-indicator">
                    {value.priceDiff === 0 ? 'Included' : `+₹${value.priceDiff}/mo`}
                  </span>
                </div>
              ))}
            </div>

            <div className="billing-receipt-details">
              <div className="receipt-row">
                <span>Base Combo Rent</span>
                <span>₹{basePrice}/mo</span>
              </div>
              <div className="receipt-row">
                <span>Customizations</span>
                <span>₹{customizationCost}/mo</span>
              </div>
              <div className="receipt-row">
                <span>Delivery & Setup</span>
                <span className="free-text">FREE</span>
              </div>
              <div className="receipt-divider"></div>
              <div className="receipt-row total-row">
                <span>Total Monthly Rent</span>
                <strong>₹{totalRent}/mo</strong>
              </div>
              <div className="receipt-row deposit-row">
                <span>Refundable Deposit</span>
                <span>₹{deposit}</span>
              </div>
            </div>

            <button className="confirm-order-btn" onClick={handleOrder}>
              Confirm Selection & Rent
            </button>
            <p className="no-commitment-text">💡 Min contract tenure: 6 months. Auto-renews monthly.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
