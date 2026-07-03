import React, { useState } from 'react';
import { Star, Heart, Shield, Plus, Minus, ChevronDown, ChevronUp } from 'lucide-react';
import './ShopDetailPage.css';

export default function BedroomShopPage() {
  const [selectedSize, setSelectedSize] = useState('Queen');
  const [selectedMaterial, setSelectedMaterial] = useState('Solid Wood');
  const [openAccordions, setOpenAccordions] = useState({
    details: true,
    dimensions: false,
    reviews: false,
    terms: false
  });

  const toggleAccordion = (section) => {
    setOpenAccordions(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const images = [
    'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?auto=format&fit=crop&w=600&q=80'
  ];

  const similarProducts = [
    { id: 'sim-b1', name: 'Poise Wooden Queen Bed', rentPrice: '₹187/mo', image: images[1] },
    { id: 'sim-b2', name: 'Taurus Engineered Wood King Size Bed', rentPrice: '₹333/mo', image: images[2] },
    { id: 'sim-b3', name: 'Poise Queen Bed with Shelf', rentPrice: '₹555/mo', image: images[0] },
    { id: 'sim-b4', name: 'Aurora Low Height Single Bed', rentPrice: '₹635/mo', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=400&q=80' }
  ];

  const [activeImgIndex, setActiveImgIndex] = useState(0);

  return (
    <div className="shop-detail-page">
      <div className="container">
        
        {/* Main Product Layout */}
        <div className="detail-split-layout">
          
          {/* Left Side: Images */}
          <div className="gallery-left-side">
            <div className="main-preview-box">
              <img src={images[activeImgIndex]} alt="Miller Bed Preview" />
            </div>
            
            <div className="thumbs-strip-row">
              {images.map((img, idx) => (
                <button 
                  key={idx} 
                  className={`thumb-box ${activeImgIndex === idx ? 'active' : ''}`}
                  onClick={() => setActiveImgIndex(idx)}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Right Side: Options & Details */}
          <div className="content-right-side">
            
            {/* Title section */}
            <div className="product-title-section">
              <h1>Miller Engineered Wood Non Storage Queen Bed</h1>
              <div className="product-meta-row">
                <span className="rating-badge">⭐ 4.9</span>
                <span>|</span>
                <span>339 Ratings</span>
              </div>
            </div>

            {/* Price section */}
            <div className="detail-pricing-row">
              <span className="detail-rent-val">₹1,249</span>
              <span className="detail-rent-label">/mo</span>
              <span className="detail-original-rent">₹1,436/mo</span>
              <span className="tenure-select-info">36 Months tenure</span>
            </div>

            {/* Selectors options */}
            <div className="option-selector-section">
              {/* Size Selectors */}
              <div className="selector-group">
                <label>Size</label>
                <div className="selector-options-flex">
                  {['Single', 'Queen', 'King'].map(size => (
                    <button 
                      key={size} 
                      className={`option-btn ${selectedSize === size ? 'active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Material Selectors */}
              <div className="selector-group">
                <label>Material</label>
                <div className="selector-options-flex">
                  {['Solid Wood', 'Engineered Wood'].map(mat => (
                    <button 
                      key={mat} 
                      className={`option-btn ${selectedMaterial === mat ? 'active' : ''}`}
                      onClick={() => setSelectedMaterial(mat)}
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Coupons box */}
            <div className="offers-coupons-box">
              <h4>Offers & Coupons</h4>
              <div className="coupons-list-flex">
                <span className="coupon-item-lbl">🎟️ Gift Voucher 100 — Flat ₹100 Off on first rental invoice</span>
                <span className="coupon-item-lbl">🎟️ Gift Voucher 20 off — Get 20% Off on minimum 12 months booking</span>
              </div>
            </div>

            {/* Carnival Secure Info */}
            <div className="secure-banner-box">
              <span className="secure-icon">🛡️</span>
              <div className="secure-info">
                <h4>Carnival Secure</h4>
                <p>Secure this at (Incl. tax) & get 100% damage waiver!</p>
              </div>
            </div>

            {/* Actions button */}
            <div className="actions-buttons-row">
              <button className="btn-detail-wishlist" onClick={() => alert('Added to wishlist!')}>
                <Heart size={18} /> Add to Wishlist
              </button>
              
              <button className="btn-detail-cart" onClick={() => alert('Added Miller Queen Bed to your cart plan!')}>
                Add to Cart
              </button>
            </div>

          </div>

        </div>

        {/* Collapsible Details Specifications (Accordion) */}
        <div className="accordion-details-section">
          <h3>Product Specifications</h3>

          <div className="accordion-group-list">
            
            {/* Specs & Features Accordion */}
            <div className="accordion-tab-box">
              <div className="accordion-tab-header" onClick={() => toggleAccordion('details')}>
                <h4>Features & Specs</h4>
                <span className="accordion-tab-icon">{openAccordions.details ? <Minus size={18} /> : <Plus size={18} />}</span>
              </div>
              {openAccordions.details && (
                <div className="accordion-tab-content">
                  <ul>
                    <li>Cot frame with Headboard</li>
                    <li>Slatteed matress frame</li>
                    <li>To fit Mattress Size: 72" L x 60" B</li>
                    <li>Wooden headboard</li>
                    <li>Nut/Bolt and Plywood set included in delivery box</li>
                  </ul>
                </div>
              )}
            </div>

            {/* Dimensions Accordion */}
            <div className="accordion-tab-box">
              <div className="accordion-tab-header" onClick={() => toggleAccordion('dimensions')}>
                <h4>Dimensions</h4>
                <span className="accordion-tab-icon">{openAccordions.dimensions ? <Minus size={18} /> : <Plus size={18} />}</span>
              </div>
              {openAccordions.dimensions && (
                <div className="accordion-tab-content">
                  <p><strong>Length:</strong> 72 inches</p>
                  <p><strong>Width:</strong> 60 inches</p>
                  <p><strong>Height:</strong> 8 inches</p>
                  <p><strong>Frame Type:</strong> Solid Wood / Engineered Wood queen posture support</p>
                </div>
              )}
            </div>

            {/* Reviews Accordion */}
            <div className="accordion-tab-box">
              <div className="accordion-tab-header" onClick={() => toggleAccordion('reviews')}>
                <h4>Reviews [5]</h4>
                <span className="accordion-tab-icon">{openAccordions.reviews ? <Minus size={18} /> : <Plus size={18} />}</span>
              </div>
              {openAccordions.reviews && (
                <div className="accordion-tab-content">
                  <p>⭐ <strong>Rahul S.</strong> — Highly premium bed setup. Free delivery and assembly was completed within 2 hours of arrival.</p>
                  <p>⭐ <strong>Meera K.</strong> — Very solid engineered wood. Fits my queen sized memory foam mattress perfectly!</p>
                </div>
              )}
            </div>

            {/* Cancellation Terms Accordion */}
            <div className="accordion-tab-box">
              <div className="accordion-tab-header" onClick={() => toggleAccordion('terms')}>
                <h4>Important Terms (Cancellation & Returns)</h4>
                <span className="accordion-tab-icon">{openAccordions.terms ? <Minus size={18} /> : <Plus size={18} />}</span>
              </div>
              {openAccordions.terms && (
                <div className="accordion-tab-content">
                  <p>Cancellation is free before delivery shipment is processed. Returns within 7 days of delivery are eligible for full deposit refund. Sub-leasing is strictly prohibited.</p>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Similar Products Carousel */}
        <section className="similar-products-section">
          <h2>Similar Products</h2>
          <div className="similar-grid">
            {similarProducts.map((prod) => (
              <div key={prod.id} className="similar-card">
                <div className="similar-img-wrapper">
                  <img src={prod.image} alt={prod.name} />
                </div>
                <div className="similar-body">
                  <h3>{prod.name}</h3>
                  <div className="similar-pricing">
                    <span className="similar-rent-fig">{prod.rentPrice}</span>
                    <button className="btn-similar-rent" onClick={() => alert(`Renting ${prod.name}...`)}>Rent Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
