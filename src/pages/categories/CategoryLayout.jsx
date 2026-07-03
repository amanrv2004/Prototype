import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Star, 
  Heart, 
  Bed, 
  Sofa, 
  Utensils, 
  Tv, 
  Baby, 
  BookOpen, 
  Archive, 
  Dumbbell, 
  Laptop, 
  Tag, 
  Package, 
  Flame 
} from 'lucide-react';
import './CategoryPages.css';

export default function CategoryLayout({ 
  activeTab, 
  pageTitle, 
  products, 
  onAddToCart,
  subCategories = [],
  filterConfigs = []
}) {
  const categoryNavItems = [
    { id: 'bedroom', name: 'Bedroom', icon: <Bed size={24} />, path: '/category-bedroom' },
    { id: 'livingroom', name: 'Living Room', icon: <Sofa size={24} />, path: '/category-livingroom' },
    { id: 'dining', name: 'Dining', icon: <Utensils size={24} />, path: '/category-dining' },
    { id: 'appliances', name: 'Appliances', icon: <Tv size={24} />, path: '/category-appliances' },
    { id: 'kids', name: 'Baby & Kids', icon: <Baby size={24} />, path: '/category-kids' },
    { id: 'study', name: 'Study', icon: <BookOpen size={24} />, path: '/category-study' },
    { id: 'storage', name: 'Storage', icon: <Archive size={24} />, path: '/category-storage' },
    { id: 'fitness', name: 'Fitness', icon: <Dumbbell size={24} />, path: '/category-fitness' },
    { id: 'wfh', name: 'Work From Home', icon: <Laptop size={24} />, path: '/category-wfh' },
    { id: 'stealdeal', name: 'Steal Deals', icon: <Tag size={24} />, path: '/category-stealdeal' },
    { id: 'bhkcombo', name: 'Combo', icon: <Package size={24} />, path: '/category-bhkcombo' },
    { id: 'others', name: 'Others', icon: <Flame size={24} />, path: '/category-others' }
  ];

  // Helper helper to parse numeric price from string format (e.g. ₹1,249 -> 1249)
  const parsePrice = (priceStr) => {
    if (!priceStr) return 0;
    const num = parseInt(priceStr.replace(/[^0-9]/g, ''), 10);
    return isNaN(num) ? 0 : num;
  };

  // Compute dynamic slider ranges
  const parsedPrices = products.map(p => parsePrice(p.rentPrice));
  const minBudget = parsedPrices.length > 0 ? Math.min(...parsedPrices) : 100;
  const maxBudget = parsedPrices.length > 0 ? Math.max(...parsedPrices) : 100000;

  const [activeSub, setActiveSub] = useState('');
  const [selectedOptions, setSelectedOptions] = useState({});
  const [sortBy, setSortBy] = useState('low-to-high');
  const [budgetLimit, setBudgetLimit] = useState(maxBudget);

  // Sync state limits on tab switch
  useEffect(() => {
    setActiveSub(subCategories.length > 0 ? subCategories[0] : 'All');
    setSelectedOptions({});
    setSortBy('low-to-high');
    setBudgetLimit(maxBudget);
  }, [activeTab, subCategories, maxBudget]);

  const handleFilterChange = (filterId, option) => {
    setSelectedOptions(prev => {
      const currentList = prev[filterId] || [];
      if (currentList.includes(option)) {
        return { ...prev, [filterId]: currentList.filter(o => o !== option) };
      } else {
        return { ...prev, [filterId]: [...currentList, option] };
      }
    });
  };

  const handleResetFilters = () => {
    setSelectedOptions({});
    setActiveSub(subCategories.length > 0 ? subCategories[0] : 'All');
    setSortBy('low-to-high');
    setBudgetLimit(maxBudget);
    alert('Filters cleared successfully!');
  };

  const fallbackFilters = [
    { id: 'badge', title: 'Badge', options: ['New Arrivals', 'Limited Stocks', 'Price Drop', 'Bestseller', 'Steal Deals'] },
    { id: 'color', title: 'Color', options: ['Grey', 'Brown', 'Blue'] }
  ];
  const activeFilters = filterConfigs.length > 0 ? filterConfigs : fallbackFilters;

  // 1. Checkbox filter pass
  const filteredProducts = products.filter(prod => {
    // A. Sub-category chip filter
    if (activeSub && activeSub !== 'All') {
      const nameLower = prod.name.toLowerCase();
      const subLower = activeSub.toLowerCase();
      
      if (subLower.includes('bed') && !nameLower.includes('bed') && !nameLower.includes('cot')) return false;
      if (subLower.includes('mattress') && !nameLower.includes('mattress')) return false;
      if (subLower.includes('wardrobe') && !nameLower.includes('wardrobe') && !nameLower.includes('shelf')) return false;
      if (subLower.includes('sofa') && !nameLower.includes('sofa') && !nameLower.includes('diwan')) return false;
      if (subLower.includes('table') && !nameLower.includes('table') && !nameLower.includes('desk')) return false;
      if (subLower.includes('appliance') && !nameLower.includes('refrigerator') && !nameLower.includes('washing') && !nameLower.includes('microwave')) return false;
    }

    // B. Budget slider filter
    const productPrice = parsePrice(prod.rentPrice);
    if (productPrice > budgetLimit) return false;

    // C. Sidebar checkbox filters
    for (const [filterId, selectedVals] of Object.entries(selectedOptions)) {
      if (selectedVals.length > 0) {
        const matches = selectedVals.some(val => {
          const valLower = val.toLowerCase();
          
          // Explicit field matching
          if (prod.color && prod.color.toLowerCase() === valLower) return true;
          if (prod.size && prod.size.toLowerCase() === valLower) return true;
          if (prod.material && prod.material.toLowerCase() === valLower) return true;
          if (prod.wardrobeSize && prod.wardrobeSize.toLowerCase() === valLower) return true;
          if (prod.thickness && prod.thickness.toLowerCase() === valLower) return true;
          if (prod.badge && prod.badge.toLowerCase() === valLower) return true;
          if (prod.discount && prod.discount.toLowerCase() === valLower) return true;
          
          // Fallback substring name checks
          const nameLower = prod.name.toLowerCase();
          return nameLower.includes(valLower) || (prod.badge && prod.badge.toLowerCase().includes(valLower));
        });
        if (!matches) return false;
      }
    }
    return true;
  });

  // 2. Sorting pass
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA = parsePrice(a.rentPrice);
    const priceB = parsePrice(b.rentPrice);
    return sortBy === 'low-to-high' ? priceA - priceB : priceB - priceA;
  });

  return (
    <div className="category-page-container">
      
      {/* Category Icons Grid navigation container (matches Furniture page design) */}
      <div className="category-nav-scroll">
        <div className="container">
          <h2 className="section-title" style={{ fontSize: '1.4rem', fontWeight: 800, color: '#24434B', marginBottom: '10px', textAlign: 'left' }}>
            Shop by <span style={{ color: 'var(--primary)' }}>Categories</span>
          </h2>
          
          <div className="categories-grid-furniture" style={{ marginTop: '20px', marginBottom: '20px' }}>
            {categoryNavItems.map((item) => (
              <Link 
                key={item.id} 
                to={item.path} 
                className={`furniture-cat-card ${activeTab === item.id ? 'active' : ''}`}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className="furniture-cat-circle" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                  {item.icon}
                </div>
                <span>{item.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="catalog-content-row">
          
          {/* Sidebar Filters */}
          <aside className="catalog-sidebar">
            <div className="sidebar-header">
              <h3>Filters</h3>
              <button className="btn-reset-filter" onClick={handleResetFilters}>Reset</button>
            </div>

            {/* Sort Filter */}
            <div className="filter-section">
              <h4>Sort By</h4>
              <div className="filter-options-list">
                <label className="filter-checkbox-item">
                  <input 
                    type="radio" 
                    name="sort" 
                    checked={sortBy === 'low-to-high'}
                    onChange={() => setSortBy('low-to-high')}
                  />
                  <span>Price - Low to High</span>
                </label>
                <label className="filter-checkbox-item">
                  <input 
                    type="radio" 
                    name="sort" 
                    checked={sortBy === 'high-to-low'}
                    onChange={() => setSortBy('high-to-low')}
                  />
                  <span>Price - High to Low</span>
                </label>
              </div>
            </div>

            {/* Budget Range Filter */}
            <div className="filter-section">
              <h4>Budget Range</h4>
              <input 
                type="range" 
                min={minBudget} 
                max={maxBudget} 
                value={budgetLimit} 
                onChange={(e) => setBudgetLimit(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--primary)' }} 
              />
              <div className="budget-range-display">
                <span>₹{minBudget.toLocaleString('en-IN')}</span>
                <span style={{ color: 'var(--primary)', fontWeight: 800 }}>₹{budgetLimit.toLocaleString('en-IN')}</span>
                <span>₹{maxBudget.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Dynamic Category Faceted Filters */}
            {activeFilters.map((config) => (
              <div key={config.id} className="filter-section">
                <h4>{config.title}</h4>
                <div className="filter-options-list">
                  {config.options.map((opt, idx) => (
                    <label key={idx} className="filter-checkbox-item">
                      <input 
                        type="checkbox" 
                        checked={selectedOptions[config.id]?.includes(opt) || false}
                        onChange={() => handleFilterChange(config.id, opt)}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </aside>

          {/* Main Catalog View */}
          <main className="catalog-products-side">
            <div className="catalog-title-bar">
              <h2>{pageTitle}</h2>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                Showing {sortedProducts.length} items
              </span>
            </div>

            {/* Sub-categories horizontal tag list */}
            {subCategories.length > 0 && (
              <div className="sub-categories-tags-row">
                {subCategories.map((sub, idx) => (
                  <button 
                    key={idx} 
                    className={`sub-category-tag ${activeSub === sub ? 'active' : ''}`}
                    onClick={() => setActiveSub(sub)}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            )}

            <div className="products-grid">
              {sortedProducts.map((prod) => (
                <div key={prod.id} className="product-catalog-card">
                  <div className="product-img-box">
                    {prod.detailHash ? (
                      <Link to={prod.detailHash}>
                        <img src={prod.image} alt={prod.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </Link>
                    ) : (
                      <img src={prod.image} alt={prod.name} />
                    )}
                    {prod.badge && <span className="product-badge-tag">{prod.badge}</span>}
                    <button className="btn-wishlist" onClick={() => alert(`${prod.name} added to wishlist!`)}>
                      <Heart size={18} />
                    </button>
                  </div>

                  <div className="product-body-details">
                    {prod.detailHash ? (
                      <Link to={prod.detailHash} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <h3>{prod.name}</h3>
                      </Link>
                    ) : (
                      <h3>{prod.name}</h3>
                    )}
                    
                    <div className="product-rating-row">
                      <Star size={14} className="star-filled" />
                      <span>{prod.rating}</span>
                      <span>|</span>
                      <span>{prod.reviews} reviews</span>
                    </div>

                    <div className="product-pricing-box">
                      <div className="price-row">
                        <span className="rent-amt">{prod.rentPrice}</span>
                        <span className="rent-label">/mo</span>
                        {prod.originalPrice && <span className="original-rent">{prod.originalPrice}</span>}
                      </div>
                    </div>

                    <button 
                      className="btn-add-to-cart" 
                      onClick={() => onAddToCart(prod)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </main>

        </div>
      </div>

    </div>
  );
}
