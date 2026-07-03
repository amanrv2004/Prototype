import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import './OwnerBanner.css';

export default function OwnerBanner() {
  const benefits = ['Verified Tenants', 'Fast Listing', 'Easy Onboarding'];

  return (
    <section className="owner-banner-section">
      <div className="container">
        <div className="owner-banner-box">
          <div className="owner-banner-left">
            <h2>Are You a Property Owner?</h2>
            <p>
              List your property and reach thousands of verified tenants. We make renting simple, fast and hassle-free.
            </p>
            <div className="benefits-list">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="benefit-item">
                  <CheckCircle2 size={16} className="text-orange" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="owner-banner-actions">
            <Link to="/contact" className="btn-post-property">
              Post Property
            </Link>
            <Link to="/contact" className="btn-furnish-property">
              Furnish My Property
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
