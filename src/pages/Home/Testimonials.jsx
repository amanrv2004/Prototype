import React from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

export default function Testimonials() {
  const reviews = [
    {
      author: 'Anurag',
      rating: '5.0',
      text: 'The ownership transfer process at Renting Carnival was smooth, well-structured, and efficient. Clear documentation, timely knowledge transfer sessions, and proactive support from both teams ensured a seamless handover with zero disruption.'
    },
    {
      author: 'Deshpande Onkar Su...',
      rating: '5.0',
      text: "Impressed with Renting Carnival's next-day delivery! The process was smooth and super quick. Got my furniture delivered the very next day as promised. Efficient, reliable, and perfect for urgent needs!"
    },
    {
      author: 'Shubham Katiyar',
      rating: '5.0',
      text: "I've had a great experience with Renting Carnival and would definitely recommend their services to anyone looking to rent furniture or appliances. From placing the order to delivery and installation, everything was seamless and professional."
    }
  ];

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="testimonials-header">
          <span className="section-subtitle-brand">Every Home Tells A Story</span>
          <h2 className="section-title">
            Here's <span className="highlight-orange">Theirs</span>
          </h2>
        </div>

        <div className="testimonials-grid">
          {reviews.map((rev, idx) => (
            <div key={idx} className="testimonial-card">
              <div className="testimonial-header-row">
                <span className="author-name">{rev.author}</span>
                <div className="rating-badge">
                  <span>{rev.rating}</span>
                  <div className="stars-row">
                    {[...Array(5)].map((_, sIdx) => (
                      <Star key={sIdx} size={12} fill="#ff7a00" color="#ff7a00" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="testimonial-text">"{rev.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
