import React, { useState } from 'react';
import './ContactPage.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    slot: 'afternoon',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your free interior consultation is scheduled. Our representative will contact you in the ${formData.slot}.`);
    setFormData({ name: '', phone: '', email: '', slot: 'afternoon', notes: '' });
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <span className="tag-orange">APSR Consultation</span>
          <h1>Get In Touch With <span className="highlight-orange">Us</span></h1>
          <p>Have questions about renting furniture, finding flatmates, or PG listings? We are here to help.</p>
        </div>
      </section>

      <section className="contact-content-section">
        <div className="container contact-grid">
          
          {/* Left Column: Form */}
          <div className="contact-form-card">
            <h3>Book a Free Consultation</h3>
            <p className="subtitle">Leave your details and we will call you back shortly.</p>

            <form onSubmit={handleSubmit} className="consultation-form">
              <div className="form-group-row">
                <div className="form-item">
                  <label htmlFor="c-name">Full Name</label>
                  <input
                    type="text"
                    id="c-name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    placeholder="Enter your name"
                  />
                </div>
                <div className="form-item">
                  <label htmlFor="c-phone">Phone Number</label>
                  <input
                    type="tel"
                    id="c-phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    required
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
              </div>

              <div className="form-item">
                <label htmlFor="c-email">Email Address</label>
                <input
                  type="email"
                  id="c-email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  placeholder="name@example.com"
                />
              </div>

              <div className="form-item">
                <label>Preferred Time Slot for Callback</label>
                <div className="radio-group-slots">
                  <label className={`radio-label ${formData.slot === 'morning' ? 'checked' : ''}`}>
                    <input
                      type="radio"
                      name="slot"
                      value="morning"
                      checked={formData.slot === 'morning'}
                      onChange={(e) => setFormData({...formData, slot: e.target.value})}
                    />
                    Morning (9 AM - 12 PM)
                  </label>

                  <label className={`radio-label ${formData.slot === 'afternoon' ? 'checked' : ''}`}>
                    <input
                      type="radio"
                      name="slot"
                      value="afternoon"
                      checked={formData.slot === 'afternoon'}
                      onChange={(e) => setFormData({...formData, slot: e.target.value})}
                    />
                    Afternoon (12 PM - 4 PM)
                  </label>

                  <label className={`radio-label ${formData.slot === 'evening' ? 'checked' : ''}`}>
                    <input
                      type="radio"
                      name="slot"
                      value="evening"
                      checked={formData.slot === 'evening'}
                      onChange={(e) => setFormData({...formData, slot: e.target.value})}
                    />
                    Evening (4 PM - 8 PM)
                  </label>
                </div>
              </div>

              <div className="form-item">
                <label htmlFor="c-notes">Additional Requirements (Optional)</label>
                <textarea
                  id="c-notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  placeholder="Let us know what you're looking for..."
                  rows={4}
                ></textarea>
              </div>

              <button type="submit" className="book-consultation-btn">
                Book Consultation Now
              </button>
            </form>
          </div>

          {/* Right Column: Info */}
          <div className="contact-info-block">
            <div className="info-card-item">
              <span className="info-icon">📞</span>
              <div>
                <h4>Call Support</h4>
                <p className="big-text">+91 98765 43210</p>
                <p className="sub-text">Mon - Sun (9:00 AM to 9:00 PM)</p>
              </div>
            </div>

            <div className="info-card-item">
              <span className="info-icon">✉️</span>
              <div>
                <h4>Email Support</h4>
                <p className="big-text">hello@rentingcarnival.com</p>
                <p className="sub-text">Write to us anytime! We respond within 2 hours.</p>
              </div>
            </div>

            <div className="info-card-item">
              <span className="info-icon">📍</span>
              <div>
                <h4>Experience Center</h4>
                <p className="big-text">Sector 62, Noida</p>
                <p className="sub-text">APSR Building, Ground Floor, Sector 62, Noida, UP, 201301</p>
              </div>
            </div>

            {/* Visual Vector Box */}
            <div className="experience-center-visual">
              <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80" alt="Get In Contact with us" className="contact-graphic-img" />
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
