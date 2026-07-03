import React, { useState } from 'react';
import { Star, ShieldCheck, Heart, Share2, AlertTriangle, UserCheck } from 'lucide-react';
import './PropertyDetailPage.css';

export default function PropertyDetailPage() {
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [showScheduleForm, setShowScheduleForm] = useState(false);

  const handleScheduleSubmit = (e) => {
    e.preventDefault();
    alert(`Visit scheduled successfully for ${visitorName} on ${visitDate}!\nOur relationship manager will contact you.`);
    setShowScheduleForm(false);
    setVisitorName('');
    setVisitorPhone('');
    setVisitDate('');
  };

  const images = [
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80'
  ];

  return (
    <div className="property-detail-page">
      <div className="container">
        
        {/* Photo Gallery Grid */}
        <section className="property-gallery-grid">
          <div className="main-photo-wrapper">
            <img src={images[0]} alt="Main Living Room" className="gallery-main-img" />
          </div>
          <div className="side-photos-col">
            <img src={images[1]} alt="Apartment Dining Room" className="gallery-sub-img" />
            <img src={images[2]} alt="Apartment Kitchen" className="gallery-sub-img" />
            <img src={images[3]} alt="Apartment Bedroom" className="gallery-sub-img" />
          </div>
        </section>

        {/* Property Header */}
        <div className="property-details-header">
          <div className="header-badge-row">
            <span className="audience-badge">Family</span>
            <span className="audience-badge">Working Professional</span>
          </div>

          <div className="title-action-row">
            <div>
              <h1>2 BHK Fully Furnished Apartment</h1>
              <p className="location-text">📍 Saket, South Delhi, Delhi</p>
            </div>
            
            <div className="header-action-btns">
              <button className="btn-icon" onClick={() => alert('Shared listing details!')}>
                <Share2 size={18} />
              </button>
              <button className="btn-icon" onClick={() => alert('Added to favorites!')}>
                <Heart size={18} />
              </button>
            </div>
          </div>

          {/* Quick Stats Chips */}
          <div className="specs-chips-row">
            <span className="spec-chip">🛏️ 2 Beds</span>
            <span className="spec-chip">🚿 2 Baths</span>
            <span className="spec-chip">📐 1100 sq.ft</span>
            <span className="spec-chip">🛋️ Fully Furnished</span>
            <span className="spec-chip move-in">📅 Available from 15 June 2026</span>
          </div>
        </div>

        {/* Info Layout Split */}
        <div className="property-info-split-layout">
          
          {/* Left Column: Details sections */}
          <div className="info-left-details">
            
            {/* Description */}
            <section className="detail-section-block">
              <h3>Property Description</h3>
              <p className="desc-paragraph">
                Spacious 2 BHK apartment with modern amenities. Well Ventilated, fully equipped kitchen, power backup and security. Situated in a prime residential locality in Saket with easy access to major metro routes and local retail centers.
              </p>
              <button className="read-more-btn" onClick={() => alert('Reading full property descriptions...')}>
                Read More
              </button>
            </section>

            {/* Property score */}
            <section className="detail-section-block property-score-banner">
              <div className="score-number-box">
                <span className="score-val">95</span>
                <span className="score-total">/100</span>
              </div>
              <div className="score-text-box">
                <h4>Property Score</h4>
                <p>High Match for your preferences</p>
              </div>
            </section>

            {/* Amenities */}
            <section className="detail-section-block">
              <h3>Amenities</h3>
              <div className="figma-amenities-grid">
                <span className="amenity-tag">📶 Wifi</span>
                <span className="amenity-tag">🧺 Washing Machine</span>
                <span className="amenity-tag">🔌 Gas Pipeline</span>
                <span className="amenity-tag">🚿 Geyser</span>
                <span className="amenity-tag">💧 RO Water</span>
                <span className="amenity-tag">🍳 Modular Kitchen</span>
                <span className="amenity-tag">⚡ Power Backup</span>
                <span className="amenity-tag">🛡️ 24x7 Security</span>
              </div>
            </section>

            {/* Owner Profile */}
            <section className="detail-section-block owner-profile-card">
              <h3>Owner Profile</h3>
              <div className="owner-card-inner">
                <div className="owner-avatar-box">👨‍💼</div>
                <div className="owner-profile-details">
                  <div className="owner-name-row">
                    <h4>Rahul</h4>
                    <span className="verified-badge"><ShieldCheck size={14} /> Verified Owner</span>
                  </div>
                  <p className="member-since">Member since Jan 2025</p>
                  <p className="response-rate">⭐ 96% Response Rate</p>
                </div>
              </div>
              <button className="btn-view-profile" onClick={() => alert('Viewing owner profile details...')}>
                View Profile
              </button>
            </section>

            {/* Who Can Live Here */}
            <section className="detail-section-block">
              <h3>Who Can Live Here?</h3>
              <p className="live-here-text">Family / Bachelor Any Gender</p>
            </section>

            {/* Safety & Policies */}
            <section className="detail-section-block">
              <h3>Safety & Policies</h3>
              <div className="policies-list">
                <div className="policy-row">
                  <span>Visitors Allowed</span>
                  <strong>Yes</strong>
                </div>
                <div className="policy-row">
                  <span>Smoking</span>
                  <strong>Not Allowed</strong>
                </div>
                <div className="policy-row">
                  <span>Drinking</span>
                  <strong>Allowed</strong>
                </div>
                <div className="policy-row">
                  <span>Pets</span>
                  <strong>Allowed</strong>
                </div>
                <div className="policy-row">
                  <span>Notice Period</span>
                  <strong>1 Month</strong>
                </div>
              </div>
            </section>

            {/* Verification and Trust */}
            <section className="detail-section-block verification-trust-block">
              <h3>Verification & Trust</h3>
              <ul className="trust-checks-list">
                <li><UserCheck size={16} className="check-icon" /> Aadhar Verified Owner</li>
                <li><UserCheck size={16} className="check-icon" /> Utility Bill Verified</li>
                <li><UserCheck size={16} className="check-icon" /> Location Verified (Within 50m)</li>
                <li><UserCheck size={16} className="check-icon" /> Ownership Verified</li>
                <li><UserCheck size={16} className="check-icon" /> Contact Number Verified</li>
              </ul>
            </section>

            {/* About Locality */}
            <section className="detail-section-block">
              <h3>About Locality</h3>
              <div className="locality-grid">
                <div className="locality-tag">🏫 School Nearby</div>
                <div className="locality-tag">🎓 College Nearby</div>
                <div className="locality-tag">🏥 Hospital Nearby</div>
                <div className="locality-tag">🛒 Supermarket Nearby</div>
              </div>
            </section>

            {/* Area Price Trend */}
            <section className="detail-section-block price-trend-section">
              <h3>Area Price Trend</h3>
              <div className="trend-bar-row">
                <div className="trend-bar-col">
                  <div className="bar bar-1bhk" style={{ height: '50px' }}></div>
                  <span>1 BHK</span>
                </div>
                <div className="trend-bar-col">
                  <div className="bar bar-2bhk active" style={{ height: '90px' }}></div>
                  <span>2 BHK</span>
                </div>
                <div className="trend-bar-col">
                  <div className="bar bar-3bhk" style={{ height: '140px' }}></div>
                  <span>3 BHK</span>
                </div>
              </div>
            </section>

            {/* Report listing */}
            <div className="report-listing-row">
              <button className="btn-report" onClick={() => alert('Listing reported to Support Team.')}>
                <AlertTriangle size={16} /> Report This Listing
              </button>
            </div>

          </div>

          {/* Right Column: Pricing & Booking Sidebar */}
          <div className="info-right-sidebar">
            <div className="pricing-booking-sticky-card">
              
              <div className="detailed-pricing-breakdown">
                <div className="pricing-val-row">
                  <span className="rent-fig">₹ 22,000</span>
                  <span className="rent-lbl">/ month</span>
                </div>
                
                <div className="breakdown-item">
                  <span>Refundable Deposit</span>
                  <strong>₹ 1,20,000</strong>
                </div>

                <div className="breakdown-item">
                  <span>Maintenance Cost</span>
                  <strong>₹ 1,500 / mo</strong>
                </div>
              </div>

              <div className="booking-actions-row">
                <button className="btn-contact-owner" onClick={() => alert('Connecting to Owner Rahul...\nMobile: +91 987654XXXX')}>
                  Contact Owner
                </button>
                
                <button className="btn-schedule-visit" onClick={() => setShowScheduleForm(!showScheduleForm)}>
                  Schedule Visit
                </button>
              </div>

              {/* Collapsible schedule visit form */}
              {showScheduleForm && (
                <form onSubmit={handleScheduleSubmit} className="sidebar-schedule-form">
                  <h4>Choose Visit Time</h4>
                  <div className="form-item">
                    <label htmlFor="sd-name">Full Name</label>
                    <input
                      type="text"
                      id="sd-name"
                      required
                      placeholder="Your name"
                      value={visitorName}
                      onChange={(e) => setVisitorName(e.target.value)}
                    />
                  </div>

                  <div className="form-item">
                    <label htmlFor="sd-phone">Mobile Number</label>
                    <input
                      type="tel"
                      id="sd-phone"
                      required
                      placeholder="Your mobile number"
                      value={visitorPhone}
                      onChange={(e) => setVisitorPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-item">
                    <label htmlFor="sd-date">Select Date</label>
                    <input
                      type="date"
                      id="sd-date"
                      required
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn-submit-visit">
                    Confirm Free Visit
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
