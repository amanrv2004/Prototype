import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PackageProductSelectionPage.css';

export default function PackageProductSelectionPage() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('bedroom');
  const [selectedSubFilter, setSelectedSubFilter] = useState('beds');
  const [selectedItems, setSelectedItems] = useState([]);
  
  const planName = "Luxury Plan";
  const monthlyRent = "₹4,999/month";
  const maxItemsCount = 14;

  const categories = [
    { id: 'bedroom', name: 'Bedroom' },
    { id: 'livingroom', name: 'Living Room' },
    { id: 'storage', name: 'Storage' },
    { id: 'study', name: 'Study' },
    { id: 'dining', name: 'Dining' },
    { id: 'appliances', name: 'Appliances' },
    { id: 'kids', name: 'Kids Room' },
    { id: 'others', name: 'Others' }
  ];

  const subFilters = [
    { id: 'beds', name: 'Beds' },
    { id: 'mattresses', name: 'Mattresses' },
    { id: 'wardrobe', name: 'Wardrobe & Organizer' },
    { id: 'dressers', name: 'Dressers' },
    { id: 'chest', name: 'Chest of Drawers' },
    { id: 'tables', name: 'Bedside Tables' }
  ];

  const productsList = [
    {
      id: 'sel-p1',
      name: 'Poise Wooden Queen Bed',
      image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=400&q=80',
      status: 'available',
      desc: 'Sleek design, solid posture support'
    },
    {
      id: 'sel-p2',
      name: 'Taurus Engineered Wood King Size Bed With Storage',
      image: 'https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?auto=format&fit=crop&w=400&q=80',
      status: 'available',
      desc: 'Spacious hydraulic storage, engineered wood'
    },
    {
      id: 'sel-p3',
      name: 'Poise Queen Bed with Shelf',
      image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=400&q=80',
      status: 'available',
      desc: 'Wooden headboard shelving for books & decors'
    },
    {
      id: 'sel-p4',
      name: 'Aurora Low Height Single Bed',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=400&q=80',
      status: 'out_of_stock',
      desc: 'Minimalist low height platform single cot'
    }
  ];

  const toggleItemSelection = (id) => {
    setSelectedItems((prev) => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      } else {
        if (prev.length >= maxItemsCount) {
          alert(`You can select at most ${maxItemsCount} items for this plan!`);
          return prev;
        }
        return [...prev, id];
      }
    });
  };

  return (
    <div className="selection-wizard-page">
      
      {/* Wizard Header Bar */}
      <header className="selection-header-banner">
        <div className="container selection-header-inner">
          <div className="header-info-left">
            <h2>{planName}</h2>
            <p>Monthly Rent: <span className="rent-highlight">{monthlyRent}</span></p>
          </div>
          
          <div className="header-info-right">
            <div className="progression-pill">
              <span className="count-num">{selectedItems.length}</span>
              <span className="count-sep">/</span>
              <span className="count-max">{maxItemsCount}</span>
            </div>
            <button className="btn-change-plan" onClick={() => navigate('/packages')}>
              Change Plan
            </button>
            <button 
              className="btn-submit-plan"
              disabled={selectedItems.length === 0}
              onClick={() => alert(`Submitting configuration! You selected ${selectedItems.length} items.`)}
            >
              Confirm Selection
            </button>
          </div>
        </div>
      </header>

      {/* Main configuration container */}
      <div className="container selection-body-grid">
        
        {/* Left Side: Navigation Links & Sub Filters */}
        <aside className="selection-sidebar-nav">
          <div className="sidebar-group">
            <h3>Select Room</h3>
            <div className="room-links-list">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`room-nav-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar-group">
            <h3>Categories</h3>
            <div className="sub-filters-list">
              {subFilters.map((filter) => (
                <button
                  key={filter.id}
                  className={`sub-filter-btn ${selectedSubFilter === filter.id ? 'active' : ''}`}
                  onClick={() => setSelectedSubFilter(filter.id)}
                >
                  {filter.name}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Side: Product Catalog List */}
        <main className="selection-catalog-main">
          <div className="catalog-status-title">
            <h2>Bedroom Products</h2>
            <span className="avail-info">It Will be available soon</span>
          </div>

          <div className="selection-products-grid">
            {productsList.map((prod) => (
              <div key={prod.id} className="selection-item-card">
                <div className="selection-img-wrapper">
                  <img src={prod.image} alt={prod.name} />
                  {prod.status === 'out_of_stock' && <span className="oos-badge">Out of Stock</span>}
                </div>

                <div className="selection-card-body">
                  <h3>{prod.name}</h3>
                  <p>{prod.desc}</p>
                  
                  <div className="selection-card-footer">
                    <button 
                      className="btn-details-view"
                      onClick={() => alert(`Viewing specs of: ${prod.name}`)}
                    >
                      View Details
                    </button>

                    {prod.status === 'available' ? (
                      <button
                        className={`btn-add-to-plan ${selectedItems.includes(prod.id) ? 'selected' : ''}`}
                        onClick={() => toggleItemSelection(prod.id)}
                      >
                        {selectedItems.includes(prod.id) ? 'Added to Plan' : 'Add to Plan'}
                      </button>
                    ) : (
                      <button className="btn-add-to-plan disabled" disabled>
                        Out of Stock
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>

      </div>

    </div>
  );
}
