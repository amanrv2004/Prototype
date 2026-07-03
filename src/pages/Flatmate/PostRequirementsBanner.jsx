import React from 'react';
import { Link } from 'react-router-dom';

export default function PostRequirementsBanner() {
  return (
    <section className="flatmate-post-requirements-section">
      <div className="container">
        <div className="requirements-banner-box">
          <div className="requirements-banner-left">
            <h2>Can't find what you're looking for?</h2>
            <p>Post your requirements and let the right people find you.</p>
            <div className="requirements-banner-actions">
              <Link to="/contact" className="btn-list-room">
                List Your Room
              </Link>
              <Link to="/contact" className="btn-find-room">
                Find a Room
              </Link>
            </div>
          </div>
          <div className="requirements-banner-right">
            {/* Visual representation / support character */}
            <div className="support-illustration-badge">
              <span className="illustration-emoji">👨‍💻</span>
              <div className="illustration-shapes">
                <div className="shape circle-shape"></div>
                <div className="shape square-shape"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
