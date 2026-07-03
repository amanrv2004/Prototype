import React from 'react';
import { Link } from 'react-router-dom';
import './CtaBanner.css';

export default function CtaBanner() {
  return (
    <section className="cta-banner-section">
      <div className="container">
        <div className="cta-banner-content-box">
          <h2>Ready to make your next city feel like home?</h2>
          <div className="cta-actions">
            <Link to="/rentals" className="cta-btn-primary">
              Browse Rentals
            </Link>
            <Link to="/contact" className="cta-btn-secondary">
              Book Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
