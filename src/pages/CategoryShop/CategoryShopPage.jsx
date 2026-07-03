import React, { useState } from 'react';
import { Heart, Star } from 'lucide-react';
import './CategoryShopPage.css';

export default function CategoryShopPage() {
  const [likes, setLikes] = useState({});
  const [activeCategory, setActiveCategory] = useState('bedroom');

  const toggleLike = (id) => {
    setLikes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const bedroomProducts = [
    {
      id: 'bd1',
      name: 'Aurora Solid Wood Queen Bed',
      originalPrice: '₹900/mo',
      rentPrice: '₹333/mo',
      rating: '4.8',
      reviews: '2.4k',
      image: '/images/Bedroom.png'
    },
    {
      id: 'bd2',
      name: 'Stuart Study Desk & Drawer',
      originalPrice: '₹450/mo',
      rentPrice: '₹187/mo',
      rating: '4.5',
      reviews: '1.6k',
      image: '/images/Work From Home.png'
    },
    {
      id: 'bd3',
      name: 'Dreamcatcher King Size Bed',
      originalPrice: '₹1,200/mo',
      rentPrice: '₹555/mo',
      rating: '4.9',
      reviews: '890',
      image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'bd4',
      name: 'APSR 2-Door Engineered Wood Wardrobe',
      originalPrice: '₹600/mo',
      rentPrice: '₹299/mo',
      rating: '4.6',
      reviews: '1.1k',
      image: '/images/Storage.png'
    }
  ];

  const livingRoomProducts = [
    {
      id: 'lr1',
      name: '3-Seater Premium Linen Sofa',
      originalPrice: '₹899/mo',
      rentPrice: '₹425/mo',
      rating: '4.7',
      reviews: '1.5k',
      image: '/images/Living Room.png'
    },
    {
      id: 'lr2',
      name: 'Aurora Wooden Center Table',
      originalPrice: '₹350/mo',
      rentPrice: '₹149/mo',
      rating: '4.4',
      reviews: '520',
      image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'lr3',
      name: 'APSR Modular TV Entertainment Cabinet',
      originalPrice: '₹500/mo',
      rentPrice: '₹249/mo',
      rating: '4.6',
      reviews: '840',
      image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'lr4',
      name: 'Solid Wood Bookshelf Rack',
      originalPrice: '₹400/mo',
      rentPrice: '₹199/mo',
      rating: '4.5',
      reviews: '970',
      image: '/images/Storage.png'
    }
  ];

  const currentProducts = activeCategory === 'bedroom' ? bedroomProducts : livingRoomProducts;

  return (
    <div className="category-shop-page">
      {/* Category Selection Header */}
      <section className="shop-header-banner">
        <div className="container">
          <div className="banner-title-flex">
            <h1>
              Shop Rental <span className="highlight-orange">Furniture</span>
            </h1>
            <div className="category-toggle-pills">
              <button 
                className={`pill-btn ${activeCategory === 'bedroom' ? 'active' : ''}`}
                onClick={() => setActiveCategory('bedroom')}
              >
                🛏️ Bedroom Shop
              </button>
              <button 
                className={`pill-btn ${activeCategory === 'living' ? 'active' : ''}`}
                onClick={() => setActiveCategory('living')}
              >
                🛋️ Living Room Shop
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Layout Grid */}
      <section className="shop-grid-section">
        <div className="container main-shop-layout">
          
          {/* Left Column: Filter Sidebar */}
          <aside className="shop-filter-sidebar">
            <div className="filter-block">
              <h3>Filter By Category</h3>
              <div className="filter-checkbox-list">
                <label className="chk-label"><input type="checkbox" defaultChecked /> Beds</label>
                <label className="chk-label"><input type="checkbox" /> Wardrobes</label>
                <label className="chk-label"><input type="checkbox" /> Tables & Desks</label>
                <label className="chk-label"><input type="checkbox" /> Mattresses</label>
                <label className="chk-label"><input type="checkbox" /> Seating / Sofas</label>
              </div>
            </div>

            <div className="filter-block">
              <h3>Monthly Rent</h3>
              <div className="filter-checkbox-list">
                <label className="chk-label"><input type="radio" name="rent-range" /> Under ₹200/mo</label>
                <label className="chk-label"><input type="radio" name="rent-range" defaultChecked /> ₹200 - ₹500/mo</label>
                <label className="chk-label"><input type="radio" name="rent-range" /> Over ₹500/mo</label>
              </div>
            </div>

            <div className="filter-block">
              <h3>Material</h3>
              <div className="filter-checkbox-list">
                <label className="chk-label"><input type="checkbox" /> Solid Wood</label>
                <label className="chk-label"><input type="checkbox" /> Engineered Wood</label>
                <label className="chk-label"><input type="checkbox" /> Metal</label>
                <label className="chk-label"><input type="checkbox" /> Fabric / Linen</label>
              </div>
            </div>
          </aside>

          {/* Right Column: Products Grid */}
          <main className="shop-products-column">
            <div className="products-grid-header">
              <span>Showing {currentProducts.length} Premium Rental Items</span>
              <select className="sort-dropdown">
                <option value="pop">Popularity</option>
                <option value="price-l">Price: Low to High</option>
                <option value="price-h">Price: High to Low</option>
              </select>
            </div>

            <div className="shop-products-grid">
              {currentProducts.map((prod) => (
                <div key={prod.id} className="pick-product-card">
                  <div className="pick-img-container">
                    <img src={prod.image} alt={prod.name} className="pick-photo" />
                    
                    <button 
                      className={`pick-heart-btn ${likes[prod.id] ? 'liked' : ''}`}
                      onClick={() => toggleLike(prod.id)}
                      aria-label="Like product"
                    >
                      <Heart size={16} fill={likes[prod.id] ? '#ef4444' : 'transparent'} />
                    </button>

                    <div className="pick-rating-badge">
                      <span>{prod.rating}</span>
                      <Star size={10} fill="#ff7a00" color="#ff7a00" />
                      <span className="reviews-count">| {prod.reviews}</span>
                    </div>
                  </div>

                  <div className="pick-body">
                    <h3>{prod.name}</h3>
                    <span className="original-price-strike">Rent from {prod.originalPrice}</span>
                    
                    <div className="pick-card-footer">
                      <div className="pick-rent-display">
                        <strong>{prod.rentPrice}</strong>
                      </div>
                      <button 
                        className="add-to-cart-action-btn"
                        onClick={() => alert(`${prod.name} added to your cart!`)}
                      >
                        Rent Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>

        </div>
      </section>
    </div>
  );
}
